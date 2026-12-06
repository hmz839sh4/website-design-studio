---
name: art-direction
description: Turns the brand platform into a visual concept through two or three divergent concept territories, a scoring matrix and a chosen direction specified so designers and developers can execute it unaided. Use when writing concepts.md or art-direction.md, building a moodboard from the reference library, or when routes look like one idea.
---

# Art direction

Turn `brand-platform.md` into a visual concept the whole team can build. Write two or three territories that cannot be mistaken for each other, recommend one against the brief, then specify it tightly enough that the visual designer, UI/UX designer and developer make correct decisions without you in the room. No concept, no design.

## Responsibility

Owns: the fence, concept territories in the fixed format, forced divergence, each territory's reference set and moodboard, the scoring matrix and recommendation, `art-direction.md` for the chosen territory, and the originality check.

Not this skill:
- Positioning, attributes, voice, identity primitives: `premium-brand-design`.
- Message hierarchy and page story: `visual-storytelling`.
- The specs that follow the direction: `typography-mastery`, `colour-theory`, `graphic-design`, `photography-and-imagery`, `motion-design`.
- Competitor teardown: `competitor-analysis`. Critique of a build: `visual-critique`.
- The approved one-page `direction.md`: the Creative Director writes it from your work.

## When to use

- Phase 3, once `brand-platform.md` exists.
- The routes on the table look like one idea in three palettes.
- Designers keep asking what to do in cases the direction does not cover.
- A design or build needs checking against the written direction (phases 6 to 8).

## When not to use

- No platform: request it. Do not invent positioning to get started.
- The client wants options for a detail (a button, a hero image). That is design iteration, not territories.

## Inputs and outputs

Paths are relative to `projects/<slug>/` unless they start with `references/`.

Read first: `01-discovery/brief.md`, `03-creative-direction/brand-platform.md` (required), `02-research/competitor-analysis.md`, `02-research/references.md`, and the library index `references/INDEX.md`.

Write:
- `03-creative-direction/concepts.md`: fence, territories, divergence matrix, originality answers, scoring, recommendation.
- `03-creative-direction/art-direction.md`: the chosen territory in full, once the Creative Director's choice is recorded in `PROJECT.md` ("Decisions").
- New library entries in `references/<category>/<slug>/`, made with the capture tool.

The UX researcher owns `02-research/references.md`: list entries used in `concepts.md` and request the update in `PROJECT.md` ("Requests"). File structures: [references/concept-templates.md](references/concept-templates.md).

## Method

1. **Build the fence.** At the top of `concepts.md`, in ten lines or fewer: brand idea; attributes with their "looks like" cells; each primitive's Must and Must not; signal bans; the site's job and audience; device split; asset reality (photography budget, existing imagery, type budget); category conventions to refuse. Each line cites its source file. Done when a territory can be rejected by pointing at a line.

2. **Give each territory a different leading axis.** The leading axis is what would still identify the site if everything else were stripped out.

   | Axis | The site is recognised by | Needs |
   | :- | :- | :- |
   | Type-led | Letterforms and typographic composition | Copy worth setting large; a type budget |
   | Image-led | Photography or film | A shoot or a real archive |
   | System-led | A grid, datum or diagram language | Structured content |
   | Material-led | A surface: colour field, paper, a real material | Exact colour work; restraint |

   Illustration-led, motion-led, colour-led and voice-led are in the reference catalogue. Three territories, three axes. Strike any axis the asset reality cannot support. Then place the territories at different distances from category convention (close-in, adjacent, far). No straw man: every territory is one the studio would be glad to build.

3. **Gather a reference set for each territory.** Search `references/INDEX.md` first; capture what is missing:

   ```
   node tools/qa/capture-reference.mjs --url <url> --category <category> --slug <slug> --title "<title>"
   ```

   Per territory: five to eight references, at least three sources, at least one from outside the client's industry and where possible one from outside the web. One principle per reference. No reference leads two territories. Complete "what works" and "what should not be copied" in each `reference.md`. Screenshots stay in `references/`, never in a client deliverable. Board method: [references/divergence-and-moodboard.md](references/divergence-and-moodboard.md).

