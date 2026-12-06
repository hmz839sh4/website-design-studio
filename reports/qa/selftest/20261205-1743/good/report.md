# QA report: http://localhost:61041/

- Run: `good` (selftest-good)
- Date: 2026-12-05 17:43:40 (local), duration 71 s
- Pages: `/`, `/contact.html`
- Checks requested: screenshots, overflow, console, links, forms, a11y, lighthouse, browsers
- Tools: Playwright 1.65.2, axe-core 4.14.1, Lighthouse 13.7.0, Node v24.11.0, Chromium 159.0.8154.6

## Verdict: PASS (automated gates only)

Every automated hard gate ran and passed. Two gates are decided by people, not by this tool, and are listed as manual below. This verdict does not say the site is accessible, original or finished.

## Hard gates

| Gate | Result | Evidence |
| :- | :- | :- |
| No horizontal overflow at any of the six widths | PASS | 12 page views at widths 375, 390, 768, 1024, 1440, 1920. None overflow. |
| Zero uncaught console errors and zero failed first-party requests | PASS | 2 page(s). Uncaught errors: 0. Console errors: 0. Failed first-party requests: 0. |
| Zero broken internal links | PASS | 12 anchors on 2 page(s); 2 distinct internal URLs requested. Broken: 0. Warnings: 0. External links found but not checked: 1. |
| Every form control labelled | PASS | 1 form(s), 3 field(s), 1 button(s) on 2 page(s). Unlabelled: 0. Advisories: 0. |
| Zero axe violations of impact serious or critical | PASS | axe-core 4.14.1 on 2 page(s) at widths 1440 and 375. Critical: 0. Serious: 0. Moderate: 0. Minor: 0. Needs manual review: 0 rule(s). |
| Keyboard walk-through completed | MANUAL | Not decided by this tool. Tab-order evidence was captured (axe/*-taborder.json) with 0 flag(s) to check by hand. The walk-through is done by a person or agent following the accessibility-audit skill. |
| No judged criterion scored below 3 | MANUAL | Scored by the Design Critic from the screenshots of this run (10-critique/critique-r<N>.md). |

## The fourteen criteria

| # | Criterion | Kind | This run |
| :- | :- | :- | :- |
| 1 | Visual originality | judged | not scored here: Design Critic |
| 2 | Brand consistency | judged | not scored here: Design Critic |
| 3 | Typography | judged | not scored here: Design Critic |
| 4 | Composition | judged | not scored here: Design Critic |
| 5 | Visual hierarchy | judged | not scored here: Design Critic |
| 6 | Whitespace | judged | not scored here: Design Critic |
| 7 | Navigation | judged and measured | links: pass; keyboard walk-through: manual |
| 8 | Mobile responsiveness | measured | overflow: pass; screenshots still need review by eye |
| 9 | Accessibility | measured | axe: pass; manual WCAG 2.2 AA checks still required |
| 10 | Performance | measured | Lighthouse performance: mobile 100, desktop 100 (lowest page, lab) |
| 11 | SEO | measured | Lighthouse SEO: mobile 100, desktop 100 (lowest page, lab); technical-seo checklist still required |
| 12 | Browser compatibility | measured | chromium 159.0.8154.6, firefox 159.0, webkit 27.2: pass |
| 13 | Functional correctness | measured | links: pass; form labels: pass; interactive behaviour is tested by hand with the Playwright MCP tools |
| 14 | Console errors | measured | pass |

## Lighthouse (lab data)

Lab numbers under Lighthouse simulated throttling. They are not field data. INP cannot be measured in the lab; Total Blocking Time is the proxy. Studio targets apply to the mobile preset: Performance 90, Accessibility 100, Best Practices 95, SEO 95.

| Page | Preset | Perf | A11y | Best practices | SEO | LCP | TBT | CLS | FCP | Runs |
| :- | :- | :- | :- | :- | :- | :- | :- | :- | :- | :- |
| / | mobile | 100 | 100 | 100 | 100 | 752 ms | 0 ms | 0.000 | 752 ms | 1 (single run) |
| / | desktop | 100 | 100 | 100 | 100 | 202 ms | 0 ms | 0.000 | 202 ms | 1 (single run) |
| /contact.html | mobile | 100 | 100 | 100 | 100 | 751 ms | 0 ms | 0.000 | 751 ms | 1 (single run) |
| /contact.html | desktop | 100 | 100 | 100 | 100 | 201 ms | 0 ms | 0.000 | 201 ms | 1 (single run) |

**Studio targets (mobile): all met.**


**Audits below 0.9:**

| Page | Preset | Category | Audit | Value |
| :- | :- | :- | :- | :- |
| / | mobile | performance | Network dependency tree |  |
| / | mobile | performance | Render-blocking requests | Est savings of 140 ms |
| / | desktop | performance | Network dependency tree |  |
| / | desktop | performance | Render-blocking requests |  |
| /contact.html | mobile | performance | Network dependency tree |  |
| /contact.html | mobile | performance | Render-blocking requests | Est savings of 150 ms |
| /contact.html | desktop | performance | Network dependency tree |  |
| /contact.html | desktop | performance | Render-blocking requests |  |

## Findings

### Horizontal overflow

None found.

### Console and network

None found.

### Links

None found.

### Forms and controls

None found.

Submission, validation messages and error recovery are not exercised by this check. Test them by hand with the Playwright MCP tools.

### Accessibility (automated part only)

Automated checks find only some accessibility problems. Passing here does not mean the site meets WCAG 2.2 AA. The manual protocol in the accessibility-audit skill is required.

No axe violations.

**Tab-order evidence (for the manual keyboard walk-through)**

| Page | Width | Focusable | Tab stops | First stop | Skip link first | Flags |
| :- | :- | :- | :- | :- | :- | :- |
| / | 1440 | 7 | 7 | Skip to content | yes | 0 |
| /contact.html | 1440 | 9 | 9 | Skip to content | yes | 0 |
| / | 375 | 7 | 7 | Skip to content | yes | 0 |
| /contact.html | 375 | 9 | 9 | Skip to content | yes | 0 |

### Browser engines

| Engine | Version | Launched | Page views |
| :- | :- | :- | :- |
| chromium | 159.0.8154.6 | yes | 4 |
| firefox | 159.0 | yes | 4 |
| webkit | 27.2 | yes | 4 |

No load failures, uncaught errors or overflow in any engine that ran.

WebKit on Windows approximates Safari; it is not Safari. Viewport screenshots per engine are in `browsers/`.

## Page facts

| Page | Status | Title | lang | h1 count | Meta description | Viewport meta | main landmark |
| :- | :- | :- | :- | :- | :- | :- | :- |
| / | 200 | Hollow Press: letterpress printing in small runs | en-GB | 1 | 98 chars | ok | yes |
| /contact.html | 200 | Contact Hollow Press | en-GB | 1 | 90 chars | ok | yes |

## Screenshots

24 files in `screenshots/`: `<page>-<width>.png` is the full page, `<page>-<width>-fold.png` is the first viewport. Review every width by eye; this tool does not judge them.

## Not covered by this run

- The six judged criteria (visual originality, brand consistency, typography, composition, visual hierarchy, whitespace) and the judged half of navigation: the Design Critic scores these from the screenshots.
- Manual WCAG 2.2 AA checks: keyboard operation, focus visibility and order, screen reader spot checks, zoom to 200 percent, reflow at 320 CSS pixels, text spacing, target size, motion.
- Interactive behaviour: menus, form submission and validation, error states.
- Field performance (real-user LCP, INP, CLS). A new site has no field data.
- Real Safari and real devices.

Machine-readable results: `report.json` in this folder.
