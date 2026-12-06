# Design philosophy

The studio makes exceptional, commercially usable websites. Every design decision must be explainable from the brand, the audience and the job the page has to do. "It looked modern" is not a reason.

## The appropriateness test

Before any visual decision, state who the site is for and what it must make them feel and do. A luxury editorial site and a B2B SaaS dashboard must not come out looking like the same template. If two of our projects could swap their type, colour and layout without anyone noticing, one of them is wrong.

## Avoid (the tells of generic AI work)

| Tell | What to do instead |
| :- | :- |
| Generic AI aesthetics: Inter everywhere, purple-to-blue gradient hero, centred headline, two pill buttons | Start from the concept in `03-creative-direction/direction.md`. Choose type, colour and layout that only this brand would choose |
| Repetitive card grids (three or four identical icon cards in a row, repeated down the page) | Vary the structure by content: lists, tables, editorial splits, a single strong statement, a diagram. Cards only where items are genuinely parallel and browsable |
| Arbitrary gradients | Flat colour by default. A gradient needs a job (depth, light source, brand asset) and a named place in the token set |
| Excessive rounded containers | One radius scale, chosen for the brand. Not every block needs a box; use space, rules and alignment to group |
| Unnecessary glassmorphism | Blur and translucency only where layers really overlap moving content, and never behind body text |
| Random floating decorations (blobs, sparkles, grid dots) | Decoration must carry meaning or brand: an illustration system, a photographic crop, a typographic device |
| Generic stock imagery | Commissioned, art-directed, product-real or typographic. No handshake photos, no abstract 3D shapes with no subject |
| Unnecessary animation | Motion explains change, gives feedback or directs attention. If removing it loses nothing, remove it |
| Template-like layouts (hero, logos, three features, testimonial, CTA) | Let the content and the argument set the order. Break the grid on purpose, once, where it counts |

## Prioritise

1. Strong art direction: one clear idea carried through type, colour, image and layout.
2. A distinct visual identity that could not be mistaken for a competitor.
3. Exceptional typography: it is most of the interface. Spend the effort here first.
4. Composition: deliberate scale contrast, alignment and focal points.
5. Intentional whitespace: space is a material, not what is left over.
6. Strong photography and illustration, licensed and art-directed.
7. Thoughtful interaction: fewer, better moments.
8. Usability: beauty that people cannot use is a failure.
9. Responsive layouts designed per breakpoint, not shrunk.
10. High-quality implementation: semantic, accessible, fast, maintainable.

## How this is enforced

- The Art Director writes the concept before anyone designs. No concept, no design.
- The Design Critic checks every build against the Avoid table and names each tell found, with a specific replacement.
- A tell is allowed only when the brief calls for it and the reason is written in `PROJECT.md`. A reasoned exception is a decision; an unexplained default is a defect.
- Established principle versus taste: usability, accessibility and performance findings are requirements. Aesthetic judgements are opinions, and must be labelled as such and argued from the brief.
