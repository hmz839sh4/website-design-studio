---
name: visual-critique
description: Structured critique of real screenshots against the brief: the first-glance test, seven judged criteria scored 1 to 5 with reasons, the Avoid table sweep, the originality check, motion review in both motion settings, and findings each with a specific fix, labelled requirement or opinion. Use for a critique round, a gate review, or a re-check.
---

# Visual critique

Judges work the studio has made, from real screenshots in a real browser, against the brief and the approved direction, and writes findings the owner can act on without a conversation. Runs as `10-critique/critique-r<N>.md`, one file per round. The critic was not in the room when the work was made, owes it nothing, and never edits it: findings and fixes only, then a re-check from new evidence.

Five rules matter most:

1. Evidence is a screenshot you opened this session, at a named width, or it is not a finding. Descriptions, memories and code reads are not critique [studio rule].
2. Judged against the approved brief and direction, never against the critic's own taste. When the brief is silent and taste speaks, the finding is labelled opinion and argued from the brief's spirit [studio rule].
3. No finding without a specific replacement. "Feels generic" is a mood; the finding names the pattern, where it sits, and what replaces it [studio rule].
4. Requirement beats opinion: usability, accessibility and performance problems are requirements. Aesthetic judgements are opinions. Both are written; only one negotiates [studio opinion].
5. The person who made the work never closes its findings; the re-check is from new screenshots, by the critic, in a new round [studio rule].

## Responsibility

Owns the structured critique of the studio's visual work: the first-glance test, the judged criteria scored with reasons, the Avoid table sweep, the originality check, the width-by-width walk, the motion review, and findings with severity, owner and fix, plus the re-check protocol.

Not this skill: the measured QA run (visual-qa; the critique reads its screenshots and findings but does not run the toolkit's gates); the WCAG audit (accessibility-audit; a critique may spot a contrast failure and routes it); performance and SEO verdicts (performance-audit, technical-seo); setting or revising the direction (art-direction, the Creative Director); copy strategy (visual-storytelling, whose headlines the critique may judge against `narrative.md`); the second-opinion public skills' own methods (used as inputs, recorded in the appendix, never as the critique).

Why critique works as it does: `design-knowledge/02-visual-hierarchy.md` for what the eye does; the criteria list lives in `.claude/rules/quality-standards.md`.

## When to use

- Phase 10, on a build that has passed `visual-qa`: the critique round.
- Phase 11: the re-check of fixes, which opens the next round's file.
- Any gate the Creative Director calls mid-project ("review this before the client sees it").
- Before a phase 3 direction is chosen, at the Creative Director's request, to compare concepts against the brief (art-direction owns the choice; this skill supplies the read).

## When not to use

- No screenshots exist and none can be captured (no build, no greybox): say so; critique from imagination is refused [studio rule].
- The question is measured (does it overflow, how fast is it, does axe pass): the matching measured skill.
- The work is pre-visual (research, personas, structure): ux-research's own review protocols, or the Creative Director.
- The requester wants a verdict without a round file: the round file is the critique; a chat verdict is a summary of it, never a replacement [studio opinion].

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): `01-discovery/brief.md`, `03-creative-direction/brand-platform.md`, `direction.md`, `art-direction.md`, `narrative.md` and `04-design-system/DESIGN.md` (the promises the work is judged against), `02-research/references.md` (for the originality check), and screenshots at the six widths (the newest `09-qa/<run-id>/` folder, or capture them: `node tools/qa/screenshots.mjs --url <url> --out projects/<slug>/10-critique/r<N>-shots`).

Produces:

- `10-critique/critique-r<N>.md`: first-glance notes, the seven judged scores with reasons and screenshot paths, the Avoid sweep, the originality answers, the width walk, the motion review, findings in severity order with owners and fixes, the second-opinion appendix, and a one-paragraph verdict.
- The re-check section at the top of the next round's file, when fixes arrive.
- A handoff note in `PROJECT.md`: the file path, the scores, finding counts by severity, the three that matter most, and their owners.

## Method

### 1. Load the promises

Read the brief, brand platform, direction, art direction, narrative and `DESIGN.md`. The critique cannot judge appropriateness without the promises; five minutes here saves a round of findings that are really a rereading exercise [studio opinion]. Note the round number and what this round is for (a full critique, a gate review, a re-check).

### 2. First glance, honestly

Open the 1440 and 375 first-viewport screenshots. Five seconds each, then write what you saw first, second, third, and what you think the page is for, before checking anything. Compare with `narrative.md`'s message hierarchy. A first glance that saw the logo, the nav and a stock hero before the offer is the finding that decides the round [studio opinion]: the page's actual hierarchy, recorded as it happened, not as it was intended.

### 3. Score the seven judged criteria

From `.claude/rules/quality-standards.md`: visual originality, brand consistency, typography, composition, visual hierarchy, whitespace, and the judged half of navigation. One to five each:

| Score | Means |
| :- | :- |
| 5 | The criterion is a reason the site wins; a client would pay for it |
| 4 | Confident and deliberate; nothing to argue with |
| 3 | Sound, unremarkable; holds the standard |
| 2 | Visible problems a client would notice |
| 1 | The criterion works against the page |

Every score carries a written reason citing the brief or the direction and at least one screenshot path. A score without a checkable reason is a mood, and the file does not carry moods [studio rule]. The release bar is nothing below 3, the studio target an average of 4 or more (quality-standards.md); a miss is reported with its reason, never softened [studio rule].

### 4. Sweep the Avoid table

Row by row through the table in `.claude/rules/design-philosophy.md`. For every tell found: where it is (page, width, element, screenshot), why it reads as the tell, and the specific replacement. A tell with a reasoned exception recorded in `PROJECT.md` is a decision, not a finding; say so and move on. The sweep is complete when every row has been walked, even the rows that found nothing: the file records "row: none found" so the reader knows the sweep happened [studio opinion].

