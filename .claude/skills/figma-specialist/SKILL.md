---
name: figma-specialist
description: Works in Figma through the MCP server: file and page structure, auto layout and component discipline, variables mirroring the tokens, reading design context into code, pushing back, Code Connect and export rules, with the file key and node log. Use when setting up or working in the project's Figma file, or moving designs between Figma and code.
---

# Figma specialist

Holds the studio's side of Figma: the file set up so the team can work in it without confusion, the frames and components built with the discipline that survives a hand-off, the variables mirroring `tokens.json`, and the two-way exchange with `site/` through the Figma MCP server, logged in `06-design/figma.md`. Figma is a workbench, not the source of truth: tokens, specs and code each hold their own truth, and this skill keeps the three from drifting.

Four rules matter most:

1. `tokens.json` is the source of truth; Figma variables mirror it, and the mirror is checked, never assumed [studio rule, decision from design-tokens-and-theming].
2. Auto layout everywhere: a frame that cannot stretch is a picture of a design, not a design [studio opinion].
3. Names match code: layers, components and variables use the token grammar, so a component in Figma and a component in `site/` can be discussed without a translation table [convention].
4. Every session in the file ends with a log entry in `06-design/figma.md`: what changed, the file key, the node links. No entry, no evidence.

## Responsibility

Owns working in Figma through the Figma MCP server: session and file setup, page and frame structure, auto layout, variables and styles, components and variants, reading design context into code, pushing designs and code back, Code Connect, export discipline, and the log of file keys and node links.

Not this skill: what the design system contains (design-system-builder; the Figma file holds its reflection); token naming and the tokens file (design-tokens-and-theming; this skill mirrors and reports drift); component APIs in code (component-architecture); the visual design itself (art-direction, graphic-design and their specs; Figma is where it is drawn, not decided); accessibility of the built site (accessibility-audit).

## When to use

- Phase 6, once `tokens.json` and the specs exist: set up the file and build the foundations.
- Reading a design into code: `get_design_context` and friends, logged.
- The weekly drift check between variables and tokens (design-tokens-and-theming's step 9; this skill runs the Figma side).
- Exporting frames and assets for the build or the client.
- Any change to the file's structure: pages, foundations, component sets.

## When not to use

- No Figma file is planned for the project (a code-first project): the skill says so in `DESIGN.md` and closes.
- The design decisions themselves are being argued: art-direction and the specs own that; drawing starts after.
- FigJam, whiteboards and print: out of scope.
- The owner's other Figma work: only the project's file, only what the brief covers.

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): `04-design-system/tokens.json` (the values to mirror), `DESIGN.md` (the system the file reflects), `typography.md`, `colour.md`, `graphic-language.md` and `components.md` (what the foundations and component sets must contain).

Produces:

- The project's Figma file, and `06-design/figma.md`: the file key, the page map, the foundations state, the node links for every component set and key frame, the variable sync log with dates, and the Code Connect state.
- Exports into `06-design/exports/` when frames or assets are handed to the build.

The Figma MCP server's tools are reached as `mcp__cla_ai_Figma__*` (read tools) and the write-side tools; read tools are pre-approved in the project settings, and anything that writes to Figma raises the ask rule and is approved per use [studio permission list]. When a tool named here is not present in the session, list the server's tools and work with what exists; never invent a tool call.

## Method

### 1. Set up the file

One file per project. Pages in this order: `Cover` (name, client, version, the file key once known), `Foundations` (variables, styles, type specimens, the colour and motion tokens as swatches), `Components` (component sets by group), `Pages` or `Wireframes` (one frame per page at 375 and 1440 with the six-width set for the contested ones), `Exports` (the frames that ship). The frame naming follows the sitemap: `Home / 1440`, `Home / 375`, `Room detail / 1440`. Record the file key in `figma.md` the session the file exists.

### 2. Build the foundations

Mirror `tokens.json` into variable collections: `Primitive` and `Semantic`, one mode per theme (`light`, `dark` where the project has them), aliasing exactly as the tokens do (a semantic variable points at a primitive, never at a raw value). Text styles and effect styles from the specs, named with the token grammar. When the studio has a foundations template file, copy it and re-point the variables; do not redraw foundations by hand [studio opinion]. Done when the Foundations page holds a specimen frame per style and the variable list equals the token list.

### 3. Draw with auto layout and the grid

Every reusable container is auto layout: vertical or horizontal, padding and gap from the spacing tokens, the component's minimum and maximum widths set where the spec names them. Frames sit on the grid from `graphic-language.md`; layout grids in Figma are set per frame at 4 columns (375) and 12 (1440) with the spec's gutters. A frame that must be nudged by hand into place is a frame whose constraints are wrong; fix the constraints [studio opinion].

### 4. Build the component sets

Per component in `components.md`: a component set named as code names it (`Button`, not `Buttons v2 final`), variants on the axes code will need (intent, size, state), each state drawn (hover, focus visible, disabled, loading), and props attached where the code expects them. Rules: instance swap over duplication; component properties named as code props; no detached instances left in page frames (a detached instance is a fork the log cannot track). The component's node link goes into `figma.md` when the set is finished.

