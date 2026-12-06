# The six-viewport test routine

Read before claiming any page holds at width (Method step 8). The routine is deliberately boring: the same set, the same checks, the same evidence, every time, so a width that was never opened is visible in the record.

## The set

1. The six studio widths: 375, 390, 768, 1024, 1440, 1920.
2. The breakpoint edges: each breakpoint from the spec, minus 1 px and plus 1 px (639, 640, 641 for a 640 breakpoint).
3. The audit widths when the page is near sign-off: 320 (reflow) and 200 percent zoom at 1440 (accessibility-audit's criteria, run here as layout pre-checks).

## The checks

Per width in the set, on the built page or greybox:

- **Screenshots:** `node tools/qa/screenshots.mjs --url <url> --out <dir> --widths 375,390,768,1024,1440,1920` plus a second run with the edge widths.
- **Overflow:** `node tools/qa/run-qa.mjs --url <url> --project <slug> --only overflow,console --paths <the page>` (the toolkit's overflow check catches horizontal scroll and clipped content).
- **Manual read of the screenshots:** the five questions below, answered per width, not in aggregate.

The five questions per screenshot:

1. Is anything clipped, overlapped or horizontally scrolled?
2. Does the reading order make sense at this width (the recomposition table's promise kept)?
3. Are the spacings inside the fluid ranges' expected behaviour (no jump that the table did not promise)?
4. Does the focal point survive (the hero's subject, the primary action's position)?
5. Does the nav pattern for this range actually appear (collapsed below its breakpoint, expanded above)?

## Evidence format

In `DESIGN.md`'s responsive notes, per page type:

```
Routine run: 2026-12-06, run folder projects/<slug>/09-qa/20261206-1430/
Widths opened: 375, 390, 639, 640, 641, 768, 900, 901, 1024, 1440, 1920
Findings: 2 (routed); none open on this page.
```

Rules:

- "Widths opened" lists what was actually opened; a width not listed was not checked, and the reader trusts the list over the intent [studio rule, evidence over claims].
- Findings route: layout defects to visual-qa's measured report (with the screenshot paths), WCAG findings to accessibility-audit, component behaviour gaps to component-architecture. This routine discovers; those skills report and own the fixes.
- A page type is signed off responsive when a routine run shows zero open findings at every listed width, or each open one has an owner in `PROJECT.md`.

## Greybox and built page

On a greybox, the routine checks structure and the recomposition; the visual judgements wait for the build. On the built page, the full set runs. The routine is never run from a design tool's export: art does not overflow, code does [studio opinion].

## Timing

The routine runs when a page type's build lands, and again before sign-off (the second run catches regressions from later changes, the same way design-system-builder's governance re-verifies). Between runs, visual-qa's screenshots at the six widths are the standing check for the whole site.
