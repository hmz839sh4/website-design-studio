// Shared helpers for the studio QA toolkit. No dependencies beyond Node and Playwright.
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';

const require = createRequire(import.meta.url);

export const QA_DIR = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
export const STUDIO_ROOT = path.resolve(QA_DIR, '..', '..');

// The six fixed test widths from .claude/rules/quality-standards.md. Heights are typical device heights.
export const VIEWPORTS = [
  { width: 375, height: 812, mobile: true, label: 'small phone' },
  { width: 390, height: 844, mobile: true, label: 'phone' },
  { width: 768, height: 1024, mobile: true, label: 'tablet portrait' },
  { width: 1024, height: 768, mobile: false, label: 'tablet landscape, small laptop' },
  { width: 1440, height: 900, mobile: false, label: 'laptop' },
  { width: 1920, height: 1080, mobile: false, label: 'desktop' },
];

export const ALL_CHECKS = ['screenshots', 'overflow', 'console', 'links', 'forms', 'a11y', 'lighthouse', 'browsers'];

export const REFERENCE_CATEGORIES = [
  'saas', 'ecommerce', 'dashboards', 'corporate', 'portfolios', 'editorial',
  'mobile', 'typography', 'colour', 'animation', 'photography', 'illustration',
];

export class UsageError extends Error {}

/** Parse `--key value`, `--key=value` and bare `--flag`. Positionals land in `_`. */
export function parseArgs(argv, { booleans = [] } = {}) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith('--')) { out._.push(token); continue; }
    const eq = token.indexOf('=');
    if (eq > -1) { out[token.slice(2, eq)] = token.slice(eq + 1); continue; }
    const key = token.slice(2);
    const next = argv[i + 1];
    if (booleans.includes(key) || next === undefined || next.startsWith('--')) { out[key] = true; continue; }
    out[key] = next; i++;
  }
  return out;
}

export function listArg(value) {
  if (value === undefined || value === true || value === '') return [];
  return String(value).split(',').map((s) => s.trim()).filter(Boolean);
}

export function requireUrl(value) {
  if (!value || value === true) throw new UsageError('Missing --url <base-url>, for example --url http://localhost:3000');
  let url;
  try { url = new URL(String(value)); } catch { throw new UsageError(`Not a valid URL: ${value}`); }
  if (!/^https?:$/.test(url.protocol)) throw new UsageError(`Only http and https URLs are supported: ${value}`);
  return url;
}

/** Turn --paths into absolute URLs on the base origin. Default is the base URL itself. */
export function resolveTargets(baseUrl, paths) {
  const list = paths.length ? paths : [baseUrl.pathname || '/'];
  const seen = new Set();
  const targets = [];
  for (const p of list) {
    const url = new URL(p, baseUrl);
    if (seen.has(url.href)) continue;
    seen.add(url.href);
    targets.push({ url: url.href, path: url.pathname + url.search, slug: pageSlug(url) });
  }
  return targets;
}

