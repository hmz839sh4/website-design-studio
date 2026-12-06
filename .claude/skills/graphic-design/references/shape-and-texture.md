# Shape and texture

Read when fixing the shape and line vocabulary (Method step 4) or deciding pattern and texture. The vocabulary is small on purpose: a reader should learn the brand's marks in one visit and see them repeat.

## Rules and lines

- One to three line weights total (for example 1, 2, 4 px at reference size), each with a legal use: hairline for separation, mid for grouping, heavy for emphasis or the graphic idea's device.
- A line is either a separator (between content) or a device (carrying the idea). Decorative lines that do neither are deleted.
- Dashes, dots and double rules are one-off decisions recorded where made; they do not enter the vocabulary unless used twice.

## Corner radii

- One radius scale, from the art direction's softness: 0 (technical brands) to 2 to 4 px (quiet) to 8 and above (friendly, consumer). The scale is 2 or 3 values, applied by element class (controls, cards, media), never by taste per file.
- Nested radii follow the inner-outer relationship (a nested corner is the outer radius minus the padding) or go square; a guessed nested radius reads as a defect at QA [convention].

## Shapes

- The brand's silhouettes: one or two (the arch, the ticket, the bar). Each recorded with its construction (proportions in grid units) and its legal uses.
- Shape vocabulary interacts with icons and illustration: icons may use the silhouette as their container; illustrations may use it as their frame. Nothing else borrows it ad hoc.
- A shape used once is a decoration; used twice it starts to be vocabulary; used three times it is the brand's [studio opinion].

## Elevation and depth

- The depth devices, in order of quietness: rule line, tonal shift (raised surface), shadow. The spec names which the brand uses and where each is legal.
- Shadows, when used: one or two levels, small and soft for raised cards, larger for overlays; the values live in the design system's elevation tokens, not in page CSS.
- A brand whose idea is flat (Tallyboard) declares no shadows and the declaration is enforced in QA.

## Pattern and texture

- A texture must survive two questions: does it come from the art direction (paper grain, printed half-tone, brushed metal), and does it read at 375? Textures that only read on a 1440 hero are decoration for one viewport [studio opinion].
- Patterns (repeating marks) are built from the shape vocabulary, at low contrast against the ground (the `line` role or a wash), and never behind body text.
- File rules: SVG for marks and patterns; a texture photo is an image, subject to photography-and-imagery's formats and weights. Performance-audit owns the measured cost; this spec owns whether it ships at all.
- One texture per brand is the default; a second needs the art-director's signature in `PROJECT.md` [studio opinion].

## When the answer is nothing

The most common correct decision here is none: no pattern, no texture, no extra shape. The spec records the decision explicitly ("no texture; the paper feel comes from the neutral hue and the hairlines") so a later session does not re-litigate it.
