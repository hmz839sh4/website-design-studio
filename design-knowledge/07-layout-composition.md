# Layout composition

How a page's structure carries its argument: order, weight, grouping, and the moves that make a layout read as designed.

## Composition is an argument

A layout is not a container for content; it is the order the content is encountered in. The reader sees the layout before reading a word: what is big, what is dark, what sits alone, what repeats [established, pre-attentive processing and visual hierarchy research]. So the first composition question is not "where does this go" but "what must the reader believe by the end, and in what order" [studio opinion]. That order is narrative.md's job (visual-storytelling); the layout's job is to make it visible.

## The three weights

Every screen can carry roughly one dominant element, a few supporting ones, and the rest as texture [convention, the classical figure-ground hierarchy]. The failure mode of generic sites is flatness: ten equal cards, no dominant, no direction. The fix is not decoration; it is a decision about which element owns each screen [studio rule]. Size and isolation are the strongest tools, colour and weight the secondary ones (see `02-visual-hierarchy.md`).

## Grouping before styling

Proximity and enclosure do the grouping work before any border or background exists (Gestalt [established]). A layout that groups by space needs fewer boxes; a layout that groups by boxes needs more borders, and box-on-box is the visual signature of the generic dashboard [studio opinion]. The studio's preference order: space first, then rules (borders, dividers), then surfaces (backgrounds), then containers (cards), taking the cheapest device that still reads [studio opinion].

## Asymmetry, tension and the edge

Centred everything reads as safe; asymmetry reads as intent, because it is a choice someone had to make [studio opinion]. The reliable asymmetric move is a dominant mass balanced by a small counterweight: a large image left, a narrow text column right. Equal columns are the layout of last resort, used when the content is genuinely equivalent and never as a default [studio rule].

Edges matter as much as centres: elements that align to the same edge read as one system, and the viewport's edge is the cheapest alignment available. Equal edges, the rule the frontend-design checker enforces: padding that starts and ends the same way down the page [convention, the finish-gate practice].

## The scroll as a sequence

A page longer than one screen is a sequence of screens, and composition continues vertically: alternation of density (a tight screen after an open one), consistent section openings, and a rhythm that keeps the reader moving (see `05-spacing-systems.md` on section rhythm). Every screen of the scroll gets the three-weights test; a screen that is all texture is where readers leave [studio opinion].

## Where the rules bend

The brief can ask for a dense, uniform grid of real data, and that is correct for it: composition serves the content's nature (a 13-row pricing table is not improved by asymmetry). A client's recorded preference overrides a studio opinion; it never overrides legibility: the measure, the contrast and the dominant element survive every style [studio rule].

## The studio's test

Squint at the screenshot: if you can name which element owns each screen and which group belongs to which, the composition holds; if it is a texture of equals, it does not [studio opinion, the squint test's long practice].
