# Contrast and modes

Read when writing `palette.json` (Method step 5) or building a dark mode (step 6). The script enforces everything here; this file explains the thresholds and the file format.

## Thresholds (WCAG 2.2 level AA [established])

| Requirement | Ratio | Applies to |
| :- | -: | :- |
| Text contrast | 4.5:1 | Body text of any size |
| Large text | 3:1 | 24 px, or 18.66 px bold and above |
| Non-text contrast | 3:1 | Input borders, focus rings, icons, chart lines, toggle tracks (SC 1.4.11) |
| No requirement | - | Decorative rules, invisible spacers, disabled controls |

Ratios are truncated to two decimals, never rounded up [established, the ratio formula has no defined rounding, so studios take the safe side]. 4.49 fails. The script prints the truncated value.

Pairs people forget: placeholder text (4.5, it is real text), button labels on accent fills (4.5), focus ring against the surface on both sides of it (3:1), text over an accent-wash (the wash is the background now), muted text on raised surfaces, and error text on a tinted error background.

## The palette.json format

```json
{
  "modes": {
    "light": {
      "surface": "oklch(0.98 0.014 70)",
      "text": "oklch(0.27 0.015 70)",
      "accent": "oklch(0.45 0.12 28)",
      "error": "oklch(0.45 0.16 25)"
    },
    "dark": {
      "surface": "oklch(0.21 0.01 255)",
      "text": "oklch(0.93 0.01 255)",
      "accent": "oklch(0.75 0.13 160)",
      "error": "oklch(0.7 0.15 25)"
    }
  },
  "pairs": [
    { "fg": "text", "bg": "surface", "use": "Body text", "min": 4.5 },
    { "fg": "accent", "bg": "surface", "use": "Link", "min": 4.5 },
    { "fg": "error", "bg": "surface", "use": "Form error", "min": 4.5, "modes": ["light", "dark"] }
  ]
}
```

Rules: `"colours"` instead of `"modes"` for a single palette. `"min": 0` records a pair with no requirement (use it for decorative lines, so they stay visible in the file). `"modes": ["dark"]` limits a pair to those modes, for the rare pair that only exists in one. Unknown roles in a pair are an error, not a skip.

Aim for 12 to 20 pairs on a marketing site: body, muted, heading if different, link, two button directions, placeholder, line, focus ring, each semantic colour, and the same set on the raised surface where it differs. A file with 4 pairs has not been thought through [studio opinion].

## Fixing a failing pair

Fix the ramp, not the pair:

1. Text on surface fails: move the text role one step deeper (or the surface one step lighter) and re-run. Do not nudge the hex by hand; the ramp is the system.
2. Accent on surface fails for links: take the accent's deep step lower in L until it passes, or reserve that hue for large fills and let links use a darker mix.
3. Label on accent fill fails: lower the fill step's L. A dark label on a light accent often beats white on a deep accent.
4. A pair passes in light and fails in dark: the dark accent was not lifted enough; move it one step and re-run both modes.

## The dark mode recipe

1. Surfaces: a new low ramp or the same ramp read downward, L 0.2 to 0.3 for the page surface. True black (L 0) is not used: it makes shadows impossible and halation painful for astigmatic readers [convention].
2. Text: L 0.9 or above, chroma halved from the light mode's text. Pure white on dark hums; L 0.93 reads calmer [studio opinion].
3. Accent: lifted one to two steps from the light mode's text step, chroma about the same. An accent that worked at L 0.45 on light usually works at L 0.7 to 0.75 on dark.
4. Lines and borders: one step above the surface, and the non-text 3:1 pairs re-checked, because dark surfaces eat borders.
5. Semantic: each colour re-chosen, not inverted; error on dark usually needs L 0.65 to 0.7 to pass as text.
6. Re-run the matrix with both modes in the file. Exit 0 across all modes is the gate, and both mode's screenshots go to the verification evidence.

Shadow and elevation on dark surfaces belong to design-system-builder; only the colour values are decided here.
