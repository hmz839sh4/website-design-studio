# Usage rules

Read when writing the per-component and per-pattern rules (Method step 3) or checking state coverage (step 4).

## The component entry form

Per component, in `DESIGN.md`'s inventory section:

```
### Button
Use: the page's asks, one primary per viewport.
Variants: primary, secondary, ghost; sizes sm, md; states default, hover,
focus-visible, disabled, loading.
Do: label states the outcome ("Book a viewing"); the primary appears once per viewport.
Do not: two primaries in one viewport; a ghost button for the page's main ask;
a disabled button where the reason for disabling cannot be shown beside it.
Truth: components.md#button, Figma node <link>.
```

Rules for the rules:

1. "Use" is one sentence naming the component's job, not its anatomy.
2. "Do" entries are the habits the team must keep; two or three at most.
3. "Do not" entries each name the correct alternative: "two primaries in one viewport" points to the conversion plan's CTA hierarchy. A do-not without an alternative is a complaint [studio opinion].
4. Variants and states link to `components.md`; the list here is the coverage record, not the API spec (component-architecture owns that).
5. Every claim about spacing, colour or type is a token or spec link, never a bare number.

## The pattern entry form

```
### Hero
Composes: statement (display step), one proof, one primary Button, optional
full-bleed Image from the crop table.
Where: the home page and one campaign landing; never mid-scroll.
Rules: the statement is the largest type on the page; the proof is singular;
the image obeys the overlay contrast pairs from colour.md.
```

Patterns hold composition rules: what composes them, where they are allowed, and the two or three numbers that keep them coherent (spacing tokens, the grid span). A pattern's do-not is usually "not here" (where it is banned), which is often more useful than its do [studio opinion].

## State coverage check

For each interactive component, the row of states that must exist before the build:

| State | Exists in components.md | Drawn in Figma | Wireframe shows it |
| :- | :- | :- | :- |

Any "no" is a gap with an owner and a date in the inventory row. The two most commonly missed states: focus visible (drawn with its ring token, not left to the browser default) and loading (what the component shows while working, per micro-interactions) [convention; both are where un-specified code improvises].

Empty and error coverage for content-holding components and patterns: the message is written (content, not lorem), the illustration follows graphic-design's rules, and the state is a listed variant, not a runtime surprise.

## Where the rules live

`DESIGN.md` carries the entries in summary form (the forms above); `components.md` carries the API and behaviour detail. The split is deliberate: `DESIGN.md` is read to decide "which component do I use?", `components.md` is read to build it. A usage rule that lives only in `components.md` is invisible at the moment of choice [studio opinion].
