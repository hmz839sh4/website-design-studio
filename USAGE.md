# How to use this studio

A complete guide, from a fresh copy to a shipped website. You need Windows,
macOS or Linux, Node.js 20 or newer, git, and Claude Code installed and signed
in (`npm install -g @anthropic-ai/claude-code`, then `claude` once to sign in).

## 1. Get the studio and open it in Claude Code

```
git clone <this repository> Website-Design-Studio
cd Website-Design-Studio
claude
```

When Claude Code asks, accept **trust this folder** and approve the two MCP
servers it offers (Playwright and Chrome DevTools; both are configured in
`.mcp.json` for this project only). That one-time step switches on the
project's permission rules, the skills, the agents and the browser testing.

Nothing is installed globally. The QA toolkit's dependencies are project-level
(`tools/qa/node_modules`); the studio's own tools are plain Node scripts.

## 2. Check the copy (one minute)

```
node tools/studio/validate-studio.mjs
node tools/studio/validate-skills.mjs
```

The first checks permissions, MCP servers, telemetry switches, agents, skills
and expected files. The second checks the 30 studio skills against the
authoring standard. Both print a summary; a healthy copy ends with 0 fail.

## 3. Understand what loads automatically

Once the folder is trusted, every Claude Code session in it gets:

- `CLAUDE.md`, the studio's operating instructions, loaded every session.
- 60 skills in `.claude/skills/`: 30 studio skills, the `design-website`
  workflow, and the public systems (Emil Kowalski's set, Taste Skill,
  Impeccable, Vercel's guidelines, UI UX Pro Max). Ask for one by name, for
  example "use visual-critique on the hero".
- 13 agents in `.claude/agents/`, addressed as subagents. Say "have the
  QA engineer test this" or "ask the design critic to review the homepage"
  and Claude loads that role's full definition, skills and quality bar.
- Permission rules: sessions start in Manual mode; money, publishing,
  deleting, global installs and Figma writes always ask you first. Secret
  files (.env, keys, certificates) are denied outright.

## 4. Start a client project

```
node tools/studio/new-project.mjs <slug> --name "Client or project name"
```

Then in Claude:

> Run the design-website workflow for <name>.

The workflow is the `design-website` skill. It runs thirteen phases,
discovery to handoff, one gate at a time: research, brand platform, concept
territories (you pick one), the design system, wireframes at six widths,
high-fidelity design (Figma where signed in), the build, motion, visual
testing, critique, revision, the final audit and the handoff report. Every
phase writes its deliverable into `projects/<slug>/` and every gate writes
evidence you can open. `projects/<slug>/PROJECT.md` is the live status board.

To use only part of the pipeline, name the phases you want, for example
"wireframe and critique only, skip the build". To hand work to one role, say
"have the UI/UX designer do the wireframes".

## 5. Test what gets built

```
node tools/qa/serve.mjs projects/<slug>/site
node tools/qa/run-qa.mjs --url http://localhost:4173 --project <slug>
```

The QA run measures every page at 375, 390, 768, 1024, 1440 and 1920 pixels,
in three browser engines, with screenshots, console errors, broken links,
form checks, axe accessibility and Lighthouse. Results land in
`projects/<slug>/09-qa/<run-id>/`. The toolkit proves itself first:
`node tools/qa/selftest.mjs` runs it against a good fixture site and a
deliberately broken one.

## 6. Optional integrations

- **Figma.** Sign in to the Figma MCP server once (`claude mcp add figma`,
  or add the connector in the Claude app). Reading design context then works;
  every write asks you a permission card first, by design.
- **Native app surfaces.** If a brief includes a React Native, Expo or Swift
  surface, the Emil Kowalski skills `animate-expo` and `write-swift` cover
  it. They never change the web stack.

## 7. The studio's rules in one breath

Evidence, not claims: audits name their output path and numbers come from
runs. One unit at a time, each validated and committed. References are
studied and transformed, never copied. WCAG 2.2 AA on shipped work, tested,
not asserted. Generic AI aesthetics, arbitrary gradients and template layouts
are named defects. Purchases, publishing and deletions always ask the owner
first.

## 8. If something looks wrong

Run both validators (step 2). Read `PROGRESS.md` (what is done and pending)
and `DECISIONS.md` (why it is that way). Every claim in this repository names
a check: run it.
