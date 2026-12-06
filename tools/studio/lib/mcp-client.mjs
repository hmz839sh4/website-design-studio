// Tiny MCP stdio client used only to verify that the servers in .mcp.json start and work on this machine.
// It speaks newline-delimited JSON-RPC, which is the MCP stdio transport.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export function readServerConfig(studioRoot, name) {
  const file = path.join(studioRoot, '.mcp.json');
  if (!fs.existsSync(file)) throw new Error('.mcp.json not found in the studio root');
  const config = JSON.parse(fs.readFileSync(file, 'utf8'));
  const server = config.mcpServers?.[name];
  if (!server) throw new Error(`Server "${name}" is not in .mcp.json. Present: ${Object.keys(config.mcpServers || {}).join(', ') || 'none'}`);
  if (server.type && server.type !== 'stdio') throw new Error(`Server "${name}" is ${server.type}, not stdio`);
  return server;
}

export class McpClient {
  constructor({ command, args = [], env = {}, cwd }) {
    this.child = spawn(command, args, { cwd, env: { ...process.env, ...env }, stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true });
    this.nextId = 1;
    this.pending = new Map();
    this.stderr = '';
    this.exited = false;
    let buffer = '';
    this.child.stdout.setEncoding('utf8');
    this.child.stdout.on('data', (chunk) => {
      buffer += chunk;
      let index;
      while ((index = buffer.indexOf('\n')) > -1) {
        const line = buffer.slice(0, index).trim();
        buffer = buffer.slice(index + 1);
        if (!line) continue;
        let message;
        try { message = JSON.parse(line); } catch { continue; }
        if (message.id !== undefined && this.pending.has(message.id)) {
          const { resolve, reject, timer } = this.pending.get(message.id);
          clearTimeout(timer);
          this.pending.delete(message.id);
          if (message.error) reject(new Error(`${message.error.message || 'MCP error'} (code ${message.error.code})`));
          else resolve(message.result);
        } else if (message.id !== undefined && message.method) {
          // A request from the server (for example roots/list). Decline politely.
          this.send({ jsonrpc: '2.0', id: message.id, error: { code: -32601, message: 'Not supported by this test client' } });
        }
      }
    });
    this.child.stderr.setEncoding('utf8');
    this.child.stderr.on('data', (chunk) => { this.stderr = (this.stderr + chunk).slice(-4000); });
    this.child.on('exit', (code) => {
      this.exited = true;
      for (const { reject, timer } of this.pending.values()) { clearTimeout(timer); reject(new Error(`Server exited with code ${code}. stderr: ${this.stderr.trim().slice(-600)}`)); }
      this.pending.clear();
    });
    this.child.on('error', (err) => { this.spawnError = err; });
  }

  send(message) { if (!this.exited) this.child.stdin.write(JSON.stringify(message) + '\n'); }

  request(method, params, timeoutMs = 120000) {
    if (this.spawnError) return Promise.reject(this.spawnError);
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => { this.pending.delete(id); reject(new Error(`Timed out after ${timeoutMs} ms waiting for ${method}. stderr: ${this.stderr.trim().slice(-600)}`)); }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      this.send({ jsonrpc: '2.0', id, method, params });
    });
  }

  async initialize() {
    const result = await this.request('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'studio-mcp-smoke', version: '1.0.0' } }, 180000);
    this.send({ jsonrpc: '2.0', method: 'notifications/initialized' });
    return result;
  }

  async listTools() { return (await this.request('tools/list', {})).tools || []; }

  /** Call a tool. Returns { text, images, isError, raw }. */
  async call(name, args = {}, timeoutMs = 120000) {
    const raw = await this.request('tools/call', { name, arguments: args }, timeoutMs);
    const content = raw.content || [];
    return {
      text: content.filter((c) => c.type === 'text').map((c) => c.text).join('\n'),
      images: content.filter((c) => c.type === 'image'),
      isError: !!raw.isError,
      raw,
    };
  }

  async close() {
    if (this.exited) return;
    try { this.child.stdin.end(); } catch { /* already closed */ }
    await new Promise((resolve) => { const t = setTimeout(resolve, 4000); this.child.once('exit', () => { clearTimeout(t); resolve(); }); });
    if (!this.exited && this.child.pid) {
      if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(this.child.pid), '/T', '/F'], { windowsHide: true });
      else this.child.kill('SIGKILL');
    }
  }
}
