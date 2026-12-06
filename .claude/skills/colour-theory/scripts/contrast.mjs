#!/usr/bin/env node
// contrast.mjs  (colour-theory skill)
// OKLCH and hex conversion, sRGB gamut check, WCAG 2.2 contrast ratios, tonal ramps
// and a contrast pair matrix. Node only, no dependencies. Run from the studio root.
//
//   node .claude/skills/colour-theory/scripts/contrast.mjs convert "oklch(0.62 0.19 28)" "#1a1a1a"
//   node .claude/skills/colour-theory/scripts/contrast.mjs pair "oklch(0.25 0.02 60)" "#f7f3ec" [fg bg ...]
//   node .claude/skills/colour-theory/scripts/contrast.mjs ramp --hue 255 --chroma 0.15 [--hue-end 262] [--steps 0.98,0.95,...]
//   node .claude/skills/colour-theory/scripts/contrast.mjs matrix <palette.json>
//
// Contrast uses the WCAG 2.2 definitions of relative luminance and contrast ratio,
// calculated from the 8-bit sRGB value each colour renders as. Ratios are truncated
// to two decimals, never rounded up (4.499 is reported as 4.49 and fails 4.5).
// Colours with alpha are not supported: flatten them onto their background first.
//
// Exit codes: 0 = ok, 1 = a pair failed or a colour is outside sRGB, 2 = usage error.

import fs from 'node:fs';

// ---------- colour maths ----------

const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function oklchToLinearSrgb(L, C, H) {
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

function linearSrgbToOklch([r, g, b]) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.sqrt(A * A + B * B);
  let H = (Math.atan2(B, A) * 180) / Math.PI;
  if (H < 0) H += 360;
  return { L, C, H: C < 0.0005 ? 0 : H };
}

const GAMUT_EPS = 0.0005;
const inGamut = (lin) => lin.every((c) => c >= -GAMUT_EPS && c <= 1 + GAMUT_EPS);

function maxChroma(L, H) {
  let lo = 0;
  let hi = 0.5;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (inGamut(oklchToLinearSrgb(L, mid, H))) lo = mid;
    else hi = mid;
  }
  return lo;
}

const clamp01 = (c) => Math.min(1, Math.max(0, c));
const to8bit = (lin) => lin.map((c) => Math.round(toGamma(clamp01(c)) * 255));
const hexOf = (rgb) => '#' + rgb.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();

