#!/usr/bin/env node
// Studio QA: one command that runs every measured check and writes report.md and report.json.
//
//   node tools/qa/run-qa.mjs --url <base-url> --project <slug> [--paths /,/pricing] [--only <checks>] [--skip <checks>] [--label <text>]
//   node tools/qa/run-qa.mjs --url <base-url> --out <dir> ...
//
// Checks: screenshots, overflow, console, links, forms, a11y, lighthouse, browsers
// Extras: --crawl [max]   find internal pages from the start pages (default limit 25)
//         --external      also request external links (advisory)
//         --lh-runs <n>   Lighthouse runs per page and preset; the median is reported (default 1)
// Exit codes: 0 no hard gate failed, 1 a hard gate failed, 2 tool or usage error.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import {
  ALL_CHECKS, STUDIO_ROOT, UsageError, VIEWPORTS, cli, ensureDir, listArg, log, parseArgs, preflight, rel,
  requireUrl, resolveOutDir, resolveTargets, toolVersions, writeJson, writeText,
} from './lib/common.mjs';
import { visitPages, summariseOverflow, summariseConsole, collectFacts } from './lib/visit.mjs';
import { checkLinks, crawl } from './lib/links.mjs';
import { checkForms } from './lib/forms.mjs';
import { checkA11y } from './lib/a11y.mjs';
import { runLighthouse } from './lib/lighthouse.mjs';
import { checkBrowsers } from './lib/browsers.mjs';
import { buildGates, buildMarkdown, verdictOf } from './lib/report.mjs';

function selectChecks(only, skip) {
  for (const name of [...only, ...skip]) if (!ALL_CHECKS.includes(name)) throw new UsageError(`Unknown check "${name}". Checks: ${ALL_CHECKS.join(', ')}`);
  const base = only.length ? ALL_CHECKS.filter((c) => only.includes(c)) : ALL_CHECKS;
  const checks = base.filter((c) => !skip.includes(c));
  if (!checks.length) throw new UsageError('No checks left to run.');
  return checks;
}

const errText = (err) => String(err?.message || err).split('\n')[0].slice(0, 300);

