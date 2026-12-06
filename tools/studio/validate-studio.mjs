#!/usr/bin/env node
// Checks the studio's configuration and inventory in one command. It reads files; it changes nothing unless --write is given.
//
//   node tools/studio/validate-studio.mjs            text report
//   node tools/studio/validate-studio.mjs --json     machine-readable
//   node tools/studio/validate-studio.mjs --write    also save reports/studio/<run-id>/state.md and state.json
//   node tools/studio/validate-studio.mjs --strict   work that is not built yet also fails
//
// Levels: PASS (checked and right), FAIL (configured wrongly: fix it), TODO (mission work not built yet),
// WARN (needs a look), INFO (a fact worth knowing). Exit 1 on any FAIL (or any TODO with --strict), exit 2 on a usage error.
//
// What it cannot see: whether Claude Code trusts this folder, and what Bloks itself is set to. It says so instead of guessing.
// It never reads ~/.claude.json or any credential file.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  STUDIO_ROOT, STUDIO_SKILLS, WORKFLOW_SKILL, PUBLIC_SKILLS, SWITCHED_OFF_SKILLS, PLUGINS, TEAM_AGENTS, FIGMA_AGENTS,
  HELPER_AGENTS, BLOCKED_CONNECTORS, KNOWLEDGE_TOPICS, REFERENCE_CATEGORIES, REQUIRED_DENY, REQUIRED_ASK,
  SETTINGS_GUARD_ASK, TELEMETRY_ENV, MCP_SERVERS, EXPECTED_FILES, abs, exists, read, readJson, parseFrontmatter, asList,
  listSkillFolders, skillHasFile, walk,
} from './lib/manifest.mjs';

const args = process.argv.slice(2);
const OPTIONS = ['--json', '--write', '--strict'];
for (const a of args) {
  if (!OPTIONS.includes(a)) {
    console.error(`Unknown option ${a}. Options: ${OPTIONS.join(', ')}`);
    process.exit(2);
  }
}
const opt = (name) => args.includes(name);

const findings = [];
let group = '';
const section = (name) => { group = name; };
const add = (level, text) => findings.push({ group, level, text });
const pass = (t) => add('pass', t);
const fail = (t) => add('fail', t);
const todo = (t) => add('todo', t);
const warn = (t) => add('warn', t);
const info = (t) => add('info', t);
const list = (items, max = 12) => (items.length > max ? `${items.slice(0, max).join(', ')} and ${items.length - max} more` : items.join(', '));
const tryJson = (...p) => {
  try { return { value: readJson(...p) }; } catch (e) { return { error: e.message }; }
};
const git = (...a) => {
  const r = spawnSync('git', ['-C', STUDIO_ROOT, ...a], { encoding: 'utf8' });
  return { ok: r.status === 0, out: (r.stdout || '').trim() };
};

// ---------- 1. Permissions and approvals ----------
section('Permissions and approvals');
const settingsFile = tryJson('.claude', 'settings.json');
const settings = settingsFile.value || {};
const perms = settings.permissions || {};
const allow = perms.allow || [];
const ask = perms.ask || [];
const deny = perms.deny || [];
if (settingsFile.error) fail(`.claude/settings.json is not valid JSON, so none of it applies: ${settingsFile.error}`);
else pass(`.claude/settings.json is valid JSON: ${allow.length} allow, ${ask.length} ask, ${deny.length} deny rules`);

const missingDeny = REQUIRED_DENY.filter((r) => !deny.includes(r));
if (missingDeny.length) fail(`required deny rule(s) missing: ${list(missingDeny)}`);
else pass(`all ${REQUIRED_DENY.length} required deny rules for secret files are present`);

const missingAsk = REQUIRED_ASK.filter((r) => !ask.includes(r));
if (missingAsk.length) fail(`required ask rule(s) missing: ${list(missingAsk)}`);
else pass(`all ${REQUIRED_ASK.length} required ask rules are present (push, publish, deploy, delete, global installs, uploads, Figma writes, mail, sharing)`);

