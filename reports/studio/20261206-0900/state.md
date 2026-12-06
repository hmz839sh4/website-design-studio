# Studio configuration check, 2026-12-06 09:00

Root: `C:\Users\user\Website_Design_Studio`

Command: `node tools/studio/validate-studio.mjs --write`

**Summary: 41 pass, 1 fail, 11 to do, 1 warning.**

PASS means checked and right. FAIL means configured wrongly. TODO means mission work that is not built yet. WARN needs a look. INFO is a fact worth knowing.

## Permissions and approvals

| Result | Check |
| :- | :- |
| PASS | .claude/settings.json is valid JSON: 76 allow, 131 ask, 13 deny rules |
| PASS | all 7 required deny rules for secret files are present |
| PASS | all 26 required ask rules are present (push, publish, deploy, delete, global installs, uploads, Figma writes, mail, sharing) |
| PASS | edits to .claude/settings.json, settings.local.json and .mcp.json need the owner (ask rules present) |
| PASS | no rule appears twice or in two lists |
| PASS | no allow rule pre-approves a whole shell, all edits, a mail or drive connector, or a publishing command |
| PASS | only read-only Figma tools are pre-approved |
| PASS | no default-mode override: sessions start in Manual and ask for anything not pre-approved |
| PASS | no hooks are registered in the project settings (the Impeccable design hook is not installed) |
| TODO | allow rule(s) name a script that is not written yet: tools/qa/capture-reference.mjs, tools/studio/new-project.mjs |
| PASS | no local settings file overrides the project settings |

## Telemetry switches

| Result | Check |
| :- | :- |
| PASS | all 5 telemetry switches are set: DO_NOT_TRACK, NEXT_TELEMETRY_DISABLED, ASTRO_TELEMETRY_DISABLED, STORYBOOK_DISABLE_TELEMETRY, CHROME_DEVTOOLS_MCP_NO_USAGE_STATISTICS |
| PASS | Impeccable telemetry is off (.impeccable/config.json) |
| INFO | Claude Code's own telemetry is the owner's setting and is not changed by the studio |

## MCP servers

| Result | Check |
| :- | :- |
| PASS | playwright: cmd /c npx -y @playwright/mcp@latest --headless --isolated |
| PASS | chrome-devtools: cmd /c npx -y chrome-devtools-mcp@latest --headless --isolated --no-usage-statistics --no-performance-crux |
| PASS | enabledMcpjsonServers matches .mcp.json: playwright, chrome-devtools |
| PASS | Gmail, Calendar, Drive and Upwork each have ask rules, and every team agent blocks them (see Agents) |
| INFO | Figma, Gmail, Calendar, Drive and Upwork are connectors on the owner's Claude account, not project servers: they cannot be removed from here, only gated |

## Skill listing

| Result | Check |
| :- | :- |
| PASS | the 6 skills bundled with UI UX Pro Max are switched off |
| PASS | no studio skill is hidden or shortened |
| INFO | 19 public skills are listed by name only; impeccable, emil-design-eng, ask-emil and web-design-guidelines keep their descriptions |
| PASS | plugin enabled: frontend-design@claude-plugins-official |

## Agents

| Result | Check |
| :- | :- |
| PASS | all 13 team agents are defined, named correctly, block Gmail, Calendar, Drive and Upwork, and only creative-director, figma-specialist, ui-ux-designer can reach Figma |
| TODO | 14 agent preload(s) point at a studio skill that is not written yet (creative-director: design-website, ui-ux-designer: information-architecture, ui-ux-designer: design-system-builder, figma-specialist: figma-specialist, frontend-architect: component-architecture, frontend-developer: responsive-design, motion-designer: micro-interactions, visual-designer: typography-mastery, visual-designer: colour-theory, visual-designer: graphic-design, design-critic: visual-critique, qa-engineer: visual-qa, accessibility-seo-specialist: technical-seo, accessibility-seo-specialist: performance-audit). Those agents start without that skill until it exists |
| INFO | 5 of 5 Impeccable helper agents are present (internals of that skill, not team members) |
| PASS | UI UX Pro Max: assigned to 1 role(s): visual-designer |
| PASS | Vercel web-design-guidelines: assigned to 3 role(s): frontend-developer, design-critic, accessibility-seo-specialist |
| PASS | Impeccable (Paul Bakaus): assigned to 7 role(s): creative-director, art-director, ui-ux-designer, frontend-developer, motion-designer, design-critic, accessibility-seo-specialist |
| PASS | Taste Skill (Leon Lin): assigned to 5 role(s): creative-director, art-director, ui-ux-designer, visual-designer, design-critic |
| PASS | Emil Kowalski: assigned to 8 role(s): creative-director, ui-ux-designer, frontend-architect, frontend-developer, motion-designer, design-critic, qa-engineer, accessibility-seo-specialist |

