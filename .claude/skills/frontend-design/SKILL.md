---
name: frontend-design
description: Builds an approved art direction in the browser so it keeps its character, turning each stance into layout CSS (grid, subgrid, clamp, container units), holding type and spacing fidelity, and running the anti-generic pass and finish checklist. Use when implementing pages from a direction and DESIGN.md, or when a build looks generic.
---

# Frontend design

Build the approved direction so the browser result still looks like the direction at every width. Decide the CSS before the components, judge fidelity from screenshots at the six widths (never from memory), and remove every generic tell before handoff. This studio skill defines how we build; Anthropic's plugin `frontend-design:frontend-design` is an optional second opinion when a build is coming out safe, and it never overrides the approved concept (`.claude/rules/skill-precedence.md`).

## Responsibility

Owns: translating `art-direction.md` and `DESIGN.md` into layout CSS; type and spacing fidelity in the browser; detail and finish; the anti-generic pass on the build; design decisions made in code and their record.

Not this skill:
- Stack, routing, data, form wiring: `frontend-engineering`.
- Breakpoints, fluid scales, recomposition per width: `responsive-design`.
- Component APIs, variants, Radix and shadcn structure: `component-architecture`.
- Token names and files: `design-tokens-and-theming`. Token values: `typography-mastery`, `colour-theory`.
- Motion and state feedback: `motion-design`, `micro-interactions`.
- Judging the result: `visual-critique`. Measured testing: `visual-qa`.

## When to use

- Implementing a page, section or component from an approved direction and `DESIGN.md`.
- A build reads as generic, safe or template-like, or the critic names a tell from the Avoid table.
- A fidelity round after a first build, and the finish pass before QA.

## When not to use

- There is no approved `direction.md`: go back to `art-direction`. No concept, no design.
- The task is structure only (greybox): `wireframing`.
- You want to change the concept or a token value: write a request in `PROJECT.md`; do not restyle from taste.

## Inputs and outputs

Must exist first, under `projects/<slug>/`:
- `03-creative-direction/direction.md` (approved) and `art-direction.md`.
- `04-design-system/DESIGN.md` with `typography.md`, `colour.md`, `graphic-language.md`, `imagery.md`, `tokens.json`.
- `05-wireframes/wireframes.md`, `03-creative-direction/narrative.md`.
- `site/ARCHITECTURE.md` and the scaffold, with a lock on `site/` recorded in `PROJECT.md`.

Produces:
- Pages and components in `projects/<slug>/site/`.
- Working screenshots in `reports/qa/<slug>/fidelity-r<N>/` (self-checks; the gate run in `09-qa/` belongs to the QA Engineer).
- A handoff note in `PROJECT.md` with the translation table, decisions and any tell kept with its reason.

## Method

1. **Read the direction, then write the translation table.** Read `direction.md`, `art-direction.md` and `DESIGN.md` with its linked specs end to end. For the one-line idea and each stance (type, colour, image, layout) write a row: the stance quoted, the CSS decision (property and token), where it will be visible. Keep it as a comment at the top of the layout stylesheet and paste it into the handoff. Done when every stance has a row and no row rests on an adjective ("clean", "bold") without a property. If a stance cannot be translated, ask the Art Director; do not guess.

2. **Build the frame before any component.** In order: cascade layer order, tokens as custom properties (generated from `tokens.json`, never retyped), base type, then the page grid with named lines. Sections place themselves on line names, never column numbers, so `responsive-design` can redefine the tracks per breakpoint without touching placement. Done when the page reads correctly as plain semantic HTML with only grid and type applied.

3. **Compose each section from its content.** Name the focal element, the line it hangs from and where the scale contrast is. Choose the structure the content has (statement, list, table, split, sequence) from [references/layout-css-patterns.md](references/layout-css-patterns.md). Rule [studio opinion]: neighbouring sections differ in at least one of span, alignment or density unless their content is truly parallel.

