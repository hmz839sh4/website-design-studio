# ARCHITECTURE.md template

Read this at method step 3, before any dependency is installed, and again whenever a decision changes. It holds the questions that settle the stack, the template for `projects/<slug>/site/ARCHITECTURE.md`, and the test for when the document is finished. Two filled examples are in SKILL.md.

## Questions that settle the stack

Answer each from the brief, `sitemap.md`, `content-model.md` and `conversion-plan.md`. Write the answers into section 1 of the document.

| Question | If yes | If no |
| :- | :- | :- |
| Does any route need logic per request (a cookie-gated page, an account, personalisation)? | A server framework: Next.js App Router | Static output is possible |
| Does a form need validation or delivery that we control on a server? | Next.js with a server action, or a static site plus a form service (a third party that receives personal data and may cost money: owner's approval) | Static output is possible |
| Is most of each page interactive application UI? | Next.js | Astro or static, with islands only where needed |
| Do editors need live preview or publishing without us? | A CMS plus a framework that can revalidate: Next.js, or Astro with rebuild hooks | Content in the repository as Markdown |
| Must components be shared with an existing React product? | Next.js, or Astro with React islands | Free choice |

When static HTML and CSS is the better choice: one to five pages, no shared build needs, a long life with little maintenance.

When Astro is the better choice: content-led sites (editorial, portfolio, documentation, brochure) where pages are mostly text and images, components are still wanted, and interactivity comes in a few islands. It ships no client JavaScript unless a component asks for it.

When Next.js is the right choice: server-side forms, gating, CMS-driven pages that must update without a rebuild, many shared interactive components, or an application behind a login.

These do not justify a larger stack [studio opinion]: "we might need it later", familiarity, an animation library, or a contact form that could be an email link.

## The template

Copy this into `projects/<slug>/site/ARCHITECTURE.md` and fill every section. Delete guidance lines once answered.

```markdown
# Architecture: <project name>

Status: draft | agreed on YYYY-MM-DD. Owner: frontend-architect.

## 1. Requirements
Facts only, each with its source file.
- Routes and page types:
- Content: who edits it, how often, where it lives:
- Forms: each form, where its data goes, what happens after:
- Gating, accounts, personalisation:
- Integrations and third parties:
- Constraints: hosting, budget, languages, browsers:
- Out of scope:

## 2. Choice
Framework, language, styling approach, component base, in one or two lines.
One sentence tying the choice to the requirements above.

## 3. Rejected options
| Option | Rejected because |
| :- | :- |
At least two rows. Name the requirement the option fails, or the cost it adds for no benefit.

## 4. Structure
The folder tree two levels deep, with one line per folder saying what belongs there.
Conventions: file naming, where client components live, import alias.

## 5. Dependencies
| Package | Runtime or dev | Reason (the requirement it serves) |
| :- | :- | :- |
No row without a reason. End with a "Not added" line naming what was considered and left out.
After installing, record the versions actually installed (from package.json), not the ones expected.

## 6. Rendering strategy
| Route | Strategy | Data source | Freshness | Why |
| :- | :- | :- | :- | :- |
One row per route pattern in sitemap.md. Strategy is one of: prerendered, prerendered and revalidated, per request.
Name the caching API used and link the docs page for the installed version.

## 7. Data
- Sources and the server-only module that reads each.
- Server actions: name, input schema, effect, what it returns.
- Personal data: what is collected, where it is sent, what is logged (nothing personal).

## 8. Environment
| Variable | Used by | Server only or public | Required |
| :- | :- | :- | :- |
Names only. Values never appear here, in git, in logs or in chat.

## 9. Testing
| Layer | Tool | What is covered |
| :- | :- | :- |
Gate commands: type-check, lint, build, tests.

## 10. Deployment notes
- Build command and output.
- Runtime the host must provide (static files, or a Node server).
- Environment variables the host must hold.
- Deployment requires the owner's approval. State: not deployed.

## 11. Decision log
| Date | Decision | Reason |
| :- | :- | :- |
```

## Guidance per section

- **Requirements.** If a line starts with "probably" or "might", it is not a requirement. Ask the Creative Director or leave it out of scope.
- **Choice.** State the rendering model in plain words too ("every page is built ahead of time; one page is rendered per request"). The next reader may not know the framework.
- **Rejected options.** This is what stops the choice being relitigated in phase 9. A rejection without a reason will be reopened.
- **Dependencies.** Prefer the platform: a `details` element before an accordion library, CSS before an animation library, `Intl` before a date library. The studio's add-only-when-needed table is in `.claude/rules/tech-stack.md`. Each of these needs its own line and reason if added: Motion, GSAP, Three.js with React Three Fiber, React Hook Form with Zod, Storybook.
- **Rendering strategy.** Decide per route, not per site. Most marketing routes are prerendered. A route becomes per-request only for a stated reason (reads a cookie, shows live data).
- **Data.** Any third party that receives visitor data is named here, because sending client or visitor data to an outside service needs the owner's approval.
- **Environment.** A variable exposed to the browser is public by definition. If the table marks a secret as public, the design is wrong, not the table.
- **Deployment notes.** Notes only. Nobody deploys, pushes or buys hosting from this document; the sentence about the owner's approval stays in every version.
- **A product behind a login** has different priorities from a marketing site: data density, keyboard use, client state, optimistic updates. Say so in section 2 and let those priorities, not the marketing defaults, drive sections 5 to 7.

## The document is finished when

- [ ] Every requirement names its source file.
- [ ] At least two rejected options, each with a reason.
- [ ] Every route pattern in `sitemap.md` has a row in the rendering table.
- [ ] Every dependency has a reason; the "Not added" line exists.
- [ ] The environment table lists names only.
- [ ] The testing section names the gate commands.
- [ ] The deployment section contains "Deployment requires the owner's approval."
- [ ] No version number or configuration was written from memory.
- [ ] The file was written before the scaffold, and updated after it with the installed versions.