const missingGuard = SETTINGS_GUARD_ASK.filter((r) => !ask.includes(r));
if (missingGuard.length) fail(`edits to the permission files do not need the owner yet. Missing ask rule(s): ${list(missingGuard)}`);
else pass('edits to .claude/settings.json, settings.local.json and .mcp.json need the owner (ask rules present)');

const lists = { allow, ask, deny };
for (const [name, rules] of Object.entries(lists)) {
  const dupes = [...new Set(rules.filter((r, i) => rules.indexOf(r) !== i))];
  if (dupes.length) fail(`duplicate rule(s) in ${name}: ${list(dupes)}`);
}
const overlaps = allow.filter((r) => ask.includes(r) || deny.includes(r)).concat(ask.filter((r) => deny.includes(r)));
if (overlaps.length) fail(`rule(s) in more than one list: ${list(overlaps)}`);
else pass('no rule appears twice or in two lists');

// Nothing consequential may be pre-approved.
const CONSEQUENTIAL = /\b(push|publish|deploy|vercel|netlify|surge|gh-pages|rm -rf|Remove-Item|rmdir|del |format|install -g|i -g|setx|reg add|curl|wget|Invoke-WebRequest|iwr|ssh|scp)\b/i;
const tooBroad = allow.filter((r) => /^(Bash|PowerShell|Edit|Write|NotebookEdit)(\((\*|\*\*|\*\*\/\*)\))?$/.test(r)
  || /^(Bash|PowerShell)\((node|npx|npm|git|cmd|powershell|pwsh|python|py|bash|sh)( \*)?\)$/.test(r)
  || BLOCKED_CONNECTORS.some((c) => r === c || r.startsWith(`${c}__`))
  || (/^(Bash|PowerShell)\(/.test(r) && CONSEQUENTIAL.test(r)));
if (tooBroad.length) fail(`allow rule(s) that pre-approve too much: ${list(tooBroad)}`);
else pass('no allow rule pre-approves a whole shell, all edits, a mail or drive connector, or a publishing command');

// create_session is the handshake Figma requires before any file tool, reads included, so it is not counted as a write.
const figmaWrites = allow.filter((r) => r !== 'mcp__claude_ai_Figma__create_session'
  && /^mcp__claude_ai_Figma__(use_figma|create_|update_|upload_|send_|generate_|html_to_figma|add_|export_|weave_run|weave_build|weave_upload)/.test(r));
if (figmaWrites.length) fail(`Figma tools that write are pre-approved: ${list(figmaWrites)}`);
else pass('only read-only Figma tools are pre-approved');

if (perms.defaultMode === 'bypassPermissions') fail('permissions.defaultMode is bypassPermissions: approvals are off for every session in this folder');
else if (perms.defaultMode) warn(`permissions.defaultMode is "${perms.defaultMode}" (the studio expects no override, so sessions start in Manual)`);
else pass('no default-mode override: sessions start in Manual and ask for anything not pre-approved');
if (settings.enableAllProjectMcpServers === true) fail('enableAllProjectMcpServers is true: any server added to .mcp.json would start without review');
if (perms.additionalDirectories?.length) warn(`additionalDirectories widens file access to: ${list(perms.additionalDirectories)}`);
if (settings.hooks) warn(`settings.json registers hooks for: ${list(Object.keys(settings.hooks))}. The studio installs none; check that the owner approved these`);
else pass('no hooks are registered in the project settings (the Impeccable design hook is not installed)');

const scriptRules = allow.map((r) => r.match(/^(?:Bash|PowerShell)\(node (\S+\.mjs)(?: \*)?\)$/)).filter(Boolean).map((m) => m[1]);
const missingScripts = [...new Set(scriptRules)].filter((s) => !exists(...s.split('/')));
if (missingScripts.length) todo(`allow rule(s) name a script that is not written yet: ${list(missingScripts)}`);
else pass(`every pre-approved studio script exists (${new Set(scriptRules).size} scripts)`);

if (exists('.claude', 'settings.local.json')) {
  const local = tryJson('.claude', 'settings.local.json');
  const n = local.value?.permissions?.allow?.length || 0;
  warn(`.claude/settings.local.json exists and overrides the project settings${n ? ` (${n} extra allow rules)` : ''}. Review it`);
} else pass('no local settings file overrides the project settings');

// ---------- 2. Telemetry ----------
section('Telemetry switches');
const env = settings.env || {};
const off = TELEMETRY_ENV.filter((k) => env[k] !== '1');
if (off.length) fail(`telemetry switch(es) not set to "1" in settings.json env: ${list(off)}`);
else pass(`all ${TELEMETRY_ENV.length} telemetry switches are set: ${list(TELEMETRY_ENV)}`);
const secretLooking = Object.keys(env).filter((k) => /(KEY|TOKEN|SECRET|PASSWORD|CREDENTIAL)/i.test(k));
if (secretLooking.length) fail(`settings.json env holds what looks like a secret (names only): ${list(secretLooking)}. Secrets do not belong in a committed file`);
const imp = exists('.impeccable', 'config.json') ? tryJson('.impeccable', 'config.json') : null;
if (!imp) warn('.impeccable/config.json is missing, so Impeccable falls back to DO_NOT_TRACK alone');
else if (imp.value?.telemetry === false) pass('Impeccable telemetry is off (.impeccable/config.json)');
else fail('.impeccable/config.json does not set "telemetry": false');
info("Claude Code's own telemetry is the owner's setting and is not changed by the studio");

// ---------- 3. MCP servers ----------
section('MCP servers');
const mcpFile = tryJson('.mcp.json');
const servers = mcpFile.value?.mcpServers || {};
if (mcpFile.error) fail(`.mcp.json is not valid JSON: ${mcpFile.error}`);
for (const [name, expected] of Object.entries(MCP_SERVERS)) {
  const s = servers[name];
  if (!s) { fail(`server "${name}" is missing from .mcp.json`); continue; }
  const line = [s.command, ...(s.args || [])].join(' ');
  const missing = expected.filter((e) => !line.includes(e));
  if (missing.length) fail(`server "${name}" is missing: ${list(missing)}`);
  else pass(`${name}: ${line}`);
  const envNames = Object.keys(s.env || {});
  if (envNames.length) warn(`server "${name}" is given environment variables (names only): ${list(envNames)}`);
}
const extraServers = Object.keys(servers).filter((n) => !MCP_SERVERS[n]);
if (extraServers.length) warn(`server(s) in .mcp.json that the studio does not expect: ${list(extraServers)}`);
const enabled = settings.enabledMcpjsonServers || [];
const sameSet = enabled.length === Object.keys(servers).length && enabled.every((n) => servers[n]);
if (sameSet) pass(`enabledMcpjsonServers matches .mcp.json: ${list(enabled)}`);
else fail(`enabledMcpjsonServers (${list(enabled) || 'none'}) does not match .mcp.json (${list(Object.keys(servers)) || 'none'})`);
const connectorAsk = BLOCKED_CONNECTORS.filter((c) => !ask.some((r) => r === c || r.startsWith(`${c}__`)));
if (connectorAsk.length) warn(`no ask rule covers: ${list(connectorAsk)}`);
else pass('Gmail, Calendar, Drive and Upwork each have ask rules, and every team agent blocks them (see Agents)');
info('Figma, Gmail, Calendar, Drive and Upwork are connectors on the owner\'s Claude account, not project servers: they cannot be removed from here, only gated');

// ---------- 4. Skill listing ----------
section('Skill listing');
const overrides = settings.skillOverrides || {};
const folders = listSkillFolders();
const badValues = Object.entries(overrides).filter(([, v]) => !['on', 'name-only', 'user-invocable-only', 'off'].includes(v)).map(([k, v]) => `${k}=${v}`);
if (badValues.length) fail(`skillOverrides with a value Claude Code does not know: ${list(badValues)}`);
const orphans = Object.keys(overrides).filter((k) => !folders.includes(k));
if (orphans.length) warn(`skillOverrides name skill(s) that are not on disk: ${list(orphans)}`);
const notOff = SWITCHED_OFF_SKILLS.filter((k) => folders.includes(k) && overrides[k] !== 'off');
if (notOff.length) fail(`bundled skill(s) that should be switched off are listed: ${list(notOff)}`);
else pass(`the ${SWITCHED_OFF_SKILLS.length} skills bundled with UI UX Pro Max are switched off`);
const studioOverridden = [...STUDIO_SKILLS, WORKFLOW_SKILL].filter((k) => overrides[k] && overrides[k] !== 'on');
if (studioOverridden.length) fail(`studio skill(s) hidden or shortened by skillOverrides: ${list(studioOverridden)}`);
else pass('no studio skill is hidden or shortened');
const nameOnly = Object.entries(overrides).filter(([, v]) => v === 'name-only').map(([k]) => k);
info(`${nameOnly.length} public skills are listed by name only; impeccable, emil-design-eng, ask-emil and web-design-guidelines keep their descriptions`);
for (const p of PLUGINS) {
  if (settings.enabledPlugins?.[p] === true) pass(`plugin enabled: ${p}`);
  else fail(`plugin not enabled in settings.json: ${p}`);
}

// ---------- 5. Agents ----------
section('Agents');
const agentDir = abs('.claude', 'agents');
const agentFiles = fs.existsSync(agentDir) ? fs.readdirSync(agentDir).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)) : [];
const agentText = {};
const unwrittenPreloads = [];
let agentsOk = 0;
for (const name of TEAM_AGENTS) {
  if (!agentFiles.includes(name)) { fail(`agent definition missing: .claude/agents/${name}.md`); continue; }
  const text = read('.claude', 'agents', `${name}.md`);
  agentText[name] = text;
  const { data } = parseFrontmatter(text);
  const problems = [];
  if (!data) problems.push('no frontmatter');
  else {
    if (data.name !== name) problems.push(`name "${data.name}" does not match the file`);
    if (!data.description) problems.push('no description');
    const blocked = asList(data.disallowedTools);
    const open = BLOCKED_CONNECTORS.filter((c) => !blocked.includes(c));
    if (open.length) problems.push(`does not block ${list(open.map((c) => c.replace('mcp__claude_ai_', '')))}`);
    const blocksFigma = blocked.includes('mcp__claude_ai_Figma');
    if (FIGMA_AGENTS.includes(name) && blocksFigma) problems.push('blocks Figma but is one of the three Figma roles');
    if (!FIGMA_AGENTS.includes(name) && !blocksFigma) problems.push('can reach Figma but is not one of the three Figma roles');
    for (const s of asList(data.skills)) {
      if (skillHasFile(s)) continue;
      if (STUDIO_SKILLS.includes(s) || s === WORKFLOW_SKILL) unwrittenPreloads.push(`${name}: ${s}`);
      else problems.push(`preloads an unknown skill "${s}"`);
    }
  }
  if (problems.length) fail(`${name}: ${problems.join('; ')}`);
  else agentsOk += 1;
}
if (agentsOk === TEAM_AGENTS.length) pass(`all ${TEAM_AGENTS.length} team agents are defined, named correctly, block Gmail, Calendar, Drive and Upwork, and only ${list(FIGMA_AGENTS)} can reach Figma`);
if (unwrittenPreloads.length) todo(`${unwrittenPreloads.length} agent preload(s) point at a studio skill that is not written yet (${list(unwrittenPreloads, 20)}). Those agents start without that skill until it exists`);
const helpers = HELPER_AGENTS.filter((h) => agentFiles.includes(h));
info(`${helpers.length} of ${HELPER_AGENTS.length} Impeccable helper agents are present (internals of that skill, not team members)`);
const strangers = agentFiles.filter((f) => !TEAM_AGENTS.includes(f) && !HELPER_AGENTS.includes(f));
if (strangers.length) warn(`agent file(s) the studio does not expect: ${list(strangers)}`);

