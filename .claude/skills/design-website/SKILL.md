---
name: design-website
description: Runs a whole website project through its thirteen phases, discovery to handoff, assigning each deliverable to the specialist role that owns it, holding a gate after every phase with evidence on disk, and keeping PROJECT.md as the single status board. Use when starting, running, resuming or closing a studio project.
---

# Design website

The studio's end-to-end method. Thirteen phases, each owned by one specialist role working from its own skill, each closed by a gate the Creative Director records in `PROJECT.md` with evidence on disk. This skill owns the orchestration: the sequence, the assignments, the gates, the decisions. It does not own any specialist's method; every phase names the role and the skill that holds it.

The Creative Director is preloaded with this skill and is the only role that runs it. Everything below is written to them.

## Responsibility

Owns: the phase sequence and its gates, the assignment of each deliverable to the role that owns it, parallelisation and locks across `site/` and shared files, the `PROJECT.md` status board, resuming a project mid-phase from the board, and the close-out.

Not this skill: any phase's actual method. Discovery interviewing is the Creative Director's agent file; research is ux-research's; positioning is premium-brand-design's; concepts are art-direction's; specs live in their own skills under `04-design-system/`; structure is information-architecture's and wireframing's; the build is frontend-engineering's and frontend-design's; motion is motion-design's and micro-interactions'; testing is visual-qa's; critique is visual-critique's; the audits are accessibility-audit's, performance-audit's and technical-seo's. This skill says when each runs and what its gate needs, never how it works.

## When to use

- A new project: from phase 1, after `node tools/studio/new-project.mjs <slug> --name "<name>"` (the scaffolding contract is `projects/README.md`).
- A project in flight: resume from `PROJECT.md`, first unfinished gate.
- A project stalled or handed between sessions: the resume protocol in the reference file, before any new work.

## When not to use

- A single deliverable requested outside a project (one critique, one audit): the matching skill directly, no project scaffold.
- A greybox or throwaway exploration: the wireframing skill's greybox output, no phase structure.
- Anything that touches money, publishing, deploying, deletion, global settings or the owner's Figma account: stop at the gate and ask the owner (`.claude/rules/safety-and-approvals.md`).

## Inputs and outputs

Must exist first: `projects/<slug>/` with its `PROJECT.md` (the scaffold from `new-project.mjs`), and for every phase after 1 the upstream files named in `references/phase-map.md`.

Produces, phase by phase (paths under `projects/<slug>/`): the files in the canonical layout (`projects/README.md`), each written by its owner role; a gate record, decision records and handoff notes appended to `PROJECT.md` by you; and at close, `13-handoff/final-report.md` and `13-handoff/quality-scorecard.md`.

## Method

### 1 to 13, one gate each

Each phase below says the owner, the deliverable, the skill to assign and the gate. The full input list, parallelisation notes and gate evidence for every phase are in `references/phase-map.md`; read it before assigning the phase.

1. **Discovery.** You interview the owner and write `01-discovery/brief.md`: one core idea in a sentence, the audience, the feeling and the action, the constraints, the success measure, out of scope. Gate: the owner approves the brief, recorded in `PROJECT.md`.
2. **Research.** Assign ux-researcher (ux-research; user-personas-and-journeys) and, in parallel, the competitor teardown (competitor-analysis) and reference gathering into the studio library (`references/`, capture tool), logged in `02-research/references.md`. Gate: findings are evidence-graded in `02-research/`, and every claim in them carries its source.
3. **Creative direction.** Brand Strategist writes the platform (premium-brand-design); Art Director returns two or three territories and the chosen one (art-direction, visual-storytelling); you fuse them into `03-creative-direction/direction.md`. Gate: the owner approves the direction, shown with the alternatives that lost.
4. **Design system.** The spec skills run beside each other (typography-mastery, colour-theory, graphic-design, photography-and-imagery, motion-design, component-architecture, design-tokens-and-theming), then design-system-builder fuses them into `04-design-system/DESIGN.md`. Gate: every spec links from `DESIGN.md`, and the contrast matrix passes.
5. **Wireframing.** information-architecture (sitemap, content model), wireframing (all six widths), conversion-rate-design (conversion plan); landing-page-optimisation when the project has one. Gate: every page has a wireframe at every width, and the conversion plan's CTA hierarchy matches the narrative's message hierarchy.
6. **High-fidelity design.** figma-specialist builds in Figma where the project uses it (`06-design/figma.md` records the file key and node log), mirroring the tokens; otherwise the design system plus wireframes are the contract and this phase records that decision. Gate: the file (or the recorded decision) exists and its structure matches the sitemap.
7. **Implementation.** frontend-architect writes `site/ARCHITECTURE.md` first (frontend-engineering); frontend-developer builds (frontend-design, responsive-design). Gate: the site builds and serves locally, every route opens, console clean.
8. **Interaction.** motion-designer specifies from `04-design-system/motion.md` (motion-design), frontend-developer implements, micro-interactions covers state feedback. Gate: every animation passes the purpose test and the reduced-motion pass (the critique re-checks both in phase 10).
9. **Visual testing.** qa-engineer runs the measured pass (visual-qa): `node tools/qa/run-qa.mjs --url <url> --project <slug>`, plus the functional checks. Gate: hard gates pass; findings written into `09-qa/<run-id>/visual-qa.md`.
10. **Critique.** design-critic (visual-critique) writes `10-critique/critique-r1.md` from the phase 9 screenshots. Gate: the seven judged scores, nothing below 3, findings with owners.
11. **Revision.** Owners fix their findings; qa-engineer re-runs the affected checks; the critic re-checks in a new round file. Gate: every requirement finding closed with new evidence or explicitly accepted by you with its reason recorded.
12. **Final audit.** accessibility-seo-specialist runs accessibility-audit and technical-seo; qa-engineer runs performance-audit; all three write into a fresh `09-qa/<run-id>/`. Gate: WCAG 2.2 AA passes, the audits' blockers are zero or accepted by the owner with reasons, Core Web Vitals within budget or their cause named.
13. **Handoff.** You write `13-handoff/final-report.md` and `13-handoff/quality-scorecard.md` from the reports only, quoting their numbers. Gate: every claim in both files names the report it came from; anything not run says "not run" and why.

