---
name: typography-mastery
description: Chooses and pairs typefaces with licence and budget checked, builds fluid modular type scales, sets measure, leading and tracking, applies OpenType features, and tunes font loading with metric-matched fallbacks. Use when writing or revising the type spec, choosing a typeface or pair, or fixing type rhythm on a built page.
---

# Typography mastery

Turns the typographic voice of the brand platform into a working type system: the faces, the scale, the rhythm and the loading, written as `04-design-system/typography.md`. The spec is the contract every later phase reads: tokens are built from it, pages are set to it, QA checks against it.

Five rules matter most:

1. Type serves the voice chosen in `brand-platform.md` and the stance in `art-direction.md`. Never pick a face because it is fashionable; pick it because it sounds like this brand [studio opinion].
2. Two families is the default, three with a mono. Every extra family is a load, a licence and a way to drift [studio opinion].
3. The scale is fluid between 375 and 1920, built with the script, never by hand.
4. Rhythm is measure, leading and tracking decided per role, not one global line height.
5. Every face is verified before the spec is written: licence read, coverage checked against the project's real languages, metrics inspected, fallback tuned so the swap is invisible.

## Responsibility

Owns typeface selection and pairing, licensing and the font budget, modular and fluid type scales, measure, leading and tracking, OpenType features, hierarchy through type alone, responsive typography, and font loading with metric-matched fallbacks.

Not this skill: the brand's voice at strategy level (premium-brand-design); the visual concept's stance (art-direction); long-form page layout (editorial-design); token naming and format (design-tokens-and-theming); layout CSS beyond type (frontend-design); the general responsive system (responsive-design); loading speed measurement (performance-audit).

Why each rule of rhythm exists: `design-knowledge/03-typography.md`.

## When to use

- Phase 4, once `art-direction.md` is approved: write the whole spec.
- A rebrand or a single new face is wanted mid-project.
- Critique or QA finds type problems: wrong measure, broken rhythm, layout shift on font load, fallback mismatch.
- A new language or script is added to the site's scope.

## When not to use