// Every public skill should be assigned to at least one role, by name, in an agent definition.
const allAgentText = Object.values(agentText).join('\n');
for (const [system, names] of Object.entries(PUBLIC_SKILLS)) {
  const unassigned = names.filter((n) => !allAgentText.includes(`\`${n}\``) && !allAgentText.includes(`/${n} `));
  const roles = TEAM_AGENTS.filter((a) => agentText[a] && names.some((n) => agentText[a].includes(`\`${n}\``)));
  if (unassigned.length) warn(`${system}: not assigned to any role: ${list(unassigned)}`);
  else pass(`${system}: assigned to ${roles.length} role(s): ${list(roles, 13)}`);
}

// ---------- 6. Skills ----------
section('Skills');
const here = path.dirname(fileURLToPath(import.meta.url));
const run = spawnSync(process.execPath, [path.join(here, 'validate-skills.mjs'), '--json'], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
let skillReport = null;
try { skillReport = JSON.parse(run.stdout); } catch { fail(`validate-skills.mjs did not return JSON (exit ${run.status})`); }
if (skillReport) {
  const studio = skillReport.results.filter((r) => r.name !== WORKFLOW_SKILL);
  const okNames = studio.filter((r) => r.state === 'ok').map((r) => r.name);
  const failing = studio.filter((r) => r.state === 'fail');
  const missing = studio.filter((r) => r.state === 'missing').map((r) => r.name);
  if (okNames.length) pass(`${okNames.length} of ${STUDIO_SKILLS.length} studio skills are written and pass the authoring standard`);
  for (const r of failing) fail(`studio skill "${r.name}" fails the authoring standard: ${r.errors.join('; ')}`);
  if (missing.length) todo(`${missing.length} studio skills are not written: ${list(missing, 30)}`);
  const wf = skillReport.results.find((r) => r.name === WORKFLOW_SKILL);
  if (wf?.state === 'ok') pass(`the ${WORKFLOW_SKILL} workflow skill is written and passes`);
  else if (wf?.state === 'fail') fail(`the ${WORKFLOW_SKILL} workflow skill fails: ${wf.errors.join('; ')}`);
  else todo(`the ${WORKFLOW_SKILL} workflow skill is not written`);
}
for (const [system, names] of Object.entries(PUBLIC_SKILLS)) {
  const absent = names.filter((n) => !skillHasFile(n));
  if (absent.length) fail(`${system}: not installed: ${list(absent)}`);
  else pass(`${system}: ${names.length} skill${names.length === 1 ? '' : 's'} installed`);
}
const lockFile = exists('skills-lock.json') ? tryJson('skills-lock.json') : null;
if (!lockFile) warn('skills-lock.json is missing: the source commits of the public skills are not recorded');
else if (lockFile.error) fail(`skills-lock.json is not valid JSON: ${lockFile.error}`);
else {
  const locked = Object.keys(lockFile.value.skills || {});
  const gone = locked.filter((n) => !skillHasFile(n));
  if (gone.length) fail(`skills-lock.json lists skill(s) that are not on disk: ${list(gone)}`);
  else pass(`skills-lock.json records ${locked.length} skills with their source commit, and all are on disk`);
}
const withHooks = [];
for (const name of folders) {
  if (!skillHasFile(name)) continue;
  const { data } = parseFrontmatter(read('.claude', 'skills', name, 'SKILL.md'));
  if (data && 'hooks' in data) withHooks.push(name);
}
const unexpectedHooks = withHooks.filter((n) => n !== 'design-taste-frontend');
if (unexpectedHooks.length) warn(`skill(s) that register their own hooks: ${list(unexpectedHooks)}. Read them before use`);
if (withHooks.includes('design-taste-frontend')) info('design-taste-frontend registers a Stop hook (its finish gate). It acts only where a Taste build is armed');
const known = new Set([...STUDIO_SKILLS, WORKFLOW_SKILL, ...Object.values(PUBLIC_SKILLS).flat(), ...SWITCHED_OFF_SKILLS]);
const unknown = folders.filter((f) => !known.has(f));
if (unknown.length) warn(`skill folder(s) the studio does not expect: ${list(unknown)}`);
const clash = Object.values(PUBLIC_SKILLS).flat().filter((n) => STUDIO_SKILLS.includes(n) || n === WORKFLOW_SKILL);
if (clash.length) fail(`a public skill has the same name as a studio skill: ${list(clash)}`);
else pass('no public skill shares a name with a studio skill');

// A Taste build armed at the studio root or one or two folders below it would hold every session's stop.
const armed = [];
(function scan(dir, depth) {
  if (depth > 2) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || ['node_modules', '.git'].includes(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.name === '.taste-skill') { if (fs.existsSync(path.join(full, 'build.json'))) armed.push(path.relative(STUDIO_ROOT, full)); continue; }
    if (dir === abs('.claude')) continue;
    scan(full, depth + 1);
  }
}(STUDIO_ROOT, 0));
if (armed.length) fail(`a Taste Skill build is armed within reach of the studio root: ${list(armed)}. Close it with gate.mjs --done`);
else pass('no Taste Skill build is armed at the studio root or near it');
const rootDocs = ['PRODUCT.md', 'DESIGN.md'].filter((f) => exists(f));
if (rootDocs.length) fail(`${list(rootDocs)} exist(s) at the studio root. A public skill wrote there; those files belong inside a project`);
else pass('no PRODUCT.md or DESIGN.md at the studio root (Impeccable and learn-taste have not written there)');

