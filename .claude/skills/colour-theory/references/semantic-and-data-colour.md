# Semantic and data colour

Read when building semantic colours (Method step 7) or chart palettes (step 8). Semantic colour is interface grammar: it must be instant, unambiguous and consistent with the palette's chroma stance, never borrowed from a framework's defaults.

## The four semantic hues

| Role | Hue | Text step (light mode) | Notes |
| :- | -: | :- | :- |
| `success` | 145 to 155 | L 0.45 to 0.5 | Greens need depth to pass 4.5; check at 150 |
| `warning` | 70 to 85 | L 0.5 to 0.55 | Yellow-orange; at hue 90 it collides with brand yellows |
| `error` | 25 to 30 | L 0.45 to 0.5 | Red text on light surfaces is the hardest pair; verify, do not assume |
| `info` | 240 to 255 | L 0.45 to 0.5 | Only when the interface needs a fourth notice type |

Each role gets three steps: a wash (tinted background for banners and callouts), a mid (icons, icons on wash, large indicators) and a text step (proven at 4.5 on every surface in every mode). The chroma cap follows the palette's stance, within 0.02 of the accent's cap, so semantic colour reads as this brand's grammar [studio opinion].

## Hue-independent signalling

Colour never carries the message alone. Congenital red-green colour vision deficiency affects about 8 percent of men and about 0.5 percent of women with Northern European ancestry [established], and acquired deficiency (age, medication, environment) touches more. Rules:

- An error is an icon plus a word ("error", "invalid email"), never a red border alone.
- Success and error states differ in something other than hue: icon shape, position, or wording.
- Chart series that must be told apart get pattern or direct labelling when there are more than four (below).
- Links inside body text get an underline or an equivalent non-colour cue if the accent hue is close to the text hue.

The full audit of the built result is accessibility-audit's; this spec's duty is to make it passable by design.

## Categorical palettes (charts)

- Up to about 6 categorical hues is the practical limit before adjacency confusion; above 4, prefer direct labelling over a legend [convention].
- Build them at one lightness (L 0.65 to 0.7 on light surfaces) so no series reads as more important [established property of OKLCH: equal L, equal perceived weight].
- Spread hues at least 40 degrees apart, and order them so adjacent series differ in hue, not in brightness.
- Re-check every series against the chart background at 3:1 for SC 1.4.11 when the series is a line or a point [established]; fills inside a labelled bar or map region carry no ratio requirement but still need to be distinguishable from neighbours.
- Build the dark-mode set at a higher lightness (L 0.7 to 0.75) with the same hues; never reuse the light set on dark.

## Sequential ramps (magnitude)

- One hue, a lightness ramp of 5 to 7 steps, chroma held roughly constant or peaking at the middle steps. Two hues (the classic red-to-blue divergence) only for data with a meaningful midpoint.
- Endpoints must be distinguishable at a glance; step gaps equal in L, and the top step still inside sRGB (the ramp command's gamut column).
- Labels or tick values sit on the page surface, not on the ramp; check their pair in the matrix.

## When the brief has no data surfaces

Skip step 8 and say so in the spec's constraints block. A palette carrying unused chart hues is inventory that will drift [studio opinion].
