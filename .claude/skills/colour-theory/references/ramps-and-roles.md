# Ramps and roles

Read when building a ramp (Method steps 2 to 3) or assigning roles (step 4). The commands are in the skill; this file holds the hue anchors, the construction rules and the vocabulary.

## OKLCH in one paragraph

OKLCH is a cylindrical form of the OKLab perceptual colour space (Björn Ottosson, 2020) [established]. L is perceptual lightness 0 to 1, C is chroma (saturation) 0 to about 0.4 in sRGB, H is hue in degrees. Two colours at the same L read as equally bright even at different hues, which is what makes even ramps and honest dark modes possible. It is a standard CSS colour function in every current browser [established]. The script converts both ways and refuses to lie about the sRGB gamut: every step prints the max chroma available at its lightness.

## Hue anchors

Approximate OKLCH hue angles for named colours; treat them as anchors, not boundaries [convention]. Check the rendered result, especially between 20 and 110 where one hue step moves fast.

| Name | Hue | Notes |
| :- | -: | :- |
| Red | 25 to 35 | Error territory |
| Orange | 55 to 70 | Warning territory |
| Yellow | 90 to 110 | Peaks in sRGB chroma; rarely a text colour |
| Green | 135 to 155 | Success territory; 150 is a balanced green |
| Teal | 175 to 195 | |
| Blue | 240 to 265 | Trust, finance, links |
| Purple | 290 to 310 | |
| Magenta | 330 to 350 | |

Warm neutrals live near the temperature hue of the brand: 60 to 80 reads paper and wood, 250 to 260 reads slate and glass. A neutral at hue 0 with chroma 0 is a true grey and reads colder than any of them.

## Neutral ramps

- Chroma cap 0.005 to 0.02. Above 0.02 the "neutral" starts competing with the accent [studio opinion].
- The default steps (L 0.98 down to 0.2) cover every interface need. Add custom steps only for a raised surface that must sit between two defaults.
- Pick text and surface from one ramp. The gap between body text (L 0.2 to 0.3 on light) and the surface is what makes the page readable; the muted text role sits one to two steps above body, not halfway.
- The line role at L 0.85 on a light surface is decorative; when it must indicate state (input borders), use the deep neutral or the accent so it clears 3:1.

## Accent ramps

- Take three steps minimum: wash (L 0.9 or above, chroma a third of the cap), mid (L 0.55 to 0.7, the fill for hovers and large blocks), deep (L 0.4 to 0.5, the text-safe step).
- The deep step is decided by the contrast requirement, not by looks: links and button labels need it at 4.5 on the light surface. Test before building the rest of the palette on top of it.
- Two accents (primary and secondary) is the maximum before the roles blur; a secondary accent should differ in hue by at least 60 degrees or it reads as an error [studio opinion].

## Role vocabulary

One word per role, used again as the token name (design-tokens-and-theming):

| Role | Holds | Typical light-mode source |
| :- | :- | :- |
| `surface` | Page background | Neutral 50 or 100 |
| `surface-raised` | Cards, headers, footers | Neutral 100 or 200 |
| `text` | Body and headings | Neutral 900 |
| `text-muted` | Captions, secondary | Neutral 700 |
| `line` | Rules and decorative borders | Neutral 200 |
| `accent` | The brand colour, links, primary action | Accent deep step |
| `accent-wash` | Tinted backgrounds, selected states | Accent wash step |
| `success`, `warning`, `error`, `info` | Semantic | See the semantic reference |

If a colour cannot be named with these, it is either a state of another role (`accent` at hover) or it does not belong in the spec.

## Proportion

Roughly 60 percent surface, 30 percent raised and wash together, 10 percent accent [convention, the classic interior-design split]. The checks that matter: at 375 the accent is one or two moments; a section of accent-wash larger than the viewport reads as a surface and should be one; the primary button is the only saturated fill above the fold unless the brief demands drama [studio opinion].
