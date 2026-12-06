# Scales and rhythm

Read when building the type scale (Method step 5) or fixing rhythm (step 6). Holds the thresholds and how to read the script's output. The maths of the fluid formula lives in the script header; this file never restates it by hand.

## The scale

Anchors are the studio's narrowest and widest widths, 375 and 1920 px. Between them every step interpolates linearly inside a `clamp()`; the script writes the CSS and prints the size at each of the six widths.

- **Body minimum.** 17 px for reading sites, 16 px for dense interfaces, 18 to 20 px only for large-format editorial display sections [studio opinion].
- **Ratio.** 1.2 (minor third) where the interface dominates; 1.25 (major third) for marketing sites; 1.333 (perfect fourth) only when the brief asks for display drama and the page has room for it [studio opinion]. A wider ratio makes a page feel designed and shouty; a narrower one feels quiet and samey.
- **Steps.** -1 to 6 covers everything a marketing site needs. -1 is captions and fine print; 0 is body; 1 to 2 subheads; 3 to 5 section and page titles; 6 only a hero statement.
- **Per-step growth.** When the wide-end size of a step is more than 2.5 times its narrow-end size, browser zoom may not be able to double the text (WCAG 2.2 SC 1.4.4 [established]). The script flags it. Fix by narrowing the step's range or by splitting the role across two steps, then re-test zoom by hand.
- **Reversal.** A step that shrinks as the viewport widens (max below min) is flagged by the script; it is almost always a typo, not a design choice.

Reading the output table: the `375 | 390 | 768 | 1024 | 1440 | 1920` columns are the sizes a reader actually gets; a step that renders identically from 768 up has too small a slope and should be widened or made fixed [studio opinion].

## Measure

The measure is the line length in characters, set with `max-width` in `ch` on the container, not the font.

- Body: 45 to 75 characters, aiming near 60 [convention; the range is Bringhurst's].
- Display and headings: 20 to 40 characters; a headline wrapping to more than three lines at 375 needs a shorter headline or a smaller step [studio opinion].
- Captions and side notes: 30 to 45 characters.
- Dense interface columns (tables, cards): measure gives way to the grid; check readability at 375 instead.

Check the measure on the project's longest real paragraph at 375 and 1440, not on filler text.

## Leading

Line height, unitless so it scales with the step.

| Role | Line height | Notes |
| :- | :- | :- |
| Body | 1.4 to 1.6 | 1.55 is the studio default for reading text [studio opinion] |
| Subheads (steps 1 to 2) | 1.3 to 1.4 | |
| Display (steps 3 to 6) | 1.1 to 1.25 | The bigger the step, the tighter the leading |
| All-caps labels | 1.4 | Capitals read crowded at 1.1 |
| Captions, fine print | 1.4 to 1.5 | Never inherit body leading here |

Two hard checks: WCAG 2.2 SC 1.4.12 requires line height at least 1.5 times the font size to survive the spacing overrides [established], so body copy set below 1.4 fails the audit unless it is a deliberate interface label recorded as such; and a face with tall vertical metrics (many humanist serifs) needs the upper end of each range.

## Tracking

Letter spacing, written in `em` so it follows the size.

- Body: 0. Neutral faces are spaced for text; do not add [convention].
- Display (steps 3 to 6): -0.01 to -0.02 em; the larger the size, the more the counters can close up.
- All-caps labels: +0.05 to +0.1 em, plus the leading change above [convention].
- Numbers in tables: tracking 0; alignment comes from `tnum`, never from spacing.
- Never track a serif body face looser than 0: it was drawn for its default [studio opinion].

## Hierarchy through type alone

With colour removed, these four levers are everything: size (the scale), weight (400, 500, 600 from the variable axis), case (sentence, caps labels), and space (the margins and gaps owned by the spacing system, not this file). Count levels honestly: a level is any visible change of size or weight. Four levels above body on a marketing page, two on a dense interface page [studio opinion]. If a fifth is wanted, something is a component, not typography.

Fake small caps (uppercase at a smaller size) are banned; use the font's `smcp` feature when `font-inspect.mjs` lists it, or choose a face that has real small caps [convention].
