// Cross-engine smoke test: Chromium, Firefox and WebKit through Playwright.
// WebKit on Windows approximates Safari. It is not Safari. Test on a real Apple device before launch.
import path from 'node:path';
import * as playwright from 'playwright';
import { ensureDir, gotoSettled } from './common.mjs';

const ENGINES = ['chromium', 'firefox', 'webkit'];
const WIDTHS = [{ width: 390, height: 844 }, { width: 1440, height: 900 }];

const OVERFLOW_SIMPLE = `(() => {
  const root = document.documentElement;
  const ox = (el) => (el ? getComputedStyle(el).overflowX : 'visible');
  const masked = ['hidden', 'clip'].includes(ox(root)) || ['hidden', 'clip'].includes(ox(document.body));
  const sw = Math.max(root.scrollWidth, document.body ? document.body.scrollWidth : 0);
  return { viewportWidth: root.clientWidth, scrollWidth: sw, exceeds: sw > root.clientWidth + 1 && !masked };
})()`;

export async function checkBrowsers({ targets, outDir, onProgress = () => {} }) {
  const dir = await ensureDir(path.join(outDir, 'browsers'));
  const engines = [];
  for (const name of ENGINES) {
    const engine = { name, version: null, launched: false, launchError: null, pages: [] };
    let browser;
    try {
      browser = await playwright[name].launch({ headless: true });
      engine.launched = true;
      engine.version = browser.version();
    } catch (err) {
      engine.launchError = String(err.message || err).split('\n')[0].slice(0, 300);
      engines.push(engine);
      continue;
    }
    for (const vp of WIDTHS) {
      const context = await browser.newContext({ viewport: vp });
      for (const target of targets) {
        const page = await context.newPage();
        const record = { url: target.url, width: vp.width, status: null, error: null, pageErrors: [], overflow: null, screenshot: null };
        page.on('pageerror', (err) => record.pageErrors.push(String(err.message || err).slice(0, 300)));
        try {
          const response = await gotoSettled(page, target.url);
          record.status = response ? response.status() : null;
          record.overflow = await page.evaluate(OVERFLOW_SIMPLE);
          const file = path.join(dir, `${target.slug}-${name}-${vp.width}.png`);
          await page.screenshot({ path: file, fullPage: false, animations: 'disabled' });
          record.screenshot = `browsers/${path.basename(file)}`;
        } catch (err) {
          record.error = String(err.message || err).split('\n')[0].slice(0, 300);
        }
        page.removeAllListeners();
        await page.close().catch(() => {});
        engine.pages.push(record);
        onProgress(name, target, vp.width);
      }
      await context.close();
    }
    await browser.close().catch(() => {});
    engines.push(engine);
  }
  const problems = [];
  for (const e of engines) {
    if (!e.launched) { problems.push({ engine: e.name, kind: 'not-run', note: `Engine did not launch: ${e.launchError}` }); continue; }
    for (const p of e.pages) {
      if (p.error) problems.push({ engine: e.name, kind: 'load', url: p.url, width: p.width, note: p.error });
      else if (p.status !== null && p.status >= 400) problems.push({ engine: e.name, kind: 'load', url: p.url, width: p.width, note: `HTTP ${p.status}` });
      for (const msg of p.pageErrors) problems.push({ engine: e.name, kind: 'uncaught-error', url: p.url, width: p.width, note: msg });
      if (p.overflow?.exceeds) problems.push({ engine: e.name, kind: 'overflow', url: p.url, width: p.width, note: `scrollWidth ${p.overflow.scrollWidth} in a ${p.overflow.viewportWidth} viewport` });
    }
  }
  const notRun = engines.filter((e) => !e.launched).map((e) => e.name);
  return {
    engines: engines.map((e) => ({ name: e.name, version: e.version, launched: e.launched, launchError: e.launchError, pagesChecked: e.pages.length })),
    widths: WIDTHS.map((w) => w.width),
    detail: engines,
    problems, notRun,
    pass: problems.length === 0,
    note: 'WebKit on Windows approximates Safari; it is not Safari.',
  };
}
