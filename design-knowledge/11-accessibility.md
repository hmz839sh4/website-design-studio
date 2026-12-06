# Accessibility

Why each WCAG 2.2 AA criterion exists and whom it serves. The accessibility-audit skill runs the checks; this document is the reason behind them, so a finding can be explained to a client rather than merely cited.

## Whom the criteria serve

- **People who do not use a mouse.** Keyboard-only operation is the base case; if it works by keyboard it usually works with switch devices and voice control [established].
- **People who magnify or read large text.** Reflow at 320 CSS px and 200% zoom are their everyday conditions; a fixed-width layout fails both [established].
- **People who do not distinguish colour alone.** Colour carries meaning only when paired with text, shape or position; about 1 in 12 men and 1 in 200 women have a colour vision deficiency [established].
- **People who use screen readers.** Semantics are the interface: a heading level skipped, a button built from a div, a label unconnected to its field are not stylistic issues but missing structure [established].
- **People with vestibular disorders and motion sensitivity.** Parallax, auto-playing carousels and scale animations can cause nausea; reduced-motion support is a health accommodation, not a preference [established].
- **People with cognitive and memory loads.** Consistent help placement, no forced re-entry of known information, and login without a puzzle: the 2.2 additions mostly serve this group [established].

## The numbers that recur

- **Text contrast 4.5:1**, large text (24px regular, 18.66px bold and up) 3:1 [established, WCAG 1.4.3].
- **Non-text contrast 3:1** for icons, input borders and focus indicators [established, WCAG 1.4.11].
- **Target size 24 by 24 CSS px** minimum, with spacing exceptions; 44 by 44 is the comfortable studio target on touch [established for the criterion, studio opinion for the 44 target].
- **Reflow to 320 CSS px** without two-directional scrolling [established, WCAG 1.4.10].
- **Focus visible and not obscured** by sticky headers or footers [established, WCAG 2.4.7 and 2.4.11].

## What the studio refuses to argue about

Contrast mathematics are not a matter of taste: a pair passes or it does not, the colour-theory skill's matrix records the answer, and a failure is fixed rather than defended [studio rule]. A WCAG pass also does not certify usability: the criteria are a floor, and the manual protocol (keyboard order, screen reader announcements, zoom and reflow on real content) is what catches what the automated pass cannot, roughly 30 to 40 percent of criteria are machine-checkable at all [established].

## What good looks like beyond the pass

The visible focus indicator, the form error that names its field, the heading order that mirrors the content order, the motion that stops when the system asks it to: these read as quality to everyone, not as accommodation for a few. Accessibility done early is design; done late it is remediation, and remediation costs more of the same result [studio opinion].
