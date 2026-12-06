# Pacing devices

Read when placing pull quotes, drop caps, breaks and images (Method steps 4 and 5). A device earns its place by marking a beat in the argument. Placement without a beat is decoration [studio opinion].

## Rhythm thresholds

Count from the last device or subhead, whichever is nearer:

| Device | At least every | Never | Notes |
| :- | -: | :- | :- |
| Subhead | 300 to 500 words | Two in one screen at 375 | The base rhythm |
| Pull quote or break image | 500 to 900 words of body | Adjacent to another device; before the first subhead | The mid rhythm |
| Full-bleed image | A section turn | Inside a section | Also the feature's lead |
| Callout (guides) | One per screen at most | Stacked | Replaces pull quotes in documentation |

Under about 900 words total, an article carries no pull device at all: the piece is short enough to breathe on subheads alone [studio opinion].

## Pull quotes

- Pulled from the section it sits in, verbatim or tightened with the writer's knowledge; a quote that appears nowhere near its source text breaks trust [convention].
- Set at display or subhead step, its own line height, indented to sit inside the measure (indented 0, or to the text column's left edge), with a short accent rule or quotation mark device consistent with the graphic language.
- Length: 15 to 30 words, one or two sentences. Longer is an excerpt, a different device.
- Never carries a link, never sits inside a paragraph, and never repeats the immediately preceding sentence (that is where lazy implementations fail; check the real text).

## Drop caps

- Features only, first paragraph only [studio opinion].
- Two to three lines deep; the `initial-letter` property is the clean tool where the browser supports it, with the float fallback (`::first-letter`, floated, sized in em) where it does not; check current support for the target browsers before choosing, and set the fallback's spacing by hand because optical alignment differs per face [established limitation].
- The letter takes the display face, the following few words often in small caps in classic layouts; with both, check the first line's baseline against the next lines.

## Sidenote and margin devices

Sidenotes carry references and asides, never plot. A pull quote in the rail is a different device (a "margin quote") and doubles the rhythm count for pacing purposes.

## Image-text relationships

| Placement | When | Rules |
| :- | :- | :- |
| Inline | The default | Body width, caption below, one vertical space above and below |
| Breakout | The image earns width | To the content column's edge, not the page's; caption aligns to the image edge |
| Full-bleed | Section turns, features' leads | Edge to edge; the caption returns to the measure and aligns to it |
| Wrapped | Never on the web at studio widths | Text around images reads badly on screens [studio opinion] |

Vertical rhythm: the space above an image equals the space below it, and both equal or exceed the paragraph space; an image tight to the text above and loose below is the classic drift error. Two images in a row only as a deliberate pair device with a shared caption.

## Captions

- Below the image, aligned to its left edge (or the measure's, when the image is full-bleed), caption size, muted text, caption measure (30 to 45 characters).
- Form: what it shows, then credit. "The walled garden at dusk. Photo: A. Nouri." A caption that repeats the body text is deleted with the writer.
- Credit never leans on the image; a credit line inside the image needs a scrim checked against the colour spec's pairs.

## Media inside the reading path

Autoplay is banned inside an article (motion and ethics both); a video or audio embed carries a play state drawn by the component spec, a poster from the same imagery rules, and its own vertical space like an image. Nothing between paragraphs may trap the scroll.
