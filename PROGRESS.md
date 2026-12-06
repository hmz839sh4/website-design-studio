# Progress

The record of what is done, partial and pending in the studio build. Updated at the end of every work unit. Nothing here is a claim without a check: each "done" names the evidence.

Last updated: 2026-12-06 (Pakistan time), session 5.

Check the live state at any time (reads files, changes nothing):

```
node tools/studio/validate-studio.mjs        configuration and inventory
node tools/studio/validate-skills.mjs        the 30 studio skills against the authoring standard
```

Latest saved run: `reports/studio/` (newest folder).

## Where things stand

| Area | State | Count |
| :- | :- | :- |
| Permissions, approvals, MCP, telemetry | done, one step waits on the owner (folder trust) | |
| Public skill systems | done | 6 of 6 |
| Agent definitions | done | 13 of 13 |
| Studio skills | done | 30 pass, 0 fail |
| Design knowledge base | done | 15 of 15 |
| Reference system | partial | folders only |
| Project scaffolding and workflow skill | done | scaffold script and template tested |
| Bloks team and room | done (session 7): 12 roles hired, two rooms open and briefed | rooms hold 8 max, so the team split |
| Figma | partial | connector signed in, file read not tested |
| Reports | environment audit and final report done | final report updated in session 6 |

## The original mission, section by section

### 1. Environment audit: done

- Done: the audit itself (session 1). Windows 11 Pro, Node 24.11.0, npm 11.6.1, git 2.54.0, Python 3.12.7, Claude Code 2.1.337, Chrome and Edge installed. ffmpeg is not installed.
- Done: `reports/environment-audit.md` (session 5), versions re-checked at writing time.

### 2. Studio structure: partial

- Done: `projects/` (with `README.md`), `references/` (12 category folders and `_template/`), `design-knowledge/`, `assets/` (brand, fonts, icons, illustrations, images, motion), `reports/`, `tools/qa/`, `tools/studio/`, `.claude/skills/`, `.claude/agents/`, `.claude/rules/`, `.claude/settings.json`, `.mcp.json`, `.gitignore`, `.gitattributes`.
- Done in session 2: `CLAUDE.md`, `PROGRESS.md`, `NEXT-SESSION.md`, `DECISIONS.md`.
- Done in session 5: `README.md`, `design-knowledge/README.md`, `reports/environment-audit.md`.
- Note: the studio is at `C:\Users\user\Website_Design_Studio`. The path `C:\Website-Design-Studio` does not exist (decision 1).

### 3. The 30 studio skills: done (30 pass, 0 fail)

Standard: `tools/studio/SKILL-AUTHORING.md`. Checked by `node tools/studio/validate-skills.mjs`: 30 of 30 pass, 0 fail.

- Pass (30): premium-brand-design, art-direction, visual-storytelling, ux-research, competitor-analysis, user-personas-and-journeys, wireframing, design-tokens-and-theming, frontend-design, frontend-engineering, motion-design, accessibility-audit, typography-mastery, colour-theory, editorial-design, graphic-design, photography-and-imagery, information-architecture, conversion-rate-design, landing-page-optimisation, figma-specialist, design-system-builder, component-architecture, responsive-design, micro-interactions, 3d-and-immersive-web, visual-critique, visual-qa, performance-audit, technical-seo.
- The last 18 were written in session 4, one unit at a time, each validated and committed: typography-mastery, colour-theory, editorial-design, graphic-design, photography-and-imagery, information-architecture, conversion-rate-design, landing-page-optimisation, figma-specialist, design-system-builder, component-architecture, responsive-design, micro-interactions, 3d-and-immersive-web, visual-critique, visual-qa, performance-audit, technical-seo. Skills with measurable output used real script runs for their worked examples: typography-mastery's clamps are the output of `fluid-scale.mjs --base 17,19 --ratio 1.2,1.25 --steps -1,5`; colour-theory's Saltmarsh matrix and Tallyboard dark pairs (14.27, 7.43; 14.72, 8.61, 6.36) are `contrast.mjs` runs. conversion-rate-design was written around its two pre-existing references with step numbering matching what they cite. visual-critique, visual-qa, performance-audit and technical-seo match the design-critic, qa-engineer and accessibility-seo-specialist agent methods exactly.
- accessibility-audit finished in session 3: `SKILL.md` trimmed from 15,392 to 14,973 characters, and the three missing reference files written (`report-template.md` with a filled Saltmarsh House audit, `manual-protocol.md` with the per-check procedure and the Narrator, NVDA and Playwright MCP scripts, `remediation-patterns.md` with twelve native-first fix patterns). `validate-skills.mjs accessibility-audit` prints PASS.
- The workflow skill was written in session 4 (commit `0066214` plus the path fix that follows it): `.claude/skills/design-website/SKILL.md` with `references/phase-map.md` (all thirteen phases with inputs, owners, skills, parallelisation and gate evidence) and `references/gate-forms.md` (the `PROJECT.md` entry forms and the resume protocol). `validate-skills.mjs` prints 31 of 31 pass, and all 14 agent preloads now resolve.

