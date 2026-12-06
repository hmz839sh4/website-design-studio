# API patterns

Read when designing a component's API (Method steps 2 to 4).

## Composition over configuration

The default shape. A component takes `children` and named slots; it does not grow a prop per piece of content.

| Smell | Correction |
| :- | :- |
| `hasIcon`, `iconPosition`, `iconSize` | An `icon` slot or child; the component styles where it sits |
| `title`, `subtitle`, `bodyText`, `footerText` | Slots: `<Card.Header>`, `<Card.Body>`, `<Card.Footer>` |
| `variant="horizontal-with-image-left"` | Two layout variants or a slot for the media side |

A props list past about ten entries means the API wants to be a composition [studio opinion]. The exception is a data-bound leaf (a table cell renderer) where a flat props list is honest; record the exception where it is made.

## Variant APIs

- Variants mirror the inventory's axes by name: `variant` or `intent` for style intent, `size` for scale. The vocabulary is `DESIGN.md`'s, so a page reads as the system reads.
- Types are closed unions (`'primary' | 'secondary' | 'ghost'`), never free strings; the closed union is what lets a rename fail at build time instead of silently at runtime [convention, typed component APIs].
- Each variant maps to token values in the spec entry (`primary -> semantic.color.accent.default`), and to nothing else: the mapping is the design system's authority flowing into code.
- A boolean prop is allowed only for genuinely binary behaviour (`disabled`, `loading`), never for styling. `isBig` is a size variant wearing a disguise [studio opinion].

## Slots and compound components

Compound: the parts are exported from one module and used together, sharing context invisibly:

```
<Tabs defaultValue="rooms">
  <Tabs.List><Tabs.Trigger value="rooms">Rooms</Tabs.Trigger>...</Tabs.List>
  <Tabs.Content value="rooms">...</Tabs.Content>
</Tabs>
```

Rules: parts share state through context, never through the page threading props between them; the compound's root owns the id wiring so the accessibility contract (aria-controls, aria-labelledby) is automatic; a part used outside its compound is a type error where the stack allows it, or a documented misuse. The naming follows the system's words (`Tabs.Trigger`, not `Tabs.ItemWidget`).

Slot: a single region taking arbitrary content, named for its place (`header`, `body`, `footer` on a card). A slot is the right shape when one region varies wildly and the rest is stable.

## Controlled and uncontrolled

- **Uncontrolled by default**: the component owns its state, exposes the current value, and accepts an optional `defaultValue`. Pages stay simple; forms stay simple.
- **The controlled escape hatch**: when the prop is passed, the component uses it and calls `onValueChange` on every change. Both modes in one component, selected by whether the prop is present (the standard `value` / `defaultValue` pair [convention, React's long-established pattern]).
- A component that is controlled-only forces boilerplate onto every simple page; one that is uncontrolled-only breaks the page that must drive it. The spec entry states which mode is default and why.
- Never split the pair: a controlled value without a change handler, or a handler without the value, is an API bug caught in review.

## Prop spread and native passthrough

The component spreads native props onto its root element (`...props`), so pages pass `className`, `id`, `data-*` and aria attributes without an API growing per attribute. The spec names the root element (it is also the accessibility contract's subject). One rule: the spread goes last, so the page can override only what the component genuinely allows, and the spec lists what it does not allow to be overridden (the role, the internal ids) [convention].

## API size discipline

Per spec entry, the props table stays honest: type, default, what it does, one line each. The day a table needs a second line per prop to explain interactions between props is the day the interactions become context in a compound shape instead [studio opinion].
