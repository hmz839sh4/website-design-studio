---
name: graphic-design
description: Builds the graphic language: page grid construction, alignment and scale contrast, focal points, shape and line vocabulary, iconography and illustration system rules, pattern and texture, and SVG production standards. Use when writing or revising the graphic-language spec, designing a page composition, or drawing icons.
---

# Graphic design

Turns the art direction's visual stance into the studio's graphic language: the grid pages are built on, the composition craft that arranges them, the shapes, lines, icons and illustration rules that mark this brand's surfaces, written as `04-design-system/graphic-language.md`. This is the layer a reader feels as "the look" before they read a word.

Four rules matter most:

1. The grid is a system, not a habit: column count, gutters and margins are decided once, from the content, and every page uses them [studio opinion].
2. One graphic idea carries the brand. Shapes, line weights, corner radii and textures all derive from the art direction's single idea; each extra device dilutes it [studio opinion].
3. Icons are a system: one grid, one stroke, one set of metaphors. A borrowed icon pack inside a drawn set is visible from across the room.
4. Restraint reads as confidence: decoration that does not carry meaning is removed, and the space it left is the design [studio opinion].

## Responsibility

Owns composition craft and the graphic language: grid construction, alignment, scale contrast, focal points, figure and ground, shape and line vocabulary, iconography and illustration system rules, pattern and texture, and SVG production standards.

Not this skill: typefaces and the type scale (typography-mastery); colour values and pairs (colour-theory); photography and image treatment (photography-and-imagery); the component inventory and its states (design-system-builder, component-architecture); long-form article grids (editorial-design); page narrative and section order (visual-storytelling); motion (motion-design).

Why composition works as it does: `design-knowledge/06-grid-systems.md` and `07-layout-composition.md`.

## When to use

- Phase 4, once `art-direction.md` is approved and `typography.md` and `colour.md` exist: write the whole spec.
- A new page type the grid does not cover.
- Icons or illustration enter the project, from anywhere.
- Critique calls a page generic, busy or unaligned.

## When not to use

- Concept routes in phase 3 (art-direction holds the visual idea; this skill specifies it after the choice).
- Component behaviour and states (component-architecture).
- A landing page's persuasion structure (landing-page-optimisation; the grid serves it, not the reverse).
- Photography art direction (photography-and-imagery).

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): `03-creative-direction/art-direction.md` (the chosen territory's layout and shape stance), `04-design-system/typography.md` and `colour.md` (the systems this one composes with), and the content plan or wireframes that say what pages exist.

Produces:

- `04-design-system/graphic-language.md`: the grid with its numbers, the composition rules, the shape and line vocabulary, the icon system with its metaphors, the illustration rules, the pattern and texture decisions, and the SVG production standard. The visual-designer writes it with the art-director.
- Icon SVGs when drawn, in `assets/icons/` as sources, with production copies at the path the stack records.

## Method

### 1. Extract the graphic idea

From `art-direction.md`, name the single idea in one sentence ("everything sits on a horizon line; the rule is the brand"). Every decision below is tested against that sentence; a device that fits no clause of it is out. Done when the sentence and three or four derived principles head the spec.

### 2. Build the grid

From the content, not from a template: count the distinct page shapes the wireframes show (text page, split page, gallery, table). Then the numbers:

| Width | Margin | Columns | Gutter |
| :- | -: | -: | :- |
| 375 | 20 | 4 | 16 |
| 768 | 32 | 8 | 20 |
| 1024 | 48 | 12 | 24 |
| 1440 and 1920 | 80 (max content 1320 to 1440) | 12 | 24 |

Starting values, adjusted until the wireframes' real content fits without straddling; a grid that fights the content is rebuilt before any page is styled [studio opinion]. Record: columns per width, gutter, margin, the max content width at 1920, and which spans are legal (6, 6+6, 4+8, and so on). No page invents a span outside the list.

### 3. Write the composition rules

In `references/composition.md`, with thresholds: alignment (one left edge per section; centred text only for short display moments), scale contrast (adjacent elements differ by at least one type step or a 2:1 size ratio, or they read as an accident [convention]), focal points (one per viewport at 375 [studio opinion]), figure and ground (what sits on what, and which layer recedes), and whitespace rules (section space is a named spacing token, never eyeballed). A rule without a number is a hope; give each one its threshold.

### 4. Fix the shape and line vocabulary

The brand's raw marks: rule lines (weights and where each is legal), corner radii (one scale, from the art direction's softness), shapes (the one or two silhouettes the brand uses), dividers and texture. In `references/shape-and-texture.md`. The test for each: it appears in at least two places or it is not vocabulary [studio opinion].

### 5. Specify the icon system

In `references/iconography.md`: the drawing grid (24 px viewBox), the stroke (one weight, 1.5 or 2 px at 24), the corner and cap rules, the size steps the interface may use (16, 20, 24; anything larger is illustration), and the metaphor list for the project's real concepts (book, search, filter, checkout). Draw or commission every icon to the system; when a licensed pack is used instead, use one pack, record its licence in the spec, and re-draw the icons that read off-brand.

