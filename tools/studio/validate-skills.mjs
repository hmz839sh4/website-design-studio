#!/usr/bin/env node
// Checks every studio skill against tools/studio/SKILL-AUTHORING.md (the mechanical parts only).
//
//   node tools/studio/validate-skills.mjs              all 30 studio skills plus the workflow
//   node tools/studio/validate-skills.mjs <name> ...   only these
//   node tools/studio/validate-skills.mjs --json       machine-readable
//   node tools/studio/validate-skills.mjs --strict     a skill that is not written yet also fails
//
// Exit 0: every written skill passes. Exit 1: a written skill fails (or, with --strict, one is missing). Exit 2: usage error.
// Public skills are third-party and are not held to this standard; validate-studio.mjs checks that they are present.
import fs from 'node:fs';
import path from 'node:path';
import { STUDIO_SKILLS, WORKFLOW_SKILL, abs, parseFrontmatter, walk } from './lib/manifest.mjs';

const SECTIONS = [
  'Responsibility', 'When to use', 'When not to use', 'Inputs and outputs', 'Method', 'Worked examples',
  'Quality criteria', 'Common failure modes', 'Final verification checklist', 'Reference files',
];
const MAX_CHARS = 15000;
const MAX_LINES = 400;
const DASHES = /[–—]/;
const STUDIO_LIBRARY_DOCS = ['README.md', 'SOURCES.md', 'INDEX.md'];

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const names = args.filter((a) => !a.startsWith('--'));
for (const f of flags) {
  if (!['--json', '--strict'].includes(f)) {
    console.error(`Unknown option ${f}. Options: --json, --strict`);
    process.exit(2);
  }
}
const targets = names.length ? names : [...STUDIO_SKILLS, WORKFLOW_SKILL];

