---
name: visual-qa
description: Verifies a build in real browsers: the full measured pass at all six widths, every screenshot read for layout defects, design-versus-build visual diff, cross-engine checks, functional checks of navigation, forms and links, console errors, worst-case content and layout shift, reported with evidence. Use for any QA run, a re-test, or the final pass.
---

# Visual QA

Finds out what is true about a build: the measured pass with the studio toolkit, then a human read of every screenshot, then the functional and worst-case checks a machine cannot judge, written as `09-qa/<run-id>/visual-qa.md`. A result exists only if the check ran this session and its evidence is on disk. The toolkit is the floor; the eyes are the job.

Five rules matter most:

1. The production build, never the dev server [studio rule]. Where the stack has no build distinction, the served folder is the build; say which it was.
2. All six widths, every run: 375, 390, 768, 1024, 1440, 1920. No width is skipped because it should be fine [studio rule].
3. Read the report file, never the terminal summary; quote the gates from it with its path [studio rule].
4. A check that did not run is written "not run" with the reason. Coverage stated honestly beats coverage implied [studio rule].
5. The overflow check passing does not mean the layout is right: every screenshot is opened and read against its wireframe notes [studio rule].

## Responsibility

Owns verifying the build in real browsers: running the QA toolkit, reviewing screenshots at the six widths, layout defects (overflow, clipping, wrapping, alignment, spacing drift), design-versus-build comparison and visual diff, cross-engine checks, functional checks of navigation, forms and links, console and network errors, worst-case content, layout shift measurement, and the defect report with evidence.

Not this skill: aesthetic judgement against the brief (visual-critique; the two run on the same evidence and this skill feeds it); the WCAG protocol and screen reader checks (accessibility-audit; this skill's axe pass is its automated floor); performance diagnosis and budgets (performance-audit; this skill's Lighthouse run is that skill's raw input); SEO (technical-seo); fixing anything (the owner of the file fixes; QA re-tests); the wireframes and specs being correct (their own skills).

Why QA works as it does: `design-knowledge/14-performance.md` for the measured mind; the toolkit's own contract: `tools/qa/README.md`.

## When to use

- Phase 9, on a build whose gates passed: the full pass.
- Phase 11: the re-test after fixes, a new run id.
- Phase 12: the final pass on the release candidate.
- Any time the Creative Director asks "is it actually right?" between phases.

## When not to use

- The build gates (build, lint, type-check) have not passed: stop and send it back; QA does not debug the build [studio rule].
- The question is judged, not measured (is it good design?): visual-critique.
- A single defect is already known with its evidence: hand it to the owner; a full run is not opened for one finding unless a gate needs it.
- The site is not local: never test on a live third-party host; serve the build locally [studio rule].

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): the developer's handoff in `PROJECT.md` quoting the build, lint and type-check gates; `site/ARCHITECTURE.md` (how to build and serve); `05-wireframes/wireframes.md` (the intended layout per width); `06-design/figma.md` and its exports when a design comparison is wanted.

Produces:

- `09-qa/<run-id>/report.md` and `report.json`, written by the toolkit, unedited.
- `09-qa/<run-id>/visual-qa.md`: the verdict, the gates table quoted with the report path, the findings (id, where, what, severity, owner, evidence path), the manual checks with their evidence, and the not-covered list.
- A handoff note in `PROJECT.md`: run id, verdict, findings by severity with owners, the manual checks done, and where the Accessibility and SEO Specialist should look first.

## Method

### 1. Confirm the gates and serve the build

The developer's handoff must quote `npm run build`, `npm run lint` and the type-check passing; without them the run does not start. Serve the production build where the stack has one, or `node tools/qa/serve.mjs <dir> --port 4173` for a static folder. One server per port; reuse a running one. Record the URL and the build's commit if known.

### 2. Run the full measured pass

```
node tools/qa/run-qa.mjs --url http://localhost:4173 --project <slug> [--paths /,/rooms,/contact]
```

Screenshots at the six widths, overflow, console and network errors, links, forms, axe, Lighthouse, the three engines. Exit 0 means the gates passed, 1 a gate failed, 2 the tool could not run. Open `report.md` and read it: the summary in the terminal is a prompt, not the result [studio rule]. Quote the gates table in `visual-qa.md` with the report's path.

### 3. Read every screenshot

The pass-fail machines are the floor; this is the job. For each page at each width, against the wireframe notes and the design exports:

- Layout defects: clipping, overlap, wrapping that breaks meaning, elements off the grid, spacing that disagrees with the tokens, images squashed against their ratio.
- Alignment: section edges, card grids, form columns; the most common defect is a one-element drift.
- The focus of the read: not "is it beautiful" (that is the critic's) but "is it what the wireframe promised, built correctly".

Where a design export exists, compare with `node tools/qa/visual-diff.mjs --actual <png> --expected <png> --out <diff.png>`; a diff over threshold is a lead to inspect by eye, never a finding by itself (diffs catch shifts, not judgement) [studio opinion].

### 4. Walk the keyboard, by hand

Through the Playwright MCP tools: Tab from the top of every page, operate every control, open and close every overlay, confirm focus is always visible and never trapped. This gate is manual and stays "not run" until a person does it in the session; the axe pass does not substitute [studio rule]. Record what was walked and what was found.

### 5. Exercise the forms and states

Submit each form empty, wrong and right: the required-field messages, the format errors, the success path. Check the loading, error, empty and success states exist and read correctly (the states micro-interactions specified, present in reality). The form's copy comes from the conversion plan; a form whose errors are the browser's defaults is a finding.

### 6. Review the three engines

Chromium, Firefox and WebKit captures from the run. WebKit on Windows approximates Safari; the report says so [studio rule]. Cross-engine findings name the engine; a Chromium-only defect is a finding with the engine stated.

### 7. Break it with worst-case content

With the `break-ui` skill's catalogue: long names, unbreakable strings, empty lists, huge counts, non-Latin text, emoji. Report what breaks with the input that broke it. The worst-case toggle is not added to the codebase unless the developer hands one over; the finding carries the recipe instead [studio rule].

### 8. Measure layout shift

On a throttled connection at mobile and desktop widths, with the `fix-layout-shift` skill's measuring script (`NODE_PATH=tools/qa/node_modules`, output inside the run folder): record the shifts and their elements. QA measures and reports; the developer fixes; a shift that survives into the accessibility audit's reflow check becomes that report's finding too.

### 9. Write the report

`visual-qa.md`: the verdict (pass, pass with findings, fail), the gates quoted from `report.md` with its path, findings in severity order (id, where: URL, width, element; what; severity; owner; evidence path), the manual checks with their evidence paths, and the not-covered list (what was not run, and why). The handoff note goes into `PROJECT.md`, naming where the Accessibility and SEO Specialist should look first.

### 10. Re-test on new evidence

A finding closes only on a new run's evidence, never on the fixer's word [studio rule]. Phase 11 opens a fresh run id; the re-test note in `PROJECT.md` lists each earlier finding closed or open with the new run id. The final pass in phase 12 runs on the release candidate: same method, no shortcuts, the report that the release decision quotes.

## Worked examples

### Saltmarsh House, phase 9 (fictional)

Full pass, exit 1: the forms gate failed (the enquiry form's date field unlabelled). Screenshots read at six widths: the room grid's third column at 1024 sits 4 px off the grid (wireframe promised a 4+8 split; screenshot rooms-1024.png), a major finding for the frontend-developer. Keyboard walk-through clean; three engines clean; worst-case found the town field breaking on a 40-character unbroken place name (minor, with the input recorded). Verdict: pass with findings, two majors, three minors, release blocked on the forms gate.

### Tallyboard, phase 11 re-test (fictional)

New run `20261206-1610-phase11`. The unlabelled date field: closed, the axe file from the new run quoted. The 1024 grid drift: still open, re-listed with the new screenshot. Layout shift measurement: the pricing table's rows shift 18 px on font load; reported with the script's output path; the developer's fix goes to the next run.

## Quality criteria

- Production build served; the run's URL and build state recorded.
- All six widths; every screenshot opened and read; the design comparison run where exports exist.
- The gates table quoted from the report file with its path; the exit code stated.
- Keyboard, forms, states, engines, worst-case and shift: each done or written "not run" with the reason.
- Every finding: URL, width, element, severity, owner, evidence path; one root cause per finding.
- No number or result reported that this session did not produce.
- The not-covered list is honest and specific.

## Common failure modes

| Failure | Correction |
| :- | :- |
| Testing the dev server | Serve the production build; record which |
| Summarising from the terminal | Read `report.md`; quote it with the path |
| Screenshots taken, not read | Every width opened; the overflow check is not a layout review |
| A check silently skipped | "Not run" with the reason, in the report |
| Findings without evidence paths | No evidence, no finding |
| Closing a finding on the fixer's word | New run, new evidence, then closed |
| Fixing a defect to make the run pass | QA never fixes; the owner fixes, the run re-tests |

## Final verification checklist

- [ ] Build gates confirmed; production build served and recorded.
- [ ] The full pass run; exit code stated; gates quoted from the report file.
- [ ] Every screenshot at every width read; visual diff run where exports exist.
- [ ] Keyboard walk-through done this session, or written "not run" with the reason.
- [ ] Forms exercised empty, wrong, right; states checked; worst-case content tried.
- [ ] Three engines reviewed; engine named on each cross-engine finding.
- [ ] Layout shift measured; output path in the run folder.
- [ ] `visual-qa.md` written: verdict, gates, findings, manual checks, not covered.
- [ ] Handoff in `PROJECT.md`; the re-test plan stated.

## Reference files

- `references/defect-catalogue.md`: read while reviewing screenshots. The defect types (overflow, clipping, wrapping, alignment, spacing, ratio), how each shows at each width, severity guidance, evidence habits.
- `references/manual-protocols.md`: read before the keyboard, forms, engines and worst-case checks. The walk-through protocol, the forms matrix, engine facts on Windows, the worst-case recipe.
- `references/report-forms.md`: read when writing `visual-qa.md` or the re-test note. The report structure, the finding form, the verdict definitions, the handoff note.