### 4. Public skill systems: done (6 of 6)

The four in the original mission plus Taste Skill and Emil Kowalski's skills from the continuation request (Impeccable is in both lists).

| System | Version | Installed as | Checked by |
| :- | :- | :- | :- |
| Anthropic frontend-design | plugin 1.1.1 | `frontend-design:frontend-design` | listed in a fresh session, 2026-12-06 |
| UI UX Pro Max | 2.15.0 | `ui-ux-pro-max` (its six bundled siblings are switched off) | listed; search script run in session 1 |
| Vercel web-design-guidelines | 1.1.0 | `web-design-guidelines` | listed |
| Impeccable, Paul Bakaus | 4.13.2, engine 0.1.36 | `impeccable` plus five helper agents | `engine-probe` printed "impeccable-engine 0.1.36"; `context` ran |
| Taste Skill, Leon Lin | 2.5.1 | `design-taste-frontend` | gate, copy linter and real-browser checker run on the QA fixture |
| Emil Kowalski | all 21, commit f2a50de | 21 skills by name | `fix-layout-shift` script run: "0 shifts, CLS 0"; `animate-expo` and `write-swift` added session 6, CLI audits Safe |
| Six bundled with UI UX Pro Max | | switched off with `skillOverrides` | absent from the fresh-session listing |

- A fresh Claude Code session (2026-12-06) listed 68 skills, with none of the expected ones missing and none of the switched-off ones present.
- Sources and commits: `skills-lock.json` (23 skills). Policy for each system: `.claude/rules/skill-precedence.md`. Assignments: the "Public skills you can call" section in each agent file, summarised in `DECISIONS.md`, decisions 8 to 10 and 24.
- Not installed on purpose: Taste Skill's older style skills, which moved to other repositories; the Impeccable design hook (decision 10). Emil Kowalski's `animate-expo` and `write-swift` are installed since session 6 (decision 24): they run only on native companion surfaces.
- Through Bloks: agents on the Claude Code engine that work in the studio folder get every project skill. Verified in this Bloks session. The Bloks skill library was not used (decision 21).

### 5. The 13 agents: done

- All 13 definitions are in `.claude/agents/`. Session 2 wrote design-critic, qa-engineer and accessibility-seo-specialist, and added public skill assignments to seven others.
- Checked by `validate-studio.mjs`: names match files, every agent blocks Gmail, Calendar, Drive and Upwork, and only creative-director, figma-specialist and ui-ux-designer can reach Figma.
- The five `impeccable-*` files in the same folder are internals of that skill, not team members.

### 6. Bloks team and room: not started

- Bloks has two agents today: the Creative Director ("the boss director") and Nova (Generalist). No rooms.
- To do: hire the other 12 roles and open the room "Website Design Team". Do this after the studio skills exist, so the hires start with their skills.
- New agents start in "Ask first", which is the reason the folder-trust step matters.

### 7. Figma: partial

- Done: the Figma connector is signed in (`whoami` answered on 2026-12-06: one team on the Student plan with a Full seat, one Starter team with a View seat). Read-only Figma tools are pre-approved; tools that write are on the ask list; only three roles can reach Figma.
- Pending: the file-context test (`get_design_context` on a real file). It needs a Figma file link from the owner, or the owner's approval to create a scratch file. Until then the studio does not claim that reading a design file works.

