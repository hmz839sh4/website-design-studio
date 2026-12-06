---
name: motion-design
description: Designs the motion system, covering the purpose test, duration and easing tokens, choreography, page and route transitions, scroll-driven motion, reduced-motion design, performance, and choosing CSS, Motion for React or GSAP. Use when writing 04-design-system/motion.md, adding or reviewing animation, or building transitions and scroll effects.
---

# Motion design

Define and build a site's motion as a system: a handful of tokens, an inventory in which every animation has a job, and code that stays on the compositor with a designed reduced-motion version. Produces `04-design-system/motion.md` and the motion code in `site/`.

**Rules that hold whatever else is forgotten:**

- Every animation names one job: feedback, orientation, attention or continuity. No job, no animation.
- Durations and easings come from tokens, never raw values.
- Animate `transform` and `opacity`; anything else needs a measured reason.
- The reduced-motion version is designed and tested, never just "off".
- CSS first. Motion for React or GSAP only where CSS cannot do it, recorded in `site/ARCHITECTURE.md`.

## Responsibility

Owns: the motion inventory and purpose test, motion tokens, choreography, page and route transitions, scroll-driven motion, reduced-motion design, animation performance and the technology choice.

Not this skill:
- Hover, press, focus, form, loading and toast feedback on one component: `micro-interactions`.
- 3D, WebGL and shaders: `3d-and-immersive-web`. Whether a page is told through scroll at all: `visual-storytelling`.
- Token format and naming: `design-tokens-and-theming`. WCAG audit: `accessibility-audit`. Core Web Vitals diagnosis: `performance-audit`.
- Principles and evidence: `design-knowledge/12-animation-principles.md`.

## When to use

- Phase 4: writing `motion.md` from the approved art direction.
- Phase 8: building motion in a section the Frontend Developer has handed over.
- Adding a page transition, scroll sequence or entrance, or reviewing a build that feels busy or janky.

## When not to use

- One component's states: use `micro-interactions`.
- No approved `art-direction.md`: request it in `PROJECT.md`.
- The project decided against motion: write state-change tokens only, record the decision, stop.

## Inputs and outputs

Paths are relative to `projects/<slug>/`. Read first: `03-creative-direction/brand-platform.md`, `art-direction.md` and `narrative.md`; `05-wireframes/wireframes.md`; `04-design-system/DESIGN.md` and `tokens.json`; `site/ARCHITECTURE.md`.

Output: `04-design-system/motion.md`, in the structure of [references/motion-spec-template.md](references/motion-spec-template.md). Motion code goes into `site/` only in sections handed over, under a lock recorded in `PROJECT.md`. Token values reach `tokens.json`, and dependencies reach `ARCHITECTURE.md`, by request to the Frontend Architect.

## Method

1. **Set the character from the brand.** Turn the brand attributes into three dials, each with its attribute beside it: tempo multiplier (0.8 brisk to 1.6 slow), overshoot (spring bounce 0 to 0.4), travel (8 to 48px). Done when those lines alone tell this project's motion from the last one's [studio opinion].

2. **Inventory, then apply the purpose test.** List every candidate animation with where, trigger and one job: feedback (did my action register?), orientation (where did this come from, where am I?), attention (what matters now?) or continuity (is this the same thing?). Then the removal test: delete it in the browser. If nothing is lost, it stays deleted. "Brand feel" is not a job: character lives in how things move, not whether. Done when every row has one job and no view has two attention animations.

3. **Set the tokens.** Base values, multiplied by the tempo except `--dur-instant`:

   | Token | Base | Use | Why |
   | :- | :- | :- | :- |
   | `--dur-instant` | 80ms | Press, direct feedback | Under about 0.1 s feels instantaneous [established: Nielsen] |
   | `--dur-fast` | 150ms | Hover, small exits | Visible, yet tolerable on the fiftieth viewing |
   | `--dur-base` | 250ms | Menus, accordions, toasts | Default for travel under about 200px |
   | `--dur-slow` | 400ms | Drawers, modals, reveals | More distance needs more time |
   | `--dur-slower` | 650ms | One signature moment per view | Longer reads as waiting |
   | `--stagger` | 60ms | Between siblings | Shorter than the duration, so moves overlap |
   | `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Entrances, responses | Starts fast, so it feels immediate |
   | `--ease-in` | `cubic-bezier(0.64, 0, 0.78, 0)` | Exits off screen | Nobody watches it land |
   | `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Moves between two visible places | Both ends are seen |

   Scroll-linked progress and spinners are `linear`: the hand supplies the easing. Gestures and playful moves use a spring, which carries velocity; bounce 0 for calm brands. Exits take about two thirds of the entrance time, and duration grows with distance and shrinks with frequency of use [convention]. A transition that blocks input keeps the whole response under 1 s, the limit for an unbroken train of thought [established].

