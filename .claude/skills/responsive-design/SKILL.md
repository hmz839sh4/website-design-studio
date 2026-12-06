---
name: responsive-design
description: Designs and builds for every width: breakpoint strategy from the content, fluid type and space, container queries, layout recomposition per breakpoint, responsive images, touch and pointer behaviour, and the six-viewport test routine. Use when deciding breakpoints, recomposing layouts, or fixing width-specific defects.
---

# Responsive design

Makes one site hold at every width a reader brings: breakpoints chosen from the content rather than inherited from a framework, fluid values where a step between sizes serves better than a jump, layouts that recompose rather than squeeze, and the six-viewport test routine that proves it. The studio's widths are fixed, the reasoning is not: 375, 390, 768, 1024, 1440 and 1920, and everything between them.

Four rules matter most:

1. Breakpoints are chosen by where the content breaks, not by device names [convention]. The content audit decides them; the six studio widths are the checkpoints, not necessarily the breakpoints.
2. Fluid beats stepped when the change is a value; stepped beats fluid when the change is a structure. Sizing flows between widths; a three-column to one-column recomposition is a real breakpoint [studio opinion].
3. Mobile is not the desktop shrunk. Each recomposition is a layout decision with its own reading order, spacing and image crop [studio opinion].
4. The six-viewport routine is the gate: a width that was never opened is a width that was never built.

## Responsibility

Owns designing and building for every width: breakpoint strategy from content, fluid type and space, container queries, layout recomposition per breakpoint, responsive images, touch and pointer behaviour, and the six-viewport test routine.

Not this skill: the type scale and its fluid formula (typography-mastery, with the scale endpoints as tokens); visual QA reporting and defect triage (visual-qa, which runs the screenshots at scale); image art direction and crops (photography-and-imagery); the general responsive behaviour of components as APIs (component-architecture); grid values and page composition at a width (graphic-design, wireframing); CLS diagnosis (fix-layout-shift where installed, performance-audit at the site level).

Why width behaviour works as it does: `design-knowledge/08-responsive-design.md`.

## When to use

- Phase 7, before pages are built: set the breakpoint strategy and the fluid rules in `DESIGN.md`'s responsive notes.
- Any layout defect at a specific width (overflow, crowding, a hero that loses its subject).
- A new device class enters the brief ( tablets, large 4K screens, foldables).
- Touch behaviour complaints (hover styles stuck, targets too small).

## When not to use

- The type scale's own fluidity (typography-mastery; this skill consumes the endpoints as tokens).
- A measured QA report with defects to triage (visual-qa).
- One component's responsive behaviour contract (component-architecture; this skill defines the page-level behaviour it composes into).
- An accessibility reflow failure (accessibility-audit measures it; this skill usually fixes it).

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): `04-design-system/typography.md` (the fluid scale endpoints), `DESIGN.md` with the grid from `graphic-language.md`, and `05-wireframes/wireframes.md` (the recomposition decisions per width that wireframing already recorded).

Produces:

- Responsive behaviour in `site/`: the breakpoint definitions, the fluid space rules, the container queries where used.
- `DESIGN.md`'s "Responsive" section: the breakpoints with their content reasons, the fluid rules, the recomposition notes per page type, and the routine's evidence.
- The frontend-developer writes both; the notes are part of the design system the QA checks against.

## Method

### 1. Audit the content for its real breakpoints

Take the widest real content block of each page type (the table, the room grid, the form) and narrow it until it stops working: that width is a breakpoint candidate. Two or three candidates are usual; more than four usually means the layout is fighting the content rather than responding to it [studio opinion]. Record each breakpoint with the content that broke: `900px, the room grid's third column falls under 260px`. A breakpoint without its content reason is a device myth [studio opinion].

### 2. Set the breakpoints against the studio widths

Map the candidates onto the working set: content breakpoints near a studio width snap to it where the difference is under about 60 px [studio opinion]. The studio's six widths remain the test checkpoints regardless: a page must hold at every one of them and at the awkward in-betweens the fluid values cover. Record the final list in `DESIGN.md` with each one's reason.

### 3. Fluid the values, step the structures

Fluid space: the section and gutter spacings interpolate between the same anchors the type scale uses (375 and 1920), written with `clamp()` from the spacing tokens' endpoints. Stepped structure: the recompositions (columns, orientations, nav patterns) happen at the breakpoints from step 1. The test for each property: is the change a value (fluid) or a structure (stepped)? A column count never interpolates; a gutter does [studio opinion].

### 4. Write the recomposition per page type

Per page type, the layout at each range: `375 to 767: single column, nav collapsed, hero image 4:3; 768 to 1023: two column where the grid allows; 1024 up: the full grid`. Each row comes from wireframing's recorded decisions, not invented here; this step assembles them into the build's contract and adds the in-between behaviour. Reading order at mobile is explicit: the order a phone visitor meets content is a design decision, and "it happens to be the DOM order" is only acceptable when that order was chosen [studio opinion].

### 5. Use container queries where the container decides

