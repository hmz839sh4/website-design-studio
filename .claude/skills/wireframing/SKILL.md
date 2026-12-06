---
name: wireframing
description: Produces content-first page wireframes in the studio text notation, with a priority guide, a 375 mobile skeleton, explicit recomposition at 768, 1024, 1440 and 1920, state coverage, behaviour annotations and optional greybox HTML. Use when structuring any page before visual design or when reviewing wireframes.
---

# Wireframing

Decide what each page contains, in what order, and how it recomposes at every width, before anyone styles it. The output is a text wireframe that every role reads the same way, written from real copy, with states and behaviour specified. Structure comes from the content and the page's job, never from a stock sequence of sections.

Three rules carry the rest: content before boxes (never lorem ipsum for a heading, button, label or message); priority before layout; 375 first, then every larger width recomposed and described, never "same but wider".

## Responsibility

Owns: the content inventory and priority guide for each page type; the layout skeleton at 375 and its recomposition at 768, 1024, 1440 and 1920; state coverage; behaviour annotations; the optional greybox HTML; the wireframe review.

Not this skill:

- Which pages exist, navigation, labels, URLs: information-architecture.
- Persuasion strategy, CTA hierarchy, form fields, proof placement: conversion-rate-design. Apply its plan here; do not invent one.
- Section order of a single-purpose campaign page: landing-page-optimisation.
- Message hierarchy and headline writing: visual-storytelling.
- Type, colour, imagery and the real grid: art-direction and the specs in `04-design-system/`.
- Component inventory and state styling: design-system-builder and micro-interactions.
- Breakpoints and fluid layout in code: responsive-design.

## When to use

- Phase 5, for every page type in `content-model.md`, before visual design starts.
- A page or flow is added to an existing project.
- Design or build has stalled on "what goes here" or "what happens when it is empty".
- Reviewing wireframes written by someone else.

## When not to use

- The sitemap or content model is not settled: return to information-architecture.
- The request is for fonts, colours or imagery: that is visual design.
- A copy change inside an approved structure: edit the copy, do not re-wireframe.

## Inputs and outputs

Read first, all under `projects/<slug>/`: `01-discovery/brief.md`, `02-research/personas-and-journeys.md`, `03-creative-direction/narrative.md` and `direction.md`, `05-wireframes/sitemap.md` and `content-model.md`, and `05-wireframes/conversion-plan.md` when the page has an action to win. If one is missing, ask its owner; do not guess its content.

Produce:

- `05-wireframes/wireframes.md`: page index, shared regions, then for each page a priority guide, the wireframe in the notation and open questions.
- Optional greybox: `05-wireframes/wireframes/<page-id>.html`, `greybox.css` and `shots/`.

## Method

1. **Write the page header.** For each page type write `PAGE`, `URL`, `JOB`, `PRIMARY`, `ENTRY` and `SOURCES` (grammar: `references/notation.md`). `JOB` has the visitor as subject and contains a verb. Done when someone could disagree with it: "Inform visitors about the company" fails; "Decide whether we can handle a job their size, then ask for a quote" passes.

2. **Inventory the content with real copy.** List every block the page needs. Write literal copy for every heading, button, link, label, error and empty message; body text may be a word budget plus what it says (`P ~45w: ...`). Tag each line `[real]`, `[draft]` or `[gap]` with an owner. Lorem ipsum hides the three questions a wireframe exists to answer: is there enough to say, does it fit, and what happens when it is longer. Done when no heading or control is a placeholder and every `[gap]` is under "Requests" in `PROJECT.md`.

3. **Rank it in a priority guide.** Before any layout, order the blocks by what the visitor needs for the `JOB`. Give each the visitor question it answers (from `personas-and-journeys.md`) and a verdict: keep, merge, move or cut. A block that answers no visitor question and serves no goal in the brief is cut. Done when ranks 1 to 3 alone would let the visitor complete the `JOB`.

4. **Give each section the structure its content has.** This is the guard against template layouts and repeated card grids.

   | The content is | Structure |
   | :- | :- |
   | One strong claim | A single statement, alone |
   | Steps in order | Numbered list or stepper |
   | Items compared on the same attributes | Table |
   | Label and value facts: hours, specifications, terms | Definition list |
   | A story with a picture | Editorial split |
   | Items of unequal importance | One lead item, then a list |
   | Four or more parallel items, each with its own destination | Grid of cards |
   | Up to five short questions | Open questions and answers; an accordion only above five |

   Rules [studio opinion]: cards only for the row that says cards; no two neighbouring sections with the same structure; the reason goes in the section's `why:` line. If the order reads hero, logos, three features, testimonial, call to action, rebuild it from the priority guide.

