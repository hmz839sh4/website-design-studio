// Turns check results into the hard gates, the verdict and report.md.
// Rule: a result is only ever stated from a check that ran. Anything else is written as "not run".

const ms = (n) => (n === null || n === undefined ? 'n/a' : n >= 1000 ? `${(n / 1000).toFixed(2)} s` : `${Math.round(n)} ms`);
const cell = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const short = (url) => { try { const u = new URL(url); return u.pathname + u.search; } catch { return url; } };
const table = (head, rows) => (rows.length ? ['| ' + head.join(' | ') + ' |', '| ' + head.map(() => ':-').join(' | ') + ' |', ...rows.map((r) => '| ' + r.map(cell).join(' | ') + ' |')].join('\n') : '');

function state(results, key) {
  const r = results[key];
  if (!r) return 'not run';
  if (r.toolError) return 'error';
  return r.pass ? 'pass' : 'fail';
}

export function buildGates(results) {
  const { overflow, console: con, links, forms, a11y, browsers } = results;
  const gates = [];

  // Cross-engine findings feed the same two gates: the gates are about the site, not about one engine.
  const xOverflow = browsers && !browsers.toolError ? browsers.problems.filter((p) => p.kind === 'overflow') : [];
  const xErrors = browsers && !browsers.toolError ? browsers.problems.filter((p) => p.kind === 'uncaught-error' || p.kind === 'load') : [];

  let s = state(results, 'overflow');
  if (s === 'pass' && xOverflow.length) s = 'fail';
  gates.push({
    id: 'overflow', title: 'No horizontal overflow at any of the six widths', status: s,
    evidence: !overflow ? 'Check not run.' : overflow.toolError ? `Tool error: ${overflow.toolError}` :
      [`${overflow.checked} page views at widths ${overflow.widths.join(', ')}.`,
        overflow.failures.length ? `${overflow.failures.length} with overflow.` : 'None overflow.',
        overflow.viewportMetaMissing.length ? `${overflow.viewportMetaMissing.length} page(s) lack a width=device-width viewport meta tag.` : '',
        overflow.loadErrors.length ? `${overflow.loadErrors.length} page view(s) failed to load.` : '',
        overflow.maskedWarnings.length ? `${overflow.maskedWarnings.length} page view(s) have overflow hidden by overflow-x on the page (warning).` : '',
        xOverflow.length ? `${xOverflow.length} overflow finding(s) in other engines.` : ''].filter(Boolean).join(' '),
  });

  s = state(results, 'console');
  if (s === 'pass' && xErrors.length) s = 'fail';
  gates.push({
    id: 'console', title: 'Zero uncaught console errors and zero failed first-party requests', status: s,
    evidence: !con ? 'Check not run.' : con.toolError ? `Tool error: ${con.toolError}` :
      [`${con.pagesChecked} page(s).`, `Uncaught errors: ${con.pageErrors.length}.`, `Console errors: ${con.consoleErrors.length}.`, `Failed first-party requests: ${con.firstPartyFailed.length}.`,
        con.thirdPartyFailed.length ? `Failed third-party requests (warning): ${con.thirdPartyFailed.length}.` : '',
        con.loadErrors.length ? `Pages that failed to load: ${con.loadErrors.length}.` : '',
        xErrors.length ? `${xErrors.length} load or uncaught-error finding(s) in other engines.` : ''].filter(Boolean).join(' '),
  });

  gates.push({
    id: 'links', title: 'Zero broken internal links', status: state(results, 'links'),
    evidence: !links ? 'Check not run.' : links.toolError ? `Tool error: ${links.toolError}` :
      `${links.totalAnchors} anchors on ${links.pagesChecked} page(s); ${links.internalChecked} distinct internal URLs requested. Broken: ${links.broken.length}. Warnings: ${links.warnings.length}.${links.externalChecked ? ` External problems (advisory): ${links.external.problems.length} of ${links.external.checked}.` : ` External links found but not checked: ${links.externalFound}.`}`,
  });

  gates.push({
    id: 'forms', title: 'Every form control labelled', status: state(results, 'forms'),
    evidence: !forms ? 'Check not run.' : forms.toolError ? `Tool error: ${forms.toolError}` :
      `${forms.forms} form(s), ${forms.fields} field(s), ${forms.buttons} button(s) on ${forms.pagesChecked} page(s). Unlabelled: ${forms.unlabelled.length}. Advisories: ${forms.advisories.length}.`,
  });

  gates.push({
    id: 'axe', title: 'Zero axe violations of impact serious or critical', status: state(results, 'a11y'),
    evidence: !a11y ? 'Check not run.' : a11y.toolError ? `Tool error: ${a11y.toolError}` :
      `axe-core ${a11y.axeVersion || ''} on ${a11y.pagesChecked} page(s) at widths ${a11y.widths.join(' and ')}. Critical: ${a11y.counts.critical}. Serious: ${a11y.counts.serious}. Moderate: ${a11y.counts.moderate}. Minor: ${a11y.counts.minor}. Needs manual review: ${a11y.incompleteIds.length} rule(s).`,
  });

  gates.push({
    id: 'keyboard', title: 'Keyboard walk-through completed', status: 'manual',
    evidence: a11y && !a11y.toolError
      ? `Not decided by this tool. Tab-order evidence was captured (axe/*-taborder.json) with ${a11y.keyboardFlags.length} flag(s) to check by hand. The walk-through is done by a person or agent following the accessibility-audit skill.`
      : 'Not decided by this tool. No tab-order evidence captured in this run.',
  });
  gates.push({
    id: 'judged', title: 'No judged criterion scored below 3', status: 'manual',
    evidence: 'Scored by the Design Critic from the screenshots of this run (10-critique/critique-r<N>.md).',
  });
  return gates;
}

