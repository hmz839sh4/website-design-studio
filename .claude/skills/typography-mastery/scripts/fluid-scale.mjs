#!/usr/bin/env node
// fluid-scale.mjs  (typography-mastery skill)
// Builds a fluid modular type scale as CSS clamp() values and shows the size each
// step renders at the six studio widths. Node only, no dependencies. Run from the studio root.
//
// A whole scale (body size and ratio at the narrow anchor, then at the wide anchor):
//   node .claude/skills/typography-mastery/scripts/fluid-scale.mjs --base 17,20 --ratio 1.2,1.333 --steps -2,6
// Single sizes, as min,max pairs in px:
//   node .claude/skills/typography-mastery/scripts/fluid-scale.mjs --size 40,96 --size 17,20
// Options:
//   --viewports 375,1920   anchor widths in px (default 375,1920)
//   --round 1              round each end of a scale step to this many px (default 1; 0 = no rounding)
//   --root 16              px per rem (default 16)
//
// Maths:  slope = (max - min) / (wide - narrow)
//         intercept = min - slope * narrow
//         clamp(min, intercept + slope * 100vw, max), with min, max and intercept written in rem
// A step is flagged when max is more than 2.5 times min: past that, browser zoom may no longer
// be able to double the text (WCAG 2.2 SC 1.4.4), so test it or narrow the range.

const WIDTHS = [375, 390, 768, 1024, 1440, 1920];

function parseArgs(argv) {
  const opt = { size: [] };
  for (let i = 0; i < argv.length; i += 2) {
    const key = argv[i];
    const val = argv[i + 1];
    if (!key.startsWith('--') || val === undefined) usage();
    if (key === '--size') opt.size.push(val);
    else opt[key.slice(2)] = val;
  }
  return opt;
}

const pair = (s, name) => {
  const p = String(s).split(',').map(Number);
  if (p.length !== 2 || p.some((n) => !Number.isFinite(n))) {
    console.error(`--${name} needs two numbers separated by a comma, for example --${name} ${name === 'steps' ? '-2,6' : '17,20'}`);
    process.exit(2);
  }
  return p;
};

const trim = (n, d = 4) => Number(n.toFixed(d)).toString();

function clampFor(min, max, narrow, wide, root) {
  const slope = (max - min) / (wide - narrow);
  const intercept = min - slope * narrow;
  if (Math.abs(max - min) < 1e-9) return { css: `${trim(min / root)}rem`, at: () => min };
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  const sign = intercept < 0 ? '-' : '';
  const op = slope < 0 ? '-' : '+';
  const css = `clamp(${trim(lo / root)}rem, ${sign}${trim(Math.abs(intercept) / root)}rem ${op} ${trim(Math.abs(slope) * 100)}vw, ${trim(hi / root)}rem)`;
  const at = (w) => Math.min(hi, Math.max(lo, intercept + slope * w));
  return { css, at };
}

function row(label, min, max, narrow, wide, root) {
  const { css, at } = clampFor(min, max, narrow, wide, root);
  const spread = max / min;
  let flag = '';
  if (spread > 2.5) flag = ' (over 2.5: test zoom)';
  else if (spread < 1) flag = ' (shrinks as the viewport widens: set by hand)';
  const sizes = WIDTHS.map((w) => trim(at(w), 1)).join(' | ');
  return `| ${label} | ${trim(min, 2)} | ${trim(max, 2)} | ${trim(spread, 2)}${flag} | \`${css}\` | ${sizes} |`;
}

function usage() {
  console.error([
    'Usage:',
    '  fluid-scale.mjs --base <minPx,maxPx> --ratio <minRatio,maxRatio> --steps <lowest,highest> [options]',
    '  fluid-scale.mjs --size <minPx,maxPx> [--size <minPx,maxPx> ...] [options]',
    'Options: --viewports 375,1920   --round 1   --root 16',
  ].join('\n'));
  process.exit(2);
}

const opt = parseArgs(process.argv.slice(2));
const [narrow, wide] = opt.viewports ? pair(opt.viewports, 'viewports') : [375, 1920];
const root = opt.root ? Number(opt.root) : 16;
const roundTo = opt.round !== undefined ? Number(opt.round) : 1;
const snap = (n) => (roundTo > 0 ? Math.round(n / roundTo) * roundTo : n);

const rows = [];
if (opt.base && opt.ratio && opt.steps) {
  const [baseMin, baseMax] = pair(opt.base, 'base');
  const [ratioMin, ratioMax] = pair(opt.ratio, 'ratio');
  const [lowest, highest] = pair(opt.steps, 'steps');
  for (let n = highest; n >= lowest; n--) {
    const min = snap(baseMin * ratioMin ** n);
    const max = snap(baseMax * ratioMax ** n);
    rows.push(row(`step ${n}`, min, max, narrow, wide, root));
  }
}
for (const s of opt.size) {
  const [min, max] = pair(s, 'size');
  rows.push(row(`${trim(min, 2)} to ${trim(max, 2)}`, min, max, narrow, wide, root));
}
if (!rows.length) usage();

console.log(`Fluid between ${narrow}px and ${wide}px. Slope per px of width = (max - min) / ${wide - narrow}. 1rem = ${root}px.`);
console.log('');
console.log(`| Step | Min px | Max px | Max / min | CSS | ${WIDTHS.join(' | ')} |`);
console.log(`| :- | -: | -: | :- | :- | ${WIDTHS.map(() => '-:').join(' | ')} |`);
for (const r of rows) console.log(r);
