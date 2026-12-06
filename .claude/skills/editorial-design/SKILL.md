---
name: editorial-design
description: Designs long-form and magazine-style pages: article and feature templates, column and grid decisions for reading, pacing with pull quotes, captions and drop caps, image-text relationships, and issue or index pages, checked for reading comfort at all six viewports. Use when a project has long-form content or article templates to build.
---

# Editorial design

Sets long-form content so it is a pleasure to read end to end: the article and feature templates, the columns and grid they sit in, the pacing devices that give the scroll rhythm, and the index pages that lead into them, written as `06-design/editorial-layouts.md`. Long-form is the one context where the reader has agreed to stay; the design's whole job is to keep that agreement.

Four rules matter most:

1. Reading comfort beats decoration at every decision. The measure, leading and density set in `typography.md` win over any device that interrupts them [studio opinion].
2. A pacing device earns its place by marking a beat in the argument: a pull quote repeats the point of its section, a break image lands where the argument turns. A device used for texture alone is noise [studio opinion].
3. One reading column. Multi-column body text on a screen under about 1100 px is for print nostalgia, not readers [convention].
4. The template is designed on the project's real article, longest and shortest both. Filler text hides every problem this skill exists to catch.

## Responsibility

Owns long-form and magazine-style layout: article, feature and essay templates, column and grid decisions for reading, pacing devices (pull quotes, drop caps, breaks, sidenotes), captions, image-text relationships, issue and index pages, and reading comfort across the six widths.

Not this skill: typefaces, scale, measure and leading (typography-mastery, which this skill consumes); the story, its order and its headlines (visual-storytelling); general page composition, grids and the graphic language (graphic-design); photography selection and treatment (photography-and-imagery); components the article uses (component-architecture).

Why long-form layout works as it does: `design-knowledge/07-layout-composition.md`.

## When to use

- Phase 6, once `typography.md` and `graphic-language.md` exist and the content plan shows long-form pages: write the templates.
- A blog, magazine, newsroom or knowledge base enters a project that had none.
- Critique finds long-form pages exhausting, monotonous or broken at small widths.
- An existing article set must move onto the new system.

## When not to use

- The site has no long-form content: the file is not written; note why in `DESIGN.md`.
- Marketing pages with a paragraph here and there: that is visual-storytelling with graphic-design.
- The type system itself is the problem: typography-mastery.
- Print or PDF editorial: out of scope for the studio unless the brief adds it.

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): `04-design-system/typography.md` (measure, leading, scale), `graphic-language.md` (grid, spacing), `03-creative-direction/narrative.md` (the story the articles serve), and the real content: the longest and shortest articles in the client's copy, or honest stand-ins labelled as such.

Produces:

- `06-design/editorial-layouts.md`: the template inventory with grid diagrams or greyboxes, the pacing rules with placement thresholds, caption and image-text standards, the index page patterns, and reading-comfort evidence at the six widths. The visual-designer writes it with the art-director.
- Greybox HTML for each template in `05-wireframes/wireframes/` when the grid decisions need seeing rather than reading.

## Method

### 1. Read the content honestly

Take the longest real article and count: words, images, tables, quotes, footnotes, embedded posts. This number set drives every later decision (a 900-word essay and a 4000-word feature are different templates). Also take the shortest, and any article with unusual content (a data piece, an interview, a timeline). Done when each template in the inventory names the content shape it serves.

### 2. Fix the reading measure and the page grid

The article column is `typography.md`'s body measure (aim near 60 characters [convention]). Around it, decide the page grid: a measure-centred column with symmetric gutters is the default; a wider content column with a margin rail (for sidenotes, related links, the contents list) suits features and documentation. The rail appears at 1024 and above; at 768 and below, its content moves inline or below [studio opinion]. The grid values come from `graphic-language.md`; nothing here invents a new gutter.

### 3. Template the article body

Rules in `references/article-templates.md`. Headline block (kicker, title, standfirst, byline, date, reading time), opening paragraph, body with subheads every 300 to 500 words [convention], and the devices of step 4. Reading time is stated honestly at about 200 to 250 words a minute [convention]. Two hard checks at 375: no line of body text outside the stated measure, and the headline wraps to at most three lines.

### 4. Place the pacing devices

Thresholds and construction in `references/pacing-devices.md`. The short version: a pull quote or break image every 500 to 900 words of unbroken text, pulled from the section it sits in, never adjacent to another device; a drop cap only on the opening paragraph of a feature, not on every article [studio opinion]; sidenotes instead of footnotes where the rail exists. Every device must be skippable: reading on should never require scrolling past a device that repeats content [studio opinion].

### 5. Set the image-text relationships

Rules in `references/pacing-devices.md`: inline images at body width, breakout images to the content column's edge, full-bleed only at section turns; captions sit under the image, aligned to its left edge, at the caption measure; text never wraps around an image on the web at any studio width [studio opinion]. Credit lines and alt intent are photography-and-imagery's; placement is ours.