export function verdictOf(gates, results) {
  const auto = gates.filter((g) => g.status !== 'manual');
  const toolErrors = Object.entries(results).filter(([, r]) => r && r.toolError).map(([k]) => k);
  if (auto.some((g) => g.status === 'fail')) return { verdict: 'FAIL', exitCode: 1, toolErrors };
  if (toolErrors.length) return { verdict: 'TOOL ERROR', exitCode: 2, toolErrors };
  if (auto.some((g) => g.status === 'not run')) return { verdict: 'INCOMPLETE', exitCode: 0, toolErrors };
  return { verdict: 'PASS (automated gates only)', exitCode: 0, toolErrors };
}

function criteriaRows(results, gates) {
  const g = Object.fromEntries(gates.map((x) => [x.id, x.status]));
  const lh = results.lighthouse && !results.lighthouse.toolError ? results.lighthouse : null;
  const score = (preset, cat) => { const r = lh?.results.filter((x) => x.preset === preset); if (!r?.length) return null; return Math.min(...r.map((x) => x.scores[cat] ?? 0)); };
  const lhText = (cat) => {
    if (!results.lighthouse) return 'not run';
    if (results.lighthouse.toolError) return `tool error: ${results.lighthouse.toolError}`;
    const m = score('mobile', cat); const d = score('desktop', cat);
    return [m !== null ? `mobile ${m}` : null, d !== null ? `desktop ${d}` : null].filter(Boolean).join(', ') + ' (lowest page, lab)';
  };
  const b = results.browsers;
  return [
    ['1', 'Visual originality', 'judged', 'not scored here: Design Critic'],
    ['2', 'Brand consistency', 'judged', 'not scored here: Design Critic'],
    ['3', 'Typography', 'judged', 'not scored here: Design Critic'],
    ['4', 'Composition', 'judged', 'not scored here: Design Critic'],
    ['5', 'Visual hierarchy', 'judged', 'not scored here: Design Critic'],
    ['6', 'Whitespace', 'judged', 'not scored here: Design Critic'],
    ['7', 'Navigation', 'judged and measured', `links: ${g.links}; keyboard walk-through: manual`],
    ['8', 'Mobile responsiveness', 'measured', `overflow: ${g.overflow}; screenshots still need review by eye`],
    ['9', 'Accessibility', 'measured', `axe: ${g.axe}; manual WCAG 2.2 AA checks still required`],
    ['10', 'Performance', 'measured', `Lighthouse performance: ${lhText('performance')}`],
    ['11', 'SEO', 'measured', `Lighthouse SEO: ${lhText('seo')}; technical-seo checklist still required`],
    ['12', 'Browser compatibility', 'measured', !b ? 'not run' : b.toolError ? `tool error: ${b.toolError}` : `${b.engines.map((e) => `${e.name} ${e.launched ? e.version : 'NOT RUN'}`).join(', ')}: ${b.pass ? 'pass' : `${b.problems.length} problem(s)`}`],
    ['13', 'Functional correctness', 'measured', `links: ${g.links}; form labels: ${g.forms}; interactive behaviour is tested by hand with the Playwright MCP tools`],
    ['14', 'Console errors', 'measured', `${g.console}`],
  ];
}

