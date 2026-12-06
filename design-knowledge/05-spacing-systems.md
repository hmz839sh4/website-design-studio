# Spacing systems

Why the spacing rules across the skills hold: tokens, rhythm, and the numbers nobody should invent per page.

## Why spacing is a scale

Spacing communicates grouping before anything else is read: things close together belong together (Gestalt proximity, one of the most robust findings in perception [established]). A spacing scale (multiples of a base unit, commonly 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96) gives that signal a consistent vocabulary: a 24 gap always means the same group boundary, so the reader learns the site's grammar once [convention, the 4 px grid's long practice].

The inverse is the argument: per-page spacing values teach the reader a different grammar on every page, and grouping signals become noise [studio opinion]. This is why the studio treats an un-tokenised gap as a defect (design-tokens-and-theming's enforcement searches), not a preference.

## Why the section rhythm alternates

Uniform section spacing puts readers into a trance: every screen the same beat. Alternating tighter and more open sections gives the scroll a breath pattern that carries attention through long pages [studio opinion; the macro-rhythm habit of editorial design]. The alternation is tokenised too: the same two or three section tokens used in a deliberate order, not new values per page.

## Why density is a stance

A luxury brand buys space (generous insets, short measures, one thing per screen); a data product spends it (dense tables, compact controls). The stance is decided once in the art direction and stated in numbers (the inset and stack tokens), because a site that is sometimes airy and sometimes dense reads as two teams who never met [studio opinion].

## Why components own inset, pages own stack

A component's internal spacing (its padding, its gaps) belongs to its spec: it ships with the component and stays right wherever the component goes. A page's structural spacing (section gaps, column gutters) belongs to the layout. Mixing the two is the classic leak: a page nudging a component's internals per use breaks the component for every other use [studio opinion].

## Why touch spacing is bigger than optical spacing

A gap that reads as tight at mouse precision is unusable at thumb precision: the finger is a blunt instrument. Targets at 44 px with 8 px between them exist because of the physics of the thumb, not a visual preference [convention, mobile platform guidance]. Hover-revealed controls that only exist at pointer precision break the same rule from the other side: what hover reveals, touch must have another way to reach [studio rule].

## The numbers people should stop inventing

- Section space above the fold and below it: tokens, not taste, per section.
- Card padding: the component spec's inset token.
- Form field gaps: one value for the whole form (conversion-rate-design's layout rules).
- Icon-to-label gaps: one token, used everywhere, so pairs stop drifting.

Every one of these appears in a spec; when a page needs a new value, the governance question is whether a token should exist, not whether this page can have a one-off [studio rule].
