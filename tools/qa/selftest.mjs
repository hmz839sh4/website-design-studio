#!/usr/bin/env node
// Self-test: proves the toolkit passes a sound site and catches each planted defect in a broken one.
//   node tools/qa/selftest.mjs [--quick]
// --quick skips Lighthouse and the Firefox and WebKit pass.
// Writes reports/qa/selftest/<run-id>/ with both full reports and selftest.md. Exit code 0 only when every expectation holds.
import path from 'node:path';
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { QA_DIR, STUDIO_ROOT, cli, ensureDir, log, makeRunId, parseArgs, rel, toolVersions, writeText } from './lib/common.mjs';
import { startServer } from './serve.mjs';

function run(script, args) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [path.join(QA_DIR, script), ...args], { cwd: STUDIO_ROOT, env: process.env });
    let out = '';
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { out += d; });
    child.on('close', (code) => resolve({ code, out }));
  });
}

cli(async () => {
  const args = parseArgs(process.argv.slice(2), { booleans: ['quick'] });
  const parent = await ensureDir(path.join(STUDIO_ROOT, 'reports', 'qa', 'selftest'));
  const runId = makeRunId(args.quick ? 'quick' : null, parent);
  const outDir = await ensureDir(path.join(parent, runId));
  const checks = [];
  const expect = (name, ok, detail) => { checks.push({ name, ok: !!ok, detail }); log(`  ${ok ? '[ok]  ' : '[FAIL]'} ${name}${detail ? '  (' + detail + ')' : ''}`); };
  const readReport = (dir) => { try { return JSON.parse(fs.readFileSync(path.join(dir, 'report.json'), 'utf8')); } catch { return null; } };
  const gate = (report, id) => report?.gates.find((g) => g.id === id)?.status;

  log(`Self-test ${runId}`);
  const good = await startServer({ dir: path.join(QA_DIR, 'fixtures', 'good'), port: 0, quiet: true });
  const bad = await startServer({ dir: path.join(QA_DIR, 'fixtures', 'bad'), port: 0, quiet: true });
  let goodReport = null; let badReport = null;
  try {
    // 1. The sound fixture must pass every automated gate.
    log(`\n1. Sound fixture at ${good.url}`);
    const goodDir = path.join(outDir, 'good');
    const goodArgs = ['--url', good.url, '--out', goodDir, '--paths', '/,/contact.html', '--label', 'selftest-good'];
    if (args.quick) goodArgs.push('--skip', 'lighthouse,browsers');
    const g = await run('run-qa.mjs', goodArgs);
    fs.writeFileSync(path.join(outDir, 'good-output.txt'), g.out);
    goodReport = readReport(goodDir);
    expect('run-qa exits 0 on the sound fixture', g.code === 0, `exit code ${g.code}`);
    expect('report.md and report.json written', fs.existsSync(path.join(goodDir, 'report.md')) && !!goodReport);
    for (const id of ['overflow', 'console', 'links', 'forms', 'axe']) expect(`gate "${id}" passes on the sound fixture`, gate(goodReport, id) === 'pass', `status ${gate(goodReport, id)}`);
    const shots = fs.existsSync(path.join(goodDir, 'screenshots')) ? fs.readdirSync(path.join(goodDir, 'screenshots')).filter((f) => f.endsWith('.png')) : [];
    expect('24 screenshots: 2 pages x 6 widths x full page and first viewport', shots.length === 24, `${shots.length} files`);
    expect('screenshots are real images', shots.length > 0 && shots.every((f) => fs.statSync(path.join(goodDir, 'screenshots', f)).size > 2000));
    if (!args.quick) {
      const lh = goodReport?.results.lighthouse;
      expect('Lighthouse produced scores for both presets', lh && !lh.toolError && lh.results.length === 4 && lh.results.every((r) => typeof r.scores.performance === 'number'), lh?.toolError || `${lh?.results?.length ?? 0} results`);
      const br = goodReport?.results.browsers;
      expect('Chromium, Firefox and WebKit all launched and loaded the pages', br && !br.toolError && br.engines.every((e) => e.launched) && br.pass, br ? br.engines.map((e) => `${e.name} ${e.launched ? e.version : 'not run'}`).join(', ') : 'no result');
    }

    // 2. The broken fixture must fail, and each planted defect must be reported.
    log(`\n2. Broken fixture at ${bad.url}`);
    const badDir = path.join(outDir, 'bad');
    const b = await run('run-qa.mjs', ['--url', bad.url, '--out', badDir, '--skip', 'lighthouse,browsers', '--label', 'selftest-bad']);
    fs.writeFileSync(path.join(outDir, 'bad-output.txt'), b.out);
    badReport = readReport(badDir);
    expect('run-qa exits 1 on the broken fixture', b.code === 1, `exit code ${b.code}`);
    const r = badReport?.results || {};
    expect('overflow caught at 375 and 390 only', gate(badReport, 'overflow') === 'fail' && JSON.stringify((r.overflow?.failures || []).map((f) => f.width).sort((x, y) => x - y)) === '[375,390]', `widths ${(r.overflow?.failures || []).map((f) => f.width).join(', ')}`);
    expect('overflowing element identified', (r.overflow?.failures || []).every((f) => f.offenders.some((o) => /wide/.test(o.selector))));
    expect('uncaught error caught', (r.console?.pageErrors || []).some((e) => /Planted uncaught error/.test(e.message)));
    expect('console error caught', (r.console?.consoleErrors || []).some((e) => /Planted console error/.test(e.text)));
    expect('missing image caught as a failed first-party request', (r.console?.firstPartyFailed || []).some((e) => /missing-photo\.png/.test(e.url)));
    expect('broken internal link caught', (r.links?.broken || []).some((l) => /page-that-does-not-exist/.test(l.href)));
    expect('broken in-page anchor caught', (r.links?.broken || []).some((l) => l.href === '#nowhere'));
    expect('anchor without href reported as a warning', (r.links?.warnings || []).some((l) => /without href/.test(l.reason)));
    expect('placeholder-only field caught', (r.forms?.unlabelled || []).some((u) => u.kind === 'field' && /Placeholder only/.test(u.reason)));
    expect('unnamed button caught', (r.forms?.unlabelled || []).some((u) => u.kind === 'button'));
    const rules = (r.a11y?.violations || []).map((v) => v.id);
    expect('axe: image without alt (critical)', rules.includes('image-alt'));
    expect('axe: low contrast (serious)', rules.includes('color-contrast'));
    expect('axe: missing page language (serious)', rules.includes('html-has-lang'));
    expect('gate "axe" fails on the broken fixture', gate(badReport, 'axe') === 'fail');
    expect('keyboard evidence flags the positive tabindex', (r.a11y?.keyboardFlags || []).some((k) => k.type === 'positive-tabindex'));

    // 3. Single-check commands and visual diff.
    log('\n3. Single commands');
    const one = path.join(outDir, 'single');
    const s = await run('screenshots.mjs', ['--url', good.url, '--out', one, '--widths', '375,1440']);
    expect('screenshots.mjs captures the requested widths', s.code === 0 && fs.existsSync(path.join(one, 'screenshots', 'home-375.png')) && fs.existsSync(path.join(one, 'screenshots', 'home-1440.png')), `exit code ${s.code}`);
    const l = await run('links.mjs', ['--url', bad.url, '--out', one]);
    expect('links.mjs exits 1 on the broken fixture', l.code === 1, `exit code ${l.code}`);
    const f = await run('forms.mjs', ['--url', good.url, '--out', one, '--paths', '/contact.html']);
    expect('forms.mjs exits 0 on the labelled form', f.code === 0, `exit code ${f.code}`);
    const c = await run('console.mjs', ['--url', bad.url, '--out', one]);
    expect('console.mjs exits 1 on the broken fixture', c.code === 1, `exit code ${c.code}`);
    const a = await run('a11y.mjs', ['--url', good.url, '--out', one]);
    expect('a11y.mjs exits 0 on the sound fixture', a.code === 0, `exit code ${a.code}`);
    const shot = path.join(one, 'screenshots', 'home-1440.png');
    const same = await run('visual-diff.mjs', ['--actual', shot, '--expected', shot, '--out', path.join(one, 'diff-same.png'), '--max-diff-percent', '0']);
    expect('visual-diff reports zero difference for identical images', same.code === 0 && /"diffPixels": 0\b/.test(same.out), `exit code ${same.code}`);
    const differ = await run('visual-diff.mjs', ['--actual', shot, '--expected', path.join(one, 'screenshots', 'home-375.png'), '--out', path.join(one, 'diff-different.png'), '--max-diff-percent', '1']);
    expect('visual-diff flags different images and a size mismatch', differ.code === 1 && /"sizeMatch": false/.test(differ.out), `exit code ${differ.code}`);
    const usage = await run('run-qa.mjs', ['--url', 'http://localhost:9', '--out', path.join(one, 'unreachable')]);
    expect('run-qa exits 2 when the site cannot be reached', usage.code === 2, `exit code ${usage.code}`);
  } finally {
    await good.close(); await bad.close();
  }

  const failed = checks.filter((x) => !x.ok);
  const v = toolVersions();
  const lh = goodReport?.results?.lighthouse;
  const br = goodReport?.results?.browsers;
  const md = [
    `# QA toolkit self-test: ${failed.length ? 'FAILED' : 'PASSED'}`, '',
    `- Run: \`${runId}\`${args.quick ? ' (quick: Lighthouse and the Firefox and WebKit pass were not run)' : ''}`,
    `- Date: ${new Date().toLocaleString('sv-SE')} (local)`,
    `- Tools: Node ${v.node}, Playwright ${v.playwright}, axe-core ${v.axeCore}, Lighthouse ${v.lighthouse}`,
    `- Expectations: ${checks.length - failed.length} of ${checks.length} held`, '',
    '| Expectation | Result | Detail |', '| :- | :- | :- |',
    ...checks.map((x) => `| ${x.name} | ${x.ok ? 'ok' : 'FAILED'} | ${x.detail || ''} |`), '',
    '## Measured on the sound fixture', '',
    lh && !lh.toolError ? ['| Page | Preset | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |', '| :- | :- | :- | :- | :- | :- | :- | :- | :- |',
      ...lh.results.map((x) => `| ${new URL(x.url).pathname} | ${x.preset} | ${x.scores.performance} | ${x.scores.accessibility} | ${x.scores['best-practices']} | ${x.scores.seo} | ${x.metrics.lcp === null ? 'n/a' : (x.metrics.lcp / 1000).toFixed(2) + ' s'} | ${x.metrics.tbt === null ? 'n/a' : Math.round(x.metrics.tbt) + ' ms'} | ${x.metrics.cls === null ? 'n/a' : x.metrics.cls.toFixed(3)} |`),
      '', 'Lighthouse lab values for a tiny static fixture on localhost. They show the tool runs; they say nothing about a real site.'].join('\n') : 'Lighthouse: not run in this self-test.',
    '',
    br && !br.toolError ? `Engines: ${br.engines.map((e) => `${e.name} ${e.launched ? e.version : 'NOT RUN (' + e.launchError + ')'}`).join(', ')}.` : 'Browser engines: not run in this self-test.',
    '', '## Evidence', '',
    `- Sound fixture report: \`${rel(STUDIO_ROOT, path.join(outDir, 'good', 'report.md'))}\``,
    `- Broken fixture report: \`${rel(STUDIO_ROOT, path.join(outDir, 'bad', 'report.md'))}\``,
    `- Command output: \`good-output.txt\`, \`bad-output.txt\` in this folder`, '',
  ].join('\n');
  await writeText(path.join(outDir, 'selftest.md'), md);
  log(`\n${checks.length - failed.length} of ${checks.length} expectations held.`);
  log(`Self-test ${failed.length ? 'FAILED' : 'PASSED'}. Summary: ${rel(STUDIO_ROOT, path.join(outDir, 'selftest.md'))}`);
  return failed.length ? 1 : 0;
});
