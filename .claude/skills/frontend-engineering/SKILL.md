---
name: frontend-engineering
description: Sets a site's engineering base, from the stack decision recorded in site/ARCHITECTURE.md to scaffold, project structure, Server Components and client boundaries, data and server actions, React Hook Form with a shared Zod schema, error handling, tests and quality gates. Use when starting a build, adding forms or data, or preparing code for QA.
---

# Frontend engineering

Choose the smallest stack that meets the brief, write the reasons in `site/ARCHITECTURE.md` before installing anything, then build a base that renders on the server by default, validates at every boundary and is proven by passing gates. Framework APIs change between versions: this skill gives the decisions and the shape, and you confirm every command, flag and file convention in the official docs for the version you install. Deployment, `git push` and anything paid need the owner's approval.

## Responsibility

Owns: the stack decision and `site/ARCHITECTURE.md`; the scaffold; project structure; routing and rendering strategy; data fetching and server actions; form wiring with React Hook Form and Zod; loading, error and not-found handling; environment variables; tests with Vitest and Playwright; the code quality gates.

Not this skill:
- Visual fidelity and finish: `frontend-design`. Breakpoints and recomposition: `responsive-design`.
- Component APIs and variants: `component-architecture`. Token files: `design-tokens-and-theming`.
- Which fields a form has and why: `conversion-rate-design`. Feedback states: `micro-interactions`.
- Metadata, sitemaps, structured data: `technical-seo`. Performance diagnosis: `performance-audit`.
- 3D scenes: `3d-and-immersive-web`.

## When to use

- Phase 7 starts: the stack must be chosen, recorded and scaffolded.
- A form, a data source, a server action or a gated route is being added.
- Tests are being set up, or code must pass the gates before QA.

## When not to use

- The page looks wrong but works: `frontend-design` or `responsive-design`.
- You are measuring a finished build: `visual-qa`, `accessibility-audit`, `performance-audit`.

## Inputs and outputs

Must exist first, under `projects/<slug>/`: `01-discovery/brief.md`, `05-wireframes/sitemap.md`, `content-model.md`, `wireframes.md`, `conversion-plan.md` (when there are forms), `04-design-system/DESIGN.md` and `tokens.json`.

Produces: `projects/<slug>/site/ARCHITECTURE.md`, the scaffold and base code in `site/`, `site/.env.example`, tests beside the code, and a handoff note in `PROJECT.md` quoting the gate results.

## Method

1. **List the requirements as facts.** From the brief, sitemap and content model: routes and page types, who edits content and how often, every form and where its data goes, gating or accounts, integrations, hosting constraints. One line each, with its source. Done when nothing in the list is an assumption.

2. **Decide the stack. A default is not a reason.**

   | Signals | Choose |
   | :- | :- |
   | A handful of static pages, no server-side form handling, content edited by the studio | Plain HTML and CSS, or Astro |
   | Content-led editorial or portfolio, Markdown or CMS content, a few interactive islands | Astro |
   | Validated forms, gated content, CMS preview, personalisation, many shared interactive components | Next.js App Router, React, TypeScript strict (studio default) |
   | A product behind a login | Next.js, with different priorities (data density, keyboard, state): say so |

   Take the smallest tool that meets every requirement. Write each rejected option with the requirement it fails or the cost it adds.

3. **Write `site/ARCHITECTURE.md` before any install**, from [references/architecture-template.md](references/architecture-template.md). Every dependency has a reason tied to a requirement. The deployment section carries the sentence "Deployment requires the owner's approval."

4. **Checkpoint, then scaffold inside `projects/<slug>/site/`.** Commit first: `git add -A; git commit -m "checkpoint: before scaffold"`. Use the framework's own current create command and read its docs and `--help` for today's flags; do not type flags from memory. Set `NEXT_TELEMETRY_DISABLED=1` in the shell first (PowerShell `$env:NEXT_TELEMETRY_DISABLED = '1'`, Git Bash `export NEXT_TELEMETRY_DISABLED=1`) and decline any telemetry or feedback prompt. Nothing global. Procedure and traps: [references/scaffold-and-conventions.md](references/scaffold-and-conventions.md). Done when the dev server renders and the three gates pass on the untouched scaffold; commit again.

5. **Lay out the project.** Route files stay thin. Sections and UI live in `components/`; schemas, data access and environment in `lib/`; modules that must never reach the browser import `server-only`.

