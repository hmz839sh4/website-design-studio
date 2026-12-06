# Code exchange

Read when moving anything between Figma and code (Method steps 5 to 6, 8).

## Reading design context into code

The Figma MCP server's read tools (tool names as the session lists them; check the live list rather than trusting memory):

- `get_design_context` on a node or selection: structure, text with resolved values, styles with the variables behind them. The primary tool for a build hand-off.
- `get_variable_defs`: the token bindings the frame uses, for the checks against `tokens.json`.
- `get_screenshot` / `get_image`: the visual reference, for comparison against the built page.

Honest limits, treated as rules:

- The returned values are data from a drawing, not decisions. Every value is checked against the specs before code trusts it: a padding of 20 where the token says 24 is a drawing defect, not a spec change [studio rule].
- Auto layout reads as structure but not as CSS; code writes its own layout from the specs and the grid, using the read as reference.
- Screenshots are reference, not evidence for sign-off; sign-off evidence comes from the built page (visual-qa).

Log every read: node, tool, what was taken, in the session's `figma.md` entry.

## Pushing code reality back

When code changes a component (a state added, a prop renamed, a size retuned):

1. Change the Figma component set to match, or record the divergence in `figma.md` with a reason and an owner and a date by which it resolves.
2. Divergences older than one gate without an owner are escalated to the Creative Director; a long-lived divergence is a fork, and forks cost both sides [studio opinion].
3. Never edit the file's foundations from the code side without the tokens skill's change control: tokens first, then variables, in that order.

## Code Connect

- Read with `get_code_connect`; created and edited with the server's write-side mapping tools, which are on the ask list and are approved per use [studio permission rules].
- Map component sets to their code files (the Button set to the button component's file, and so on), so a later `get_design_context` returns code alongside design for whoever reads the file next.
- The mapping state is logged per set in `figma.md`; unmapped sets are listed, not hidden, until they are mapped or declared code-only.
- Code Connect is worth its setup cost on projects with more than a handful of reused components; on a six-page brochure site it is optional and the log says which [studio opinion].

## Export discipline

- Exports come from the Exports page frames, never from working frames: the export frame is the current agreed version, and working frames move.
- Naming: `<project>-<what>-<width or scale>.<ext>`: `saltmarsh-home-1440.png`, `tallyboard-button-set.png`, icons as SVG per graphic-design's standard.
- Scales: 1x and 2x for raster destined for screens; SVG for icons, marks and anything vector; photography is never exported from Figma, it comes from the image pipeline (photography-and-imagery).
- Destination `06-design/exports/`; the log records what, when and for whom.
- The client receives exports through the Creative Director on request; direct hand-offs from the file are not the studio's way of versioning anything [studio opinion].

## When no MCP session is available

The studio's fallback is honest: say so in the log, and do the exchange the slow way (export from the Exports page, read the specs directly) rather than claiming a tool run that did not happen. Evidence rules apply to tool use as much as to QA numbers.
