# Motion code patterns

Read this when implementing motion: copy the pattern, swap in the project's tokens, then check the API notes at the end against the installed versions. Every pattern includes its reduced-motion behaviour.

## 1. Tokens in CSS

```css
/* Values come from motion.md. No raw durations or curves anywhere else. */
:root {
  --tempo: 1;                                   /* brand multiplier */
  --dur-instant: 80ms;                          /* never scaled */
  --dur-fast: calc(150ms * var(--tempo));
  --dur-base: calc(250ms * var(--tempo));
  --dur-slow: calc(400ms * var(--tempo));
  --dur-slower: calc(650ms * var(--tempo));
  --stagger: calc(60ms * var(--tempo));
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in: cubic-bezier(0.64, 0, 0.78, 0);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --travel: 16px;                               /* reveal distance */
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --travel: 0px;                              /* the same code now fades in place */
    --dur-base: 150ms;
    --dur-slow: 150ms;
    --dur-slower: 150ms;
    --stagger: 0ms;
  }
  html { scroll-behavior: auto; }
}
```

## 2. Reveal once on entry (CSS and IntersectionObserver)

The hidden state applies only after the script marks the document, so content stays visible if script never runs. Never put `data-reveal` above the fold.

```css
.reveal-on [data-reveal] {
  opacity: 0;
  transform: translateY(var(--travel));
  transition:
    opacity var(--dur-slow) var(--ease-out),
    transform var(--dur-slow) var(--ease-out);
  transition-delay: calc(var(--i, 0) * var(--stagger));   /* set --i: 0, 1, 2 on siblings */
}
.reveal-on [data-reveal].is-in { opacity: 1; transform: none; }
```

```js
// reveal.js: no dependencies. Load as a module at the end of the body.
const targets = document.querySelectorAll('[data-reveal]');
if (targets.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);          // once only
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });   // threshold 0 for very tall elements
  document.documentElement.classList.add('reveal-on');
  targets.forEach((el) => observer.observe(el));
}
```

## 3. Scroll-linked motion in CSS

Support is recent in some engines. The static end state is the default; the animation is an enhancement inside `@supports`.

```css
/* Reading progress. Default: an empty bar. */
.read-progress {
  position: fixed;
  inset: 0 0 auto 0;
  height: 3px;
  background: var(--color-accent);
  transform-origin: 0 50%;
  transform: scaleX(0);
}
@keyframes grow-x { to { transform: scaleX(1); } }

@supports (animation-timeline: scroll()) {
  .read-progress {
    animation: grow-x 1ms linear both;          /* scroll sets the progress */
    animation-timeline: scroll(root block);     /* after the shorthand, which resets it */
  }
}

/* A figure rises as it enters. Default: its final state. */
@keyframes rise { from { opacity: 0; transform: translateY(var(--travel)); } }

@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .figure {
      animation: rise 1ms linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 30%;
    }
  }
}
```

## 4. Enter and exit in CSS alone

```css
.panel {
  display: none;
  opacity: 0;
  transform: translateY(-8px);
  transition:
    opacity var(--dur-fast) var(--ease-in),
    transform var(--dur-fast) var(--ease-in),
    display var(--dur-fast) allow-discrete;     /* stays rendered while it fades out */
}
.panel[data-open] {
  display: block;
  opacity: 1;
  transform: none;
  transition-duration: var(--dur-base);         /* entering is slower than leaving */
  transition-timing-function: var(--ease-out);

  @starting-style { opacity: 0; transform: translateY(-8px); }
}
```

Without support the panel simply appears and disappears: an acceptable fallback.

## 5. Page transitions with the View Transitions API

Movement is defined only inside `no-preference`, so the reduced version is a short crossfade with no travel.

```css
/* Multi-page sites: in the CSS of every page. Same-origin navigations only. */
@view-transition { navigation: auto; }

/* The old and new snapshots inherit their duration from the group. */
::view-transition-group(root) {
  animation-duration: var(--dur-base);
  animation-timing-function: var(--ease-in-out);
}

/* A shared element: the name must be unique among rendered elements. */
.case-cover { view-transition-name: case-cover; }

@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*) { animation-duration: 0s !important; }      /* no travel or resize */
  ::view-transition-old(*),
  ::view-transition-new(*) { animation-duration: 150ms !important; }     /* the crossfade stays */
}
```

```js
// Client-side DOM swap: transition where supported, plain update elsewhere.
export const withViewTransition = (update) =>
  document.startViewTransition ? document.startViewTransition(update) : update();
```

```tsx
// Next.js App Router. Wrap the page content, not the layout: layouts persist
// across navigations, so enter and exit never fire there.
import { ViewTransition } from "react";

export default function CaseStudyPage() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <article>{/* page content */}</article>
    </ViewTransition>
  );
}
```

