// Page visits in Chromium: screenshots, horizontal overflow, console and network errors, page facts.
import path from 'node:path';
import { VIEWPORTS, CSS_PATH_FN, ensureDir, gotoSettled, scrollThrough } from './common.mjs';

const OVERFLOW_FN = `(() => {
  ${CSS_PATH_FN}
  const root = document.documentElement;
  const body = document.body;
  const vw = root.clientWidth;
  const sw = Math.max(root.scrollWidth, body ? body.scrollWidth : 0);
  const ox = (el) => (el ? getComputedStyle(el).overflowX : 'visible');
  const masked = ['hidden', 'clip'].includes(ox(root)) || ['hidden', 'clip'].includes(ox(body));
  const exceeds = sw > vw + 1;
  const offenders = [];
  if (exceeds && body) {
    const clippedByAncestor = (el) => {
      for (let p = el.parentElement; p && p !== body && p !== root; p = p.parentElement) {
        const o = getComputedStyle(p).overflowX;
        if (o !== 'visible') return true;
      }
      return false;
    };
    const over = [];
    for (const el of body.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.right <= vw + 1) continue;
      const cs = getComputedStyle(el);
      if (cs.position === 'fixed' || cs.display === 'none') continue;
      if (clippedByAncestor(el)) continue;
      over.push(el);
    }
    const set = new Set(over);
    for (const el of over) {
      let hasOverChild = false;
      for (const child of el.children) { if (set.has(child)) { hasOverChild = true; break; } }
      if (hasOverChild) continue;
      const r = el.getBoundingClientRect();
      offenders.push({ selector: qaCssPath(el), right: Math.round(r.right), width: Math.round(r.width), overBy: Math.round(r.right - vw) });
    }
    offenders.sort((a, b) => b.overBy - a.overBy);
  }
  return { viewportWidth: vw, scrollWidth: sw, exceeds, masked, offenders: offenders.slice(0, 8) };
})()`;

const FACTS_FN = `(() => {
  const meta = (name) => document.querySelector('meta[name="' + name + '"]')?.getAttribute('content') || null;
  const viewport = meta('viewport');
  return {
    title: document.title || null,
    lang: document.documentElement.getAttribute('lang') || null,
    description: meta('description'),
    viewportMeta: viewport,
    viewportOk: !!viewport && /width\\s*=\\s*device-width/i.test(viewport),
    h1Count: document.querySelectorAll('h1').length,
    h1: (document.querySelector('h1')?.innerText || '').trim().slice(0, 120) || null,
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') || null,
    hasMain: !!document.querySelector('main, [role="main"]'),
    documentHeight: document.documentElement.scrollHeight,
  };
})()`;

function sameOrigin(a, b) { try { return new URL(a).origin === new URL(b).origin; } catch { return false; } }

/**
 * Visit every target at every width.
 * want: { screenshots, overflow, console } booleans. Returns one record per target and width.
 */
export async function visitPages({ browser, targets, widths, outDir, want, onProgress = () => {} }) {
  const viewports = widths.map((w) => VIEWPORTS.find((v) => v.width === w) || { width: w, height: Math.round(w * 0.65), mobile: w < 800, label: 'custom' });
  const shotsDir = path.join(outDir, 'screenshots');
  if (want.screenshots) await ensureDir(shotsDir);
  const visits = [];

  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
      isMobile: vp.mobile,
      hasTouch: vp.mobile,
    });
    for (const target of targets) {
      const page = await context.newPage();
      const record = {
        url: target.url, path: target.path, slug: target.slug, width: vp.width, height: vp.height,
        status: null, error: null, pageErrors: [], consoleErrors: [], failedRequests: [], badResponses: [],
        overflow: null, facts: null, screenshots: {},
      };
      page.on('pageerror', (err) => record.pageErrors.push({ message: String(err.message || err).slice(0, 500) }));
      page.on('console', (msg) => {
        if (msg.type() !== 'error') return;
        const loc = msg.location();
        record.consoleErrors.push({ text: msg.text().slice(0, 500), source: loc?.url ? `${loc.url}:${loc.lineNumber ?? 0}` : null });
      });
      page.on('requestfailed', (req) => {
        record.failedRequests.push({ url: req.url(), reason: req.failure()?.errorText || 'failed', type: req.resourceType(), firstParty: sameOrigin(req.url(), target.url) });
      });
      page.on('response', (res) => {
        if (res.status() >= 400) record.badResponses.push({ url: res.url(), status: res.status(), type: res.request().resourceType(), firstParty: sameOrigin(res.url(), target.url) });
      });
      try {
        const response = await gotoSettled(page, target.url);
        record.status = response ? response.status() : null;
        await scrollThrough(page);
        record.facts = await page.evaluate(FACTS_FN);
        if (want.overflow) record.overflow = await page.evaluate(OVERFLOW_FN);
        if (want.screenshots) {
          const full = path.join(shotsDir, `${target.slug}-${vp.width}.png`);
          const fold = path.join(shotsDir, `${target.slug}-${vp.width}-fold.png`);
          await page.screenshot({ path: fold, fullPage: false, animations: 'disabled' });
          await page.screenshot({ path: full, fullPage: true, animations: 'disabled' });
          record.screenshots = { full: path.basename(full), fold: path.basename(fold) };
        }
      } catch (err) {
        record.error = String(err.message || err).split('\n')[0].slice(0, 300);
      }
      page.removeAllListeners();
      await page.close().catch(() => {});
      visits.push(record);
      onProgress(record);
    }
    await context.close();
  }
  return visits;
}

