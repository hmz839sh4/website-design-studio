# Scaffold and conventions

Read this at method steps 4 to 13: the scaffold procedure and its traps, the project tree, client boundary patterns, the route files for errors and missing pages, environment handling, test setup and the gates. The code follows the Next.js docs as read in December 2026. Lines marked "check" have changed between versions: confirm them in the docs for the version you installed.

## 1. Scaffold procedure (Next.js)

Run from the studio root. Each line works in PowerShell and Git Bash unless two forms are given.

1. Checkpoint: `git add -A; git commit -m "checkpoint: before scaffold of <slug>"`
2. Clear the target. The create command refuses a folder that holds files it does not recognise, and `site/ARCHITECTURE.md` is already there. Move it up one level: `git mv projects/<slug>/site/ARCHITECTURE.md projects/<slug>/ARCHITECTURE.md`
3. Telemetry off for this shell. PowerShell: `$env:NEXT_TELEMETRY_DISABLED = '1'`. Git Bash: `export NEXT_TELEMETRY_DISABLED=1`.
4. Read today's options: `npx create-next-app@latest --help`
5. Create: `npx create-next-app@latest projects/<slug>/site`. Answer the prompts from `ARCHITECTURE.md`. Decline any telemetry or feedback collection. If the CLI offers to skip git initialisation, take it: the studio repository already tracks the project.
6. Put the document back: `git mv projects/<slug>/ARCHITECTURE.md projects/<slug>/site/ARCHITECTURE.md`
7. Clean the starter. Delete the starter page's content, its fonts and its logos: starter defaults are a common source of generic leaks. If the scaffold added instruction files for coding agents, read them as third-party advice; `.claude/rules/` wins.
8. Add scripts to `package.json`: `"typecheck": "tsc --noEmit"`, and later `"test": "vitest run"` and `"test:e2e": "playwright test"`.
9. Verify by use, not by the install log: start `npm --prefix projects/<slug>/site run dev`, open `http://localhost:3000` with the Playwright MCP, run the gates in section 7, and run `npx next telemetry status` in the site folder in the same shell.
10. Commit: `git add -A; git commit -m "scaffold: <slug> site"`. Never push.

Astro: use its own create command (`npm create astro@latest`), set the `ASTRO_TELEMETRY_DISABLED` environment variable (we set it to 1), and use `astro check` as the type gate. Plain static: no scaffold; serve the folder with `node tools/qa/serve.mjs projects/<slug>/site --port 4173`.

## 2. Project tree (Next.js App Router)

```
site/
  ARCHITECTURE.md
  .env.example
  app/
    layout.tsx           root layout: html, body, fonts, header, footer
    page.tsx             thin: composes sections
    error.tsx  global-error.tsx  not-found.tsx
    contact/
      page.tsx
      actions.ts         server actions for this route
    work/[slug]/page.tsx
  components/
    ui/                  primitives; restyled shadcn/ui lives here
    sections/            page sections, Server Components
    contact-form.tsx     a client island
  lib/
    contact-schema.ts    shared schema and types
    enquiries.ts         server-only delivery
    env.ts               server-only environment check
  e2e/                   Playwright specs
  public/                owned by the visual designer
```

- A route file composes. It holds no markup beyond the composition and no data logic beyond calling `lib/`.
- Unit tests sit beside the code (`contact-schema.test.ts`). Flow tests sit in `e2e/`.
- Import through the alias the scaffold configured (`@/lib/...`), not long relative paths.

## 3. Client boundary patterns

An island that owns state, with content rendered on the server and passed through:

```tsx
// components/mobile-nav.tsx
"use client";

import { useState, type ReactNode } from "react";

export function MobileNav({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((value) => !value)}>
        Menu
      </button>
      <nav id="site-nav" aria-label="Main" hidden={!open}>
        {children}
      </nav>
    </>
  );
}
```

In the server layout: `<MobileNav><NavLinks /></MobileNav>`. `NavLinks` stays a Server Component; only the toggle ships as JavaScript. The wide-screen form of the navigation is CSS (`responsive-design`).

Rules:
- A client component cannot import a Server Component, but it can receive one as `children` or another prop.
- Props crossing the boundary must be serialisable. Functions cannot cross, except server actions.
- Context providers are client components: wrap as little of the tree as possible.
- A third-party component that uses state without declaring the directive gets a one-line `"use client"` wrapper file.
- Start any module that reads secrets or a database with `import "server-only"`; the build then fails if it is imported into client code.

## 4. Error, not-found and dynamic routes

