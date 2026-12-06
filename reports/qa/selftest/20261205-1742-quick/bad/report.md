# QA report: http://localhost:57344/

- Run: `bad` (selftest-bad)
- Date: 2026-12-05 17:42:59 (local), duration 14 s
- Pages: `/`
- Checks requested: screenshots, overflow, console, links, forms, a11y
- Checks not run: lighthouse, browsers
- Tools: Playwright 1.65.2, axe-core 4.14.1, Lighthouse 13.7.0, Node v24.11.0, Chromium 159.0.8154.6

## Verdict: FAIL

At least one hard gate failed. Findings are listed below with where and what.

## Hard gates

| Gate | Result | Evidence |
| :- | :- | :- |
| No horizontal overflow at any of the six widths | FAIL | 6 page views at widths 375, 390, 768, 1024, 1440, 1920. 2 with overflow. |
| Zero uncaught console errors and zero failed first-party requests | FAIL | 1 page(s). Uncaught errors: 1. Console errors: 1. Failed first-party requests: 1. |
| Zero broken internal links | FAIL | 4 anchors on 1 page(s); 2 distinct internal URLs requested. Broken: 2. Warnings: 1. External links found but not checked: 0. |
| Every form control labelled | FAIL | 1 form(s), 1 field(s), 2 button(s) on 1 page(s). Unlabelled: 2. Advisories: 2. |
| Zero axe violations of impact serious or critical | FAIL | axe-core 4.14.1 on 1 page(s) at widths 1440 and 375. Critical: 2. Serious: 3. Moderate: 2. Minor: 0. Needs manual review: 0 rule(s). |
| Keyboard walk-through completed | MANUAL | Not decided by this tool. Tab-order evidence was captured (axe/*-taborder.json) with 2 flag(s) to check by hand. The walk-through is done by a person or agent following the accessibility-audit skill. |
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
| 7 | Navigation | judged and measured | links: fail; keyboard walk-through: manual |
| 8 | Mobile responsiveness | measured | overflow: fail; screenshots still need review by eye |
| 9 | Accessibility | measured | axe: fail; manual WCAG 2.2 AA checks still required |
| 10 | Performance | measured | Lighthouse performance: not run |
| 11 | SEO | measured | Lighthouse SEO: not run; technical-seo checklist still required |
| 12 | Browser compatibility | measured | not run |
| 13 | Functional correctness | measured | links: fail; form labels: fail; interactive behaviour is tested by hand with the Playwright MCP tools |
| 14 | Console errors | measured | fail |

## Lighthouse (lab data)

Not run.

## Findings

### Horizontal overflow

| Page | Width | Over by | Elements extending past the viewport | Severity |
| :- | :- | :- | :- | :- |
| / | 375 | 305px | `body > div.wide` (+305px) | blocker |
| / | 390 | 290px | `body > div.wide` (+290px) | blocker |

### Console and network

**Uncaught errors**

| Page | Message | Widths | Severity |
| :- | :- | :- | :- |
| / | Planted uncaught error from the bad fixture | 375, 390, 768, 1024, 1440, 1920 | blocker |

**Console errors**

| Page | Message | Source | Severity |
| :- | :- | :- | :- |
| / | Planted console error from the bad fixture | http://localhost:57344/:38 | major |

**Failed first-party requests**

| Page | Request | Result | Type | Severity |
| :- | :- | :- | :- | :- |
| / | /missing-photo.png | HTTP 404 | image | blocker |


### Links

**Broken internal links**

| On page | Link | Text | Result | Severity |
| :- | :- | :- | :- | :- |
| / | #nowhere | A link to an anchor that is not there | In-page anchor target not found | blocker |
| / | /page-that-does-not-exist.html | A link to a page that is not there | HTTP 404 | blocker |

**Warnings**

| On page | Link | Text | Note |
| :- | :- | :- | :- |
| / | (no href) | An anchor with no destination | Anchor without href: not a link and not keyboard focusable. Use a button for actions. |


### Forms and controls

**Unlabelled controls**

| Page | Element | Kind | Problem | Severity |
| :- | :- | :- | :- | :- |
| / | `body > form > input` | field text | Placeholder only ("Email"): a placeholder disappears on input and is not a label | blocker |
| / | `body > form > button.icon:nth-of-type(1)` | button button | Button has no accessible name | blocker |

**Advisories**

| Page | Element | Note |
| :- | :- | :- |
| / | `body > form > input` | Looks like an email field but type is "text": use type="email". |
| / | `body > form > input` | Collects personal data without an autocomplete attribute (WCAG 2.2 SC 1.3.5 Identify Input Purpose, level AA). |

Submission, validation messages and error recovery are not exercised by this check. Test them by hand with the Playwright MCP tools.

### Accessibility (automated part only)

Automated checks find only some accessibility problems. Passing here does not mean the site meets WCAG 2.2 AA. The manual protocol in the accessibility-audit skill is required.

| Page | Rule | Impact | WCAG | Elements | Widths | First element | Help |
| :- | :- | :- | :- | :- | :- | :- | :- |
| / | button-name | critical | 4.1.2 | 1 | 1440, 375 | `.icon` | Buttons must have discernible text |
| / | image-alt | critical | 1.1.1 | 1 | 1440, 375 | `img` | Images must have alternative text |
| / | color-contrast | serious | 1.4.3 | 1 | 1440, 375 | `.faint` | Elements must meet minimum color contrast ratio thresholds |
| / | html-has-lang | serious | 3.1.1 | 1 | 1440, 375 | `html` | <html> element must have a lang attribute |
| / | tabindex | serious | best practice | 1 | 1440, 375 | `a[href="/"]` | Elements should not have tabindex greater than zero |
| / | landmark-one-main | moderate | best practice | 1 | 1440, 375 | `html` | Document should have one main landmark |
| / | region | moderate | best practice | 7 | 1440, 375 | `h1` | All page content should be contained by landmarks |

**Tab-order evidence (for the manual keyboard walk-through)**

| Page | Width | Focusable | Tab stops | First stop | Skip link first | Flags |
| :- | :- | :- | :- | :- | :- | :- |
| / | 1440 | 6 | 6 | A link with a positive tabindex | no | 1 |
| / | 375 | 6 | 6 | A link with a positive tabindex | no | 1 |

| Page | Width | Flag | Element | Note |
| :- | :- | :- | :- | :- |
| / | 1440 | positive-tabindex | `body > p:nth-of-type(3) > a:nth-of-type(4)` | tabindex="5" overrides the natural order. |
| / | 375 | positive-tabindex | `body > p:nth-of-type(3) > a:nth-of-type(4)` | tabindex="5" overrides the natural order. |

### Browser engines

Not run.

## Page facts

| Page | Status | Title | lang | h1 count | Meta description | Viewport meta | main landmark |
| :- | :- | :- | :- | :- | :- | :- | :- |
| / | 200 | Broken fixture | MISSING | 1 | MISSING | ok | no |

## Screenshots

12 files in `screenshots/`: `<page>-<width>.png` is the full page, `<page>-<width>-fold.png` is the first viewport. Review every width by eye; this tool does not judge them.

## Not covered by this run

- The six judged criteria (visual originality, brand consistency, typography, composition, visual hierarchy, whitespace) and the judged half of navigation: the Design Critic scores these from the screenshots.
- Manual WCAG 2.2 AA checks: keyboard operation, focus visibility and order, screen reader spot checks, zoom to 200 percent, reflow at 320 CSS pixels, text spacing, target size, motion.
- Interactive behaviour: menus, form submission and validation, error states.
- Field performance (real-user LCP, INP, CLS). A new site has no field data.
- Real Safari and real devices.

Machine-readable results: `report.json` in this folder.