5. **Write 375 first.** One column, in priority order. Element order is source order and DOM order. Mark `FOLD`. Done when every inventoried element appears once and the `PRIMARY` action is in the first screen or one scroll below it. 390 inherits 375; write it only when something differs.

6. **Recompose at 768, 1024, 1440 and 1920.** For each width write the composition line, then a change line: what moves, stacks or unstacks, is added, is dropped or changes control type. Ask each time: what can now be seen together that had to be read in sequence; what becomes persistent; what must be capped (text measure first); where does the extra width go. If a composition holds, write `hold` and where the extra width goes. 1920 is never 1440 stretched: state the cap, what bleeds and what gains. Never drop content a visitor needs; move or collapse it. Principles: `design-knowledge/08-responsive-design.md`, `07-layout-composition.md`.

7. **Cover the states.** Every section fed by data or input gets seven `STATE` lines: empty, loading, error, success, long, short, auth. Each says what the visitor sees and what they can do next. `n/a` needs a reason. For long and short, name the variable, its limit and the overflow rule. Whole-page conditions (site notice, no JavaScript, signed-in chrome) go under `PAGE STATES`.

8. **Annotate behaviour, not appearance.** Notes are typed: behaviour, content, logic, a11y, rationale, question. Deletion test: if removing a note costs a reader of the composition lines nothing, it was a caption. Write behaviour as trigger, result, focus. Every question names an owner and a date.

9. **Decide on a greybox.** Build one when any of these is true: a fold or wrap claim is disputed or load-bearing; a section recomposes three or more times; a table, form or long list must be seen with real content; sticky or scrolling behaviour has to be felt; the client cannot read the notation. Skip it for conventional static pages. Copy `templates/greybox.html` and `templates/greybox.css` into `05-wireframes/wireframes/`; keep the wireframe's section IDs, copy and element order; greys only. Then, with the server left running in the background:

   ```
   node tools/qa/serve.mjs projects/<slug>/05-wireframes/wireframes --port 4173
   node tools/qa/screenshots.mjs --url http://localhost:4173 --out projects/<slug>/05-wireframes/wireframes/shots --paths /home.html
   ```

   Read all six widths. Where a capture contradicts the wireframe, correct the wireframe, then the greybox, and capture again. The notation stays the source of truth. A greybox is never deployed.

10. **Review, then hand off.** Give `wireframes.md` to a reviewer who did not write it, or a fresh agent with only that file. From the file alone they must answer:
    1. What is the page for, and what is its one primary action?
    2. In what order does a 375 visitor meet the content, and why?
    3. What is in the first screen at 375 and at 1440?
    4. At each written width, what moved, stacked, appeared or went?
    5. What does every control do, and where does every link go?
    6. What happens when content is empty, slow, failing, very long or very short, or the visitor is signed in?
    7. Which copy is real, which is draft, and who owes what?
    8. Which components does the design system need from this page?
    9. Does the heading outline make sense read alone?
    10. Could a competitor's content fill this structure unchanged?

    "Cannot tell" on 1 to 9, or "yes" on 10, is a defect. Fix it, then append the handoff note to `PROJECT.md`.

## Worked examples

Excerpts; the full pages are in the reference files.

**A. Restaurant home page (Marram, fictional).** The priority guide put booking and today's hours first and cut the newsletter block. The greybox then showed the form's button under the fold at 375 and 1440, which produced `d(2 col)` and `e(4:3)`.

```wire
S1 arrival
  why: ranks 1, 3, 4 and 7 before any scroll.
  a H1 "Wood-fired cooking on the quay at Wellsby"
  b P "Thirty-eight seats, one fire, and a menu that changes with the boats and the market garden."
  c META "{open-status}" ^N2
  d FORM booking: FIELD date "Date" / FIELD select[8] "Guests" / FIELD select "Time" / BTN primary "Find a table" -> sheet:booking
  e IMG 4:5 "the dining room mid-service" focal:centre
  @375  stack: a b c d(2 col, full) FOLD e(bleed)
  @768  stack: e(bleed, 16:9) a b c d(row) FOLD
        > e moves above the text and resizes to 16:9; d unstacks into one row of four
  @1024 cols 6 6: [a b c d(2 col)] / [e(4:5)]
        > e moves beside the text; d returns to two columns
  @1440 cols 5 . 6: [a b c] / [e(4:3, bleed)] then stack: d(row) FOLD
        > d becomes a full-width bar under both columns; e resizes to 4:3 so the bar stays above the fold
  @1920 hold 1440
        > content capped at 1440 and centred; e stops bleeding; extra width to margins
  STATE error(network): "We cannot check tables right now. Call 01632 960142 and we will book you in." => tel: link; values kept
  N2 [logic] {open-status} comes from the CMS hours and the visitor's clock: "Open now until 22:00".
```

