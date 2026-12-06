#!/usr/bin/env node
// Proves the browser MCP servers registered in .mcp.json really start and drive a browser on this machine.
//   node tools/studio/mcp-smoke.mjs [--server playwright|chrome-devtools|all]
// It starts the QA fixture site on a free local port, launches each server with the exact command in .mcp.json,
// and runs a real scenario: open the page, read it, resize to a phone width, take a screenshot, click a link,
// type into a form field, read the console and the network log. Evidence is written to reports/mcp/<run-id>/.
// Exit code 0 only when every step passed. This tests the servers, not Claude Code's own connection to them.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { McpClient, readServerConfig } from './lib/mcp-client.mjs';
import { startServer } from '../qa/serve.mjs';

const STUDIO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const argv = process.argv.slice(2);
const which = argv.includes('--server') ? argv[argv.indexOf('--server') + 1] : 'all';
const servers = which === 'all' ? ['playwright', 'chrome-devtools'] : [which];

const stamp = () => { const d = new Date(); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`; };
const runId = stamp();
const outDir = path.join(STUDIO_ROOT, 'reports', 'mcp', runId);
fs.mkdirSync(outDir, { recursive: true });
const relOut = path.relative(STUDIO_ROOT, outDir).split(path.sep).join('/');

function recorder(server) {
  const steps = [];
  return {
    steps,
    step(name, ok, detail = '') { steps.push({ name, ok: !!ok, detail: String(detail).replace(/\s+/g, ' ').slice(0, 200) }); console.log(`  ${ok ? '[ok]  ' : '[FAIL]'} ${server}: ${name}${detail ? '  (' + String(detail).replace(/\s+/g, ' ').slice(0, 140) + ')' : ''}`); },
  };
}
const refOf = (snapshot, pattern) => { const m = snapshot.match(pattern); return m ? m[1] : null; };

async function playwrightScenario(client, base, rec) {
  const nav = await client.call('browser_navigate', { url: base + '/' });
  rec.step('open the local page', !nav.isError && /Hollow Press/.test(nav.text), (nav.text.match(/Page Title: .*/) || [''])[0]);
  const snap = await client.call('browser_snapshot', {});
  rec.step('read the page as an accessibility snapshot', /heading "Printed slowly, on purpose\."/.test(snap.text), 'h1 found in snapshot');
  const resize = await client.call('browser_resize', { width: 375, height: 812 });
  const measured = await client.call('browser_evaluate', { function: '() => JSON.stringify({ width: window.innerWidth, overflow: document.documentElement.scrollWidth > window.innerWidth })' });
  const dims = measured.text.match(/\{[^{}]*width[^{}]*\}/);
  let parsed = null; try { parsed = JSON.parse(dims[0].replace(/\\"/g, '"')); } catch { /* reported below */ }
  rec.step('resize to 375 wide and measure the layout', !resize.isError && parsed?.width === 375 && parsed?.overflow === false, parsed ? `innerWidth ${parsed.width}, horizontal overflow ${parsed.overflow}` : measured.text.slice(0, 120));
  const shotRel = `${relOut}/playwright-home-375.png`;
  const shot = await client.call('browser_take_screenshot', { type: 'png', filename: shotRel, scale: 'css' });
  const shotFile = path.join(STUDIO_ROOT, shotRel);
  rec.step('take a screenshot', !shot.isError && fs.existsSync(shotFile) && fs.statSync(shotFile).size > 2000, fs.existsSync(shotFile) ? `${shotRel}, ${fs.statSync(shotFile).size} bytes` : shot.text.slice(0, 120));
  // Element references change format after a navigation (for example e12, then f1e19), so match any reference.
  const contactRef = refOf(snap.text, /link "Contact" \[ref=([a-z0-9]+)\]/);
  const click = contactRef ? await client.call('browser_click', { element: 'Contact link in the main navigation', target: contactRef }) : { isError: true, text: 'Contact link not found in snapshot' };
  const snap2 = await client.call('browser_snapshot', {});
  rec.step('click a navigation link and arrive on the next page', !click.isError && /Ask about a job\./.test(snap2.text), (snap2.text.match(/Page URL: .*/) || [''])[0]);
  const nameRef = refOf(snap2.text, /textbox "Your name" \[ref=([a-z0-9]+)\]/);
  const typed = nameRef ? await client.call('browser_type', { element: 'Your name field', target: nameRef, text: 'Studio test' }) : { isError: true, text: 'Name field not found in snapshot' };
  const value = await client.call('browser_evaluate', { function: "() => document.getElementById('name').value" });
  rec.step('type into a labelled form field', !typed.isError && /Studio test/.test(value.text), /Studio test/.test(value.text) ? 'field value read back as "Studio test"' : value.text.slice(0, 120));
  const consoleMessages = await client.call('browser_console_messages', { level: 'error' });
  rec.step('read console messages', !consoleMessages.isError, consoleMessages.text.replace(/\s+/g, ' ').slice(0, 120) || 'no error messages');
  const requests = await client.call('browser_network_requests', { static: true });
  rec.step('read the network log', !requests.isError && /styles\.css/.test(requests.text), /styles\.css/.test(requests.text) ? 'styles.css request listed' : requests.text.slice(0, 120));
  await client.call('browser_close', {}).catch(() => {});
}

async function chromeDevtoolsScenario(client, base, rec) {
  const opened = await client.call('new_page', { url: base + '/' });
  const pageId = Number(refOf(opened.text, /^(\d+): .*\[selected\]/m));
  rec.step('open the local page', !opened.isError && pageId > 0 && /Hollow Press/.test(opened.text), `page ${pageId}`);
  const snap = await client.call('take_snapshot', { pageId });
  rec.step('read the page as an accessibility snapshot', !snap.isError && /Printed slowly, on purpose\./.test(snap.text), 'h1 found in snapshot');
  // resize_page changes the window and Chrome enforces a minimum window width, so phone widths need viewport emulation.
  const resize = await client.call('emulate', { pageId, viewport: '375x812x1,mobile,touch' });
  const measured = await client.call('evaluate_script', { pageId, function: '() => ({ width: window.innerWidth, overflow: document.documentElement.scrollWidth > window.innerWidth })' });
  const width = Number(refOf(measured.text, /"width":\s*(\d+)/));
  rec.step('emulate a 375 wide phone viewport and measure the layout', !resize.isError && width === 375 && /"overflow":\s*false/.test(measured.text), `innerWidth ${width || 'unknown'}`);
  const shot = await client.call('take_screenshot', { pageId, format: 'png' });
  const shotFile = path.join(outDir, 'chrome-devtools-home-375.png');
  if (shot.images[0]?.data) fs.writeFileSync(shotFile, Buffer.from(shot.images[0].data, 'base64'));
  rec.step('take a screenshot', !shot.isError && fs.existsSync(shotFile) && fs.statSync(shotFile).size > 2000, fs.existsSync(shotFile) ? `${relOut}/chrome-devtools-home-375.png, ${fs.statSync(shotFile).size} bytes` : shot.text.slice(0, 120));
  const consoleMessages = await client.call('list_console_messages', { pageId });
  rec.step('read console messages', !consoleMessages.isError, consoleMessages.text.replace(/\s+/g, ' ').slice(0, 120));
  const requests = await client.call('list_network_requests', { pageId });
  rec.step('read the network log', !requests.isError && /styles\.css/.test(requests.text), /styles\.css/.test(requests.text) ? 'styles.css request listed' : requests.text.slice(0, 120));
  const trace = await client.call('performance_start_trace', { pageId, reload: true, autoStop: true }, 180000);
  const lcp = (trace.text.match(/LCP:\s*[\d.,]+\s*ms/i) || [])[0];
  const cls = (trace.text.match(/CLS:\s*[\d.]+/i) || [])[0];
  rec.step('record a performance trace', !trace.isError && !!lcp, [lcp, cls].filter(Boolean).join(', ') + ' (lab trace on localhost)');
  await client.call('close_page', { pageId }).catch(() => {});
}

const site = await startServer({ dir: path.join(STUDIO_ROOT, 'tools', 'qa', 'fixtures', 'good'), port: 0, quiet: true });
console.log(`MCP smoke test ${runId} against ${site.url}`);
const results = [];
for (const name of servers) {
  const rec = recorder(name);
  let info = null; let toolCount = 0; let command = '';
  let client;
  try {
    const cfg = readServerConfig(STUDIO_ROOT, name);
    command = [cfg.command, ...(cfg.args || [])].join(' ');
    client = new McpClient({ command: cfg.command, args: cfg.args, env: cfg.env, cwd: STUDIO_ROOT });
    const init = await client.initialize();
    info = init.serverInfo;
    const tools = await client.listTools();
    toolCount = tools.length;
    rec.step('server starts and lists its tools', toolCount > 0, `${info?.name} ${info?.version}, ${toolCount} tools`);
    if (name === 'playwright') await playwrightScenario(client, site.url, rec);
    else if (name === 'chrome-devtools') await chromeDevtoolsScenario(client, site.url, rec);
    else rec.step('scenario', false, 'no scenario defined for this server');
  } catch (err) {
    rec.step('scenario completed without a tool error', false, err.message);
  } finally {
    if (client) await client.close();
  }
  results.push({ name, command, info, toolCount, steps: rec.steps, pass: rec.steps.length > 1 && rec.steps.every((s) => s.ok) });
}
await site.close();

const md = [
  `# Browser MCP smoke test: ${results.every((r) => r.pass) ? 'PASSED' : 'FAILED'}`, '',
  `- Run: \`${runId}\``, `- Date: ${new Date().toLocaleString('sv-SE')} (local)`, `- Page under test: QA fixture \`tools/qa/fixtures/good\` served on localhost`,
  '- Scope: this starts each server with the command in `.mcp.json` and drives it over the MCP protocol. It does not test Claude Code\'s own connection to the server.', '',
  ...results.flatMap((r) => [
    `## ${r.name}: ${r.pass ? 'passed' : 'FAILED'}`, '',
    `- Command: \`${r.command}\``, `- Server: ${r.info ? `${r.info.name} ${r.info.version}` : 'did not start'}, ${r.toolCount} tools`, '',
    '| Step | Result | Evidence |', '| :- | :- | :- |',
    ...r.steps.map((s) => `| ${s.name} | ${s.ok ? 'ok' : 'FAILED'} | ${s.detail.replace(/\|/g, '\\|')} |`), '',
  ]),
].join('\n');
fs.writeFileSync(path.join(outDir, 'smoke.md'), md, 'utf8');
fs.writeFileSync(path.join(outDir, 'smoke.json'), JSON.stringify({ runId, results }, null, 2), 'utf8');
console.log(`\n${results.map((r) => `${r.name}: ${r.pass ? 'PASSED' : 'FAILED'}`).join(', ')}. Evidence: ${relOut}/smoke.md`);
process.exit(results.every((r) => r.pass) ? 0 : 1);