export function pageSlug(url) {
  const u = typeof url === 'string' ? new URL(url) : url;
  let s = u.pathname.replace(/\.html?$/i, '').replace(/^\/+|\/+$/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase();
  if (!s || s === 'index') s = 'home';
  if (u.search) s += '-' + u.search.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase().slice(0, 30);
  return s;
}

export function slugify(text) {
  return String(text).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
}

/** Run id: local time YYYYMMDD-HHMM plus an optional label, made unique inside `parent`. */
export function makeRunId(label, parent) {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  let id = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;
  if (label && label !== true) id += '-' + slugify(label);
  if (!parent) return id;
  let candidate = id; let n = 2;
  while (fsSync.existsSync(path.join(parent, candidate))) candidate = `${id}-${n++}`;
  return candidate;
}

/** Where a run writes: projects/<slug>/09-qa/<run-id>/ for --project, or the --out folder. */
export function resolveOutDir({ project, out, label }) {
  if (project && project !== true) {
    const projectDir = path.join(STUDIO_ROOT, 'projects', String(project));
    if (!fsSync.existsSync(projectDir)) {
      throw new UsageError(`Project folder not found: projects/${project}. Create it with: node tools/studio/new-project.mjs ${project} --name "<name>"`);
    }
    const parent = path.join(projectDir, '09-qa');
    const runId = makeRunId(label, parent);
    return { dir: path.join(parent, runId), runId };
  }
  if (out && out !== true) {
    const dir = path.resolve(String(out));
    return { dir, runId: path.basename(dir) };
  }
  throw new UsageError('Say where to write: --project <slug> or --out <dir>');
}

export async function ensureDir(dir) { await fs.mkdir(dir, { recursive: true }); return dir; }
export async function writeJson(file, data) { await ensureDir(path.dirname(file)); await fs.writeFile(file, JSON.stringify(data, null, 2) + '\n', 'utf8'); }
export async function writeText(file, text) { await ensureDir(path.dirname(file)); await fs.writeFile(file, text, 'utf8'); }
export function rel(from, to) { return path.relative(from, to).split(path.sep).join('/'); }

export function toolVersions() {
  const v = (name) => { try { return require(`${name}/package.json`).version; } catch { return 'unknown'; } };
  return {
    node: process.version,
    playwright: v('playwright'),
    axeCore: v('axe-core'),
    axeCorePlaywright: v('@axe-core/playwright'),
    lighthouse: v('lighthouse'),
    pixelmatch: v('pixelmatch'),
  };
}

/** Navigate and wait until the page has settled enough to measure and capture. */
export async function gotoSettled(page, url, { timeout = 45000 } = {}) {
  const response = await page.goto(url, { waitUntil: 'load', timeout });
  await page.waitForLoadState('networkidle', { timeout: 6000 }).catch(() => {});
  await page.evaluate(() => (document.fonts && document.fonts.ready ? document.fonts.ready.then(() => true) : true)).catch(() => {});
  await page.waitForTimeout(250);
  return response;
}

/** Scroll through the page so lazy images and scroll-revealed content load, then return to the top. */
export async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.max(200, Math.floor(window.innerHeight * 0.8));
    let last = -1;
    for (let i = 0; i < 60; i++) {
      window.scrollBy(0, step);
      await new Promise((r) => setTimeout(r, 70));
      const y = window.scrollY;
      if (y === last) break;
      last = y;
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 150));
  }).catch(() => {});
  await page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {});
}

/** Check that the site answers before any browser work starts. */
export async function preflight(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, { signal: controller.signal, redirect: 'follow' });
    return { ok: res.status < 500, status: res.status };
  } catch (err) {
    return { ok: false, error: err.cause?.code || err.name || String(err) };
  } finally { clearTimeout(timer); }
}

export async function pool(items, limit, worker) {
  const results = new Array(items.length);
  let index = 0;
  const run = async () => { while (index < items.length) { const i = index++; results[i] = await worker(items[i], i); } };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
  return results;
}

export function median(values) {
  const v = values.filter((n) => typeof n === 'number' && !Number.isNaN(n)).sort((a, b) => a - b);
  if (!v.length) return null;
  const mid = Math.floor(v.length / 2);
  return v.length % 2 ? v[mid] : (v[mid - 1] + v[mid]) / 2;
}

export function log(line = '') { process.stdout.write(line + '\n'); }

/** Wrap a CLI entry point: usage errors and tool errors exit 2 with a plain message. */
export async function cli(main) {
  try {
    const code = await main();
    process.exitCode = typeof code === 'number' ? code : 0;
  } catch (err) {
    if (err instanceof UsageError) process.stderr.write(`Usage error: ${err.message}\n`);
    else process.stderr.write(`Tool error: ${err?.stack || err}\n`);
    process.exitCode = 2;
  }
}

// In-page helper source, injected with page.addInitScript / evaluate. Builds a short, readable CSS path.
export const CSS_PATH_FN = `
function qaCssPath(el) {
  if (!el || el.nodeType !== 1) return '';
  const parts = [];
  let node = el;
  for (let depth = 0; node && node.nodeType === 1 && depth < 5; depth++) {
    let part = node.tagName.toLowerCase();
    if (node.id) { parts.unshift(part + '#' + CSS.escape(node.id)); break; }
    const cls = Array.from(node.classList).slice(0, 2).map((c) => '.' + CSS.escape(c)).join('');
    part += cls;
    const parent = node.parentElement;
    if (parent) {
      const same = Array.from(parent.children).filter((c) => c.tagName === node.tagName);
      if (same.length > 1) part += ':nth-of-type(' + (same.indexOf(node) + 1) + ')';
    }
    parts.unshift(part);
    if (part.startsWith('body') || part.startsWith('html')) break;
    node = parent;
  }
  return parts.join(' > ');
}`;
