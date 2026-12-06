# Finish checklist

Read this at method step 6, once layout and type fidelity are settled. It lists the small things that separate a finished site from a built one, with the CSS for each. Tick every box or mark it not applicable with a reason. Token names are placeholders for the project's own.

## 1. Optical alignment

- [ ] **Display type aligns by eye, not by box.** A large glyph's side bearing makes a headline look indented against the text below it. Compensate per typeface and check at 1440 by comparing the first stem with the text edge underneath:

  ```css
  .display { margin-inline-start: -0.04em; }
  ```

- [ ] **Space above and below display type is trimmed** so a headline sits on its cap height and baseline, not on its line box:

  ```css
  @supports (text-box: trim-both cap alphabetic) {
    .display { text-box: trim-both cap alphabetic; }
  }
  ```

  `text-box-trim` is newly available (2026 on MDN). The untrimmed layout must still be acceptable.
- [ ] **Hanging punctuation.** A pull quote that opens with a quotation mark hangs the mark outside the text edge: `text-indent: -0.45em`, tuned to the typeface. (`hanging-punctuation` has narrow support: check MDN before using it.)
- [ ] **Icons beside text** are sized in `em` and sit on the text: `inline-size: 1em; block-size: 1em; vertical-align: -0.125em` as a starting value [convention]. Asymmetric icons (a play triangle) are centred by eye, not by box.
- [ ] **Numerals** are tabular in tables, prices and timers; proportional in running text; old-style only where `typography.md` says so.
- [ ] **Near-misses are removed.** An edge that is 2 to 6px off a line reads as a mistake. Zoom into the 1440 screenshot: every edge either sits on a grid line or breaks it by a clear amount.

## 2. Focus states designed for the brand

```css
:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 3px;
}
html { scroll-padding-block-start: calc(var(--header-height, 0px) + var(--space-m)); }

/* On photographs and dark bands: ring, gap and halo */
.on-media :focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
  box-shadow: 0 0 0 6px var(--color-surface);
}
```

- [ ] No `outline: none` without a designed replacement in the same rule.
- [ ] The indicator is an `outline`. A ring made only of `box-shadow` disappears in forced-colours mode [established].
- [ ] It is visible on every background it can land on: at least 3:1 against adjacent colours (WCAG 2.2 SC 1.4.11 Non-text Contrast, AA). Focus must be visible at all (SC 2.4.7, AA).
- [ ] [studio opinion] We build to the stricter measure of SC 2.4.13 Focus Appearance (AAA): an indicator at least as large as a 2px perimeter, with 3:1 between focused and unfocused states.
- [ ] A focused element is never hidden under a sticky header (SC 2.4.11 Focus Not Obscured, AA): the `scroll-padding` rule above.
- [ ] The colour and offset come from the brand: the ring should look designed, not left over.
- [ ] Tab through each template at 375 and 1440 and look at every stop. Emulate forced colours once (Chrome DevTools MCP `emulate`).

## 3. Selection colour

```css
::selection { background: var(--color-selection); color: var(--color-on-selection); }
.band--dark ::selection { background: var(--color-selection-inverse); color: var(--color-on-selection-inverse); }
```

- [ ] Both properties are set, and each pair reaches 4.5:1. Setting only the background can leave the text unreadable.
- [ ] Every surface that changes the text colour has its own pair.

## 4. Links and visited

```css
a {
  color: inherit;
  text-decoration-line: underline;
  text-decoration-thickness: max(1px, 0.06em);
  text-underline-offset: 0.18em;
  text-decoration-color: color-mix(in oklab, currentColor 45%, transparent);
}
a:hover { text-decoration-color: currentColor; }
.prose a:visited { color: var(--color-link-visited); }
[aria-current="page"] { text-decoration-thickness: 0.12em; }
```

- [ ] Links inside running text are identifiable without colour alone (SC 1.4.1 Use of Color, A): keep the underline in prose. Navigation may drop it, because position identifies it.
- [ ] Underline thickness and offset are set in `em` so they scale with the type.
- [ ] Visited styling is a decision, not a default: on for long-form prose and index lists where it helps wayfinding [convention], off for navigation, buttons and cards. `:visited` can change colour properties only [established].
- [ ] Hover, focus, active, visited and current-page states all exist and differ.

