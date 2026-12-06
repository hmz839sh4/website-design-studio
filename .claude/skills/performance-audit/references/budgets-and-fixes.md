# Budgets and fixes

Read when setting budgets (Method step 5), writing the fix list (step 6), the field plan (step 7), or the re-check (step 8).

## Budget forms by site class

Budgets are decisions, recorded in the report and handed to the build [studio opinion]. Starting figures, tuned to the brief's audience and devices:

| Site class | First view (compressed) | JavaScript per route | Notes |
| :- | :- | :- | :- |
| Marketing, image-led (a hotel, a portfolio) | Under about 1 MB, the LCP image inside it | Under about 150 KB | The image budget dominates; the imagery spec's per-placement targets are the fine print |
| Product, interface-led (a SaaS site) | Under about 800 KB | Under about 200 KB | The hydration cost dominates; server-render what does not need to be interactive |
| Documentation or content-heavy | Under about 600 KB | Under about 120 KB | Text and fonts; the win is not shipping an app to render prose |
| With a 3D scene | The scene lazy, budgeted separately | The scene's own frame budget | 3d-and-immersive-web's budgets hold the scene; this budget holds the rest |

The figures are conventions to argue from, not laws [convention]; a budget is set per project with the brief's devices in view and written down once, so "why is this heavy?" has an answer to check against.

## The fix list

Per fix:

```
P-01 | Rank 1 | LCP
Cause: the hero image is discovered at 640 ms (waterfall, trace-1440.json) and
served at 2400 px for a 1440 px render.
Fix: preload it and add the 1440 srcset entry; the imagery spec's hero target
(150 KB) then holds.
Expected: LCP 3.9 s -> about 2.2 s (lab).
Effort: low. Owner: frontend-developer.
```

Ranking rules:

1. Return against effort: the late LCP element and the blocking script outrank every micro-optimisation; the last ranks are dropped rather than padded [studio opinion].
2. Every fix answers a traced cause, with the trace path in the fix.
3. The expected effect names the metric and is labelled an estimate; it is never a promise [studio rule, aligned with the no-invented-numbers rule].
4. A fix owned by another skill (a font recipe, a scene budget) is routed with a request line, not fixed here.

## The field plan

The owner's post-launch tasks, written in the report and the handoff:

1. Where field numbers will come from: Search Console's Core Web Vitals report, or the analytics the owner already runs.
2. When to read them: after enough real traffic (weeks, not hours, for a small site).
3. What to compare against: these lab medians, expecting the field to differ (real devices and networks are not the lab), with the differences themselves the next finding's material.
4. What the field can say that the lab cannot: INP, in particular, only becomes real here.

The report never presents the plan as if the numbers already exist [studio rule].

## The re-check

After fixes: a fresh run, the same preset, three runs again.

- The re-check quotes old and new medians side by side, both with paths: "LCP 3.9 s (run 1) -> 2.2 s (run 2)".
- No fix is closed on the fixer's word; each closes on the new trace or the new medians [studio rule].
- A fix whose effect did not arrive is re-diagnosed, not re-asserted: the trace is read again before anyone argues.
- The report's final state lists open fixes with their owners, so the release decision reads one honest page.
