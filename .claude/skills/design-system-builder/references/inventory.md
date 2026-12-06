# Inventory

Read when building, merging or checking the component and pattern inventory (Method step 2).

## The walkthrough

One wireframe page at a time, list every visible element and its role:

```
Home: logo, nav (4 items), hero statement, one primary button, room grid (3 cards),
journal teaser, footer (nav repeat, contact, legal).
```

Then tag each element: foundation (logo, from imagery or brand), component (button, card, teaser), pattern (hero, room grid, footer). The walkthrough produces the raw inventory; the grouping below turns it into the system.

## Grouping

| Group | Definition | Examples | Owned with |
| :- | :- | :- | :- |
| Foundations | Tokens and the specs' values | Type scale, colour roles, spacing, motion tokens | The six specs |
| Components | Discrete, reusable, variants and states | Button, Input, Card, Nav, Toast | component-architecture |
| Patterns | Page-level compositions | Hero, feature grid, form page, index list | This skill with wireframing |

A pattern that appears once is a page, not a pattern: it stays in the wireframes and out of the inventory until a second use exists [studio opinion].

## The naming test

For each candidate component, apply in order:

1. **Content naming.** Name by what it holds or does, not by how it looks: `Room card`, not `Rounded Image Card Top`. Two components with the same content shape and different looks are one component with a variant question to answer.
2. **The padding test.** If two candidates differ only in spacing, padding, or colour: one component, one variant. If they differ in content structure (different slots, different relationships): two components, each content-named.
3. **The slot test.** If a "component" is really a place where different things go (a page section), it is a pattern; if it has a stable shape with swappable content, it is a component.
4. **The usage test.** An entry used on one page only stays in the inventory only when that page is a template (a room detail repeats for 11 rooms). One-off art is not an inventory entry.

## Coverage, both ways

The inventory is done only when both checks pass:

- **Forward:** every element of every wireframe page maps to exactly one entry (or is one-off art, listed as such). Two mappings means a merge is missing.
- **Backward:** every entry maps to at least one wireframe element. Zero mappings means an imagined component: delete it, or log it as a deliberate near-future need with the Creative Director's approval [studio opinion].

The coverage table in `DESIGN.md`: rows are entries, columns are the wireframe pages, marks where each is used. The table is the proof of the inventory and the checklist the build consumes.

## State and pattern coverage extras

- Interactive components list their states in the inventory row (from `components.md`); a missing state gets an owner and a date, visible in the row until closed.
- Patterns list their sections in order (from the wireframes), so the build assembles them from named parts rather than re-deciding the order per page.
- The empty state is an inventory item whenever a component or pattern can hold no content (indexes, tables, saved lists): its message and illustration rules are entries, not afterthoughts [studio opinion].

## Worked inventory row

```markdown
| Component | Room card | Variants: image, gallery | States: default, hover | Used: Home, Stay index |
| Use: a room's promise and price, linking to the room detail.
| Do: one per grid cell, the image from the room's own master.
| Do not: two in one cell, or as a link to anything but the room.
| Truth: components.md#room-card, Figma node <link>, token refs: space.inset.md.
```
