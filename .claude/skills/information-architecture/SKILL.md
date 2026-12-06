---
name: information-architecture
description: Structures a site: content inventory and model, the sitemap, navigation systems (global, local, utility, footer), labelling, the URL plan, light card-sort and tree-test findability checks, and cross-linking. Use when planning a site's structure, naming its navigation, or fixing findability before wireframes.
---

# Information architecture

Shapes the site before any page is drawn: what content exists as types, how it is grouped and named, how a visitor moves through it, and how a URL reads, written as `05-wireframes/sitemap.md` and `05-wireframes/content-model.md`. Structure is cheaper to fix here than in code, and a beautiful page inside a broken structure stays broken.

Four rules matter most:

1. Structure follows the visitor's tasks, not the client's org chart [convention; the classic IA principle]. Every group in the sitemap answers "what does someone come here to do?", and a group that answers "which department owns this?" is renamed or merged.
2. Names are chosen for the visitor: plain words, tested, no invented vocabulary. Navigation labels are promise labels; the page must keep the promise [studio opinion].
3. Seven or fewer primary items; depth of three or fewer clicks to any page from the home page [convention]. Every exception is written down with its reason.
4. No structure is trusted untested: the light findability checks in this skill take an hour and catch the expensive mistakes.

## Responsibility

Owns site structure: content inventory and content model, the sitemap, navigation systems (global, local, utility, footer), labelling, the URL plan, light findability checks (card sort, tree test, first-click), and cross-linking rules.

Not this skill: page-level layout and section order (wireframing); the persuasion plan per page (conversion-rate-design); personas and journeys that feed the tasks (user-personas-and-journeys); search-engine structure details such as schema and canonical tags (technical-seo); research method in general (ux-research); the story a page tells (visual-storytelling).

Why structure works as it does: `design-knowledge/09-ux-research.md` for the evidence habits, and the journeys in `02-research/personas-and-journeys.md` for the tasks this structure serves.

## When to use

- Phase 5, once research and personas exist and before wireframes: write both files.
- A new section or content type enters an existing site.
- Findability complaints, or analytics showing pogo-sticking (visitors returning to a higher level to try again [convention term]).
- A migration or reorganisation of an existing site.

## When not to use

- One single-purpose landing page with no site behind it (landing-page-optimisation).
- The page's layout once the structure is agreed (wireframing).
- SEO mechanics (technical-seo); keyword research is out of scope for the studio and flagged to the owner.
- A restructure demanded without research: say what evidence is missing and offer the light checks first.

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): `02-research/research-findings.md` and `personas-and-journeys.md` (the tasks and questions to structure for), the brief's content ambitions (what the client wants the site to say), and any existing site's content or analytics when there is one.

Produces:

- `05-wireframes/content-model.md`: the page types, what each type contains and what makes one instance, and how types relate.
- `05-wireframes/sitemap.md`: the structure as a tree, the navigation systems with their labels, the URL plan, the cross-linking rules, and the findability evidence.
- Both are written by the ui-ux-designer and reviewed by the Creative Director before wireframes begin.

## Method

### 1. Inventory the content

List everything the site must hold: pages the brief names, content the personas' questions demand, the client's existing pages worth keeping, and utility pages (contact, legal, 404, search when warranted). Mark each item: keep, merge, cut, or rewrite. A cut item gets one line saying where its purpose went, so nothing the brief promised silently disappears. Done when every persona task and every brief ambition maps to at least one item, and every item maps to a task or a stated business reason.

### 2. Model the content types

Group the inventory into page types: a home, a room detail, a room index, a journal article, a pricing page. For each type in `content-model.md`: purpose (one sentence), primary content, required versus optional fields, and what distinguishes it from its neighbours. The model drives both wireframes and the CMS or data shape later (frontend-engineering consumes it).

### 3. Draft the structure

Group types into sections by visitor task, not by topic similarity alone. Draft the tree: home, primary sections, their children, utility and footer. Apply the numbers: seven or fewer primary items, any page reachable in three clicks or fewer [convention], each level's items mutually exclusive where possible (overlapping categories force a primary-choice decision the visitor should not have to make [convention]).

### 4. Name everything

Labelling rules in `references/navigation-and-labelling.md`: plain words over clever ones, nouns for destinations, verbs for actions, no two labels sharing a first word, no label that needs a tooltip. Write the label set for global, local, utility and footer, then run the recognition test: each label shown to someone outside the project, one question per label ("where would you click to find out how much it costs?"). An hour of this catches most naming mistakes [studio opinion].

### 5. Design the navigation systems

