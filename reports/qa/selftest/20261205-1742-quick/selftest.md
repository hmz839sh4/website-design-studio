# QA toolkit self-test: PASSED

- Run: `20261205-1742-quick` (quick: Lighthouse and the Firefox and WebKit pass were not run)
- Date: 2026-12-05 17:43:34 (local)
- Tools: Node v24.11.0, Playwright 1.65.2, axe-core 4.14.1, Lighthouse 13.7.0
- Expectations: 33 of 33 held

| Expectation | Result | Detail |
| :- | :- | :- |
| run-qa exits 0 on the sound fixture | ok | exit code 0 |
| report.md and report.json written | ok |  |
| gate "overflow" passes on the sound fixture | ok | status pass |
| gate "console" passes on the sound fixture | ok | status pass |
| gate "links" passes on the sound fixture | ok | status pass |
| gate "forms" passes on the sound fixture | ok | status pass |
| gate "axe" passes on the sound fixture | ok | status pass |
| 24 screenshots: 2 pages x 6 widths x full page and first viewport | ok | 24 files |
| screenshots are real images | ok |  |
| run-qa exits 1 on the broken fixture | ok | exit code 1 |
| overflow caught at 375 and 390 only | ok | widths 375, 390 |
| overflowing element identified | ok |  |
| uncaught error caught | ok |  |
| console error caught | ok |  |
| missing image caught as a failed first-party request | ok |  |
| broken internal link caught | ok |  |
| broken in-page anchor caught | ok |  |
| anchor without href reported as a warning | ok |  |
| placeholder-only field caught | ok |  |
| unnamed button caught | ok |  |
| axe: image without alt (critical) | ok |  |
| axe: low contrast (serious) | ok |  |
| axe: missing page language (serious) | ok |  |
| gate "axe" fails on the broken fixture | ok |  |
| keyboard evidence flags the positive tabindex | ok |  |
| screenshots.mjs captures the requested widths | ok | exit code 0 |
| links.mjs exits 1 on the broken fixture | ok | exit code 1 |
| forms.mjs exits 0 on the labelled form | ok | exit code 0 |
| console.mjs exits 1 on the broken fixture | ok | exit code 1 |
| a11y.mjs exits 0 on the sound fixture | ok | exit code 0 |
| visual-diff reports zero difference for identical images | ok | exit code 0 |
| visual-diff flags different images and a size mismatch | ok | exit code 1 |
| run-qa exits 2 when the site cannot be reached | ok | exit code 2 |

## Measured on the sound fixture

Lighthouse: not run in this self-test.

Browser engines: not run in this self-test.

## Evidence

- Sound fixture report: `reports/qa/selftest/20261205-1742-quick/good/report.md`
- Broken fixture report: `reports/qa/selftest/20261205-1742-quick/bad/report.md`
- Command output: `good-output.txt`, `bad-output.txt` in this folder