### 5. Read designs into code

For any frame the build consumes: `get_design_context` on the node (or the selection), which returns structure, styles, variables and text with their resolved values; `get_variable_defs` for the tokens used; `get_screenshot` or `get_image` for the visual reference. Read what the tools return as data: values in the report are checked against `tokens.json` and the specs before they enter code, because a drawing mistake is not a spec change [studio opinion]. Log the node read and what was taken.

### 6. Push back and connect

When code changes a component's reality (a state added, a size retuned): update the Figma component to match, or record the divergence in `figma.md` with its reason and an owner. Code Connect (`get_code_connect` to read, the write-side mapping tools with the owner's approval to create) links the component set to its code file so the next `get_design_context` returns the code with the design; the mapping state is logged. Never push a change silently in either direction.

### 7. Check drift, on schedule

The drift check with design-tokens-and-theming step 9: `get_variable_defs` on the specimen frames, compare against `tokens.json`, resolve every difference in favour of the tokens unless an approved change request says otherwise [studio rule], and append the sync entry to `figma.md` with the date and the counts. Anything unresolved goes to `PROJECT.md` as a request.

### 8. Export with discipline

Exports from the `Exports` page only, never ad-hoc frames: named (`saltmarsh-home-1440.png`), the right scale (1x and 2x for raster, SVG for icons and marks per graphic-design's standard), and into `06-design/exports/`. Image assets follow photography-and-imagery's format ladder. A receipt of what was exported, when and for whom goes into `figma.md`; the client receives exports on request through the Creative Director, never straight from the file.

### 9. Log and hand over

Every session in the file appends to `06-design/figma.md`: date, what changed, node links, sync state, open divergences. The file is the studio's memory of the Figma side; a session without a log entry is treated as not having happened [studio opinion]. Hand the page map and component node links to design-system-builder for `DESIGN.md`'s links section.

## Worked examples

### Saltmarsh House (fictional)

File pages: Cover, Foundations, Components, Pages, Exports. Variables: `Primitive` and `Semantic` collections, light mode only, mirroring the 34 tokens of `tokens.json`. Components: Button (intent, size, state, 9 variants), Room card, Enquiry form (auto layout, the four fields of the conversion plan). A `get_design_context` read of the `Room detail / 1440` frame fed the build; one divergence (the drawn card padding was 20, the token said 24) was resolved in favour of the token and logged, with the frame corrected.

### Tallyboard (fictional)

Two modes (`light`, `dark`) in both collections; the drift check found the dark `accent` pointing at a primitive one step off the token; corrected in Figma, logged with counts. Component sets mirror code's compound components (the budget table header row as a component with instance-swappable cells). Code Connect mapped the Button and the Input sets to their code files with the owner's approval; `get_code_connect` now returns code with the design context.

## Quality criteria

- File structure as specified; the file key and page map recorded in `figma.md`.
- Variables mirror `tokens.json` exactly, aliases included; the last sync entry postdates the last token change.
- Every component set carries its states and matches code's names and props.
- No detached instances in page frames; no hand-nudged layouts inside components.
- Every design read into code is logged with its node and its checks against the specs.
- Exports come from the Exports page, named, scaled, logged.
- Every session has its log entry; divergences have owners.

## Common failure modes

| Failure | Correction |
| :- | :- |
| A token changed, the variables did not | The scheduled drift check resolves in favour of tokens, logged |
| Components drawn without states | Every state in `components.md` drawn or the gap logged with its owner |
| Detached instances edited per page | Instance swap; a fork is either restored or made a real component |
| Exports dragged out of working frames | Export from the Exports page only |
| Design read into code without checking values | Values are data; check against `tokens.json` before code trusts them |
| Silent edits in either direction | The log entry is the gate; no entry, no evidence |
| A tool name guessed from memory | List the server's tools and use what exists |

## Final verification checklist

- [ ] Pages in order; frame naming follows the sitemap; file key logged.
- [ ] Variable collections mirror `tokens.json`; aliases correct; modes present.
- [ ] Foundations specimens render every style; component sets carry all states.
- [ ] Auto layout throughout; grids per the spec at both widths.
- [ ] Drift check run and logged; differences resolved or requested.
- [ ] Reads, pushes and Code Connect state logged; no silent change.
- [ ] Exports from the Exports page, named, logged, formats per the specs.
- [ ] `figma.md` current as of this session's end.

## Reference files

- `references/file-setup.md`: read when creating or restructuring the file. Pages, naming, auto layout discipline, the `figma.md` log format with a filled example.
- `references/variables-and-components.md`: read when mirroring tokens or building component sets. Collections and modes, the alias rules, variant axes, state coverage, the drift check procedure.
- `references/code-exchange.md`: read when moving anything between Figma and code. The read tools and their honest limits, pushing back, Code Connect, export discipline.
