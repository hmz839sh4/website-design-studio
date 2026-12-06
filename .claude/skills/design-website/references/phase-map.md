# Phase map

Read this before assigning any phase of the design-website workflow. One block per phase: the inputs that must exist, the owner role, the skill to assign, what may run in parallel, and the exact evidence the gate needs. Paths are under `projects/<slug>/`.

## Phase 1: Discovery

- Inputs: the owner. Nothing upstream.
- Owner: Creative Director (interviewing method is in their agent file; the brief form is in the agent file's deliverables table).
- Output: `01-discovery/brief.md`, one page.
- Parallel: nothing. Everything downstream reads this.
- Gate evidence: the brief on disk; the owner's approval recorded in `PROJECT.md` with the date; the core idea stated in one sentence. If the sentence cannot be written, the gate does not pass.

## Phase 2: Research

- Inputs: the approved brief.
- Owners and outputs:
  - ux-researcher: `02-research/research-plan.md`, then `research-findings.md` (ux-research), then `personas-and-journeys.md` (user-personas-and-journeys).
  - Also ux-researcher unless you assign otherwise: `competitor-analysis.md` (competitor-analysis, needs the browser MCP servers).
  - Reference gathering: any role with the capture tool, into `references/` and logged in `02-research/references.md`. Follow `.claude/rules/references-and-originality.md`.
- Parallel: all of the above run side by side; none depends on another.
- Gate evidence: every finding in `research-findings.md` carries a grade and a source; the teardowns name their sites and dates; `references.md` lists each reference with the principle taken from it.

## Phase 3: Creative direction

- Inputs: the approved brief, the graded findings.
- Owners and outputs: brand-strategist writes `03-creative-direction/brand-platform.md` (premium-brand-design); art-director writes `concepts.md` then `art-direction.md` for the chosen territory (art-direction) and `narrative.md` (visual-storytelling); Creative Director fuses them into `direction.md`.
- Parallel: the platform first; concepts, narrative and direction follow it. A Taste draft may be commissioned first as the conventional comp to beat (skill-precedence.md).
- Gate evidence: `direction.md` on disk, one page; the owner's approval recorded, with the losing territories shown and their reasons for losing.

## Phase 4: Design system

- Inputs: the approved direction.
- Owners and outputs, all in `04-design-system/`: typography-mastery (typography.md), colour-theory (colour.md), graphic-design (graphic-language.md), photography-and-imagery (imagery.md), motion-design (motion.md), component-architecture (components.md), design-tokens-and-theming (tokens.json); design-system-builder fuses them into `DESIGN.md`.
- Parallel: the specs run beside each other after the direction is approved; `DESIGN.md` waits for all of them. components.md depends on the wireframes' inventory in practice, so a first pass is written here and revised in phase 5 (record the revision in `PROJECT.md`).
- Gate evidence: every spec file links from `DESIGN.md`; the colour matrix passes at both modes; tokens.json is valid DTCG; the type scale's clamps are real (run the typography scripts).

## Phase 5: Wireframing

- Inputs: the direction, the personas and journeys, `DESIGN.md`.
- Owners and outputs: information-architecture (sitemap.md, content-model.md), wireframing (wireframes.md, all six widths), conversion-rate-design (conversion-plan.md), landing-page-optimisation (landing-page-audit.md, when the project has one).
- Parallel: sitemap and content model first; wireframes and conversion plan after them, together.
- Gate evidence: every page type has a wireframe at 375, 390, 768, 1024, 1440 and 1920 with a stated composition; the conversion plan's CTA hierarchy matches `narrative.md`; the URL plan resolves (no page without a route, no route without a page).

## Phase 6: High-fidelity design

- Inputs: the wireframes, the design system, the imagery.
- Owner: figma-specialist (figma-specialist), writing `06-design/figma.md`; editorial-design writes `06-design/editorial-layouts.md` when the project has long-form templates.
- Parallel: editorial layouts beside the Figma build.
- Gate evidence: `figma.md` records the file key, the page map and the variable sync log, and the file's structure matches the sitemap; or the recorded decision that this project builds from the design system without Figma, with its reason.
- Owner approval required before any file is created or written in the owner's Figma account (ask rule).

## Phase 7: Implementation

- Inputs: the design system, the wireframes, `figma.md` when it exists.
- Owners and outputs: frontend-architect writes `site/ARCHITECTURE.md` (frontend-engineering); frontend-developer builds (frontend-design, responsive-design). The stack decision follows `.claude/rules/tech-stack.md`.
- Parallel: nothing touches `site/` before `ARCHITECTURE.md` is written; then components may build beside pages.
- Gate evidence: the site builds and serves (`node tools/qa/serve.mjs projects/<slug>/site` or the framework's own dev server); every route opens; `node tools/qa/console.mjs` clean.

## Phase 8: Interaction

- Inputs: the build, `04-design-system/motion.md`.
- Owners: motion-designer specifies (motion-design); frontend-developer implements; micro-interactions covers state feedback.
- Parallel: specification and implementation trade the lock on `site/`.
- Gate evidence: every animation states its purpose and passes the purpose test; the reduced-motion pass holds (each animation watched in both settings); every interactive element has visible focus, hover, press and disabled treatment.

## Phase 9: Visual testing

- Inputs: the built site.
- Owner: qa-engineer (visual-qa).
- Command: `node tools/qa/run-qa.mjs --url <base-url> --project <slug>`, all checks, six widths.
- Gate evidence: `09-qa/<run-id>/report.md` with hard gates passing; the reviewed findings in `visual-qa.md` with defect, width and screenshot.

## Phase 10: Critique

- Inputs: the phase 9 run.
- Owner: design-critic (visual-critique), writing `10-critique/critique-r1.md`.
- Gate evidence: seven judged scores with reasons and paths, nothing below 3 unrecorded; the Avoid sweep complete; originality answered in writing; findings with severity, owner and replacement.

## Phase 11: Revision

- Inputs: the critique round.
- Owners: each finding's owner fixes it; qa-engineer re-runs the affected checks; design-critic re-checks in a new round file.
- Gate evidence: every requirement finding closed with new evidence (screenshot or report path) or accepted by you with the reason recorded; opinions answered by the direction or dropped with a note.

## Phase 12: Final audit

- Inputs: the revised build.
- Owners: accessibility-seo-specialist (accessibility-audit, technical-seo), qa-engineer (performance-audit), all writing into a fresh `09-qa/<run-id>/`.
- Parallel: the three audits run beside each other on the same build.
- Gate evidence: `accessibility-audit.md` passes WCAG 2.2 AA (automated plus the manual protocol); `performance-audit.md` shows the Core Web Vitals medians with their causes; `seo-audit.md` findings are ordered by impact. Blockers are zero, or the owner has accepted each with a recorded reason.

## Phase 13: Handoff

- Inputs: everything above, from the reports only.
- Owner: Creative Director, writing `13-handoff/final-report.md` and `quality-scorecard.md`.
- Gate evidence: every claim in both files names its report path; every criterion on the scorecard has a score or a result with evidence; anything not run says "not run" and why; the owner has read the report. Publishing or deploying is a separate, owner-approved action, never part of this gate.