```tsx
// app/error.tsx
"use client"; // error boundaries must be Client Components

import { useEffect } from "react";
import Link from "next/link";

export default function RouteError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error); // or send to the error reporting service named in ARCHITECTURE.md
  }, [error]);

  return (
    <section aria-labelledby="error-title">
      <h1 id="error-title">Something went wrong on our side</h1>
      <p>The page could not be shown. Try again, or return to the home page.</p>
      <button type="button" onClick={() => retry()}>Try again</button>
      <Link href="/">Home</Link>
    </section>
  );
}
```

Check: the docs' version history marks `retry` as stable from Next.js 16.3. Earlier versions pass `reset` instead. Narrow `error` with `instanceof Error` before reading `message` or `digest`; in production a server error carries only a generic message and a digest to match against server logs.

```tsx
// app/global-error.tsx: replaces the root layout, so it brings its own html and body
"use client";

import "./globals.css";

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en-GB">
      <body>
        <h1>Something went wrong</h1>
        <button type="button" onClick={() => retry()}>Try again</button>
      </body>
    </html>
  );
}
```

```tsx
// app/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <section aria-labelledby="missing-title">
      <h1 id="missing-title">We could not find that page</h1>
      <p>It may have moved. These will get you back on track.</p>
      <Link href="/">Home</Link> <Link href="/work">Our work</Link>
    </section>
  );
}
```

```tsx
// app/work/[slug]/page.tsx
import { notFound } from "next/navigation";
import { getProject } from "@/lib/projects";

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; // a promise in current versions: check
  const project = await getProject(slug);
  if (!project) notFound();
  return <article>{/* sections */}</article>;
}
```

The root layout owns `main`, so these files do not add another. Add `loading.tsx`, or a Suspense boundary close to the data, only where a segment waits for request-time data; a prerendered marketing page needs neither.

## 5. Environment

```
# .env.example (committed): names and purpose only
# Where validated enquiries are posted. Server only. Treat the URL as a secret.
ENQUIRY_WEBHOOK_URL=
# 1 for local work and QA: submissions are accepted and nothing is sent.
ENQUIRY_DRY_RUN=1
```

```ts
// lib/env.ts
import "server-only";
import { z } from "zod";

const schema = z.object({
  ENQUIRY_WEBHOOK_URL: z.url().optional(),
  ENQUIRY_DRY_RUN: z.enum(["0", "1"]).default("0"),
});

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  const names = parsed.error.issues.map((issue) => issue.path.join(".")).join(", ");
  throw new Error(`Invalid or missing environment variables: ${names}`); // names, never values
}

export const env = parsed.data;
```

- Real values go in `.env.local`, which is ignored by git. Keep the dry-run switch on there; put a live delivery address in it only for an approved delivery test.
- Server-only is the default. A variable with the public prefix is inlined into browser JavaScript at build time and cannot be changed after the build.
- Never echo a value to check it. Check that the name is present.

## 6. Test setup

Install and configure from the framework's Vitest and Playwright guides for the installed version; the package list changes. Two things the guides do not stress:

```ts
// vitest.config.mts
import { configDefaults, defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    environment: "jsdom",
    exclude: [...configDefaults.exclude, "e2e/**"], // Vitest would otherwise collect the Playwright specs
  },
});
```

```ts
// playwright.config.ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: "http://localhost:3000" },
  webServer: {
    command: "npm run build && npm run start", // test the production build
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 180_000,
    env: { ENQUIRY_DRY_RUN: "1", NEXT_TELEMETRY_DISABLED: "1" },
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
});
```

With `reuseExistingServer`, a server that is already running is used as it is: make sure it runs in dry-run mode before a form test.

## 7. Gates

```
npm --prefix projects/<slug>/site run typecheck
npm --prefix projects/<slug>/site run lint
npm --prefix projects/<slug>/site run build
npm --prefix projects/<slug>/site run test
npm --prefix projects/<slug>/site run test:e2e
```

- Pass means exit code 0, read from this session's output, quoted in the handoff.
- In current Next.js the build does not run the linter (check), so lint is its own gate.
- If type-check reports missing generated route types, generate them first; the TypeScript page of the docs names the command for the installed version.
- A build error about request-time data outside a Suspense boundary is the framework protecting the prerendered shell: move the read into a boundary or cache it, as the caching guide for the installed version describes.
- The studio's release gates (overflow, console, links, forms, axe, Lighthouse) are run by `tools/qa` and owned by `visual-qa`.

## 8. Git checkpoints

Commit before the scaffold, before adding a dependency, before restructuring routes, before an upgrade or codemod, and before a refactor that touches more than a handful of files:

```
git add -A; git commit -m "checkpoint: <what is about to change>"
```

Never push, never commit an environment file other than `.env.example`, and use a branch or worktree when two agents work in `site/` at once; the Frontend Architect merges.
