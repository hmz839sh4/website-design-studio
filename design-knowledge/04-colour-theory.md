# Colour theory

Why the colour rules in colour-theory hold: the perceptual reasoning behind OKLCH, contrast discipline and mode mapping.

## Why OKLCH

A palette must step evenly in lightness and re-map honestly between modes. OKLCH's lightness is perceptual: two colours at the same L read as equally bright across hues, which is what makes even ramps, matched chart series and honest dark modes possible [established, the OKLab paper's design goal]. HSB lightness, the habit most tools trained, is not perceptual: a "80 percent" yellow reads white and a "80 percent" blue reads navy. A studio that builds ramps in OKLCH stops discovering these surprises at QA [studio opinion].

## Why colour is roles, not swatches

A palette of swatches invites per-page picking, and per-page picking is how a site drifts. Roles (surface, text, accent) make every use a decision with a name, which makes drift visible in review and cheap to fix [studio opinion]. The naming rule also carries the theming: a role can change value per mode; a swatch can only be re-picked.

## Why contrast is computed and truncated

WCAG's contrast ratio is arithmetic on relative luminance, with defined thresholds: 4.5:1 for text, 3:1 for large text and non-text [established]. Two disciplines follow. First, computed, never estimated: the eye is famously wrong about contrast, especially for its own designs. Second, truncated, never rounded up: the thresholds are floors, and 4.49 is below the floor no matter how close [studio rule].

## Why the pair, not the colour, is the unit

A colour alone has no contrast; a colour on a surface does. This is why the spec's proof is a matrix of pairs, including the pairs people forget: placeholders, focus rings, labels on accent fills, text on washes. A palette approved on swatches fails on the first form; a palette approved on its matrix survives the audit [studio opinion].

## Why dark mode is mapped by hand

Inversion fails for three reasons [convention, widely re-learned]:

1. Perceptually, a light surface's shadow logic does not invert; elevation on dark needs different devices.
2. Chroma reads differently on dark grounds: an accent that carried text at L 0.45 on light needs L 0.7 plus on dark to stay readable and calm.
3. Pure black and pure white both vibrate on large areas; the recipe's L 0.2 surfaces and L 0.93 text exist to stop the hum.

Mapping each role by hand, then re-running the matrix in both modes, is slower than inverting and correct [studio rule].

## Why proportion is part of colour

Accent at 10 percent reads as intent; at 30 it reads as paint, and the palette stops communicating priority because everything is emphasised [convention, the classic 60-30-10 split adapted]. Proportion is checked in screenshots, not asserted: it is the one colour property a matrix cannot prove [studio opinion].

## Why semantics follow the palette

Borrowed semantic colours (a framework's red and green) read as someone else's brand and rarely pass the palette's own pairs. Built on the palette's chroma stance, they carry the brand's voice even when they say "error" [studio opinion]. And because about 8 percent of men carry a red-green colour vision deficiency [established], semantic colour never works alone: the icon and the word carry the message, the colour speeds it.
