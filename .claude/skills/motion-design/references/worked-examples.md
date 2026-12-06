# Worked examples: two motion systems

Read this when you need a model of a finished `motion.md` and its code. Both projects are fictional; their test dates and results illustrate the format only. Nothing in one could be swapped into the other, which is the test every project must pass.

## 1. Casa Orvalho: an eleven-room hotel in the Douro valley (calm luxury, static site, CSS only)

### Character

The house keeps its own time. Things arrive; nothing performs. Motion is slow, has no bounce and travels almost nowhere: opacity does the work.

| Dial | Value | Brand attribute it expresses |
| :- | :- | :- |
| Tempo multiplier | 1.5 | Unhurried: "we never rush a guest, on the page or at the door" |
| Overshoot | 0 | Exacting: "nothing wobbles, nothing is approximate" |
| Travel | 10px | Quiet |
| Lead property | opacity | Quiet |

### Tokens

| Token | Value | Token | Value |
| :- | :- | :- | :- |
| `--dur-instant` | 80ms | `--stagger` | 90ms |
| `--dur-fast` | 225ms | `--ease-out` | `cubic-bezier(0.33, 1, 0.68, 1)` |
| `--dur-base` | 375ms | `--ease-in-out` | `cubic-bezier(0.45, 0, 0.55, 1)` |
| `--dur-slow` | 600ms | `--travel` | 10px |
| `--dur-slower` | 975ms | Springs | none: this brand has no overshoot |

The ease-out is softer than the studio base curve: a hard deceleration reads as snap, and this brand never snaps.

### Inventory

| ID | Where | Trigger | Job | What changes | Tokens | Reduced-motion version | Tech |
| :- | :- | :- | :- | :- | :- | :- | :- |
| M1 | Home, hero photograph | Load | Attention | scale 1.04 to 1 | `--dur-slower`, `--ease-out` | Static photograph | CSS |
| M2 | Home, hero heading, three lines | Load, 200ms after M1 starts | Attention (same group) | opacity 0 to 1, y 10px to 0 | `--dur-slow`, `--stagger` | Fade in place, 150ms, no stagger | CSS |
| M3 | Menu overlay | Click on Menu | Orientation | overlay opacity 0 to 1 | in `--dur-base`, out `--dur-fast` | Same fade at 150ms | CSS |
| M4 | Every page change | Navigation | Continuity | whole view crossfades | `--dur-base`, `--ease-in-out` | Crossfade at 150ms | CSS view transitions |
| M5 | Room page gallery | Click on the arrows | Continuity | photographs crossfade, no slide | `--dur-slow` | Crossfade at 150ms | CSS |

Considered and cut:

| Candidate | Why it was cut |
| :- | :- |
| Parallax on the valley photograph | No job. Large moving areas are the commonest trigger for motion sickness |
| Fade-up on every section | No job after the first screen, and uniform reveals are the "unnecessary animation" tell |
| Autoplaying gallery | Would need a pause control under SC 2.2.2 and takes control from the guest. The arrows are enough |

### Choreography: arriving on the home page (M1, M2)

| Order | Element | Property: from to | Delay | Duration | Easing |
| :- | :- | :- | :- | :- | :- |
| 1 | Hero photograph | scale 1.04 to 1 | 0ms | 975ms | `--ease-out` |
| 2 | Heading line 1 | opacity 0 to 1, y 10px to 0 | 200ms | 600ms | `--ease-out` |
| 3 | Heading line 2 | as line 1 | 290ms | 600ms | `--ease-out` |
| 4 | Heading line 3 | as line 1 | 380ms | 600ms | `--ease-out` |

- Lead element: the heading. The photograph is present from the first frame and only settles, so the eye goes to the words.
- Total duration: 980ms.
- LCP element: the hero photograph. It scales but never fades, so it is painted at once.

### Reduced motion and performance

- Policy: travel and scale are removed, fades shorten to 150ms, and nothing plays by itself in either mode.
- Tested 2026-11-20 with reduced motion emulated in the browser on `/`, `/rooms` and `/rooms/quinta`: no element changed position or size; fades present.
- Flashing: nothing flashes.

