#!/usr/bin/env node
// Form control check: every field and button needs a real label. A placeholder is not a label.
//   node tools/qa/forms.mjs --url <url> --out <dir> [--paths /contact]
// Writes <out>/forms.json. Exit code 1 when a control is unlabelled. Submission and validation are tested by hand.
import path from 'node:path';
import { chromium } from 'playwright';
import { UsageError, cli, ensureDir, listArg, log, parseArgs, preflight, requireUrl, resolveTargets, writeJson } from './lib/common.mjs';
import { checkForms } from './lib/forms.mjs';

cli(async () => {
  const args = parseArgs(process.argv.slice(2));
  const baseUrl = requireUrl(args.url);
  if (!args.out || args.out === true) throw new UsageError('Missing --out <dir>');
  const outDir = await ensureDir(path.resolve(String(args.out)));
  const targets = resolveTargets(baseUrl, listArg(args.paths));
  const ready = await preflight(targets[0].url);
  if (!ready.ok) throw new UsageError(`Cannot reach ${targets[0].url} (${ready.error || 'HTTP ' + ready.status}).`);
  const browser = await chromium.launch({ headless: true });
  let result;
  try { result = await checkForms({ browser, targets }); } finally { await browser.close().catch(() => {}); }
  await writeJson(path.join(outDir, 'forms.json'), result);
  log(`${result.forms} form(s), ${result.fields} field(s), ${result.buttons} button(s) on ${result.pagesChecked} page(s); ${result.unlabelled.length} unlabelled; ${result.advisories.length} advisory note(s).`);
  for (const u of result.unlabelled) log(`  [unlabelled] ${u.selector}  on ${new URL(u.page).pathname}  ${u.reason}`);
  for (const a of result.advisories) log(`  [advisory]   ${a.selector}  ${a.note}`);
  log(`Results: ${path.join(outDir, 'forms.json')}`);
  return result.pass ? 0 : 1;
});
