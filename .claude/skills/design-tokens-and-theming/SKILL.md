---
name: design-tokens-and-theming
description: Structures design tokens in primitive, semantic and component tiers, writes them as DTCG JSON, generates CSS custom properties, maps them to Tailwind, and builds light, dark and multi-brand themes kept in sync with Figma variables. Use when creating or changing tokens.json, theme CSS, a theme switch or a token name.
---

# Design tokens and theming

Turn the values chosen in the specs into one machine-readable source, `tokens.json`, and from it the CSS custom properties, Tailwind theme and colour themes the site runs on. Covers tiers, naming, the DTCG format, a tested build script, theming CSS and the change control that stops code and Figma drifting apart.

Five rules matter most:

1. `tokens.json` is the single source of truth. CSS is generated from it and Figma variables mirror it. Nobody edits either copy by hand.
2. Components use semantic tokens only. `--ds-primitive-*` never appears outside the generated file and the theme map.
3. Primitives hold raw values and no modes. Semantic tokens hold aliases and carry the modes.
4. Name by role, never by appearance: `color.text.muted`, not `color.grey-text`.
5. Aliases are emitted as `var()`, and every mode block re-declares the tokens that depend on an overridden one. Hand-written theme CSS that skips this breaks in nested themed sections.

## Responsibility

Owns the token taxonomy and naming, the DTCG JSON file, generated CSS custom properties, the Tailwind theme mapping, the mechanics of light, dark and multi-brand theming, sync between `tokens.json`, code and Figma variables, and deprecation.

Not this skill: colour values, ramps and contrast pairs (colour-theory); typefaces, type scale and the fluid formula (typography-mastery, responsive-design); duration and easing values (motion-design); which spacing, radius, elevation and breakpoint values exist, and the change log (design-system-builder); component variant APIs (component-architecture); building variables and styles in the Figma file (figma-specialist).

## When to use

- Phase 4, once `colour.md` and `typography.md` are approved: write `tokens.json`.
- Phase 7: wire tokens into `site/` (CSS, Tailwind theme, theme switch).
- Adding a theme or brand, or adding, renaming, changing or removing a token.
- Before a gate: the drift check between `tokens.json`, code and Figma.
- Extracting tokens from an inherited codebase of raw values.

## When not to use

- The value itself is undecided: go back to the spec owner.
- A value used once in one component: keep it local, derived from tokens with `calc()`.
- Concept routes in phase 3: tokens before a chosen direction are waste.

## Inputs and outputs

Must exist first: `04-design-system/colour.md`, `typography.md`, `DESIGN.md` (spacing, radius, elevation, breakpoints), `motion.md` when the site has motion, and `site/ARCHITECTURE.md` (stack and Tailwind major version).

Produces:

- `04-design-system/tokens.json`. The frontend-architect is its only writer.
- In `site/`, at the paths recorded in `site/ARCHITECTURE.md`: the generated `tokens.css`, the theme map (Tailwind theme file or config) and the theme switch script.
- A dated sync entry for `06-design/figma.md`, handed to the figma-specialist, who writes it.

## Method

1. **Inventory the values.** List every colour, type, space, radius, shadow, duration and easing value in the specs. A value becomes a token when it is used in two or more places, changes by theme or brand, or has a name in a spec. Everything else stays local. Done when every value is a token or is listed as local with the reason.

2. **Choose the tiers.**

   | Tier | Holds | May alias | Modes |
   | :- | :- | :- | :- |
   | primitive | The raw palette and scales | Nothing | None |
   | semantic | A role mapped to a primitive | Primitive or semantic | Yes |
   | component | One part of one component | Semantic only | Inherited |

   Two tiers are the default. Add the component tier only when two or more brands map the same component differently (not merely to different values), or when the tokens feed two or more codebases that cannot share component code. Otherwise the variant map in the component file is the third tier [studio opinion].

3. **Name with the grammar.**

   ```
   primitive.<category>.<family>.<step>         primitive.color.graphite.900   primitive.space.4
   semantic.<category>.<role>.<variant>         semantic.color.surface.default semantic.space.inset.md
   component.<component>.<variant>.<property>   component.button.primary.bg-hover
   ```

   - Lower-case kebab-case. DTCG forbids `.`, `{`, `}` and a leading `$` in names [established].
   - Every token is a leaf: a name cannot be both a token and a group. Call the base variant `default` (`accent.default`, `accent.hover`) and put a state on the last segment (`bg-hover`).
   - Identifiers use the platform spelling `color`, as CSS, DTCG `$type` and Tailwind do. Prose stays British [convention].
   - Colour ramps run 50 to 950, higher is darker. Space steps are multiples of 0.25rem named by the multiplier: `space.4` is 1rem and equals Tailwind's `4` [convention].
   - Space roles: `inset`, `stack`, `inline`, `gutter`, `section`. Colour roles come from `colour.md`.
   - One path, three spellings: token `semantic.color.surface.default`, CSS `--ds-color-surface-default`, Figma variable `color/surface/default` in the `Semantic` collection. Primitives keep their tier in CSS (`--ds-primitive-color-graphite-900`) so leaks are easy to find.