| Sequence | Conditions | Result | Evidence |
| :- | :- | :- | :- |
| M1 and M2 | Chromium, 4x CPU slowdown, 390 wide | No long task during the sequence; only `transform` and `opacity` animate | Trace summary in this file's change log |
| M4 | Firefox, WebKit | not measured: both engines fell back to a normal navigation on the day of testing | none |

### Code

```css
:root {
  --tempo: 1.5;
  --dur-instant: 80ms;
  --dur-fast: calc(150ms * var(--tempo));      /* 225ms */
  --dur-base: calc(250ms * var(--tempo));      /* 375ms */
  --dur-slow: calc(400ms * var(--tempo));      /* 600ms */
  --dur-slower: calc(650ms * var(--tempo));    /* 975ms */
  --stagger: 90ms;
  --ease-out: cubic-bezier(0.33, 1, 0.68, 1);
  --ease-in-out: cubic-bezier(0.45, 0, 0.55, 1);
  --travel: 10px;
}
@media (prefers-reduced-motion: reduce) {
  :root { --travel: 0px; --dur-base: 150ms; --dur-slow: 150ms; --dur-slower: 150ms; --stagger: 0ms; }
}

/* M1: visible from first paint; it only settles. The frame clips the overscale. */
.hero { overflow: clip; }
.hero-photo { animation: settle var(--dur-slower) var(--ease-out) both; }
@keyframes settle { from { transform: scale(1.04); } }
@media (prefers-reduced-motion: reduce) { .hero-photo { animation: none; } }

/* M2: each line is a span.line with --i: 0, 1, 2 */
.hero-title .line {
  display: block;
  animation: arrive var(--dur-slow) var(--ease-out) both;
  animation-delay: calc(200ms + var(--i) * var(--stagger));
}
@keyframes arrive { from { opacity: 0; transform: translateY(var(--travel)); } }

/* M4: a crossfade between pages where the browser supports it; a normal navigation elsewhere */
@view-transition { navigation: auto; }
::view-transition-group(root) {
  animation-duration: var(--dur-base);
  animation-timing-function: var(--ease-in-out);
}
```

## 2. Fizzwick: canned sparkling drinks (energetic consumer product, Next.js, Motion for React)

### Character

Everything has fizz: quick to start, a little overshoot, then perfectly still. Motion is brief and springy, and things travel far enough to be seen.

| Dial | Value | Brand attribute it expresses |
| :- | :- | :- |
| Tempo multiplier | 0.85 | Lively: "we talk fast and get to the point" |
| Overshoot | 0.35 on pops, 0.15 on layout moves | Playful |
| Travel | 28px | Bold |
| Lead property | scale | Bold |

### Tokens

| Token | Value | Token | Value |
| :- | :- | :- | :- |
| `--dur-instant` | 80ms | `--stagger` | 50ms |
| `--dur-fast` | 128ms | `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--dur-base` | 213ms | `--ease-in` | `cubic-bezier(0.64, 0, 0.78, 0)` |
| `--dur-slow` | 340ms | Spring pop | 0.35 s, bounce 0.35 |
| `--dur-slower` | 553ms | Spring settle | 0.3 s, bounce 0.15 |

### Inventory

| ID | Where | Trigger | Job | What changes | Tokens | Reduced-motion version | Tech |
| :- | :- | :- | :- | :- | :- | :- | :- |
| F1 | Flavour picker, selection pill | Choosing a flavour | Continuity | pill moves to the chosen chip | spring settle | Pill jumps; label colour still changes | Motion `layoutId` |
| F2 | Flavour picker, can | Choosing a flavour | Feedback | old can: opacity, scale to 0.96. New can: opacity, scale from 0.9, rotate from -6deg | out `fast` with `ease-in`; in spring pop | Crossfade only | Motion `AnimatePresence` |
| F3 | Picker background | Choosing a flavour | Feedback | background colour | `--dur-slow`, linear | Unchanged: colour is not movement | CSS |
| F4 | Basket count | Add to basket | Feedback | number swaps with a pop | spring pop | Number swaps, no pop | Motion |
| F5 | Ingredient list | Scrolls into view, once | Attention | five items: opacity, y 28px to 0 | `slow`, `--stagger` | Fade in place | Motion `whileInView` |

Considered and cut:

| Candidate | Why it was cut |
| :- | :- |
| Looping bubbles behind the hero | No job, and it moves for more than five seconds, so it would need a pause control (SC 2.2.2) |
| Confetti on add to basket | F4 already confirms the action. Fails the hundredth-use test |
| Can that follows the cursor | No job, and absent on touch, where most visitors are |

### Choreography: choosing a flavour (F1, F2, F3)

| Order | Element | Property: from to | Delay | Duration | Easing |
| :- | :- | :- | :- | :- | :- |
| 1 | Chip pill | position: old chip to chosen chip | 0ms | 300ms | spring settle |
| 1 | Picker background | colour | 0ms | 340ms | linear |
| 2 | Old can | opacity 1 to 0, scale 1 to 0.96 | 0ms | 128ms | `ease-in` |
| 3 | New can | opacity 0 to 1, scale 0.9 to 1, rotate -6deg to 0 | when the old can has left | 350ms | spring pop |

- Lead element: the pill, because it is under the finger. The can answers it.
- Total duration: about 480ms. The picker accepts the next tap throughout.

### Technology

CSS for F3. Motion for React for F1, F2, F4 and F5: an exit animation on an element that unmounts and a shared layout element are the two things CSS cannot do in React. Recorded in `site/ARCHITECTURE.md`. GSAP is not used: the site has no scrubbed sequence.

### Code

```ts
// lib/motion.ts
type Bezier = [number, number, number, number];

export const dur = { instant: 0.08, fast: 0.13, base: 0.21, slow: 0.34, slower: 0.55 };
export const ease: Record<"out" | "in", Bezier> = {
  out: [0.22, 1, 0.36, 1],
  in: [0.64, 0, 0.78, 0],
};
export const spring = {
  pop: { type: "spring", visualDuration: 0.35, bounce: 0.35 },
  settle: { type: "spring", visualDuration: 0.3, bounce: 0.15 },
} as const;
```

```tsx
// components/flavour-picker.tsx (rendered inside MotionProvider, which sets reducedMotion="user")
"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease, spring } from "@/lib/motion";

type Flavour = { id: string; name: string; can: string };

export function FlavourPicker({ flavours }: { flavours: Flavour[] }) {
  const [active, setActive] = useState(flavours[0]);

  return (
    <section className="picker" data-flavour={active.id}>
      <div className="picker-stage">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0, transition: spring.pop }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: dur.fast, ease: ease.in } }}
          >
            <Image src={active.can} alt={`Can of Fizzwick ${active.name}`} width={420} height={640} />
          </motion.div>
        </AnimatePresence>
      </div>

      <fieldset className="chips">
        <legend>Choose a flavour</legend>
        {flavours.map((flavour) => (
          <label key={flavour.id} className="chip">
            <input
              type="radio"
              name="flavour"
              className="visually-hidden"
              checked={flavour.id === active.id}
              onChange={() => setActive(flavour)}
            />
            {flavour.id === active.id && (
              <motion.span layoutId="chip-pill" className="chip-pill" transition={spring.settle} />
            )}
            <span className="chip-label">{flavour.name}</span>
          </label>
        ))}
      </fieldset>
    </section>
  );
}
```

```css
/* F3 is plain CSS: the colour follows the chosen flavour. */
.picker { background-color: var(--flavour-bg); transition: background-color var(--dur-slow) linear; }
.picker[data-flavour="lime"] { --flavour-bg: var(--color-lime-200); }
.picker[data-flavour="cherry"] { --flavour-bg: var(--color-cherry-200); }

.chip { position: relative; display: inline-grid; place-items: center; min-block-size: 44px; padding-inline: var(--space-4); cursor: pointer; }
.chip-pill { position: absolute; inset: 0; border-radius: var(--radius-pill); background: var(--color-ink); }
.chip-label { position: relative; }                                        /* sits above the pill */
.chip:has(input:checked) .chip-label { color: var(--color-paper); }
.chip:has(input:focus-visible) { outline: 2px solid var(--color-focus); outline-offset: 2px; }
```

Native radio inputs give the keyboard behaviour for free. With reduced motion, `MotionConfig` drops the scale, rotation and layout movement and keeps opacity, so the can crossfades and the pill jumps.
