# Quality standards

A website is not finished until it has been evaluated against all fourteen criteria below and the evidence is on disk. Results come from running the checks, never from expectation.

## The fourteen criteria

Judged criteria are scored 1 to 5 by the Design Critic against the brief, with a written reason. Measured criteria pass or fail on evidence from `tools/qa`.

| # | Criterion | Kind | Evidence |
| :- | :- | :- | :- |
| 1 | Visual originality | judged | critique report, Avoid table in `design-philosophy.md` |
| 2 | Brand consistency | judged | compared with `brand-platform.md` and `DESIGN.md` |
| 3 | Typography | judged | screenshots at all viewports |
| 4 | Composition | judged | screenshots |
| 5 | Visual hierarchy | judged | screenshots, first-glance test |
| 6 | Whitespace | judged | screenshots |
| 7 | Navigation | judged and measured | keyboard walk-through, link check |
| 8 | Mobile responsiveness | measured | no horizontal overflow at any viewport, screenshots reviewed |
| 9 | Accessibility | measured | axe results plus the manual checks in the accessibility-audit skill |
| 10 | Performance | measured | Lighthouse mobile and desktop |
| 11 | SEO | measured | Lighthouse SEO plus the technical-seo checklist |
| 12 | Browser compatibility | measured | runs in Chromium, Firefox and WebKit |
| 13 | Functional correctness | measured | forms, links, interactive states |
| 14 | Console errors | measured | zero uncaught errors, zero failed first-party requests |

## Fixed test conditions

- Viewport widths: **375, 390, 768, 1024, 1440 and 1920** pixels. All six, every run.
- Accessibility target: **WCAG 2.2 level AA**. Automated tools catch only part of it; the manual checks are required.
- Core Web Vitals "good" thresholds (Google, 75th percentile of real users): LCP at or under 2.5 s, INP at or under 200 ms, CLS at or under 0.1. Lighthouse is a lab test and cannot measure INP; it reports Total Blocking Time as a proxy. Say which kind of number you are quoting.
- Engines: Chromium, Firefox, WebKit through Playwright. WebKit on Windows approximates Safari; it is not Safari.

## Release gates

Hard gates (must pass):
- No horizontal overflow at any of the six widths.
- Zero uncaught console errors and zero failed first-party requests.
- Zero broken internal links. Every form control labelled.
- Zero axe violations of impact serious or critical. Keyboard walk-through completed.
- No judged criterion scored below 3.

Studio targets (aim for these; a miss is reported with its reason, not hidden):
- Lighthouse mobile: Performance 90+, Accessibility 100, Best Practices 95+, SEO 95+.
- Average judged score 4 or higher.

The targets are the studio's own choices, not an industry standard. A Lighthouse accessibility score of 100 does not mean the site is accessible.

## How to run

```
node tools/qa/run-qa.mjs --url http://localhost:3000 --project <slug>
```

Writes `projects/<slug>/09-qa/<run-id>/report.md` and `report.json`, with screenshots, axe and Lighthouse output beside them. Details: `tools/qa/README.md`.

## Reporting

- Quote numbers from the report file and give its path. If a check did not run, write "not run" and the reason.
- Every finding has: where (URL, viewport, element), what, severity (blocker, major, minor, polish), and the fix or the owner.
- The final scorecard lives at `projects/<slug>/13-handoff/quality-scorecard.md`.