4. **Choreograph.** Write a timeline table (element, property from and to, delay, duration, easing) per key sequence:
   - One lead per view; everything else supports it or keeps still.
   - Order follows meaning: the thing acted on, its consequence, then the surroundings. On load: message, support, action.
   - Stagger per item: the smaller of `--stagger` and 400ms divided by the item count. Moves overlap; old content leaves at `--dur-fast` before new arrives at `--dur-base`.
   - Direction encodes structure: things enter from where they live and leave the way they came. Reveals travel 8 to 24px.
   - The LCP element is visible from first paint: move or scale it, never fade it in.

   Done when each load sequence finishes within 1 s.

5. **Decide page and route transitions.** The default is none: a crossfade on every link is delay without information [studio opinion]. Add one only for orientation or continuity, within 450ms.

   | Site | Mechanism | Check first |
   | :- | :- | :- |
   | Multi-page (Astro, static) | `@view-transition { navigation: auto; }` on both pages | Limited availability when written; degrades to a normal navigation |
   | Client-side DOM swap | `document.startViewTransition()` behind a feature check | Newly available; older browsers get the plain update |
   | Next.js App Router | React `ViewTransition` around content in `page.tsx`, not the layout | Recent: read the docs for the installed versions |

   `view-transition-name` must be unique among rendered elements or the transition is skipped [established: MDN].

6. **Design scroll-driven motion in the cheapest tier that works.**

   | Tier | For | Build with |
   | :- | :- | :- |
   | Reveal once | The few moments the narrative marks | IntersectionObserver adding a class, or Motion `whileInView` |
   | Linked to position | Progress bar, one parallax layer | CSS `animation-timeline: scroll()` or `view()`; Motion `useScroll` |
   | Scrubbed and pinned | A sequence the story depends on | GSAP ScrollTrigger inside `gsap.matchMedia()` |

   - CSS scroll-driven animations are recent in some engines: check support for the project's targets, keep the static end state as the default and animate inside `@supports`. Declare `animation-timeline` after the `animation` shorthand, which resets it [established: MDN].
   - Content is readable with JavaScript off. Reveal once, and never the same fade-up on every section: that is the "unnecessary animation" tell.
   - Never alter scroll speed. Pin for two viewport heights at most [studio opinion]; unpin at touch widths.

7. **Design the reduced-motion version.** WCAG 2.2 [established]:
   - SC 2.2.2 Pause, Stop, Hide (Level A): motion that starts by itself, lasts over five seconds and sits beside other content needs a pause, stop or hide control, for every visitor.
   - SC 2.3.1 Three Flashes or Below Threshold (Level A): nothing flashes more than three times in any second.
   - SC 2.3.3 Animation from Interactions (Level AAA): interaction-triggered motion can be disabled. Beyond AA, but honouring `prefers-reduced-motion` is studio policy and meets it.

   Remove travel, scale, rotation and parallax; keep the information.

   | Full motion | Reduced version |
   | :- | :- |
   | Slide, scale or morph (entrances, routes) | Fade in place at 150ms, or instant |
   | Parallax, scrubbed or pinned sequence | Static layout, every step visible in order |
   | Autoplay video, carousel, looping animation | Paused on a designed still, with a play control |
   | Colour and opacity changes, progress indicators | Kept: they carry state, not movement |

   Collapse the travel tokens under `prefers-reduced-motion: reduce` so the same code fades instead of moving. In Motion set `MotionConfig reducedMotion="user"` at the root: its default, `"never"`, ignores the setting. In GSAP branch inside `gsap.matchMedia()`. A blanket duration reset is a backstop, not a design. Done when both modes have been watched with the setting emulated.

8. **Choose the technology.**

   | Need | Use |
   | :- | :- |
   | State transitions, entrances, reveals, simple scroll-linked effects | CSS: transitions, keyframes, `@starting-style`, scroll-driven animations |
   | Exit of a React element that unmounts, shared layout (`layoutId`), reorder, drag, interruptible springs | Motion for React (`motion`, imported from `motion/react`) |
   | Multi-step timelines, scrubbed or pinned scroll, SVG morphing | GSAP with ScrollTrigger |

   No Motion where CSS does the job; no GSAP for a handful of reveals. Two libraries never animate one element.