```css
@media (prefers-reduced-motion: no-preference) {
  ::view-transition-old(.page-out) { animation: var(--dur-fast) var(--ease-in) both vt-out; }
  ::view-transition-new(.page-in)  { animation: var(--dur-base) var(--ease-out) var(--dur-fast) both vt-in; }
}
@keyframes vt-out { to { opacity: 0; } }
@keyframes vt-in  { from { opacity: 0; transform: translateY(var(--travel)); } }
```

## 6. Motion for React

```ts
// lib/motion.ts: the tokens from motion.md. Motion takes seconds.
type Bezier = [number, number, number, number];

export const dur = { instant: 0.08, fast: 0.15, base: 0.25, slow: 0.4, slower: 0.65 };
export const ease: Record<"out" | "in" | "inOut", Bezier> = {
  out: [0.22, 1, 0.36, 1],
  in: [0.64, 0, 0.78, 0],
  inOut: [0.65, 0, 0.35, 1],
};
export const spring = {
  pop: { type: "spring", visualDuration: 0.35, bounce: 0.35 },
  settle: { type: "spring", visualDuration: 0.3, bounce: 0.15 },
} as const;
export const travel = 16;
```

```tsx
// components/motion-provider.tsx: mount once in the root layout.
"use client";
import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { dur, ease } from "@/lib/motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  // Default is "never". "user" drops transform and layout animation for people
  // who ask for less motion, and keeps opacity and colour.
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: dur.base, ease: ease.out }}>
      {children}
    </MotionConfig>
  );
}
```

```tsx
// Staggered group, revealed once.
"use client";
import { motion, stagger, type Variants } from "motion/react";
import { dur, ease, travel } from "@/lib/motion";

const group: Variants = {
  hidden: {},
  shown: { transition: { delayChildren: stagger(0.06) } },
};
const item: Variants = {
  hidden: { opacity: 0, y: travel },
  shown: { opacity: 1, y: 0, transition: { duration: dur.slow, ease: ease.out } },
};

export function ProofList({ items }: { items: string[] }) {
  return (
    <motion.ul variants={group} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.3 }}>
      {items.map((text) => (
        <motion.li key={text} variants={item}>{text}</motion.li>
      ))}
    </motion.ul>
  );
}
```

Motion writes the `initial` state into the server-rendered HTML, so this list is invisible if script never runs. Use pattern 2 for anything the page cannot do without.

```tsx
// Exit animation for content that unmounts. Exits are faster and use ease-in.
"use client";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { dur, ease } from "@/lib/motion";

export function FilterPanel({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="filters"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8, transition: { duration: dur.fast, ease: ease.in } }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

```tsx
// One parallax layer with a reduced-motion branch. Hooks come from "motion/react".
const frame = useRef<HTMLDivElement>(null);          // the clipping frame
const reduce = useReducedMotion();
const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
const y = useTransform(scrollYProgress, [0, 1], [-24, 24]);
// inside the frame: <motion.div style={{ y: reduce ? 0 : y }}>
```

## 7. GSAP ScrollTrigger: a scrubbed, pinned sequence

The stacked layout is the default. The sequence runs only where motion is welcome and pins only on wide screens.

```tsx
"use client";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function PourSequence() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(
      { motionOk: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 1024px)" },
      (context) => {
        const { motionOk, wide } = context.conditions!;
        if (!motionOk) return;                             // reduced motion: static layout
        gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => "+=" + window.innerHeight * 2,      // two viewports of scroll
            scrub: 1,                                      // playhead catches up over 1 s
            pin: wide,                                     // no pinning on narrow screens
            invalidateOnRefresh: true,
          },
        })
          .from(".pour-can", { yPercent: 40, rotation: -12, ease: "none" })
          .from(".pour-claim", { autoAlpha: 0, y: 24, ease: "none" }, "<0.2");
      }
    );
    return () => mm.revert();
  }, { scope: root });

  return (
    <section ref={root} className="pour">
      <Image className="pour-can" src="/can-lime.avif" alt="Can of lime soda" width={420} height={640} />
      <p className="pour-claim">Real fruit. Nothing fake.</p>
    </section>
  );
}
```

Scrubbed tweens use `ease: "none"`. Use `markers: true` only while developing. Give images explicit dimensions and call `ScrollTrigger.refresh()` after late layout changes, or trigger positions are wrong.

## API notes to re-check before shipping

- Motion for React (motion.dev): package `motion`, imported from `motion/react` (`motion/react-client` in Server Components). `MotionConfig reducedMotion` defaults to `never`. `delayChildren: stagger()` is the current form; older versions used `staggerChildren`.
- CSS scroll-driven animations and `@starting-style`: confirm browser support on MDN against the project's targets.
- View transitions: `@view-transition` was limited availability and `document.startViewTransition` newly available when written (MDN). React `ViewTransition` is recent, and earlier Next.js versions needed an experimental flag: read the docs for the installed versions.
- GSAP (gsap.com): confirm `useGSAP`, `gsap.matchMedia()` and ScrollTrigger config, and check the licence terms before adding it to a client project.
