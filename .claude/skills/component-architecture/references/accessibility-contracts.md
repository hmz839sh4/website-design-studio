# Accessibility contracts

Read when writing any interactive component's contract (Method step 5). The contract is written before the build and measured later by accessibility-audit; a contract that only exists in the built code is an archaeology project, not a spec [studio opinion].

## The native-first order

1. A native HTML element (`button`, `a`, `select`, `dialog`) with the behaviour for free.
2. A headless primitive (Radix or the adopted layer) where HTML has no element for the job (combobox, tooltip, popover), restyled entirely by tokens.
3. Hand-written ARIA only where neither exists, and tested by keyboard walk-through before it is trusted.

A role without its keyboard behaviour is worse than no role [established convention of the WAI-ARIA Authoring Practices]; the contract always pairs them.

## The contract form

Per interactive component in `components.md`:

```
Contract: Tabs
Role: tablist on the list, tab on each trigger, tabpanel on each content.
Keyboard: Tab enters the active tab; arrows move between tabs (right/down next,
left/up previous); Home and End jump to first and last; focus follows selection.
Focus: the active tab carries focus; roving tabindex on the triggers.
Name: each trigger named by its text content; the panel labelled by its trigger.
Live: selection changes are silent (the panel swap is visible); errors announced
politely where a panel loads data.
```

Every row is testable, and the stories exist so the tests can be run.

## Keyboard tables by component type

| Type | Keys and behaviour |
| :- | :- |
| Button, link | Enter and Space activate; focus visible on the ring token |
| Menu, listbox | Arrows move, typeahead jumps by letter, Enter selects, Escape closes and returns focus to the trigger |
| Tabs | Arrows move with focus (automatic activation) or on Enter (manual, chosen and stated); Home and End |
| Dialog, sheet | Focus moves in on open, is trapped inside, Escape closes, focus returns to the trigger [established, the dialog pattern] |
| Combobox, select | Opens on Enter or down arrow, filters when typing is accepted, Escape closes, the chosen value announced |
| Checkbox, radio, switch | Space toggles or selects; arrow keys move between radios in a group; the group carries a label |
| Tooltip, popover | Opens on focus and hover, dismissible with Escape, hoverable and persistent while the pointer stays [WCAG 1.4.13 territory] |
| Table with selection | Checkbox per row, Space toggles, arrows move between cells with a roving tabindex or read the table linearly |

Where the adopted primitive (Radix) implements a row, the contract states "as the primitive implements, verified by walk-through": the verification is still ours [studio rule].

## Focus rules worth their own lines

- Where focus enters on open, and where it returns on close. Both stated, both in a story.
- No positive `tabindex`, anywhere, ever [established, WCAG 2.4.3 guidance].
- Focus visible is a designed state with the ring token, not the browser's default outline removed and forgotten; the outline is never removed without its replacement [established, WCAG 2.4.7 and the studio's own rules].

## Naming and live regions

- The accessible name comes from content by default; icon-only controls take an explicit name (a label, an aria-label) and the spec says so per component.
- State changes the reader must hear (a search result count, a saved confirmation, a form error) are announced politely through a live region owned by the component; decorative changes are silent. The spec's "Live" row states which changes are which.

## What the contract is not

It is not the WCAG audit: accessibility-audit measures the built page against the criteria and will find what these contracts missed. It is the design-time promise that gives the audit something structured to measure, and the walk-through in the skill's step 9 is the contract's first check, not its last.