6. **Server Components by default.** Add `"use client"` only for state, effects, event handlers or browser APIs. Put the boundary on the smallest leaf and pass server-rendered content through `children`; props that cross it must be serialisable. Check: list every `"use client"` file with its reason. A page or layout on that list is a defect unless justified.

7. **Fetch data on the server, beside where it is used.** Start independent requests together and await them together. Call data functions directly; never fetch your own route handler from the server. Decide per route whether it is prerendered, cached with revalidation or rendered per request, and record it in the rendering table. Caching APIs differ between major versions: read the caching guide for the installed version before writing any. In current versions `params` and `searchParams` are promises: await them.

8. **Mutate with server actions, defensively.** A server action is a public POST endpoint: anyone can call it with any payload. Parse every argument with the schema, authorise inside the action, return a typed result for expected failures, throw only for the unexpected. Never return raw errors and never log personal data.

9. **Forms: one schema, two sides.** Define the Zod schema once in `lib/`. The client form uses it through `zodResolver`; the action runs `safeParse` on the same schema and maps field errors back. A single-field form needs neither library: a native form and an action. Complete implementation: [references/forms-end-to-end.md](references/forms-end-to-end.md).

10. **Handle loading, error and not-found.** `loading.tsx` or a Suspense boundary only around request-time data. An `error.tsx` for segments that can fail, plus `global-error.tsx`. `not-found.tsx` plus `notFound()` in every dynamic route that can miss. Their content and look: `frontend-design`.

11. **Keep secrets out of everything.** Real values live in `.env.local` only: never committed, never printed in logs, errors or chat. Commit `.env.example` with names and comments. A `NEXT_PUBLIC_` variable is inlined into the browser bundle at build time, so it is never a secret. Validate the environment at start-up and report missing names, not values. Ask for keys through Bloks' secure secret field.

