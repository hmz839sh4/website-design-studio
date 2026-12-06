# Layout CSS patterns

Read this when composing a page frame or a section (method steps 2 and 3). It is the pattern library: copy a pattern, then change it until it expresses the direction. Token names (`--gutter`, `--space-m`, `--step-3`) are placeholders; use the project's names from `tokens.json`. Breakpoint values are placeholders too; `responsive-design` owns them.

## 1. Layer order

```css
@layer reset, tokens, base, layout, components, utilities;

@layer base {
  :where(h1, h2, h3) { text-wrap: balance; }
  :where(p, li, figcaption) { text-wrap: pretty; }
}
```

- The first `@layer` statement fixes the order. A later layer beats an earlier one whatever the specificity [established].
- Unlayered CSS beats every layer. In a Tailwind project an unlayered rule therefore beats every utility. Tailwind declares its own layers; check the installed version's docs and put composition CSS in its components layer.
- `!important` inverts layer order. Do not use it to win a fight; move the rule to the right layer.

## 2. Page frame with named lines

Sections place themselves on names. Breakpoints change the tracks, never the placement rules.

```css
@layer layout {
  .page {
    display: grid;
    grid-template-columns:
      [full-start] var(--gutter)
      [wide-start text-start] minmax(0, 1fr)
      [text-end wide-end] var(--gutter) [full-end];
    row-gap: var(--space-xl);
  }
  .page > * { grid-column: text; }
  .page > .wide { grid-column: wide; }
  .page > .full { grid-column: full; }

  @media (min-width: 64em) {
    .page {
      --frame: min(74rem, 100% - 2 * var(--gutter));
      grid-template-columns:
        [full-start] minmax(var(--gutter), 1fr)
        [wide-start] calc(var(--frame) * 0.19)
        [text-start] calc(var(--frame) * 0.51)
        [text-end] calc(var(--frame) * 0.3)
        [wide-end] minmax(var(--gutter), 1fr) [full-end];
    }
  }
}
```

- A pair of lines named `x-start` and `x-end` creates the area `x`, so `grid-column: text` works [established].
- Why fractions of a frame and not `minmax(0, 14rem)` tracks: capped tracks share free space equally until each hits its cap, so below the full frame the narrow track fills first and the text column is squeezed. Proportional tracks keep the composition's ratios at every width.
- `minmax(0, 1fr)`, not `1fr`: a bare `1fr` has an automatic minimum and a long word or a wide image will push the track past the viewport.

A band that bleeds to the edges while its content stays on the frame:

```css
.band {
  grid-column: full;
  display: grid;
  grid-template-columns: subgrid;
  padding-block: var(--space-2xl);
  background: var(--color-surface-alt);
}
.band > * { grid-column: text; }
```

The parent's line names pass into the subgrid, so children of the band still use `text`, `wide` and `full`.

## 3. Named areas for a section

The area map is the layout, readable at a glance. Change the map per breakpoint; leave the children alone.

```css
.intro {
  display: grid;
  gap: var(--space-m) var(--space-l);
  grid-template-areas:
    "kicker"
    "title"
    "lede"
    "media";
}
.intro__kicker { grid-area: kicker; }
.intro__title { grid-area: title; }
.intro__lede { grid-area: lede; }
.intro__media { grid-area: media; }

@media (min-width: 48em) {
  .intro {
    grid-template-columns: 5fr 7fr;
    grid-template-rows: auto auto auto 1fr;
    grid-template-areas:
      "kicker media"
      "title  media"
      "lede   media"
      ".      media";
  }
}
```

Keep the DOM in reading order. Areas may move a block sideways; they must not make focus order differ from visual order.

## 4. Subgrid

Use it when rows or columns of separate blocks must line up. Two cases cover most needs.

Rows aligned across browsable cards (titles, text and footers share baselines across a row of cards):

```css
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(18rem, 100%), 1fr));
  gap: var(--space-l);
}
.card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  row-gap: var(--space-s);
}
```

- `span 3` must equal the number of parts in the card. There is no implicit grid in a subgridded dimension: a fourth part would be forced into the last track.
- The subgrid inherits the parent's gap unless it sets its own, as here.
- `min(18rem, 100%)` stops the minimum from overflowing a narrow container.

