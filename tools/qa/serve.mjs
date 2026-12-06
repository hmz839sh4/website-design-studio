#!/usr/bin/env node
// Minimal static file server for testing a built site or a greybox folder. Local only.
//   node tools/qa/serve.mjs <dir> [--port 4173]
// Serves index.html for folders, tries <path>.html for clean URLs, answers 404 with 404.html when present,
// and compresses text responses so lab performance numbers resemble a real host.
import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { UsageError, cli, log, parseArgs } from './lib/common.mjs';

const MIME = {
  '.html': 'text/html; charset=utf-8', '.htm': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.webmanifest': 'application/manifest+json',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.mp3': 'audio/mpeg', '.pdf': 'application/pdf', '.map': 'application/json',
  '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.wasm': 'application/wasm',
};
const COMPRESSIBLE = /^(text\/|application\/(json|xml|manifest\+json)|image\/svg\+xml)/;

function resolveFile(root, urlPath) {
  let decoded;
  try { decoded = decodeURIComponent(urlPath); } catch { return null; }
  const target = path.normalize(path.join(root, decoded));
  if (target !== root && !target.startsWith(root + path.sep)) return null;       // no path traversal
  const candidates = [target, target + '.html', path.join(target, 'index.html')];
  for (const file of candidates) {
    try { if (fs.statSync(file).isFile()) return file; } catch { /* next */ }
  }
  return null;
}

export function startServer({ dir, port = 4173, host = '127.0.0.1', quiet = false }) {
  const root = path.resolve(dir);
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) throw new UsageError(`Not a folder: ${dir}`);
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host || host}`);
    let file = resolveFile(root, url.pathname);
    let status = 200;
    if (!file) {
      status = 404;
      const notFound = path.join(root, '404.html');
      file = fs.existsSync(notFound) ? notFound : null;
    }
    if (!quiet) log(`${status} ${req.method} ${url.pathname}`);
    if (!file) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }); res.end('404 Not found'); return; }
    const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
    const headers = { 'content-type': type, 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff' };
    if (req.method === 'HEAD') { res.writeHead(status, headers); res.end(); return; }
    const accept = String(req.headers['accept-encoding'] || '');
    const stream = fs.createReadStream(file);
    stream.on('error', () => { if (!res.headersSent) res.writeHead(500); res.end(); });
    if (COMPRESSIBLE.test(type) && /\bbr\b/.test(accept)) { res.writeHead(status, { ...headers, 'content-encoding': 'br', vary: 'Accept-Encoding' }); stream.pipe(zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } })).pipe(res); }
    else if (COMPRESSIBLE.test(type) && /\bgzip\b/.test(accept)) { res.writeHead(status, { ...headers, 'content-encoding': 'gzip', vary: 'Accept-Encoding' }); stream.pipe(zlib.createGzip()).pipe(res); }
    else { res.writeHead(status, headers); stream.pipe(res); }
  });
  return new Promise((resolve, reject) => {
    server.once('error', (err) => reject(err.code === 'EADDRINUSE' ? new UsageError(`Port ${port} is already in use. Pass another: --port <number>`) : err));
    server.listen(port, host, () => {
      const actual = server.address().port;
      resolve({ server, url: `http://localhost:${actual}`, port: actual, root, close: () => new Promise((r) => { server.closeAllConnections?.(); server.close(() => r()); }) });
    });
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  cli(async () => {
    const args = parseArgs(process.argv.slice(2), { booleans: ['quiet'] });
    const dir = args._[0];
    if (!dir) throw new UsageError('Usage: node tools/qa/serve.mjs <dir> [--port 4173]');
    const port = args.port !== undefined && args.port !== true ? parseInt(args.port, 10) : 4173;
    if (Number.isNaN(port) || port < 0 || port > 65535) throw new UsageError(`Not a valid port: ${args.port}`);
    const s = await startServer({ dir, port, quiet: !!args.quiet });
    log(`Serving ${s.root}`);
    log(`  ${s.url}`);
    log('Press Ctrl+C to stop.');
    await new Promise(() => {});   // keep running until stopped
  });
}
