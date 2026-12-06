// Link check: every anchor on the given pages. Internal links must resolve; external links are optional and advisory.
import { gotoSettled, pool } from './common.mjs';

const COLLECT_FN = `(() => Array.from(document.querySelectorAll('a')).map((a) => ({
  raw: a.getAttribute('href'),
  resolved: a.href || null,
  text: ((a.innerText || '').trim() || a.getAttribute('aria-label') || (a.querySelector('img') ? 'image: ' + (a.querySelector('img').getAttribute('alt') || 'no alt') : '')).replace(/\\s+/g, ' ').slice(0, 80),
  hashTargetExists: (() => {
    const raw = a.getAttribute('href') || '';
    if (!raw.startsWith('#') || raw === '#' || raw.toLowerCase() === '#top') return null;
    let id = raw.slice(1);
    try { id = decodeURIComponent(id); } catch (e) {}
    return !!(document.getElementById(id) || document.getElementsByName(id).length);
  })(),
})))()`;

async function fetchStatus(request, url, { wantBody = false } = {}) {
  try {
    const res = await request.get(url, { timeout: 20000, maxRedirects: 8, failOnStatusCode: false });
    const status = res.status();
    let body = null;
    if (wantBody && status < 400 && /html/i.test(res.headers()['content-type'] || '')) body = await res.text().catch(() => null);
    await res.dispose().catch(() => {});
    return { status, body };
  } catch (err) {
    return { status: null, error: String(err.message || err).split('\n')[0].slice(0, 160) };
  }
}

/**
 * Check links on each target page.
 * Returns broken internal links (gate), warnings, and the internal pages discovered (used by --crawl).
 */
export async function checkLinks({ browser, targets, external = false, onProgress = () => {} }) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const origin = new URL(targets[0].url).origin;
  const broken = []; const warnings = []; const pageErrors = [];
  const internal = new Map();   // url without hash -> { refs: [{page, raw, text, hash}] }
  const externalLinks = new Map();
  let total = 0; let skipped = 0;

  for (const target of targets) {
    const page = await context.newPage();
    try {
      await gotoSettled(page, target.url);
      const anchors = await page.evaluate(COLLECT_FN);
      for (const a of anchors) {
        total++;
        const raw = (a.raw ?? '').trim();
        if (a.raw === null) { warnings.push({ page: target.url, href: '(no href)', text: a.text, reason: 'Anchor without href: not a link and not keyboard focusable. Use a button for actions.' }); continue; }
        if (raw === '' || raw === '#') { warnings.push({ page: target.url, href: raw || '(empty)', text: a.text, reason: 'Placeholder link: goes nowhere.' }); continue; }
        if (/^javascript:/i.test(raw)) { warnings.push({ page: target.url, href: raw.slice(0, 60), text: a.text, reason: 'javascript: link. Use a button for actions.' }); continue; }
        if (/^(mailto|tel|sms|data|blob):/i.test(raw)) { skipped++; continue; }
        if (raw.startsWith('#')) {
          if (a.hashTargetExists === false) broken.push({ page: target.url, href: raw, text: a.text, status: null, reason: 'In-page anchor target not found' });
          continue;
        }
        let url;
        try { url = new URL(a.resolved); } catch { broken.push({ page: target.url, href: raw, text: a.text, status: null, reason: 'Malformed URL' }); continue; }
        if (!/^https?:$/.test(url.protocol)) { skipped++; continue; }
        const hash = url.hash ? decodeURIComponent(url.hash.slice(1)) : null;
        url.hash = '';
        const store = url.origin === origin ? internal : externalLinks;
        if (!store.has(url.href)) store.set(url.href, { refs: [] });
        store.get(url.href).refs.push({ page: target.url, raw, text: a.text, hash });
      }
    } catch (err) {
      pageErrors.push({ page: target.url, error: String(err.message || err).split('\n')[0].slice(0, 200) });
    }
    await page.close().catch(() => {});
    onProgress(target);
  }

  const request = context.request;
  const internalUrls = [...internal.keys()];
  const discovered = [];
  await pool(internalUrls, 6, async (url) => {
    const entry = internal.get(url);
    const wantBody = entry.refs.some((r) => r.hash);
    const res = await fetchStatus(request, url, { wantBody });
    entry.status = res.status;
    if (res.status === null || res.status >= 400) {
      for (const ref of entry.refs) broken.push({ page: ref.page, href: ref.raw, text: ref.text, status: res.status, reason: res.status ? `HTTP ${res.status}` : res.error || 'Request failed' });
      return;
    }
    discovered.push(url);
    if (wantBody && res.body) {
      for (const ref of entry.refs) {
        if (!ref.hash) continue;
        const escaped = ref.hash.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const found = new RegExp(`\\b(id|name)\\s*=\\s*["']?${escaped}["'\\s>]`).test(res.body);
        if (!found) warnings.push({ page: ref.page, href: ref.raw, text: ref.text, reason: `Anchor #${ref.hash} not found in the server HTML of the target page (it may be added by script: check by hand).` });
      }
    }
  });

  const externalResults = { checked: 0, problems: [] };
  if (external) {
    const urls = [...externalLinks.keys()];
    externalResults.checked = urls.length;
    await pool(urls, 4, async (url) => {
      const res = await fetchStatus(request, url);
      if (res.status === null || res.status >= 400) {
        const blocked = [401, 403, 405, 429, 999].includes(res.status);
        for (const ref of externalLinks.get(url).refs) {
          externalResults.problems.push({ page: ref.page, href: url, text: ref.text, status: res.status, reason: blocked ? `HTTP ${res.status}: the site may be refusing automated requests, check by hand` : res.status ? `HTTP ${res.status}` : res.error || 'Request failed' });
        }
      }
    });
  }

  await context.close();
  return {
    pagesChecked: targets.length - pageErrors.length,
    totalAnchors: total,
    internalChecked: internalUrls.length,
    externalFound: externalLinks.size,
    externalChecked: external,
    skippedSchemes: skipped,
    broken, warnings, external: externalResults, pageErrors,
    discovered,
    pass: broken.length === 0 && pageErrors.length === 0,
  };
}

/** Breadth-first discovery of internal HTML pages, for run-qa --crawl. */
export async function crawl({ browser, start, max = 25 }) {
  const origin = new URL(start[0].url).origin;
  const queue = start.map((t) => t.url);
  const seen = new Set(queue.map((u) => u.replace(/#.*$/, '')));
  const pages = [];
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  while (queue.length && pages.length < max) {
    const url = queue.shift();
    const page = await context.newPage();
    try {
      const response = await gotoSettled(page, url, { timeout: 30000 });
      const type = response?.headers()['content-type'] || '';
      if (response && response.status() < 400 && /html/i.test(type)) {
        pages.push(url);
        const hrefs = await page.evaluate(() => Array.from(document.querySelectorAll('a[href]')).map((a) => a.href));
        for (const href of hrefs) {
          let u; try { u = new URL(href); } catch { continue; }
          if (u.origin !== origin || !/^https?:$/.test(u.protocol)) continue;
          u.hash = '';
          if (/\.(pdf|zip|png|jpe?g|webp|avif|gif|svg|mp4|webm|mp3|xml|json|txt|ico|css|js)$/i.test(u.pathname)) continue;
          if (seen.has(u.href)) continue;
          seen.add(u.href);
          queue.push(u.href);
        }
      }
    } catch { /* unreachable pages are reported by the link check */ }
    await page.close().catch(() => {});
  }
  await context.close();
  return { pages, truncated: queue.length > 0 };
}