### 8. Playwright and Chrome DevTools MCP: done

- `.mcp.json` registers both at project level, headless and isolated, with Chrome DevTools usage statistics and CrUX lookups off.
- Evidence: `reports/mcp/20261205-174958/smoke.md` (both servers passed), `reports/mcp/claude-code-e2e-20261205.md`, and live use in a Bloks session on 2026-12-06 (Playwright opened the fixture home page, Chrome DevTools opened its contact page, no prompt).

### 9. Design knowledge base: done (15 of 15)

Sessions 3 to 5. Done: all fifteen documents, `01` to `15`, plus `design-knowledge/README.md` indexing them. Session 5 wrote 06 grid systems, 07 layout composition, 08 responsive design, 09 UX research, 10 conversion design, 13 photography and image selection, 15 SEO (commits `3423fc7` through `87e8ef5`), each labelled `[established]`/`[convention]`/`[studio opinion]`, checked against documents 01 to 05. `validate-studio.mjs` prints "15 design knowledge documents are present".

### 10. Reference system: partial

- Done: the rule (`.claude/rules/references-and-originality.md`) and the 12 category folders.
- Pending: `tools/qa/capture-reference.mjs` (contract: `--url <url> --category <category> [--slug <slug>] [--title "<title>"]`), `references/README.md`, `SOURCES.md` (the eight gallery sites and what each is good for), `INDEX.md`, `index.json`, `_template/reference.md`. Zero entries captured.

### 11. Technical stack: done as a rule

- `.claude/rules/tech-stack.md`. Nothing is installed globally. The QA toolkit's dependencies are in `tools/qa/node_modules`. Each project installs its own stack in `projects/<slug>/site/`.

### 12. Quality standards and QA tooling: done, one document pending

- `.claude/rules/quality-standards.md` and the toolkit in `tools/qa/` (run-qa, screenshots, a11y, lighthouse, links, forms, console, visual-diff, serve, selftest).
- Evidence: `reports/qa/selftest/20261205-1743/selftest.md` (35 of 35 checks: the good fixture passes, the bad fixture is caught).
- Done: `tools/qa/README.md` (session 3).

### 13. The design-website workflow: partial

- Done, session 4: the 13-phase skill `.claude/skills/design-website/` (SKILL.md, 12,365 characters, plus `references/phase-map.md` and `references/gate-forms.md`). `validate-skills.mjs design-website` prints PASS; the creative-director preload resolves.
- Done, session 5: `tools/studio/new-project.mjs` and `projects/_template/PROJECT.md` plus the numbered folder skeleton (commit `105967e`). Tested with a throwaway slug: folders created, the board filled with the name and date, a second run refused to overwrite, an invalid slug rejected; the throwaway was deleted.

### 14. Design philosophy: done

- `.claude/rules/design-philosophy.md`.

### 15. Safety rules: done and verified

- `.claude/rules/safety-and-approvals.md` plus the permission lists in `.claude/settings.json` (76 allow, 131 ask, 13 deny).
- Verified in session 2: reading `.env.local` and `.env.staging` in a nested project folder was refused, `.env.example` was not, a path under `~/.ssh/` was refused, and `cat` of a nested `.env.local` was refused. In a fresh `claude -p` session `git status` ran and `git push --dry-run` was denied.
- Edits to `.claude/settings.json`, `.claude/settings.local.json` and `.mcp.json` need the owner (decision 11). Verified: a fresh session started with permission checks bypassed wrote a normal file ("WRITTEN") but was refused on `.claude/settings.local.json` ("Claude requested permissions to write to ... but you haven't granted it yet"), and the file was not created.
- Whole-configuration check: `reports/studio/20261206-0900/state.md` (41 pass, 1 fail, 11 to do; the one fail is the unfinished accessibility-audit skill).

### 16. Final report: done

- `reports/final-report.html` (session 5): the 15 items with evidence, the failed-installation table, the owner's remaining steps and the Saltmarsh House demonstration task. 51 pass, 0 fail, 0 to do at writing time.

