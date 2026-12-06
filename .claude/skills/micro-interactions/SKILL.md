---
name: micro-interactions
description: Designs small-scale feedback: the trigger, rules, feedback, loops and modes of hover, focus, press and disabled states, form feedback, loading and skeletons, toggles, toasts and copy moments, with a state matrix per component. Use when specifying a component's states, fixing a moment that feels wrong, or adding feedback to an interface.
---

# Micro-interactions

Designs the small moments: what happens between a person's action and the interface's answer. Hover, focus, press, disabled; a field's validation as it happens; a save that is working, then done; a toggle that means it. Written as the state matrices in `components.md` and the code in `site/`. These moments are where a build stops feeling like a template and starts feeling like a made thing, and they are equally where over-animation quietly ruins one.

Four rules matter most:

1. Every state change a person causes gets feedback they can perceive, and nothing else moves [studio opinion, the feedback principle].
2. A moment is specified before it is animated: trigger, rule, feedback, duration and easing from the motion tokens, and what it must not disturb. Improvised motion is how inconsistency starts [studio rule].
3. Feedback serves the action, never decorates it: the answer to "did that work?" is information, not a show [studio opinion].
4. Reduced-motion is designed, not appended: motion-design owns the system's reduced-motion stance, and every moment here either has a still equivalent or falls back to one [studio rule].

## Responsibility

Owns small-scale feedback: the trigger, rules, feedback, loops and modes of component states; hover, focus, press and disabled; form feedback; loading and skeletons; toggles, toasts, copy-to-clipboard and similar moments; the state matrix per component.

Not this skill: the motion system, its duration and easing tokens, page and route transitions, scroll-driven motion and reduced-motion design (motion-design; this skill consumes its tokens and stance); component APIs and their accessibility contracts (component-architecture; this skill's matrices feed them); page narrative and scroll pacing (visual-storytelling); the WCAG audit of the built result (accessibility-audit).

Why feedback works as it does: `design-knowledge/12-animation-principles.md`.

## When to use

- Phase 4 and the build: write the state matrices as `components.md` is written.
- A component gains an interactive state, or a build's states were improvised.
- A moment feels wrong: dead, laggy, sticky, or shouting.
- A new feedback moment enters the design (a save indicator, a copy button, a toast).

## When not to use

- The motion belongs to the system, not a component (durations, easing, the motion token file): motion-design.
- The component's API, focus order or naming contract: component-architecture.
- Scroll-linked storytelling or page transitions: motion-design.
- The moment exists purely to decorate: remove-animations where installed, or just remove it; the purpose test fails [studio opinion].

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): `04-design-system/motion.md` (the duration and easing tokens, the reduced-motion stance), `components.md` (the components and their states), `colour.md` (the state colours) and `tokens.json` (the values the states consume).

Produces:

- The state matrices in `components.md`: per component, the full table of trigger, rule, feedback and timing (the frontend-architect owns the file; this skill's matrices are its state sections).
- The interaction code in `site/`, built by the frontend-developer from the matrices.
- Requests in `PROJECT.md` when a matrix reveals a missing state, token or contract.

## Method

### 1. Inventory the component's states

From `components.md` and the design system's inventory: every state each interactive component can be in (default, hover, focus visible, active, disabled, loading, error, checked, expanded, empty). The matrix is complete when every state a person can cause or observe has a row; a state with no row is where code improvises [studio rule].

### 2. Write the matrix per component

The form and rules in `references/state-matrices.md`, one matrix per interactive component:

| Column | Holds |
| :- | :- |
| Trigger | What causes it (pointer hover, focus, press, a value change, a promise) |
| Rule | The condition and its edge (hover only under `hover: hover`; press until release) |
| Feedback | What changes, in tokens (colour pair, motion token, size, opacity) |
| Duration and easing | From `motion.md`'s tokens, never per-use numbers |
| Must not disturb | What stays still (neighbours, layout, the scroll position) |

Two rules that carry most of the quality: the moment is interruptible (a hover-out or a second press is answered immediately, from the current state, never queued) [studio opinion, aligned with the animation skills' philosophy]; and feedback that changes layout (a growing panel, a sliding toast) reserves its space or animates only composite properties, so the page never jumps (animation-performance's ground rules apply to every row).

### 3. Specify the control moments

Hover, focus, press, disabled, toggles, copy-to-clipboard: the per-moment rules in `references/control-moments.md`. The short version: hover is a hint, never new information; focus visible is a designed ring on its token, present in every state; press answers the finger with a same-frame response (scale or tone, 1 to 2 frames); disabled looks disabled and explains why nearby; a toggle's state is readable without colour alone.

### 4. Specify the feedback moments

Form validation as it happens, loading and skeletons, toasts and announcements: in `references/feedback-and-loading.md`. The short version: validation follows conversion-rate-design's timing rules (never while typing the first time, instant once an error shows), loading has a skeleton that holds the layout exactly, and every asynchronous answer is announced to assistive technology as well as drawn.

### 5. Pull every value from a token

Each matrix row's feedback cites its tokens: colour pairs from `colour.md`, durations and easings from `motion.md`, sizes and radii from the token file. A matrix row with a raw number is a defect the build will copy [studio rule]. Where a needed token does not exist (a toast's shadow, a skeleton's shimmer), the missing token is requested through design-system-builder's change process, not invented per component.

### 6. Hand to the build and check

The matrices are the build's contract. The checks after implementation: every state reachable in the Storybook stories (component-architecture's story-per-state rule); the keyboard path produces the same feedback as the pointer path (hover's hint is optional on keyboard, focus's ring is not); the reduced-motion stance holds (motion-design's rule applied per row: what each moment becomes when motion is off, usually the end state applied instantly); and the moments stay inside their budgets (animation-performance's compositing ground rules, spot-checked in the browser's profiler for the heaviest, the skeleton and the toast).

### 7. Keep the matrices alive

A new state discovered in the build goes into the matrix first, then the code, in the same commit (design-system-builder's governance). The matrices are re-read at the critique and QA gates: a critic judging "feels dead" or "too busy" reads the matrices to see whether the build followed a spec or the spec was never written [studio opinion].

## Worked examples

### Saltmarsh House enquiry form (fictional)

Matrix rows worth quoting: Submit button (trigger: press; feedback: label swaps to "Sending" with the spinner state, 150 ms fade; must not disturb: the form's values and the page's scroll). Date fields (trigger: an invalid date is left; feedback: the error pair and the message from the conversion plan, focus moves to the first error on submit; must not disturb: the other fields' values). Copy-availability row (trigger: the enquiry is accepted; feedback: an inline confirmation line, polite announcement; no toast, the page is quiet and the moment is local [studio opinion]).

### Tallyboard table save (fictional)

Row edit (trigger: a value change; feedback: the cell's value fades to the saving tone, no spinner per cell; rule: under 400 ms, only the tone; over 400 ms, the skeleton line). Save result (trigger: the promise resolves; feedback: the tone resolves to normal, the row's saved timestamp updates, announced politely; error: the row's error pair plus a retry control, no toast piling). Reduced motion: tones and timestamps still change; no fades. Every row cites motion.md's 150 and 200 ms tokens and the colour pairs by name.

## Quality criteria

- Every state of every interactive component has a matrix row; none improvised in code.
- Every row's values are tokens; durations and easings from the motion tokens only.
- Hover guarded, focus always visible, press same-frame, disabled explained.
- Validation timing matches the conversion rules; loading holds layout exactly.
- Every asynchronous answer is announced as well as drawn.
- Reduced motion has a designed fallback per row.
- The build's moments stayed interruptible and inside the compositing budgets.

## Common failure modes

| Failure | Correction |
| :- | :- |
| A state with no row, animated ad hoc | The matrix first; improvisation is the symptom |
| Per-component durations ("this one feels like 400") | Motion tokens only; a new duration is a token change |
| Hover carrying real information | Hover is a hint; the information moves to the content |
| A toast for a local moment | Local answers stay inline; toasts are for site-level news |
| Skeletons that shift layout | Hold the exact box; measure, do not guess |
| Validation firing on first keystroke | The conversion rules own the timing |
| Fades with no reduced-motion fallback | Design the fallback per row |

## Final verification checklist

- [ ] Matrices complete for every interactive component in the inventory.
- [ ] Every row cites tokens; no raw durations, easings or colours.
- [ ] Focus states present in every state; hover guarded; press same-frame.
- [ ] Feedback moments announced to assistive technology; timing rules honoured.
- [ ] Reduced-motion fallback designed per row, not appended.
- [ ] Stories cover the states; the keyboard path matches the pointer path.
- [ ] New states from the build added to the matrices in the same commit.

## Reference files

- `references/state-matrices.md`: read when writing or reviewing a component's matrix. The matrix form, edge rules, interruptibility, worked matrices.
- `references/control-moments.md`: read when specifying hover, focus, press, disabled, toggles or copy moments. The per-moment rules and their traps.
- `references/feedback-and-loading.md`: read when specifying validation feedback, loading, skeletons, toasts and announcements. Timing, layout holding, live-region pairing, toast discipline.