### 6. Template the feature and the index

The feature (over about 1500 words, a lead image, a moment of art direction) may break the article grid at its opening and return to it; the argument for doing so is written in the file. Index pages (home of a magazine, category, author): the teasers list with image, title and standfirst in the grid of `graphic-language.md`, first teaser larger when there is an editorial lead choice, pagination or "load more" decided with the frontend-developer. Patterns in `references/index-pages.md`.

### 7. Greybox the contested decisions

When a grid or pacing decision is argued rather than obvious, build a greybox at `05-wireframes/wireframes/article-greybox.html`, open it with `node tools/qa/serve.mjs <dir>`, look at it at the six widths, and decide from the screen. Delete greyboxes once the decision is recorded.

### 8. Write the spec

`06-design/editorial-layouts.md`: template inventory (which shapes exist), the grid and measure decisions, the body template, pacing thresholds, image-text rules, index patterns, and the evidence. Each rule states its threshold; a rule without a number is a hope.

### 9. Verify reading comfort

On the greyboxes, or the built pages when they exist: the longest real article at 375 and 1440, checking the measure, the device rhythm, the subhead spacing and that nothing in the rail overlaps the column. Run the overflow check (`node tools/qa/run-qa.mjs --url <url> --project <slug> --only overflow,console`) when a build exists. Record the widths checked and the longest article used as the evidence block.

## Worked examples

### Saltmarsh House journal (fictional)

A hotel's journal: articles 600 to 1800 words, one image every 300 to 500 words. One template, one feature variant. Spec excerpt:

```markdown
Article: measure 66ch centred; rail none. Subheads step 2, every 400 words.
Pull quotes: one per article over 900 words, set at step 3, indented 0,
bordered left with the accent rule; pulled from the section it sits in.
Drop cap: features only, opening paragraph, two lines deep, in Fraunces.
Images: inline at body width; the lead image full-bleed at the section turn.
Index: three teasers, first at 2x width, journal home only.
```

Evidence: longest real article 1740 words, 6 images; checked at 375 and 1440; subhead every 380 to 460 words in practice.

### The Tallyboard changelog and guides (fictional)

Documentation-shaped long-form: guides 2000 to 4000 words with tables and code. Rail at 1024 and above carrying the page's contents list and sidenotes; tables and code blocks break out to the content column; pull quotes replaced by callouts for warnings, at most one per screen. Index: all guides, grouped by product area, no images, title plus standfirst only.

## Quality criteria

- Every template names the content shape it serves; the longest real article was used, not filler.
- Body measure at every studio width equals `typography.md`'s, checked on the real text.
- Pacing devices sit inside the stated thresholds, mark real beats, and never stack.
- No text wraps around an image; captions align to the image's edge.
- Subhead spacing is even; the reader always knows where they are in the piece.
- Index teasers fit the graphic language's grid, and the first-teaser decision is editorial, not mechanical.
- Reading comfort verified at 375 and 1440 minimum, with widths and article named.

## Common failure modes

| Failure | Correction |
| :- | :- |
| Two-column body text on a laptop width | One column; columns are for print and very wide screens with short items |
| A pull quote on every screen regardless of length | The 500 to 900 word threshold; devices mark beats |
| Drop caps on every article | Features only, one paragraph |
| Captions centred or wider than their image | Align left to the image edge, caption measure |
| Sidenotes rendered as endnotes on mobile | Move the rail's content inline at 768 and below, in reading order |
| Feature opening that never returns to the grid | Return to the measure within the first screen of body text |
| Devices that block the reading path | Skippable by scroll; a device never interrupts a sentence's screen |

## Final verification checklist

- [ ] Longest and shortest real articles read; template inventory matches the content shapes.
- [ ] Grid and measure decisions recorded with numbers, taken from `typography.md` and `graphic-language.md`.
- [ ] Pacing thresholds stated and met on the real article; no stacked devices.
- [ ] Caption, image-width and wrap rules stated; full-bleed only at section turns.
- [ ] Index patterns recorded with the teaser grid and the lead decision.
- [ ] Greyboxes built for contested decisions and deleted after.
- [ ] Reading comfort checked at 375 and 1440 on the real text; evidence block filled.
- [ ] `editorial-layouts.md` committed and linked from `DESIGN.md` when the project has long-form.

## Reference files

- `references/article-templates.md`: read when templating the body. The headline block, subheads, reading time, opens and closes, sidenotes and footnotes, tables and code in long-form.
- `references/pacing-devices.md`: read when placing pull quotes, drop caps and images. Thresholds, construction, image-text relationships, caption standards.
- `references/index-pages.md`: read when designing the issue or index pages. Teaser patterns, lead decisions, pagination behaviour, empty and loading states.
