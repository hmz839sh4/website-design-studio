---
name: design-system-builder
description: Assembles the design system as one thing: the foundations, the component and pattern inventory driven by the wireframes, usage rules with do and do-not guidance, governance and the change process, and the master DESIGN.md linking every spec. Use when writing or revising DESIGN.md, deciding the inventory, or governing changes.
---

# Design system builder

Turns the separate specs into one system: the inventory of components and patterns the wireframes actually use, the usage rules that keep them used correctly, the governance that decides how the system changes, and the master `04-design-system/DESIGN.md` that links every spec so any team member can find the truth in one place. A pile of specs is not a system; the system is what the specs plus the inventory plus the rules add up to on a page.

Four rules matter most:

1. The wireframes drive the inventory, never the reverse. A component exists because pages need it; "we should have a carousel" is not an inventory entry [studio opinion].
2. `DESIGN.md` links, it does not repeat. Every value lives in one spec, and `DESIGN.md` points at it; a value restated here is a value that will drift [studio rule].
3. Every component carries its rules: when to use it, when not, its states, and at least one do and one do-not. A component without a "do not" is a component nobody has thought about hard [studio opinion].
4. Changes are governed: logged in the change log, reflected in every artifact that holds the value (tokens, Figma, code), and verified. An unlogged change is a regression with good intentions.

## Responsibility

Owns the design system as one coherent thing: the foundations summary, the component and pattern inventory driven by the wireframes, usage rules and do and do-not guidance, governance and the change process, and the master `DESIGN.md` with its change log.

Not this skill: the values in any spec (typography-mastery, colour-theory, graphic-design, photography-and-imagery, motion-design each own theirs); token format and naming (design-tokens-and-theming); component APIs in code (component-architecture); the Figma file and its structure (figma-specialist); wireframes themselves (wireframing); the built site's QA (visual-qa).

Why systems hold together: `design-knowledge/01-design-principles.md`.

## When to use

- Phase 4's end and phase 6: once the specs and wireframes exist, assemble `DESIGN.md` and the inventory.
- A new page or feature adds components: the inventory is extended deliberately.
- Any proposed change to a shared value or component: the change process runs here.
- The system has drifted (inconsistent buttons, two card styles) and needs consolidating.
- A gate asks "is this the system?": the answer is read from `DESIGN.md`.

## When not to use

- The specs themselves are being written or argued: their own skills own that; this one assembles.
- One component's code API or behaviour: component-architecture.
- A change only to token formatting: design-tokens-and-theming.
- Before wireframes exist: an inventory would be imagined, not driven.

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): the six specs (`typography.md`, `colour.md`, `graphic-language.md`, `imagery.md`, `motion.md`, `components.md`), `04-design-system/tokens.json`, and `05-wireframes/wireframes.md` with the sitemap. `06-design/figma.md` when a Figma file exists.

Produces:

- `04-design-system/DESIGN.md`: the master document: the system in one paragraph, the foundations summary with links, the component and pattern inventory with links and rules, the governance and the change log.
- The inventory, which is also the checklist design-tokens-and-theming, figma-specialist and the build consume.
- The ui-ux-designer writes it with the frontend-architect, and the Creative Director approves it before the build begins.

## Method

### 1. Summarise the system

One paragraph at the top of `DESIGN.md`: the brand's graphic idea, the type and colour stances, the motion stance, in plain words a new team member reads once and then holds. Under it, the foundations table: each spec, one line on what it settles, its file link. Nothing more; the paragraph is the system's identity, the table is its map.

### 2. Build the inventory from the wireframes

Walk every page in `wireframes.md` and list what appears: buttons, cards, forms, navigation, heroes, sections as patterns. Group into:

- **Components**: discrete, reusable, with variants and states (Button, Input, Card, Nav, Footer).
- **Patterns**: page-level compositions of components (hero section, feature grid, teaser list, form page).
- **Foundations**: the tokens and specs everything draws on.

Merge duplicates ruthlessly: two card variants that differ only in padding are one component with a variant; two that differ in content structure are two components, named for their content (Room card, Article card), not their looks. Full rules and the naming test in `references/inventory.md`. Done when every element in every wireframe maps to exactly one inventory entry, and every entry maps to at least one wireframe element [studio opinion]. An entry with no usage is deleted.

### 3. Write the usage rules

Per component: what it is for, when to use it, when not (with the pointer to the component that belongs instead), its variants and states (linking `components.md`), and at least one do and one do-not. Per pattern: the sections it composes, where it is allowed, and its spacing rules from the tokens. The form for these entries, with filled examples, is in `references/usage-rules.md`.

