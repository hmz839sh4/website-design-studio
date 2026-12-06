#!/usr/bin/env node
// Console and network check at all six widths: uncaught errors, console errors, failed requests.
//   node tools/qa/console.mjs --url <url> --out <dir> [--paths /,/pricing]
// Writes <out>/console.json. Exit code 1 on an uncaught error, a console error or a failed first-party request.
import path from 'node:path';
import { chromium } from 'playwright';
import { UsageError, VIEWPORTS, cli, ensureDir, listArg, log, parseArgs, preflight, requireUrl, resolveTargets, writeJson } from './lib/common.mjs';
import { visitPages, summariseConsole } from './lib/visit.mjs';

cli(async () => {
  const args = parseArgs(process.argv.slice(2));
  const baseUrl = requireUrl(args.url);
  if (!args.out || args.out === true) throw new UsageError('Missing --out <dir>');
  const outDir = await ensureDir(path.resolve(String(args.out)));
  const targets = resolveTargets(baseUrl, listArg(args.paths));
  const ready = await preflight(targets[0].url);
  if (!ready.ok) throw new UsageError(`Cannot reach ${targets[0].url} (${ready.error || 'HTTP ' + ready.status}).`);
  const browser = await chromium.launch({ headless: true });
  let visits;
  try { visits = await visitPages({ browser, targets, widths: VIEWPORTS.map((v) => v.width), outDir, want: { screenshots: false, overflow: false, console: true } }); }
  finally { await browser.close().catch(() => {}); }
  const result = summariseConsole(visits);
  await writeJson(path.join(outDir, 'console.json'), result);
  log(`${result.pagesChecked} page(s) at six widths: ${result.pageErrors.length} uncaught error(s), ${result.consoleErrors.length} console error(s), ${result.firstPartyFailed.length} failed first-party request(s), ${result.thirdPartyFailed.length} failed third-party request(s).`);
  for (const e of result.pageErrors) log(`  [uncaught] ${new URL(e.page).pathname}  ${e.message}`);
  for (const e of result.consoleErrors) log(`  [console]  ${new URL(e.page).pathname}  ${e.text}`);
  for (const e of result.firstPartyFailed) log(`  [request]  ${e.url}  ${e.reason}`);
  for (const e of result.thirdPartyFailed) log(`  [third party, warning] ${e.url}  ${e.reason}`);
  for (const e of result.loadErrors) log(`  [load] ${e.url} at ${e.width}: ${e.error}`);
  log(`Results: ${path.join(outDir, 'console.json')}`);
  return result.pass ? 0 : 1;
});
