# Wireframe notation

Read this before writing or reading `projects/<slug>/05-wireframes/wireframes.md`. It is the complete grammar of the studio's text wireframes. Anything not defined here, or declared under "Local tokens" at the top of the project file, is not valid notation.

Text, not drawn boxes [studio opinion]: it diffs, every line forces a content decision, and it cannot fake proportions nobody has decided.

## 1. File skeleton

```
# Wireframes: <project name>
Notation: .claude/skills/wireframing/references/notation.md
Local tokens: none

## Page index
| ID | Page | URL | Page type | Status | Greybox |

## Shared regions
(header, footer and any block used on two or more pages, written once, with IDs such as SH-header)

## <page-id>: <page name>
### Priority guide
| Rank | Block | Visitor question | Copy | Verdict |
### Wireframe
(one wire block: page header, sections in source order, PAGE STATES)
### Open questions
```

Status is draft, reviewed or approved. Verdict is keep, merge, move or cut.

## 2. Page header

Upper-case keys, in this order, at the top of the page's `wire` block. `SECONDARY` is optional and follows `PRIMARY`.

```wire
PAGE     pricing
URL      /pricing
JOB      Work out which plan fits and what it costs per year, then start a trial.
PRIMARY  Start free trial -> /signup?plan={plan}
ENTRY    Header link from any page (knows the product). Brand search (comparing).
SOURCES  content-model.md "Pricing"; conversion-plan.md sections 3 and 7
```

`JOB` has the visitor as its subject and contains a verb. `PRIMARY` is the page's single primary action.

## 3. Section block

```wire
S2 plans
  why: <the visitor question answered, and why this structure fits the content>
  a H2 "Choose by number of clients"
  b TOGGLE "Billing" [Monthly* / Annual] ^N1
  @375  stack: a b
  @768  cols 5 3: [a] / [b]
        > b moves beside a
  STATE error: <what the visitor sees> => <what they can do>
  N1 [behaviour] <trigger, then result>
```

- `S<n>` is the section's position in source order; the slug names it. Refer to an element from elsewhere as `pricing S2.b`.
- Elements are lettered in source order, which is the order at 375 and the order in the DOM. A larger width may place elements side by side, but may not put interactive elements in a visual order that contradicts source order without an `[a11y]` note (WCAG 2.4.3 Focus Order, 1.3.2 Meaningful Sequence) [established].
- An element that exists only at some widths carries `(from 1024)` or `(until 1024)`. `until 1024` means present below 1024 and absent from 1024 up.
- A long element may continue on indented lines beneath it. Several notes may attach to one line: `^N2 ^N3`.

## 4. Element tokens (closed list)

