---
name: component-architecture
description: Designs components in code: composition over configuration, variant APIs, slots and compound components, controlled and uncontrolled state, an accessibility contract per component, Radix and shadcn without their default look, folder structure, and Storybook stories as the spec. Use when designing a component API or writing components.md.
---

# Component architecture

Designs the components as code: what each one's API is, how it composes, what state it owns, what it promises to a keyboard and a screen reader, and how its Storybook stories prove all of it, written as `04-design-system/components.md`. A component is a contract between the design system and every page that uses it; the API is the contract's wording, and it is much easier to write once than to refactor later.

Four rules matter most:

1. Composition over configuration: a component takes children and slots, not a growing list of booleans. When a component's props list passes about ten, it wants to be a composition of smaller parts [studio opinion].
2. Every interactive component carries an accessibility contract written down: its role, its keyboard behaviour, its focus rules. An un-stated contract gets improvised in every page that uses the component, and the improvisations disagree [studio rule].
3. The design system's look is ours; the primitives' behaviour may be theirs. Radix or a similar headless layer provides the hard parts (focus traps, portals, keyboard handling) and wears our tokens, never their default look [studio opinion].
4. The Storybook story is the spec's proof: every variant and state exists as a story, and a state without a story is a state nobody has checked [studio rule].

## Responsibility

Owns component design in code: composition and variant APIs, slots and compound components, controlled and uncontrolled state, the accessibility contract per component, folder structure, building on Radix and shadcn without their default look, and Storybook stories as the living spec.

Not this skill: the design system's contents and inventory (design-system-builder); token naming and generation (design-tokens-and-theming); the stack, routing and data layer (frontend-engineering); motion values and choreography (motion-design, micro-interactions); visual styling decisions per the art direction (frontend-design); the built site's WCAG audit (accessibility-audit, which measures these contracts in reality); the Figma mirror (figma-specialist).

How components support the system: `design-knowledge/01-design-principles.md`; the interfaces around them: `design-knowledge/12-animation-principles.md` for state motion.

## When to use

- Phase 4 and 6, once the inventory exists: write `components.md` per component as the build consumes it.
- A new component enters the build, from anywhere.
- A component's props are growing without discipline, or pages are wrapping it to work around it.
- An audit or critique finds inconsistent behaviour between two uses of one component.
- Adopting shadcn/ui or another generated component set into the studio's stack.

## When not to use

- The component does not exist in the inventory: design-system-builder first (an off-inventory component is page art by definition).
- The problem is the page's layout or styling: frontend-design.
- The problem is data, routing or forms engineering: frontend-engineering.
- The motion of a state change: micro-interactions (this skill states that a state exists and what triggers it; that one states how it moves).

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): `DESIGN.md` and its inventory (which components exist and their usage rules), `tokens.json` with its generated CSS (the values components consume), `site/ARCHITECTURE.md` (the stack, the styling approach, the Tailwind major version if any), and the specs a component renders (`typography.md`, `colour.md`, `graphic-language.md`).

Produces:

- `04-design-system/components.md`: per component, the API, the composition, the state contract, the accessibility contract, and the stories list. The frontend-architect writes it; the frontend-developer builds from it.
- The component folders in `site/` per `references/folders-and-stories.md`, with stories.

## Method

### 1. Read the inventory and the stack

