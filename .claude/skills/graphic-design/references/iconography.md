# Iconography and illustration

Read when drawing, licensing or checking icons (Method steps 5 and 7), or writing illustration rules (step 6). Icons are typography for concepts: systematic, sized to a scale, and readable before they are admired.

## The drawing grid

- ViewBox 24 by 24; a 2 px padding margin inside it, so strokes do not clip; key shapes on the pixel grid.
- One stroke weight per set at 24: 1.5 px (quiet, editorial) or 2 px (technical, product). Mixed weights inside a set read as a mistake.
- Caps and joins consistent: round for friendly brands, square for technical; corners to match the brand radius stance or the stroke's own geometry.
- Fill icons are a separate decision from line icons; a set is one or the other, never both for the same concept.

## Sizes

- 16, 20, 24 for interface icons; a 16 px rendering is redrawn or adjusted, not scaled down blindly: at 16, detail is deleted, strokes may go to 1.5 if the set is 2 at 24 [convention].
- Nothing above 24 is an icon: larger marks are illustration or a device, with their own rules.
- Icons sit on the text baseline metrics: paired with a label, the icon's optical centre aligns to the x-height, and the pair's gap is a spacing token.

## Metaphors

- List the project's real concepts and fix one metaphor per concept, written into the spec: the same concept never appears as two icons, and two concepts never share one.
- Choose metaphors the audience already knows (magnifier for search, funnel for filter); a novel metaphor needs a label beside it, always [convention].
- The set is finished only when the wireframes' icon moments are all covered; an icon added later follows the spec or the set is revised.

## Licensing

- Drawn in-house: owned, no licence needed; record who drew it.
- Licensed pack: one pack, its licence recorded in the spec (Lucide is ISC, Feather MIT, Phosphorus MIT as common examples; check the pack's own licence file, do not trust memory), and any icon that reads off-brand is re-drawn to the system's grid and stroke.
- AI-generated icons: treated as drafts, never shipped unreviewed; they rarely hold a consistent grid or stroke [studio opinion].

## The SVG production standard

- `<svg viewBox="0 0 24 24">` with `fill="none"` and `stroke="currentColor"` for line icons; no `width` or `height` attributes inline (the component or CSS sizes it).
- No presentational attributes the tokens own: no `fill="#..."`, no inline opacity that fights the colour spec. Colour arrives by `currentColor` or a token class.
- `aria-hidden="true"` on icons inside a named control (the control carries the name); a standalone meaningful icon is content and needs `<title>` and a role. Empty `<title>` elements are removed.
- Optimised before entering `assets/icons/` with the current SVGO release (check its docs; the studio runs no global install, so use `npx` with the version pinned by the project).
- The file name is the metaphor name (`search.svg`, not `icon-3-final.svg`).

## Illustration rules

Written only when the art direction includes illustration; otherwise the spec says "no illustration" and this section is closed.

- Style fixed in four decisions: line or flat or textured; the palette slice (two to four colours from `colour.md`); the composition frame (the brand silhouette or the content box); the level of detail (matching the icon stroke's weight).
- Human figures: drawn with the same respect the brand photographs people; avoid stereotype, caricature and stock poses [studio opinion]. When in doubt, abstract the figure.
- Uses: empty states, feature moments, explanation sequences. Not: logos, icons' jobs, or filler decoration.
- Source honesty: commissioned or drawn work is recorded with its maker and licence; AI-generated illustration is labelled in the spec as such and reviewed against the style rules before use.
- Illustration ships as SVG where drawn, in the image pipeline where raster (photography-and-imagery owns formats; performance-audit owns weight).