Columns shared by rows of a list or specification: see the `dl` example in SKILL.md (worked example 2).

## 5. Fluid and container-relative sizing

Fluid tokens (`--step-*`, `--space-*`) come from the design system as `clamp()` values; `responsive-design` owns the maths. For a component that appears in slots of different widths, size it against its container, not the viewport:

```css
.pull { container-type: inline-size; }
.pull__quote {
  font-size: clamp(var(--step-1), 0.9rem + 3.2cqi, var(--step-4));
  line-height: 1.15;
}
```

- `1cqi` is 1% of the query container's inline size. The element that declares `container-type` cannot use its own size; the units resolve on its descendants.
- Keep a `rem` term in the preferred value so the text still responds to user font settings.

## 6. Media: ratio and focal point

```css
.plate {
  inline-size: 100%;
  block-size: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: var(--focus-x, 50%) var(--focus-y, 50%);
}
```

Set the focal point per image from `imagery.md`, inline: `style="--focus-x: 30%; --focus-y: 20%"`. Keep the `width` and `height` attributes on the `img` so space is reserved before CSS loads. A crop that changes shape between breakpoints is art direction: `responsive-design` covers the markup.

## 7. Rhythm and logical properties

Vertical rhythm belongs to the parent, not to margins scattered on children:

```css
.flow > * + * { margin-block-start: var(--flow, var(--space-m)); }
.flow > :is(h2, h3) { --flow: var(--space-xl); }
.flow > :is(h2, h3) + * { --flow: var(--space-s); }
```

Write logical properties throughout: `margin-inline`, `padding-block`, `inset-inline-start`, `border-block-end`, `inline-size`, `text-align: start`. The layout then survives a right-to-left translation without a second stylesheet.

## 8. Text wrapping and measure

```css
h1, h2 { text-wrap: balance; }
p { text-wrap: pretty; }
.lede { max-inline-size: 38ch; }
.keep { white-space: nowrap; }
.url { overflow-wrap: anywhere; }
```

- `balance` works on short blocks only: six lines or fewer in Chromium, ten or fewer in Firefox (MDN). Use it for headings, captions and pull quotes.
- `pretty` costs layout time; use it on body copy, not on everything.
- Both are enhancements. A headline must still fit when they are ignored: check the 375 and 390 screenshots.
- `hyphens: auto` needs a correct `lang` attribute. In copy, bind a number to its unit with a non-breaking space.

## 9. `:has()` for content-aware layout

```css
figure:has(figcaption) { display: grid; row-gap: var(--space-xs); }
.section:has(> .media:first-child) { padding-block-start: 0; }
.field:has([aria-invalid="true"]) .field__label { color: var(--color-danger); }
.grid:has(> :nth-child(5)) { grid-template-columns: repeat(3, minmax(0, 1fr)); }
```

The last rule is a quantity query: it applies when there are five or more children. Use `:has()` to let content decide the layout instead of adding modifier classes by hand.

## 10. `color-mix()` for derived tones

```css
.rule { border-block-start: 1px solid color-mix(in oklab, var(--color-ink) 16%, transparent); }
.row:hover { background: color-mix(in oklab, var(--color-accent) 6%, var(--color-surface)); }
```

Derive hairlines and tints from two tokens so they stay on palette. If a derived value is used more than once it should be a token: raise a request with `design-tokens-and-theming`.

## 11. Browser support

Status as shown on MDN in December 2026. Check MDN or caniuse again for anything in the lower rows, for any feature not listed, and whenever the brief names older browsers.

| Feature | Status | Use |
| :- | :- | :- |
| Grid lines and areas, `clamp()`, `min()`, `max()`, `aspect-ratio`, logical properties, cascade layers | Widely available | Freely |
| Subgrid | Widely available (across browsers since September 2023) | Freely |
| Container queries and container units | Widely available (since February 2023) | Freely |
| `:has()`, `color-mix()` | Widely available | Freely; confirm for old-browser briefs |
| `text-wrap: balance` and `pretty` | Newly available; support differs by value | Enhancement only, never needed for fit |
| `text-box-trim` | Newly available in 2026 | Inside `@supports`, untrimmed layout must be acceptable |
| `field-sizing`, `scrollbar-gutter` | Newly available | Enhancement only |

Rule: a feature in the lower rows may improve the page, but the page must be correct without it.
