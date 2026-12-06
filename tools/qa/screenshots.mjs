#!/usr/bin/env node
// Screenshots at the studio widths, plus the overflow check for each view.
//   node tools/qa/screenshots.mjs --url <url> --out <dir> [--paths /,/pricing] [--widths 375,390,768,1024,1440,1920]
// Writes <out>/screenshots/<page>-<width>.png (full page) and <page>-<width>-fold.png (first viewport), and <out>/screenshots.json.
import path from 'node:path';
import { chromium } from 'playwright';
import { UsageError, VIEWPORTS, cli, ensureDir, listArg, log, parseArgs, preflight, requireUrl, resolveTargets, writeJson } from './lib/common.mjs';
import { visitPages, summariseOverflow } from './lib/visit.mjs';

cli(async () => {
  const args = parseArgs(process.argv.slice(2));
  const baseUrl = requireUrl(args.url);
  if (!args.out || args.out === true) throw new UsageError('Missing --out <dir>');
  const outDir = await ensureDir(path.resolve(String(args.out)));
  const widths = listArg(args.widths).length ? listArg(args.widths).map((w) => parseInt(w, 10)).filter((w) => w >= 240 && w <= 5120) : VIEWPORTS.map((v) => v.width);
  if (!widths.length) throw new UsageError('No valid widths. Example: --widths 375,1440');
  const targets = resolveTargets(baseUrl, listArg(args.paths));
  const ready = await preflight(targets[0].url);
  if (!ready.ok) throw new UsageError(`Cannot reach ${targets[0].url} (${ready.error || 'HTTP ' + ready.status}).`);
  const browser = await chromium.launch({ headless: true });
  let visits;
  try {
    visits = await visitPages({ browser, targets, widths, outDir, want: { screenshots: true, overflow: true, console: false },
      onProgress: (v) => log(`  ${v.error ? '[fail]' : '[ok]  '} ${v.path} at ${v.width}${v.error ? ': ' + v.error : v.overflow?.exceeds ? `  overflow: page is ${v.overflow.scrollWidth}px wide` : ''}`) });
  } finally { await browser.close().catch(() => {}); }
  const overflow = summariseOverflow(visits);
  await writeJson(path.join(outDir, 'screenshots.json'), { url: baseUrl.href, widths, overflow, views: visits.map((v) => ({ url: v.url, width: v.width, height: v.height, status: v.status, error: v.error, screenshots: v.screenshots, overflow: v.overflow, facts: v.facts })) });
  const failed = visits.filter((v) => v.error).length;
  log(`${visits.length - failed} of ${visits.length} views captured in ${path.join(outDir, 'screenshots')}. Overflow: ${overflow.failures.length} view(s).`);
  return failed || !overflow.pass ? 1 : 0;
});