From `DESIGN.md`: the component list, its usage rules, its variants and states. From `site/ARCHITECTURE.md`: the styling approach (Tailwind, CSS Modules, vanilla), the primitive layer if one is adopted, the testing setup. A component's API depends on both: the same Button is one file in a Tailwind project and a different split elsewhere. Done when each component's row in the inventory has an owner and an order (build order follows the pages' needs, not the alphabet [studio opinion]).

### 2. Choose the shape: component, compound or slot

Per component, in `references/api-patterns.md`: a simple component when the content is fixed (Button: label plus icon); a compound component when parts vary independently (Tabs as Tab, TabList, TabPanel); slots when a region takes arbitrary content (Card's header, body, footer). The test: if a prop exists to toggle one piece of content, that content wants to be a child or a slot. APIs that pass the test once are pleasant forever; APIs that fail it are wrapped and fought in every page [studio opinion].

### 3. Write the variant API

Variants from the design system (intent, size), never ad hoc props. The API mirrors the inventory's variant axes by name, so a page's choice of `intent="secondary"` matches `DESIGN.md`'s vocabulary. A boolean per style (`isBig`, `hasBorder`) is a smell: it becomes a variant axis or a token, and the smell is recorded in the spec with the correction [studio opinion].

### 4. Decide the state contract

Per component: uncontrolled by default (it owns its own state, exposes it when pages need it), controlled when the page genuinely must drive it. The pattern and its escape hatch in `references/api-patterns.md`. A component that cannot be driven by its parent breaks forms and testing; a component that must always be driven breaks simple usage; the spec states which and why.

### 5. Write the accessibility contract

Per interactive component, in `references/accessibility-contracts.md`: its role (or the native element that carries it), its keyboard behaviour (Tab, arrows, Escape, typeahead where relevant), its focus rules (where focus enters, what it returns to on close), its naming rule (how the accessible name is guaranteed), and its required notices (aria-live regions for state changes the reader must hear). Native elements first; Radix or the adopted primitive where HTML has no element; ARIA written by hand only as the last resort and tested [studio rule, same order as accessibility-audit's remediation philosophy].

### 6. Adopt the primitive layer honestly

When Radix or shadcn/ui is in the stack: the primitive supplies behaviour (focus, portals, keyboard), the studio supplies every visual value through tokens. shadcn components are generated into `site/` and are ours to edit: strip the default palette and radius immediately, re-point every value at `--ds-*` tokens, and record the divergence from upstream in the component's spec entry [studio opinion]. Never let a default palette class survive into a page.

### 7. Set the folder structure and stories

Per `references/folders-and-stories.md`: one folder per component (or per compound group), colocated styles and tests; the Storybook story file as the component's spec sheet: one story per variant and state, including focus visible (rendered with a focus-visible class where Storybook cannot Tab for the reader) and the empty and error states. The stories are the evidence a later session checks when the question is "did this component ever really support X?".

### 8. Write the spec entry

Per component in `components.md`: name and group, the shape decision (component, compound, slots), the props table with types and defaults, the state contract, the accessibility contract, the variants mapped to tokens, the stories list, and the Figma node link (from `06-design/figma.md`). Two or three components per file section keeps the file navigable; a 40-component single file is a wall nobody reads [studio opinion].

### 9. Build, check, and re-spec

The build follows the spec; the checks that matter here: every story renders without console errors (`node tools/qa/console.mjs` against the Storybook instance when it is served), keyboard walk-through per component (Tab, arrows, Escape) through the Playwright MCP server, and the tokens-only rule: search the component folder for raw colour values and find none outside the generated token CSS (design-tokens-and-theming's enforcement searches cover this). A build that needs an API change changes the spec first, in the same commit, per design-system-builder's governance.

## Worked examples

### Saltmarsh House Button (fictional)

Shape: simple component, children as the label. API: `variant: primary | secondary | ghost`, `size: md | sm`, native props spread onto the element. Accessibility contract: a native `button` (never a styled div), its name from the text content, focus visible via the ring token, disabled uses the `disabled` attribute plus its colour pair, never `pointer-events` tricks. Stories: six (three variants, two sizes, disabled, focus visible, loading with its spinner state from micro-interactions). The whole spec entry is eleven lines and one node link.

### Tallyboard DataGrid (fictional)

Shape: compound component (`Grid`, `GridHeader`, `GridRow`, `GridCell`), slots for cell renderers. State: uncontrolled selection by default, `selected` plus `onSelectChange` when the console drives it. Accessibility contract: an HTML `table` behind the rendered markup (roles preserved), row selection by checkbox with Space, arrow navigation between cells with a roving tabindex, all changes announced politely. Built on Radix's Checkbox for the cells, stripped to tokens. Stories: nine, including the empty state and the loading skeleton rows.

## Quality criteria

- Every component in the inventory has a spec entry with its API, state and accessibility contracts.
- No prop list past about ten without a composition; every toggle-style prop justified or removed.
- Every interactive component's keyboard behaviour written and walked through.
- No raw colour or spacing values in component code outside generated token CSS.
- Every variant and state has a story; focus visible included.
- shadcn or primitive adoptions stripped of default looks, recorded as divergences.
- The build's API changes appear in `components.md` in the same commit.

## Common failure modes

| Failure | Correction |
| :- | :- |
| A boolean per style instead of a variant | Move it to a variant axis mapped to tokens |
| Wrapping a component to inject content | Add a slot or child; composition over configuration |
| Keyboard behaviour left to the page | The contract lives in the component and is tested per story |
| shadcn default radius and palette leaking into pages | Strip at adoption; enforcement searches confirm |
| A state with no story | Write the story; it is the state's proof |
| A controlled component that pages always drive with local state | Flip the default to uncontrolled with a controlled escape hatch |
| Editing code before the spec when the API must change | Spec first, same commit, per governance |

## Final verification checklist

- [ ] Every inventory component has its spec entry with props, state and a11y contracts.
- [ ] Shapes chosen and justified; compound and slot patterns where content varies.
- [ ] Keyboard walk-through done per interactive component through Playwright MCP, recorded.
- [ ] No raw values in component code outside token CSS; searches return clean.
- [ ] Stories exist for every variant and state, including focus visible, empty and error.
- [ ] Primitive adoptions stripped and logged as divergences.
- [ ] `components.md` updated in the same commit as any API change.

## Reference files

- `references/api-patterns.md`: read when designing a component's API. Composition, variant APIs, slots and compound components, controlled and uncontrolled with the escape hatches.
- `references/accessibility-contracts.md`: read when writing any interactive component's contract. Roles, keyboard tables per component type, focus rules, naming, live regions, the native-first order.
- `references/folders-and-stories.md`: read when creating a component folder or its stories. Structure, naming, the story-per-state rule, shadcn adoption steps.
