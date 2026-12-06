// Accessibility: the automated axe-core pass plus tab-order evidence for the manual keyboard walk-through.
// An axe pass is not an accessibility pass. The manual protocol in the accessibility-audit skill is still required.
import path from 'node:path';
import { AxeBuilder } from '@axe-core/playwright';
import { CSS_PATH_FN, ensureDir, gotoSettled, writeJson } from './common.mjs';

const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const A11Y_WIDTHS = [{ width: 1440, height: 900, mobile: false }, { width: 375, height: 812, mobile: true }];

const TAB_SNAPSHOT_FN = `(() => {
  ${CSS_PATH_FN}
  window.__qaPath = qaCssPath;
  window.__qaStyle = (el) => {
    const cs = getComputedStyle(el);
    return [cs.outlineStyle, cs.outlineWidth, cs.outlineColor, cs.outlineOffset, cs.boxShadow, cs.borderTopColor, cs.borderBottomColor, cs.borderBottomWidth, cs.backgroundColor, cs.color, cs.textDecorationLine, cs.textDecorationColor].join('|');
  };
  window.__qaBefore = new WeakMap();
  const focusable = document.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex], [contenteditable=""], [contenteditable="true"], audio[controls], video[controls]');
  for (const el of focusable) window.__qaBefore.set(el, window.__qaStyle(el));
  return {
    focusableCount: focusable.length,
    positiveTabindex: Array.from(document.querySelectorAll('[tabindex]')).filter((el) => Number(el.getAttribute('tabindex')) > 0).map((el) => ({ selector: qaCssPath(el), tabindex: el.getAttribute('tabindex') })),
  };
})()`;

const TAB_STEP_FN = `(() => {
  const el = document.activeElement;
  if (!el || el === document.body || el === document.documentElement) return { none: true };
  const r = el.getBoundingClientRect();
  const cs = getComputedStyle(el);
  const before = window.__qaBefore.get(el);
  const now = window.__qaStyle(el);
  const name = ((el.getAttribute('aria-label') || el.innerText || el.getAttribute('value') || el.getAttribute('placeholder') || el.getAttribute('title') || '') + '').replace(/\\s+/g, ' ').trim().slice(0, 60);
  return {
    selector: window.__qaPath(el),
    tag: el.tagName.toLowerCase(),
    role: el.getAttribute('role'),
    name,
    inViewport: r.bottom > 0 && r.right > 0 && r.top < window.innerHeight && r.left < window.innerWidth,
    zeroSize: r.width < 1 || r.height < 1,
    transparent: Number(cs.opacity) === 0,
    styleChanged: before === undefined ? null : before !== now,
    target: { width: Math.round(r.width), height: Math.round(r.height) },
  };
})()`;

async function tabWalk(page, max = 80) {
  const setup = await page.evaluate(TAB_SNAPSHOT_FN);
  const stops = [];
  let noneCount = 0;
  for (let i = 0; i < max; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(80);
    const step = await page.evaluate(TAB_STEP_FN).catch(() => ({ none: true }));
    if (step.none) { noneCount++; if (noneCount >= 2) break; continue; }
    if (stops.length > 1 && step.selector === stops[0].selector) break;   // cycle complete
    stops.push(step);
  }
  const flags = [];
  if (setup.focusableCount > 0 && stops.length === 0) flags.push({ type: 'no-focus-stops', note: 'Tab reached no element although focusable elements exist.' });
  for (let i = 2; i < stops.length; i++) {
    if (stops[i].selector === stops[i - 1].selector && stops[i].selector === stops[i - 2].selector) { flags.push({ type: 'possible-trap', selector: stops[i].selector, note: 'Focus stayed on the same element for three Tab presses.' }); break; }
  }
  for (const s of stops) {
    if (s.zeroSize || s.transparent || !s.inViewport) flags.push({ type: 'focus-not-visible', selector: s.selector, note: 'Focused element is not visible on screen (zero size, transparent or off screen).' });
    else if (s.styleChanged === false) flags.push({ type: 'no-focus-indicator-detected', selector: s.selector, note: 'No style change detected on focus. Check by eye (WCAG 2.2 SC 2.4.7 Focus Visible).' });
  }
  for (const p of setup.positiveTabindex) flags.push({ type: 'positive-tabindex', selector: p.selector, note: `tabindex="${p.tabindex}" overrides the natural order.` });
  const first = stops[0];
  return {
    focusableCount: setup.focusableCount,
    stops: stops.length,
    reachedLimit: stops.length >= max,
    firstStop: first ? { selector: first.selector, name: first.name } : null,
    skipLinkFirst: !!first && /skip/i.test(first.name),
    order: stops.map((s, i) => ({ n: i + 1, selector: s.selector, tag: s.tag, name: s.name, visible: !(s.zeroSize || s.transparent || !s.inViewport), indicatorDetected: s.styleChanged, target: s.target })),
    flags,
  };
}

