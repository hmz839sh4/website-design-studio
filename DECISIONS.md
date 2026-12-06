# Decisions

Decisions already made for the studio, with the reason for each. Read before changing configuration, skills or agents. A decision stays in force until the owner changes it or a check shows it is wrong; a changed decision is edited here with the date, not silently replaced. Numbers are stable: other files cite them.

"Owner" is the person the studio belongs to. "CD" is the Creative Director agent. Source says who decided.

Last updated: 2026-12-06, session 2.

## Location and structure

**1. The studio lives at `C:\Users\user\Website_Design_Studio`.** Source: CD, session 1. The continuation request names `C:\Website-Design-Studio`, which does not exist on this machine. The existing folder is the real one and was not moved: moving it would break the git history, the Bloks working folder and every absolute path in reports. Reported to the owner.

**15. One writer per file.** Source: mission ("Do not let multiple agents edit the same files simultaneously without coordination"). The ownership table, locks and handoff format are in `.claude/rules/team-and-file-ownership.md`.

**17. Git: checkpoints on `main`, LF line endings.** Source: mission ("Use Git and create checkpoints before substantial changes") and CD. `.gitattributes` sets `* text=auto eol=lf` with CRLF kept for `.cmd`, `.bat` and `.ps1`, so shell launchers inside vendored skills keep working. No remote is configured; pushing anywhere is the owner's call and is on the ask list.

**20. Two role details.** Source: CD, session 1. The ui-ux-designer preloads `design-system-builder` and assembles `DESIGN.md`. The art-director owns `narrative.md`.

**22. One list of what the studio contains.** Source: CD, session 2. `tools/studio/lib/manifest.mjs` names every studio skill, public skill, agent, required permission rule and expected file. Both validators read it. When a skill or agent is added or removed, change the manifest in the same commit, then run `node tools/studio/validate-studio.mjs`.

## Permissions, approvals and telemetry

**11. The permission model.** Source: mission safety rules, tightened by CD in session 2.

- Deny (13 rules): secret files. `.env` and `.env.*` at any depth (with `.env.example` carved out), `*.pem`, `*.key`, SSH keys, `~/.ssh`, `~/.aws`, Claude credentials, `~/.claude.json`, `~/.npmrc`, `~/.git-credentials`. Deny rules hold in every mode, including Bloks "Full access".
- Ask (131 rules): anything consequential. Pushing, publishing, deploying, deleting, force operations, global installs, system settings, installing or updating skills and plugins, registering MCP servers, uploads from the browser tools, every Figma tool that writes, and every Gmail, Calendar, Drive and Upwork action that sends, shares, deletes or books. Ask rules are never auto-approved in any mode.
- Allow (76 rules): routine and reversible. The studio's own QA and validation scripts, read-only git plus add and commit, build, lint, type-check and test, the two browser MCP servers, and the read-only Figma tools (with `create_session`, the handshake Figma requires before any read).
- Edits to `.claude/settings.json`, `.claude/settings.local.json` and `.mcp.json` are on the ask list, so no agent changes the permission files without the owner seeing it.
- Folder trust: Claude Code applies the project's allow rules only after the owner accepts the trust dialog for this folder. Deny and ask rules, the env block and skills apply without it. Trust is the owner's step; the CD does not edit `~/.claude.json` to grant it.
- No `defaultMode` override, no `additionalDirectories`, no hooks in the project settings.

**12. Telemetry switches are set at project level.** Source: mission ("Prefer project-level configuration") and CD. `.claude/settings.json` sets `DO_NOT_TRACK`, `NEXT_TELEMETRY_DISABLED`, `ASTRO_TELEMETRY_DISABLED`, `STORYBOOK_DISABLE_TELEMETRY` and `CHROME_DEVTOOLS_MCP_NO_USAGE_STATISTICS` to "1". `.impeccable/config.json` sets `"telemetry": false`. The Chrome DevTools server also runs with `--no-usage-statistics --no-performance-crux`.

**19. Claude Code's own telemetry is left as the owner set it.** Source: CD. It is a user-level setting about the owner's account, and changing it is a global change the mission says to ask about.

**13. Third-party skill scripts are not pre-approved.** Source: CD, session 2. Scripts inside Taste Skill, Impeccable, Emil Kowalski's skills and UI UX Pro Max run only with a prompt (or under the session's own mode). They are code from outside; the allow list is for the studio's own tools. The owner can add specific ones later.

