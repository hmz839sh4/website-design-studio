# State matrices

Read when writing or reviewing a component's state matrix (Method steps 1 to 2).

## The matrix form

Per interactive component, one table in `components.md`:

```
Button
| State | Trigger | Rule | Feedback | Timing | Must not disturb |
| hover | pointer enters | only under (hover: hover); ignored on touch | background to the hover pair | 100 ms, ease-out token | the label's position; neighbours |
| press | pointer down | until release or leave; keyboard: Enter or Space held | scale to 0.98 on transform only | 0 ms in, 100 ms out | layout (transform only) |
| focus visible | keyboard focus | shown in every other state; ring token | ring colour pair, offset 2 px | none (a state, not a transition) | nothing: it is additive |
| disabled | the disabled attribute | never removes the name or the focus target from the tab order when the reason can be shown nearby | muted pair, no pointer feedback | none | hover and press rows (both suppressed) |
| loading | an async action started | the label swaps; width held by a min-width | spinner icon, label "Sending" | 150 ms fade | the button's width and position |
```

Rules:

1. **Trigger first.** A row without a precise trigger is a mood, not a state. "Pointer enters the element's box" is precise; "when the user is about to click" is a belief.
2. **Rule holds the edges.** Hover under the `hover: hover` guard; press until release; loading until the promise settles, with both settle branches drawn (success and error are two rows or one row with two feedbacks, stated).
3. **Feedback in tokens.** Every colour, ring, size and motion value names its token. A raw number in a matrix is a defect the build will faithfully copy [studio rule].
4. **"Must not disturb" is the most valuable column.** It is what stops a save spinner from reflowing a table and a hover from nudging a grid. Write it even when the answer is "nothing"; the thinking is the point [studio opinion].
5. **Focus visible is additive.** It composes with every other state: a hovered button that gains focus shows both. The matrix says so once per component rather than per row.

## Interruptibility

Every transition row answers: what happens if the trigger reverses mid-flight?

- The correct answer: the current state is the start, the reverse applies immediately, nothing queues. A hover-out during a hover-in fade shows the fade-out from wherever the fade-in reached [studio opinion, the animation skills' interruptibility principle].
- The implementation pattern (transitions between tokenised states, or a motion library's interruptible tweens) is the build's choice; the matrix states the requirement.
- A row that cannot be interrupted (a completion animation that must finish before the next action) says so and justifies itself; un-interruptible-by-accident is the defect [studio opinion].

## Loops and modes

Two row types the small components occasionally need:

- **Loops** (a spinner, a skeleton shimmer, a recording pulse): the row states the period from the motion tokens, the composite-only properties, and the stop condition. A loop with no stop condition is a battery drain and a distraction defect [studio opinion].
- **Modes** (a toggle's checked state, a panel's expanded state): persistent until a reverse trigger, with the transition between modes on its own row. A mode's state is readable without colour alone (the toggle's thumb position, the panel's presence) [established, WCAG state-change territory; the built result is audited].

## Matrix review

A matrix is reviewed by reading it against three questions:

1. Can every row be reached in the stories? (Unreachable rows are dead spec.)
2. Does the keyboard path produce each row that matters? (Hover is pointer-only; press has Enter and Space; every other row must be reachable by keyboard.)
3. What is each row's reduced-motion equivalent? (Written per row: usually the end state, instant.)

The review is recorded with the component's spec entry when it lands, and the matrices are the source the critique gate reads when "feels dead" or "too busy" is the complaint.