## 5. Form controls

```css
:root { accent-color: var(--color-accent); color-scheme: light; }
input, textarea, select, button { font: inherit; color: inherit; }
input, textarea, select {
  min-block-size: 2.75rem;
  padding-inline: var(--space-s);
  border: 1px solid var(--color-control-border);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  font-size: max(1rem, var(--step-0));
}
::placeholder { color: var(--color-ink-muted); opacity: 1; }
:disabled { cursor: not-allowed; opacity: 0.55; }
```

- [ ] Controls inherit the brand typeface. Browser defaults do not ship.
- [ ] The control boundary has 3:1 against its background (SC 1.4.11).
- [ ] Text in fields is at least 16px: iOS Safari zooms the page on focus below that [convention; confirm on a device].
- [ ] Native checkboxes, radios and ranges take `accent-color`; custom ones keep a real `input` underneath.
- [ ] A placeholder is never the label. Its colour still reaches 4.5:1 if it carries information.
- [ ] Autofilled fields keep the design (check `:autofill` support on MDN): `input:autofill { box-shadow: 0 0 0 100vmax var(--color-surface) inset; -webkit-text-fill-color: var(--color-ink); }`
- [ ] Error, disabled and read-only looks exist. The state matrix and feedback timing belong to `micro-interactions`; validation wiring to `frontend-engineering`.

## 6. 404 and empty states

- [ ] The not-found page keeps the header and footer, says plainly what happened in the brand's voice (`brand-platform.md`), and offers at least two ways on: home and the main sections, plus search when the site has it.
- [ ] The error page says what went wrong in plain words and offers retry and a way out. Status codes and routing belong to `frontend-engineering`.
- [ ] Every list, search and filter has an empty state: what is empty, why, and the next action.
- [ ] Loading placeholders reserve the final dimensions, so nothing jumps.
- [ ] Stress cases look intended: a 60-character headline, a navigation label on two lines, a list of one, a missing image.

## 7. Favicon and social image

- [ ] `favicon.ico` at 32 by 32 exists. An SVG icon is added when the mark survives at 16px; SVG favicon support is uneven, so the `.ico` stays (check caniuse).
- [ ] The mark is simplified for small sizes and checked in a real tab against light and dark browser chrome.
- [ ] `apple-touch-icon.png` at 180 by 180 with an opaque background [convention].
- [ ] The social image is 1200 by 630 [convention], set from the design system (type, colour, one image), not a screenshot of the hero, with the key content away from the edges because platforms crop.
- [ ] Meta tags, file conventions and structured data: `technical-seo`.

## 8. Print styles, where relevant

Relevant when a visitor may plausibly print or save a PDF: articles, recipes, menus, price lists, directions, contact details, legal terms, event programmes.

```css
@media print {
  @page { margin: 18mm; }
  .site-header, .site-footer, nav, form, video, .no-print { display: none; }
  body { background: #fff; color: #000; font-size: 11pt; }
  a { color: inherit; }
  .prose a[href^="http"]::after { content: " (" attr(href) ")"; font-size: 0.85em; overflow-wrap: anywhere; }
  h2, h3 { break-after: avoid; }
  figure, table, blockquote, li { break-inside: avoid; }
  p { orphans: 3; widows: 3; }
}
```

- [ ] Navigation, forms and media are hidden; the content is black on white (raw values are allowed here: print needs absolutes).
- [ ] External links print their address.
- [ ] Headings stay with what follows; figures and tables do not split.
- [ ] Checked in the browser's print preview.

## 9. Last details

- [ ] `html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }` so phones do not inflate text in landscape.
- [ ] In-page anchor targets clear the sticky header: `scroll-margin-block-start`.
- [ ] `lang` is set on `html` and on passages in another language; `hyphens: auto` depends on it.
- [ ] Copy uses typographic quotation marks and apostrophes, and a non-breaking space between a number and its unit.
- [ ] `hr`, list markers (`::marker`) and `blockquote` are styled from `graphic-language.md`, not left at browser defaults.
- [ ] Nothing content-bearing has `user-select: none`.
- [ ] Every image has `alt` text written from the intent in `imagery.md`; decorative images have `alt=""`.
