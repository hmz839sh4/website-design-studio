# CSS output, Tailwind mapping and theming

Read this when wiring tokens into `site/`: it explains the generated CSS, how to map it to Tailwind v4 or v3, how to build the theme switch, and how nested themes and several brands work.

## 1. Anatomy of the generated file

Abridged from `scripts/example.tokens.css`:

```css
:root,
[data-theme="light"] {                                  /* A */
  --ds-primitive-color-graphite-50: oklch(0.985 0.003 255);
  --ds-color-surface-default: var(--ds-primitive-color-graphite-50);    /* B */
  --ds-type-body-font-size: var(--ds-primitive-font-size-14);           /* C */
  --ds-elevation-raised: 0px 1px 2px 0px var(--ds-color-shadow-default);
}
:root { color-scheme: light dark; }                     /* D */
[data-theme="light"] { color-scheme: light; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) { /* dark values */ }         /* E */
}
[data-theme="dark"] { color-scheme: dark; /* dark values */ }   /* F */
```

- **A.** Every token in its default mode. The second selector lets a light section sit inside a dark page.
- **B.** An alias stays an alias. The chain is live, so overriding one semantic token moves everything that points at it.
- **C.** A `typography` token becomes five properties. `shadow`, `border` and `transition` tokens become one each.
- **D.** `color-scheme` tells the browser which native controls, scrollbars and default canvas to paint [established]. Without it a dark theme keeps light form controls.
- **E.** System dark applies only while `html` has no `data-theme` attribute. Any explicit choice switches it off.
- **F.** Explicit dark, on `html` or on any section.

## 2. Why dependents are re-declared

A custom property that contains `var()` is resolved on the element that declares it and is then inherited as a finished value [established]:

```css
:root  { --a: red; --b: var(--a); }
.inner { --a: blue; }                  /* inside .inner, var(--b) is still red */
.inner { --a: blue; --b: var(--a); }   /* now var(--b) is blue */
```

So each mode block contains the overridden tokens and every token that depends on them, directly or through a chain. In the example the dark block has 10 overrides and 16 declarations: links, the focus ring and both elevation tokens are re-declared. If you ever write theme CSS by hand, do the same, or allow the theme attribute on `html` only.

## 3. Using tokens in CSS

```css
.card {
  background: var(--ds-color-surface-raised);
  color: var(--ds-color-text-default);
  box-shadow: var(--ds-elevation-raised);
  border-radius: var(--ds-radius-surface);
  transition: box-shadow var(--ds-motion-feedback);
}
.body {
  font: var(--ds-type-body-font-weight) var(--ds-type-body-font-size) / var(--ds-type-body-line-height) var(--ds-type-body-font-family);
  letter-spacing: var(--ds-type-body-letter-spacing);
}
```

- A tint needed once: `color-mix(in oklch, var(--ds-color-accent-default) 12%, transparent)`. Needed twice: add a semantic token.
- A local value derived from tokens: `calc(var(--ds-space-inset-md) * 1.5)`. Never a bare number.
- Never `var(--ds-primitive-...)` in a component.

## 4. Tailwind

Find the installed major in `site/package.json` and read the official docs for that version before writing anything. The two majors differ in kind, and the snippets below are patterns to confirm, not text to paste.

### v4: the theme is CSS

```css
@import "tailwindcss";
@import "./tokens.css";

@theme {
  --color-*: initial;        /* remove the default palette */
  --radius-*: initial;
  --shadow-*: initial;
}

@theme inline {
  --color-surface: var(--ds-color-surface-default);
  --color-surface-raised: var(--ds-color-surface-raised);
  --color-ink: var(--ds-color-text-default);
  --color-ink-muted: var(--ds-color-text-muted);
  --color-accent: var(--ds-color-accent-default);
  --color-accent-hover: var(--ds-color-accent-hover);
  --color-line: var(--ds-color-border-default);
  --radius-control: var(--ds-radius-control);
  --shadow-raised: var(--ds-elevation-raised);
}
```

- A variable declared in `@theme` creates utilities: `--color-surface` gives `bg-surface`, `text-surface`, `border-surface`. An ordinary custom property in `:root` does not [established, Tailwind docs].
- `inline` is needed whenever a theme variable points at another variable. The utility then contains `var(--ds-...)` itself, so it resolves where the class is used and follows nested themes [established, Tailwind docs].
- Setting a namespace to `initial` removes its default utilities, so `bg-zinc-900` and `rounded-xl` stop existing [established, Tailwind docs]. Clear every namespace the project defines.
- The `--ds-` prefix is what keeps this safe. Without it, `--color-accent-hover: var(--color-accent-hover)` would point at itself.
- Choose the utility vocabulary on the Tailwind side: `text-ink`, `border-line`, `bg-surface`. A literal copy of the token names gives `text-text-default` [studio opinion].
- Spacing: numeric utilities derive from one base variable, 0.25rem by default, so `p-4` equals `primitive.space.4`. For semantic spacing utilities such as `py-section`, add named spacing variables; check the docs for the exact namespace behaviour.
- Type: map families and sizes through the `--font-*` and `--text-*` namespaces in the same way.