function summariseViolation(v) {
  return {
    id: v.id, impact: v.impact, help: v.help, helpUrl: v.helpUrl,
    wcag: v.tags.filter((t) => /^wcag\d{3,4}$/.test(t)).map((t) => t.replace(/^wcag(\d)(\d)(\d+)$/, '$1.$2.$3')),
    bestPracticeOnly: v.tags.includes('best-practice') && !v.tags.some((t) => /^wcag/.test(t)),
    nodes: v.nodes.length,
    examples: v.nodes.slice(0, 5).map((n) => ({ target: n.target.flat().join(' '), summary: (n.failureSummary || '').replace(/\s+/g, ' ').slice(0, 260) })),
  };
}

export async function checkA11y({ browser, targets, outDir, onProgress = () => {} }) {
  const axeDir = await ensureDir(path.join(outDir, 'axe'));
  const pages = []; const pageErrors = [];
  for (const vp of A11Y_WIDTHS) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.mobile, hasTouch: vp.mobile });
    for (const target of targets) {
      const page = await context.newPage();
      try {
        await gotoSettled(page, target.url);
        const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
        const rawFile = path.join(axeDir, `${target.slug}-${vp.width}.json`);
        await writeJson(rawFile, results);
        await page.evaluate(() => window.scrollTo(0, 0));
        const keyboard = await tabWalk(page);
        const tabFile = path.join(axeDir, `${target.slug}-${vp.width}-taborder.json`);
        await writeJson(tabFile, keyboard);
        pages.push({
          url: target.url, slug: target.slug, width: vp.width,
          axeVersion: results.testEngine?.version || null,
          violations: results.violations.map(summariseViolation),
          incomplete: results.incomplete.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length })),
          passes: results.passes.length,
          rawFile: `axe/${path.basename(rawFile)}`,
          keyboard: { ...keyboard, order: undefined, file: `axe/${path.basename(tabFile)}` },
        });
      } catch (err) {
        pageErrors.push({ page: target.url, width: vp.width, error: String(err.message || err).split('\n')[0].slice(0, 240) });
      }
      await page.close().catch(() => {});
      onProgress(target, vp.width);
    }
    await context.close();
  }

  // Merge violations across widths: one row per page and rule, with the widths it appeared at.
  const merged = new Map();
  for (const p of pages) {
    for (const v of p.violations) {
      const key = p.url + '|' + v.id;
      if (!merged.has(key)) merged.set(key, { page: p.url, ...v, widths: [p.width] });
      else { const m = merged.get(key); m.widths.push(p.width); m.nodes = Math.max(m.nodes, v.nodes); }
    }
  }
  const violations = [...merged.values()];
  const order = { critical: 0, serious: 1, moderate: 2, minor: 3 };
  violations.sort((a, b) => (order[a.impact] ?? 9) - (order[b.impact] ?? 9));
  const counts = { critical: 0, serious: 0, moderate: 0, minor: 0 };
  for (const v of violations) if (v.impact in counts) counts[v.impact]++;
  const incompleteIds = [...new Set(pages.flatMap((p) => p.incomplete.map((i) => i.id)))];
  const keyboardFlags = pages.flatMap((p) => p.keyboard.flags.map((f) => ({ page: p.url, width: p.width, ...f })));
  return {
    pagesChecked: [...new Set(pages.map((p) => p.url))].length,
    widths: A11Y_WIDTHS.map((w) => w.width),
    tags: AXE_TAGS,
    axeVersion: pages[0]?.axeVersion || null,
    counts, violations, incompleteIds, keyboardFlags, pages, pageErrors,
    pass: counts.critical === 0 && counts.serious === 0 && pageErrors.length === 0,
  };
}
