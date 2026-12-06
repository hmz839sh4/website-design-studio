# Crops and delivery

Read when fixing crops (Method step 7) or handing files to engineering (step 9). The crop table is the contract between the placement and the file: one row, decided once, holding at both ends of the viewport range.

## The crop table

One row per placement:

| Placement | Master | Ratio | Focal point | Notes |
| :- | :- | :- | :- | :- |
| Home hero | home-master.jpg | 3:2 at 1440, 4:3 at 375 | Bed's left third (0.33, 0.42) | Text overlays the right; keep the window light clear |
| Room card | rooms-04.jpg | 3:4 | The chair (0.5, 0.55) | |
| Feature full-bleed | coast-master.jpg | 21:9 | The path (0.5, 0.6) | Horizon never cuts mid-card |

Rules:

- The focal point is written as fractions of the master (x, y from top left), so any tool can reproduce the crop.
- A ratio may change per breakpoint when the subject needs it (a hero that holds 3:2 at 1440 often needs 4:3 or 5:4 at 375); both rows are stated, and the focal point serves both.
- The subject test: headroom above a person, the product whole, the horizon not grazing the subject. Checked at 375 and 1920 before the row is final.
- The overlay test: where text sits on an image, the crop must leave the text's region quiet, and the pair is checked by the colour spec's rules for text over images (the scrim or the wash is a colour-theory decision; this table says only where the quiet region is).

## Formats and the ladder

Current practice, checked against the support matrix at build time [established for the formats; the percentages are not asserted here]:

1. AVIF first where the build's image pipeline can produce it; WebP as the broad fallback; JPEG as the final fallback for old engines.
2. The pipeline (Next.js image, Astro image, an `<img>` with `srcset`) is chosen by frontend-engineering and responsive-design; this spec states the ladder and the per-placement weight targets they must be able to hit.
3. Masters stay full quality in `assets/images/`; the build derives every served size. Never hand-edit a derived file.
4. PNG only for graphics needing transparency that SVG cannot serve; photographs are never PNG.

## Weight targets

Per placement class, as targets performance-audit measures and reports against [studio opinion, aligned with common budgets]:

| Placement | Target |
| :- | :- |
| LCP hero (the page's largest, usually first) | Under 150 KB served, preloaded |
| Full-bleed section image | Under 200 KB |
| Card image | Under 40 KB |
| Thumbnail | Under 20 KB |
| Texture or mood plate | Under 80 KB, or reconsider whether it ships |

Two rules that carry most of the value: the LCP image is preloaded and everything else is lazy (`loading="lazy"` at implementation, responsive-design's markup), and no image file is served larger than its largest rendered size [convention].

## Alt intent

Written per placement in the spec, three kinds:

1. **Content image:** one sentence of intent, not the final alt text ("the room and its sea view; the copy names the room"). The page writer or the accessibility-audit writes final alt from the intent.
2. **Decorative image:** marked `decorative`; the built page gets `alt=""` (the audit checks it).
3. **Functional image (inside a link or button):** the control's name, not a description; flagged to component-architecture.

Filename and caption are never alt text; the intent line exists to stop both.

## The handoff block

Per placement, engineering receives: master file path, focal point, ratios per breakpoint, the ladder, the weight target, the alt intent, and the preload or lazy flag. Responsive-design writes the markup; performance-audit measures the result; this file's table is the input both of them point at.
