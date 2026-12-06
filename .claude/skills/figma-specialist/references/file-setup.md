# File setup

Read when creating or restructuring the Figma file (Method steps 1 to 3).

## Pages

| Page | Holds | Rules |
| :- | :- | :- |
| Cover | Name, client, version, date, file key | Updated per milestone, not per session |
| Foundations | Variable collections, text and effect styles, specimen frames | One specimen frame per style; nothing else on the page |
| Components | Component sets, grouped as code groups them | No one-off art on this page |
| Pages (or Wireframes) | One frame per page at 1440 and 375, the six-width set for contested pages | Frames named from the sitemap |
| Exports | The frames that ship, current versions only | Old exports are deleted, not archived |

Pages hold one kind of thing each. A page holding both components and page art makes the component set's usage impossible to audit [studio opinion].

## Naming

- Frames: `<Page name> / <width>` from the sitemap's labels: `Room detail / 1440`, `Room detail / 375`.
- Component sets: the code name, singular, no versions in the name: `Button`, `Room card`. Versions live in the log, not the name.
- Layers inside components: semantic names (`label`, `icon`, `border`); a component whose layers are `Frame 12`, `Frame 12 copy` cannot be debugged by anyone else [convention].
- Variables: the token path, `/` for `.`: `color/surface/default` in the `Semantic` collection (design-tokens-and-theming's mapping rule).

## Auto layout discipline

- Every reusable container is auto layout; a fixed-size frame is allowed only for a genuinely fixed element (a logo lockup, a plate).
- Padding and gap from spacing tokens; the gap is a variable where the tokens define one.
- Minimum and maximum widths on the container where the spec names them, so a component stretched beyond its intent is visibly wrong in the file too.
- Nested auto layout over absolute positioning; absolute is for overlays and decorations only, named as such.
- Constraints inside page frames: horizontal fills and centred frames per the grid; a frame that breaks at stretch is a constraints bug, not a Figma quirk [studio opinion].

## The log format

`06-design/figma.md`, appended every session, newest last (a reading order, not a feed):

```markdown
## 2026-12-06, <who>
File: <file key>, version <n>
Done: built the Button set (9 variants) and Room card; node links below.
- Button: <node link>
- Room card: <node link>
Sync: variables vs tokens.json checked; 34 of 34 match; 0 corrections.
Divergences: none.
Next: the enquiry form component.
```

Rules: node links are the full links (file key plus node id), copy-pasteable from Figma; the sync line is required whenever foundations were touched; "none" is a real entry where a section has nothing to report, so a missing section is noticed [studio opinion].

## Cover and versioning

The cover states the project, the client, the current version word (matching `DESIGN.md`'s change log where one exists) and the date of the last structural change. Figma's own version history is per-save noise; the cover's version is the studio's milestone line, and it moves only when foundations or the component inventory change [studio opinion].