| Token | Written as | Meaning |
| :- | :- | :- |
| `H1` `H2` `H3` | `H2 "copy"` | Heading at that outline level. One `H1` per page; levels never skip |
| `EYEBROW` `META` `BADGE` | `META "copy"` | Label above a heading; small supporting text (caption, date, status, legal); status label on an element |
| `P` | `P "copy"` or `P ~40w: what it says` | Running text |
| `LIST` | `LIST x5: item pattern` | List; add `ordered` when sequence matters |
| `DL` | `DL x7: term / value` | Label and value pairs: hours, specifications, terms |
| `TABLE` | `TABLE 4x12: column names` | Tabular data; name the header row and header column |
| `QUOTE` | `QUOTE "copy" by: name, role` | Quotation with attribution |
| `IMG` | `IMG 4:5 "what it must show" focal:centre` | Ratio is width to height. Describe the subject, never the style |
| `VIDEO` | `VIDEO 16:9 "what it shows" (40 s; click to play)` | Length, and click to play or muted loop |
| `MAP` `DIAGRAM` `LOGOS` | `MAP "what is marked" -> target`, `DIAGRAM "what it explains"`, `LOGOS x6: whose` | Other media. A map is static unless a note says otherwise |
| `ICON` | `ICON "meaning"` | Only where it carries meaning |
| `BTN` | `BTN primary "Label" -> target` | `primary`, `secondary` or `tertiary`; `primary` only for the page's `PRIMARY` action |
| `LINK` | `LINK "Label" -> target` | Text link |
| `FIELD` | `FIELD email "Work email" (required; autocomplete=email)` | One input. Types: text, email, tel, number, date, time, password, search, textarea, select[n], radio[n], checkbox, file, otp. Rules in brackets: required or optional, default, limits, autocomplete, `help:`, `error:` |
| `FORM` | `FORM enquiry: a b c -> submit` | Fields submitted together |
| `TOGGLE` `TABS` | `TOGGLE "Label" [A* / B]`, `TABS [A* / B / C]` | Two-state switch; one panel visible at a time. `*` marks the default |
| `ACCORDION` | `ACCORDION x9: question pattern (first open)` | Collapsible rows; state how many start open |
| `STEPPER` | `STEPPER x3: step names` | Progress through a multi-step flow |
| `NAV` `MENU` | `NAV [Menu / Find us / Vouchers]` | Navigation list. `MENU` is the same list collapsed behind a button |
| `GROUP` | `g GROUP(b c d)` | Names elements that move together |
| `REPEAT` | `REPEAT plan x3 (Solo, Studio, Agency): name / price / BTN` | Repeating item and its parts; `x3` fixed, `x4..12` a range; name known instances |
| `USE` | `USE SH-header` | Inserts a shared region |

## 5. Copy and targets

- `"..."` is literal copy. `{name}` is a variable filled from data. `~40w` is a word budget. `(max 60ch)` is a character limit.
- Copy status at the end of a line: `[real]` supplied or approved by the client, `[draft]` written by the studio and awaiting approval, `[gap]` missing, with an owner. No tag means `[draft]`.
- Headings, buttons, links, labels, error and empty messages are always literal copy. Lorem ipsum and "Headline here" are invalid.
- Targets after `->`: `/path`, `#S4` (in-page), `sheet:<name>`, `modal:<name>`, `submit`, `tel:`, `mailto:`, `download:<file>`, `ext:<what>` (leaves the site).
- Parallel parts are separated by a spaced slash: `[A* / B]`, `[a b] / [c]`. The pipe character is never used, so notation survives inside Markdown tables.

## 6. Composition lines

`@<width> <container>: <children>`. One per written width.

| Container | Example | Meaning |
| :- | :- | :- |
| `stack` | `stack: a b c` | Top to bottom in the order given |
| `cols` | `cols 5 . 6: [a b] / [c]` | Numbers are column spans and each `.` is one empty column; together they sum to the grid base. Bracket groups fill the columns left to right; a bracket is a stack unless it names a container |
| `grid` | `grid 3x: r` | A `REPEAT` laid out three across, rows as needed |
| `scroll-x` | `scroll-x 1.2: r` | Horizontal scroller showing 1.2 items; the fraction is the cue that more follows |
| `over` | `over e bottom-left: [a b]` | Elements laid over media `e` |
| `then` | `cols 4 4: [a] / [b] then stack: c` | Joins containers that follow each other down the page |

Grid base: 4 columns at 375 and 390, 8 at 768, 12 at 1024, 1440 and 1920. Spans state proportion for the wireframe only; the real grid is defined in `04-design-system/graphic-language.md`.

Modifiers follow an element ID in brackets, separated by commas: `(bleed)` runs to the viewport edge; `(full)` a control as wide as the content; `(16:9)` a media ratio for this width; `(2 col)`, `(3 col)` a list, text or form flowing in that many columns; `(row)` or `(stack)` the inner arrangement of a `FORM`, `GROUP` or `REPEAT`; `(as TABS)`, `(as MENU)`, `(as DL)` the element presented as another token at this width; `(sticky top)` or `(sticky bottom)`; `(sr-only)` in the DOM but not shown; `(open)` or `(closed)` for disclosures.

