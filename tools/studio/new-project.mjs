#!/usr/bin/env node
// Scaffolds a new client project: copies projects/_template/ to projects/<slug>/ and fills in PROJECT.md.
//
//   node tools/studio/new-project.mjs <slug> --name "Client or project name"
//
// Refuses to overwrite an existing folder. Never asks questions; a failure is a message and exit 1.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const STUDIO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const TEMPLATE = path.join(STUDIO_ROOT, 'projects', '_template');
const PROJECTS = path.join(STUDIO_ROOT, 'projects');

const slug = process.argv[2];
const nameIndex = process.argv.indexOf('--name');
const name = nameIndex > -1 ? process.argv[nameIndex + 1] : undefined;

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (!slug || slug.startsWith('--')) fail('Usage: node tools/studio/new-project.mjs <slug> --name "Client or project name"');
if (!name || name.startsWith('--')) fail('Missing --name "Client or project name".');
if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) fail(`Not a valid slug: ${slug}\nUse lower-case letters, digits and hyphens, for example: saltmarsh-house`);
if (slug.startsWith('_')) fail('Slugs starting with "_" are studio fixtures, not client work.');

const target = path.join(PROJECTS, slug);
if (fs.existsSync(target)) fail(`projects/${slug} already exists. Never overwrite existing work; pick another slug or ask the owner.`);

const created = [];
fs.mkdirSync(target, { recursive: true });
for (const entry of fs.readdirSync(TEMPLATE, { withFileTypes: true })) {
  const from = path.join(TEMPLATE, entry.name);
  const to = path.join(target, entry.name);
  if (entry.isDirectory()) fs.cpSync(from, to, { recursive: true });
  else fs.copyFileSync(from, to);
  created.push(entry.name);
}

const today = new Date().toISOString().slice(0, 10);
const boardPath = path.join(target, 'PROJECT.md');
const board = fs.readFileSync(path.join(TEMPLATE, 'PROJECT.md'), 'utf8')
  .replaceAll('{{NAME}}', name)
  .replaceAll('{{DATE}}', today);
fs.writeFileSync(boardPath, board);

console.log(`Created projects/${slug} for "${name}" on ${today}.`);
console.log('  PROJECT.md is the status board; the phase folders match projects/README.md.');
console.log('  Next: the Creative Director writes 01-discovery/brief.md.');