### v3: the theme is JavaScript

```js
// tailwind.config.js. Replace the scales (do not extend) so the defaults disappear.
module.exports = {
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      surface: { DEFAULT: 'var(--ds-color-surface-default)', raised: 'var(--ds-color-surface-raised)' },
      ink: { DEFAULT: 'var(--ds-color-text-default)', muted: 'var(--ds-color-text-muted)' },
      accent: { DEFAULT: 'var(--ds-color-accent-default)', hover: 'var(--ds-color-accent-hover)' },
      line: 'var(--ds-color-border-default)',
    },
    borderRadius: { none: '0', control: 'var(--ds-radius-control)', full: '9999px' },
    boxShadow: { raised: 'var(--ds-elevation-raised)' },
  },
};
```

- The `selector` strategy with a custom selector is documented from v3.4.1; older v3 releases use `class` [established, Tailwind docs].
- Opacity modifiers such as `bg-accent/50` do not work on a colour given as a complete `var()` value. The v3 docs' remedy is to store bare colour channels, which does not fit OKLCH tokens. Use `color-mix()` or an explicit token.

### The `dark:` variant

With semantic tokens the value changes by itself, so components should contain no `dark:` classes. Where one is unavoidable (swapping a logo file), remember that a variant tied to `[data-theme=dark]` does not match when the system is dark and no attribute is set. Either write that rule in plain CSS with the same selectors as the generated file, or have the head script always write the resolved theme to `data-theme`.

## 5. The theme switch

Contract: `html` has `data-theme="light"`, `data-theme="dark"`, or no attribute (follow the system). The stored choice lives in `localStorage` under `theme`; no entry means follow the system.

Inline in `head`, so it runs before the first paint:

```html
<meta name="color-scheme" content="light dark">
<script>
  try {
    var t = localStorage.getItem('theme');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch (e) {}
</script>
```

The control calls:

```js
export function setTheme(choice) {            // 'system' | 'light' | 'dark'
  const root = document.documentElement;
  if (choice === 'system') {
    delete root.dataset.theme;
    localStorage.removeItem('theme');
  } else {
    root.dataset.theme = choice;
    localStorage.setItem('theme', choice);
  }
}
```

- Offer three states: System, Light, Dark. A two-state toggle cannot return to following the system.
- No listener for system changes is needed: while no attribute is set, the media query does the work.
- In React frameworks the attribute is set before hydration, which produces a mismatch warning on `html`. The usual remedy is `suppressHydrationWarning` on the `html` element only; confirm in the framework docs.
- The control's markup and keyboard contract belong to component-architecture.
- Test: store `dark`, reload at 375 and 1440 with the network throttled, and watch for a flash of the light theme. Then remove the entry and flip the system setting.

`light-dark(a, b)` is an alternative for colours: it returns the first value in a light scheme and the second in a dark one, and needs `color-scheme` to be set. It accepts colours (and, in newer browsers, images), not lengths or shadows, so the script does not use it.

## 6. Nested themed sections

```html
<section data-theme="dark" class="band">...</section>
```

```css
.band { background: var(--ds-color-surface-default); color: var(--ds-color-text-default); }
```

The section must paint its own background and text colour from the tokens; inheriting variables changes nothing visible by itself. Use this for one inverted band or a dark footer. A page that alternates themes section by section is a design decision for the art director, not a token feature.

## 7. Several brands

A brand is its own primitives plus its own mapping, under the same semantic names. The semantic names are the contract.

1. Keep the default brand in `04-design-system/tokens.json` and each other brand beside it as `tokens.<brand>.json`. Every brand file is complete: primitives and semantic tokens.
2. Build each brand with a scope and import it after the default file:

   ```
   node .claude/skills/design-tokens-and-theming/scripts/tokens-to-css.mjs projects/<slug>/04-design-system/tokens.north.json --scope "[data-brand=north]" --out projects/<slug>/site/src/styles/tokens.north.css --strict
   ```

3. Markup: `<html data-brand="north" data-theme="dark">`. The brand attribute sits on the same element as the theme attribute or on an ancestor of it.
4. Check the contract: every brand file defines the same semantic paths and the same modes. Compare the lists of non-primitive property names in the generated files; they must be identical. A brand that lacks a dark value the default brand has shows a mixture: the default brand's dark value while following the system, its own light value when dark is chosen explicitly.
5. The Tailwind map does not change. It points at `--ds-*` names that every brand shares.

This is where the component tier earns its place: when one brand's primary button is accent-filled and another's is ink-filled, `component.button.primary.bg` aliases a different semantic token in each brand file.

Past three brands, or when brands multiply with modes and densities, move to a DTCG resolver document and a build tool (see `dtcg-format.md`).