4. **Run the fidelity routine.** Build, then shoot the six widths:

   ```
   node tools/qa/screenshots.mjs --url http://localhost:3000 --out reports/qa/<slug>/fidelity-r1 --paths /,/about
   ```

   Open every PNG with Read and compare with the direction and the frames in `06-design/exports/`. Measure instead of eyeballing, with the Playwright MCP evaluate tool (`mcp__playwright__browser_evaluate`):

   ```js
   () => [...document.querySelectorAll('h1,h2,h3,p,blockquote,figcaption')].slice(0, 40).map((el) => {
     const s = getComputedStyle(el), probe = document.createElement('span');
     probe.style.cssText = 'position:absolute;visibility:hidden;inline-size:1ch';
     el.append(probe);
     const ch = probe.getBoundingClientRect().width; probe.remove();
     return `${el.tagName} ${s.fontFamily.split(',')[0]} ${s.fontSize}/${s.lineHeight} ${s.letterSpacing} ${Math.round(el.clientWidth / ch)}ch`;
   })
   ```

   Thresholds: family, weight, line-height and tracking exact; fluid sizes within 1px of `typography.md` at 375 and 1440; measure inside the specified range (45 to 75 characters if none is given [convention]); every gap resolves to a spacing token. Where an exported frame exists, `node tools/qa/visual-diff.mjs --actual <png> --expected <png> --out <diff.png>` shows where drift is; it is a pointer, not a verdict. Correct, shoot `fidelity-r2`, repeat. Done when a round produces no correction at any width.

5. **Run the anti-generic pass.** Take all nine rows of the Avoid table in `.claude/rules/design-philosophy.md`, in order. For each, check, write what was found, apply the move. Detection scripts and CSS for each move: [references/anti-generic-pass.md](references/anti-generic-pass.md). A tell stays only with a reason in `PROJECT.md`.

   | Avoid row | Check in the build | Replacement move |
   | :- | :- | :- |
   | Generic AI aesthetics | Computed fonts equal `typography.md`; hero headline centred by default; two pill buttons | Hang the headline from a named line at display size; one designed primary action, the second becomes a text link |
   | Repetitive card grids | A row of 3 or 4 blocks with identical anatomy; the same anatomy in two sections | Re-express by content: comparison as a table, sequence as a ruled numbered list, one claim as a statement, specs as a `dl` on subgrid |
   | Arbitrary gradients | Search for `gradient(`; each needs a token and a job | Flat token colour; tonal steps with `color-mix()` |
   | Excessive rounded containers | More radius values than the radius scale; boxed sections | Remove the box; group with space, a hairline and alignment |
   | Unnecessary glassmorphism | Search for `backdrop-filter` | Opaque surface token and a hairline, unless the layer overlaps moving content and holds no body text |
   | Random floating decorations | Positioned elements with no content role | Delete, or use a device from `graphic-language.md` |
   | Generic stock imagery | Every image traces to `imagery.md` | The art-directed asset, or set the section typographically and raise a request |
   | Unnecessary animation | Every transition maps to `motion.md` | Remove it; keep state feedback |
   | Template-like layouts | Section order is hero, logos, three features, testimonial, CTA | Order by `narrative.md`; break the grid once, at the key moment |

6. **Run the finish pass** with [references/finish-checklist.md](references/finish-checklist.md): optical alignment, brand focus states, selection, links and visited, form controls, 404 and empty states, favicon and social image, print. Done when every box is ticked or marked not applicable with a reason.

7. **Decide in code, and record it.** The browser exposes cases the spec did not foresee (a headline that orphans at 768, a table that will not fit). Decide from the direction, implement with tokens, log what, where and why. A decision local to one section goes in the handoff. A decision that adds or changes a token, a scale step or a pattern goes to `PROJECT.md` "Requests" for the owner of `DESIGN.md` or `tokens.json`. Never fork a value locally.

8. **Hand off.** Build, lint and type-check pass (`frontend-engineering`). Append the handoff note to `PROJECT.md` and release the lock.

## Worked examples

### 1. Solenne, a perfumer's journal (luxury editorial, type-led)

| Stance in `art-direction.md` | CSS decision |
| :- | :- |
| "A printed monograph: one voice, wide margins" | Asymmetric named-line frame, text column 51% of a 74rem frame, no boxes, radius 0 |
| "Display serif, very large, tight" | `font: 300 var(--step-6)/0.92 var(--font-display)`, tracking -0.03em, balanced wrap |
| "Paper, ink, one oxblood accent per view" | Flat `--color-paper` and `--color-ink`; accent on the section numeral only |
| "Images bleed to one edge" | Plate spans `full-start / text-end` at 4:5, caption in the right track |

```css
.page {
  --frame: min(74rem, 100% - 2 * var(--gutter));
  display: grid;
  grid-template-columns:
    [full-start] minmax(var(--gutter), 1fr)
    [wide-start] calc(var(--frame) * 0.19)
    [text-start] calc(var(--frame) * 0.51)
    [text-end] calc(var(--frame) * 0.3)
    [wide-end] minmax(var(--gutter), 1fr) [full-end];
  row-gap: var(--space-xl);
}
.page > * { grid-column: text; }
.title { grid-column: wide; font: 300 var(--step-6) / 0.92 var(--font-display); letter-spacing: -0.03em; text-wrap: balance; }
.numeral { grid-column: wide-start / text-start; color: var(--color-accent); }
.plate { grid-column: full-start / text-end; inline-size: 100%; aspect-ratio: 4 / 5; object-fit: cover; }
.caption { grid-column: text-end / wide-end; align-self: end; font-variant-caps: all-small-caps; letter-spacing: 0.08em; }
```