- Concept routes in phase 3: faces are named, not specified, until a direction is chosen.
- The voice itself is undecided: go back to premium-brand-design.
- A token name or the tokens file is the problem: design-tokens-and-theming.
- Only the page's layout composition is wrong: editorial-design or graphic-design.

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`):

- `03-creative-direction/brand-platform.md` (typographic voice) and `art-direction.md` (the chosen territory's type stance).
- The languages and scripts the site must serve, from the brief or `02-research/research-findings.md`.
- A font budget, or the owner's statement that there is none. If unknown, ask; never assume a commercial licence [studio opinion].

Produces:

- `04-design-system/typography.md`: the faces with licence and source, the scale with its maths, measure, leading and tracking per role, feature rules, loading and fallback CSS, and the verification evidence. The visual-designer is its only writer.
- Font files, when self-hosting, in `site/public/fonts/` (or the path the stack records in `site/ARCHITECTURE.md`), with their licence text alongside.

## Method

### 1. Fix the constraints

List the scripts the site must render (Latin, Cyrillic, Arabic or other), the weights the interface genuinely needs (a login form needs two; an editorial site needs four), the budget, and the stance words from the art direction. Done when the constraints are one short block at the top of the spec draft.

### 2. Choose and pair

Work from the stance, not from a list of favourites. Read `references/type-selection.md` for what to look at in a face (x-height, aperture, contrast, stroke endings) and the pairing rules: pair by structure (serif plus sans, or two sans with different skeleton), not by slant or weight alone; test the pair on the project's real headline and body copy, never on pangrams. Shortlist two or three pairs, set each on one real section, and pick with the art-director.

### 3. Verify the licence and the budget

Read the EULA text itself, from the font file (`font-inspect.mjs` prints the licence strings) or the foundry page. Check: web embedding allowed, the licence model (per domain, per pageview tier, per seat or one-off), subsetting allowed, and the number of domains the client will run. Google Fonts carry the SIL Open Font License or Apache 2.0 and are free to embed [established]; commercial foundries differ per file, so record the licence, version and date in the spec. A face the client cannot legally serve is not a candidate, whatever it looks like.

### 4. Inspect the files

```
node .claude/skills/typography-mastery/scripts/font-inspect.mjs assets/fonts/<file>.woff2
node .claude/skills/typography-mastery/scripts/font-inspect.mjs <file> --text-file projects/<slug>/05-wireframes/copy.txt --fallback arial
```

Read what it prints: variable axes (one file can replace four weights), OpenType features, default figures (tabular or proportional), vertical metrics, and glyph coverage against the project's real text. Any missing character in the project copy is a rejection or a documented fallback to a second face. Metrics sets that differ (hhea, typo, win) mean the line box differs between operating systems: set line-height explicitly and record it.

### 5. Build the scale

```
node .claude/skills/typography-mastery/scripts/fluid-scale.mjs --base 17,19 --ratio 1.2,1.25 --steps -1,6
```

Decisions: body minimum 17 px (16 only for dense interfaces), body maximum 19 to 21 px for reading sites; ratio 1.2 for interface-heavy sites, 1.25 for marketing, 1.333 only when display drama is the brief [studio opinion]. Paste the script's table into the spec; it shows the size each step renders at 375, 390, 768, 1024, 1440 and 1920, and flags any step whose max is more than 2.5 times its min, which can break 200 percent zoom (WCAG 2.2 SC 1.4.4 [established]). Narrow any flagged step or test it by hand at 200 percent. One step of the scale per role; no role invents its own size.

### 6. Set measure, leading and tracking

Rules and thresholds in `references/scales-and-rhythm.md`. The short version: body measure 45 to 75 characters, aiming near 60 [convention]; body leading 1.4 to 1.6, tighter (1.1 to 1.3) for display; tracking near zero for body, slightly negative for large display, slightly positive for all-caps labels (0.05 to 0.1 em) because capitals sit wide [convention]. Set leading in unitless values so it scales with the step. Write the numbers per role in the spec, not as prose.

### 7. Hierarchy through type alone

The interface must be navigable with colour removed: size, weight, case and spacing carry the hierarchy. Rules: one weight step plus one size step per level (a level that changes both size and weight is a new level, so count levels honestly); no more than four levels above body on a marketing page [studio opinion]; all-caps only for short labels, with the tracking above; never fake small caps with `font-size` on uppercase [convention, use the font's `smcp` feature when present].

### 8. State the feature rules

Decide per role: ligatures on by default (they are, unless disabled); `tnum` for prices, dates in tables and counters so digits align; `onum` or `lnum` as a deliberate editorial choice; discretionary ligatures (`dlig`) off outside display moments. Write them as `font-variant` and `font-feature-settings` lines in the spec, copied from what `font-inspect.mjs` proved the file contains. A feature the file lacks does not go in the spec.

### 9. Plan loading and fallbacks

Method in `references/loading-and-fallbacks.md`. The default: self-host woff2, subset per script with `unicode-range`, preload the one file above the fold needs, `font-display: swap` with a metric-matched fallback face tuned with `size-adjust` and the override values `font-inspect.mjs --fallback` prints. `optional` only for faces the page can render without. Confirm the swap in a real browser: throttle the network through the Playwright MCP server and watch for layout shift; the shift check belongs to fix-layout-shift when it is structural.

### 10. Write the spec

`04-design-system/typography.md`, sections in this order: constraints, faces (family, style files or variable axes, source, licence, date read), the scale table from step 5, rhythm per role, hierarchy rules, feature rules, loading and fallback CSS, verification evidence. Every number in it came from a command in this skill; quote the commands.

### 11. Verify

In a real browser at 375 and 1440: the measure on the longest real paragraph, the scale's steps as they actually render, the text spacing overrides from WCAG 2.2 SC 1.4.12 (line height 1.5, paragraph 2, letter 0.12, word 0.16 of the font size, nothing clipped [established]), 200 percent zoom, and the font swap under throttling. Capture screenshots into `04-design-system/` only if the owner of that folder agrees; otherwise record the checks as evidence lines in the spec. Hand the file list and weights to the frontend-developer, and any budget overrun to the Creative Director.

## Worked examples

### Saltmarsh House, a boutique hotel (fictional)

Stance: "a country house that reads". Pair: Fraunces (OFL, variable, optical size axis) for display, Inter (OFL) for interface text. Scale: body 17 to 19 px, ratio 1.2 to 1.25, steps -1 to 5. Spec excerpt:

```css
--font-display: "Fraunces", Georgia, serif;
--font-body: "Inter", "Inter Fallback", Arial, sans-serif;
h1 { font-size: clamp(2.1875rem, 2.0206rem + 0.712vw, 2.875rem);
     line-height: 1.15; letter-spacing: -0.01em;
     font-feature-settings: "ss01" 1; }