**B. SaaS pricing page (Tessel, fictional).** The guide cut a logo strip and an ROI calculator (no visitor question). The comparison changes control type at 375 instead of shrinking.

```wire
S3 compare
  why: rank 3. Eighteen attributes across three plans is a table and nothing else.
  a H2 "Compare every feature"
  b TABLE 4x18: feature / Solo / Studio / Agency, in five groups ^N8
  @375  stack: a b(as TABS [Solo / Studio* / Agency])
  @768  stack: a b
        > b becomes a full table with all three plan columns; the TABS are dropped
  @1024 stack: a b
        > b adds a visible description under each feature name; below 1024 it sits behind "What is this?"
  @1440 hold 1024
        > the feature column takes the 3-column rail; plan columns sit exactly under the S1 plans
  @1920 hold 1440
        > content capped at 1440 and centred; extra width to margins
  STATE auth(customer): the visitor's plan column is headed "{plan}, your plan"
  N8 [behaviour] At 375 the TABS choose the plan column, stick below the header and never cover a focused control (WCAG 2.4.11).
```

## Quality criteria

- No lorem ipsum. Every heading, control, label and message is literal copy tagged real or draft.
- Every section has a `why:` line, five written widths and a change line on each width above 375. None says "same".
- Every section fed by data or input has seven states, each described or `n/a` with a reason.
- Every note passes the deletion test; every `[gap]` and question has an owner.
- No two neighbouring sections share a structure; every card grid holds parallel, linked items.
- The file passes the validity rules in `references/notation.md`, section 10.
- A cold reviewer answers questions 1 to 9 and says no to question 10.
- Greybox, if built: no horizontal overflow at the six widths, and no unresolved disagreement with the wireframe.

## Common failure modes

| Failure | Correction |
| :- | :- |
| Boxes first, content poured in later | Stop. Do steps 2 and 3 before writing a composition line |
| Desktop designed, mobile "stacks" | Write 375 first; each larger width must earn its change line |
| Notes that restate the picture ("image left, text right") | Deletion test; replace with behaviour, limits or logic |
| Happy path only | Seven states for every dynamic section, plus `PAGE STATES` |
| Visual design creeping in: fonts, colours, radii, shadows | Delete it. Wireframes carry structure, content and behaviour |
| Greybox polished into a mock-up | Back to greys. It is evidence about layout, not a design |
| Content hidden at 375 to make it fit | Move or collapse it, or cut it at every width |
| Controls in a visual order that contradicts source order | Reorder the source, or add an `[a11y]` note for the developer |

## Final verification checklist

- [ ] Every page type in `content-model.md` has a page section, or a stated reason why not.
- [ ] Each page has a `JOB` with a verb, one `PRIMARY`, and a priority guide with a question and verdict per block.
- [ ] No placeholder copy; every `[gap]` is in `PROJECT.md` "Requests".
- [ ] Each section has `@375`, `@768`, `@1024`, `@1440`, `@1920` and change lines; spans sum to 4, 8 or 12.
- [ ] `FOLD` is marked at 375 and 1440 in the first section of every page.
- [ ] States and `PAGE STATES` are complete; every `n/a` has a reason.
- [ ] Every `^N` resolves; one `H1` per page; `BTN primary` only for the `PRIMARY` action.
- [ ] The ten review questions were answered by someone other than the author.
- [ ] Any greybox was captured at six widths with the commands above and the captures were read.
- [ ] Handoff note with file paths appended to `PROJECT.md`.

## Reference files

- `references/notation.md`: the complete grammar. Read before writing or reading any wireframe.
- `references/example-restaurant-home.md`: a full content-led page (venue, shop, local service) and its greybox correction.
- `references/example-saas-pricing.md`: a full product page with signed-in roles and a control that changes type by width.
- `templates/greybox.html` and `templates/greybox.css`: the greybox starter. Copy both when step 9 calls for a greybox.