9. **Build for the compositor, then measure.** `transform` and `opacity` animate at the compositing stage without layout or paint [established: web.dev]. Do not animate `width`, `height`, `top`, `left`, `margin` or `box-shadow`: use transforms, Motion's `layout` prop, or a pseudo-element whose opacity fades. `will-change` is a last resort for a measured problem [established: MDN]. Trace each key sequence with Chrome DevTools MCP at 4x CPU slowdown. Pass: no long task and no per-frame layout work. No trace: write "not measured".

10. **Write `motion.md` and hand off.** Fill the template, send token and dependency requests to the Frontend Architect, add a handoff note to `PROJECT.md`. Verified code: [references/code-patterns.md](references/code-patterns.md).

## Worked examples

Complete systems: [references/worked-examples.md](references/worked-examples.md).

### 1. Calm luxury: Casa Orvalho, an eleven-room hotel (static site, CSS only)

"The house keeps its own time. Things arrive; nothing performs." Tempo 1.5, no overshoot, travel 10px.

| ID | Animation | Job | Tokens | Reduced |
| :- | :- | :- | :- | :- |
| M1 | Hero photograph settles from scale 1.04 | Attention | `--dur-slower` 975ms | Static |
| M2 | Heading lines rise 10px | Attention, same group | `--dur-slow` 600ms, stagger 90ms | Fade in place |

Cut: parallax on the valley photograph, fade-up on every section.

```css
.hero-title .line { display: block; animation: arrive var(--dur-slow) var(--ease-out) both;
                    animation-delay: calc(200ms + var(--i) * var(--stagger)); }
@keyframes arrive { from { opacity: 0; transform: translateY(var(--travel)); } }
```

### 2. Energetic consumer product: Fizzwick sparkling drinks (Next.js, Motion for React)

"Quick to start, a little overshoot, then perfectly still." Tempo 0.85, bounce 0.35, travel 28px.

| ID | Animation | Job | Tokens | Reduced |
| :- | :- | :- | :- | :- |
| F1 | Selection pill slides to the chosen flavour | Continuity | Spring 0.3 s, bounce 0.15 | Jumps |
| F2 | Can swaps: old out fast, new in with a pop | Feedback | Out 128ms; in spring 0.35 s | Crossfade |

Cut: looping bubbles (no job; SC 2.2.2 would demand a pause control), confetti on add to basket.

```tsx
<AnimatePresence mode="wait" initial={false}>
  <motion.div key={active.id} initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
    animate={{ opacity: 1, scale: 1, rotate: 0, transition: spring.pop }}
    exit={{ opacity: 0, scale: 0.96, transition: { duration: dur.fast, ease: ease.in } }} />
</AnimatePresence>
```

## Quality criteria

- Every inventory row has one job and a designed reduced version; no view has two attention animations.
- No duration or easing value exists outside the token files (search the code for `ms`, `duration`, `cubic-bezier`).
- Only `transform` and `opacity` animate, or each exception is listed with a measurement.
- With JavaScript disabled, every piece of content is visible.

## Common failure modes

- **Everything fades up on scroll.** Keep only reveals tied to a narrative moment.
- **Reduced motion means everything off**, fades and progress included. Use the mapping table.
- **`MotionConfig` missing**, so Motion ignores the visitor's setting. Set `reducedMotion="user"`.
- **Content hidden until script runs** (Motion's `initial` state is in the server HTML): invisible if script fails, and a late LCP. Use CSS above the fold.
- **GSAP for three fade-ins**, or two libraries on one element.

## Final verification checklist

- [ ] `motion.md` follows the template; every section is filled or says "none" with a reason.
- [ ] Every animation in the build has an inventory row with one job; key sequences have timeline tables.
- [ ] Tokens are in `tokens.json` (by request) and in code; no raw values in components.
- [ ] Reduced-motion mode watched in a browser on every page with motion; date recorded.
- [ ] Anything moving unprompted for over five seconds has a pause control; nothing flashes.
- [ ] Browser support checked, with the date, for view transitions and scroll-driven CSS.
- [ ] Each key sequence traced, or marked "not measured" with the reason.
- [ ] Dependencies are in `ARCHITECTURE.md`; handoff note is in `PROJECT.md`.

## Reference files

- [references/motion-spec-template.md](references/motion-spec-template.md): the template for `motion.md`. Read when writing or revising the spec.
- [references/code-patterns.md](references/code-patterns.md): verified CSS, Motion for React and GSAP patterns. Read when implementing.
- [references/worked-examples.md](references/worked-examples.md): two complete motion systems with tokens and code. Read for a model of the deliverable.