## Skills

| Result | Check |
| :- | :- |
| PASS | 11 of 30 studio skills are written and pass the authoring standard |
| FAIL | studio skill "accessibility-audit" fails the authoring standard: SKILL.md is 15392 characters (limit 15000); no reference file in references/; references/report-template.md is named in SKILL.md but does not exist; references/manual-protocol.md is named in SKILL.md but does not exist; references/remediation-patterns.md is named in SKILL.md but does not exist |
| TODO | 18 studio skills are not written: typography-mastery, colour-theory, editorial-design, graphic-design, photography-and-imagery, information-architecture, conversion-rate-design, landing-page-optimisation, figma-specialist, design-system-builder, component-architecture, responsive-design, micro-interactions, 3d-and-immersive-web, visual-critique, visual-qa, performance-audit, technical-seo |
| TODO | the design-website workflow skill is not written |
| PASS | UI UX Pro Max: 1 skill installed |
| PASS | Vercel web-design-guidelines: 1 skill installed |
| PASS | Impeccable (Paul Bakaus): 1 skill installed |
| PASS | Taste Skill (Leon Lin): 1 skill installed |
| PASS | Emil Kowalski: 19 skills installed |
| PASS | skills-lock.json records 21 skills with their source commit, and all are on disk |
| INFO | design-taste-frontend registers a Stop hook (its finish gate). It acts only where a Taste build is armed |
| PASS | no public skill shares a name with a studio skill |
| PASS | no Taste Skill build is armed at the studio root or near it |
| PASS | no PRODUCT.md or DESIGN.md at the studio root (Impeccable and learn-taste have not written there) |

## Rules, documents and tools

| Result | Check |
| :- | :- |
| PASS | all 7 rule files are present |
| TODO | Studio documents: 4 of 5 present. Not written: README.md |
| TODO | QA toolkit: 10 of 12 present. Not written: tools/qa/capture-reference.mjs, tools/qa/README.md |
| TODO | Studio tools: 4 of 5 present. Not written: tools/studio/new-project.mjs |
| TODO | Reference system: 0 of 5 present. Not written: references/README.md, references/SOURCES.md, references/INDEX.md, references/index.json, references/_template/reference.md |
| TODO | Project scaffolding: 1 of 2 present. Not written: projects/_template/PROJECT.md |
| TODO | Reports: 0 of 1 present. Not written: reports/environment-audit.md |
| PASS | QA toolkit dependencies are installed in tools/qa (project level, nothing global) |

## Knowledge base and references

| Result | Check |
| :- | :- |
| TODO | 0 of 15 design knowledge documents are written |
| PASS | all 12 reference category folders exist |
| INFO | 0 reference entries in the library |

## Git and secrets hygiene

| Result | Check |
| :- | :- |
| PASS | git repository on branch main, last commit: 6765d96 checkpoint: studio state before the 6 December configuration and skill additions |
| WARN | 47 path(s) changed since the last commit. Commit a checkpoint |
| INFO | no git remote is configured, so nothing can be pushed anywhere |
| PASS | none of the 352 tracked files is a secret file (.env, key, certificate, credential) |
| PASS | .gitignore covers secret files, local settings, dependencies and Taste Skill build state |

## Not checkable from here

| Result | Check |
| :- | :- |
| INFO | Folder trust: Claude Code ignores this file's allow rules until the owner accepts the trust dialog for this folder. To check, open a terminal here and run "claude": no trust question means the folder is trusted. Deny and ask rules, the env block and skills apply either way |
| INFO | Bloks: agent approval modes, the room and which agents exist are set in Bloks, not in these files |
| INFO | The owner's Claude account also syncs an older Impeccable (anthropic-skills:impeccable). Only the owner can remove it, in the claude.ai skills settings |

