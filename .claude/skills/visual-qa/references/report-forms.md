# Report forms

Read when writing `visual-qa.md` (Method step 9), the handoff note, or a re-test note.

## The report structure

```
# Visual QA, run <run-id>
Date, pages, widths, build state (commit, served URL), engine notes.

## Verdict
pass | pass with findings | fail
(one sentence naming the gate or finding that decided it)

## Gates (quoted from report.md, path stated)
| Check | Result |
| overflow 375-1920 | pass |
| console errors | fail: 1 uncaught error, report.md path |
| ... |

## Findings
QA-01 | major | /rooms, 1024, the room grid's third column
What: the third column sits 4 px right of the grid edge the other two hold.
Evidence: screenshots/rooms-1024.png; the computed left offset 284 vs 280.
Owner: frontend-developer
Fix: the span promised by wireframes.md s2 for this range.
QA-02 | ...

## Manual checks
Keyboard walk-through: done, clean, or findings listed above.
Forms: the matrix result per form.
Worst-case: the inputs tried and what broke.
Shift: the measurement path and the headline numbers.

## Not covered
- Screen reader testing: not run, accessibility-audit's phase 12 protocol.
- Safari on hardware: not run, WebKit approximation only.
```

## The finding form

| Field | Rule |
| :- | :- |
| Id | QA-NN, unique within the project, never reused after closure |
| Severity | blocker, major, minor, polish; polish labelled as an improvement |
| Where | URL, width, element; every field present |
| What | The defect, in one sentence of fact |
| Evidence | Screenshot path inside the run folder, plus the computed value or output path where measured |
| Owner | The role that fixes; never "someone" |
| Fix | What correct looks like, named from the wireframe or spec it disagrees with |

One root cause per finding, every instance listed. Ten instances from one CSS rule are one finding with ten paths; ten causes under one symptom are ten findings [studio rule].

## Verdict definitions

| Verdict | Means |
| :- | :- |
| pass | Every gate passed; the read found nothing above polish |
| pass with findings | Gates may pass; majors or blockers exist and block release, stated in the verdict sentence |
| fail | A hard gate failed (exit 1) or a blocker was found; the build returns to the developer |

The verdict is honest against the release bar: a pass with an open blocker is not a pass, and nobody's time is saved by blurring it [studio opinion].

## The handoff note in PROJECT.md

```
QA run <run-id>: pass with findings (2 major, 3 minor).
Report: projects/<slug>/09-qa/<run-id>/visual-qa.md
Manual checks done: keyboard, forms, worst-case, shift.
Accessibility and SEO should look at: the date field (QA-01), the pricing
table's shift (QA-04) first.
Next: fixes from frontend-developer, re-test as a new run.
```

## The re-test note

A re-test is a new run id, never an edit to the old report [studio rule]:

```
Re-test, run <new-id>, of findings from <old-id>:
QA-01 closed (axe file quoted from this run).
QA-02 still open (screenshots/new-path.png), re-listed above.
QA-03 not re-testable: the page was removed; closed as obsolete.
```

Closures quote the new evidence; "still open" carries the new screenshot; a finding whose page vanished closes as obsolete, not fixed. The final pass (phase 12) runs the full method on the release candidate and its verdict is the one the release decision quotes, with the run id.
