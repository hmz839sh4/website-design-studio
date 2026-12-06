# Report template

Read when writing `09-qa/<run-id>/accessibility-audit.md`. This file holds three things: how to choose a severity, the empty template to copy, and a filled audit (Saltmarsh House) to model the tone and detail on. The report states what was tested, what was found and what was not tested. It never says a site is "accessible", "compliant" or "passes WCAG".

## Choosing a severity

Use the same four levels the method defines, and apply them the same way each time.

| Severity | When | Example |
| :- | :- | :- |
| blocker | Fails A or AA and stops a user group completing a core task with no workaround, or trips a hard gate (axe serious or critical, an unlabelled form control, a walk-through that cannot be finished) | Mobile menu traps focus so the page cannot be reached by keyboard |
| major | Fails A or AA and makes a task much harder or blocks a secondary task; also a broken studio rule | Body text at 3.8:1; reduced motion ignored by a hero animation |
| minor | Fails A or AA with small reach or an easy workaround | One icon-only button with no accessible name in the footer |
| polish | Does not fail A or AA: best practice, AAA, robustness. Label it "advisory" | Heading order skips a level but the outline still reads |

A finding that fails a criterion is never "polish", however small. "Polish" is only for advisory items. When two severities seem to fit, choose the higher one only if a user group is blocked or a hard gate trips; otherwise state the reach and choose the lower.

## The empty template

```markdown
# Accessibility audit: <project> <run-id>

- Build: <commit or build id>, <date>
- Audited by: accessibility-seo-specialist
- Browser: <name and version>. Screen reader: <name and version, or "not run">
- Standard: WCAG 2.2 level AA
- Base URL: <url>

## Gate status

<Pass or Fail. If fail, the count of open blockers and majors. One axe serious or critical violation fails the gate.>

## Scope and conditions

- Sample: <pages and templates audited, from sitemap.md>
- Processes walked end to end: <enquiry, sign-up, checkout ...>
- States covered: <menu open, dialog open, error shown ...>
- Widths: 1440 and 375 on every template; 320 px for reflow
- Not covered by this run: <see the end of the report>

## Automated results

`node tools/qa/a11y.mjs --url <url> --out <run folder> --paths <paths>`

- Axe: <n> violations, <critical> critical, <serious> serious, <moderate> moderate, <minor> minor. Files: `axe/<page>-<width>.json`
- `wcag22aa` tag: present / absent
- Incomplete items resolved by hand: <n> (list each with its manual verdict)
- Tab-order files: `taborder/<page>-<width>.json`

## Protocol results

| Check | 1440 | 375 | Notes |
| :- | :- | :- | :- |
| Keyboard (2.1.1) | pass/fail/na | | |
| ... one row per protocol check ... | | | |

## Findings

### A11Y-<n> <title> (<severity>)
- Criterion: <number> <name> (<level>)
- Where: <pages, widths, element or component selector>
- Evidence: <file paths, measured values, screenshot names>
- Affects: <who is blocked or slowed, and how>
- Fix: <specific change; Pattern <n>, <pattern name>>
- Owner: <file owner>
- Status: open

## What was not tested

- <every area outside the sample, and why: no login, no media, a component not in the sample ...>

## Note on automation

Automated tools find about 57 percent of WCAG issues at best (Deque) `[established]`. This report is the manual protocol plus axe; it is not a conformance claim and not a legal accessibility statement.
```

## A filled audit: Saltmarsh House

A boutique hotel marketing site, editorial and image-led. Twenty-two pages from seven templates, two processes (enquiry, booking), audited at 1440 and 375, reflow at 320. Full run folder `09-qa/20261205-1500-phase12/`.

```markdown
# Accessibility audit: Saltmarsh House 20261205-1500-phase12

- Build: commit 4f2c1ab, 2026-12-05
- Audited by: accessibility-seo-specialist
- Browser: Chrome 131.0.6778.86. Screen reader: Narrator (Windows 11 24H2)
- Standard: WCAG 2.2 level AA
- Base URL: https://staging.saltmarshhouse.example

## Gate status

Fail. Two open blockers, three majors. Gate clears when the two blockers are fixed and re-run.

## Scope and conditions

- Sample: home, rooms, a room detail, dining, journal, a journal article, contact, the 404 page
- Processes walked end to end: room enquiry (contact form), newsletter sign-up
- States covered: mobile menu open, gallery lightbox open, enquiry form with an error, booking widget loading
- Widths: 1440 and 375 on every template; 320 px for reflow

## Automated results

`node tools/qa/a11y.mjs --url https://staging.saltmarshhouse.example --out projects/saltmarsh-house/09-qa/20261205-1500-phase12 --paths /,/rooms,/rooms/garden-suite,/dining,/journal,/journal/autumn-menu,/contact,/404`

