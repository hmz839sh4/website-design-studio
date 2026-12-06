# Tracing causes

Read before diagnosing (Method steps 3 to 4). The tools: the Chrome DevTools MCP server (the trace, the network waterfall, the performance profile) on the served production build, plus the build's own output for what shipped.

## The LCP path

The question: what stood between navigation and the LCP element's pixels? The trace and the waterfall answer in order:

1. **What is the element?** Lighthouse names it; the report repeats it. An image, a text block waiting on a font, or a script-rendered region.
2. **When was it discovered?** An image inside CSS or behind a script is discovered late; the waterfall shows the request starting hundreds of milliseconds after the HTML.
3. **What blocked it?** Render-blocking resources before it; a font swap making text paint twice; a lazy-loading above-the-fold image (the classic self-inflicted wound).
4. **What size is it?** The served bytes against the rendered pixels; a 2400 px image in a 375 px viewport is a diagnosis, not a tuning problem.

The fix follows the answer: preload the LCP image or font, serve the right srcset entry, un-lazy the hero, drop the blocking chain. Each is one fix with one cause [studio rule].

## The main thread (TBT's causes)

The trace's bottom-up view, looking for long tasks during load:

- The bundle's evaluation cost: scripts parsed and executed at load. The biggest three bundles by size are named in the report from the build's output.
- Hydration cost where the stack hydrates: how much of the page is interactive JavaScript the visitor never interacts with on this route?
- Third-party scripts: each one's main-thread time, from the trace, with its owner and reason or its removal finding.

The fix families: less JavaScript on the route (server-render or static-render what does not need to be interactive), split what remains, defer what is below the fold. The ranking prefers deleting to deferring, and deferring to splitting [studio opinion].

## The waterfall read

In order of appearance:

- What loads before first paint that did not need to (blocking scripts and styles in the head).
- Font requests: when they start, when they finish, and whether the text painted twice (the shift measurement corroborates).
- Images: the served size against the rendered size, the format on the wire, and the lazy ones above the fold.
- Third parties: the count, the order, and any two loading the same job.

## The shift causes

QA's measurement (the `fix-layout-shift` script's output) names the moving elements; the diagnosis maps each to its family:

| Family | The tell | The fix owner |
| :- | :- | :- |
| Font swap | Text moves when the web font arrives | typography-mastery's recipe, applied by the developer |
| Unsized media | An image or embed reserves no space | Width and height or an aspect-ratio box |
| Late content | A banner, a widget, a cookie bar injected after load | Reserve the space or remove it |
| Dynamic insertion | A list item arriving and pushing | A skeleton holding the exact box |

## The deciders, expanded

- **Images:** the served sizes (from the network) against the rendered sizes (from the trace's screenshots), the format ladder as delivered, the lazy boundary (nothing above the fold lazy), the weights against the imagery spec's targets.
- **Fonts:** self-hosted or not; the preload set; the fallback's metric match (typography-mastery's override values in the CSS); `font-display` per the decision table.
- **Caching:** the static assets' cache headers as measured (fingerprinted filenames with long max-age; HTML short or none), from the network panel's response headers.
- **The 3D scene's** budgets where one exists: this audit measures against the scene's own recorded budgets (3d-and-immersive-web's step 9), and a scene over its budget is that skill's finding, re-opened here with the measurement.

## Diagnosis discipline

One cause per finding; a metric with two causes gets two findings. The evidence is the trace or the waterfall, quoted by path, not described from memory. A diagnosis that cannot name the element, the request or the task is not a diagnosis; it is a hunch, and hunches are marked speculative or dropped [studio rule].