This is the frame from 64em up. Below it the same line names collapse onto one column (see the reference), so no placement rule changes. The numeral and the caption land beside their paragraph and plate by auto-placement alone.

### 2. Tessel, an observability platform (dense B2B product page)

| Stance in `art-direction.md` | CSS decision |
| :- | :- |
| "An instrument panel: structure visible, numbers are the heroes" | Twelve columns, hairline rules, spec rows on subgrid, no cards |
| "Grotesque at modest sizes, mono numerals" | `--font-ui` at steps 0 and -1; values in `--font-mono`, `tabular-nums`, end-aligned |
| "Cool greys, one signal green for live state and the primary action" | `--color-signal` only on live rows and the primary button |

```css
.spec {
  inline-size: min(80rem, 100% - 2 * var(--gutter));
  margin-inline: auto;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--space-m);
  border-block-start: 1px solid var(--color-rule);
}
.spec__row {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: subgrid;
  align-items: baseline;
  padding-block: var(--space-s);
  border-block-end: 1px solid var(--color-rule);
}
.spec dd { margin: 0; }
.spec__term { grid-column: span 3; font: 500 var(--step--1) / 1.3 var(--font-ui); }
.spec__value { grid-column: span 2; font: 400 var(--step-0) / 1.3 var(--font-mono); font-variant-numeric: tabular-nums; text-align: end; }
.spec__note { grid-column: span 7; color: var(--color-ink-muted); }
.spec__row:has([data-live]) { background: color-mix(in oklab, var(--color-signal) 8%, var(--color-surface)); }
```

Markup is a `dl` whose rows are `div`s holding one `dt` and two `dd`. The two builds share no grid logic, type role, grouping device or density: that is the appropriateness test passing.

## Quality criteria

- Every stance in `art-direction.md` has a translation row and is visible in a screenshot.
- Computed type matches `typography.md` at 375 and 1440 (fluid sizes within 1px).
- Spacing in component CSS is tokens only; the sole raw lengths are hairlines.
- Distinct font sizes do not exceed the type scale; distinct radii do not exceed the radius scale.
- All nine Avoid rows are checked in writing; each tell is removed or justified in `PROJECT.md`.
- The finish checklist is complete.
- Swap test [studio opinion]: beside another studio project, type, colour and layout could not be exchanged unnoticed.

## Common failure modes

- **Components first.** Everything becomes a card. Correction: step 2, frame and plain HTML first.
- **Fidelity from memory or one width.** Correction: the six screenshots and the measuring script, every round.
- **Magic numbers** (`margin-top: 37px`). Correction: find the token, or fix rhythm on the parent.
- **Flattened scale.** Display type shipped at blog-heading size. Correction: compare computed display size with the spec.
- **Library defaults leaking** (default radius, ring, grey ramp). Correction: restyle through tokens; no default look ships.
- **Unlayered CSS** silently beating utilities. Correction: put composition CSS in a layer.
- **Tells returning** during later edits. Correction: rerun step 5 after every substantial change.
- **Unrecorded decisions.** The build drifts from `DESIGN.md`. Correction: step 7.

## Final verification checklist

- [ ] Translation table written before components, covering every stance.
- [ ] Page grid uses named lines; no component places itself by column number.
- [ ] Six-width screenshots for every template in `reports/qa/<slug>/fidelity-r<N>/`, opened and compared.
- [ ] Computed type values checked against `typography.md` at 375 and 1440.
- [ ] No raw hex values or off-scale spacing in components.
- [ ] Anti-generic pass written up, row by row.
- [ ] Finish checklist complete.
- [ ] Decisions logged in the handoff; token or pattern changes raised as requests.
- [ ] Build, lint and type-check pass.

## Reference files

- [references/layout-css-patterns.md](references/layout-css-patterns.md): the CSS pattern library (layers, named lines, areas, subgrid, container units, `:has()`, `color-mix()`) and the browser support table. Read when composing a section.
- [references/anti-generic-pass.md](references/anti-generic-pass.md): detection and the replacement move with code for each Avoid row. Read at step 5.
- [references/finish-checklist.md](references/finish-checklist.md): the finish checklist with CSS. Read at step 6.