Four systems, in `references/navigation-and-labelling.md`: global (on every page, seven or fewer), local (within a section: side navigation, tabs, or prev and next, chosen per section's shape), utility (the quiet row: search, account, language, contact), footer (the full net: every section, legal, contact, the sitemap's second chance). Decide the mobile pattern now, not in wireframes: the global nav collapses to a menu, the local nav moves to in-page or a select, the footer stays a footer [studio opinion].

### 6. Plan the URLs

Rules in `references/urls-and-cross-linking.md`: readable words, one canonical pattern per type, hyphens, lowercase, no dates or IDs in reader-facing paths, and redirects mapped for any existing site being replaced. The URL plan is a table in `sitemap.md`: type, pattern, example.

### 7. Test findability, lightly

Protocols in `references/findability-checks.md`: a card sort (open or closed, five to eight participants, by whatever channel the project has), a tree test on the drafted sitemap (same five to eight, ten tasks drawn from the personas), and first-click checks on the label set. Run light, record honestly, and fix the structure where tasks fail. Findability is judged on the first click: visitors who start right usually finish right [convention, first-click research]. Done when every task in the tree test reaches its target with at least 70 to 80 percent success [convention threshold], or each failure has a written fix and a re-test.

### 8. Set the cross-linking rules

Where sections may link to each other and where they must: room detail to journal articles about the coast; pricing to the FAQ; the footer everywhere. In `references/urls-and-cross-linking.md`. Cross-links are task-completion, not decoration; each rule names the task it serves.

### 9. Write the files and hand over

`sitemap.md`: the tree (a text outline or a linked list), the four navigation systems with labels, the URL plan table, the cross-linking rules, the findability evidence. `content-model.md`: the types with fields and relationships. Hand both to wireframing; wireframes consume them as their frame of reference. Changes after this point go through both files first, so the structure stays the single source of truth.

## Worked examples

### Saltmarsh House (fictional)

Eleven rooms collapse into one type: "room detail". Structure: Stay (rooms index, each room), Journal (index, article), The House (story, weddings, dining), Contact (enquiry, finding). Global labels: Stay, The House, Journal, Contact; four items, tested with six participants over a shared document; "Accommodation" was renamed "Stay" after two of six hesitated on the first click. URLs: `/stay/<room>`, `/journal/<article-slug>`, no dates. Tree test: nine tasks, the weakest ("find a room with a sea view") at 70 percent, fixed by adding "sea view" as a filter label on the rooms index, re-tested at 90.

### Tallyboard (fictional)

A product site behind one global nav: Product, Pricing, Docs, Changelog, Blog. Local navigation inside Docs by product area (tree-tested at 85 percent plus across ten tasks). URL patterns: `/docs/<area>/<page>`, `/changelog/<release>`, `/blog/<slug>`. Cross-linking rule: every Docs page ends with the two most relevant product pages, chosen by task, not by the newest release.

## Quality criteria

- Every persona task maps to content; every content item maps to a task or a stated business reason.
- Seven or fewer global items; three or fewer clicks anywhere; exceptions written with reasons.
- The label set passed a recognition test outside the project team.
- A tree test was run, its weakest tasks fixed and re-tested, and the numbers are in the file.
- URL patterns are one per type, readable, with redirects mapped for existing sites.
- Both files say who reviewed them and when, before wireframes began.

## Common failure modes

| Failure | Correction |
| :- | :- |
| Structure mirrors the org chart | Regroup by visitor task; merge or rename the department groupings |
| Labels only the client understands | The recognition test, run outside the project |
| Overlapping primary categories | Make them mutually exclusive or make one the canonical home and cross-link |
| Depth added to dodge a naming problem | Fix the label; depth hides the problem and charges the visitor |
| Sitemap drawn, never tested | The light checks are the skill's gate: an hour, five to eight people |
| URLs with IDs, dates or mixed patterns | One pattern per type, from the table |

## Final verification checklist

- [ ] Inventory complete; every task and every brief ambition mapped both ways.
- [ ] Content model written: types, fields, relationships.
- [ ] Global nav seven or fewer; deepest page three or fewer clicks; exceptions justified.
- [ ] Labels tested outside the team; hesitations recorded and fixed.
- [ ] Navigation systems specified per level, including the mobile pattern.
- [ ] URL plan table complete; redirects mapped for existing content.
- [ ] Tree test run, weakest tasks at 70 percent or better after fixes, evidence in the file.
- [ ] Cross-linking rules written, each naming its task.
- [ ] `sitemap.md` and `content-model.md` committed and handed to wireframing.

## Reference files

- `references/navigation-and-labelling.md`: read when naming or designing navigation. The four systems, labelling rules, the recognition test, mobile patterns.
- `references/urls-and-cross-linking.md`: read when planning URLs or cross-links. URL patterns per type, redirects, cross-linking by task.
- `references/findability-checks.md`: read before trusting any structure. Light card sort, tree test and first-click protocols, thresholds, recording honestly.
