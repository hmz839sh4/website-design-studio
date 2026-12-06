// The reference library: measuring a page, writing an entry from the template, and building the index.
// Used by capture-reference.mjs. Measurements are observations for private study; the judgement is written by a person or agent.
import path from 'node:path';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import { REFERENCE_CATEGORIES, rel } from './common.mjs';

/**
 * Runs inside the page. Returns what can be measured about type, colour, layout, navigation and motion.
 * Self-contained on purpose: Playwright serialises this function into the page.
 */
export function measurePage() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const round = (n, d = 0) => (Number.isFinite(n) ? Number(n.toFixed(d)) : null);
  const visible = (el) => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    const s = getComputedStyle(el);
    return s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity) > 0.05;
  };
  const text = (el, max = 80) => (el?.innerText || el?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, max);

  // A cookie or consent banner is part of the load, not of the design. It is reported and kept out of the measurements.
  const consent = Array.from(document.querySelectorAll('[class*="cookie" i], [id*="cookie" i], [aria-label*="cookie" i], [class*="consent" i], [id*="consent" i], [id*="onetrust" i]')).find((el) => {
    const r = el.getBoundingClientRect();
    return visible(el) && r.width * r.height > vw * vh * 0.03 && r.top < vh && r.bottom > 0;
  }) || null;
  const inConsent = (el) => !!consent && consent.contains(el);

  // Any CSS colour (rgb, oklch, color()) becomes sRGB hex by painting one pixel.
  const canvas = document.createElement('canvas');
  canvas.width = 1; canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const hexCache = new Map();
  const toHex = (css) => {
    if (!css || css === 'transparent') return null;
    if (hexCache.has(css)) return hexCache.get(css);
    let out = null;
    try {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = '#000';
      ctx.fillStyle = css;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      if (a > 12) out = { hex: '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join(''), alpha: round(a / 255, 2) };
    } catch { out = null; }
    hexCache.set(css, out);
    return out;
  };

  // The first visible match, or with `common` the style most of the matching text is set in
  // (so one large lead paragraph or a logo link does not pass for the body or the navigation style).
  // A header link that is the logo (holds an image, is named as one, or points at the home page) is not a navigation link.
  const isLogo = (a) => {
    if (a.querySelector('svg, img, picture')) return true;
    if (/logo|brand/i.test(`${a.className?.baseVal ?? a.className} ${a.id}`)) return true;
    try { return new URL(a.getAttribute('href') || '', location.href).pathname === '/' && !!a.closest('header, [role="banner"]'); } catch { return false; }
  };
  const typeOf = (selector, { common = false, minChars = 5, reject = null } = {}) => {
    const candidates = Array.from(document.querySelectorAll(selector)).filter((e) => visible(e) && !inConsent(e) && !(reject && reject(e)) && text(e, 400).length >= minChars);
    let el = candidates[0];
    if (common && candidates.length > 1) {
      const groups = new Map();
      for (const c of candidates) {
        const cs = getComputedStyle(c);
        const key = `${cs.fontFamily}|${cs.fontSize}|${cs.fontWeight}`;
        const g = groups.get(key) || { weight: 0, first: c };
        g.weight += selector === 'p' ? text(c, 400).length : 1;
        groups.set(key, g);
      }
      el = Array.from(groups.values()).sort((a, b) => b.weight - a.weight)[0].first;
    }
    if (!el) return null;
    const s = getComputedStyle(el);
    const size = parseFloat(s.fontSize);
    const lh = parseFloat(s.lineHeight);
    const ls = parseFloat(s.letterSpacing);
    return {
      family: s.fontFamily.split(',')[0].trim().replace(/^["']|["']$/g, ''),
      stack: s.fontFamily.slice(0, 120),
      sizePx: round(size, 1),
      lineHeight: Number.isFinite(lh) ? round(lh / size, 2) : 'normal',
      weight: s.fontWeight,
      letterSpacingEm: Number.isFinite(ls) ? round(ls / size, 3) : 0,
      transform: s.textTransform === 'none' ? null : s.textTransform,
      colour: toHex(s.color)?.hex || null,
      sample: text(el, 60),
    };
  };
  const typography = {};
  const wanted = {
    h1: ['h1'], h2: ['h2'], h3: ['h3'],
    body: ['p', { common: true, minChars: 60 }],
    navLink: ['header a, nav a', { common: true, minChars: 2, reject: isLogo }],
    button: ['button, a[class*="btn" i], a[class*="button" i]', { minChars: 2 }],
  };
  for (const [name, [selector, options]] of Object.entries(wanted)) {
    const t = typeOf(selector, options) || (name === 'body' ? typeOf('p') : null);
    if (t) typography[name] = t;
  }
  // Measure: characters per line in running text, from paragraphs of three lines or more.
  let measureChars = null;
  {
    const counts = [];
    for (const p of document.querySelectorAll('p')) {
      if (!visible(p) || inConsent(p)) continue;
      const cs = getComputedStyle(p);
      const lineHeight = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
      const lines = Math.round(p.getBoundingClientRect().height / lineHeight);
      const chars = text(p, 4000).length;
      if (lines >= 3 && chars > 120) counts.push(chars / lines);
    }
    if (counts.length) measureChars = Math.round(counts.sort((a, b) => a - b)[Math.floor(counts.length / 2)]);
  }
  const loadedFamilies = [];
  try { document.fonts.forEach((f) => { if (f.status === 'loaded') loadedFamilies.push(f.family.replace(/^["']|["']$/g, '')); }); } catch { /* no font API */ }

  // Colour census over what is visible in the first three screens: backgrounds by area, text by characters.
  const bg = new Map();
  const fg = new Map();
  let withTransition = 0;
  let withAnimation = 0;
  let stickyOrFixed = 0;
  const all = Array.from(document.body.querySelectorAll('*')).slice(0, 2500);
  const limitY = vh * 3;
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1 || r.top > limitY || r.bottom < 0) continue;
    if (el === consent || inConsent(el)) continue;
    const s = getComputedStyle(el);
    if (s.visibility === 'hidden' || s.display === 'none') continue;
    const b = toHex(s.backgroundColor);
    if (b && b.alpha > 0.5) {
      const area = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, limitY) - Math.max(r.top, 0));
      bg.set(b.hex, (bg.get(b.hex) || 0) + area);
    }
    const own = Array.from(el.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join('').length;
    if (own > 0) {
      const c = toHex(s.color);
      if (c) fg.set(c.hex, (fg.get(c.hex) || 0) + own);
    }
    if (s.transitionDuration.split(',').some((d) => parseFloat(d) > 0)) withTransition += 1;
    if (s.animationName && s.animationName !== 'none') withAnimation += 1;
    if (s.position === 'sticky' || s.position === 'fixed') stickyOrFixed += 1;
  }
  const pageBg = toHex(getComputedStyle(document.body).backgroundColor) || toHex(getComputedStyle(document.documentElement).backgroundColor) || { hex: '#ffffff' };
  const share = (map, n) => {
    const total = Array.from(map.values()).reduce((a, v) => a + v, 0) || 1;
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]).slice(0, n).map(([hex, v]) => ({ hex, share: round((v / total) * 100, 1) }));
  };

  // Hero: the first heading and the largest media in the first viewport.
  const h1 = Array.from(document.querySelectorAll('h1')).find((e) => visible(e) && !inConsent(e));
  const h1Rect = h1 ? h1.getBoundingClientRect() : null;
  let media = null;
  for (const el of document.querySelectorAll('img, video, canvas, picture, svg')) {
    const r = el.getBoundingClientRect();
    if (r.top >= vh || r.bottom <= 0 || !visible(el)) continue;
    const area = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
    if (!media || area > media.area) media = { tag: el.tagName.toLowerCase(), area, widthPx: round(r.width), heightPx: round(r.height) };
  }
  const actions = Array.from(document.querySelectorAll('a, button')).filter((el) => {
    const r = el.getBoundingClientRect();
    if (r.top >= vh || r.bottom <= 0 || !visible(el) || !text(el, 3)) return false;
    if (el.closest('header, nav') || inConsent(el)) return false;
    const s = getComputedStyle(el);
    return (toHex(s.backgroundColor)?.alpha || 0) > 0.5 || parseFloat(s.borderTopWidth) > 0;
  }).slice(0, 4).map((el) => text(el, 40));

  // Navigation.
  const header = Array.from(document.querySelectorAll('header, [role="banner"], nav')).find((e) => visible(e) && !inConsent(e));
  const navLinks = Array.from(document.querySelectorAll('header a, nav a')).filter((a) => visible(a) && !inConsent(a) && !isLogo(a) && text(a, 2) && a.getBoundingClientRect().top < vh);
  const menuButton = Array.from(document.querySelectorAll('button, [role="button"]')).find((b) => visible(b) && !inConsent(b) && b.getBoundingClientRect().top < vh
    && (b.hasAttribute('aria-expanded') || /menu|navigation/i.test((b.getAttribute('aria-label') || '') + ' ' + text(b, 30))));
  let headerPosition = null;
  for (let n = header; n && n !== document.documentElement; n = n.parentElement) {
    const p = getComputedStyle(n).position;
    if (p === 'sticky' || p === 'fixed') { headerPosition = p; break; }
  }

  // Spacing: the gutter and the content width come from where text actually sits.
  const blocks = Array.from(document.querySelectorAll('h1, h2, h3, p, li')).filter((el) => {
    const r = el.getBoundingClientRect();
    return r.top < limitY && r.bottom > 0 && visible(el) && !inConsent(el) && text(el, 3) && r.width > 40;
  });
  const lefts = blocks.map((el) => el.getBoundingClientRect().left).filter((x) => x >= 0);
  const rights = blocks.map((el) => el.getBoundingClientRect().right).filter((x) => x <= vw);
  const body = typography.body;
  const para = Array.from(document.querySelectorAll('p')).filter((p) => visible(p) && text(p, 400).length > 120).map((p) => p.getBoundingClientRect().width).sort((a, b) => b - a)[0];
  const top = (document.querySelector('main') || document.body);
  const sections = Array.from(top.children).filter((el) => visible(el) && el !== consent && !inConsent(el) && el.getBoundingClientRect().height > 80).slice(0, 8)
    .map((el) => ({ tag: el.tagName.toLowerCase(), heightPx: round(el.getBoundingClientRect().height) }));

  // Motion and technology hints. Hints are not proof.
  let running = null;
  try { running = document.getAnimations().length; } catch { running = null; }
  const hints = [];
  const has = (sel) => !!document.querySelector(sel);
  const generator = document.querySelector('meta[name="generator"]')?.getAttribute('content') || null;
  if (has('#__next') || has('script[src*="/_next/"]')) hints.push('Next.js');
  if (window.__NUXT__ || has('#__nuxt')) hints.push('Nuxt');
  if (has('[data-astro-cid], astro-island') || /astro/i.test(generator || '')) hints.push('Astro');
  if (has('html[data-wf-site], [data-wf-page]')) hints.push('Webflow');
  if (window.Shopify) hints.push('Shopify');
  if (has('[data-framer-name], #__framer-badge-container') || /framer/i.test(generator || '')) hints.push('Framer');
  if (has('script[src*="wp-content"], link[href*="wp-content"]')) hints.push('WordPress');
  if (window.Squarespace) hints.push('Squarespace');
  if (window.gsap) hints.push('GSAP');
  if (window.THREE) hints.push('Three.js');
  if (has('html.lenis, .lenis')) hints.push('Lenis smooth scroll');

  return {
    viewport: { width: vw, height: vh },
    title: document.title.trim().slice(0, 140),
    description: document.querySelector('meta[name="description"]')?.getAttribute('content')?.trim().slice(0, 240) || null,
    lang: document.documentElement.getAttribute('lang') || null,
    viewportMeta: document.querySelector('meta[name="viewport"]')?.getAttribute('content') || null,
    generator,
    consentBanner: consent ? ((r, p) => ({
      heightPx: round(r.height), place: r.top < vh / 2 ? 'top' : 'bottom', overlays: p === 'fixed' || p === 'sticky' || p === 'absolute',
      viewportShare: round(((Math.min(r.bottom, vh) - Math.max(r.top, 0)) * Math.min(r.width, vw) / (vw * vh)) * 100),
    }))(consent.getBoundingClientRect(), getComputedStyle(consent).position) : null,
    page: {
      screens: round(document.documentElement.scrollHeight / vh, 1),
      overflowX: document.documentElement.scrollWidth > vw + 1,
      scrollWidth: document.documentElement.scrollWidth,
    },
    typography,
    loadedFamilies: Array.from(new Set(loadedFamilies)).slice(0, 12),
    colour: { pageBackground: pageBg.hex, backgrounds: share(bg, 6), text: share(fg, 6) },
    hero: {
      h1: h1 ? { text: text(h1, 120), leftPx: round(h1Rect.left), topPx: round(h1Rect.top), widthPx: round(h1Rect.width), widthShare: round((h1Rect.width / vw) * 100), align: ((a, rtl) => (a === 'start' ? (rtl ? 'right' : 'left') : a === 'end' ? (rtl ? 'left' : 'right') : a))(getComputedStyle(h1).textAlign, getComputedStyle(h1).direction === 'rtl'), lines: round(h1Rect.height / (parseFloat(getComputedStyle(h1).lineHeight) || parseFloat(getComputedStyle(h1).fontSize) * 1.2)) } : null,
      h1Count: document.querySelectorAll('h1').length,
      largestMedia: media ? { tag: media.tag, widthPx: media.widthPx, heightPx: media.heightPx, viewportShare: round((media.area / (vw * vh)) * 100) } : null,
      actions,
    },
    navigation: {
      links: navLinks.slice(0, 14).map((a) => text(a, 30)),
      linkCount: navLinks.length,
      headerHeightPx: header ? round(header.getBoundingClientRect().height) : null,
      headerPosition: headerPosition || 'static',
      menuButton: !!menuButton,
    },
    spacing: {
      gutterPx: lefts.length ? round(Math.min(...lefts)) : null,
      contentWidthPx: lefts.length && rights.length ? round(Math.max(...rights) - Math.min(...lefts)) : null,
      widestParagraphPx: para ? round(para) : null,
      bodySizePx: body?.sizePx || null,
      charactersPerLine: measureChars,
      sections,
    },
    motion: {
      runningAnimations: running,
      elementsWithTransition: withTransition,
      elementsWithAnimation: withAnimation,
      stickyOrFixed,
      canvases: document.querySelectorAll('canvas').length,
      autoplayVideos: document.querySelectorAll('video[autoplay]').length,
    },
    hints,
  };
}

// ---------- entry text ----------

const swatches = (list) => list.map((c) => `${c.hex} (${c.share}%)`).join(', ');
const typeLine = (name, t) => `${name} "${t.family}" ${t.sizePx}px, line height ${t.lineHeight}, weight ${t.weight}${t.letterSpacingEm ? `, tracking ${t.letterSpacingEm}em` : ''}${t.transform ? `, ${t.transform}` : ''}`;

/** The measured lines that go under each heading of an entry. Each starts with "Tool:" so a reader knows its origin. */
export function toolLines(facts) {
  const d = facts.desktop;
  const m = facts.mobile;
  const lines = {};
  const t = d.typography;
  lines.typography = [
    Object.keys(t).length ? `Tool: ${[['h1', 'h1'], ['h2', 'h2'], ['body', 'running text'], ['navLink', 'navigation links'], ['button', 'buttons']].filter(([k]) => t[k]).map(([k, label]) => typeLine(label, t[k])).join('; ')}.` : 'Tool: no text styles could be measured.',
    d.loadedFamilies.length ? `Tool: font families loaded by the page: ${d.loadedFamilies.join(', ')}.` : 'Tool: the page loaded no web fonts (system fonts, or fonts drawn another way).',
  ].join('\n');
  lines.colour = [
    d.colour.backgrounds.length
      ? `Tool: page background ${d.colour.pageBackground}. Other backgrounds by visible area in the first three screens: ${swatches(d.colour.backgrounds)}.`
      : `Tool: page background ${d.colour.pageBackground}. No element in the first three screens sets another background colour.`,
    `Tool: text colours by amount of text: ${swatches(d.colour.text) || 'none measured'}.`,
  ].join('\n');
  const h = d.hero;
  lines.hero = [
    h.h1 ? `Tool: at ${d.viewport.width} wide the h1 "${h.h1.text}" is ${t.h1 ? `${t.h1.sizePx}px` : 'unmeasured'}, about ${h.h1.lines} line(s), ${h.h1.widthShare}% of the viewport width, ${h.h1.align}-aligned, starting ${h.h1.leftPx}px from the left and ${h.h1.topPx}px from the top.` : `Tool: no visible h1 in the page at ${d.viewport.width} wide.`,
    h.largestMedia ? `Tool: the largest media element in the first viewport is "${h.largestMedia.tag}", covering ${h.largestMedia.viewportShare}% of it.` : 'Tool: no image, video, canvas or SVG in the first viewport.',
    h.actions.length ? `Tool: button-like actions in the first viewport: ${h.actions.map((a) => `"${a}"`).join(', ')}.` : 'Tool: no button-like action in the first viewport outside the header.',
    h.h1Count !== 1 ? `Tool: the page has ${h.h1Count} h1 elements.` : '',
    d.consentBanner ? `Tool: a cookie or consent banner ${d.consentBanner.heightPx}px tall was showing at the ${d.consentBanner.place} of the first viewport (${d.consentBanner.viewportShare}% of it). It is in the screenshots${d.consentBanner.overlays ? ' and covers part of the page' : d.consentBanner.place === 'top' ? ', and it pushes the measured positions down by its height' : ''}. It was left out of the colour, type and action measurements.` : '',
  ].filter(Boolean).join('\n');
  const n = d.navigation;
  lines.navigation = [
    `Tool: ${n.linkCount} link(s) besides the logo visible in the header or nav at ${d.viewport.width} wide${n.links.length ? `: ${n.links.join(', ')}` : ''}.`,
    `Tool: header is ${n.headerPosition}${n.headerHeightPx ? `, ${n.headerHeightPx}px tall` : ''}${n.menuButton ? ', with a menu button' : ''}.`,
  ].join('\n');
  const s = d.spacing;
  lines.spacing = [
    s.gutterPx !== null ? `Tool: at ${d.viewport.width} wide, text starts ${s.gutterPx}px from the left edge and the text area is ${s.contentWidthPx}px wide.` : 'Tool: no text blocks measured.',
    s.charactersPerLine ? `Tool: running text is set at about ${s.charactersPerLine} characters per line (median of paragraphs three lines or longer).` : 'Tool: no paragraph of three lines or more to take a measure from.',
    s.sections.length ? `Tool: heights of the first top-level blocks: ${s.sections.map((x) => `${x.tag} ${x.heightPx}px`).join(', ')}. The page is ${d.page.screens} screens long.` : `Tool: the page is ${d.page.screens} screens long.`,
  ].filter(Boolean).join('\n');
  const mo = d.motion;
  lines.interactions = `Tool: ${mo.elementsWithTransition} element(s) in the first three screens declare a CSS transition; ${mo.stickyOrFixed} are sticky or fixed. Hover, focus and press were not exercised by the tool: try them by hand.`;
  lines.animation = [
    `Tool: ${mo.runningAnimations ?? 'unknown'} animation(s) running after load, ${mo.elementsWithAnimation} element(s) with a CSS animation, ${mo.canvases} canvas element(s), ${mo.autoplayVideos} autoplaying video(s).`,
    facts.reducedMotion ? `Tool: with reduced motion requested, ${facts.reducedMotion.runningAnimations ?? 'unknown'} animation(s) were running and ${facts.reducedMotion.elementsWithAnimation} element(s) had a CSS animation.` : 'Tool: reduced-motion behaviour was not measured.',
    d.hints.length ? `Tool: technology hints, not proof: ${d.hints.join(', ')}.` : '',
  ].filter(Boolean).join('\n');
  lines.mobile = m ? [
    `Tool: at ${m.viewport.width} wide the page ${m.page.overflowX ? `overflows sideways (content is ${m.page.scrollWidth}px wide)` : 'does not overflow sideways'} and is ${m.page.screens} screens long.`,
    `Tool: ${m.navigation.linkCount} header or nav link(s) besides the logo visible${m.navigation.menuButton ? ', with a menu button' : ', no menu button found'}; header is ${m.navigation.headerPosition}.`,
    m.typography.h1 ? `Tool: h1 is ${m.typography.h1.sizePx}px (${t.h1 ? `${t.h1.sizePx}px at ${d.viewport.width}` : 'no desktop value'}); body text is ${m.typography.body?.sizePx ?? 'unmeasured'}px; text starts ${m.spacing.gutterPx ?? '?'}px from the left edge.` : 'Tool: no visible h1 at this width.',
    m.viewportMeta ? '' : 'Tool: the page has no viewport meta tag.',
  ].filter(Boolean).join('\n') : 'Tool: the phone width was not captured.';
  lines.assets = d.loadedFamilies.length ? `Tool: fonts in use: ${d.loadedFamilies.join(', ')}. Find each licence before using any of them.` : 'Tool: no web fonts detected.';
  return lines;
}

export function fillTemplate(template, values) {
  return template.replace(/\{\{(\w+)\}\}/g, (whole, key) => (key in values ? String(values[key]) : whole));
}

// ---------- index ----------

function parseEntry(file) {
  const raw = fsSync.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  const meta = {};
  if (fm) {
    for (const line of fm[1].split(/\r?\n/)) {
      const m = line.match(/^([a-z_]+):\s*(.*)$/i);
      if (m) meta[m[1]] = m[2].replace(/\s+#.*$/, '').replace(/^["']|["']$/g, '').trim();
    }
  }
  const body = (fm ? raw.slice(fm[0].length) : raw).replace(/<!--[\s\S]*?-->/g, '');
  const sectionText = (title) => {
    const m = body.match(new RegExp(`^## ${title}[ \\t]*\\r?\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'mi'));
    if (!m) return '';
    return m[1].split(/\r?\n/).filter((l) => !/^\s*Tool:/.test(l)).join('\n').trim();
  };
  const works = sectionText('What works');
  const avoid = sectionText('What should not be copied');
  const complete = works.length >= 40 && avoid.length >= 40;
  let tags = [];
  if (meta.tags) tags = meta.tags.replace(/^\[|\]$/g, '').split(',').map((t) => t.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
  return { meta, complete, principle: sectionText('Principle to borrow').split(/\r?\n/)[0] || '', tags };
}

/** True when someone has written in the entry: anything beyond headings, guidance comments and the tool's own lines. */
export function hasNotes(file) {
  const raw = fsSync.readFileSync(file, 'utf8');
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  const category = (fm ? fm[1].match(/^category:\s*(.+)$/m)?.[1] : '') || '';
  const written = (fm ? raw.slice(fm[0].length) : raw)
    .replace(/<!--[\s\S]*?-->/g, '')
    .split(/\r?\n/)
    .filter((l) => l.trim() && !/^\s*(#|Tool:|Screenshots \()/.test(l) && l.trim() !== `${category.trim()}.`);
  return written.length > 0;
}

/** The title and source already recorded in an entry, so a regenerated entry keeps them. */
export function entryMeta(file) {
  return parseEntry(file).meta;
}

/** Rebuild index.json and INDEX.md from the entries on disk. Returns the entries. */
export async function rebuildIndex(root) {
  const entries = [];
  for (const category of REFERENCE_CATEGORIES) {
    const dir = path.join(root, category);
    if (!fsSync.existsSync(dir)) continue;
    for (const d of fsSync.readdirSync(dir, { withFileTypes: true })) {
      if (!d.isDirectory()) continue;
      const file = path.join(dir, d.name, 'reference.md');
      if (!fsSync.existsSync(file)) continue;
      const { meta, complete, principle, tags } = parseEntry(file);
      // Keep the status line in the entry in step with what the index found. Nothing else in the entry is touched.
      const status = complete ? 'complete' : 'incomplete';
      if (meta.status && meta.status !== status) {
        const raw = fsSync.readFileSync(file, 'utf8');
        fsSync.writeFileSync(file, raw.replace(/^status:.*$/m, `status: ${status}`));
      }
      entries.push({
        title: meta.title || d.name, url: meta.url || '', category, slug: d.name, source: meta.source || 'unspecified',
        captured: meta.captured || '', status: complete ? 'complete' : 'incomplete', tags, principle,
        path: rel(root, file),
      });
    }
  }
  entries.sort((a, b) => a.category.localeCompare(b.category) || a.slug.localeCompare(b.slug));
  const complete = entries.filter((e) => e.status === 'complete').length;
  await fs.writeFile(path.join(root, 'index.json'), `${JSON.stringify({ generated: new Date().toISOString(), count: entries.length, complete, incomplete: entries.length - complete, entries }, null, 2)}\n`, 'utf8');

  const cell = (s) => String(s || '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
  const lines = [
    '# Reference index', '',
    'Generated by `node tools/qa/capture-reference.mjs --reindex`. Do not edit by hand: edit the entry, then rebuild.', '',
    entries.length ? `${entries.length} entr${entries.length === 1 ? 'y' : 'ies'}: ${complete} complete, ${entries.length - complete} incomplete. An incomplete entry lacks "What works" or "What should not be copied" and must not be used for a direction.` : 'No entries yet. Capture one with `node tools/qa/capture-reference.mjs --url <url> --category <category>`.',
    '',
  ];
  for (const category of REFERENCE_CATEGORIES) {
    const list = entries.filter((e) => e.category === category);
    lines.push(`## ${category} (${list.length})`, '');
    if (!list.length) { lines.push('No entries.', ''); continue; }
    lines.push('| Entry | Site | Found on | Captured | Status | Principle to borrow |', '| :- | :- | :- | :- | :- | :- |');
    for (const e of list) lines.push(`| [${cell(e.title)}](${e.path}) | ${cell(e.url)} | ${cell(e.source)} | ${cell(e.captured)} | ${e.status} | ${cell(e.principle)} |`);
    lines.push('');
  }
  await fs.writeFile(path.join(root, 'INDEX.md'), lines.join('\n'), 'utf8');
  return entries;
}