### 4. Cover the states

Check every interactive component's states against the wireframes' state coverage: hover, focus visible, active, disabled, loading, error, empty where the component holds content. A state missing from `components.md` is requested from component-architecture; a state missing from the wireframes is requested from wireframing; the inventory records the gap and its owner until it closes [studio rule].

### 5. Wire the links

Every entry in `DESIGN.md` links to its truth: the component to `components.md` and its Figma node (from `06-design/figma.md`), the values to their specs, the tokens to `tokens.json`. The link test: a reader reaches the authoritative value from `DESIGN.md` in one click, and the value they reach is the only copy in the project [studio opinion].

### 6. Write the governance

The change process in `references/governance.md`, summarised in `DESIGN.md`: who proposes (anyone), who decides (the spec's owner; the Creative Director for cross-spec changes), what a change must carry (the reason, the before and after, the affected artifacts: tokens, Figma, code, docs), and how it is verified (the spec's own verification, then a build check). The change log: one line per accepted change, dated, with its artifacts updated in the same commit [studio rule, aligned with the evidence rule].

### 7. Assemble and approve

Write `DESIGN.md` end to end: summary, foundations table, the inventory with rules and links, governance, change log. The Creative Director reads it against the wireframes before the build: every page buildable from the inventory, no gaps, no orphans. Approval is recorded in `PROJECT.md`.

### 8. Keep it alive

Every later change runs through step 6's process and lands in the change log. `DESIGN.md` is re-read at the phase gates: before the build, before content entry, before QA. A `DESIGN.md` whose change log stops before the last commit to `site/` is out of date, and its reader says so rather than trusting it [studio opinion].

## Worked examples

### Saltmarsh House (fictional)

Inventory: 11 components (Button, Text link, Input, Textarea, Select, Nav, Footer, Room card, Journal teaser, Quote, Rule) and 5 patterns (hero, room grid, feature spread, form page, index list). Usage rules: Button's do-not is "never two primary buttons in one viewport"; Quote's is "never decorative quotes beside real guest quotes". `DESIGN.md` links each to its spec and Figma node; governance logged one change (caption size from 14 to 15 px), with tokens, Figma and code updated in the same commit and the re-check quoted.

### Tallyboard (fictional)

Inventory: 19 components across Form, Navigation, Data, Feedback groups, plus 7 patterns including a table page and an empty-state pattern (with the illustration rules from graphic-design). The coverage check found the wireframes using a "pill filter" that mapped to no entry; it was added deliberately or the wireframe simplified (the choice is recorded in `figma.md`). Governance: a change to the table's density token affects 6 components; the change log entry lists all six, and visual-qa re-checked them after.

## Quality criteria

- Every wireframe element maps to exactly one inventory entry; every entry is used.
- Every component entry carries use, do-not, variants, states and links.
- Every value in `DESIGN.md` is a link, not a restatement; the link test passes.
- The governance section names who proposes, who decides, what a change carries.
- The change log is current to the last change in `site/`.
- The Creative Director's approval of the inventory is recorded before the build.

## Common failure modes

| Failure | Correction |
| :- | :- |
| An inventory of components nobody uses | Driven from the wireframes; unused entries deleted |
| Values restated in `DESIGN.md` | Link, never repeat; the link test at review |
| Two components differing only in padding | Merge into a variant; the naming test in the inventory reference |
| A component with no do-not | Write one; if none exists, the component is not understood yet |
| Changes made in code and never logged | The change process is a gate; the log catches up or the change reverts |
| A spec changed, the inventory not | Same-commit rule for all affected artifacts |

## Final verification checklist

- [ ] Summary paragraph and foundations table at the top.
- [ ] Inventory complete both ways against every wireframe page.
- [ ] Usage rules with do and do-not per component; states coverage checked.
- [ ] All links resolve to the single authoritative copy.
- [ ] Governance written; change log current.
- [ ] Creative Director approval recorded; gaps have owners.
- [ ] `DESIGN.md` committed and linked from the project root documents.

## Reference files

- `references/inventory.md`: read when building or merging the inventory. The walkthrough method, grouping, the naming test, coverage both ways, filled examples.
- `references/usage-rules.md`: read when writing component and pattern rules. The entry form, do and do-not examples, state coverage checks.
- `references/governance.md`: read when a change is proposed or the governance section is written. The change process, what a change carries, the change log format, same-commit rule, verification.
