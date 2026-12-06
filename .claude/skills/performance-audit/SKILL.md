---
name: performance-audit
description: Audits loading performance and Core Web Vitals with Lighthouse lab runs and traces: reads the medians, traces the slow page to find the cause, checks the LCP element, images, fonts, JavaScript per route, third parties, caching and layout shift, sets budgets and prioritised fixes. Use for a performance audit, a re-check, or a budget decision.
---

# Performance audit

Measures what the build costs a visitor, diagnoses why, and writes the fixes in order of return: `09-qa/<run-id>/performance-audit.md`. The discipline is honesty about numbers: lab numbers are lab numbers, field data needs real users, and a Lighthouse score is a proxy, never a promise about experience.

Four rules matter most:

1. Say which kind of number is quoted: lab (Lighthouse, traces) or field (real users). Before launch there is no field data; the report states that plainly [studio rule].
2. Medians, not best runs: three runs, the median quoted, all three paths on disk [studio rule].
3. Diagnose before recommending: every slow metric gets its cause traced, and a fix without a traced cause is a guess wearing a number [studio rule].
4. Lighthouse cannot measure INP and reports Total Blocking Time as its proxy [established]; the report says so wherever responsiveness is discussed.

## Responsibility

Owns loading performance and Core Web Vitals: the Lighthouse lab runs (mobile and desktop, medians), reading traces for causes (LCP, INP and TBT as its proxy, CLS), the things that decide the result (the LCP element, images, fonts, JavaScript per route, third parties, caching, shift), budgets, and the prioritised fix list.

Not this skill: the functional and layout QA pass (visual-qa; its run folder and shift measurements feed this audit); the WCAG audit (accessibility-audit); 3D-specific budgets (3d-and-immersive-web sets them, this audit measures them); SEO (technical-seo); fixing the code (the owner of the file; this skill re-checks); the image pipeline's design-time decisions (photography-and-imagery sets the targets, this audit measures delivery).

Why the metrics exist: `design-knowledge/14-performance.md`.

## When to use

- Phase 12, on the release candidate after QA has a clean run: the audit.
- A page feels slow, or a Lighthouse run in QA flags a miss.
- A budget decision: whether a feature (a font, a script, a scene) can ship.
- After performance fixes, or before a release, for a re-check.

## When not to use

- The build gates have not passed: back to the developer.
- The question is layout defects, not speed: visual-qa.
- Field data is wanted before launch: it does not exist; say so, and set up the field measurement as a post-launch task for the owner instead of pretending [studio rule].
- The client asks for a guaranteed PageSpeed score: refuse the guarantee, offer the honest audit.

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): a clean QA run in `09-qa/<run-id>/` (the report, the lighthouse folder, the shift measurements), the served production build's URL, `site/ARCHITECTURE.md` (the stack and its build), and the imagery spec's weight targets.

Produces:

- `09-qa/<run-id>/performance-audit.md`: the lab medians with report paths, the kind-of-number statement, each metric's traced cause, the budgets, the prioritised fix list with owners, and the post-launch field measurement plan handed to the owner.
- A handoff note in `PROJECT.md`: blockers first, each fix's owner, and what the owner must do outside the build (Search Console, field data).

## Method

### 1. Read the run, then run the lab

Start from QA's `report.md`, the `lighthouse/` folder and the shift measurements; do not repeat checks that have evidence [studio rule]. Then the audit's own medians:

```
node tools/qa/lighthouse.mjs --url http://localhost:4173 --out projects/<slug>/09-qa/<run-id> --preset both --runs 3
```

Quote the medians for mobile and desktop, with the report paths. State the lab condition: localhost, headless, a synthetic device profile; none of it is a real user on a real network [studio rule].

### 2. Read the numbers against the targets

The studio targets on Lighthouse mobile: Performance 90 or more, Best Practices 95 or more [studio rule from the quality standards]. The Core Web Vitals thresholds against which any field data would be judged: LCP good at 2.5 s or less, poor over 4 s; INP good at 200 ms or less, poor over 500 ms; CLS good at 0.1 or less, poor over 0.25 [established, the published thresholds]. A miss is reported with its cause, never softened; a pass is reported with its condition.

### 3. Trace the slow page

Through the Chrome DevTools MCP tools on the slow page: the trace, the network waterfall, the performance profile. The questions that produce diagnoses rather than guesses:

- **LCP:** what is the LCP element, when does its request start, and what stands between the browser and its pixels (a late-discovered image, an unpreloaded font, a render-blocking chain)? The LCP element is named in the report, every time [studio rule].
- **Responsiveness (TBT as the lab proxy):** which scripts run long on the main thread, and what do they do? The trace names the function or the bundle.
- **CLS:** what moved (QA's shift measurement names the elements); the font swap, the late image, the injected banner. The fix follows the element, not the number.

### 4. Check the deciders

The short list that decides most marketing sites' results, each checked and stated:

| Decider | What is checked |
| :- | :- |
| The LCP element | Discovered early, preloaded when it is an image or a font, not waiting on a script |
| Images | Served sizes match rendered sizes; AVIF or WebP with fallback; lazy below the fold; the weight against the imagery spec's targets |
| Fonts | Self-hosted, preloaded only where above the fold, metric-matched fallbacks (typography-mastery's recipe), no layout-shifting swap |
| JavaScript per route | The shipped bytes per route from the build's own output; the biggest three bundles named |
| Third parties | Every third-party script listed with its reason and its cost; a script with no owner and no reason is a removal finding [studio opinion] |
| Caching | Static assets fingerprinted and far-future; HTML not; the headers as measured |
| Shift | QA's measurement quoted with its path |

### 5. Write the budgets

The audit sets or confirms the budgets the next build is measured against: a total weight target for the first view (a common working figure is under about 1 MB compressed, with the LCP image and the fonts inside it [convention, not a law; the brief's audience may demand less]), a JavaScript budget per route, the image weights per placement class (from the imagery spec), and the 3D scene's budgets where one exists. A budget is a decision recorded in the report and handed to the build, not an aspiration in a drawer [studio opinion].

### 6. Write the fixes, in order of return

Each fix: what to change, the traced cause it answers, the expected effect on which metric, the effort, and the owner. Ranked by return against effort [studio opinion]: the late LCP image and the blocking script come before the micro-optimisations; a fix answering no traced cause is dropped or marked speculative. The list is capped at what the page's goals justify.

### 7. State the field plan

What the owner must do after launch for real numbers: the field measurement (Search Console's Core Web Vitals report or the analytics the owner chooses), when to read it (after enough traffic), and what to compare it against (the lab numbers, expecting differences). The report never claims the lab numbers predict the field [studio rule].

### 8. Hand over and re-check

The handoff note in `PROJECT.md`: the report path, the misses with their causes, the fix list's owners, and the owner's outside-the-build tasks. After fixes: a fresh run, the re-check quotes the new medians beside the old, and no fix is closed on the fixer's word [studio rule].

## Worked examples

### Saltmarsh House, phase 12 (fictional)

Mobile median, Performance 84 against the target 90: the report quotes the three runs' paths. Traced cause: the LCP element is the hero image, discovered late (the preload missing) and served at 2400 px for a 1440 px render; the fix (preload plus the 1440 srcset entry) is ranked first, owner frontend-developer. Fonts clean (self-hosted, matched fallback, no shift: QA's measurement quoted at 0.01). Third parties: one analytics script with an owner and a reason; one embed script with neither, a removal finding. Field plan: Search Console after launch, compared against these lab medians with differences expected.

### Tallyboard, a re-check (fictional)

The fix landed (the preload and the srcset entry). New run, medians beside the old: Performance 84 to 91 mobile, the LCP 3.9 s to 2.2 s, both quoted with report paths. Two findings closed; one open (the docs route's 410 KB of JavaScript, a budget decision handed to the frontend-architect with the numbers).

## Quality criteria

- Medians quoted for mobile and desktop, with all three runs' paths; the lab condition stated.
- Every slow metric carries a traced cause; every fix answers a cause.
- The LCP element named; the biggest three bundles named; every third party has an owner and a reason or a removal finding.
- The kind of number is stated on every quote; no lab number presented as real-user truth.
- The budgets are recorded and handed over; the field plan states what the owner does post-launch.
- Every miss reported with its cause; nothing softened for a gate.

## Common failure modes

| Failure | Correction |
| :- | :- |
| One Lighthouse run quoted as the result | Three runs, the median, all paths on disk |
| A fix list of guesses ("compress more") | Trace first; a fix without a cause is dropped |
| Lab numbers presented as user experience | The kind-of-number statement, every report |
| INP discussed from Lighthouse | TBT is the proxy; say so, and plan field data for INP |
| A third-party script nobody owns | Removal finding; ownership or removal |
| The field data promised before launch | It does not exist; the plan is post-launch |

## Final verification checklist

- [ ] Medians quoted with run paths; lab condition stated on every number.
- [ ] Targets and thresholds stated; each miss with its traced cause.
- [ ] The LCP element named; its loading path diagnosed.
- [ ] Images, fonts, JavaScript, third parties, caching and shift each checked and written.
- [ ] Budgets recorded and handed to the build.
- [ ] Fixes ranked by return against effort, each with an owner.
- [ ] Field measurement plan handed to the owner.
- [ ] Re-check (when fixes land) quotes old and new medians with paths.

## Reference files

- `references/reading-the-numbers.md`: read while quoting results. The metrics and their honest meanings, the thresholds, medians, what a Lighthouse category does and does not say.
- `references/tracing-causes.md`: read before diagnosing. The LCP path, the main-thread trace, the waterfall, the shift causes, the deciders checklist expanded.
- `references/budgets-and-fixes.md`: read when setting budgets or writing the fix list. Budget forms by site class, the ranking rules, the field plan, the re-check.
