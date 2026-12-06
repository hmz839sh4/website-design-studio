---
name: colour-theory
description: Builds palettes in OKLCH with tonal ramps and named roles, checks every contrast pair against WCAG 2.2 with a matrix file, and constructs light and dark modes, semantic colours and chart palettes. Use when writing or revising the colour spec, choosing brand colours, or fixing a failing contrast pair.
---

# Colour theory

Turns the brand's colour and the art direction's colour stance into a working palette: ramps built in OKLCH, roles with names, a contrast pair matrix proven against WCAG 2.2, and the modes the brief asks for, written as `04-design-system/colour.md`. Every ratio in the spec comes from the script; none is estimated.

Five rules matter most:

1. Build in OKLCH: lightness that matches what the eye sees, so a ramp steps evenly and a dark mode is derived, not guessed [established perceptual model].
2. The palette is roles, not swatches. Nothing enters the spec without a name saying what it is for.
3. A colour exists only in a pair. The matrix file is the proof, and it exits 0 or the spec is not approved.
4. Dark mode is a second palette mapped by hand from the same roles, never an inversion.
5. Ratios are truncated, never rounded up: 4.49 fails 4.5. The script enforces this.

## Responsibility

Owns palette construction in OKLCH, tonal ramps, colour roles (surface, text, line, accent, semantic), the contrast pair matrix to WCAG 2.2 AA, light and dark modes, colour proportion, and data colour basics.

Not this skill: token naming and format (design-tokens-and-theming); what the brand's colour means at strategy level (premium-brand-design); the built site's full WCAG audit (accessibility-audit); typography's measure and rhythm (typography-mastery); motion's duration tokens (motion-design).

Why colour works as it does: `design-knowledge/04-colour-theory.md`.

## When to use

- Phase 4, once `art-direction.md` is approved: write the whole spec.
- A rebrand, a new accent, or a new semantic colour mid-project.
- A contrast failure found by audit or critique, or a dark mode requested late.
- A chart or data surface enters the design.

## When not to use

