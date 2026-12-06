# Sync and change control

Read this when checking code or Figma against `tokens.json`, or when adding, changing, renaming or removing a token. It holds the enforcement searches, the Figma mapping, the drift check and the deprecation procedure.

## 1. Direction of truth

```
colour.md, typography.md, DESIGN.md, motion.md     decisions, each with its own owner
        |
   tokens.json                                     frontend-architect, the only writer
        |-- tokens.css (generated) -- site/        frontend-developer consumes
        |-- Figma variables and styles             figma-specialist mirrors
```

Nothing flows upwards without a request. A value that changes first in Figma or in a stylesheet is drift, however good the change is.

## 2. Code against tokens: the four searches

Run each with the Grep tool over `projects/<slug>/site/src` (css, ts, tsx, jsx, astro, mdx). Expected result: no match outside `tokens.css`, the theme map and the exceptions listed in `site/ARCHITECTURE.md`.

| # | Looking for | Pattern |
| :- | :- | :- |
| 1 | Raw colour values | `#[0-9a-fA-F]{3,8}\b\|\b(rgba?\|hsla?\|oklch\|oklab\|lab\|lch\|color)\(` |
| 2 | Primitive leaks | `--ds-primitive-` |
| 3 | Arbitrary Tailwind values | `-\[(#\|rgba?\(\|hsla?\(\|oklch\(\|\d+(\.\d+)?(px\|rem))` |
| 4 | Default Tailwind palette | `\b(bg\|text\|border\|ring\|outline\|fill\|stroke\|from\|via\|to\|divide\|decoration\|shadow\|accent\|caret)-(slate\|gray\|zinc\|neutral\|stone\|red\|orange\|amber\|yellow\|lime\|green\|emerald\|teal\|cyan\|sky\|blue\|indigo\|violet\|purple\|fuchsia\|pink\|rose)-\d{2,3}\b` |

(The `\|` in the table is an escaped pipe for Markdown; type a plain `|` in the search.)

Reading the results:

- Pattern 1 also matches fragment links that happen to be hex words (`#facade`) and `color(` inside comments. Read each hit; do not count blindly.
- Accepted literals [studio opinion]: `0`, `1px` hairlines, `100%`, `currentColor`, `transparent`, and fixed colours inside brand SVG files. Anything else is a missing token or a missing local `calc()`.
- Pattern 3 hits such as `w-[38ch]` or `grid-cols-[1fr_2fr]` are layout, not tokens, and the pattern does not match them. A hit such as `p-[13px]` is a magic number.
- Quote the four counts in the handoff. "Zero outside the generated file and the theme map" is the pass condition.

## 3. Figma against tokens

### Mapping

| `tokens.json` | Figma |
| :- | :- |
| Top-level group `primitive` | Variable collection `Primitives`, one mode |
| Top-level group `semantic` | Variable collection `Semantic`, one Figma mode per token mode (`Light`, `Dark`) |
| Top-level group `component` | Variable collection `Component`, only when the tier exists |
| Path inside the tier, `color.surface.default` | Variable name with slashes, `color/surface/default` |
| An alias | A variable alias to the other variable, never a pasted value |
| `$description` | Variable description |
| CSS name | The variable's web code syntax, `var(--ds-color-surface-default)` |
| `color` | Colour variable. Enter the `hex` from `tokens.json` |
| `dimension` | Number variable in pixels: rem times 16 |
| `number`, `fontWeight` | Number variable |
| `fontFamily` | String variable, first family only |
| `typography` | Text style whose fields are bound to variables where Figma allows |
| `shadow` | Effect style |
| `border`, `gradient`, `transition`, `duration`, `cubicBezier` | Not mirrored. Documented in `DESIGN.md` and used in code |

Figma variables cannot hold a composite value, so composites become styles. An OKLCH colour outside the sRGB gamut gets its nearest hex in Figma; say so in `$description`. How the collections, scopes and styles are built is the figma-specialist skill's job.

### The drift check

`get_variable_defs` returns the variables bound inside one node as name and value pairs (for example `color/surface/default` with a hex value). It reports only what that node uses, so the Figma file needs specimen frames that use every variable: one for primitives and one per mode for semantic tokens. Their node ids are recorded in `06-design/figma.md`.