// ---------- 7. Rules, documents, tools ----------
section('Rules, documents and tools');
const RULES = ['design-philosophy', 'quality-standards', 'references-and-originality', 'safety-and-approvals', 'skill-precedence', 'team-and-file-ownership', 'tech-stack'];
const noRule = RULES.filter((r) => !exists('.claude', 'rules', `${r}.md`));
if (noRule.length) fail(`rule file(s) missing: ${list(noRule)}`);
else pass(`all ${RULES.length} rule files are present`);
for (const [name, files] of Object.entries(EXPECTED_FILES)) {
  const absent = files.filter((f) => !exists(...f.split('/')));
  if (absent.length === 0) pass(`${name}: all ${files.length} present`);
  else todo(`${name}: ${files.length - absent.length} of ${files.length} present. Not written: ${list(absent)}`);
}
if (exists('tools', 'qa', 'node_modules', 'playwright')) pass('QA toolkit dependencies are installed in tools/qa (project level, nothing global)');
else warn('tools/qa/node_modules/playwright is missing: run npm install in tools/qa before a QA run');

// ---------- 8. Knowledge base and references ----------
section('Knowledge base and references');
const kb = fs.existsSync(abs('design-knowledge')) ? fs.readdirSync(abs('design-knowledge')).filter((f) => /^\d\d-.+\.md$/.test(f)) : [];
if (kb.length >= KNOWLEDGE_TOPICS.length) pass(`${kb.length} design knowledge documents are present`);
else todo(`${kb.length} of ${KNOWLEDGE_TOPICS.length} design knowledge documents are written`);
const noCat = REFERENCE_CATEGORIES.filter((c) => !exists('references', c));
if (noCat.length) fail(`reference category folder(s) missing: ${list(noCat)}`);
else pass(`all ${REFERENCE_CATEGORIES.length} reference category folders exist`);
const entries = walk(abs('references')).filter((f) => path.basename(f) === 'reference.md' && !f.includes(`${path.sep}_template${path.sep}`));
info(`${entries.length} reference entr${entries.length === 1 ? 'y' : 'ies'} in the library`);

