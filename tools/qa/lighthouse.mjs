#!/usr/bin/env node
// Lighthouse lab run. Lab data under simulated throttling, not field data. INP is not measurable here; TBT is the proxy.
//   node tools/qa/lighthouse.mjs --url <url> --out <dir> [--paths /,/pricing] [--preset mobile|desktop|both] [--runs <n>]
// Writes <out>/lighthouse/<page>-<preset>.json and .html, and <out>/lighthouse.json. With --runs above 1 the median is reported.
// Exit code 0 when the run completed (targets met or not), 2 when Lighthouse could not run.
import path from 'node:path';
import { UsageError, cli, ensureDir, listArg, log, parseArgs, preflight, requireUrl, resolveTargets, writeJson } from './lib/common.mjs';
import { runLighthouse } from './lib/lighthouse.mjs';

cli(async () => {
  const args = parseArgs(process.argv.slice(2));
  const baseUrl = requireUrl(args.url);
  if (!args.out || args.out === true) throw new UsageError('Missing --out <dir>');
  const outDir = await ensureDir(path.resolve(String(args.out)));
  const preset = args.preset && args.preset !== true ? String(args.preset) : 'mobile';
  if (!['mobile', 'desktop', 'both'].includes(preset)) throw new UsageError('--preset must be mobile, desktop or both');
  const presets = preset === 'both' ? ['mobile', 'desktop'] : [preset];
  const runs = Math.max(1, parseInt(args.runs, 10) || 1);
  const targets = resolveTargets(baseUrl, listArg(args.paths));
  const ready = await preflight(targets[0].url);
  if (!ready.ok) throw new UsageError(`Cannot reach ${targets[0].url} (${ready.error || 'HTTP ' + ready.status}).`);
  const result = await runLighthouse({ targets, outDir, presets, runs, onProgress: (t, p, i) => log(`  ran ${t.path} ${p} (${i} of ${runs})`) });
  await writeJson(path.join(outDir, 'lighthouse.json'), result);
  const s = (n) => (n === null ? 'n/a' : n >= 1000 ? (n / 1000).toFixed(2) + ' s' : Math.round(n) + ' ms');
  for (const r of result.results) {
    log(`${r.url}  [${r.preset}, ${r.aggregation}]  Performance ${r.scores.performance}  Accessibility ${r.scores.accessibility}  Best practices ${r.scores['best-practices']}  SEO ${r.scores.seo}`);
    log(`    LCP ${s(r.metrics.lcp)}   TBT ${s(r.metrics.tbt)}   CLS ${r.metrics.cls === null ? 'n/a' : r.metrics.cls.toFixed(3)}   FCP ${s(r.metrics.fcp)}   (lab values)`);
    for (const m of r.targetsMissed) log(`    studio target missed: ${m.category} ${m.score} (target ${m.target})`);
  }
  for (const e of result.errors) log(`  [error] ${e.url} ${e.preset} run ${e.run}: ${e.error}`);
  log(`Results: ${path.join(outDir, 'lighthouse.json')}`);
  return result.results.length ? 0 : 2;
});
