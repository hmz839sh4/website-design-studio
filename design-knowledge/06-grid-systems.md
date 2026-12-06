# Grid systems

Why the grid rules across the skills hold: columns, gutters, margins, and what a grid is actually for.

## A grid is a consistency machine, not a cage

A grid's job is not to make pages look gridded; it is to make placement decisions once, so every page inherits them [convention, the founding premise of grid systems since Müller-Brockmann]. Alignment is the reader's cheapest cue: elements that share an edge read as related before anything is read (Gestalt continuity [established]). A site without a shared grid asks the reader to re-learn its structure on every page; a site with one stops spending attention on structure and spends it on content [studio opinion].

The cage fear is misplaced: a grid constrains the edges, not the content. An editorial spread on a strict 12-column grid can still break a photograph across five columns, because breaking the rule on a rule's foundation reads as intent, while breaking it in a void reads as error [studio opinion].

## Why 12 columns

Twelve divides by two, three, four and six, so the same grid serves halves, thirds, quarters and sixths without a new grid per section [convention, the common web practice]. Fewer columns (six, eight) suit sparse sites where the extra flexibility would only invite clutter; more than twelve buys nothing at marketing widths [studio opinion].

## Margins, gutters and the measure

The three numbers that define a grid: the margin (the frame), the gutter (the gap between columns), and the content width the two leave. The content width is not free: comfortable reading sits at roughly 45 to 75 characters per line, with 66 the long-standing ideal [convention, typographic practice; Bringhurst]. At body sizes that is a measure near 600 to 700 px. A 12-column grid that spans 1,440 px does not ask text to span 1,440 px; text occupies a subset of columns and the rest is structure [studio rule].

Gutters scale with the grid but keep one value across the page: two gap values in one layout is two layouts [studio opinion]. Subgrid (CSS) lets nested components align to the page's grid without copying its numbers, which is the mechanical fix for the classic drift where a card grid and a text column almost, but do not quite, align [established capability, CSS Grid Layout Module Level 2].

## Baseline and vertical rhythm

Horizontal consistency is the grid; vertical consistency is the spacing scale (see `05-spacing-systems.md`). The two meet in the line: when body text, captions and labels sit on a shared rhythm, the page reads as one system even where layouts differ [convention]. The studio does not force a strict baseline grid on the web: line heights vary with role, and pretending otherwise produces clipped descenders and padded labels [studio opinion]. Rhythm by spacing tokens, not by pixel-perfect baselines.

## When to leave the grid

Three honest cases [studio opinion]: full-bleed moments (a photograph or a dark band) that use the margin as their frame; intentional asymmetry that still starts and ends on grid lines; and dense app surfaces, where a component grid (the UI's own columns) replaces the editorial one. What is never honest: an element that is 12 px off a grid line, because that reads as a mistake, not a choice.

## The studio's defaults

Decided once per project in `04-design-system/`, recorded in DESIGN.md: the column count, the gutter token, the margin scale per breakpoint, and the measure the body text targets. Pages consume those values; a page that invents its own grid is the governance event, not the convenience [studio rule].