### 6. Set the illustration rules

If the art direction includes illustration: the style's rules (line or flat or textured), the palette slice it may use (from `colour.md`), the compositions it may use (from the shape vocabulary), what it never does (no stock clip art, no mixed styles), and the human representation rules (avoid stereotype and caricature; if figures appear, they are drawn with the same care as the brand's people are photographed [studio opinion]). A project with no illustration says so in the spec and moves on.

### 7. Set the SVG production standard

In `references/iconography.md`: viewBox 24, `fill="none"` and `stroke="currentColor"` for line icons, no inline width or height attributes, no presentational attributes the tokens do not own, `aria-hidden="true"` when the icon sits inside a named control, and a `<title>` only when the SVG is content. Optimised with the current standard tool (check SVGO's docs for the installed version) before it enters `assets/icons/`.

### 8. Write the spec

`04-design-system/graphic-language.md`, sections in this order: the graphic idea and principles, the grid table with the legal spans, composition rules, shape and line vocabulary, icon system, illustration rules, pattern and texture, the SVG standard, and the verification evidence. Every rule with its threshold.

### 9. Verify

Greybox the grid on one real page per shape at the six widths (`05-wireframes/wireframes/`, served with `node tools/qa/serve.mjs <dir>`): every element on a column edge, gutters even, no orphaned spans at 375. Every icon at 16 and 24 against both surfaces, and at 200 percent zoom. Record what was checked; delete the greyboxes when the spec is written unless wireframing wants them.

## Worked examples

### Saltmarsh House (fictional)

Idea: "a country house's printed ephemera: everything sits on a hairline rule." Grid: 4 columns at 375 growing to 12 at 1024, max content 1320. Vocabulary: hairline rules (1 px, the line colour), one radius (2 px, only on controls), no drop shadows (elevation by rule lines instead [studio opinion]). Icons: 24 px grid, 1.5 px stroke, drawn in-house, eleven metaphors listed in the spec. Illustration: none; texture: one paper grain used only on the journal index header. Evidence: greybox of the rooms page checked at six widths; every element on a column edge.

### Tallyboard (fictional)

Idea: "the spreadsheet as a made object": squared corners (radius 0), 1 px lines everywhere, one accent. Grid dense: 4 columns at 375 with 12 px gutters, margins 16. Icons: Lucide (ISC licence, recorded), re-drawn filter and budget icons to match the 2 px stroke. Illustration: empty-state line drawings only, in the two-line palette slice. Evidence: icon sheet checked at 16 and 24 on both surfaces at 200 percent zoom.

## Quality criteria

- The graphic idea is one sentence, and every device in the spec derives from it.
- The grid is one table with numbers; every wireframe page fits it without invented spans.
- Every composition rule has its threshold; focal point and whitespace rules are measurable.
- Icons share grid, stroke, corners and metaphors; their licence is recorded.
- Illustration rules exist or the spec says the project has none.
- SVGs pass the production standard; nothing carries a hardcoded colour the tokens do not own.
- Greybox evidence at six widths recorded before the spec was finalised.

## Common failure modes

| Failure | Correction |
| :- | :- |
| A grid copied from a template the content does not fit | Rebuild from the wireframes' real page shapes |
| Three corner radii, four line weights | One scale each; vocabulary is repetition |
| Icons from three packs | One system, drawn or licensed whole, re-draw the outliers |
| Decoration on every section | The restraint rule: delete, then keep the space |
| Presentational SVG attributes overriding tokens | Production standard step 7; re-export |
| Centred everything | Alignment rule: one left edge per section; centring for display moments only |

## Final verification checklist

- [ ] Graphic idea sentence and principles head the spec.
- [ ] Grid table complete for all six widths, with legal spans listed.
- [ ] Composition rules each carry a threshold.
- [ ] Shape, line, radius and texture vocabulary listed with legal uses.
- [ ] Icon system specified; metaphors cover the project's real concepts; licence recorded.
- [ ] Illustration rules present, or the project declared illustration-free.
- [ ] SVG production standard stated; sample icons pass it.
- [ ] Greybox evidence at six widths recorded; icons checked at 16 and 24, both surfaces.
- [ ] `graphic-language.md` committed and handed to design-system-builder and component-architecture.

## Reference files

- `references/composition.md`: read when composing a page or writing the composition rules. Alignment, scale contrast, focal points, figure and ground, whitespace thresholds.
- `references/shape-and-texture.md`: read when fixing the shape and line vocabulary or adding texture. Rules, radii, shapes, dividers, pattern and texture restraint.
- `references/iconography.md`: read when drawing, licensing or checking icons, or writing illustration rules. The drawing grid, metaphors, the SVG production standard, illustration boundaries.
