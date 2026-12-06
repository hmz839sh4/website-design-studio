# Responsive design

The reasoning behind the studio's breakpoint and recomposition rules: why widths are chosen from content, why layouts re-compose instead of squashing, and what each viewport owes the reader.

## The page adapts, the reader does not

A layout that only works at 1,440 px asks every other device to adapt to it, and readers will not: they zoom, they scroll sideways, or they leave. Responsive design inverts the demand [established premise since the fluid-web and responsive-web-design era]. The failure the studio refuses is the squashed desktop: a four-column marketing row at 375 px, columns two characters wide, is not a responsive layout, it is a desktop layout smuggled onto a phone [studio rule].

## Breakpoints come from content, not devices

A breakpoint exists where the content breaks, not where a popular phone sits: the width at which the line measure passes roughly 75 characters, at which two side-by-side columns fall under their comfortable minimums, at which the navigation no longer fits [studio opinion; the content-driven practice]. Device widths (375, 390, 768, 1024, 1440, 1920) are the test points, not the design points: the design is fluid between them, so it holds at widths nobody markets [studio rule].

Fluid values are the mechanism: type and space that scale with the viewport (`clamp`, container-relative units) keep the composition proportionate without a breakpoint per width [established capability]. Breakpoints then handle the genuine changes of structure: the column that becomes a stack, the navigation that becomes a drawer.

## Recompose, do not squash

At each structural change the layout is re-composed for that width's reading conditions [studio rule]: the hero that carried image right, text left re-forms as image, then text, with the text's measure restored; the multi-column feature row becomes a scrollable sequence or a stack, whichever the content supports; the sidebar merges above or below, in an order the reader can predict.

## What each width owes the reader

Phone widths (375, 390): one readable column, thumb-reachable primary actions, hover-only affordances given a touch path, and inputs that do not zoom the page (font-size 16 px or larger on iOS [established behaviour]). Tablet (768): two comfortable columns or one generous one, but not a shrunken desktop. Laptop (1024, 1440): the full composition, with the measure still held near its ideal; width beyond the measure is margin, not stretched text [studio rule]. Large (1920): the same composition in a larger frame; four columns of stretched body text is the classic large-screen failure.

## Touch and pointer are different instruments

Hover is a pointer luxury; what hover reveals, touch needs another path to (the studio rule, in `05-spacing-systems.md`). Targets at 44 px minimum, spaced, because the thumb is blunt [convention, mobile platform guidance]. Pointer-precise controls can stay compact; the same control in a touch context grows.

## The verification

Six widths, real screenshots, every page: `tools/qa/run-qa.mjs` runs them and the visual-qa skill reads each for defects. A responsive claim without those screenshots is an assertion, and the studio does not ship assertions [studio rule].
