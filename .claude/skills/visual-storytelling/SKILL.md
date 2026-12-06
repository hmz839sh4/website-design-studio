---
name: visual-storytelling
description: Plans the argument and story of a page or site as narrative.md, covering message hierarchy, narrative arc, scroll pacing, copy and image pairing, proof sequencing, headline craft and the scrollytelling decision test. Use when ordering a page's sections, fixing headlines, or deciding whether a scroll-driven sequence is worth building.
---

# Visual storytelling

Decide what a page argues, and in what order, before anyone draws it. Fix the one thing the reader must take away, choose the arc that gets them there, pace it down the scroll, pair each line with an image that adds instead of repeating, put proof where doubt arises, and write headlines that carry the argument on their own.

## Responsibility

Owns: message hierarchy (the one thing, three supports, the proof), choice of narrative arc, the beat sheet and pacing plan, copy and image pairing, proof sequencing, headline and section-lead drafts, the scrollytelling decision, and `narrative.md`.

Not this skill:
- Sitemap, navigation and labels: `information-architecture`.
- CTA hierarchy, friction, forms and pricing presentation: `conversion-rate-design`. Section order by awareness level for one paid-traffic page: `landing-page-optimisation`.
- Article and feature layout: `editorial-design`. Layout skeletons: `wireframing`.
- Brand voice and the proof inventory: `premium-brand-design`. Sourcing and crops: `photography-and-imagery`. Building a scroll sequence: `motion-design`.

## When to use

- Phase 3, after the platform and before wireframes.
- A page has sections but no argument: hero, features, testimonial, call to action.
- Headlines are labels ("Our features") or slogans any competitor could run.
- Someone proposes a scroll-driven sequence and nobody has asked whether it earns its cost.

## When not to use

- Persuasion mechanics on an agreed story (button wording, form length).
- Body copy at length. This skill drafts headlines and leads; full copy is written from `narrative.md` in the platform's voice.

## Inputs and outputs

