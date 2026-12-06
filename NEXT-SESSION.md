# Next session: start here

Read this file first, then `PROGRESS.md` and `DECISIONS.md`. Do not restart the mission, repeat the environment audit, or regenerate files that exist. Resume from the first unfinished task below.

Last updated: 2026-12-06, session 5.

## How to resume, in order

1. Read `PROGRESS.md` (what is done, partial and pending) and `DECISIONS.md` (what was decided and why).
2. Check the real state on disk before trusting any note: `git status --short`, `git log --oneline -5`, `node tools/studio/validate-studio.mjs`, `node tools/studio/validate-skills.mjs`.
3. Start the first unfinished task below. One unit at a time. After each unit: save, validate, update `PROGRESS.md`, update this file, commit a git checkpoint.

## What is left

The mission's file work is finished: `validate-studio.mjs` prints 51 pass, 0 fail, 0 to do, and the final report is written (`reports/final-report.html`). What remains is fourfold:

1. **Bloks rooms: done.** Session 7 opened two rooms (a Bloks room holds at most 8 agents, so 13 people do not fit in one): "Website Design Team" (the boss director, Dana UI/UX, Faris Architect, Gia Developer, Hana Motion, Iris Visual, Jonas Critic, Kira QA) and "Studio Research and Standards" (the boss director, Alex Research, Bree Brand, Cai Art Director, Elio Figma, Liam Accessibility and SEO). Each room received its full standing brief, per role, with the studio conventions. Remaining from decision 23: confirm one hired agent can actually see the studio skills when it works in the studio folder (first real task will show it).
2. **The demonstration task**: Saltmarsh House, described in the final report. One focused session, the full pipeline on a fictional coastal hotel.
3. **Figma file-context test** (owner approved a scratch file, session 6). Runs in a Claude Code session as the figma-specialist: create a small scratch file with `create_new_file` (ask-gated, the owner approves the card), then read it back with `get_design_context`. Until then the studio does not claim that reading a design file works.
4. **GitHub publication (session 8, in progress).** Owner approved a public repo with full usage instructions. Done and committed: license (MIT for studio files), `LICENSES.md` attribution for every vendored skill (Emil MIT, Taste MIT, Impeccable Apache 2.0, UI UX Pro Max Apache 2.0, Vercel MIT), `USAGE.md` complete guide, secrets sweep clean. Remaining: GitHub access (owner's `gh auth login`, or a token through the secure field), then `gh repo create website-design-studio --public --source . --push`. `gh` 2.97.0 is installed, not signed in.
5. **ffmpeg PATH**: installed user-scope via winget (9.1-full, session 6); new shells see it, existing shells do not.

Session 6 hire ids: Alex 8f41fb98-da2c-4ad6-ab27-2f02a3f2a823 (UX Researcher), Bree 82aacc04-de33-4689-ba2e-eeef91b28958 (Brand Strategist), Cai b455d474-8557-46c6-a394-86cad6849f98 (Art Director), Dana 93c1962e-00cc-46cf-892a-b85a7343965c (UI/UX Designer), Elio aa5f7292-26f7-489d-9748-5e4bb0f9b849 (Figma Specialist), Faris 0816d50c-51e2-469f-a578-195b77333e03 (Frontend Architect), Gia 84a24825-1a88-4ef4-bf58-c60dea3939b4 (Frontend Developer), Hana 42e2bd98-1bf8-4d57-ab11-ee837b56f8ad (Motion Designer), Iris 35441c64-5818-469a-a402-d8cf5fb30fe8 (Visual Designer), Jonas 3807db75-0d3c-4cd6-ab8b-a6bc3d75b9d7 (Design Critic), Kira 00895892-bd11-4db5-8356-68d2a2471842 (QA Engineer), Liam 13a36aa1-bad8-41fb-a2f3-08c5c21e07ba (Accessibility and SEO Specialist). The boss director is 4768f4ac-78d5-492b-a677-7205d64a73b1.

## Waiting on the owner (none of these blocks the queue)

- Trust the folder once so the project allow rules take effect: open a terminal in `C:\Users\user\Website_Design_Studio`, run `claude`, accept "trust this folder", approve the two MCP servers, exit. Until then every `claude -p` run prints "Ignoring 76 permissions.allow entries".
- The Impeccable design hook: off, recommended to stay off (decision 10).
- Optional: remove the old Impeccable 4.5.0 upload in the claude.ai skills settings.
- A Figma file link for the file-context test.

## Things a new session should know

- Editing `.claude/settings.json` or `.mcp.json` raises an approval for the owner (decision 11). Plan settings changes so they are few.
- Third-party skill scripts are not pre-approved (decision 13).
- A local test server may be running on port 4173 from an earlier session (`node tools/qa/serve.mjs tools/qa/fixtures/good`). Reuse it or stop it; do not start a second one on the same port.
- Clones of the three skill repositories used for inspection are in the OS temp folder under `studio-inspect/`. They are scratch and can be deleted.
- Knowledge documents are not linted by `validate-skills.mjs`; their check is `node tools/studio/validate-studio.mjs` (the count) plus a human read against documents 01 to 05.