function checkSkill(name) {
  const dir = abs('.claude', 'skills', name);
  const file = path.join(dir, 'SKILL.md');
  const result = { name, state: 'ok', errors: [], warnings: [], chars: 0, lines: 0, references: 0 };
  if (!fs.existsSync(file)) {
    const partial = fs.existsSync(dir) ? walk(dir).length : 0;
    result.state = 'missing';
    result.errors.push(partial ? `SKILL.md not written (${partial} supporting file(s) exist)` : 'not started');
    return result;
  }
  const text = fs.readFileSync(file, 'utf8');
  result.chars = [...text].length;
  result.lines = text.split(/\r?\n/).length;
  const { data, body } = parseFrontmatter(text);

  if (!data) result.errors.push('no frontmatter');
  else {
    const keys = Object.keys(data);
    const extra = keys.filter((k) => !['name', 'description'].includes(k));
    if (extra.length) result.errors.push(`frontmatter has extra field(s): ${extra.join(', ')}`);
    if (data.name !== name) result.errors.push(`name "${data.name}" does not match the folder`);
    const d = typeof data.description === 'string' ? data.description : '';
    if (d.length < 150 || d.length > 350) result.errors.push(`description is ${d.length} characters (150 to 350)`);
    if (/[<>]/.test(d)) result.errors.push('description contains an angle bracket');
    if (!/\bUse (when|for|to|before|after|in)\b/.test(d)) result.warnings.push('description does not say when to use the skill');
  }
  if (result.chars >= MAX_CHARS) result.errors.push(`SKILL.md is ${result.chars} characters (limit ${MAX_CHARS})`);
  if (result.lines >= MAX_LINES) result.errors.push(`SKILL.md is ${result.lines} lines (limit ${MAX_LINES})`);

  // Sections, in order. Headings inside fenced code do not count.
  const visible = body.replace(/```[\s\S]*?```/g, '');
  if (!/^# \S/m.test(visible)) result.errors.push('no "# Title" heading');
  const h2 = [...visible.matchAll(/^## (.+?)\s*$/gm)].map((m) => m[1].trim());
  let last = -1;
  for (const section of SECTIONS) {
    const at = h2.findIndex((h) => h.toLowerCase() === section.toLowerCase());
    if (at === -1) result.errors.push(`missing section "## ${section}"`);
    else if (at < last) result.errors.push(`section "## ${section}" is out of order`);
    else last = at;
  }
  // The text of one section: from its heading to the next "## " heading or the end of the file.
  const part = (title) => {
    const m = visible.match(new RegExp(`^## ${title}[ \\t]*\\r?\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'mi'));
    return m ? m[1] : '';
  };
  // Worked examples are written either as "### Name" headings or as paragraphs that open with a bold label.
  const examples = part('Worked examples');
  const exampleCount = Math.max((examples.match(/^### /gm) || []).length, (examples.match(/^\*\*[^*\n]+\*\*/gm) || []).length);
  if (examples && exampleCount < 2) result.errors.push(`${exampleCount} worked example(s) found (two or more required)`);
  if (part('Final verification checklist') && !/- \[ \]/.test(part('Final verification checklist'))) {
    result.errors.push('the final checklist has no checkboxes');
  }
  // Numbered steps are written either as a numbered list or as "### 1. Name" headings.
  if (part('Method') && !/^(?:\s*|#{3,4} )\d+\.\s/m.test(part('Method'))) result.errors.push('the method has no numbered steps');

  // Supporting files: at least one reference, and every supporting file linked from SKILL.md.
  const support = walk(dir).filter((f) => f !== file && !f.includes('__pycache__'));
  const refs = support.filter((f) => f.includes(`${path.sep}references${path.sep}`));
  result.references = refs.length;
  if (!refs.length) result.errors.push('no reference file in references/');
  for (const f of support) {
    const rel = path.relative(dir, f).split(path.sep).join('/');
    if (!text.includes(rel)) result.errors.push(`${rel} is not linked from SKILL.md`);
  }
  // The other direction: a reference file named in SKILL.md must exist. The studio's own reference library also lives
  // in a folder called references/, so its top-level documents are not counted as skill references.
  const named = new Set([...text.matchAll(/(?<![\w/.-])references\/([\w.-]+\.md)/g)].map((m) => m[1]));
  for (const n of named) {
    if (STUDIO_LIBRARY_DOCS.includes(n)) continue;
    if (!fs.existsSync(path.join(dir, 'references', n))) result.errors.push(`references/${n} is named in SKILL.md but does not exist`);
  }
  // Style: no em or en dashes in the skill or its markdown references.
  if (DASHES.test(text)) result.errors.push('SKILL.md contains an em or en dash');
  for (const f of support.filter((x) => x.endsWith('.md'))) {
    if (DASHES.test(fs.readFileSync(f, 'utf8'))) result.errors.push(`${path.relative(dir, f).split(path.sep).join('/')} contains an em or en dash`);
  }
  if (result.errors.length) result.state = 'fail';
  return result;
}

const results = targets.map(checkSkill);
const written = results.filter((r) => r.state !== 'missing');
const failed = results.filter((r) => r.state === 'fail');
const missing = results.filter((r) => r.state === 'missing');
const summary = { checked: results.length, written: written.length, passing: written.length - failed.length, failing: failed.length, missing: missing.length };

if (flags.has('--json')) {
  console.log(JSON.stringify({ summary, results }, null, 2));
} else {
  for (const r of results) {
    const label = r.state === 'ok' ? 'PASS' : r.state === 'fail' ? 'FAIL' : 'MISSING';
    const size = r.state === 'missing' ? '' : `  ${r.chars} chars, ${r.lines} lines, ${r.references} reference file(s)`;
    console.log(`${label.padEnd(8)}${r.name}${size}`);
    for (const e of r.errors) console.log(`          - ${e}`);
    for (const w of r.warnings) console.log(`          ~ ${w}`);
  }
  console.log('');
  console.log(`${summary.written} of ${summary.checked} written: ${summary.passing} pass, ${summary.failing} fail, ${summary.missing} not written.`);
}
process.exit(failed.length || (flags.has('--strict') && missing.length) ? 1 : 0);
