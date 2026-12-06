# Template for 04-design-system/motion.md

Read this when writing or revising a project's `motion.md`. Copy everything below the line, replace every placeholder in angle brackets, and delete nothing: a section that does not apply says "none" and why. The filled examples are in [worked-examples.md](worked-examples.md).

---

# Motion: <project name>

- Owner: motion-designer
- Status: draft | approved by <role> on <date>
- Derived from: `03-creative-direction/art-direction.md`, `brand-platform.md`, `narrative.md`, `05-wireframes/wireframes.md`

## 1. Character

<Three sentences: tempo, weight, distance. Each one traceable to a brand attribute. Someone reading only this section must be able to tell this project's motion from another's.>

| Dial | Value | Brand attribute it expresses |
| :- | :- | :- |
| Tempo multiplier | <0.8 to 1.6> | <attribute and its behavioural definition> |
| Overshoot (spring bounce) | <0 to 0.4> | <attribute> |
| Travel | <8 to 48>px | <attribute> |
| Lead property | <opacity, position or scale> | <attribute> |

## 2. Tokens

| Token | Value | Use |
| :- | :- | :- |
| `--dur-instant` | 80ms | Direct feedback. Not scaled by tempo |
| `--dur-fast` | <ms> | Hover, small changes, exits of small elements |
| `--dur-base` | <ms> | Component-sized moves |
| `--dur-slow` | <ms> | Large surfaces, section reveals |
| `--dur-slower` | <ms> | One signature moment per view |
| `--stagger` | <ms> | Delay between siblings |
| `--ease-out` | <cubic-bezier> | Entrances, responses to input |
| `--ease-in` | <cubic-bezier> | Exits that leave the screen |
| `--ease-in-out` | <cubic-bezier> | Moves between two on-screen positions |
| `--travel` | <px> | Reveal distance |
| Spring: <name> | <visualDuration, bounce> | <use, or "none: this brand has no overshoot"> |

- Token source: `04-design-system/tokens.json`, requested from the Frontend Architect on <date>.
- In code: `<path to the token CSS in site/>` and `<path to lib/motion.ts, if Motion for React is used>`.
- Rule: no duration or easing value appears outside those files.

## 3. Inventory

Every animation on the site. One job each: feedback, orientation, attention or continuity.

| ID | Where | Trigger | Job | What changes | Tokens | Reduced-motion version | Tech | Status |
| :- | :- | :- | :- | :- | :- | :- | :- | :- |
| M1 | <page, section, element> | <load, click, scroll into view, route change> | <one job> | <property: from to> | <tokens> | <designed alternative, never blank> | <CSS, Motion, GSAP> | <specified, built, measured> |

Considered and cut (the removal test):

| Candidate | Why it was cut |
| :- | :- |
| <animation> | <what job it failed to have, or what it cost> |

## 4. Choreography

One timeline per key sequence. The lead element is the one the eye should follow; everything else supports it or stays still.

### <Sequence name> (<inventory ids>)

| Order | Element | Property: from to | Delay | Duration | Easing |
| :- | :- | :- | :- | :- | :- |
| 1 | <element> | <opacity 0 to 1, y 16px to 0> | 0ms | `--dur-slow` | `--ease-out` |
| 2 | <element> | <...> | <stagger or offset> | <token> | <token> |

- Lead element: <which, and why it goes first>
- Total duration: <ms> (load sequences finish within 1 s)
- LCP element: <which element, and confirmation that it is visible from first paint>

## 5. Page and route transitions

- Decision: <none | crossfade | directional | shared element>, because <the orientation or continuity it gives>.
- Mechanism: <cross-document view transitions | document.startViewTransition | React ViewTransition | none>.
- Direction map: <forward moves which way, back moves which way, same-level change does what>.
- Shared elements: <list of `view-transition-name` values and the element pairs they join; each unique per page>.
- Budget: old view out in <ms>, new view in <ms>, total <ms>.
- Fallback where unsupported: <normal navigation>.
- Browser support checked on <date> against <source>: <result>.

## 6. Scroll-driven motion

| ID | Tier | Range or trigger | Static fallback | Behaviour at touch widths |
| :- | :- | :- | :- | :- |
| <id> | <reveal once, linked, scrubbed and pinned> | <when it starts and ends> | <what the page looks like without it> | <same, simplified, or unpinned> |

- Rule check: nothing changes scroll speed; no pinned scene runs longer than <n> viewport heights; reveals happen once.

## 7. Reduced motion

- Policy: <one line, for example "travel, scale and parallax are removed; fades and colour changes stay">.
- The reduced version of every animation is in the inventory. No cell is blank.
- Content that moves by itself for more than five seconds (WCAG 2.2 SC 2.2.2, Level A):

| Content | Control provided | Default state |
| :- | :- | :- |
| <carousel, video, marquee, looping animation, or "none"> | <pause, stop or hide control and where it sits> | <playing or paused> |

- Flashing (SC 2.3.1, Level A): <"nothing flashes" or the element and its rate, which must not exceed three per second>.
- Tested on <date>: <how the setting was emulated>, pages <list>. Result: <what was seen>.

## 8. Technology

| Layer | Used for | Recorded in `site/ARCHITECTURE.md` |
| :- | :- | :- |
| CSS | <which inventory ids> | not needed |
| Motion for React | <ids, and the reason CSS could not do them> | <yes, date> |
| GSAP with ScrollTrigger | <ids, and the reason> | <yes, date> |

## 9. Performance record

| Sequence | Conditions | Result | Evidence | Date |
| :- | :- | :- | :- | :- |
| <id> | <browser, CPU slowdown, viewport> | <frames held, long tasks, layout work per frame> | <trace path or "not measured: reason"> | <date> |

- Animated properties other than `transform` and `opacity`, each with its reason: <list or "none">.
- `will-change` usage: <where, and the measured problem it solves, or "none">.

## 10. Rules for everyone else

<Five to eight lines the developer and designers can follow without reading the rest. For example:>

- Use the duration and easing tokens. Never type a number.
- Entrances use `--ease-out`; exits use `--ease-in` at `--dur-fast`.
- Nothing loops. Nothing moves until the user or the data changes something.
- New animation? Add a row to the inventory with its job first.

## 11. Change log

| Date | Change | Reason | By |
| :- | :- | :- | :- |
| <date> | <what changed> | <why> | <role> |