`FOLD` inside a child list marks the end of the first screen at the studio reference height for that width: 667 at 375, 844 at 390, 1024 at 768, 768 at 1024, 900 at 1440, 1080 at 1920 [studio opinion]. Browser chrome reduces these on real devices, so treat the fold as a zone. Write `FOLD` in the first section of every page at 375 and 1440 at least. When the fold cuts through an element, write `FOLD` after it and add a note saying which part must sit above it.

## 7. Widths and change lines

- 375 is written first and in full.
- 390 inherits 375. Write `@390` only when something differs.
- 768, 1024, 1440 and 1920 are always written, each followed by a change line starting with `>` that states what differs from the width below, using these verbs: `moves`, `stacks`, `unstacks`, `adds +x`, `drops -x`, `resizes`, `becomes` (a control changes type, for example tabs become table columns), `holds`.
- "Same but wider" is not a change line. If the composition holds, write `@1920 hold 1440` and say where the extra width goes and what is capped: `> content capped at 1440 and centred; extra width to margins; e stays bleed`.
- `drops` means not rendered at that width. Content or actions that visitors need may move or collapse; they are never dropped [studio opinion]. Dropping is for duplicates (a sticky copy of a button) and decoration.

## 8. States

`STATE <name>: <what the visitor sees> => <what they can do next>`

| Name | Covers |
| :- | :- |
| `empty` | No data yet, no results, nothing published, zero items |
| `loading` | Waiting on data or a submission: what holds the space, and what happens after a long wait |
| `error` | Failure. Qualify the cause: `error(validation)`, `error(network)`, `error(not found)` |
| `success` | Result of a completed action: message, where focus goes, what comes next |
| `long` | Longest plausible content: name the variable, the limit and the overflow rule (wrap, truncate with full text reachable, paginate, show more) |
| `short` | Shortest plausible content, including a single item where several are expected |
| `auth` | What differs for a signed-in visitor. Qualify the role: `auth(trial)`, `auth(admin)` |

A state that cannot occur is written `STATE loading: n/a (rendered on the server from the CMS)`. The reason is required. States that share a reason may share a line: `STATE loading, error, success: n/a (static content)`. Other state names must be declared under "Local tokens".

Conditions that affect the whole page go in a `PAGE STATES` block after the last section: site notice, no JavaScript, signed-in chrome, consent banner.

## 9. Annotations

`N<k> [type] text`. Numbering restarts on each page. Mark the element or line it belongs to with `^N<k>`.

| Type | Says | Form |
| :- | :- | :- |
| `behaviour` | What happens on tap, input, scroll or time | Trigger, result, where focus goes |
| `content` | Limits, ordering, fallback, who maintains it | The limit and what happens beyond it |
| `logic` | Data source, condition, personalisation | The source and the rule |
| `a11y` | Outline level, focus order, control name, media alternative | The requirement, with its success criterion |
| `rationale` | Why this order or structure beat the obvious alternative | The evidence or the visitor question |
| `question` | Something unresolved | Owner and date needed; once answered it changes type or goes |

The deletion test: remove the annotation. If a reader of the composition lines loses nothing, it was a caption and stays deleted.

| Caption (delete) | Annotation (keep) |
| :- | :- |
| "Image on the left, text on the right" | `[content]` "If no image is set, the text block spans 8 columns centred; never a placeholder image" |

## 10. Validity rules

Well formed means all of these hold.

1. Every element ID used in a composition line is defined, and every defined element appears at 375 or carries `(from <width>)`.
2. Every section has `@375`, `@768`, `@1024`, `@1440` and `@1920`, and each line above 375 has a change line.
3. Spans and dots in every `cols` line sum to the grid base for that width.
4. The page has one `H1`, and heading levels do not skip.
5. `BTN primary` is used only for the action named in `PRIMARY`.
6. Every `^N` has a note and every note is referenced.
7. Every `[gap]` and every `[question]` names an owner.
8. Every section whose content comes from data or input has all seven states, each described or marked `n/a` with a reason.
