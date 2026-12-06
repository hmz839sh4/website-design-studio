#!/usr/bin/env node
/**
 * tokens-to-css.mjs
 * Convert a DTCG tokens file (Design Tokens Format Module 2025.10) into CSS custom properties.
 * Dependency-free. Node 20 or later.
 *
 * Usage, from the studio root:
 *   node .claude/skills/design-tokens-and-theming/scripts/tokens-to-css.mjs <tokens.json> [options]
 *   Pass "-" instead of a path to read the JSON from stdin.
 *
 * Options:
 *   --out <file>            Write the CSS to a file (default: stdout).
 *   --scope <selector>      Selector that carries the base values (default ":root").
 *                           For a brand file: --scope "[data-brand=north]".
 *   --attr <name>           Theme attribute (default "data-theme").
 *   --default-mode <name>   The mode that the plain $value represents (default "light").
 *   --ext <key>             $extensions key holding per-mode overrides (default "studio.modes").
 *   --prefix <text>         Prefix for every property name (default "ds", giving --ds-color-...;
 *                           pass "none" for no prefix). The prefix keeps token names out of the
 *                           namespaces Tailwind and third-party CSS already use.
 *   --strip <a,b>           Leading group names dropped from property names
 *                           (default "semantic,component"; pass "none" to keep every segment).
 *   --strict                Treat warnings (tier breaches, legacy string values) as errors.
 *
 * Supported: groups with $type and $deprecated inheritance; $value, $type, $description,
 * $deprecated, $extensions; curly-brace aliases to whole tokens (emitted as var() so themes
 * cascade); the reserved $root token name; the types color (2025.10 object form), dimension,
 * duration, number, fontFamily, fontWeight, cubicBezier, strokeStyle keywords, shadow, border,
 * transition, gradient and typography.
 * Not supported (the script stops with an error): JSON Pointer $ref, group $extends,
 * strokeStyle objects.
 *
 * Mode overrides live beside the value they replace:
 *   "$value": "{primitive.color.paper.50}",
 *   "$extensions": { "studio.modes": { "dark": "{primitive.color.ink.950}" } }
 *
 * Exit codes: 0 ok, 1 invalid tokens, 2 usage or file error.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';

const opt = {
  out: null, scope: ':root', attr: 'data-theme', defaultMode: 'light',
  ext: 'studio.modes', prefix: 'ds', strip: 'semantic,component', strict: false,
};
let input = null;
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  const arg = argv[i];
  if (arg === '--help' || arg === '-h') usage(0);
  else if (arg === '--strict') opt.strict = true;
  else if (arg.startsWith('--')) {
    const key = arg.slice(2).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    if (!Object.hasOwn(opt, key) || key === 'strict' || i + 1 >= argv.length) usage(2, `Unknown or incomplete option: ${arg}`);
    opt[key] = argv[++i];
  } else if (input === null) input = arg;
  else usage(2, `Unexpected argument: ${arg}`);
}
if (input === null) usage(2, 'Missing tokens file.');

function usage(code, message) {
  if (message) console.error(message);
  console.error('Usage: node tokens-to-css.mjs <tokens.json | -> [--out file.css] [--scope selector] [--attr name]');
  console.error('       [--default-mode name] [--ext key] [--prefix text] [--strip a,b] [--strict]');
  process.exit(code);
}

let root;
try {
  const text = input === '-' ? readFileSync(0, 'utf8') : readFileSync(input, 'utf8');
  root = JSON.parse(text.replace(/^\uFEFF/, ''));
} catch (error) {
  console.error(`Cannot read tokens: ${error.message}`);
  process.exit(2);
}
if (!isObject(root)) {
  console.error('Cannot read tokens: the top level must be a JSON object.');
  process.exit(2);
}

const errors = [];
const warnings = [];
const tokens = new Map(); // id (dot path) -> token record, in document order
const GROUP_PROPS = new Set(['$type', '$description', '$deprecated', '$extensions', '$schema']);
const SCHEMES = ['light', 'dark'];
const GENERIC_FAMILIES = new Set(['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui',
  'ui-serif', 'ui-sans-serif', 'ui-monospace', 'ui-rounded', 'math', 'emoji', 'fangsong']);
const FONT_WEIGHTS = {
  thin: 100, hairline: 100, 'extra-light': 200, 'ultra-light': 200, light: 300, normal: 400,
  regular: 400, book: 400, medium: 500, 'semi-bold': 600, 'demi-bold': 600, bold: 700,
  'extra-bold': 800, 'ultra-bold': 800, black: 900, heavy: 900, 'extra-black': 950, 'ultra-black': 950,
};
const STROKE_STYLES = new Set(['solid', 'dashed', 'dotted', 'double', 'groove', 'ridge', 'outset', 'inset']);
const COLOR_FN = new Set(['lab', 'lch', 'oklab', 'oklch']);
const COLOR_SPACES = new Set(['srgb', 'srgb-linear', 'display-p3', 'a98-rgb', 'prophoto-rgb', 'rec2020', 'xyz-d65', 'xyz-d50']);
const TYPOGRAPHY = [
  ['fontFamily', '-font-family', 'fontFamily'], ['fontSize', '-font-size', 'dimension'],
  ['fontWeight', '-font-weight', 'fontWeight'], ['letterSpacing', '-letter-spacing', 'dimension'],
  ['lineHeight', '-line-height', 'number'],
];

function isObject(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
function aliasTarget(value) { return typeof value === 'string' && /^\{[^{}]+\}$/.test(value) ? value.slice(1, -1) : null; }
function fmt(n) { return String(Number(n.toFixed(4))); }

// 1. Collect tokens, inheriting $type and $deprecated from groups.
function collect(group, path, type, deprecated) {
  const here = path.join('.') || '(top level)';
  if (Object.hasOwn(group, '$extends')) errors.push(`${here}: $extends is not supported by this script.`);
  if (Object.hasOwn(group, '$ref')) errors.push(`${here}: JSON Pointer $ref is not supported by this script.`);
  const groupType = group.$type ?? type;
  const groupDeprecated = group.$deprecated ?? deprecated;
  for (const [name, child] of Object.entries(group)) {
    if (name.startsWith('$') && name !== '$root') {
      if (!GROUP_PROPS.has(name) && name !== '$extends' && name !== '$ref') warnings.push(`${here}: unknown property ${name} ignored.`);
      continue;
    }
    const id = [...path, name].join('.');
    if (name !== '$root' && !/^[A-Za-z0-9_-]+$/.test(name)) {
      errors.push(`${id}: use only letters, digits and hyphens in names (DTCG also forbids "{", "}", "." and a leading "$").`);
      continue;
    }
    if (/[A-Z_]/.test(name)) warnings.push(`${id}: names are lower-case kebab-case in the studio grammar.`);
    if (!isObject(child)) { errors.push(`${id}: expected a group or a token object.`); continue; }
    if (Object.hasOwn(child, '$value')) {
      const nested = Object.keys(child).filter((key) => !key.startsWith('$'));
      if (nested.length) errors.push(`${id}: a token cannot contain child tokens or groups (${nested.join(', ')}).`);
      const modes = child.$extensions?.[opt.ext] ?? {};
      if (!isObject(modes)) errors.push(`${id}: $extensions["${opt.ext}"] must be an object of mode name to value.`);
      tokens.set(id, {
        id, path: [...path, name], value: child.$value, ownType: child.$type, groupType,
        deprecated: child.$deprecated ?? groupDeprecated, modes: isObject(modes) ? modes : {},
      });
    } else collect(child, [...path, name], groupType, groupDeprecated);
  }
}
collect(root, [], undefined, undefined);

// 2. Types: the token's own $type, else the type of the token it aliases, else the nearest group $type.
function typeOf(token, seen = new Set()) {
  if (token.type !== undefined) return token.type;
  if (token.ownType) return (token.type = token.ownType);
  const target = tokens.get(aliasTarget(token.value));
  if (target && !seen.has(token.id)) {
    seen.add(token.id);
    const inherited = typeOf(target, seen);
    if (inherited) return (token.type = inherited);
  }
  return (token.type = token.groupType ?? null);
}

// 3. Custom property names.
const strip = new Set(opt.strip === 'none' ? [] : opt.strip.split(',').map((s) => s.trim()).filter(Boolean));
const names = new Map();
function varName(token) {
  if (token.name) return token.name;
  const segments = token.path.filter((segment) => segment !== '$root');
  if (segments.length > 1 && strip.has(segments[0])) segments.shift();
  return (token.name = `--${[opt.prefix === 'none' ? '' : opt.prefix, ...segments].filter(Boolean).join('-')}`);
}
for (const token of tokens.values()) {
  const name = varName(token);
  if (names.has(name)) errors.push(`${token.id} and ${names.get(name)} both produce ${name}.`);
  else names.set(name, token.id);
}

// 4. Value serialisers. Every alias becomes var(), and is recorded in `used` for the dependency graph.
function legacy(value, where, kind) {
  if (/[;{}]/.test(value)) { errors.push(`${where}: invalid ${kind} string.`); return 'initial'; }
  warnings.push(`${where}: legacy string ${kind} "${value}" passed through; convert it to the 2025.10 object form.`);
  return value.trim();
}

function color(value, where) {
  if (typeof value === 'string') return legacy(value, where, 'color');
  if (!isObject(value) || typeof value.colorSpace !== 'string' || !Array.isArray(value.components) || value.components.length !== 3) {
    errors.push(`${where}: a color needs { colorSpace, components: [a, b, c] }.`);
    return 'initial';
  }
  const { colorSpace, components, alpha = 1 } = value;
  if (!components.every((c) => c === 'none' || Number.isFinite(c)) || !Number.isFinite(alpha)) {
    errors.push(`${where}: color components must be numbers or "none", and alpha a number.`);
    return 'initial';
  }
  const c = components.map((x) => (x === 'none' ? 'none' : fmt(x)));
  const pct = (x) => (x === 'none' ? x : `${x}%`);
  const a = alpha === 1 ? '' : ` / ${fmt(alpha)}`;
  if (colorSpace === 'srgb' && alpha === 1 && !c.includes('none')) {
    return `#${components.map((x) => Math.round(Math.min(1, Math.max(0, x)) * 255).toString(16).padStart(2, '0')).join('')}`;
  }
  if (colorSpace === 'hsl' || colorSpace === 'hwb') return `${colorSpace}(${c[0]} ${pct(c[1])} ${pct(c[2])}${a})`;
  if (COLOR_FN.has(colorSpace)) return `${colorSpace}(${c.join(' ')}${a})`;
  if (COLOR_SPACES.has(colorSpace)) return `color(${colorSpace} ${c.join(' ')}${a})`;
  errors.push(`${where}: unknown colorSpace "${colorSpace}".`);
  return 'initial';
}

function unitValue(value, units, where, kind) {
  if (typeof value === 'string') return legacy(value, where, kind);
  if (!isObject(value) || !Number.isFinite(value.value) || !units.includes(value.unit)) {
    errors.push(`${where}: a ${kind} needs { value: number, unit: ${units.map((u) => `"${u}"`).join(' or ')} }.`);
    return 'initial';
  }
  return `${fmt(value.value)}${value.unit}`;
}

function scalar(value, type, where, used) {
  const targetId = aliasTarget(value);
  if (targetId) {
    const target = tokens.get(targetId);
    if (!target) { errors.push(`${where}: alias {${targetId}} does not match any token.`); return 'initial'; }
    const targetType = typeOf(target);
    if (type && targetType && targetType !== type) errors.push(`${where}: expects ${type} but {${targetId}} is ${targetType}.`);
    used.add(targetId);
    return `var(${varName(target)})`;
  }
  if (isObject(value) && Object.hasOwn(value, '$ref')) {
    errors.push(`${where}: JSON Pointer $ref is not supported by this script; use a curly-brace alias.`);
    return 'initial';
  }
  const part = (key, partType) => scalar(value[key], partType, `${where}.${key}`, used);
  const needs = (keys) => {
    const ok = isObject(value) && keys.every((key) => Object.hasOwn(value, key));
    if (!ok) errors.push(`${where}: a ${type} needs ${keys.join(', ')}.`);
    return ok;
  };
  switch (type) {
    case 'color': return color(value, where);
    case 'dimension': return unitValue(value, ['px', 'rem'], where, 'dimension');
    case 'duration': return unitValue(value, ['ms', 's'], where, 'duration');
    case 'number':
      if (Number.isFinite(value)) return fmt(value);
      break;
    case 'fontWeight': {
      const weight = typeof value === 'string' ? FONT_WEIGHTS[value] : value;
      if (Number.isFinite(weight) && weight >= 1 && weight <= 1000) return String(weight);
      break;
    }
    case 'fontFamily': {
      const list = Array.isArray(value) ? value : [value];
      if (list.length && list.every((family) => typeof family === 'string' && family.trim())) {
        return list.map((family) => (GENERIC_FAMILIES.has(family) ? family : `"${family.replace(/(["\\])/g, '\\$1')}"`)).join(', ');
      }
      break;
    }
    case 'cubicBezier':
      if (Array.isArray(value) && value.length === 4 && value.every(Number.isFinite) && value[0] >= 0 && value[0] <= 1 && value[2] >= 0 && value[2] <= 1) {
        return `cubic-bezier(${value.map(fmt).join(', ')})`;
      }
      break;
    case 'strokeStyle':
      if (STROKE_STYLES.has(value)) return value;
      if (isObject(value)) { errors.push(`${where}: strokeStyle objects have no single CSS value and are not supported.`); return 'initial'; }
      break;
    case 'shadow': {
      const layers = Array.isArray(value) ? value : [value];
      return layers.map((layer, index) => {
        const at = `${where}[${index}]`;
        if (aliasTarget(layer)) return scalar(layer, 'shadow', at, used);
        if (!isObject(layer) || !['color', 'offsetX', 'offsetY', 'blur', 'spread'].every((key) => Object.hasOwn(layer, key))) {
          errors.push(`${at}: a shadow needs color, offsetX, offsetY, blur and spread.`);
          return 'initial';
        }
        const lengths = ['offsetX', 'offsetY', 'blur', 'spread'].map((key) => scalar(layer[key], 'dimension', `${at}.${key}`, used));
        return `${layer.inset === true ? 'inset ' : ''}${lengths.join(' ')} ${scalar(layer.color, 'color', `${at}.color`, used)}`;
      }).join(', ');
    }
    case 'border':
      if (needs(['color', 'width', 'style'])) return `${part('width', 'dimension')} ${part('style', 'strokeStyle')} ${part('color', 'color')}`;
      return 'initial';
    case 'transition':
      if (needs(['duration', 'delay', 'timingFunction'])) return `${part('duration', 'duration')} ${part('timingFunction', 'cubicBezier')} ${part('delay', 'duration')}`;
      return 'initial';
    case 'gradient':
      if (Array.isArray(value) && value.length) {
        return value.map((stop, index) => {
          const at = `${where}[${index}]`;
          if (aliasTarget(stop)) return scalar(stop, 'gradient', at, used);
          if (!isObject(stop) || !Object.hasOwn(stop, 'color') || !Object.hasOwn(stop, 'position')) {
            errors.push(`${at}: a gradient stop needs color and position.`);
            return 'initial';
          }
          const position = aliasTarget(stop.position)
            ? `calc(${scalar(stop.position, 'number', `${at}.position`, used)} * 100%)`
            : Number.isFinite(stop.position) ? `${fmt(Math.min(1, Math.max(0, stop.position)) * 100)}%` : null;
          if (position === null) { errors.push(`${at}.position: expected a number from 0 to 1.`); return 'initial'; }
          return `${scalar(stop.color, 'color', `${at}.color`, used)} ${position}`;
        }).join(', ');
      }
      break;
    case null:
    case undefined:
      errors.push(`${where}: no $type on the token, the token it aliases, or a parent group.`);
      return 'initial';
    default:
      errors.push(`${where}: unsupported $type "${type}".`);
      return 'initial';
  }
  errors.push(`${where}: invalid ${type} value ${JSON.stringify(value)}.`);
  return 'initial';
}

// A token renders to one declaration, except typography, which renders to five longhands.
function render(token, value, where, used) {
  const type = typeOf(token);
  if (type !== 'typography') return [['', scalar(value, type, where, used)]];
  const targetId = aliasTarget(value);
  if (targetId) {
    const target = tokens.get(targetId);
    if (!target) { errors.push(`${where}: alias {${targetId}} does not match any token.`); return []; }
    if (typeOf(target) !== 'typography') { errors.push(`${where}: expects typography but {${targetId}} is ${typeOf(target)}.`); return []; }
    used.add(targetId);
    return TYPOGRAPHY.map(([, suffix]) => [suffix, `var(${varName(target)}${suffix})`]);
  }
  if (!isObject(value)) { errors.push(`${where}: a typography value must be an object.`); return []; }
  return TYPOGRAPHY.map(([key, suffix, partType]) => {
    if (!Object.hasOwn(value, key)) { errors.push(`${where}: typography needs ${key}.`); return [suffix, 'initial']; }
    return [suffix, scalar(value[key], partType, `${where}.${key}`, used)];
  });
}

// 5. Render every token once per mode it defines, recording what each value depends on.
const modeNames = [];
for (const token of tokens.values()) {
  token.css = { base: null, modes: {} };
  token.deps = { base: new Set(), modes: {} };
  token.css.base = render(token, token.value, token.id, token.deps.base);
  for (const [mode, value] of Object.entries(token.modes)) {
    if (!/^[A-Za-z0-9_-]+$/.test(mode)) { errors.push(`${token.id}: mode name "${mode}" must use letters, digits and hyphens.`); continue; }
    if (mode === opt.defaultMode) { errors.push(`${token.id}: "${mode}" is the default mode; put its value in $value.`); continue; }
    if (!modeNames.includes(mode)) modeNames.push(mode);
    token.deps.modes[mode] = new Set();
    token.css.modes[mode] = render(token, value, `${token.id} (${mode})`, token.deps.modes[mode]);
  }
}
const depsIn = (token, mode) => token.deps.modes[mode] ?? token.deps.base;

// 6. Circular aliases, checked for the base values and for each mode.
function findCycle(mode) {
  const state = new Map();
  const stack = [];
  const visit = (id) => {
    if (state.get(id) === 2) return null;
    if (state.get(id) === 1) return [...stack.slice(stack.indexOf(id)), id];
    state.set(id, 1);
    stack.push(id);
    for (const dep of depsIn(tokens.get(id), mode)) {
      const cycle = tokens.has(dep) ? visit(dep) : null;
      if (cycle) return cycle;
    }
    stack.pop();
    state.set(id, 2);
    return null;
  };
  for (const id of tokens.keys()) {
    const cycle = visit(id);
    if (cycle) return cycle;
  }
  return null;
}
for (const mode of [null, ...modeNames]) {
  const cycle = findCycle(mode);
  if (cycle) errors.push(`Circular alias${mode ? ` in mode "${mode}"` : ''}: ${cycle.join(' -> ')}.`);
}

// 7. Tier rules of the studio grammar (warnings; errors with --strict).
for (const token of tokens.values()) {
  const tier = token.path[0];
  const allDeps = [token.deps.base, ...Object.values(token.deps.modes)].flatMap((set) => [...set]);
  if (tier === 'primitive') {
    if (allDeps.length) warnings.push(`${token.id}: primitive tokens hold raw values, not aliases.`);
    if (Object.keys(token.modes).length) warnings.push(`${token.id}: mode overrides belong on semantic tokens, not primitives.`);
  }
  if (tier === 'semantic') {
    if (allDeps.some((dep) => dep.startsWith('component.'))) warnings.push(`${token.id}: semantic tokens must not alias component tokens.`);
    const raw = [token.value, ...Object.values(token.modes)].some((value) => !aliasTarget(value));
    if (typeOf(token) === 'color' && raw) warnings.push(`${token.id}: semantic color tokens alias a primitive; add the primitive first.`);
  }
  if (tier === 'component' && allDeps.some((dep) => dep.startsWith('primitive.'))) {
    warnings.push(`${token.id}: component tokens alias semantic tokens, not primitives.`);
  }
}

if (opt.strict && warnings.length) errors.push(...warnings.splice(0));
for (const warning of warnings) console.error(`warning: ${warning}`);
if (errors.length) {
  for (const error of errors) console.error(`error: ${error}`);
  console.error(`${errors.length} error${errors.length === 1 ? '' : 's'}. No CSS written.`);
  process.exit(1);
}

// 8. Assemble the CSS.
// A custom property that contains var() is resolved on the element that declares it and then
// inherited as a finished value. So a mode block must re-declare every token that depends on an
// overridden token, or a nested [data-theme] scope would keep the outer theme's values.
function declarations(mode, indent) {
  const affected = new Set();
  if (mode !== null) {
    for (const token of tokens.values()) if (token.css.modes[mode]) affected.add(token.id);
    for (let changed = true; changed;) {
      changed = false;
      for (const token of tokens.values()) {
        if (affected.has(token.id)) continue;
        if ([...depsIn(token, mode)].some((dep) => affected.has(dep))) { affected.add(token.id); changed = true; }
      }
    }
  }
  const lines = [];
  for (const token of tokens.values()) {
    if (mode !== null && !affected.has(token.id)) continue;
    const pairs = (mode !== null && token.css.modes[mode]) || token.css.base;
    const note = token.deprecated ? ` /* deprecated${typeof token.deprecated === 'string' ? `: ${token.deprecated.replace(/\*\//g, '')}` : ''} */` : '';
    for (const [suffix, text] of pairs) lines.push(`${indent}${varName(token)}${suffix}: ${text};${note}`);
  }
  return lines;
}

const scope = opt.scope;
const isRoot = scope === ':root';
const attrSelector = (mode) => `[${opt.attr}="${mode}"]`;
const modeSelectors = (mode) => (isRoot ? [attrSelector(mode)] : [`${scope}${attrSelector(mode)}`, `${scope} ${attrSelector(mode)}`]);
const nestedDefault = isRoot ? attrSelector(opt.defaultMode) : `${scope} ${attrSelector(opt.defaultMode)}`;
const bothSchemes = SCHEMES.includes(opt.defaultMode) && modeNames.some((mode) => SCHEMES.includes(mode));

const out = [`/* Generated by tokens-to-css.mjs from ${input === '-' ? 'stdin' : basename(input)}. Do not edit by hand. */`];
out.push(`${[scope, ...(modeNames.length ? [nestedDefault] : [])].join(',\n')} {`, ...declarations(null, '  '), '}');
if (bothSchemes) {
  out.push('', `${scope} { color-scheme: light dark; }`, `${modeSelectors(opt.defaultMode).join(', ')} { color-scheme: ${opt.defaultMode}; }`);
} else if (opt.defaultMode === 'dark') {
  out.push('', `${scope} { color-scheme: dark; }`);
}
for (const mode of modeNames) {
  const isScheme = bothSchemes && SCHEMES.includes(mode);
  if (isScheme) {
    out.push('', `@media (prefers-color-scheme: ${mode}) {`, `  ${scope}:not([${opt.attr}]) {`, ...declarations(mode, '    '), '  }', '}');
  }
  out.push('', `${modeSelectors(mode).join(',\n')} {`);
  if (isScheme) out.push(`  color-scheme: ${mode};`);
  out.push(...declarations(mode, '  '), '}');
}
const css = `${out.join('\n')}\n`;

if (opt.out) writeFileSync(opt.out, css);
else process.stdout.write(css);

const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const summary = modeNames.map((mode) => {
  const overrides = [...tokens.values()].filter((token) => token.css.modes[mode]).length;
  return `${mode}: ${count(overrides, 'override')}, ${count(declarations(mode, '').length, 'declaration')}`;
});
const properties = declarations(null, '').length;
console.error(`${count(tokens.size, 'token')}, ${properties} custom ${properties === 1 ? 'property' : 'properties'}${summary.length ? `; ${summary.join('; ')}` : ''}${opt.out ? `; wrote ${opt.out}` : ''}.`);
