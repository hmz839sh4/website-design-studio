# Folders and stories

Read when creating a component folder, writing its stories, or adopting a generated set (Method steps 6 to 7).

## Folder structure

Inside the components directory the stack's `ARCHITECTURE.md` defines:

```
components/
  button/
    index.tsx        the component (or the compound's parts)
    button.stories.tsx
    button.test.tsx   where the stack has unit tests
    button.css       where the stack is not Tailwind-in-JS
  data-grid/
    index.tsx        Grid, GridHeader, GridRow, GridCell
    ...
```

Rules:

- One folder per component; compound parts share the folder and are exported from one index.
- The public surface is the index: pages import from `components/button`, never from a file path inside the folder; internal files are free to move [convention].
- A component's test and story sit beside it; a story imported from elsewhere is a story nobody runs.
- Naming follows the system's words: `room-card`, not `card2-final`. The folder name is the import name and the spec entry's anchor.

## Stories as the spec

One story per variant and state, and only those: a story list that mirrors the spec exactly is an index of the contract; a list with extra one-offs is a junk drawer [studio opinion].

- Each story titled `Component / Variant / State`: `Button / Primary / Focus visible`, `DataGrid / Default / Empty`.
- Focus visible is rendered with the focus class applied (Storybook readers cannot be relied on to Tab): the state must be seen to be checked.
- Empty, error and loading states have stories because they are spec states, not runtime accidents.
- A story that needs page context (a router, a data fetch) takes a decorator written once, in the story config, never a fake inside the component [convention].
- The stories file is the evidence a later session checks; the spec entry's "Stories" row names them so the two lists can be diffed.

## Adopting shadcn/ui or similar generated sets

The generated files are ours to edit; treat adoption as a five-step rework:

1. Generate into the component folder, at the version the stack pins, per its own current docs.
2. Strip the default look: delete the default palette and radius classes; re-point every colour, radius, shadow and spacing value at the `--ds-*` tokens. The component must fail to look like shadcn's demo [studio opinion].
3. Keep the behaviour: the primitive's keyboard and focus behaviour stays, and the accessibility contract is written from it and verified by walk-through.
4. Reconcile the API with the spec: the inventory's variant axes win; extra generated props are removed, not left undocumented.
5. Record the divergence from upstream in the spec entry (source version, what was stripped, what was re-pointed), so a later update knows what it is updating into.

Never adopt a generated set wholesale "because it works": a default-palette component in a tokenised system is the fastest way back to a generic look, which is the thing the studio exists to prevent [studio opinion, aligned with the design philosophy].

## What stories are checked with

- Rendered without console errors: serve Storybook and run `node tools/qa/console.mjs --url <storybook-url>` on the stories that matter.
- Keyboard walk-through per interactive story through the Playwright MCP server (Tab, the contract's keys, Escape), recorded in the spec entry when the component lands.
- The token searches from design-tokens-and-theming over the component folder: raw values return nothing outside the generated CSS.