// ---------- 9. Git and secrets hygiene ----------
section('Git and secrets hygiene');
if (!git('rev-parse', '--is-inside-work-tree').ok) fail('the studio is not a git repository, so there are no checkpoints');
else {
  const head = git('log', '-1', '--format=%h %s').out;
  pass(`git repository on branch ${git('branch', '--show-current').out}, last commit: ${head || 'none'}`);
  const dirty = git('status', '--porcelain').out.split('\n').filter(Boolean);
  if (dirty.length) warn(`${dirty.length} path(s) changed since the last commit. Commit a checkpoint`);
  else pass('the working tree is clean: everything is committed');
  const remotes = git('remote').out.split('\n').filter(Boolean);
  if (remotes.length) info(`git remote(s): ${list(remotes)}. Pushing is on the ask list`);
  else info('no git remote is configured, so nothing can be pushed anywhere');
  const tracked = git('ls-files').out.split('\n');
  const secretFiles = tracked.filter((f) => /(^|\/)(\.env(\.(?!example$)[^/]+)?|id_rsa[^/]*|id_ed25519[^/]*|[^/]+\.pem|[^/]+\.key|\.npmrc|\.git-credentials)$/.test(f));
  if (secretFiles.length) fail(`file(s) that look like secrets are tracked by git: ${list(secretFiles)}`);
  else pass(`none of the ${tracked.length} tracked files is a secret file (.env, key, certificate, credential)`);
}
const ignore = exists('.gitignore') ? read('.gitignore').split(/\r?\n/).map((l) => l.trim()) : [];
const needIgnore = ['.env', '.env.*', 'node_modules/', '.claude/settings.local.json', '**/.taste-skill/'].filter((p) => !ignore.includes(p));
if (needIgnore.length) fail(`.gitignore does not cover: ${list(needIgnore)}`);
else pass('.gitignore covers secret files, local settings, dependencies and Taste Skill build state');