4. **Write each territory in the fixed format**, 250 to 400 words: name; one-line idea; why it fits the platform; references with the principle taken; type, colour, image, layout and motion stance, each a rule with one measurable constraint; what it never does; proof frames (home hero at 1440 and 375, the plainest page, one dense section). Stances stop short of specimens: a classification and a behaviour, never a typeface name or hex value. A territory with nothing to say about the plainest page is a hero style, not a concept.

5. **Prove divergence.** Fill the eight-row matrix (leading axis, distance, type, colour, image, layout, motion, density). Every pair must differ on at least five rows. Then run three collapse tests:
   - Thumbnail: describe each home hero as a 200 px greyscale thumbnail in one sentence. The sentences must differ in structure, not mood.
   - Swap: exchange typeface and palette between two territories. If both still work they are skins of one idea; rewrite the weaker from another axis.
   - Noun: the one-line ideas share no key noun or metaphor.

6. **Run the originality check on each territory, in writing.** (1) Which references informed it, and what principle came from each? (2) Beside each reference, what is visibly different in type, colour, layout and imagery? (3) What does it have that none of the references has? No answer to (3) means the territory is not finished.

7. **Score against the brief.** Fix weights (summing to 100) from the brief before scoring, and date them. Score 1 to 5 with a one-line reason citing brief or platform.

   | Criterion | Asks |
   | :- | :- |
   | Platform fit | Does it express the idea and every attribute, within the primitives? |
   | Audience fit | Is it right for these people, on their devices? |
   | Distinctiveness | Could a competitor in the teardown be mistaken for it? |
   | Carries the content | Does it survive the longest headline, the plainest page and a missing image? |
   | Assets and build | Can it be sourced and built within budget and performance targets? |
   | Range | Does it stretch to every template and all six viewports? |
   | Accessibility risk | Contrast, text over image, motion |
   | Longevity | Will it survive a year of client updates? |

   A 1 or 2 on platform fit, carries the content or accessibility risk removes a territory unless fixed. If the top two are within 0.3, the arithmetic has not decided: argue the recommendation. A hybrid may borrow one device but keeps a single leading axis.

8. **Write `art-direction.md` so it works without you.** Each stance becomes rules with thresholds; up to three signature moves with a frequency; key frames at 1440 and 375; a "when in doubt" priority order; the never list; a brief per downstream skill (fixed, free, deliverable); acceptance tests a critic can run on a screenshot. Then the empty-chair test: answer five unseen cases from the document alone (the 404, a pricing or spec table, the hero at 375, a section with no image, a promotional banner added later). Each case it cannot answer becomes a new rule.

9. **Hand off.** Note in `PROJECT.md` under "Handoffs" with paths, decisions and open questions. Request the reference log update, and `direction.md` from the Creative Director.

## Worked examples

Clients are fictional. Proof frames and risks are left out here; the full trail for example 1 is in [references/worked-concepts.md](references/worked-concepts.md).

### 1. Chamber ensemble season site (Longroom Ensemble)

Fence, in brief: idea "Within earshot"; attributes close, alert, unceremonious; no black-tie codes; one rehearsal shoot day; most ticket buyers on phones; refuse the conductor-headshot hero and the calendar widget.

**A1. Loud names** (type-led, adjacent to category)
- **Idea:** The season set like a wall of fly posters: the music's names at shouting size, the ceremony removed.
- **Why it fits:** "Within earshot" becomes volume you can see. Unceremonious: gig-poster manners, not brochure manners. Alert: every concert a new composition.
- **References, principle taken:** Hatch Show Print posters (hierarchy by sheer size of name; not the wood-type nostalgia). Reid Miles's Blue Note sleeves (type as the image, two inks; not the tinted portraits). Wim Crouwel's Stedelijk posters (one grid behind many posters; not the letterforms).
- **Type:** One condensed grotesque family for names; the lead name spans at least 80 percent of content width at every viewport; sentence case; never centred. Notes in a plain text face at 18 px or more.
- **Colour:** Paper ground, one ink, one spot colour per concert from a set of six, used once per viewport.
- **Image:** None in heroes or listings. Rehearsal photographs only inside a concert page, small and captioned.
- **Layout:** Each concert is one full-viewport composition on a shared six-column grid. At 375 names are re-broken by hand, not shrunk.
- **Motion:** Hard cuts between concerts. No reveal on scroll.
- **Never:** composer portraits, calendar grids, serif on cream, centred stacks, a third type family.
- **Has what no reference has:** the size of a name follows the forces on stage. A solo recital is set smaller than a full-ensemble night.

