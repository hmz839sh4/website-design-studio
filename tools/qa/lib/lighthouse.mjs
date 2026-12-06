// Lighthouse lab runs. These are lab numbers under simulated throttling, not field data.
// Lighthouse cannot measure INP; Total Blocking Time is the lab proxy.
import path from 'node:path';
import net from 'node:net';
import fs from 'node:fs/promises';
import lighthouse, { desktopConfig } from 'lighthouse';
import { chromium } from 'playwright';
import { ensureDir, median } from './common.mjs';

export const TARGETS_MOBILE = { performance: 90, accessibility: 100, 'best-practices': 95, seo: 95 };
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo'];
const METRICS = {
  fcp: 'first-contentful-paint',
  lcp: 'largest-contentful-paint',
  tbt: 'total-blocking-time',
  cls: 'cumulative-layout-shift',
  si: 'speed-index',
};

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => { const { port } = server.address(); server.close(() => resolve(port)); });
  });
}

async function runOnce(url, preset) {
  const port = await freePort();
  const browser = await chromium.launch({ headless: true, args: [`--remote-debugging-port=${port}`] });
  try {
    const flags = { port, output: ['json', 'html'], logLevel: 'error', onlyCategories: CATEGORIES };
    const result = await lighthouse(url, flags, preset === 'desktop' ? desktopConfig : undefined);
    if (!result) throw new Error('Lighthouse returned no result');
    return result;
  } finally {
    await browser.close().catch(() => {});
  }
}

function extract(lhr) {
  const scores = {};
  for (const c of CATEGORIES) { const s = lhr.categories?.[c]?.score; scores[c] = typeof s === 'number' ? Math.round(s * 100) : null; }
  const metrics = {};
  for (const [key, id] of Object.entries(METRICS)) { const n = lhr.audits?.[id]?.numericValue; metrics[key] = typeof n === 'number' ? n : null; }
  const failing = {};
  for (const c of CATEGORIES) {
    const refs = lhr.categories?.[c]?.auditRefs || [];
    failing[c] = refs.map((r) => lhr.audits[r.id]).filter((a) => a && typeof a.score === 'number' && a.score < 0.9 && !['informative', 'notApplicable', 'manual'].includes(a.scoreDisplayMode))
      .sort((a, b) => a.score - b.score).slice(0, 12).map((a) => ({ id: a.id, title: a.title, score: a.score, display: a.displayValue || null }));
  }
  return { scores, metrics, failing, warnings: lhr.runWarnings || [], runtimeError: lhr.runtimeError?.message || null, lighthouseVersion: lhr.lighthouseVersion, userAgent: lhr.environment?.hostUserAgent || null };
}

/**
 * Run Lighthouse for each target and preset. With runs > 1 the reported value is the median.
 * presets: ['mobile'], ['desktop'] or both.
 */
export async function runLighthouse({ targets, outDir, presets = ['mobile', 'desktop'], runs = 1, onProgress = () => {} }) {
  const dir = await ensureDir(path.join(outDir, 'lighthouse'));
  const results = []; const errors = [];
  for (const target of targets) {
    for (const preset of presets) {
      const samples = []; const files = [];
      for (let i = 1; i <= runs; i++) {
        try {
          const result = await runOnce(target.url, preset);
          const suffix = runs > 1 ? `-run${i}` : '';
          const base = path.join(dir, `${target.slug}-${preset}${suffix}`);
          const [json, html] = Array.isArray(result.report) ? result.report : [result.report, null];
          await fs.writeFile(base + '.json', json, 'utf8');
          if (html) await fs.writeFile(base + '.html', html, 'utf8');
          files.push(`lighthouse/${path.basename(base)}.json`);
          const data = extract(result.lhr);
          if (data.runtimeError) throw new Error(data.runtimeError);
          samples.push(data);
        } catch (err) {
          errors.push({ url: target.url, preset, run: i, error: String(err.message || err).split('\n')[0].slice(0, 300) });
        }
        onProgress(target, preset, i);
      }
      if (!samples.length) continue;
      const scores = {}; const metrics = {};
      for (const c of CATEGORIES) { const m = median(samples.map((s) => s.scores[c])); scores[c] = m === null ? null : Math.round(m); }
      for (const key of Object.keys(METRICS)) metrics[key] = median(samples.map((s) => s.metrics[key]));
      const last = samples[samples.length - 1];
      const targetsMissed = preset === 'mobile'
        ? CATEGORIES.filter((c) => scores[c] === null || scores[c] < TARGETS_MOBILE[c]).map((c) => ({ category: c, score: scores[c], target: TARGETS_MOBILE[c] }))
        : [];
      results.push({
        url: target.url, slug: target.slug, preset, runs: samples.length, aggregation: samples.length > 1 ? 'median' : 'single run',
        scores, metrics,
        thresholds: { lcpGood: metrics.lcp !== null ? metrics.lcp <= 2500 : null, clsGood: metrics.cls !== null ? metrics.cls <= 0.1 : null },
        failing: last.failing, warnings: last.warnings, targetsMissed, files,
        lighthouseVersion: last.lighthouseVersion, userAgent: last.userAgent,
      });
    }
  }
  return {
    kind: 'lab (Lighthouse, simulated throttling). Not field data. INP is not measurable in the lab; TBT is the proxy.',
    presets, runsPerPage: runs, results, errors,
    targets: TARGETS_MOBILE,
    targetsMet: results.filter((r) => r.preset === 'mobile').every((r) => r.targetsMissed.length === 0) && errors.length === 0 && results.length > 0,
  };
}
