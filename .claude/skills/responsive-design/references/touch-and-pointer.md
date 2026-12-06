# Touch and pointer

Read when setting touch behaviour (Method step 7) or when a touch complaint arrives.

## Targets

- 44 by 44 CSS px minimum for primary touch targets [convention, mobile platform guidance; WCAG 2.5.8 sets a 24 px floor the studio treats as a minimum's minimum]. Links inside dense text get their line-height's worth of target height where possible.
- Spacing between targets: 8 px minimum, so a thumb's miss does not hit the neighbour.
- The visible target and the touch target can differ: a 24 px icon inside a 44 px padding box is honest design; a 44 px box around a 12 px icon nobody can see is a trap [studio opinion].

## Hover

- Hover styles (colour shifts, reveals, menus) sit inside `@media (hover: hover)` and its companion `@media (hover: none)` alternative [established CSS, the standard guard].
- Touch alternatives are designed, not hoped for: what hover revealed (a tooltip, a card's actions) is available on tap or always visible on touch.
- `:active` states provide the touch feedback hover provided on pointer: the press state from micro-interactions covers it.
- Sticky hover (the style surviving a tap into the next page) is the classic symptom of an unguarded hover rule; the routine's screenshots on a touch profile catch it.

## Sticky elements and overlays

- A sticky header, footer bar or chat widget must not cover a focused control (WCAG 2.4.11 [established]): test by tabbing through a page with the bar stuck.
- `scroll-padding-top` (or the layout's equivalent) matches the sticky bar's height so anchored jumps do not land underneath it [convention].
- Overlays trap scroll and focus by contract (component-architecture's dialog contract); this skill checks the page-level consequences at 375, where a full-height overlay plus a keyboard is most likely to lose content.

## Safe areas and notches

- Where the brief includes notched devices: `env(safe-area-inset-*)` padding on full-bleed sections and fixed bars; tested on real hardware when any is available, since emulators approximate [convention].
- Full-bleed media respects the inset; text never sits closer than the safe inset to a curved corner.

## Zoom and reflow

Two checks the accessibility audit also measures, fixed here when they are layout's fault:

- **200 percent zoom** at 1440: no clipped or overlapping content; the fluid values should carry most of it, and a hard break here means a stepped value where a fluid one belongs.
- **320 px reflow** (WCAG 1.4.10): no two-dimensional scrolling; the nav's collapsed pattern, the tables' reduction strategy (stacked rows or a scroll container with the first column pinned) and the grids' single-column behaviour are the usual fixes [established].

## Input modes and keyboards

Mobile keyboards follow the field's `type` and `inputmode` (conversion-rate-design's Part A table); this skill's duty is that the page does not zoom-jump on focus: inputs sized at 16 px or larger avoid the iOS focus zoom [convention, long-standing Safari behaviour]; a smaller input font is a defect here, not a typography choice.

## What is not decided here

Motion of press and hover states (micro-interactions); a component's focus contract (component-architecture); the measured audit of any of this on the built site (accessibility-audit, which re-runs these checks against the criteria). This file sets the page-level behaviour; the components implement it and the audit verifies it.