4. **Write `tokens.json` in DTCG format** (Format Module 2025.10; full rules in `references/dtcg-format.md`). Set `$type` on the group. A colour is `{ "colorSpace": "oklch", "components": [L, C, H], "hex": "#rrggbb" }`; keep `hex` on every primitive colour because it is the value Figma holds. A dimension is `{ "value": 1, "unit": "rem" }`, in `px` or `rem` only. An alias is `"{primitive.color.graphite.900}"` and targets a whole token. Fluid sizes, `em`, `ch` and `%` are not dimensions: store the two endpoints, or a `number`, and build the expression in CSS.

5. **Add modes on semantic tokens only.** The plain `$value` is the default mode (light unless the product is dark-first). Other modes sit beside it:

   ```json
   "$value": "{primitive.color.graphite.50}",
   "$extensions": { "studio.modes": { "dark": "{primitive.color.graphite.950}" } }
   ```

   A token with no override keeps its value in every mode. Add a mode only when the brief asks for one: each mode doubles the contrast and QA work.

6. **Generate the CSS.** From the studio root:

   ```
   node .claude/skills/design-tokens-and-theming/scripts/tokens-to-css.mjs projects/<slug>/04-design-system/tokens.json --out projects/<slug>/site/src/styles/tokens.css --strict
   ```

   Exit 0 with `--strict` means valid types, no broken or circular alias, no name clash, no tier breach. Commit both files together. Never edit the output.

7. **Map to Tailwind** when the stack uses it (details in `references/css-tailwind-theming.md`). Find the installed major in `site/package.json` and read the official docs for it. In v4 the theme is CSS: clear the default namespaces and point theme variables at the tokens inside `@theme inline`. In v3 it is `tailwind.config`: replace `theme.colors` and the other scales with `var(--ds-...)` values. Either way the default palette must stop existing, so nobody can write `bg-zinc-900`.

8. **Wire the theme switch.** `html` carries `data-theme="light"`, `data-theme="dark"` or no attribute, which means follow the system. An inline script in `head` applies a stored choice before first paint. The generated CSS sets `color-scheme`, so native controls and scrollbars follow. Components do not use `dark:` utilities; the token changes value instead.

9. **Sync with Figma** (procedure in `references/sync-and-change-control.md`). Variables mirror tokens one to one: tier to collection, path to name, mode to mode. Read the Figma side with the `get_variable_defs` tool on the specimen frames, compare with `tokens.json`, and resolve every difference in favour of `tokens.json` unless an approved change request says otherwise.

10. **Enforce.** Run the four searches in `references/sync-and-change-control.md` over `site/src`: raw colour values, `--ds-primitive-` leaks, arbitrary Tailwind values and default Tailwind palette classes. Each must return nothing outside `tokens.css` and the theme map. Then capture every theme at the six widths (`node tools/qa/screenshots.mjs --url <url> --out <dir>`; switch theme through the Playwright MCP server for the non-default ones) and have the contrast pairs in `colour.md` re-checked per mode.

11. **Control change.** Additions are free. A value change needs before and after screenshots. A rename or removal goes through deprecation: add the new token, alias the old one to it with `$deprecated`, migrate usages, remove when a search finds none. Record every change in the `DESIGN.md` change log (design-system-builder).

## Worked examples

### Halden Atelier: single-brand editorial site, light only (fictional)

Two tiers; no dark mode because the brief has none; square corners (`radius.control` is 0 px); no `typography` composite because sizes are fluid and tracking is in em. Full file: `scripts/example-editorial.tokens.json`.

```json
"semantic": { "type": { "display": {
  "size-min": { "$value": "{primitive.font.size.3xl.min}" },
  "size-max": { "$value": "{primitive.font.size.3xl.max}" },
  "tracking": { "$value": "{primitive.font.tracking.tight}" } } } }
```

Generated, then used in hand-written CSS (the middle term of the clamp comes from the endpoints; formula in responsive-design):