- Axe on 8 pages by 2 widths: 14 violations, 0 critical, 2 serious, 6 moderate, 6 minor. Files: `axe/<page>-<width>.json`
- The two serious are colour-contrast on `/dining` (2 instances); all serious resolved to A11Y-03 below.
- `wcag22aa` tag: present. `target-size` ran and returned no violations.
- Incomplete items resolved by hand: 3. Two were text over the hero photograph, measured at 3.1:1 and 2.9:1 against the darkest photo region (both fail, folded into A11Y-03). One was a focus indicator over an image; resolved to pass with the ring readable on both colours.
- Tab-order files: `taborder/<page>-<width>.json`

## Protocol results

| Check | 1440 | 375 | Notes |
| :- | :- | :- | :- |
| Keyboard (2.1.1) | fail | fail | Menu toggle only opens the menu; links then reachable, but no close |
| No trap (2.1.2) | na | fail | Menu loop at 375, see A11Y-01 |
| Focus order (2.4.3) | pass | fail | Focus not moved into open menu |
| Focus visible (2.4.7) | pass | pass | Ring 5.1:1 on light, 4.4:1 on dark |
| Focus not obscured (2.4.11) | pass | pass | Sticky header leaves the focused field visible |
| Skip link, landmarks (2.4.1) | pass | pass | First stop is "Skip to booking"; one main |
| Headings (1.3.1) | pass | pass | One h1 per page; garden-suite page skips h3 (advisory) |
| Names (2.4.4) | fail | fail | Gallery arrows icon-only, no name, A11Y-04 |
| Images (1.1.1) | pass | pass | Alt text present and descriptive; gallery images equivalent |
| Form labels (1.3.1) | pass | pass | Every field labelled; autocomplete present |
| Form errors (3.3.1) | fail | fail | Error appears in red only, not tied to field, A11Y-02 |
| Redundant entry (3.3.7) | pass | pass | Single-step form |
| Authentication (3.3.8) | na | na | No login |
| Text contrast (1.4.3) | fail | fail | Hero text 3.1:1 and 2.9:1; dining menu 4.2:1, A11Y-03 |
| Non-text contrast (1.4.11) | pass | pass | Input borders 3.4:1 |
| Resize text (1.4.4) | pass | pass | 200 percent, no loss |
| Reflow (1.4.10) | pass | pass | 320 px, no 2D scroll; rate table scrolls in its container |
| Text spacing (1.4.12) | pass | pass | No clipping with all four values |
| Target size (2.5.8) | pass | pass | Smallest target 28 by 28 |
| Dragging (2.5.7) | pass | pass | Gallery has prev and next buttons |
| Motion, auto-play (2.2.2) | fail | fail | Hero video autoplays, no pause; reduced motion ignored, A11Y-05 |
| Status messages (4.1.3) | pass | pass | Enquiry success announced via role="status" |
| Title and language (2.4.2) | pass | pass | Unique titles; lang="en" |
| Consistency (3.2.3) | pass | pass | Nav order and labels stable |

Remaining A and AA criteria swept: 1.3.2 pass, 1.3.3 pass, 1.3.4 pass, 1.4.5 pass, 2.4.5 pass (nav plus search), 3.2.1 pass, 3.2.2 pass, 3.2.4 pass, 3.3.4 na (no payment), 4.1.1 pass. No time-based media beyond the hero video, so 1.2.x is not applicable except as covered by A11Y-05.

## Findings

