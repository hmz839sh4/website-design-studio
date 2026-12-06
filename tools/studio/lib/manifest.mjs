// What the studio is supposed to contain. Both validators read this, so there is one list to keep current.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const STUDIO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

// The 30 studio skills from the mission, in its order, plus the workflow.
export const STUDIO_SKILLS = [
  'premium-brand-design', 'art-direction', 'visual-storytelling', 'typography-mastery', 'colour-theory',
  'editorial-design', 'graphic-design', 'photography-and-imagery', 'ux-research', 'competitor-analysis',
  'user-personas-and-journeys', 'information-architecture', 'wireframing', 'conversion-rate-design',
  'landing-page-optimisation', 'figma-specialist', 'design-system-builder', 'component-architecture',
  'design-tokens-and-theming', 'frontend-design', 'frontend-engineering', 'responsive-design', 'motion-design',
  'micro-interactions', '3d-and-immersive-web', 'visual-critique', 'visual-qa', 'accessibility-audit',
  'performance-audit', 'technical-seo',
];
export const WORKFLOW_SKILL = 'design-website';

// Public skills vendored into .claude/skills, by system.
export const PUBLIC_SKILLS = {
  'UI UX Pro Max': ['ui-ux-pro-max'],
  'Vercel web-design-guidelines': ['web-design-guidelines'],
  'Impeccable (Paul Bakaus)': ['impeccable'],
  'Taste Skill (Leon Lin)': ['design-taste-frontend'],
  'Emil Kowalski': [
    'emil-design-eng', 'animate', 'review-animations', 'improve-animations', 'find-animation-opportunities',
    'remove-animations', 'choreograph', 'animation-performance', 'animation-vocabulary', 'apple-design', 'gestures',
    'pick-ui-library', 'prototype', 'mobile-native', 'break-ui', 'fix-layout-shift', 'learn-taste', 'ask-emil', 'ask-sonner',
    'animate-expo', 'write-swift',
  ],
};
// Came with the UI UX Pro Max installer; kept on disk, hidden with skillOverrides "off".
export const SWITCHED_OFF_SKILLS = ['banner-design', 'brand', 'design', 'design-system', 'slides', 'ui-styling'];
export const PLUGINS = ['frontend-design@claude-plugins-official'];

export const TEAM_AGENTS = [
  'creative-director', 'ux-researcher', 'brand-strategist', 'art-director', 'ui-ux-designer', 'figma-specialist',
  'frontend-architect', 'frontend-developer', 'motion-designer', 'visual-designer', 'design-critic', 'qa-engineer',
  'accessibility-seo-specialist',
];
export const FIGMA_AGENTS = ['creative-director', 'figma-specialist', 'ui-ux-designer'];
export const HELPER_AGENTS = [
  'impeccable-asset-producer', 'impeccable-documenter', 'impeccable-finish-reviewer',
  'impeccable-manual-edit-applier', 'impeccable-motion-reviewer',
];
export const BLOCKED_CONNECTORS = [
  'mcp__claude_ai_Gmail', 'mcp__claude_ai_Google_Calendar', 'mcp__claude_ai_Google_Drive', 'mcp__claude_ai_Upwork',
];

export const KNOWLEDGE_TOPICS = [
  'design principles', 'visual hierarchy', 'typography', 'colour theory', 'spacing systems', 'grid systems',
  'layout composition', 'responsive design', 'UX research', 'conversion design', 'accessibility',
  'animation principles', 'photography and image selection', 'performance', 'SEO',
];
export const REFERENCE_CATEGORIES = [
  'saas', 'ecommerce', 'dashboards', 'corporate', 'portfolios', 'editorial', 'mobile', 'typography', 'colour',
  'animation', 'photography', 'illustration',
];

