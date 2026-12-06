# Breakpoints and recomposition

Read when choosing breakpoints (Method steps 1 to 2) or writing the recomposition table (steps 4 to 5).

## The content audit

Per page type, take the widest real content block and narrow a browser window until it stops working:

| Signal at a width | The content that broke |
| :- | :- |
| A column falls under about 260 px and text wraps badly | The grid's column count |
| Two labels collide or truncate | A component's minimum width |
| The measure passes about 90 characters | The text column |
| An image's subject clips at the crop | The art-directed crop |

That width is a candidate. Two or three candidates are normal; four or more usually means the layout is fighting the content, and the grid (graphic-design) or the wireframe is at fault before the breakpoints are [studio opinion].

## Snapping to the studio widths

- A candidate within about 60 px of a studio width (375, 390, 768, 1024, 1440, 1920) snaps to it; the reason column keeps the content's words, not the snapped number [studio opinion].
- A candidate between studio widths stays where it is: 640 is a legitimate breakpoint when 639 breaks the journal teaser. The six widths are test checkpoints, not a belief that only six widths exist.
- Fewer breakpoints beat more: every extra one is a range that must hold and be tested at its edges.

## The recomposition table

Per page type, one row per range, in `DESIGN.md`:

```
Room detail
| 375 to 767  | single column; nav collapsed; hero 4:3; gallery stacks 1 up;
|             | enquiry form below the room copy; reading order: gallery,
|             | room description, price, form |
| 768 to 1023 | single column, wider measure; gallery 2 up; sticky price bar |
| 1024 up     | two column (copy and form); gallery 3 up; hero 3:2 |
```

Rules:

- Reading order is stated, not inherited. CSS order and DOM order are both written decisions; a phone visitor's experience is designed [studio opinion].
- Each range's row includes what the sticky elements do and what the nav pattern is; those are the two most forgotten recompositions.
- Ranges are written as breakpoints, not as "mobile, tablet, desktop": device words age, widths do not [studio opinion].

## Container queries

- Use where the container's width decides the layout: cards in a grid (the card is narrow in a 3-column row, wide in a 1-column one), sidebar content, feature spreads that appear at different spans.
- Container breakpoints are the component's own, kept in its spec (component-architecture's entry) and distinct from the page's; the two sets never get merged into one list [studio opinion].
- The container's units: `cqw`, `cqh` where a component truly scales with its box (a hero's padding, an aspect-locked figure); typography's measure stays in `ch` on the text column itself.
- Fallback where a container query is not supported is not written by hand: all current engines support them [established]; a project supporting legacy engines states that in the brief and the component's spec records the degraded layout instead.

## Fluid values and structures

The dividing test, applied per property:

| Property | Verdict | Why |
| :- | :- | :- |
| Gutter, section spacing, hero padding | Fluid (clamp from token endpoints) | A value serving both anchors |
| Column count, nav pattern, orientation | Stepped at a real breakpoint | A structure that recomposes |
| Font sizes | Fluid (typography-mastery's scale) | The scale already interpolates |
| Image ratio with an art-directed crop | Stepped (`<picture>` at the breakpoints) | A different file, not a value |

Fluid ranges always name their anchors (375 to 1920 by default) and their endpoints' tokens; a clamp written from raw numbers is a defect found by the token searches [studio rule].
