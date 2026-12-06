# Variables and components

Read when mirroring tokens into variables (Method step 2) or building component sets (step 4), and for the drift check (step 7).

## Collections and modes

- Two collections: `Primitive` and `Semantic`, exactly the two tiers of `tokens.json`. A third collection appears only when the tokens have a component tier (design-tokens-and-theming's rule for when that exists).
- One mode per theme: `light`, plus `dark` where the project has it. Mode names match the token file's mode names.
- Alias discipline: a semantic variable's value is a bound variable, never a raw value. If a semantic variable holds `#2B251F` instead of the primitive `color/graphite/900`, the mirror is broken and the drift check will catch it; fix it at the source [studio rule].
- Number variables hold the spacing and radius scales; text variables hold nothing by default (font styles carry type).
- What Figma variables cannot express stays in the specs: fluid clamp expressions (the two endpoints are bound, the expression lives in code), composite shadows, and anything with a unit Figma lacks. The gap is written in `figma.md` so nobody hunts for a binding that cannot exist.

## Component sets

- The set is named as code names the component; the axes are the variant axes code will switch on. Typical axes: `intent` (primary, secondary, ghost), `size` (sm, md, lg), `state` (default, hover, focus-visible, disabled, loading).
- Every state in `components.md` is drawn, including focus visible with its ring token. A missing drawn state means code invents one, and the mirror drifts before the first build [studio opinion].
- Component properties beyond variants (a boolean `hasIcon`, a text `label`, an instance swap `leading`) are named exactly as code's props; component-architecture owns the API, this file mirrors it.
- The set's internal layers are semantic and use variables exclusively: a component with a hardcoded hex inside is a defect, found by selecting the layer and reading its fill binding.
- Sets live on the Components page, grouped by code group (`Form`, `Navigation`, `Data`). Usage examples are drawn beside a set only when the spec needs a do-not (a wrong usage frame, labelled "Do not").

## The drift check (the Figma side)

Run with design-tokens-and-theming's step 9, on the foundations specimens:

1. `get_variable_defs` on the specimen frames (or the collection listing where the server exposes it).
2. Compare, name by name, against `tokens.json`: path, tier, mode values, alias targets.
3. Every difference resolves in favour of `tokens.json` unless an approved change request in `PROJECT.md` says otherwise [studio rule]. Correct the variable, not the token.
4. Append the sync entry: date, counts checked, corrections made, unresolved items with owners.

The check runs on the schedule the tokens skill sets (after any token change; before any gate that consumes the file). A clean check is logged with its counts; an unlogged check is treated as not run [studio opinion].

## Detached instances

A detached instance is a fork: it looks like the component but no longer tracks it. Found in page frames (audit: select the frame's instances, or search by component usage), each is either restored to the component (preferred) or promoted to a real component with its own set and node link. Silent forks are the single most common way a Figma file and a codebase stop describing the same product [studio opinion].