A card's layout depends on its container's width, not the viewport's: card grids, sidebars, feature spreads. Container queries [established CSS, supported in all current browsers] set the component's ranges; the spec records which components are container-driven and their container breakpoints, kept distinct from the page's. Rule: page structure uses viewport breakpoints; embedded, reused components use containers [studio opinion].

### 6. Wire responsive images

Per placement, the crop table from photography-and-imagery becomes markup: `srcset` with the served widths and `sizes` with the layout's real column widths (from the grid, never a copied default), the art-directed crop at the range that needs it (the `<picture>` media queries matching the page's breakpoints), AVIF or WebP with a JPEG fallback per the delivery ladder, the LCP image preloaded and everything else lazy. The markup details are frontend-engineering's to build; this skill owns the widths, the `sizes` values and the art-direction ranges.

### 7. Set touch and pointer behaviour

Targets at 44 by 44 CSS px minimum on touch [convention, mobile platform guidance and WCAG 2.5.8's 24 px floor is the legal minimum, the studio aims higher]; hover styles guarded by `@media (hover: hover)` so touch devices never show stuck hover [established]; sticky elements checked for the focus-not-obscured rule (WCAG 2.4.11) with `scroll-padding` set for anchored jumps; safe areas respected where the brief includes notched devices (`env()` padding, tested on real hardware when available). Details in `references/touch-and-pointer.md`.

### 8. Run the six-viewport routine

The routine, in `references/test-routine.md`: screenshots at all six widths (`node tools/qa/screenshots.mjs --url <url> --out <dir> --widths 375,390,768,1024,1440,1920`), the awkward widths added per page (the breakpoint edges plus or minus 1 px), overflow and console checks at the same set, and the zoom checks (200 percent and the 320 px reflow) that the accessibility audit also measures. Evidence: the run folder paths and the widths actually opened, in `DESIGN.md`'s responsive notes.

### 9. Write the notes and hand over

`DESIGN.md`'s Responsive section: the breakpoint table with reasons, the fluid rules with their token endpoints, the recomposition table per page type, the container-driven components, the image `sizes` summary, and the routine's evidence. Hand the routine's findings to visual-qa for the measured report; hand the touch behaviour gaps to component-architecture where a component's contract must change.

## Worked examples

### Saltmarsh House (fictional)

Content breakpoints: 900 (room grid's third column), 640 (the journal teaser's image stacks). Snapped: 768 and 640 kept (the journal layout breaks between the studio widths; the reason is recorded). Fluid: section spacing interpolates 375 to 1920; the hero image is stepped (3:2 at 1024 up, 4:3 below, one art-directed crop from the master). Routine evidence: screenshots at the six widths plus 639, 640 and 901; the 320 px reflow passes with the nav's collapsed menu.

### Tallyboard (fictional)

Container queries on the DataGrid's cells (the cell layout changes at container widths 480 and 720, not the viewport's breakpoints). Touch: the row-selection checkboxes at 44 px, hover styles under `hover: hover`. A sticky table header fails WCAG 2.4.11 at 375 (it covers a focused cell); fixed with `scroll-padding-top` matching the header height and the finding routed to accessibility-audit's report as verified.

## Quality criteria

- Every breakpoint carries its content reason; none are device myths.
- Fluid values come from token endpoints; structural changes happen at real breakpoints only.
- The recomposition table covers every page type at every width range, with reading order stated.
- Container-driven components named with their container breakpoints, distinct from the page's.
- Image `sizes` match the grid's real columns; art-directed ranges match the page's breakpoints.
- Touch targets at 44 px minimum; hover guarded; sticky elements respect focus.
- The routine's evidence names every width opened, including the breakpoint edges.

## Common failure modes

| Failure | Correction |
| :- | :- |
| Framework default breakpoints kept by habit | The content audit decides; record each one's reason |
| Interpolating a column count | Values fluid, structures stepped; a column is a structure |
| `sizes` copied from a template | Read them off the grid's real column widths |
| Hover states stuck on touch | `@media (hover: hover)` guards |
| Only the six widths tested, never the edges | The routine includes breakpoint edges plus or minus 1 px |
| Mobile reading order left to chance | The recomposition table states it per page type |

## Final verification checklist

- [ ] Breakpoint table complete with content reasons; snapping recorded.
- [ ] Fluid rules token-backed; recomposition table per page type with reading order.
- [ ] Container-driven components and their breakpoints recorded.
- [ ] Image `sizes` and art-direction ranges match the grid and breakpoints.
- [ ] Touch targets, hover guards, sticky behaviour and safe areas checked.
- [ ] The six-viewport routine run with edge widths; evidence paths recorded.
- [ ] `DESIGN.md` responsive notes current; findings routed to visual-qa or the audit.

## Reference files

- `references/breakpoints-and-recomposition.md`: read when choosing breakpoints or writing recomposition decisions. The content audit, the snapping rule, recomposition tables, container queries.
- `references/touch-and-pointer.md`: read when setting touch behaviour. Targets, hover guards, sticky elements, safe areas, zoom and reflow checks.
- `references/test-routine.md`: read before claiming any page holds at width. The six-viewport routine, the edge widths, the evidence format.