```css
:root {
  --ds-primitive-font-size-3xl-min: 2.75rem;
  --ds-primitive-font-tracking-tight: -0.02;
  --ds-type-display-size-min: var(--ds-primitive-font-size-3xl-min);
  --ds-type-display-tracking: var(--ds-primitive-font-tracking-tight);
}
.display {
  font-size: clamp(var(--ds-type-display-size-min), 1.6056rem + 4.8826vw, var(--ds-type-display-size-max));
  letter-spacing: calc(var(--ds-type-display-tracking) * 1em);
}
```

### Corvane console: two-theme product (fictional)

Two tiers; light default with a dark mode; `typography` composites because sizes are fixed; links alias the accent, so they follow it in both themes. Full file: `scripts/example.tokens.json`, output `scripts/example.tokens.css`.

```json
"accent": { "default": {
  "$value": "{primitive.color.viridian.600}",
  "$extensions": { "studio.modes": { "dark": "{primitive.color.viridian.400}" } } } },
"link": { "default": { "$value": "{semantic.color.accent.default}" } }
```

```css
:root,
[data-theme="light"] {
  --ds-color-accent-default: var(--ds-primitive-color-viridian-600);
  --ds-color-link-default: var(--ds-color-accent-default);
}
:root { color-scheme: light dark; }
[data-theme="light"] { color-scheme: light; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    --ds-color-accent-default: var(--ds-primitive-color-viridian-400);
    --ds-color-link-default: var(--ds-color-accent-default);
  }
}
[data-theme="dark"] { color-scheme: dark; /* the same two declarations */ }
```

The link token has no dark override, yet the dark blocks re-declare it because it depends on one that has. The whole file gives 72 tokens, 88 properties, 10 dark overrides and 16 dark declarations.

## Quality criteria

- The script exits 0 with `--strict` on `tokens.json`.
- The four step 10 searches return nothing outside the generated file and the theme map.
- Every semantic colour token has a value for every mode, or a `$description` saying why it does not change.
- Figma variable names equal token paths; the last sync entry in `06-design/figma.md` postdates the last change to `tokens.json`.
- With no stored choice the site follows the system; a stored choice survives a reload with no flash of the default theme.
- More than about 25 semantic colour tokens on a marketing site usually means appearance names or a hidden component tier [studio opinion].

## Common failure modes

| Failure | Correction |
| :- | :- |
| Semantic names that describe looks (`blue-button`, `grey-2`) | Rename by role; the value can then change without a rename |
| Dark theme made by flipping the ramp | Map each role by hand; accents, borders and shadows need different steps (colour-theory) |
| Dark override on the source token only, in hand-written CSS | Use the script: it re-declares dependents, so nested `data-theme` sections work |
| Tailwind default palette still available | Clear the namespaces (v4) or replace the scales (v3), then run the step 10 searches |
| `clamp()`, `em` or `%` stored as a dimension | Store endpoints or a `number`; build the expression in CSS |
| A custom property used in a media query | It cannot work: breakpoints go in the Tailwind theme or are literals |

## Final verification checklist

- [ ] `tokens-to-css.mjs --strict` exits 0; the command and its summary line are quoted in the handoff.
- [ ] `tokens.css` is the unedited script output, committed with `tokens.json`.
- [ ] Primitives contain no aliases and no modes; semantic colours contain no raw values.
- [ ] All four step 10 searches return nothing outside the generated file and the theme map; Tailwind docs for the installed major were checked.
- [ ] Every theme captured at 375, 390, 768, 1024, 1440 and 1920; contrast pairs re-checked per mode.
- [ ] Theme choice persists, follows the system when unset, does not flash on reload, and native form controls match it.
- [ ] Figma drift check run and logged; every difference resolved or raised as a request.
- [ ] Deprecated tokens name their replacement; removals are in the `DESIGN.md` change log.

## Reference files

- `references/dtcg-format.md`: read when writing or reviewing `tokens.json`. Format rules, types and value shapes, aliases, the modes convention, what DTCG cannot express, the Resolver module.
- `references/css-tailwind-theming.md`: read when wiring tokens into `site/`. Generated CSS anatomy, Tailwind v4 and v3 mapping, the theme switch, nested themes, multi-brand builds.
- `references/sync-and-change-control.md`: read when checking code or Figma against `tokens.json`, or changing, renaming or removing a token. Enforcement searches, Figma mapping, drift check, deprecation.
- `scripts/tokens-to-css.mjs`: the build script, with tested examples `scripts/example.tokens.json`, `scripts/example-editorial.tokens.json` and `scripts/example.tokens.css`.