## The continuation request of 2026-12-06

| Asked | State |
| :- | :- |
| Finish the interrupted permissions, MCP, approval-list and telemetry configuration | Done. One step waits on the owner: trusting the folder |
| Add Taste Skill | Done: installed, verified, assigned to Creative Director, Art Director, UI/UX Designer, Visual Designer (and the Design Critic for its checker) |
| Add Emil Kowalski's skills | Done: whole repository inspected, 19 of 21 installed, assigned to Motion Designer, Frontend Developer, UI/UX Designer, Design Critic (and Creative Director, Frontend Architect, QA Engineer, Accessibility and SEO Specialist where they fit) |
| Add Impeccable | Done: 4.13.2 installed and verified, assigned to Creative Director, UI/UX Designer, Frontend Developer, Design Critic (and Art Director, Motion Designer, Accessibility and SEO Specialist) |
| PROGRESS.md, NEXT-SESSION.md, DECISIONS.md | Done |

## Waiting on the owner

1. **Trust the folder** (one time, about a minute). Open a terminal in `C:\Users\user\Website_Design_Studio`, run `claude`, answer yes to "trust this folder", approve the two MCP servers, then exit. Until then Claude Code ignores the project's 76 allow rules, so agents in "Ask first" are asked about routine commands such as the QA scripts. Deny rules, ask rules, telemetry switches and skills already apply.
2. **Impeccable design hook**: off. Recommendation: leave it off (decision 10).
3. **Old Impeccable copy**: version 4.5.0 is synced from the owner's Claude account as `anthropic-skills:impeccable`. Only the owner can remove it, in the claude.ai skills settings.
4. **Figma test file**: a link to any Figma file, or approval to create a scratch one.
5. **Optional**: ffmpeg (Taste Skill video and WebP output, Emil Kowalski's before and after videos). Not needed for the studio to work.

## Session log

- **Session 1, 2026-12-05.** Environment audit, folder structure, rules, QA toolkit and its self-test, MCP servers and their tests, four public skill systems, ten agent definitions, 12 studio skills. Ended on the usage limit at about 18:00 with ten writer agents unfinished.
- **Session 2, 2026-12-06.** First git commit (`6765d96`). Configuration verified and tightened. Emil Kowalski's 19 skills, Taste Skill 2.5.1 and Impeccable 4.13.2 installed and verified. Three agent definitions written, seven updated. `skill-precedence.md` rewritten. Both validators written and run. Handover files and `CLAUDE.md` written.
- **Session 3, 2026-12-06 (OpenCode backup engine after a Claude usage limit).** Committed the reference system, environment audit, QA and assets READMEs and three corrections that session 2 had left uncommitted. Finished the `accessibility-audit` skill: trimmed `SKILL.md` under the limit and wrote its three reference files. `validate-studio.mjs` now 44 pass, 0 fail; `validate-skills.mjs` 12 of 30 pass.
- **Session 4, 2026-12-06 (OpenCode backup engine, GLM).** The remaining 18 studio skills, one validated commit each, with real script runs for the measurable worked examples. Knowledge docs 11, 12, 14 and the `design-website` workflow skill. `validate-skills.mjs` 31 of 31 pass.
- **Session 5, 2026-12-06 (same engine, continued).** Knowledge docs 06, 07, 08, 09, 10, 13, 15 (commits `3423fc7` to `87e8ef5`), `design-knowledge/README.md`, `new-project.mjs` with the tested template skeleton, the studio `README.md`, `reports/environment-audit.md`. `validate-studio.mjs`: 50 pass, 0 fail, 0 to do. The final report is the last mission unit.
- **Session 6, 2026-12-06 (Bloks boss director, GLM).** Final report written and committed (`ae04c0b`). Owner approved: the two native Emil skills (`animate-expo`, `write-swift`, decision 24, installed from the same commit with the `skills` CLI, lock now 23 skills), hiring the 12 Bloks roles, opening the room, and a scratch Figma file for the file-context test. The hires, the room and the Figma test are the remaining work.
