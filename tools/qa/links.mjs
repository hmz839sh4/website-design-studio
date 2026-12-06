#!/usr/bin/env node
// Link check. Internal links must resolve; external links are checked only with --external and are advisory.
//   node tools/qa/links.mjs --url <url> --out <dir> [--paths /,/about] [--external]
// Writes <out>/links.json. Exit code 1 when an internal link is broken.
import path from 'node:path';
import { chromium } from 'playwright';
import { UsageError, cli, ensureDir, listArg, log, parseArgs, preflight, requireUrl, resolveTargets, writeJson } from './lib/common.mjs';
import { checkLinks } from './lib/links.mjs';

cli(async () => {
  const args = parseArgs(process.argv.slice(2), { booleans: ['external'] });
  const baseUrl = requireUrl(args.url);
  if (!args.out || args.out === true) throw new UsageError('Missing --out <dir>');
  const outDir = await ensureDir(path.resolve(String(args.out)));
  const targets = resolveTargets(baseUrl, listArg(args.paths));
  const ready = await preflight(targets[0].url);
  if (!ready.ok) throw new UsageError(`Cannot reach ${targets[0].url} (${ready.error || 'HTTP ' + ready.status}).`);
  const browser = await chromium.launch({ headless: true });
  let result;
  try { result = await checkLinks({ browser, targets, external: !!args.external }); } finally { await browser.close().catch(() => {}); }
  await writeJson(path.join(outDir, 'links.json'), result);
  log(`${result.totalAnchors} anchors on ${result.pagesChecked} page(s); ${result.internalChecked} internal URLs requested; ${result.broken.length} broken; ${result.warnings.length} warning(s).`);
  for (const b of result.broken) log(`  [broken] ${b.href}  on ${new URL(b.page).pathname}  ${b.reason}`);
  for (const w of result.warnings) log(`  [warn]   ${w.href}  on ${new URL(w.page).pathname}  ${w.reason}`);
  if (result.externalChecked) for (const e of result.external.problems) log(`  [external] ${e.href}  ${e.reason}`);
  else if (result.externalFound) log(`  ${result.externalFound} external link(s) found, not checked (add --external).`);
  log(`Results: ${path.join(outDir, 'links.json')}`);
  return result.pass ? 0 : 1;
});
