# Studio QA toolkit

The measured half of the studio's quality standard (`.claude/rules/quality-standards.md`). One command runs every automated check against a running site and writes a report with the evidence beside it. A result is only ever stated from a check that ran; anything else is written as "not run".

The toolkit tests a site. It does not judge a design: the judged criteria belong to the Design Critic, and the manual accessibility protocol belongs to the accessibility-audit skill.

## Set up (once)

Everything is installed in this folder, never globally.

```
cd tools/qa
npm install
npx playwright install chromium firefox webkit
```

The second command downloads the three browser engines into Playwright's cache in the user profile. Ask the owner before running it on a new machine. Check the installation by using it: `node tools/qa/selftest.mjs --quick`.

## The one command

Start the site first (`npm run start` in the project's `site/` folder, or `node tools/qa/serve.mjs <dir>` for a static build), then, from the studio root:

```
node tools/qa/run-qa.mjs --url http://localhost:3000 --project <slug>
```

| Option | Meaning |
| :- | :- |
| `--url <base-url>` | The running site. Required |
| `--project <slug>` | Write to `projects/<slug>/09-qa/<run-id>/`. Use `--out <dir>` instead to write anywhere else |
| `--paths /,/pricing` | The pages to test. Default: the start page |
| `--crawl [max]` | Find internal pages from the start pages (default limit 25) |
| `--only <checks>` / `--skip <checks>` | Choose checks: screenshots, overflow, console, links, forms, a11y, lighthouse, browsers |
| `--label <text>` | Added to the run id, for example `phase9` |
| `--external` | Also request external links (advisory, never a gate) |
| `--lh-runs <n>` | Lighthouse runs per page and preset; the median is reported (default 1) |

Exit codes: 0 no hard gate failed, 1 a hard gate failed, 2 tool or usage error.

## What a run writes

```
projects/<slug>/09-qa/<run-id>/
  report.md, report.json     The verdict, the gates with evidence, the fourteen criteria, every finding
  screenshots/               <page>-<width>.png (full page) and <page>-<width>-fold.png (first viewport), six widths
  axe/                       <page>-<width>.json and <page>-<width>-taborder.json
  lighthouse/                <page>-<preset>.json and .html
```

Run ids look like `20261205-1430-phase9`. The QA Engineer adds `visual-qa.md` to the same folder; the Accessibility and SEO Specialist adds `accessibility-audit.md`, `performance-audit.md` and `seo-audit.md`.

## The gates the tool decides

| Gate | Decided from |
| :- | :- |
| No horizontal overflow at any of the six widths | Chromium at 375, 390, 768, 1024, 1440, 1920, plus Firefox and WebKit findings |
| Zero uncaught console errors and zero failed first-party requests | Every page at every width, plus load and uncaught errors in the other engines |
| Zero broken internal links | Every internal URL found on the tested pages |
| Every form control labelled | Every field and button. A placeholder is not a label |
| Zero axe violations of impact serious or critical | axe-core at 1440 and 375 |

Two gates are never decided by the tool and are reported as manual: the keyboard walk-through (the tool captures tab-order evidence to check by hand) and "no judged criterion below 3" (scored by the Design Critic from the screenshots of the run).

The verdict is one of: `FAIL`, `TOOL ERROR`, `INCOMPLETE` (a gate's check was not run) or `PASS (automated gates only)`.

## Single checks

Each check also runs alone. All take `--url <url> --out <dir> [--paths ...]`.

| Script | What it does | Exit 1 when |
| :- | :- | :- |
| `screenshots.mjs` `[--widths ...]` | Full-page and first-viewport screenshots at the studio widths, plus the overflow check | a view failed to load or a page overflows |
| `console.mjs` | Uncaught errors, console errors and failed requests at all six widths | an uncaught error, a console error or a failed first-party request |
| `links.mjs` `[--external]` | Internal links must resolve; external links are advisory | an internal link is broken |
| `forms.mjs` | Every field and button needs a real label. Submission and validation are tested by hand | a control is unlabelled |
| `a11y.mjs` | axe-core through Playwright, plus tab-order evidence | the automated pass fails (a serious or critical violation) |
| `lighthouse.mjs` `[--preset mobile\|desktop\|both] [--runs <n>]` | Lighthouse lab run; with more than one run the median is reported | never for a missed target; 2 when Lighthouse could not run |

Other tools:

| Script | What it does |
| :- | :- |
| `visual-diff.mjs --actual <png> --expected <png> --out <diff.png> [--threshold 0.1] [--max-diff-percent <n>]` | Pixel comparison of two PNG files, for design-versus-build and before-and-after checks. Prints a JSON summary |
| `serve.mjs <dir> [--port 4173]` | A local static server for a built site or a greybox folder. Clean URLs, `404.html`, compressed text responses |
| `selftest.mjs [--quick]` | Runs the toolkit against `fixtures/good` (must pass) and `fixtures/bad` (every planted defect must be caught). Writes `reports/qa/selftest/<run-id>/` |

## Reading the numbers honestly

- Lighthouse is a lab test under simulated throttling. It is not field data, and it cannot measure INP: Total Blocking Time is the proxy. Say which kind of number you quote.
- An axe pass does not mean the site is accessible. Automated checks find only part of WCAG 2.2 AA; the manual protocol is required.
- WebKit through Playwright on Windows approximates Safari. It is not Safari.
- A pixel diff measures change, not quality. Export and screenshot at the same width and scale, and look at the diff image.
- The Lighthouse targets (mobile Performance 90, Accessibility 100, Best Practices 95, SEO 95) are the studio's own targets. A miss is reported with its reason; it does not fail the run.

## Layout of this folder

```
run-qa.mjs            The full run
screenshots.mjs, console.mjs, links.mjs, forms.mjs, a11y.mjs, lighthouse.mjs    Single checks
visual-diff.mjs, serve.mjs, selftest.mjs
lib/                  Shared code: common (arguments, viewports, output), visit, links, forms, a11y, lighthouse, browsers, report
fixtures/good, fixtures/bad    The two sites the self-test uses
package.json          Dependencies: playwright, @axe-core/playwright, lighthouse, pixelmatch, pngjs
```

Last self-test on record: `reports/qa/selftest/20261205-1743/selftest.md` (35 of 35 expectations held).
