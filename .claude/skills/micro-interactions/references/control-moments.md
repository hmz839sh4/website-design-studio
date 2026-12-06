# Control moments

Read when specifying hover, focus, press, disabled, toggles or copy moments (Method step 3).

## Hover

- A hint, never information: hover may preview, highlight or orient; anything a person must know exists without hover too [studio rule; the information survives on touch regardless].
- Guarded by `@media (hover: hover)`; the touch counterpart is the press state, designed rather than accidental.
- 100 to 150 ms in, 100 ms out, ease-out token; colour pairs and tone, occasionally a 1 to 2 px lift on transform only. Hover never changes layout, never moves neighbours, never reveals a control that is the only way to reach an action [studio opinion].
- Trap: hover that grows the element's box (a card lifting into its neighbour). Transform only.

## Focus visible

- A designed ring on its token (colour, offset, width from `colour.md`), present in every state, additive to everything else [established, WCAG 2.4.7; the studio rule goes further: designed, not default].
- Focus is not a transition: the ring appears with the state, no fade. A fading focus ring delays the answer to "where am I?" [studio opinion].
- Traps: the ring's pair checked on every background it can land on (colour-theory's pair list includes it); a focus style removed on `:focus-visible` mouse clicks is correct (the ring is for keyboard), removed everywhere is a defect.

## Press

- Same-frame answer: the response appears on the press itself, not on release. Scale 0.98 to 0.97 on transform, or a tone step; 0 ms in, 100 to 150 ms out [studio opinion, aligned with the press-feedback convention].
- Keyboard equivalence: Enter and Space held produce the same press state while held (where the stack supports it; the matrix says which).
- Traps: press that changes size or margin (layout moves under the finger); press feedback delayed to the release, where it feels dead.

## Disabled

- Looks disabled with the muted pair, explains why beside it, and does not participate in hover or press feedback [convention, plus the conversion skill's rule that the reason is shown].
- The accessibility nuance belongs to the component's contract (component-architecture): a disabled control in or out of the tab order is stated there; the matrix's duty is that the visual state never looks interactive.

## Toggles and switches

- The state is readable without colour: thumb position, check glyph, or both [established, state-not-colour].
- The transition between states: 150 to 200 ms on transform (the thumb slides) with the easing token; the label's state changes with the same timing or none.
- Announced as a switch or checkbox role by the contract; the matrix feeds the naming row (component-architecture's contract).
- Trap: a toggle that animates its track colour on a different duration than its thumb; one moment, one row, one timing.

## Copy-to-clipboard

- The feedback is textual and local: the label swaps to "Copied" for about 2 s, then returns; an icon-only button swaps its icon plus its accessible label for the same window [convention].
- Announced politely (a live region or the label swap itself, stated per contract); never a toast for a copy [studio opinion, local moment].
- Traps: the swap wider than the resting label (min-width holds the box); the "Copied" state stuck because the timer was cleared by the component unmounting.

## Selection and highlight

- Text selection colour from the accent wash pair; selected states (a chosen card, an active filter) use the accent wash plus a non-colour marker (a border, a check) [established, state-not-colour].
- A selected state persists (a mode, not a transition); the transition into it is one row on the matrix.

Every duration and easing named here is a motion token's default, quoted as the studio's starting values [studio opinion]; the token file is the authority, and a project's `motion.md` may tune them.
