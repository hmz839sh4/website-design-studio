---
name: accessibility-audit
description: Audits a built website against WCAG 2.2 level AA with an automated axe pass plus the manual protocol (keyboard, focus, screen reader, zoom and reflow, contrast, target size, motion, forms), mapping each finding to its success criterion with evidence and a fix. Use when a build needs an accessibility audit, a re-check or a remediation plan.
---

# Accessibility audit

Lets you audit a running build against WCAG 2.2 level AA and state, with evidence, what fails, whom it blocks and how to fix it. The automated pass is the floor; the manual protocol is the audit. You report and propose fixes, the owner of the file applies them, and you re-check.

Rules that outrank everything below:

- Never write "accessible", "compliant" or "passes WCAG" because axe or Lighthouse is clean. Report what was tested, what was found and what was not tested.
- Every finding names its success criterion (number, name, level), the URL, viewport and element, the evidence and the fix.
- You are read-only on `site/`. Findings go to the owner of the file; you verify the fix.

## Responsibility

Owns: the WCAG 2.2 AA audit of a running build: the axe pass, the manual protocol, the screen reader spot check, severity, the report, the re-check, and the catalogue of correct patterns to propose as fixes.

Not this skill:

- Building the palette and its contrast pair matrix: `colour-theory`. This skill measures the built result.
- Accessibility contracts in component APIs: `component-architecture`. Focus and hover states: `micro-interactions`. Reduced-motion design: `motion-design`.
- Overflow and layout defects at the six viewports: `visual-qa`. Form friction: `conversion-rate-design`.
- Loading speed: `performance-audit`. Metadata and crawlability: `technical-seo`.

Why each criterion exists and whom it serves: `design-knowledge/11-accessibility.md`.

## When to use

- The phase 12 audit of a build that has passed `visual-qa`, and every re-check after fixes.
- A new interactive component (menu, dialog, carousel, form) needs checking before it is reused.
- An existing client site needs a baseline audit and a remediation plan.

## When not to use