### A11Y-01 Mobile menu traps keyboard focus (blocker)
- Criterion: 2.1.2 No Keyboard Trap (A); 2.4.3 Focus Order (A)
- Where: every page at 375 and 390; `button.menu-toggle`, `div#site-menu`
- Evidence: with the menu open, 14 Tab presses cycle through the 7 menu links; the toggle is outside the loop and Escape does nothing. Log `axe/home-375-taborder.json`, screenshot `screenshots/a11y-01-menu-375.png`
- Affects: keyboard and switch users cannot reach page content once the menu is open
- Fix: Escape and the toggle close the menu and return focus to the toggle; `aria-expanded` reflects state. Pattern 6, disclosure navigation
- Owner: frontend-developer. Status: open

### A11Y-02 Enquiry form errors conveyed by colour alone (blocker)
- Criterion: 3.3.1 Error Identification (A); 1.4.1 Use of Colour (A); 4.1.3 Status Messages (AA)
- Where: `/contact` enquiry form, both widths
- Evidence: submitting empty turns the border red and shows no text; the error is not in `aria-describedby` and is not announced. Screenshot `screenshots/a11y-02-contact-error.png`
- Affects: screen reader and colour-blind users do not know a field failed or what to do
- Fix: add a text message per field, tie it with `aria-describedby`, set `aria-invalid`, announce via a live region. Pattern 5, form errors and status messages
- Owner: frontend-developer. Status: open

### A11Y-03 Text contrast below 4.5:1 (major)
- Criterion: 1.4.3 Contrast Minimum (AA)
- Where: home and rooms hero text over photograph, `/dining` menu descriptions
- Evidence: hero 3.1:1 and 2.9:1 against the darkest photo region; dining 4.2:1 against the cream background. Measured with `contrast.mjs`, see `contrast/home-hero.txt`
- Affects: low-vision users lose the headline and the menu copy
- Fix: add a scrim over the hero to reach 4.5:1, or move the text off the photo; darken the dining description token to reach 4.5:1. Name the two tokens changed. Pattern 11, text and non-text contrast
- Owner: frontend-developer (scrim), visual-designer (token). Status: open

### A11Y-04 Gallery arrows have no accessible name (major)
- Criterion: 4.1.2 Name, Role, Value (A); 2.4.4 Link Purpose (A); 2.5.3 Label in Name (A)
- Where: `/rooms/garden-suite` gallery lightbox, both widths
- Evidence: two `button` elements contain only an SVG; the accessibility tree shows "button" with no name. Snapshot `snapshots/gallery-lightbox.txt`
- Affects: screen reader users cannot tell prev from next
- Fix: add a visually hidden text label or `aria-label` "Previous image" and "Next image"; mark the SVG `aria-hidden="true"`. Pattern 10 relates to tabs; for the arrow naming use the names rule and Pattern 7 re-test
- Owner: frontend-developer. Status: open

### A11Y-05 Hero video autoplays and ignores reduced motion (major)
- Criterion: 2.2.2 Pause, Stop, Hide (A); studio rule on reduced motion
- Where: home hero, all widths
- Evidence: `video[autoplay]` loops for 12 s with no control; with `prefers-reduced-motion: reduce` it still plays. Screenshot `screenshots/a11y-05-hero-video.png`
- Affects: users with vestibular or attention conditions must endure motion they cannot stop
- Fix: add a visible pause control; do not autoplay when reduced motion is set, show the poster instead. Pattern 9, pause, stop and motion
- Owner: frontend-developer. Status: open

## What was not tested

- No authenticated area was audited: the site has none yet.
- No payment or financial submission: 3.3.4 not applicable this run.
- Safari and Firefox were not run; this audit is Chrome. Cross-engine behaviour is the visual-qa run's job.
- The booking widget is a third-party embed; its internals are outside this build and were not audited, only its labelled wrapper.

## Note on automation

Automated tools find about 57 percent of WCAG issues at best (Deque) `[established]`. This report is the manual protocol plus axe; it is not a conformance claim and not a legal accessibility statement.
```

## When handing the report back

- One finding per root cause, every instance listed under it. A failure inside a shared component is one finding naming the component, not one per page.
- Add a request per owner in `PROJECT.md` under "Requests", pointing at the run folder.
- After fixes, append a re-check at the top of the next run's report: for each finding, "verified fixed, run <id>" or "open", with new evidence. Never delete a finding.
- Done when no blocker or major is open, or each open one carries a Creative Director decision recorded in `PROJECT.md`.