body { font-size: clamp(1.0625rem, 1.0322rem + 0.1294vw, 1.1875rem);
       line-height: 1.55; max-width: 66ch; }
.price { font-variant-numeric: tabular-nums; }
```

Evidence line: `fluid-scale.mjs --base 17,19 --ratio 1.2,1.25 --steps -1,5`; h1 is step 4, body is step 0, the widest spread is step 5 at 1.38, under the 2.5 flag; 200 percent zoom passes at 375.

### Tallyboard, a B2B budgeting product (fictional)

Stance: "numbers first, no decoration". One variable family, IBM Plex Sans (OFL), weights 400 to 600 from the `wght` axis, plus Plex Mono for figures. Scale: body 16 px fixed (dense interface), ratio 1.2, steps -1 to 4. Tabular figures everywhere numbers compare. Fallback: Arial, metric-matched with the `size-adjust`, ascent and descent values `font-inspect.mjs --fallback arial` prints for the Plex file, so table rows do not shift on load.

## Quality criteria

- Every face: licence read and named in the spec, with the date; coverage proven against the project's real copy, not pangrams.
- The scale is the script's output, quoted with its command; no hand-typed clamp values.
- Body measure and leading are stated per role, and the longest real paragraph sits inside the stated range at 375 and 1440.
- The fallback face is metric-matched with printed override values, and the swap shifts nothing that a human would notice under throttling.
- The spec's feature rules list only features `font-inspect.mjs` found in the file.
- SC 1.4.12 text spacing and SC 1.4.4 200 percent zoom both pass, with the check recorded.

## Common failure modes

| Failure | Correction |
| :- | :- |
| A face chosen from a screenshot of someone else's site | Test the shortlist on this project's real copy at real sizes |
| Commercial face budget discovered after the spec is approved | Step 3 before step 5; ask for the budget first |
| Hand-written clamp values that drift from the scale | Regenerate with the script and paste the table |
| One global line height applied to display and body | Leading per role, unitless |
| All-caps labels with zero tracking | Add 0.05 to 0.1 em and re-read |
| Fallback left as bare Arial, page jumps on load | Metric-match it with the override values, then throttle-test |
| Four families "for richness" | Two, three with mono; richness comes from the scale |
| `tnum` set globally | Per role: tables, prices, counters only |

## Final verification checklist

- [ ] Constraints block heads the spec: scripts, weights, budget, stance words.
- [ ] Each face has licence, source, version and date recorded; the budget holds.
- [ ] `font-inspect.mjs` output quoted; no missing characters in the project copy.
- [ ] `fluid-scale.mjs` table pasted with its command; no flagged step left untested.
- [ ] Measure, leading, tracking and features stated per role, numbers not prose.
- [ ] Fallback overrides quoted; swap checked under throttling.
- [ ] SC 1.4.12 and 200 percent zoom checked and recorded.
- [ ] `typography.md` committed; frontend-developer and design-system-builder handed the file list and scale.

## Reference files

- `references/type-selection.md`: read when choosing or pairing faces. What to read in a typeface, pairing rules, licensing models, and candidate faces by stance, free and commercial.
- `references/scales-and-rhythm.md`: read when building the scale or fixing rhythm. Ratios, anchors, measure, leading and tracking thresholds, hierarchy rules, and reading the script's output.
- `references/loading-and-fallbacks.md`: read when planning delivery. Formats, subsetting, variable fonts, preload, the `font-display` decision, and the metric-matched fallback recipe.
- `scripts/fluid-scale.mjs` and `scripts/font-inspect.mjs`: the two helpers, with their usage in their headers.