- No running build exists: review contrast pairs with `colour-theory` and keyboard contracts with `component-architecture`.
- A formal conformance claim or accessibility statement is wanted. That is a legal document for the owner and usually an independent auditor. Say so.
- Only tool numbers are wanted: run the toolkit through `visual-qa` and do not call it an audit.

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`):

- A running production build and its base URL. Never audit the dev server.
- `05-wireframes/sitemap.md` (page sample), `04-design-system/colour.md` (intended contrast pairs), `04-design-system/components.md` (keyboard contract per component).
- The QA run folder `09-qa/<run-id>/` (run ids look like `20261205-1430-phase12`).

Produces:

- `09-qa/<run-id>/accessibility-audit.md`, written from `references/report-template.md`. Evidence screenshots go in that run's `screenshots/` with an `a11y-` prefix; PNG files are git-ignored, so put measured values in the report text too.
- One line per owner in `PROJECT.md` under "Requests", pointing at the report.

## Method

### 1. Fix the sample and the conditions

WCAG conformance is judged on full pages and complete processes, so sample by template and journey: the home page, one page of every template in `sitemap.md`, every page with a form, each process end to end (enquiry, sign-up, checkout), the 404 page, and each interactive component in every state (menu open, dialog open, error shown). Record build or commit, date, browser and screen reader with versions. Done when the sample heads the report.

### 2. Run the automated pass

```
node tools/qa/a11y.mjs --url http://localhost:3000 --out projects/<slug>/09-qa/<run-id> --paths /,/rooms,/contact
```

Read the summary and raw axe files it writes (names: script header and `tools/qa/README.md`):

- Violations by impact. Serious and critical are a hard release gate: one fails the audit until fixed and re-run.
- `incomplete` means axe could not decide, often contrast over an image or gradient. Resolve each by hand; never drop them.
- Rules tagged only `best-practice` (heading order, landmarks, skip link) are advice. Record a WCAG failure only when a manual check confirms one.
- Confirm the `wcag22aa` tag was in the run. `target-size` is the only axe rule for a criterion added in WCAG 2.2 and is off unless that tag is enabled; the other new criteria have no rule.
- The tab-order file per page and width is evidence for step 3. Its flags are prompts to check by eye, not findings.

Automated tools find only part of the failures: Deque puts axe at about 57 percent of WCAG issues [established], and no tool judges whether alt text is right, focus order makes sense or an error message helps.

### 3. Run the manual protocol

Every sampled page, keyboard first because it finds the most blocking failures. Procedure and script per row: `references/manual-protocol.md`. "New" marks criteria added in WCAG 2.2.

| Check | Passes when | Criterion, level |
| :- | :- | :- |
| Keyboard | Every control works with Tab, Shift+Tab, Enter, Space, arrows and Escape alone | 2.1.1 A |
| No trap | Focus can always leave with standard keys; overlays close on Escape and return focus to their trigger | 2.1.2 A |
| Focus order | Follows reading order; no positive `tabindex`; focus moves into an opened dialog | 2.4.3 A |
| Focus visible | Every stop shows an indicator with at least 3:1 against what is next to it | 2.4.7 AA, 1.4.11 AA |
| Focus not obscured | No focused control is entirely hidden by a sticky header, footer, banner or chat widget | 2.4.11 AA, new |
| Skip link, landmarks | A working skip link is the first stop; one `main`; `header`, `nav`, `footer` present | 2.4.1 A, 1.3.1 A |
| Headings | One `h1` naming the page; levels follow structure; no heading used for its looks | 1.3.1 A, 2.4.6 AA |
| Names | Link and button purpose is clear from the name or its sentence; icon-only controls named; visible label inside the name | 2.4.4 A, 4.1.2 A, 2.5.3 A |
| Images | Informative images carry equivalent alt; decorative ones `alt=""`; no text baked into images | 1.1.1 A, 1.4.5 AA |
| Form labels | Visible, programmatic label per control; required and format rules stated before input; `autocomplete` on personal fields | 1.3.1 A, 3.3.2 A, 1.3.5 AA |
| Form errors | Each error names its field in text, is tied to it and announced; a correction is suggested when known | 3.3.1 A, 3.3.3 AA |
| Redundant entry | Data already given in the same process is filled in or selectable | 3.3.7 A, new |
| Authentication | Where a login exists: paste and password managers work; no puzzle or memory test without an alternative | 3.3.8 AA, new |
| Text contrast | 4.5:1; 3:1 from 24 px, or 18.66 px bold; includes placeholders, hover and focus states, text over images. Never round up | 1.4.3 AA |
| Non-text contrast | Boundaries needed to identify a control, state indicators and meaningful graphics reach 3:1 | 1.4.11 AA |
| Resize text | At 200 percent zoom nothing is clipped, overlapped or lost | 1.4.4 AA |
| Reflow | At 320 CSS px wide: no two-dimensional scrolling, no loss (data tables, maps excepted) | 1.4.10 AA |
| Text spacing | Line height 1.5, paragraph spacing 2, letter spacing 0.12, word spacing 0.16 times font size: no clipping | 1.4.12 AA |
| Target size | Pointer targets are 24 by 24 CSS px, or meet the spacing, inline or equivalent exception | 2.5.8 AA, new |
| Dragging | Every drag has a single-pointer alternative such as buttons | 2.5.7 AA, new |
| Motion, auto-play | Movement starting by itself and lasting over 5 s can be paused, stopped or hidden; audio over 3 s can be stopped; no more than 3 flashes a second | 2.2.2 A, 1.4.2 A, 2.3.1 A |
| Status messages | Results, success, errors and loading are announced without moving focus | 4.1.3 AA |
| Title, language | Unique descriptive `title` per page; `lang` on `html` and on passages in another language | 2.4.2 A, 3.1.1 A, 3.1.2 AA |
| Consistency | Navigation and help keep the same relative order on every page; hover and focus popups are dismissible, hoverable, persistent | 3.2.3 AA, 3.2.6 A new, 1.4.13 AA |

Then sweep the remaining A and AA criteria listed in the reference: pass, fail or not applicable. Studio rule beyond AA: every animation honours `prefers-reduced-motion` (2.3.3 is AAA); a miss is major, labelled "studio rule". Done when every row has a result for every sampled template at 1440 and 375.

### 4. Screen reader spot check

Narrator is built into Windows 11; NVDA is free, but installing it needs the owner's approval if absent. Per template, about ten minutes: page title on load, headings list, landmarks, Tab through the header and primary action, submit the main form once with an error, open and close every overlay. Passes when every control announces a name, role and state matching what is visible and every change (error, expanded, added) is spoken. Commands are in the reference. Record reader, version and browser. A spot check is not full assistive technology testing; the report says so.

### 5. Capture evidence with the Playwright MCP tools

Navigate, snapshot the accessibility tree, Tab in a loop logging `document.activeElement` and its outline, screenshot each failing stop, resize to 320 by 800 for reflow. The exact calls and scripts are in `references/manual-protocol.md`. A snapshot shows what is exposed, not how it is spoken; it never replaces step 4.

### 6. Rate each finding

| Severity | Rule |
| :- | :- |
| blocker | Fails A or AA and stops a user group completing a core task with no workaround, or trips a hard gate (axe serious or critical, unlabelled form control, walk-through cannot be completed) |
| major | Fails A or AA and makes a task much harder or blocks a secondary task; also a broken studio rule |
| minor | Fails A or AA with small reach or an easy workaround |
| polish | Does not fail A or AA: best practice, AAA, robustness. Label it "advisory" |

### 7. Write the report

Use the template: scope and conditions, gate status, automated results with file paths, the protocol table, findings, what was not tested. One finding per root cause, listing every instance; a failure inside a shared component is one finding naming the component. Each fix cites a pattern from `references/remediation-patterns.md`: native HTML first, ARIA only where HTML has no element for the job.

### 8. Hand over and re-check

Add a request per owner in `PROJECT.md`. After fixes, re-run step 2, re-test each fixed finding and its neighbours (a shared-component fix can regress elsewhere), mark findings "verified fixed, run <id>" and never delete them. Done when no blocker or major is open, or each open one carries a Creative Director decision in `PROJECT.md`.

## Worked examples

**1. Saltmarsh House, a boutique hotel marketing site.** One finding from the filled audit in `references/report-template.md`:

```markdown
### A11Y-01 Mobile menu traps keyboard focus (blocker)
- Criterion: 2.1.2 No Keyboard Trap (A); 2.4.3 Focus Order (A)
- Where: every page at 375 and 390; `button.menu-toggle`, `div#site-menu`
- Evidence: with the menu open, 14 Tab presses cycle through the 7 menu links; the toggle is outside the loop and Escape does nothing. Log `axe/home-375-taborder.json`, screenshot `screenshots/a11y-01-menu-375.png`
- Affects: keyboard and switch users cannot reach page content once the menu is open
- Fix: Escape and the toggle close the menu and return focus to the toggle; `aria-expanded` reflects state. Pattern 6, disclosure navigation
- Owner: frontend-developer. Status: open
```

**2. Tallyboard, a B2B budgeting product (dense interface behind a login).** The billing-period picker was a `div` with click handlers: not focusable, no role, no name (2.1.1 A, 4.1.2 A). Native first: a `label` plus a real `select`. The design needed plan descriptions in the popup, so the fallback was the select-only combobox contract, and the invite `div` dialog became the native `dialog` element. Before and after code and the re-test contract: `references/remediation-patterns.md`, Patterns 3 and 4.

## Quality criteria

- The sample covers every template, form and complete process; conditions are recorded.
- All 24 protocol rows and the remaining A and AA criteria have a result per sampled template.
- Every finding has criterion number, name and level, a findable location, reproducible evidence, a specific fix, an owner and a severity.
- Zero axe serious or critical violations at sign-off, run folder quoted; every `incomplete` resolved.
- Contrast ratios are computed, never estimated, and quoted to two decimals.
- No sentence claims the site is accessible or compliant; untested areas are listed.

## Common failure modes

- "axe is clean, so it passes." The manual protocol is mandatory; say what automation did not cover.
- Mapping a `best-practice` rule to a criterion unchecked. Verify by hand or file it as advisory.
- Auditing only the default state at desktop width. Repeat at 375 and in every state.
- Forty instances written as forty findings. Group by root cause and name the component.
- Vague fixes such as "improve contrast". Give the pair, the measured ratio and the token to change.
- Proposing ARIA where a native element exists. A role without its keyboard behaviour is worse than no role.
- Checking the focus ring on light sections only. Check every background it lands on.
- Editing `site/` yourself. Request the fix from the owner, then re-check.

## Final verification checklist

- [ ] Sample, build, date, browser and screen reader versions head the report.
- [ ] The `a11y.mjs` command and output path are quoted; serious and critical counts stated.
- [ ] Every axe `incomplete` item has a manual verdict.
- [ ] All protocol rows have pass, fail or not applicable, at 1440 and 375.
- [ ] The six A and AA criteria added in WCAG 2.2 each have an explicit result.
- [ ] Keyboard walk-through completed on every sampled page and overlay.
- [ ] Screen reader spot check done, or "not run" with the reason.
- [ ] Each finding: criterion, level, URL, viewport, element, evidence, fix, owner, severity.
- [ ] "Not tested" is filled in; no claim of accessibility or compliance.
- [ ] Requests added to `PROJECT.md`; nothing in `site/` edited.

## Reference files

- `references/manual-protocol.md`: read when running steps 3 to 5. Procedure per check, the remaining criteria sweep, NVDA and Narrator commands, Playwright MCP scripts.
- `references/remediation-patterns.md`: read when writing a Fix line. Correct HTML, ARIA and CSS for common failures, with the custom dropdown and modal dialog remediations.
- `references/report-template.md`: read when writing `accessibility-audit.md`. Severity examples, the template and a filled audit.