12. **Test what can break.**

    | Layer | Tool | Worth testing on a marketing site | Not worth it |
    | :- | :- | :- | :- |
    | Logic | Vitest | Zod schemas (each rule and message), formatters, price or date maths, content loaders | The framework |
    | Components | Vitest, Testing Library | Components with behaviour: a form showing errors, a filter narrowing a list | Static sections, markup snapshots |
    | Flows | Playwright | Each form (validation, success, server failure), keyboard navigation, the 404, a gated route refusing entry | Looks at six widths: `tools/qa` does that |

    Async Server Components are covered by Playwright, not unit tests (see the framework's testing guide).

13. **Pass the gates before QA.** From the studio root:

    ```
    npm --prefix projects/<slug>/site run typecheck
    npm --prefix projects/<slug>/site run lint
    npm --prefix projects/<slug>/site run build
    npm --prefix projects/<slug>/site run test
    ```

    All must exit 0. Quote the results in the handoff; "should pass" is not evidence. [studio opinion] A new lint warning is treated as a failure.

14. **Checkpoint before every substantial change** (dependency added, routes restructured, a refactor across files), update `ARCHITECTURE.md` when a decision changes, and hand off.

## Worked examples

### 1. `ARCHITECTURE.md` for a small brochure site (Harrow & Finch Joinery)

| Section | Content |
| :- | :- |
| Requirements | Seven routes: home, workshop, four projects, contact. Copy and photographs change twice a year, edited by the studio. No form: phone, email link, map link (decision in `PROJECT.md`). Visitors often on slow rural mobile connections |
| Choice | Astro, static output, plain CSS with token custom properties |
| Rejected | Next.js: nothing needs a server, client state or React; it adds a runtime and hydration for no visitor benefit. Hand-written HTML: seven pages share layouts and need an image pipeline. Tailwind: one stylesheet, seven templates |
| Rendering | Every route prerendered. No client JavaScript except the navigation disclosure |
| Dependencies | `astro`: static build, layouts, image optimisation. `@playwright/test` (dev): smoke test |
| Data | Project pages are Markdown in a content collection, validated by its schema |
| Testing | Playwright: every route responds, keyboard navigation works, the 404 renders. No unit tests: no logic |
| Deployment | Static files, any static host. Deployment requires the owner's approval. Not deployed |

### 2. `ARCHITECTURE.md` for a marketing site with a gated demo form (Tessel)

| Section | Content |
| :- | :- |
| Requirements | 14 routes. Customer stories edited weekly in a CMS, live without a rebuild. A five-field demo form delivers to the CRM, then unlocks `/demo/watch` |
| Choice | Next.js App Router, React, TypeScript strict, Tailwind on token variables, shadcn/ui on Radix, restyled |
| Rejected | Astro: the gate needs a per-request server check and server-validated form handling, which means two rendering models. Client-only app: ships content as JavaScript for no gain |
| Rendering | `/`, `/product/*`, `/pricing`: prerendered. `/customers/*`: prerendered, revalidated by CMS webhook. `/demo`: prerendered with a client form island. `/demo/watch`: per request, reads the access cookie |
| Dependencies | `react-hook-form`, `zod`, `@hookform/resolvers`: five validated fields, one schema. `server-only`: build fails if CRM code reaches the client. `vitest`, `@testing-library/react`, `jsdom`, `@playwright/test` (dev). Not added, no requirement: Motion, GSAP, Three.js, Storybook, a state library |
| Environment | `CRM_WEBHOOK_URL`, `CMS_API_TOKEN`, `DEMO_COOKIE_SECRET`: server only, names in `.env.example` |
| Deployment | Needs a host that runs the Next.js server. Deployment requires the owner's approval. Not deployed |

### 3. The contact form: the shared schema

```ts
// lib/contact-schema.ts: imported by the client form and by the server action
import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80, "Use 80 characters or fewer"),
  email: z.string().trim().pipe(z.email("Enter an email address like name@example.com")),
  message: z.string().trim().min(20, "Tell us a little more: at least 20 characters").max(2000),
  consent: z.boolean().refine((value) => value, "Tick the box so we can reply to you"),
});
export type ContactInput = z.input<typeof contactSchema>;
export type ContactValues = z.output<typeof contactSchema>;
```

Written for Zod 4; check the installed major. The action, the form component, delivery with a dry-run switch and the tests are in the forms reference.

## Quality criteria

- `ARCHITECTURE.md` exists before `package.json`, and every dependency in `package.json` appears in it with a reason.
- Type-check, lint, build and tests exit 0, with output quoted.
- Every `"use client"` file is a leaf with a stated reason.
- Each form has one schema, used on both sides; the action rejects an invalid payload sent directly.
- No secret in the repository, the client bundle or any log; `.env.example` lists every variable.
- Every dynamic route has a not-found path; every failing segment has an error boundary.
- Zero uncaught console errors on every route (a hard release gate).

## Common failure modes

- **Installing first, justifying later.** Correction: steps 2 and 3 before step 4.
- **`"use client"` at the top of a page.** The whole tree ships as JavaScript. Correction: move it to the leaf.
- **Client-only validation.** The action trusts its input. Correction: `safeParse` in the action, tested with a bad payload.
- **Two schemas drifting apart.** Correction: one module, imported twice.
- **Secrets in `NEXT_PUBLIC_` variables or logs.** Correction: server-only modules; log names and status codes only.
- **Config written from memory** for a version that changed. Correction: read the installed version's docs.
- **Tests of static markup.** Slow and brittle. Correction: test behaviour and flows.
- **A form test that sends real data.** Correction: the dry-run switch in the forms reference.

## Final verification checklist

- [ ] `site/ARCHITECTURE.md` complete: requirements, choice, rejected options, structure, dependencies with reasons, rendering, data, testing, deployment note.
- [ ] Git checkpoint made before the scaffold and before each substantial change. Nothing pushed.
- [ ] Telemetry disabled and verified. Nothing installed globally.
- [ ] `"use client"` files listed with reasons.
- [ ] Forms validate on client and server from one schema; errors reach the right fields.
- [ ] `error`, `global-error` and `not-found` files exist and render.
- [ ] `.env.example` committed; `.env.local` ignored; no value printed anywhere.
- [ ] Type-check, lint, build and tests pass, with output in the handoff.

## Reference files

- [references/architecture-template.md](references/architecture-template.md): the `ARCHITECTURE.md` template with guidance per section. Read at step 3.
- [references/scaffold-and-conventions.md](references/scaffold-and-conventions.md): scaffold procedure, project tree, client boundary patterns, route files, environment, test setup, gates. Read at steps 4 to 13.
- [references/forms-end-to-end.md](references/forms-end-to-end.md): the complete contact form (schema, action, delivery, component, tests) and the gated-demo variant. Read at step 9.
