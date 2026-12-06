---
name: technical-seo
description: Audits technical SEO: crawlability and indexation, titles and metadata, canonical and hreflang, Open Graph and social cards, structured data matching the visible page, sitemaps and robots, semantic structure, internal linking, rendering effects, and the pre-launch checklist. Use for the SEO audit of a built site. No ranking promises.
---

# Technical SEO

Makes the site legible to search engines and social platforms: crawlable, indexable, described, structured and shared well, audited as `09-qa/<run-id>/seo-audit.md`. The studio's SEO discipline is deliberately narrow: the plumbing that lets good content be found, and no promises about rankings, because rankings are earned by content and competition, not asserted by an auditor [studio rule].

Four rules matter most:

1. No ranking promises, no traffic projections, no keyword research [studio rule]. Content strategy and keywords are flagged to the owner; this skill audits the technical layer.
2. Structured data says only what is visible on the page [established, the search engines' own guidance]: a page claiming an organisation it does not show, a rating it does not display, is spam territory, not optimisation.
3. Every check is run against the built page this session, with the evidence path quoted [studio rule].
4. The owner's tasks outside the build (Search Console, analytics, legacy redirects) are listed as the owner's, never done or claimed by the auditor without approval [studio rule, the approvals rule].

## Responsibility

Owns technical SEO: crawlability and indexation, metadata and Open Graph, canonical and hreflang, structured data, sitemaps and robots, semantic structure, internal linking, rendering strategy effects, the framework's metadata conventions, and the pre-launch SEO checklist.

Not this skill: keyword research and content strategy (out of scope, flagged to the owner); page speed (performance-audit; its Lighthouse SEO score is this audit's input, not its whole); site structure decisions (information-architecture; this audit checks the structure is legible, not whether it is right); accessibility (accessibility-audit; semantic structure overlaps and is cross-checked, each skill quoting the other); writing the code (the owner of the file fixes, this skill re-checks).

Why search legibility works as it does: `design-knowledge/15-seo.md`.

## When to use

- Phase 12, on the release candidate: the audit, per page and site-wide.
- A pre-launch check when the launch is close and the full audit is scheduled later.
- A site migration's SEO surface: redirects, canonicals, sitemaps.
- A client asks "are we findable?": this audit answers the technical part honestly.

## When not to use

- The client wants ranking predictions or a keyword plan: say what the studio does and does not do; flag the rest to the owner [studio rule].
- The question is speed (performance-audit) or accessibility (accessibility-audit).
- The site is not built: audit a structure, not a dream; the pre-launch checklist waits for pages.

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): the release candidate served locally; `05-wireframes/sitemap.md` (the URL plan and redirects for any existing site); `01-discovery/brief.md` for languages and markets (hreflang's reason); the QA run's `report.md` and lighthouse folder.

Produces:

- `09-qa/<run-id>/seo-audit.md`: the per-page table (title, description, canonical, robots, h1, alt coverage, OG and card tags), the site-wide checks (robots.txt, sitemap.xml, status codes, redirects, internal linking, crawl depth, duplicates, structured data with validation notes), findings with fixes and owners, and the owner's outside-the-build list.
- A handoff note in `PROJECT.md`.

## Method

### 1. Fix the scope and the sample

The pages to audit: every template in the sitemap, plus the 404. For a large site, every unique template and a sample of its instances; the sample is stated so the coverage is honest [studio rule]. Record languages and markets from the brief: they decide hreflang and the sitemap's alternates.

### 2. Check each page's metadata

Per page, from the served HTML: the title (unique, descriptive, under about 60 characters before truncation risk [convention]), the meta description (present, honest, under about 155 [convention]), the canonical URL (absolute, self-referencing on the canonical version, and the URL plan's pattern honoured), robots directives where present (and nothing accidentally noindexed), one h1 naming the page, a sensible heading order, descriptive link text (no "click here"), image alt coverage against the imagery spec's alt intents, and the language attribute. Where the stack is Next.js, the metadata is read from the built output, not the source, and the conventions themselves are checked against the current official docs for the installed version [studio rule, the currency rule].

### 3. Check the social cards

Open Graph per page: `og:title`, `og:description`, `og:image` (from the imagery spec's crop, 1200 by 630 as the common default [convention]), `og:url`, `og:type`. Twitter's card tags where the brief cares about that platform. The card image is fetched by its URL and actually looked at [studio rule]: an og:image that 404s or shows the wrong crop is a finding with the fetched evidence. Full rules in `references/metadata-and-social.md`.

### 4. Check the site-wide plumbing

`robots.txt` (present, correct, blocking what should be blocked and nothing that should be indexed); `sitemap.xml` (present, every indexable URL, none that redirects or 404s, the last-modified values honest, hreflang alternates where there are languages); status codes (the 404 page returns 404, not a soft 200 [established, the long-standing convention]); redirects for any replaced site (the URL plan's map, 301s, no chains, no loops); duplicate content (parameter or trailing-slash twins, handled by canonical or redirect, not left to luck); crawl depth (any indexable page reachable within a few clicks, cross-checked against information-architecture's three-click rule). Expanded in `references/crawl-and-structure.md`.

### 5. Check the structured data

JSON-LD per page, saying what the page shows: `Organization` on the about or home, `LocalBusiness` variants where the brief is a place, `Article` on the journal, `Product` with `Offer` where prices are truly shown, `BreadcrumbList` where the page has a real breadcrumb [established, the standard types]. Rules in `references/structured-data.md`: every claimed fact visible on the page, the required properties present, and the markup validated with the current official validator, its output path in the report. No rating, no availability, no price the page does not display.

### 6. Check rendering and the legibility of the markup

How the site renders matters: the served HTML carries the content a crawler sees without executing scripts [convention, and the reason the studio's stacks server-render or statically render marketing pages]. The check: fetch the page without JavaScript (the toolkit's browser engines or a plain fetch) and confirm the headings, links and text are in the initial HTML; a page whose meaning needs a script to appear is a finding for the frontend-developer. The semantic structure is cross-checked with accessibility-audit's headings and landmarks findings rather than duplicated [studio rule].

### 7. Write the findings and the owner's list

Findings in severity order: where (URL), what, why it matters for legibility, severity, owner, the specific fix. Then the owner's outside-the-build list: Search Console verification and the sitemap's submission, analytics, the legacy domain's redirects at the registrar or host, and any monitoring; each stated as the owner's task, never done by the auditor without approval [studio rule].

### 8. Re-check after fixes

Fixes land with their owners; the re-check runs the affected checks from the built pages, closes each finding on new evidence with its path, and never takes the fixer's word [studio rule]. The final pass before release re-runs the per-page table on the release candidate.

## Worked examples

### Saltmarsh House, phase 12 (fictional)

Per-page table over six templates plus the 404. Findings: the journal article template missing `Article` structured data (major, owner frontend-developer); the og:image of the rooms page pointing at a 404 (major, the imagery spec's social crop never exported); trailing-slash twins on two URLs, fixed with canonicals per the URL plan (minor). Owner's list: Search Console, the old domain's redirects. No ranking words anywhere in the report.

### Tallyboard, a migration (fictional)

The old site's URL map (87 URLs) audited against the redirects as built: three 404 where the plan said 301 (blockers, owner frontend-developer), one redirect chain of two hops (minor), the sitemap listing two URLs that redirect (minor). The hreflang alternates for the two-language docs checked against the sitemap's alternates and the pages' tags; one mismatched pair found and fixed. Re-check on the new build closed all five with paths.

## Quality criteria

- Every indexable template audited; the sample stated where a large site was sampled.
- Titles, descriptions, canonicals, h1 order, alt coverage and cards: each quoted per page from the built HTML.
- robots.txt, sitemap.xml, status codes, redirects, duplicates and crawl depth each checked with evidence paths.
- Structured data validated with the official validator's output path, and claims only what the page shows.
- The no-JavaScript fetch holds the page's meaning; otherwise it is a finding.
- The owner's outside-the-build list is explicit; nothing was done by the auditor without approval.
- No ranking promises, no traffic projections, no keyword advice anywhere in the report.

## Common failure modes

| Failure | Correction |
| :- | :- |
| "Optimised for rankings" in any sentence | Delete it; report legibility, not predictions |
| Structured data claiming what the page does not show | Only visible facts; validators catch less than honesty does |
| A 404 page returning 200 | The status code check; a soft 404 hides dead ends from everyone |
| Metadata read from source, not the build | Read the served HTML; frameworks transform en route |
| An og:image nobody fetched | Fetch it and look; a 404 card is a silent failure |
| Keyword advice drifting in | Out of scope; flag the owner; the report stays technical |

## Final verification checklist

- [ ] Scope and sample stated; languages and markets from the brief.
- [ ] Per-page table complete from the built HTML; framework conventions checked against current docs.
- [ ] Social cards fetched and looked at; wrong or missing images are findings.
- [ ] robots.txt, sitemap, status codes, redirects, duplicates, crawl depth: each with evidence.
- [ ] Structured data validated and honest; the validator output path quoted.
- [ ] The no-JavaScript fetch checked on every template.
- [ ] The owner's list explicit; nothing done without approval.
- [ ] Re-check closes findings on new evidence; no ranking promises anywhere.

## Reference files

- `references/metadata-and-social.md`: read when checking pages and cards. Title and description rules, canonicals, Open Graph and Twitter tags, hreflang, framework metadata conventions honestly framed.
- `references/crawl-and-structure.md`: read when checking the site-wide plumbing. robots.txt, sitemaps, status codes, redirects, duplicates, crawl depth, the no-JavaScript fetch, internal linking.
- `references/structured-data.md`: read when writing or checking JSON-LD. The standard types and when each is honest, required properties, validation, the spam line.
