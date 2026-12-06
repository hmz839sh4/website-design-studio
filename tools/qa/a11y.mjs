#!/usr/bin/env node
// Automated accessibility pass (axe-core through Playwright) plus tab-order evidence.
//   node tools/qa/a11y.mjs --url <url> --out <dir> [--paths /,/contact]
// Writes <out>/axe/<page>-<width>.json, <out>/axe/<page>-<width>-taborder.json and <out>/a11y.json.
// An axe pass does not mean the site is accessible. Run the manual protocol in the accessibility-audit skill.
import path from 'node:path';
import { chromium } from 'playwright';
import { UsageError, cli, ensureDir, listArg, log, parseArgs, preflight, requireUrl, resolveTargets, writeJson } from './lib/common.mjs';
import { checkA11y } from './lib/a11y.mjs';

cli(async () => {
  const args = parseArgs(process.argv.slice(2));
  const baseUrl = requireUrl(args.url);
  if (!args.out || args.out === true) throw new UsageError('Missing --out <dir>');
  const outDir = await ensureDir(path.resolve(String(args.out)));
  const targets = resolveTargets(baseUrl, listArg(args.paths));
  const ready = await preflight(targets[0].url);
  if (!ready.ok) throw new UsageError(`Cannot reach ${targets[0].url} (${ready.error || 'HTTP ' + ready.status}).`);
  const browser = await chromium.launch({ headless: true });
  let result;
  try { result = await checkA11y({ browser, targets, outDir }); } finally { await browser.close().catch(() => {}); }
  await writeJson(path.join(outDir, 'a11y.json'), result);
  log(`axe-core ${result.axeVersion}: ${result.counts.critical} critical, ${result.counts.serious} serious, ${result.counts.moderate} moderate, ${result.counts.minor} minor on ${result.pagesChecked} page(s) at widths ${result.widths.join(' and ')}.`);
  for (const v of result.violations) log(`  ${String(v.impact).padEnd(8)} ${v.id}  ${new URL(v.page).pathname}  ${v.nodes} element(s)  ${v.wcag.join(', ')}`);
  if (result.incompleteIds.length) log(`  needs manual review: ${result.incompleteIds.join(', ')}`);
  log(`  keyboard flags to check by hand: ${result.keyboardFlags.length}`);
  for (const e of result.pageErrors) log(`  [error] ${e.page} at ${e.width}: ${e.error}`);
  log(`Results: ${path.join(outDir, 'a11y.json')}`);
  return result.pass ? 0 : 1;
});