function luminance(rgb) {
  const [r, g, b] = rgb.map((v) => toLinear(v / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(rgbA, rgbB) {
  const a = luminance(rgbA);
  const b = luminance(rgbB);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

const trunc2 = (n) => (Math.floor(n * 100) / 100).toFixed(2);
const num = (n, d) => Number(n.toFixed(d)).toString();

// ---------- parsing ----------

function parseColour(input) {
  const str = String(input).trim();
  let m = str.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (m) {
    let h = m[1];
    if (h.length === 3) h = [...h].map((c) => c + c).join('');
    const rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    const ok = linearSrgbToOklch(rgb.map((v) => toLinear(v / 255)));
    return { source: str, rgb, hex: hexOf(rgb), ...ok, inSrgb: true, cmax: maxChroma(ok.L, ok.H) };
  }
  m = str.match(/^oklch\(\s*([\d.]+%?)[\s,]+([\d.]+%?)[\s,]+(-?[\d.]+)(?:deg)?\s*\)$/i);
  if (m) {
    const L = m[1].endsWith('%') ? parseFloat(m[1]) / 100 : parseFloat(m[1]);
    const C = m[2].endsWith('%') ? (parseFloat(m[2]) / 100) * 0.4 : parseFloat(m[2]);
    const H = ((parseFloat(m[3]) % 360) + 360) % 360;
    if (!(L >= 0 && L <= 1) || !(C >= 0)) throw new Error(`Lightness must be 0 to 1 (or a percentage) and chroma 0 or more: "${str}"`);
    const lin = oklchToLinearSrgb(L, C, H);
    const rgb = to8bit(lin);
    return { source: str, rgb, hex: hexOf(rgb), L, C, H, inSrgb: inGamut(lin), cmax: maxChroma(L, H) };
  }
  throw new Error(`Cannot parse colour "${str}". Use #rgb, #rrggbb or oklch(L C H) without alpha.`);
}

const label = (c) => (c.source.replace(/^#?/, '#').toUpperCase() === c.hex ? c.hex : `${c.source} ${c.hex}`);
const oklchText = (c) => `oklch(${num(c.L, 3)} ${num(c.C, 3)} ${num(c.H, 1)})`;
const gamutText = (c) => (c.inSrgb ? 'yes' : `NO (max chroma here ${num(c.cmax, 3)})`);

// ---------- commands ----------

function cmdConvert(args) {
  if (!args.length) usage();
  let bad = false;
  console.log('| Input | OKLCH | Hex | In sRGB | Luminance | vs white | vs black |');
  console.log('| :- | :- | :- | :- | -: | -: | -: |');
  for (const a of args) {
    const c = parseColour(a);
    if (!c.inSrgb) bad = true;
    console.log(`| ${c.source} | ${oklchText(c)} | ${c.hex} | ${gamutText(c)} | ${luminance(c.rgb).toFixed(4)} | ${trunc2(contrast(c.rgb, [255, 255, 255]))} | ${trunc2(contrast(c.rgb, [0, 0, 0]))} |`);
  }
  return bad ? 1 : 0;
}

function verdict(ratio) {
  if (ratio >= 7) return 'passes 7, 4.5 and 3';
  if (ratio >= 4.5) return 'passes 4.5 and 3; fails 7';
  if (ratio >= 3) return 'passes 3 only (large text, non-text)';
  return 'fails 3';
}

function cmdPair(args) {
  if (!args.length || args.length % 2) usage();
  let bad = false;
  console.log('| Foreground | Background | Ratio | Verdict |');
  console.log('| :- | :- | -: | :- |');
  for (let i = 0; i < args.length; i += 2) {
    const fg = parseColour(args[i]);
    const bg = parseColour(args[i + 1]);
    if (!fg.inSrgb || !bg.inSrgb) bad = true;
    const r = contrast(fg.rgb, bg.rgb);
    const flag = !fg.inSrgb || !bg.inSrgb ? ' (a colour is outside sRGB: ratio unreliable)' : '';
    console.log(`| ${label(fg)} | ${label(bg)} | ${trunc2(r)} | ${verdict(r)}${flag} |`);
  }
  return bad ? 1 : 0;
}

const DEFAULT_STEPS = [
  ['50', 0.98], ['100', 0.955], ['200', 0.91], ['300', 0.85], ['400', 0.75], ['500', 0.65],
  ['600', 0.55], ['700', 0.45], ['800', 0.36], ['900', 0.27], ['950', 0.2],
];

function cmdRamp(args) {
  const opt = {};
  for (let i = 0; i < args.length; i += 2) opt[args[i].replace(/^--/, '')] = args[i + 1];
  if (opt.hue === undefined || opt.chroma === undefined) usage();
  const hue = parseFloat(opt.hue);
  const hueEnd = opt['hue-end'] !== undefined ? parseFloat(opt['hue-end']) : hue;
  const cap = parseFloat(opt.chroma);
  const headroom = opt.headroom !== undefined ? parseFloat(opt.headroom) : 0.95;
  const steps = opt.steps
    ? opt.steps.split(',').map((s, i) => [String(i + 1), parseFloat(s)])
    : DEFAULT_STEPS;
  console.log(`Ramp: hue ${hue}${hueEnd !== hue ? ' to ' + hueEnd : ''}, chroma cap ${cap}, kept to ${headroom} of the sRGB limit at each step.`);
  console.log('');
  console.log('| Step | OKLCH | Hex | Max C in sRGB | vs white | vs black |');
  console.log('| :- | :- | :- | -: | -: | -: |');
  steps.forEach(([name, L], i) => {
    const H = steps.length > 1 ? hue + ((hueEnd - hue) * i) / (steps.length - 1) : hue;
    const cmax = maxChroma(L, H);
    const C = Math.min(cap, cmax * headroom);
    const rgb = to8bit(oklchToLinearSrgb(L, C, H));
    console.log(`| ${name} | oklch(${num(L, 3)} ${num(C, 3)} ${num(H, 1)}) | ${hexOf(rgb)} | ${num(cmax, 3)} | ${trunc2(contrast(rgb, [255, 255, 255]))} | ${trunc2(contrast(rgb, [0, 0, 0]))} |`);
  });
  return 0;
}

function cmdMatrix(args) {
  if (args.length !== 1) usage();
  const spec = JSON.parse(fs.readFileSync(args[0], 'utf8'));
  const modes = spec.modes || { palette: spec.colours };
  if (!modes || !Array.isArray(spec.pairs)) throw new Error('The file needs "colours" (or "modes") and a "pairs" array.');
  let bad = false;
  for (const [modeName, colours] of Object.entries(modes)) {
    const parsed = {};
    for (const [name, value] of Object.entries(colours)) parsed[name] = parseColour(value);
    console.log(`## ${modeName}`);
    console.log('');
    console.log('| Role | OKLCH | Hex | In sRGB |');
    console.log('| :- | :- | :- | :- |');
    for (const [name, c] of Object.entries(parsed)) {
      if (!c.inSrgb) bad = true;
      console.log(`| ${name} | ${oklchText(c)} | ${c.hex} | ${gamutText(c)} |`);
    }
    console.log('');
    console.log('| Foreground | Background | Use | Ratio | Needs | Result |');
    console.log('| :- | :- | :- | -: | -: | :- |');
    for (const p of spec.pairs) {
      if (p.modes && !p.modes.includes(modeName)) continue;
      const fg = parsed[p.fg];
      const bg = parsed[p.bg];
      if (!fg || !bg) throw new Error(`Pair uses an unknown role in mode "${modeName}": ${p.fg} on ${p.bg}`);
      const r = contrast(fg.rgb, bg.rgb);
      const need = p.min ?? 4.5;
      let result;
      if (need === 0) result = 'no requirement';
      else if (r >= need) result = 'pass';
      else { result = 'FAIL'; bad = true; }
      console.log(`| ${p.fg} ${fg.hex} | ${p.bg} ${bg.hex} | ${p.use || ''} | ${trunc2(r)} | ${need === 0 ? 'none' : need} | ${result} |`);
    }
    console.log('');
  }
  return bad ? 1 : 0;
}

function usage() {
  console.error([
    'Usage:',
    '  contrast.mjs convert <colour> [...]',
    '  contrast.mjs pair <foreground> <background> [<fg> <bg> ...]',
    '  contrast.mjs ramp --hue <0-360> --chroma <cap> [--hue-end <deg>] [--steps <L,L,...>] [--headroom 0.95]',
    '  contrast.mjs matrix <palette.json>',
    'Colours: #rgb, #rrggbb or "oklch(L C H)". Quote oklch() values in the shell.',
    'matrix file: { "modes": { "light": { "role": "colour" }, "dark": { ... } },',
    '               "pairs": [ { "fg": "role", "bg": "role", "min": 4.5, "use": "Body text" } ] }',
    '  ("colours" may replace "modes" for a single palette; "min": 0 records a pair with no requirement;',
    '   "modes": ["dark"] on a pair limits it to those modes.)',
  ].join('\n'));
  process.exit(2);
}

const [cmd, ...rest] = process.argv.slice(2);
try {
  let code;
  if (cmd === 'convert') code = cmdConvert(rest);
  else if (cmd === 'pair') code = cmdPair(rest);
  else if (cmd === 'ramp') code = cmdRamp(rest);
  else if (cmd === 'matrix') code = cmdMatrix(rest);
  else usage();
  process.exit(code);
} catch (err) {
  console.error('Error: ' + err.message);
  process.exit(2);
}