Read first, relative to `projects/<slug>/`: `01-discovery/brief.md`; `03-creative-direction/brand-platform.md` (tension, reasons to believe, voice, proof inventory); `02-research/personas-and-journeys.md` (the reader's questions); `03-creative-direction/art-direction.md` if it exists (image and motion stance).

Write: `03-creative-direction/narrative.md`, structured as in [references/narrative-template.md](references/narrative-template.md). The art director holds the pen; the brand strategist reviews the message hierarchy. One writer per file.

## Method

1. **State the two beliefs.** One sentence each: what the reader believes on arrival, and what they must believe to act. Take both from personas and journeys. The page exists to move the reader from the first to the second. If the arrival belief has no evidence, mark it as an assumption and request research.

2. **Build the message hierarchy.**
   - The one thing: 12 words or fewer, a claim someone could dispute, in the reader's vocabulary.
   - Three supports: each a reason to believe it. Test: "[One thing], because [S1], [S2] and [S3]" reads as a sentence, and removing any support weakens it.
   - The proof: every support has at least one item from the platform's proof inventory. Write a gap as "[PROOF NEEDED: what]". Never invent a figure, a quote or a client name.
   - Left out: two or three true but distracting messages you chose not to carry.

3. **List the reader's questions in order**, six to ten, from arrival to action ("What is it?", "Is it for me?", "Does it work?", "What does it cost me?", "What happens next?"). This sequence, not a template, sets the section order.

4. **Choose the arc** that fits the arrival belief and the proof you hold.

   | Arc | Fits when |
   | :- | :- |
   | Claim then proof | Expert, sceptical or hurried readers who already know the problem |
   | Problem, cost, resolution | The reader feels the problem but has not priced it |
   | Reveal and anatomy | A new object with desirable form: launches |
   | Origin and return | Trust rests on who, where and how long: heritage, craft |
   | A day with it | The value appears in use, over time |
   | Question ladder | Considered purchases with many doubts |

   Record the arc you rejected and why. Catalogue with beat skeletons: [references/arcs-pacing-proof.md](references/arcs-pacing-proof.md).

5. **Write the beat sheet.** One row per section: the question it answers, the message in one sentence, headline draft, medium, pairing, proof, density (1 to 5) and length. A beat that answers no question is cut. A question with no beat is a gap.

6. **Pace it.** Write the densities as a sequence and check:
   - First screen at 3 or lower, carrying the one thing.
   - Never more than two beats of 4 or 5 in a row.
   - A rest beat (density 1: one image or one line, nothing else) at least once in every four beats.
   - One peak, the strongest image or proof, between one third and two thirds of the way down [studio opinion].
   - No two neighbouring beats share both medium and structure.
   - The last beat answers the first: return to the opening image or line, then the ask.

7. **Pair copy with image.** For each beat fill three cells: the copy says, the image shows, together they mean. If the third cell equals either of the others, one is redundant: change it. Captions state what the image cannot show (who, where, when, how many).

8. **Sequence the proof.** Put each proof in the same viewport as the claim it supports. Lead with what readers can check with their own eyes (a demonstration), then specifics with units and sources, then other people's words. Hold one strong proof for the peak. Never run two proofs of the same kind back to back.

9. **Write headlines and section leads.** Each headline makes one claim, names the specific thing and passes the swap test (a competitor could not run it). Read the headlines alone from top to bottom: they must give the whole argument. Each section lead says why the section matters to the reader in 25 words or fewer. Rules and more rewrites: [references/headline-craft.md](references/headline-craft.md).

   | Before | After | Fault fixed |
   | :- | :- | :- |
   | "Our heritage" | "The mill closed in 2011. Its weavers reopened it." | A label with no claim |
   | "The future of commuting is here" | "A proper bike that folds in nine seconds." | A slogan any rival could run |
   | "Why choose us?" | "We publish every outage. Here are all eleven." | A question the reader is not asking |

10. **Test any scroll-driven set piece.** Build it only if all six answers are yes. Otherwise specify a still composition.
    1. Is the content a sequence in which order matters?
    2. Do the in-between states carry information, not only spectacle?
    3. Does a stacked still version, for reduced motion and small screens, keep the meaning?
    4. Is the reader exploring, not looking something up or completing a task?
    5. Is there budget for motion design and QA at six viewports, within the performance thresholds?
    6. Is it the only set piece on the page?

11. **Write `narrative.md` and hand off**: beat order to `wireframing`, image needs to `photography-and-imagery`, the set-piece decision to `motion-design`.

## Worked examples

Clients, figures and quotes are fictional. D is density.

### 1. Product launch page (Tolley T2 folding bike)

- **Beliefs:** arrives thinking folding bikes are slow, heavy compromises; must leave thinking this is a real bike that happens to fold.
- **One thing:** "A proper bike that folds in nine seconds." **Supports:** rides like a full-size bike; folds fast and small; light enough to carry upstairs.
- **Arc:** reveal and anatomy. Rejected problem, cost, resolution: commuters already know the problem.

| # | Beat, reader's question | Headline draft | Image and pairing | Proof | D |
| :- | :- | :- | :- | :- | :- |
| 1 | Reveal. What is it? | "A proper bike that folds in nine seconds." | Side-on, unfolded, plain ground. Copy claims the fold; image withholds it | | 2 |
| 2 | Ride. Is it a real bike? | "Full-size geometry. You forget it folds." | Rider at speed, cropped tight | P1 geometry table | 4 |
| 3 | Rest | none | The bike against a station wall | | 1 |
| 4 | Fold. How? | "Three moves." | Set piece: the fold, scrubbed | P2 unedited timed fold | 3 |
| 5 | Carry. Can I lift it? | "9.8 kg. One hand, two flights." | Hand on frame, staircase | P3 weight as sold | 2 |
| 6 | Owners. Who says so? | "'I stopped driving to the station.'" | Three portraits, one sentence each | P4 named owners | 4 |
| 7 | Rest | none | Folded under a desk | | 1 |
| 8 | Spec and price. What do I get? | "Everything on it, and what it costs." | Table, no image | | 5 |
| 9 | Return. What next? | "Nine seconds. Try one near you." | The first photograph, now folded | | 2 |

Density 2 4 1 3 2 4 1 5 2. Peak: beat 4. Set-piece test for beat 4: six yeses (ordered sequence; the hinge's path is what buyers want to see; three captioned stills keep the meaning; a launch page is explored; budget confirmed; no other set piece). Build it, with the three stills as the reduced-motion and 375 version.

### 2. Editorial brand story (Corrie Mill, wool weavers)

- **Beliefs:** arrives expecting another heritage tale; must leave knowing the mill is alive because its own weavers saved it.
- **One thing:** "The mill closed in 2011. Its weavers reopened it." **Supports:** the people chose this; the method survived with them; every claim can be checked.
- **Arc:** origin and return, opening at the turning point. Rejected a chronology from 1884: it delays the only part with stakes.

| # | Beat, reader's question | Headline draft | Image and pairing | Proof | D |
| :- | :- | :- | :- | :- | :- |
| 1 | Turning point. Why read this? | "The mill closed in 2011. Its weavers reopened it." | The loom shed today, running. Copy says closed; image shows alive | | 2 |
| 2 | Origin. Where is this? | "A mill at the bend of the Teviot since 1884." | Archive photograph, map | P1 dated ledger | 3 |
| 3 | What was at risk? | "Twelve looms from 1961, and four people who can tune them." | Hands on a loom | P2 names, years served | 4 |
| 4 | Rest | none | The weir, no people | | 1 |
| 5 | Return. Who saved it? | "Fourteen months later, two weavers bought the keys." | Both owners at the door | P3 date, press cutting | 3 |
| 6 | How is a blanket made now? | "Six stages, four pairs of hands." | Six captioned stills | | 4 |
| 7 | Rest. Can I check? | "Every blanket carries its weaver's name." | Macro of a label | P4 | 1 |
| 8 | Return. What next? | "Still weaving. Come and see." | The loom shed again, wider | | 2 |

Density 2 3 4 1 3 4 1 2. Peak: beat 5. Set-piece test for beat 6: fails question 2 (the stages are discrete; nothing happens between them) and question 4 (readers want to stop and read captions). Still composition: six photographs in a numbered sequence.

## Quality criteria

- The one thing is 12 words or fewer and disputable; "because S1, S2 and S3" reads as a sentence.
- Every support has proof or a visible "[PROOF NEEDED]". No invented proof anywhere.
- Every beat answers one reader question; no question is unanswered.
- The density sequence passes all six pacing checks.
- No beat's "together they mean" cell repeats its copy or image cell.
- Each proof sits with its claim; no two of a kind adjacent.
- Headlines read alone give the argument; each passes the swap test.
- Every proposed set piece has six recorded answers and a still fallback.

## Common failure modes

| Failure | Correction |
| :- | :- |
| Template order (hero, logos, three features, testimonial, CTA) | Rebuild from the reader's questions |
| Three "one things" | Demote two to supports or cut them |
| See-say: headline "Global reach", image a globe | Change one so the pair means more than either |
| Proof parked in one testimonial band | Move each proof beside its claim |
| Flat pacing: every section the same weight | Plot density; add rests and one peak |
| Headlines as labels | Rewrite as claims; run the headline-only read |
| Scrollytelling for its own sake | Run the six questions; default to stills |
| Invented numbers to fill a gap | "[PROOF NEEDED]" and a request to the client |

## Final verification checklist

- [ ] Arrival and departure beliefs stated, with sources or marked as assumptions.
- [ ] Message hierarchy complete, including what was left out.
- [ ] Arc chosen, with the rejected arc and reason.
- [ ] Beat sheet has question, message, headline, pairing, proof and density for every beat.
- [ ] Density sequence written out; six pacing checks pass.
- [ ] Headline-only read included and makes sense alone.
- [ ] Proof register lists source and status for every item.
- [ ] Set-piece test recorded for each candidate; still fallback specified.
- [ ] Handoff notes for wireframing, imagery and motion in `PROJECT.md`.

## Reference files

- [references/narrative-template.md](references/narrative-template.md): the exact structure of `narrative.md`. Read before writing it.
- [references/arcs-pacing-proof.md](references/arcs-pacing-proof.md): arc catalogue, pacing rules, pairing types, proof ladder and the full scrollytelling test with still alternatives. Read at steps 4 to 8 and 10.
- [references/headline-craft.md](references/headline-craft.md): headline and section-lead rules with before and after rewrites. Read at step 9.

Background: `design-knowledge/02-visual-hierarchy.md`, `10-conversion-design.md`, `12-animation-principles.md`.