- Concept routes in phase 3: colour is named by stance, not specified, until a direction is chosen.
- The token file or its naming is the problem: design-tokens-and-theming.
- Only the audit of a built page is wanted: accessibility-audit (it re-measures this spec's pairs against reality).
- The brand colour itself is undecided: back to premium-brand-design.

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): `03-creative-direction/brand-platform.md` (identity primitives, the brand colour) and `art-direction.md` (the chosen territory's colour stance), plus the list of modes the brief asks for. If the brief is silent on dark mode, do not build one; note it and ask [studio opinion].

Produces:

- `04-design-system/colour.md`: the ramps with their OKLCH values, the roles and their proportion, the full pair matrix with its output, the mode maps, semantic and data colours, and the verification evidence. The visual-designer is its only writer.
- `04-design-system/palette.json`: the matrix file, committed beside the spec, so any later change re-runs the proof.

## Method

### 1. Fix the stance and the constraints

From the art direction: the temperature (warm, cool, neutral), the saturation stance (muted, full, near-black), and any brand colour that must survive. List the modes, the semantic colours the product needs (error and success at minimum for anything with forms), and whether data surfaces exist. Done when this block heads the spec draft.

### 2. Build the neutrals first

```
node .claude/skills/colour-theory/scripts/contrast.mjs ramp --hue 70 --chroma 0.015
```

One hue, one low chroma cap (0.005 to 0.02), the default eleven steps. The hue carries the temperature: near 70 reads warm paper, near 250 reads cool slate, near 0 a true grey. Keep every step inside the sRGB gamut; the script prints the max chroma at each lightness and holds the ramp under it, so a step never clips to a dead grey. Choose the surfaces (50 to 200), the text ink (800 to 950), the soft text (600 to 700) and the line (200 to 400) from one ramp: mixed-ramp neutrals read as a mistake [studio opinion].

### 3. Build the accent ramp

Same command with the accent hue and a chroma cap that matches the stance (0.08 muted, 0.15 full, 0.2 loud; above 0.2 most hues leave the gamut and the script will cap them anyway). Take at least three steps: a wash (for tinted backgrounds), a mid (for large fills and non-text uses) and a deep (for text on light surfaces). If the accent must also carry links, its deep step needs 4.5 on the light surface; check it now, not later.

### 4. Name the roles and set the proportion

Assign every colour a role: `surface`, `surface-raised`, `text`, `text-muted`, `line`, `accent`, `accent-wash`, then semantic. Roles map to token names in design-tokens-and-theming; use the same words. Set the proportion: roughly 60 surface, 30 raised and wash, 10 accent [convention]. An accent above about 15 percent of the page stops reading as an accent [studio opinion].

### 5. Prove the pairs

Write `palette.json` (format and full example in `references/contrast-and-modes.md`) listing every foreground-background pair the interface actually renders: body, muted text, links, button labels both ways, placeholders, focus rings, lines against both surfaces, semantic text on both surfaces. Run:

```
node .claude/skills/colour-theory/scripts/contrast.mjs matrix projects/<slug>/04-design-system/palette.json
```

Exit 0 is a gate. When a pair fails, fix the ramp step, not the pair: move the text role one step deeper or the accent one step lighter, re-run, and record the change. A pair that passes only on the default surface but fails on the raised surface is a fail.

### 6. Map the dark mode

When the brief asks for one: same roles, new values, mapped by hand (recipe in `references/contrast-and-modes.md`). The short version: surfaces from a low-lightness ramp (L 0.2 to 0.3), text lifted to L 0.9 or above with slightly reduced chroma, accents lightened one to two steps from the light mode's deep step, and the matrix re-run with both modes in the file. Never invert a light palette: inverted accents vibrate and inverted neutrals die [studio opinion].

### 7. Build the semantic set

Success, warning, error, info, one hue each, each with a text-safe step and a wash (method in `references/semantic-and-data-colour.md`). Error must pass 4.5 on both surfaces as text, because form errors are small text. Success and error must be distinguishable without hue alone: pair them with an icon or a label, because red-green congenital colour vision deficiency affects about 8 percent of men [established].

### 8. Build the data palette when charts exist

Categorical series, sequential ramps and the rules for equalising perceived brightness: `references/semantic-and-data-colour.md`. Keep chart colour in this spec even though the chart component belongs to component-architecture; the values are palette, the rendering is component.

### 9. Write the spec

`04-design-system/colour.md`, sections in this order: stance and constraints, the ramps (OKLCH and hex, from the script tables), roles and proportion, the pair matrix with its output and the command, mode maps, semantic colours, data colours, verification evidence. Quote the commands; paste the tables.

### 10. Verify

Re-run the matrix (both modes) and quote the exit code. Capture the home page at 375 and 1440 in each mode (`node tools/qa/screenshots.mjs`, or through the Playwright MCP server when only a local build exists) and read them for proportion: the accent should look like punctuation, not paint. Hand the file to design-tokens-and-theming as the source of colour values, and note any pair that a later audit must re-measure on real content (text over photography belongs to photography-and-imagery's treatment rules).

## Worked examples

### Saltmarsh House, a boutique hotel (fictional)

Stance: warm paper, ink, one terracotta accent, light mode only. Neutrals: hue 70, chroma 0.015, ink at step 900 (`#2B251F`) on paper 50 (`#FFF7EF`). Accent: hue 28, chroma 0.12, deep step `#8C352D`. The matrix, from the committed `palette.json`:

| Foreground | Background | Use | Ratio | Result |
| :- | :- | -: | -: | :- |
| ink `#2B251F` | paper `#FFF7EF` | Body text | 14.27 | pass |
| ink-soft `#5B544C` | paper `#FFF7EF` | Subhead | 7.02 | pass |
| accent `#8C352D` | paper `#FFF7EF` | Link | 7.43 | pass |
| paper `#FFF7EF` | accent `#8C352D` | Button label | 7.43 | pass |

Exit 0. Proportion held: accent appears in the rule line, the link and one button per viewport.

### Tallyboard, a B2B budgeting product (fictional)

Dark-first. Surface ramp hue 255 chroma 0.01, surface 950 `oklch(0.2 0.01 255)`, text `oklch(0.93 0.01 255)`. Accent viridian, light mode deep `oklch(0.55 0.14 160)`, dark mode lifted to `oklch(0.75 0.13 160)` for text on the dark surface. Semantic set built on green 150, amber 75, red 25, each with a text step proven at 4.5 on both surfaces. Charts: six categorical hues held at matched lightness L 0.7, sequential ramp single-hue for magnitude. Matrix exits 0 across both modes.

## Quality criteria

- Every value in the spec is OKLCH and hex from a script table; no hand-picked hex from a picker.
- Every ramp step is inside sRGB; the script's gamut column is quoted or the table is pasted whole.
- `contrast.mjs matrix palette.json` exits 0, quoted with its command; every pair the interface renders is in the file, including focus rings and lines.
- Dark mode values are mapped per role and re-proven, not inverted.
- Error and success are distinguishable without hue.
- Proportion reads in the screenshots: accent under about 15 percent of any viewport.

## Common failure modes

| Failure | Correction |
| :- | :- |
| A palette of swatches with no roles | Name every colour before it enters the spec |
| Hand-rounded ratios ("about 4.5") | Re-run the matrix; the script truncates and will fail it |
| Accent that only passes as large text | Move the link role to the deeper step or add an underline |
| Dark mode by inversion | Map by hand from the roles, re-run the matrix with both modes |
| Focus ring forgotten in the pairs | It is a non-text use needing 3:1 against both neighbours (SC 1.4.11 [established]) |
| Neutrals from mixed hues | One hue, one chroma cap, one ramp |
| Semantic colours borrowed from Tailwind defaults | Build them on the palette's chroma stance so they belong to this brand |

## Final verification checklist

- [ ] Stance and constraints block heads the spec; modes match the brief.
- [ ] Ramp tables pasted from the script; every step in gamut.
- [ ] Every colour has a role; proportion stated.
- [ ] `palette.json` committed; matrix exits 0 in every mode; output quoted.
- [ ] Focus ring and line pairs present with 3:1 non-text verdicts.
- [ ] Dark mode mapped by hand and re-proven, when the brief asks for it.
- [ ] Semantic set proven as text at 4.5 on every surface; hue-independent signal stated.
- [ ] Screenshots at 375 and 1440 per mode read for proportion; evidence recorded.
- [ ] `colour.md` handed to design-tokens-and-theming and design-system-builder.

## Reference files

- `references/ramps-and-roles.md`: read when building ramps or assigning roles. OKLCH hue anchors, neutral and accent construction, role vocabulary, proportion.
- `references/contrast-and-modes.md`: read when writing `palette.json` or a dark mode. Thresholds, the file format with a full example, fixing failing pairs, the dark mode recipe.
- `references/semantic-and-data-colour.md`: read when building semantic or chart colour. The four semantic hues, hue-independent signalling, categorical and sequential palettes.
- `scripts/contrast.mjs`: the calculator, with its usage in its header.