export async function runQa(options) {
  const started = Date.now();
  const baseUrl = requireUrl(options.url);
  const checks = selectChecks(listArg(options.only), listArg(options.skip));
  const skipped = ALL_CHECKS.filter((c) => !checks.includes(c));
  const has = (c) => checks.includes(c);
  let targets = resolveTargets(baseUrl, listArg(options.paths));

  const ready = await preflight(targets[0].url);
  if (!ready.ok) {
    throw new UsageError(`Cannot reach ${targets[0].url} (${ready.error || 'HTTP ' + ready.status}). Start the site first, for example "npm run start" in the project's site folder or "node tools/qa/serve.mjs <dir>".`);
  }

  const { dir: outDir, runId } = resolveOutDir({ project: options.project, out: options.out, label: options.label });
  await ensureDir(outDir);
  log(`QA run ${runId}`);
  log(`  site    ${baseUrl.href}`);
  log(`  output  ${rel(STUDIO_ROOT, outDir) || outDir}`);
  log(`  checks  ${checks.join(', ')}${skipped.length ? `   (not run: ${skipped.join(', ')})` : ''}`);

  const results = {};
  let facts = [];
  let crawlInfo = null;
  let chromiumVersion = null;
  const needsChromium = ['screenshots', 'overflow', 'console', 'links', 'forms', 'a11y'].some(has) || options.crawl;

  if (needsChromium) {
    const browser = await chromium.launch({ headless: true });
    chromiumVersion = browser.version();
    try {
      if (options.crawl) {
        const max = options.crawl === true ? 25 : Math.max(1, parseInt(options.crawl, 10) || 25);
        const found = await crawl({ browser, start: targets, max });
        targets = resolveTargets(baseUrl, found.pages.map((u) => { const x = new URL(u); return x.pathname + x.search; }));
        crawlInfo = { max, pages: targets.length, truncated: found.truncated };
        log(`  crawl   ${targets.length} page(s)${found.truncated ? ' (limit reached, more exist)' : ''}`);
      }
      log(`  pages   ${targets.map((t) => t.path).join(', ')}`);

      if (has('screenshots') || has('overflow') || has('console')) {
        const widths = VIEWPORTS.map((v) => v.width);
        try {
          const visits = await visitPages({
            browser, targets, widths, outDir,
            want: { screenshots: has('screenshots'), overflow: has('overflow'), console: has('console') },
          });
          facts = collectFacts(visits);
          if (has('screenshots')) {
            const count = visits.reduce((n, v) => n + Object.keys(v.screenshots).length, 0);
            const failed = visits.filter((v) => v.error).length;
            results.screenshots = { count, widths, failed, pass: failed === 0 };
            log(`  [${failed ? 'fail' : 'ok'}] screenshots: ${count} files at ${widths.length} widths`);
          }
          if (has('overflow')) { results.overflow = summariseOverflow(visits); log(`  [${results.overflow.pass ? 'ok' : 'fail'}] overflow: ${results.overflow.failures.length} overflowing of ${results.overflow.checked} page views`); }
          if (has('console')) { results.console = summariseConsole(visits); log(`  [${results.console.pass ? 'ok' : 'fail'}] console: ${results.console.pageErrors.length} uncaught, ${results.console.consoleErrors.length} console errors, ${results.console.firstPartyFailed.length} failed first-party requests`); }
        } catch (err) {
          for (const c of ['screenshots', 'overflow', 'console']) if (has(c)) results[c] = { toolError: errText(err), pass: false };
          log(`  [error] page visits: ${errText(err)}`);
        }
      }
      if (has('links')) {
        try { results.links = await checkLinks({ browser, targets, external: !!options.external }); log(`  [${results.links.pass ? 'ok' : 'fail'}] links: ${results.links.broken.length} broken of ${results.links.internalChecked} internal URLs`); }
        catch (err) { results.links = { toolError: errText(err), pass: false }; log(`  [error] links: ${errText(err)}`); }
      }
      if (has('forms')) {
        try { results.forms = await checkForms({ browser, targets }); log(`  [${results.forms.pass ? 'ok' : 'fail'}] forms: ${results.forms.unlabelled.length} unlabelled of ${results.forms.fields + results.forms.buttons} controls`); }
        catch (err) { results.forms = { toolError: errText(err), pass: false }; log(`  [error] forms: ${errText(err)}`); }
      }
      if (has('a11y')) {
        try { results.a11y = await checkA11y({ browser, targets, outDir }); log(`  [${results.a11y.pass ? 'ok' : 'fail'}] a11y (axe): ${results.a11y.counts.critical} critical, ${results.a11y.counts.serious} serious, ${results.a11y.counts.moderate} moderate, ${results.a11y.counts.minor} minor`); }
        catch (err) { results.a11y = { toolError: errText(err), pass: false }; log(`  [error] a11y: ${errText(err)}`); }
      }
    } finally {
      await browser.close().catch(() => {});
    }
  } else {
    log(`  pages   ${targets.map((t) => t.path).join(', ')}`);
  }

  if (has('lighthouse')) {
    try {
      const runs = Math.max(1, parseInt(options['lh-runs'], 10) || 1);
      results.lighthouse = await runLighthouse({ targets, outDir, presets: ['mobile', 'desktop'], runs });
      results.lighthouse.pass = results.lighthouse.errors.length === 0 && results.lighthouse.results.length > 0;
      if (!results.lighthouse.results.length) results.lighthouse.toolError = results.lighthouse.errors[0]?.error || 'No Lighthouse result';
      const m = results.lighthouse.results.filter((r) => r.preset === 'mobile');
      log(`  [${results.lighthouse.toolError ? 'error' : results.lighthouse.targetsMet ? 'ok' : 'miss'}] lighthouse (lab): ${m.map((r) => `${r.slug} mobile P${r.scores.performance} A${r.scores.accessibility} BP${r.scores['best-practices']} SEO${r.scores.seo}`).join('; ') || results.lighthouse.toolError}`);
    } catch (err) { results.lighthouse = { toolError: errText(err), pass: false }; log(`  [error] lighthouse: ${errText(err)}`); }
  }
  if (has('browsers')) {
    try { results.browsers = await checkBrowsers({ targets, outDir }); log(`  [${results.browsers.pass ? 'ok' : 'fail'}] browsers: ${results.browsers.engines.map((e) => `${e.name} ${e.launched ? e.version : 'NOT RUN'}`).join(', ')}; ${results.browsers.problems.length} problem(s)`); }
    catch (err) { results.browsers = { toolError: errText(err), pass: false }; log(`  [error] browsers: ${errText(err)}`); }
  }

  const gates = buildGates(results);
  const verdict = verdictOf(gates, results);
  const run = {
    meta: {
      tool: 'studio-qa', runId, label: options.label && options.label !== true ? String(options.label) : null,
      baseUrl: baseUrl.href, targets, checks, skipped, crawl: crawlInfo,
      startedAt: new Date(started).toLocaleString('sv-SE'), durationMs: Date.now() - started,
      versions: toolVersions(), chromiumVersion, viewports: VIEWPORTS.map((v) => `${v.width}x${v.height}`),
      outDir: rel(STUDIO_ROOT, outDir) || outDir,
    },
    verdict, gates, facts, results,
  };
  run.meta.durationMs = Date.now() - started;
  await writeJson(path.join(outDir, 'report.json'), run);
  await writeText(path.join(outDir, 'report.md'), buildMarkdown(run));

  log('');
  for (const g of gates) log(`  ${g.status.toUpperCase().padEnd(8)} ${g.title}`);
  log('');
  log(`Verdict: ${verdict.verdict}`);
  log(`Report:  ${rel(STUDIO_ROOT, path.join(outDir, 'report.md'))}`);
  return { exitCode: verdict.exitCode, outDir, run };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  cli(async () => {
    const args = parseArgs(process.argv.slice(2), { booleans: ['external', 'help'] });
    if (args.help) { log('Usage: node tools/qa/run-qa.mjs --url <base-url> (--project <slug> | --out <dir>) [--paths /,/pricing] [--only <checks>] [--skip <checks>] [--label <text>] [--crawl [max]] [--external] [--lh-runs <n>]'); log(`Checks: ${ALL_CHECKS.join(', ')}`); return 0; }
    const { exitCode } = await runQa(args);
    return exitCode;
  });
}
