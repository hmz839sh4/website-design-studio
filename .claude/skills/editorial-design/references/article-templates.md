# Article templates

Read when templating the article body (Method step 3). Holds the block-by-block construction rules. The measure, leading and type steps come from `typography.md`; this file never restates them.

## The headline block

Order, top to bottom: kicker (category or series, small caps label), title (display step, the largest text on the page), standfirst (one or two sentences at subhead size, the promise of the piece), byline, date, reading time. All five present on a feature; kicker and reading time optional on a short note.

- Title wraps to at most three lines at 375; a longer title is edited, not shrunk.
- Standfirst is text, not decoration: it states what the reader will get. It sets at the subhead step, its own measure, no border box [studio opinion].
- Byline and date set on one line at caption size, muted text, no avatar unless the author is the product (a personal brand, a letter).

## Reading time

Words divided by about 200 to 250 a minute, rounded to the minute, stated as "8 min read" [convention]. Never invented: count the real copy. A guide over 10 minutes gets the contents treatment (below).

## Body blocks

- **Opens.** The first paragraph sets the measure the eye will hold for the whole piece; no device inside it on a standard article. A feature may open with a drop cap (pacing reference).
- **Subheads.** Every 300 to 500 words [convention]. They are the reader's map: informative ("Choosing the measure"), never decorative ("Thoughts"). Level 2 in body text weight or one step up; a level 3 subhead in an article is usually a list pretending not to be one.
- **Paragraphs.** Two to five sentences on screen; a paragraph that fills a phone screen is split with the writer's agreement, never by the designer alone [studio opinion].
- **Lists.** Punctuated lists keep the reading voice; a list of over about six items becomes a table or a stepped block [convention].
- **Quotes inside text.** Inline with quotation marks; a quote promoted to a pull device is a pacing decision (pacing reference), not a formatting one.
- **Links.** Inline, underlined, per the colour spec; never a "read more" dump at the end of the piece.

## Tables and code in long-form

- Tables break out to the content column's edge when body width clips them; never wider than the content column; horizontally scrollable only as a last resort, with the first column pinned where the stack allows it.
- Code blocks keep their own measure, a mono at 0.9 of body size, and a language label; they never participate in the reading measure.
- Both get even top and bottom space equal to the subhead space, so the eye treats them as blocks, not interruptions.

## Sidenotes, footnotes and contents

- **Sidenotes** (the Tufte pattern) sit in the margin rail at 1024 and above: superscript number in text, the note in the rail at caption size. At 768 and below they render inline, in reading order, as an indented small-text block with the same number [convention for this pattern on the web].
- **Footnotes** are the fallback when there is no rail: a numbered list at the end, back-links included; on a phone, endnotes far from their anchor lose readers, so prefer sidenotes wherever the grid allows [studio opinion].
- **Contents list** on pieces over about 1500 words with three or more subheads: the subhead list at the top, anchor-linked, or in the rail where one exists. It is navigation, so it also appears in the accessibility tree as a nav [convention].

## Opens and closes

- The close: a linked next article (or a plain end mark), never an abandoned wall of related content. The related block is capped at three and lives in the index pattern's teaser form.
- Corrections and updates: dated, at the foot, caption size; never silently edited [convention, editorial trust].

## What the article template never contains

A hero image over the title on a standard article (that is the feature variant), autoplaying media inside the reading path, or an overlay that interrupts reading. Interruptive patterns belong to conversion-rate-design and need its ethical test applied first.