1. Take the file key and the specimen node ids from `06-design/figma.md`. If they are missing, ask the figma-specialist; do not hunt through the file.
2. Follow the session rule in the figma-specialist skill, then call `get_variable_defs` once per specimen frame with the file key, the node id and the session id. Read the tool's schema for anything else it accepts.
3. Normalise. Names: `color/surface/default` in the semantic specimen becomes `semantic.color.surface.default`. Values: lower-case hex; pixels divided by 16 for rem tokens.
4. Work out the expected value of each token per mode from `tokens.json`: follow the alias chain (using the mode override where one exists) down to the primitive and take its `hex` or number.
5. Classify every difference: missing in Figma, extra in Figma, value mismatch, name mismatch.
6. Resolve. `tokens.json` wins. If the Figma value is in fact the intended new design, it becomes a change request (section 4) and lands in `tokens.json` first.
7. Hand the result to the figma-specialist, who corrects the file and appends the entry to the variable sync log in `06-design/figma.md`: date, direction, counts and the differences found.

The first time, confirm that the values returned for the Dark specimen really are the dark values. If the tool reports default-mode values regardless of the frame's mode, the figma-specialist reads the full variable table with a read-only `use_figma` script instead.

Run the check after any change to `tokens.json` that touches a mirrored type, before the phase 6 gate, and before handoff. A sync entry older than the last change to `tokens.json` means the check is due.

## 4. Change control

Only the frontend-architect writes `tokens.json`. Values come from the spec owners: colour and type from the visual-designer, spacing and layout from the ui-ux-designer in `DESIGN.md`, motion from the motion-designer. Everyone else asks through `PROJECT.md` under "Requests".

| Change | Risk | What it requires |
| :- | :- | :- |
| Add a token | None | The spec it comes from, and at least one use in the same change. No speculative tokens |
| Change a value | Visual | The spec updated first by its owner; before and after screenshots at the six widths of every page that uses it; contrast pairs re-checked if it is a colour |
| Rename | Breaking | The deprecation procedure below |
| Remove | Breaking | Deprecation first, then a search that finds no usage |
| Add a mode or a brand | Large | A decision recorded in `PROJECT.md`; the whole QA run repeated in the new mode |

Every change gets one line in the `DESIGN.md` change log (the format is owned by design-system-builder): date, token, old and new value or name, reason, who approved.

### Deprecation, step by step

Renaming `semantic.color.text.subtle` to `semantic.color.text.muted`:

1. Add the new token with its value and modes.
2. Turn the old token into an alias and mark it:

   ```json
   "subtle": {
     "$value": "{semantic.color.text.muted}",
     "$deprecated": "Use {semantic.color.text.muted}"
   }
   ```

3. Regenerate. The old property is still emitted, with a comment, so nothing breaks:

   ```css
   --ds-color-text-subtle: var(--ds-color-text-muted); /* deprecated: Use {semantic.color.text.muted} */
   ```

4. Migrate. Search for `--ds-color-text-subtle` and for the Tailwind utility that maps to it, and replace each use.
5. Rename the Figma variable. Bindings follow the variable, so frames keep working.
6. When the search finds nothing, delete the old token, regenerate, run the drift check, and add the change log line.

A removal that skips steps 2 to 4 shows up as an unstyled element, because a `var()` that points at a missing property falls back to the initial or inherited value without any error.

### Orphans

Twice per project (end of phase 7 and before handoff), list every semantic property name in `tokens.css` and search `site/src` for each. A semantic token with no use is removed or justified. Primitives that no semantic token aliases are removed too, unless the ramp is kept whole on purpose.

## 5. What to put in the handoff

- Paths of `tokens.json`, `tokens.css` and the theme map.
- The build command and its summary line (token, property, override and declaration counts).
- The four search counts.
- The date of the last Figma sync entry and any differences still open.
- Deprecated tokens still present and what blocks their removal.
- At final handoff: if the client will maintain the site, copy `tokens.json` and `tokens-to-css.mjs` into `site/` so they can regenerate the CSS without the studio, and say where in `13-handoff/final-report.md`.
