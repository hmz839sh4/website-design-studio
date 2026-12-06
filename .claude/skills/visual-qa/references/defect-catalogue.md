# Defect catalogue

Read while reviewing screenshots (Method step 3). The types a width-by-width read looks for, how each shows, and how to write it as a finding. This file judges the build against the wireframe and the specs, not the design's taste (visual-critique's job on the same evidence).

## Layout defects

| Type | How it shows | Where it hides |
| :- | :- | :- |
| Overflow | Horizontal scroll, or an element past the viewport edge | 375 and 1920 first; the toolkit catches most, the eye catches the rest (a 4 px overhang that does not scroll) |
| Clipping | Text or image cut by its container, a sticky bar covering content mid-scroll | Sticky headers and carousels |
| Wrapping | A heading wrapping to an unintended line, a label wrapping beside its control | 375 and 768; the wireframe's intended breaks |
| Off-grid | An element 1 to 8 px off the column edge its neighbours hold | Card grids and feature rows at 768 and 1024 |
| Ratio squash | An image or canvas forced to a wrong aspect ratio | Cards whose image is set by the loaded file's shape rather than the CSS |
| Spacing drift | A gap that disagrees with the tokens (measured, not felt: read the computed value) | Section boundaries after edits |
| Dead space | A gap with no cause (content ran out, a placeholder collapsed) | Footers and empty states |

Each finding carries the width and the screenshot; a defect seen at two widths is one finding with both paths [studio rule].

## Reading a width

The order of the read, per screenshot:

1. The viewport as a whole: what is where; what is the first impression of the structure.
2. The edges: the left and right gutters even; nothing touching the viewport edge that the design says should not.
3. The grid: the columns hold their edges; the spans match the wireframe's promise for this range.
4. The type: the measure on the longest paragraph; the headings' intended line breaks; no orphaned words causing ragged ends the wireframe did not show.
5. The images: ratios held; subjects intact; crops matching the crop table.
6. The controls: the nav pattern for this range actually appears; the sticky elements' behaviour; the footer's completeness.

At 1920 one more check: the content stops at the max width; a page stretched edge to edge is a defect against the grid spec.

## Severity guidance

| Severity | The test |
| :- | :- |
| blocker | The page cannot ship: broken navigation, a form that cannot submit, content lost, a hard gate failed |
| major | A visitor would notice, or the wireframe's promise for a width is not kept |
| minor | A careful visitor notices; the promise holds |
| polish | An improvement, not a defect; labelled so it never masquerades as urgency |

A defect at one width that the toolkit's checks also cover (overflow, console) is still written here with the screenshot: the report and the read agree or disagree honestly [studio opinion].

## Visual diff, used honestly

`node tools/qa/visual-diff.mjs --actual <png> --expected <png> --out <diff.png> --threshold 0.1`:

- A diff over threshold is a lead, not a finding: the diff cannot say whether the difference is a defect or an approved change (the design export may be older than the build). The lead is inspected by eye and the finding is written from the eye, with the diff as supporting evidence [studio rule].
- The threshold is a sensitivity, not a truth: at 0.1 the diff flags shifts of roughly a percent of pixels; lower catches more noise, higher hides real drift. Leave it default unless the comparison is known-noisy (photography, font rendering) and say so when changed.
- Diffs compare like with like: same width, same page, same scroll position; a viewport mismatch produces a diff that means nothing.

## Evidence habits

- Screenshot paths inside the run folder; never an absolute path outside it.
- The wireframe or spec a finding disagrees with, named by file (and section where it has one).
- The computed value for spacing and size claims (the browser inspector through the MCP tools), not an estimate from the picture: "the section gap computes to 34 px; the token says 32" beats "the gap looks big".
- One root cause per finding: ten cards off-grid from one CSS rule are one finding with ten screenshot paths.