**14. Allow rules for scripts that are not written yet are kept.** Source: CD. `tools/qa/capture-reference.mjs` and `tools/studio/new-project.mjs` have allow rules already. They are harmless until the files exist, and the validator lists them as "to do" so they are not forgotten.

## MCP servers and Figma

**2. Browser MCP servers are registered at project level.** Source: mission and CD, session 1. `.mcp.json` starts both through `cmd /c npx -y` (needed on Windows), headless and isolated (a clean profile each run, no access to the owner's browser sessions).

**3. Both MCP packages stay on `@latest`.** Source: the owner's own install command used it. Versions verified in session 1: `@playwright/mcp` 0.0.86, `chrome-devtools-mcp` 1.15.0. If a new release breaks a test, pin the last version that passed and record it here.

**4. Figma is limited to three roles.** Source: CD, session 1. creative-director, figma-specialist and ui-ux-designer can reach the Figma connector; the other ten block it in `disallowedTools`. Every team agent blocks Gmail, Calendar, Drive and Upwork: no website task needs them, and they act outside the studio.

## Skills

**5. Precedence.** Source: mission ("Avoid duplicate skills and resolve conflicting instructions"). Studio rules, then the project's written decisions, then studio skills, then public skills. Public skills are advisory. Text: `.claude/rules/skill-precedence.md`.

**6. Broad public skills are listed by name only.** Source: CD, session 2. Nineteen public skills (`ui-ux-pro-max`, `design-taste-frontend` and seventeen of Emil Kowalski's) show their name without a description (`skillOverrides: "name-only"`). Four keep descriptions as entry points: `impeccable`, `emil-design-eng`, `ask-emil`, `web-design-guidelines`. Reason: several describe themselves as the thing to use for any page build or review, which pulls an agent away from the studio method. Agents call them on purpose, because their definition says when.

**7. The six skills that came bundled with UI UX Pro Max are switched off, not deleted.** Source: CD, session 2. `banner-design`, `brand`, `design`, `design-system`, `slides`, `ui-styling` duplicate studio skills or are not website work, and two want a paid image API. `skillOverrides: "off"` hides them without deleting files (the mission says to ask before deleting).

**8. Taste Skill (Leon Lin, 2.5.1) is a sandbox draft engine and an advisory checker.** Source: owner asked for it; policy by CD.

- What it is: one skill, `design-taste-frontend`. It deals a palette, a font pairing and a hero layout by kind of business, and enforces its own nine house rules with a finish gate that is also a Stop hook.
- Why it is fenced: dealing design from a library by business type is a template engine, which is what `design-philosophy.md` exists to prevent.
- Rule: a Taste build happens only in `projects/<slug>/06-design/taste-draft/`, as something to react to. Never deal in `site/` or at the studio root. Close the gate by hand: `node .claude/skills/design-taste-frontend/scripts/gate.mjs --done "<reason>"`. Its checker and copy linter may run on any local page; keep the findings that match the brief and say which were dropped.
- Assigned to: Creative Director (commissions a draft), Art Director (as the convention to depart from), UI/UX Designer (builds the draft, lints wireframe copy), Visual Designer (its palette, type and photo libraries as raw options), Design Critic (checker and linter, filtered).
- Not installed: the older Taste style skills, now in `Leonxlnx/taste-skill-classics` and `Leonxlnx/imagegen-skills`.

**9. Emil Kowalski's skills: all 21 installed.** Source: owner asked for the whole repository to be considered; selection by CD, completed by the owner's approval of 2026-12-06 (decision 24).

- Installed from commit `f2a50de` with `npx skills add emilkowalski/skills ... --copy`: emil-design-eng, animate, review-animations, improve-animations, find-animation-opportunities, remove-animations, choreograph, animation-performance, animation-vocabulary, apple-design, gestures, pick-ui-library, prototype, mobile-native, break-ui, fix-layout-shift, learn-taste, ask-emil, ask-sonner.
- Left out: none now. `animate-expo` and `write-swift` were initially left out (React Native and Swift); the owner put them in scope on 2026-12-06 and they are installed from the same commit (decision 24).
- Assigned to: Motion Designer (animate, choreograph, gestures, animation-performance, find-animation-opportunities, remove-animations, review-animations, animation-vocabulary, apple-design, emil-design-eng, ask-emil); Frontend Developer (emil-design-eng, mobile-native, break-ui, fix-layout-shift, pick-ui-library, ask-sonner, prototype); UI/UX Designer (prototype, break-ui, learn-taste, apple-design); Design Critic (review-animations, improve-animations, find-animation-opportunities, remove-animations as criteria, emil-design-eng); QA Engineer (break-ui, fix-layout-shift); Accessibility and SEO Specialist (fix-layout-shift, animation-performance); Frontend Architect (pick-ui-library); Creative Director (ask-emil, learn-taste by assignment).
- Fences: `learn-taste` writes into the project's `04-design-system/DESIGN.md` through its owner, never a root `DESIGN.md`. `prototype` builds in `05-wireframes/prototypes/`. `remove-animations` is run only by the holder of the lock. `pick-ui-library` gives the architect a shortlist, not an install.
- `fix-layout-shift` runs with `NODE_PATH=tools/qa/node_modules`. Its `compare` command needs ffmpeg, which is not installed.

**10. Impeccable (Paul Bakaus, 4.13.2): the project copy is the one to use, and its design hook stays off.** Source: owner asked for it; policy by CD. The hook is the owner's decision.

- Installed with its own installer into `.claude/skills/impeccable/`, with five helper agents in `.claude/agents/impeccable-*.md` and a checksum-verified engine binary (0.1.36) that the installer placed in `C:\Users\user\.impeccable\bin\`.
- The design hook is not installed. It would run on every UI edit by every agent, outside the model's own approval flow. Recommendation: keep it off and run the detector (`npx impeccable detect <url or folder>`) at two fixed points, the developer's self-check and the critic's gate. The owner can turn it on later.
- Never run `init` or `document` at the studio root: they write `PRODUCT.md` and `DESIGN.md` there. Impeccable reads those two files from the repository root, so a request must name the project's brief, brand platform and `04-design-system/DESIGN.md`.
- The helper agents are internals of the skill. They own no studio files and get no studio work.
- An older copy (4.5.0) is synced from the owner's Claude account as `anthropic-skills:impeccable`. Only the owner can remove it.
- Assigned to: Creative Director (critique at gates, bolder and quieter), UI/UX Designer (shape, onboard, clarify, layout), Frontend Developer (polish, harden, adapt, optimize, typeset, layout, the detector), Design Critic (critique, audit, the detector), Art Director (wording corrections), Motion Designer (`/impeccable animate`, overdrive), Accessibility and SEO Specialist (audit, harden).

**18. Public skills are vendored into the repository, not installed as plugins.** Source: CD, session 2. `npx skills add ... --copy` puts real files in `.claude/skills/` and records the source commit in `skills-lock.json`. Vendored skills load without folder trust, travel with the repository, can be read before use, and do not update themselves. The one plugin is Anthropic's `frontend-design`, which is only distributed that way.

**21. The Bloks skill library is not used for the studio's skills.** Source: CD, session 2. Bloks agents on the Claude Code engine that work in the studio folder already get every project skill (seen in a Bloks session on 2026-12-06). The Bloks library takes one card per skill for the owner to add, caps instructions at 16,000 characters (Taste Skill, emil-design-eng, apple-design and mobile-native are longer), and would create a second copy to keep in step. If a Bloks agent on another engine ever needs a skill, add that one skill then.

## How the work is run

**16. No swarm of writer agents.** Source: CD, after session 1 ended on the account's usage limit with ten parallel writers unfinished, and the owner's instruction of 2026-12-06 ("Do not start every remaining task simultaneously. Work in small, independently verifiable units"). Writers run one at a time. Each unit ends with: save, validate, update `PROGRESS.md` and `NEXT-SESSION.md`, commit.

**23. Hire the Bloks team after the studio skills exist.** Source: CD, session 2. Fourteen agent preloads point at skills that are not written yet. Hiring first would give the owner a team that starts without its method.

**24. The two native Emil Kowalski skills are in scope, as project-only additions.** Source: owner's approval, 2026-12-06 ("if for emilkwalski react native and swift are required make them inside scope"). `animate-expo` and `write-swift` are installed from the same commit `f2a50de` with the same CLI and lock entry. They run only when a project brief includes a React Native, Expo or iOS/Swift surface; they never change the web stack. The Motion Designer holds `animate-expo`, the Frontend Architect consults `write-swift`.