export function buildMarkdown(run) {
  const { meta, results, gates, verdict } = run;
  const L = [];
  const push = (...lines) => L.push(...lines);
  push(`# QA report: ${meta.baseUrl}`, '');
  push(`- Run: \`${meta.runId}\`${meta.label ? ` (${meta.label})` : ''}`);
  push(`- Date: ${meta.startedAt} (local), duration ${Math.round(meta.durationMs / 1000)} s`);
  push(`- Pages: ${meta.targets.map((t) => '`' + t.path + '`').join(', ')}${meta.crawl ? ` (found by crawl${meta.crawl.truncated ? ', truncated at the limit' : ''})` : ''}`);
  push(`- Checks requested: ${meta.checks.join(', ')}`);
  if (meta.skipped.length) push(`- Checks not run: ${meta.skipped.join(', ')}`);
  push(`- Tools: Playwright ${meta.versions.playwright}, axe-core ${meta.versions.axeCore}, Lighthouse ${meta.versions.lighthouse}, Node ${meta.versions.node}${meta.chromiumVersion ? `, Chromium ${meta.chromiumVersion}` : ''}`);
  push('', `## Verdict: ${verdict.verdict}`, '');
  if (verdict.verdict.startsWith('PASS')) push('Every automated hard gate ran and passed. Two gates are decided by people, not by this tool, and are listed as manual below. This verdict does not say the site is accessible, original or finished.');
  if (verdict.verdict === 'INCOMPLETE') push('No automated gate failed, but at least one was not run. The site has not passed until those checks run.');
  if (verdict.verdict === 'FAIL') push('At least one hard gate failed. Findings are listed below with where and what.');
  if (verdict.verdict === 'TOOL ERROR') push(`A check could not complete (${verdict.toolErrors.join(', ')}). Its gate is undecided.`);
  push('', '## Hard gates', '');
  push(table(['Gate', 'Result', 'Evidence'], gates.map((g) => [g.title, g.status.toUpperCase(), g.evidence])));

  push('', '## The fourteen criteria', '');
  push(table(['#', 'Criterion', 'Kind', 'This run'], criteriaRows(results, gates)));

  const lh = results.lighthouse;
  push('', '## Lighthouse (lab data)', '');
  if (!lh) push('Not run.');
  else if (lh.toolError) push(`Tool error: ${lh.toolError}`);
  else {
    push('Lab numbers under Lighthouse simulated throttling. They are not field data. INP cannot be measured in the lab; Total Blocking Time is the proxy. Studio targets apply to the mobile preset: Performance 90, Accessibility 100, Best Practices 95, SEO 95.', '');
    push(table(['Page', 'Preset', 'Perf', 'A11y', 'Best practices', 'SEO', 'LCP', 'TBT', 'CLS', 'FCP', 'Runs'],
      lh.results.map((r) => [short(r.url), r.preset, r.scores.performance, r.scores.accessibility, r.scores['best-practices'], r.scores.seo, ms(r.metrics.lcp), ms(r.metrics.tbt), r.metrics.cls === null ? 'n/a' : r.metrics.cls.toFixed(3), ms(r.metrics.fcp), `${r.runs} (${r.aggregation})`])));
    const missed = lh.results.flatMap((r) => r.targetsMissed.map((m) => [short(r.url), m.category, m.score ?? 'n/a', m.target]));
    push('', missed.length ? '**Studio targets missed (mobile):**' : '**Studio targets (mobile): all met.**', '');
    if (missed.length) push(table(['Page', 'Category', 'Score', 'Target'], missed));
    const fails = lh.results.flatMap((r) => Object.entries(r.failing).flatMap(([cat, list]) => list.map((a) => [short(r.url), r.preset, cat, a.title, a.display || ''])));
    if (fails.length) push('', '**Audits below 0.9:**', '', table(['Page', 'Preset', 'Category', 'Audit', 'Value'], fails.slice(0, 40)));
    if (lh.errors.length) push('', '**Runs that failed:**', '', table(['Page', 'Preset', 'Run', 'Error'], lh.errors.map((e) => [short(e.url), e.preset, e.run, e.error])));
    const warnings = [...new Set(lh.results.flatMap((r) => r.warnings))];
    if (warnings.length) push('', '**Lighthouse warnings:** ' + warnings.map(cell).join(' / '));
  }

  push('', '## Findings', '');
  const o = results.overflow;
  push('### Horizontal overflow', '');
  if (!o) push('Not run.'); else if (o.toolError) push(`Tool error: ${o.toolError}`);
  else {
    if (!o.failures.length && !o.maskedWarnings.length && !o.viewportMetaMissing.length && !o.loadErrors.length) push('None found.');
    if (o.failures.length) push(table(['Page', 'Width', 'Over by', 'Elements extending past the viewport', 'Severity'], o.failures.map((f) => [short(f.url), f.width, `${f.overBy}px`, f.offenders.map((x) => `\`${x.selector}\` (+${x.overBy}px)`).join('; ') || 'not identified', 'blocker'])));
    if (o.viewportMetaMissing.length) push('', table(['Page', 'Problem', 'Severity'], o.viewportMetaMissing.map((f) => [short(f.url), `No width=device-width viewport meta tag (found: ${f.viewportMeta || 'none'})`, 'blocker'])));
    if (o.maskedWarnings.length) push('', 'Overflow hidden by `overflow-x` on html or body. Nothing scrolls sideways, but content may be cut off. Check these by eye:', '', table(['Page', 'Width', 'Elements', 'Severity'], o.maskedWarnings.map((f) => [short(f.url), f.width, f.offenders.map((x) => `\`${x.selector}\``).join('; ') || 'not identified', 'minor'])));
    if (o.loadErrors.length) push('', table(['Page', 'Width', 'Load error'], o.loadErrors.map((f) => [short(f.url), f.width, f.error])));
  }

  const c = results.console;
  push('', '### Console and network', '');
  if (!c) push('Not run.'); else if (c.toolError) push(`Tool error: ${c.toolError}`);
  else {
    if (c.pass && !c.thirdPartyFailed.length) push('None found.');
    if (c.pageErrors.length) push('**Uncaught errors**', '', table(['Page', 'Message', 'Widths', 'Severity'], c.pageErrors.map((e) => [short(e.page), e.message, e.widths.join(', '), 'blocker'])), '');
    if (c.consoleErrors.length) push('**Console errors**', '', table(['Page', 'Message', 'Source', 'Severity'], c.consoleErrors.map((e) => [short(e.page), e.text, e.source || '', 'major'])), '');
    if (c.firstPartyFailed.length) push('**Failed first-party requests**', '', table(['Page', 'Request', 'Result', 'Type', 'Severity'], c.firstPartyFailed.map((e) => [short(e.page), short(e.url), e.reason, e.type, 'blocker'])), '');
    if (c.thirdPartyFailed.length) push('**Failed third-party requests (warning, not a gate)**', '', table(['Page', 'Request', 'Result'], c.thirdPartyFailed.map((e) => [short(e.page), e.url, e.reason])), '');
    if (c.loadErrors.length) push('**Pages that did not load**', '', table(['Page', 'Width', 'Error'], c.loadErrors.map((e) => [short(e.url), e.width, e.error])));
  }

  const l = results.links;
  push('', '### Links', '');
  if (!l) push('Not run.'); else if (l.toolError) push(`Tool error: ${l.toolError}`);
  else {
    if (l.pass && !l.warnings.length && !l.external.problems.length) push('None found.');
    if (l.broken.length) push('**Broken internal links**', '', table(['On page', 'Link', 'Text', 'Result', 'Severity'], l.broken.map((b) => [short(b.page), b.href, b.text, b.reason, 'blocker'])), '');
    if (l.warnings.length) push('**Warnings**', '', table(['On page', 'Link', 'Text', 'Note'], l.warnings.map((b) => [short(b.page), b.href, b.text, b.reason])), '');
    if (l.external.problems.length) push('**External links (advisory)**', '', table(['On page', 'Link', 'Result'], l.external.problems.map((b) => [short(b.page), b.href, b.reason])), '');
    if (l.pageErrors.length) push(table(['Page', 'Error'], l.pageErrors.map((e) => [short(e.page), e.error])));
  }

  const f = results.forms;
  push('', '### Forms and controls', '');
  if (!f) push('Not run.'); else if (f.toolError) push(`Tool error: ${f.toolError}`);
  else {
    if (f.pass && !f.advisories.length) push(f.fields + f.buttons === 0 ? 'No form controls found on the pages tested.' : 'None found.');
    if (f.unlabelled.length) push('**Unlabelled controls**', '', table(['Page', 'Element', 'Kind', 'Problem', 'Severity'], f.unlabelled.map((u) => [short(u.page), `\`${u.selector}\``, `${u.kind}${u.type ? ' ' + u.type : ''}`, u.reason, 'blocker'])), '');
    if (f.advisories.length) push('**Advisories**', '', table(['Page', 'Element', 'Note'], f.advisories.map((u) => [short(u.page), `\`${u.selector}\``, u.note])));
    push('', 'Submission, validation messages and error recovery are not exercised by this check. Test them by hand with the Playwright MCP tools.');
  }

  const a = results.a11y;
  push('', '### Accessibility (automated part only)', '');
  if (!a) push('Not run.'); else if (a.toolError) push(`Tool error: ${a.toolError}`);
  else {
    push('Automated checks find only some accessibility problems. Passing here does not mean the site meets WCAG 2.2 AA. The manual protocol in the accessibility-audit skill is required.', '');
    if (a.violations.length) push(table(['Page', 'Rule', 'Impact', 'WCAG', 'Elements', 'Widths', 'First element', 'Help'], a.violations.map((v) => [short(v.page), v.id, v.impact, v.wcag.join(', ') || (v.bestPracticeOnly ? 'best practice' : ''), v.nodes, v.widths.join(', '), `\`${v.examples[0]?.target || ''}\``, v.help])));
    else push('No axe violations.');
    if (a.incompleteIds.length) push('', `Rules axe could not decide and that need a manual check: ${a.incompleteIds.map((i) => '`' + i + '`').join(', ')}.`);
    push('', '**Tab-order evidence (for the manual keyboard walk-through)**', '');
    push(table(['Page', 'Width', 'Focusable', 'Tab stops', 'First stop', 'Skip link first', 'Flags'], a.pages.map((p) => [short(p.url), p.width, p.keyboard.focusableCount, `${p.keyboard.stops}${p.keyboard.reachedLimit ? ' (limit reached)' : ''}`, p.keyboard.firstStop ? p.keyboard.firstStop.name || p.keyboard.firstStop.selector : 'none', p.keyboard.skipLinkFirst ? 'yes' : 'no', p.keyboard.flags.length])));
    if (a.keyboardFlags.length) push('', table(['Page', 'Width', 'Flag', 'Element', 'Note'], a.keyboardFlags.slice(0, 40).map((k) => [short(k.page), k.width, k.type, `\`${k.selector || ''}\``, k.note])));
    if (a.pageErrors.length) push('', table(['Page', 'Width', 'Error'], a.pageErrors.map((e) => [short(e.page), e.width, e.error])));
  }

  const b = results.browsers;
  push('', '### Browser engines', '');
  if (!b) push('Not run.'); else if (b.toolError) push(`Tool error: ${b.toolError}`);
  else {
    push(table(['Engine', 'Version', 'Launched', 'Page views'], b.engines.map((e) => [e.name, e.version || 'n/a', e.launched ? 'yes' : `NO: ${e.launchError}`, e.pagesChecked])));
    push('', b.problems.length ? table(['Engine', 'Kind', 'Page', 'Width', 'Note'], b.problems.map((p) => [p.engine, p.kind, p.url ? short(p.url) : '', p.width || '', p.note])) : 'No load failures, uncaught errors or overflow in any engine that ran.');
    push('', `${b.note} Viewport screenshots per engine are in \`browsers/\`.`);
  }

  if (run.facts?.length) {
    push('', '## Page facts', '');
    push(table(['Page', 'Status', 'Title', 'lang', 'h1 count', 'Meta description', 'Viewport meta', 'main landmark'], run.facts.map((x) => [x.path, x.status, x.title || 'MISSING', x.lang || 'MISSING', x.h1Count, x.description ? `${x.description.length} chars` : 'MISSING', x.viewportOk ? 'ok' : 'MISSING', x.hasMain ? 'yes' : 'no'])));
  }

  if (results.screenshots && !results.screenshots.toolError) {
    push('', '## Screenshots', '');
    push(`${results.screenshots.count} files in \`screenshots/\`: \`<page>-<width>.png\` is the full page, \`<page>-<width>-fold.png\` is the first viewport. Review every width by eye; this tool does not judge them.`);
  }

  push('', '## Not covered by this run', '');
  push('- The six judged criteria (visual originality, brand consistency, typography, composition, visual hierarchy, whitespace) and the judged half of navigation: the Design Critic scores these from the screenshots.');
  push('- Manual WCAG 2.2 AA checks: keyboard operation, focus visibility and order, screen reader spot checks, zoom to 200 percent, reflow at 320 CSS pixels, text spacing, target size, motion.');
  push('- Interactive behaviour: menus, form submission and validation, error states.');
  push('- Field performance (real-user LCP, INP, CLS). A new site has no field data.');
  push('- Real Safari and real devices.');
  push('', `Machine-readable results: \`report.json\` in this folder.`, '');
  return L.join('\n');
}