### 5. Answer the originality questions

The three questions in `.claude/rules/references-and-originality.md`, answered with the page's screenshots beside the references recorded in `02-research/references.md`. The answers are written, not felt: each names what was taken, what was transformed, and what a visitor who knows the reference would notice. An honest answer here has saved more studios from derivative work than any score has [studio opinion].

### 6. Walk every width

375, 390, 768, 1024, 1440, 1920, in order, reading each as a person who arrived at this width: is this a designed layout, or a desktop collapsed? Where does the idea survive, where does it collapse into a stack? The width walk's findings name the width, always; "the mobile hero is cramped" without a width and a screenshot is not a finding.

### 7. Review motion in a real browser

Through the Playwright or Chrome DevTools MCP server, on the real build: every animation watched in default motion, then with `prefers-reduced-motion: reduce`. Each must state its purpose (what it communicates or affords); purposeless motion is a finding with the remove decision routed to the Motion Designer. The reduced-motion pass checks the stance held: what remains must still work, and what disappeared must not have carried meaning alone.

### 8. Separate requirement from opinion

Each finding is labelled: requirement (a usability, accessibility or performance problem, or a breach of a written rule or spec) or opinion (an aesthetic judgement, argued from the brief). The label decides what happens next: requirements are fixed, opinions are answered by the Creative Director or the direction. The critique's credibility rests on the label being honest [studio opinion].

### 9. Write the findings

In severity order, each: where (URL, width, element, screenshot path), what, why it matters to this brief, severity (blocker, major, minor, polish), the owner, and the specific fix or replacement. One finding per root cause, listing every instance. The file ends with the one-paragraph verdict: the state of the work, the biggest thing, and what the next round should do first.

### 10. Run the second opinions, then write the appendix

After your own read, never instead of it: the public skills the agent file lists (impeccable's critique, review-animations, the Taste Skill checker, web-design-guidelines), as advisory inputs. The appendix records what each said, which findings were kept, which dropped, and why. Where the critic disagrees with a tool, the critic says so and the approved direction wins [studio rule]. Tools catch patterns; the critic judges the work.

### 11. Hand off, then re-check in a new round

Append the handoff note to `PROJECT.md`. When fixes land, the re-check opens `critique-r<N+1>.md`: every finding of the round before marked closed or open, from new screenshots, with the screenshot path beside each verdict. Nothing is closed on trust; the round file is the record [studio rule].

## Worked examples

### Saltmarsh House, round 1 (fictional)

First glance (1440): "Saw a warm room photograph, then the word Journal, then a menu. Thought it was a interiors blog." Against `narrative.md` (the offer is a stay), that is the round's headline finding. Scores: originality 3, brand 4, typography 4, composition 3, hierarchy 2 (the offer below the fold at 1440), whitespace 4, navigation 4. Avoid sweep: row 5 (identical three-icon features) found under the hero; replacement named from the narrative's comparison block. Motion: the gallery's autoplay crossfade fails the purpose test in reduced mode (it carries the only signal that more rooms exist); routed to motion-design. Verdict: strong craft, wrong hierarchy; one major round expected.

### Tallyboard, round 2 re-check (fictional)

Round 1's seven findings re-checked from new screenshots: five closed with paths; two open (the pricing table's density at 375, the docs link colour pair) and re-stated at the top of `critique-r2.md` with their new evidence. The re-check takes a page; the new round's critique follows it in the same file.

## Quality criteria

- Every screenshot cited was opened this session; every finding names width, element and path.
- All seven judged scores present with reasons a stranger could check; no score softened for a gate.
- The Avoid sweep covers every row, including empty ones.
- Originality answered in writing against the recorded references.
- Every finding carries severity, owner, and a specific replacement; requirements and opinions labelled.
- Motion reviewed in both motion settings on the real build.
- The re-check closed nothing on trust; every closure has a new screenshot.

## Common failure modes

| Failure | Correction |
| :- | :- |
| Critique from code or memory | Screenshots opened this session, or the critique is refused |
| "Feels generic" as a finding | Name the pattern, the place, and the replacement |
| Judging against the critic's taste | Judge the brief; label taste as opinion and argue it |
| Tools' verdicts pasted as the critique | Appendix inputs only; the critic's read is the critique |
| Findings closed by the maker | The re-check is the critic's, from new screenshots |
| A chat verdict with no round file | The file is the critique; chat summarizes it |
| Skipping the empty rows of the sweep | Record "none found"; the reader must know the sweep ran |

## Final verification checklist

- [ ] Promises loaded: brief, platform, direction, art direction, narrative, `DESIGN.md`.
- [ ] First-glance notes recorded as they happened, at 1440 and 375.
- [ ] Seven scores with reasons and paths; bar and target stated honestly.
- [ ] Avoid sweep complete row by row, with exceptions honoured.
- [ ] Originality answered against `references.md`.
- [ ] Width walk complete; motion reviewed in both settings.
- [ ] Findings in severity order, labelled requirement or opinion, each with owner and replacement.
- [ ] Second-opinion appendix written; disagreements stated.
- [ ] Verdict paragraph; handoff in `PROJECT.md`; re-check plan recorded.

## Reference files

- `references/scoring-guide.md`: read while scoring. The seven criteria unpacked, what 1 to 5 looks like on a page, worked score rationales, and the honest miss.
- `references/finding-and-recheck-forms.md`: read when writing findings or the re-check. The finding form, severity definitions, the round file's structure, the re-check protocol.
- `references/second-opinions.md`: read before running the public skills. What each is for, what to keep and drop, recording the appendix honestly.
