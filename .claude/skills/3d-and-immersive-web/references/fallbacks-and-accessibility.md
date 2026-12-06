# Fallbacks and accessibility

Read when designing what happens without WebGL or without motion (Method steps 7 to 8), and before any sign-off.

## The fallback ladder

Designed at spec time, exercised at build time:

1. **Full scene** on devices inside the budgets.
2. **The reduced scene** (the decimated variant, effects dropped) on marginal devices, chosen by the same detection, not by suffering [studio opinion].
3. **The designed still** when WebGL is unavailable or fails: a rendered image of the scene's best angle (or the photographer's master, when the subject is real), in the same container, same crop discipline as photography.
4. **The page itself** when none of the above: the HTML content that was always there. The page was complete before the scene arrived; it still is [studio rule].

The fallback is chosen by capability, not by user agent strings sniffed forever: WebGL feature detection, a frame-time probe where the stack supports one, and the load conditions. Detection code is small and current; check its behaviour on the target browsers rather than assuming.

## Failure paths

- The scene throwing at runtime degrades to the designed still silently and logs to the console (which the QA console check will surface); a blank region or an error dump on the page is a defect [studio rule].
- Assets failing to load show the still plus the HTML content; a loading spinner that never resolves is the failure path testing itself.
- The pause, disposal and reload cycle (navigate away, return) is exercised once per scene: the second mount must be as clean as the first.

## Canvas accessibility

- The meaning lives in HTML: the heading, the description, the instructions and the data all exist in the DOM beside or behind the canvas. The canvas shows; the document tells [established practice, and the only robust route].
- The canvas element carries a role and a name when it is interactive (`role="img"` with `aria-label` when it only shows; a labelled region with instructions when it takes input), and a description of what it shows for the context around it. No vital content exists only as pixels [studio rule].
- Focus: the interactive canvas is reachable, labelled with what the keys do, and leavable. Focus never lands inside a canvas with no exit; the page's reading order never depends on the scene's load state [established, WCAG 2.4.3 territory; the audit measures the built result].
- Keyboard operation: arrows rotate or move, `+` and `-` zoom, Escape leaves; the mapping is stated in the HTML instructions, the same words the pointer user sees as hints.
- Reduced motion, restated: idle loops off, scroll automation off, interaction allowed. The scene's reduced-motion behaviour is written per moment, not one global switch [studio rule].

## Performance verification, the 3D side

- Frame time measured on the median target device (the renderer's stats or the profiler through the Chrome DevTools MCP server), recorded beside the budgets.
- The payload measured: the scene's weight, when it loads relative to first paint, and the total page's cost with it.
- The pause verified: no frames rendered while off-screen or hidden.
- The numbers go to performance-audit's report as 3D's own section; that skill owns the page's verdict, this one owns the scene's.

## Sign-off

A 3D moment is signed off when: the budgets hold on the device, the fallback is exercised (WebGL off, once), the meaning survives with the scene deleted, the keyboard path works, the reduced-motion stance is proven, and the numbers are in the report. Evidence, not vibes, the same as every other skill's gate.