/** Reduce visit records to the overflow result. */
export function summariseOverflow(visits) {
  const failures = []; const maskedWarnings = []; const viewportMetaMissing = [];
  for (const v of visits) {
    if (v.error || !v.overflow) continue;
    if (v.overflow.exceeds && !v.overflow.masked) failures.push({ url: v.url, width: v.width, scrollWidth: v.overflow.scrollWidth, overBy: v.overflow.scrollWidth - v.overflow.viewportWidth, offenders: v.overflow.offenders });
    else if (v.overflow.exceeds && v.overflow.masked) maskedWarnings.push({ url: v.url, width: v.width, scrollWidth: v.overflow.scrollWidth, offenders: v.overflow.offenders });
    if (v.facts && !v.facts.viewportOk && v.width === 375) viewportMetaMissing.push({ url: v.url, viewportMeta: v.facts.viewportMeta });
  }
  const loadErrors = visits.filter((v) => v.error).map((v) => ({ url: v.url, width: v.width, error: v.error }));
  return {
    checked: visits.filter((v) => v.overflow).length,
    widths: [...new Set(visits.map((v) => v.width))],
    failures, maskedWarnings, viewportMetaMissing, loadErrors,
    pass: failures.length === 0 && loadErrors.length === 0 && viewportMetaMissing.length === 0,
  };
}

/** Reduce visit records to the console and network result. Entries are de-duplicated across widths. */
export function summariseConsole(visits) {
  const dedupe = (items, keyFn) => {
    const map = new Map();
    for (const item of items) {
      const key = keyFn(item);
      if (map.has(key)) { const e = map.get(key); if (!e.widths.includes(item.width)) e.widths.push(item.width); } else map.set(key, { ...item, widths: [item.width] });
    }
    return [...map.values()].map(({ width, ...rest }) => rest);
  };
  const pageErrors = []; const consoleErrors = []; const resourceMessages = []; const firstPartyFailed = []; const thirdPartyFailed = []; const loadErrors = [];
  for (const v of visits) {
    if (v.error) { loadErrors.push({ url: v.url, width: v.width, error: v.error }); continue; }
    if (v.status !== null && v.status >= 400) firstPartyFailed.push({ page: v.url, url: v.url, status: v.status, reason: `HTTP ${v.status}`, type: 'document', width: v.width });
    for (const e of v.pageErrors) pageErrors.push({ page: v.url, message: e.message, width: v.width });
    for (const e of v.consoleErrors) {
      const item = { page: v.url, text: e.text, source: e.source, width: v.width };
      if (/Failed to load resource/i.test(e.text)) resourceMessages.push(item); else consoleErrors.push(item);
    }
    for (const r of v.badResponses) (r.firstParty ? firstPartyFailed : thirdPartyFailed).push({ page: v.url, url: r.url, status: r.status, reason: `HTTP ${r.status}`, type: r.type, width: v.width });
    for (const r of v.failedRequests) {
      if (/ERR_ABORTED/.test(r.reason)) continue;
      (r.firstParty ? firstPartyFailed : thirdPartyFailed).push({ page: v.url, url: r.url, status: null, reason: r.reason, type: r.type, width: v.width });
    }
  }
  const out = {
    pagesChecked: [...new Set(visits.map((v) => v.url))].length,
    pageErrors: dedupe(pageErrors, (e) => e.page + '|' + e.message),
    consoleErrors: dedupe(consoleErrors, (e) => e.page + '|' + e.text),
    resourceMessages: dedupe(resourceMessages, (e) => e.page + '|' + e.text + '|' + e.source),
    firstPartyFailed: dedupe(firstPartyFailed, (e) => e.page + '|' + e.url + '|' + e.reason),
    thirdPartyFailed: dedupe(thirdPartyFailed, (e) => e.page + '|' + e.url + '|' + e.reason),
    loadErrors,
  };
  out.pass = out.pageErrors.length === 0 && out.consoleErrors.length === 0 && out.firstPartyFailed.length === 0 && out.loadErrors.length === 0;
  return out;
}

export function collectFacts(visits) {
  const facts = [];
  const seen = new Set();
  for (const v of visits) {
    if (!v.facts || seen.has(v.url)) continue;
    seen.add(v.url);
    facts.push({ url: v.url, path: v.path, status: v.status, ...v.facts });
  }
  return facts;
}