// ---------- 10. Outside this script's sight ----------
section('Not checkable from here');
info('Folder trust: Claude Code ignores this file\'s allow rules until the owner accepts the trust dialog for this folder. To check, open a terminal here and run "claude": no trust question means the folder is trusted. Deny and ask rules, the env block and skills apply either way');
info('Bloks: agent approval modes, the room and which agents exist are set in Bloks, not in these files');
info('The owner\'s Claude account also syncs an older Impeccable (anthropic-skills:impeccable). Only the owner can remove it, in the claude.ai skills settings');

// ---------- report ----------
const count = (level) => findings.filter((f) => f.level === level).length;
const summary = { pass: count('pass'), fail: count('fail'), todo: count('todo'), warn: count('warn'), info: count('info') };
const now = new Date();
const pad = (n) => String(n).padStart(2, '0');
const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
const LABEL = { pass: 'PASS', fail: 'FAIL', todo: 'TODO', warn: 'WARN', info: 'INFO' };
const groups = [...new Set(findings.map((f) => f.group))];
const summaryLine = `${summary.pass} pass, ${summary.fail} fail, ${summary.todo} to do, ${summary.warn} warning${summary.warn === 1 ? '' : 's'}`;

function asText() {
  const lines = [`Website Design Studio: configuration check, ${stamp}`, `Root: ${STUDIO_ROOT}`, ''];
  for (const g of groups) {
    lines.push(g);
    for (const f of findings.filter((x) => x.group === g)) lines.push(`  ${LABEL[f.level]}  ${f.text}`);
    lines.push('');
  }
  lines.push(`Summary: ${summaryLine}.`);
  return lines.join('\n');
}
function asMarkdown() {
  const lines = [`# Studio configuration check, ${stamp}`, '', `Root: \`${STUDIO_ROOT}\``, '', `Command: \`node tools/studio/validate-studio.mjs --write\``, '', `**Summary: ${summaryLine}.**`, ''];
  lines.push('PASS means checked and right. FAIL means configured wrongly. TODO means mission work that is not built yet. WARN needs a look. INFO is a fact worth knowing.', '');
  for (const g of groups) {
    lines.push(`## ${g}`, '', '| Result | Check |', '| :- | :- |');
    for (const f of findings.filter((x) => x.group === g)) lines.push(`| ${LABEL[f.level]} | ${f.text.replace(/\|/g, '\\|')} |`);
    lines.push('');
  }
  return lines.join('\n');
}

if (opt('--write')) {
  const runId = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
  const dir = abs('reports', 'studio', runId);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'state.md'), `${asMarkdown()}\n`);
  fs.writeFileSync(path.join(dir, 'state.json'), `${JSON.stringify({ generated: now.toISOString(), root: STUDIO_ROOT, summary, findings }, null, 2)}\n`);
  if (!opt('--json')) console.log(`Saved reports/studio/${runId}/state.md and state.json\n`);
}
if (opt('--json')) console.log(JSON.stringify({ generated: now.toISOString(), root: STUDIO_ROOT, summary, findings }, null, 2));
else console.log(asText());
process.exit(summary.fail || (opt('--strict') && summary.todo) ? 1 : 0);