### Between the phases

- **Assignments** go in `PROJECT.md` before work starts: role, deliverable path, upstream files, the skill, one definition of done. The form is in `references/gate-forms.md`.
- **Gates** are recorded the moment they pass: phase, date, evidence path, your name. A phase is not done because the work is done; it is done when the gate is recorded.
- **Decisions and locks** follow the same file: a disagreement between roles is heard in writing, decided from the brief, recorded with its reason; a lock on `site/`, `DESIGN.md` or `components.md` names its holder and is released at handoff.
- **Resuming** always starts from `PROJECT.md`, never from memory: read the board, check the files it names exist, resume the first unfinished gate. Never restart a phase whose gate is recorded.

## Worked examples

### Saltmarsh House (fictional, a five-room coastal inn)

Phase 1 brief: "People who could book anywhere choose this house because it feels like their own, not like a hotel's." Phase 2: research-graded findings from twelve reviews and three competitor teardowns; six reference entries in `02-research/references.md`. Phase 3: three territories, "the keeper's house" chosen; owner approved with the losers shown. Phases 4 to 6: serif display with metric-matched fallback, a warm four-colour palette passing AA at both modes, a 12-column editorial grid; Figma file built, key and node log in `figma.md`. Phase 7: Astro static build (`site/ARCHITECTURE.md` records why not Next.js: no dynamic data). Phases 9 to 11: two critique rounds; round 1's major finding (the booking CTA below the fold at 1440) closed in round 2 with the re-check's screenshot. Phase 12: axe clean, LCP 1.4 seconds, two minor SEO notes. Phase 13: scorecard 14 criteria, 11 at target, 3 with recorded reasons.

### Tallyboard (fictional, a B2B reporting tool)

Phase 1 brief: "A finance team trusts Tallyboard with its numbers in the first thirty seconds." Phase 2: competitor teardowns of five analytics products, one pattern inventory refusing to copy the dashboard cliches, three personas with switching forces. Phase 3: two territories, "the calm ledger" chosen; a Taste draft was commissioned first as the conventional answer to beat, then closed. Phases 4 to 5: dense-but-breathing type scale, a data-viz palette with its contrast matrix, component inventory driven by the wireframes; sitemap with docs subdomain decision recorded. Phase 7: Next.js with server components, the stack decision recorded with its reasons. Phase 8: motion budgeted at 150 to 250ms, all transform and opacity. Phases 9 to 12: one critique round (the score table's density at 375, fixed), INP 89 milliseconds, one keyboard-order finding closed from the manual protocol. Phase 13: final report quoting every number from its report path.

## Quality criteria

- Every phase's deliverable was written by its owner role, named in the assignment, from the named skill.
- Every gate in `PROJECT.md` has a date, an evidence path and an approval where the owner's is required (phases 1 and 3, and anything the safety rules name).
- No phase started before its upstream gate was recorded; no gate passed without its evidence on disk.
- `PROJECT.md` is current at every handoff: someone new could resume from it alone.
- The final report and scorecard quote numbers with report paths; nothing is claimed that a report does not show.
- The Avoid table was swept (phase 10), the originality questions answered in writing, and any surviving tell carries a recorded decision.

## Common failure modes

| Failure | Correction |
| :- | :- |
| A phase run by the Creative Director because it was quicker | Assign it. A lesser version done by you is a defect |
| Two roles editing `site/` or `DESIGN.md` at once | A lock recorded in `PROJECT.md` before shared territory is touched |
| A gate passed on a claim ("axe passed") | Open the report path; if it did not run, the gate waits |
| Resuming from memory after a break | Read `PROJECT.md`; check the files it names; resume the first unfinished gate |
| The owner shown only the winner at phase 3 | Show the alternatives that lost; the approval is not informed without them |
| A finding "closed" without new evidence | The re-check needs new screenshots or a new report, never trust |
| The final report written from recollection | From the reports only, quoting paths and numbers |

## Final verification checklist

- [ ] All thirteen gates recorded in `PROJECT.md`, each with date, evidence path and required approvals.
- [ ] Every deliverable on disk at its canonical path, written by its owner.
- [ ] Decisions, locks, requests and handoffs current in `PROJECT.md`.
- [ ] Hard gates all pass, or misses carry the owner's accepted reason, recorded.
- [ ] `13-handoff/final-report.md` and `quality-scorecard.md` written from reports, paths quoted.
- [ ] Anything not run says "not run" with why.

## Reference files

- `references/phase-map.md`: read before assigning any phase. All thirteen phases with their inputs, owners, skills, parallelisation and exact gate evidence.
- `references/gate-forms.md`: read while running `PROJECT.md`. The assignment, gate, decision, lock and resume forms, and the board's required order.