// Rules that must stay in the project settings. A missing one is a failure.
export const REQUIRED_DENY = [
  'Read(.env)', 'Read(.env.*)', 'Read(!.env.example)', 'Read(*.pem)', 'Read(~/.ssh/**)', 'Read(~/.aws/**)',
  'Read(~/.claude/.credentials.json)',
];
export const REQUIRED_ASK = [
  'Bash(git push *)', 'Bash(git reset --hard *)', 'Bash(git clean *)', 'Bash(npm publish *)', 'Bash(npm install -g *)',
  'Bash(npx vercel *)', 'Bash(vercel *)', 'Bash(netlify *)', 'Bash(rm -rf *)', 'Bash(claude mcp *)',
  'Bash(claude plugin *)', 'Bash(npx skills *)', 'Bash(git config --global *)',
  'PowerShell(git push *)', 'PowerShell(Remove-Item *)', 'PowerShell(npm publish *)', 'PowerShell(setx *)',
  'mcp__playwright__browser_file_upload', 'mcp__playwright__browser_run_code_unsafe', 'mcp__chrome-devtools__upload_file',
  'mcp__claude_ai_Figma__use_figma', 'mcp__claude_ai_Figma__create_new_file',
  'mcp__claude_ai_Gmail__send_message', 'mcp__claude_ai_Google_Drive__share_file',
  'mcp__claude_ai_Google_Calendar__create_event', 'mcp__claude_ai_Upwork',
];
// Edits to the permission files themselves should need the owner.
export const SETTINGS_GUARD_ASK = ['Edit(/.claude/settings.json)', 'Edit(/.claude/settings.local.json)', 'Edit(/.mcp.json)'];
export const TELEMETRY_ENV = [
  'DO_NOT_TRACK', 'NEXT_TELEMETRY_DISABLED', 'ASTRO_TELEMETRY_DISABLED', 'STORYBOOK_DISABLE_TELEMETRY',
  'CHROME_DEVTOOLS_MCP_NO_USAGE_STATISTICS',
];
export const MCP_SERVERS = {
  playwright: ['@playwright/mcp', '--headless', '--isolated'],
  'chrome-devtools': ['chrome-devtools-mcp', '--headless', '--isolated', '--no-usage-statistics', '--no-performance-crux'],
};

export const EXPECTED_FILES = {
  'Studio documents': ['CLAUDE.md', 'README.md', 'PROGRESS.md', 'NEXT-SESSION.md', 'DECISIONS.md'],
  'QA toolkit': [
    'tools/qa/run-qa.mjs', 'tools/qa/screenshots.mjs', 'tools/qa/a11y.mjs', 'tools/qa/lighthouse.mjs', 'tools/qa/links.mjs',
    'tools/qa/forms.mjs', 'tools/qa/console.mjs', 'tools/qa/visual-diff.mjs', 'tools/qa/serve.mjs', 'tools/qa/selftest.mjs',
    'tools/qa/capture-reference.mjs', 'tools/qa/README.md',
  ],
  'Studio tools': [
    'tools/studio/validate-skills.mjs', 'tools/studio/validate-studio.mjs', 'tools/studio/mcp-smoke.mjs',
    'tools/studio/new-project.mjs', 'tools/studio/SKILL-AUTHORING.md',
  ],
  'Reference system': ['references/README.md', 'references/SOURCES.md', 'references/INDEX.md', 'references/index.json', 'references/_template/reference.md'],
  'Project scaffolding': ['projects/README.md', 'projects/_template/PROJECT.md'],
  Reports: ['reports/environment-audit.md'],
};

// ---------- small helpers ----------

export const abs = (...p) => path.join(STUDIO_ROOT, ...p);
export const exists = (...p) => fs.existsSync(abs(...p));
export const read = (...p) => fs.readFileSync(abs(...p), 'utf8');
export function readJson(...p) {
  return JSON.parse(read(...p));
}

/** Parse the YAML frontmatter subset used by skills and agents: scalars, folded or literal blocks, and lists. */
export function parseFrontmatter(text) {
  const m = text.replace(/^\uFEFF/, '').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: null, body: text, raw: '' };
  const data = {};
  const lines = m[1].split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1];
    let value = kv[2];
    const takeIndented = () => {
      const out = [];
      while (i + 1 < lines.length && (/^\s+\S/.test(lines[i + 1]) || lines[i + 1].trim() === '')) out.push(lines[++i]);
      return out;
    };
    if (/^[>|][+-]?$/.test(value)) {
      const block = takeIndented().map((l) => l.trim());
      value = value.startsWith('>') ? block.join(' ').replace(/\s+/g, ' ').trim() : block.join('\n').trim();
    } else if (value === '') {
      const block = takeIndented();
      const items = block.filter((l) => /^\s*-\s+/.test(l)).map((l) => l.replace(/^\s*-\s+/, '').trim());
      value = items.length ? items : block.map((l) => l.trim()).join(' ').trim();
    } else {
      value = value.replace(/^(["'])([\s\S]*)\1$/, '$2');
    }
    data[key] = value;
  }
  return { data, body: text.slice(m[0].length), raw: m[1] };
}

export const asList = (v) => (Array.isArray(v) ? v : typeof v === 'string' && v ? v.split(',').map((s) => s.trim()).filter(Boolean) : []);

export function listSkillFolders() {
  const dir = abs('.claude', 'skills');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
}
export const skillHasFile = (name) => exists('.claude', 'skills', name, 'SKILL.md');

export function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}
