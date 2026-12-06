# Technical stack

The stack is chosen per project from its real requirements. The list below is what the studio prefers when it fits; it is not a shopping list. Nothing is installed globally, and nothing is installed "in case".

## Default foundation (most marketing and product sites)

- **Next.js** (App Router) with **React** and **TypeScript** in strict mode.
- **Tailwind CSS** with design tokens as CSS variables (see the design-tokens-and-theming skill).
- **shadcn/ui** on **Radix UI** primitives for accessible interactive components, restyled to the project's design system. Never shipped with default styling.
- **Lucide** for interface icons, unless the brand has its own icon set.

Scaffold inside `projects/<slug>/site/`. Check the current official docs for the versions you install; do not write config from memory.

## Add only when the requirement exists

| Need | Use | Do not add when |
| :- | :- | :- |
| Component and layout animation, gestures, shared layout transitions | Motion for React (`motion`) | CSS transitions or `@starting-style` and scroll-driven CSS do the job |
| Complex timelines, scroll-scrubbed sequences, SVG morphing | GSAP (with ScrollTrigger) | The page has a handful of simple reveals |
| Real 3D: product viewers, spatial scenes, shaders | Three.js with React Three Fiber and drei | A video, an image sequence or CSS 3D would do. Always lazy-load and give a static fallback |
| Forms with validation | React Hook Form with Zod, one schema shared by client and server | A single-field newsletter box |
| A component library with many states or several consumers | Storybook | A small brochure site |
| End-to-end and visual tests | Playwright | Never skip for anything with forms or flows |
| Unit and component tests | Vitest with Testing Library | There is no logic to test |
| Accessibility checks | axe-core (`@axe-core/playwright`) | Never skip |
| Performance and SEO audits | Lighthouse | Never skip |

## When not to use the default

- A static editorial or portfolio site with little interactivity may be better as Astro or plain static HTML and CSS. Choose the smallest tool that meets the brief.
- A dashboard behind a login has different priorities (data density, keyboard use, state) from a marketing site. Say so in `site/ARCHITECTURE.md`.
- The Frontend Architect records the choice and the reasons in `site/ARCHITECTURE.md` before any dependency is installed.

## Engineering rules

- Semantic HTML first. A `div` with a click handler is a defect.
- Server Components by default; add `"use client"` only where interactivity needs it.
- Images through `next/image` (or equivalent) with explicit dimensions, modern formats and correct `sizes`. Fonts through `next/font` or self-hosted WOFF2 with `font-display: swap` and a metric-matched fallback.
- Every animation respects `prefers-reduced-motion`.
- No dependency without a reason written in `ARCHITECTURE.md`. Prefer the platform (CSS, HTML, Web APIs) over a library.
- Design tokens are the single source of truth. No raw hex values or magic spacing numbers in components.
- `npm run build`, `npm run lint` and type-check must pass before handoff to QA.