### 2. Forecasting software for grid battery operators (Loadstar)

Fence, in brief: idea "The next hour, known"; attributes exact, steady, plain-spoken; one signal colour meaning "forecast"; no photography budget; anonymised real data available; refuse the dark dashboard hero, turbines at sunset and green gradients.

**B1. Timetable** (system-led, far from category)
- **Idea:** The whole site hangs from a 24-hour rule, like a railway timetable: time is the grid.
- **Why it fits:** The product sells knowledge of the next hour, so the layout shows hours instead of describing them. Exact: tabular. Steady: the rule never moves. Plain-spoken: timetables do not decorate.
- **References, principle taken:** Printed railway timetables (dense tables made calm by alignment alone; not the period ornament). Edward Tufte's small multiples (one small chart repeated so the eye compares; not his book typography). Hans Hilfiker's Swiss railway clock (one instrument repeated until it is the identity; not its red hand).
- **Type:** One sans with tabular figures; numerals larger than the words that label them; monospace for literal values only.
- **Colour:** Off-white ground, near-black ink, one signal colour reserved for forecast values. Actuals are ink. No green.
- **Image:** No photography. Every image is a real chart of anonymised data with its date range and source beneath.
- **Layout:** At 1024 and wider, 24 columns, one per hour; blocks start and end on hour lines. Below 1024 the rule turns vertical on the left edge and sections hang from it.
- **Motion:** One marker sits at the reader's current hour. Nothing else moves.
- **Never:** dark hero with glow, rounded metric cards, gradients, stock energy imagery, invented numbers.
- **Has what no reference has:** time as the literal grid of a marketing page, with the reader's own "now" marked on it.

## Quality criteria

- Each territory has a different leading axis; every pair differs on five or more of eight matrix rows; all three collapse tests are recorded.
- Each territory has five to eight references from three or more sources, one outside the industry, each with a principle and a "not copied".
- Every stance carries one measurable constraint. `concepts.md` contains no typeface names or hex values.
- Each territory answers originality question 3 with a thing, not a quality.
- `art-direction.md` answers five unseen cases and holds at least eight acceptance tests checkable on screenshots.
- No tell from the Avoid table appears without a reasoned exception in `PROJECT.md`.

## Common failure modes

| Failure | Correction |
| :- | :- |
| Three palettes, one idea | Change the leading axis, not the colours |
| A straw man included to steer the choice | Replace it. Every route must be good |
| Moodboard of attractive screenshots | One principle and one "not copied" per reference; delete the rest |
| One reference supplies type, layout and colour | A copy is forming. Redistribute or drop it |
| Hero-only concept | Write the plainest-page proof frame first |
| Adjectives as direction ("clean, bold, modern") | Replace each with a rule and a threshold |

## Final verification checklist

- [ ] Fence present, sourced, ten lines or fewer.
- [ ] Two or three territories in the fixed format on different leading axes; matrix, pair counts and collapse tests recorded.
- [ ] Reference rules met; each `reference.md` complete; no third-party screenshot in a deliverable.
- [ ] Originality check answered for every territory, question 3 included.
- [ ] Dated weights, reasons, vetoes applied, written recommendation.
- [ ] `art-direction.md` written after the decision is recorded; empty-chair test passed.
- [ ] Reference log update requested; handoff note in `PROJECT.md`.

## Reference files

- [references/concept-templates.md](references/concept-templates.md): structure of both output files; turning adjectives into rules. Read before writing either.
- [references/divergence-and-moodboard.md](references/divergence-and-moodboard.md): axis catalogue, stance dials, collapse-test repairs, the moodboard, originality procedure. Read at steps 2, 3, 5 and 6.
- [references/worked-concepts.md](references/worked-concepts.md): a complete decision trail and a direction excerpt. Read to calibrate.

Background: `design-knowledge/01-design-principles.md`, `02-visual-hierarchy.md`, `07-layout-composition.md`.
