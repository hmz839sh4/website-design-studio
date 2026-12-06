# URLs and cross-linking

Read when planning the URL table (Method step 6) or writing the cross-linking rules (step 8).

## URL rules

1. Readable words a visitor could type or say: `/stay/saltmarsh-room`, not `/stay/room?id=17`.
2. Lowercase, hyphens between words, no spaces or underscores [convention].
3. One pattern per content type, recorded in the plan table:

| Type | Pattern | Example |
| :- | :- | :- |
| Section index | `/<section>` | `/stay` |
| Detail of a type | `/<section>/<slug>` | `/stay/walled-garden-room` |
| Article | `/journal/<slug>` | `/journal/coast-path` |
| Docs page | `/docs/<area>/<page>` | `/docs/budgets/sharing` |
| Utility | `/<name>` | `/contact` |

4. No dates, IDs or technical suffixes in reader-facing paths: `/journal/coast-path`, not `/journal/2026/12/03?p=217`. The slug is the identity [studio opinion].
5. Trailing slash or not, one convention, applied by the framework; www or apex, one canonical host. Both are technical-seo's to enforce and this file's to state.
6. Depth mirrors the sitemap: the URL is the tree, so a URL that disagrees with the sitemap is a bug in one of them. Shorter is better when the structure allows it [convention].

## Existing sites and redirects

- Map every old URL that has traffic or external links to its new home, one line each, before launch: `old-path -> new-path` (technical-seo turns the map into redirects).
- Merge decisions carry their redirects in the sitemap file: a page cut into another must not 404 its visitors [convention].
- A new site on a new domain still maps the old domain's key pages.

## Cross-linking rules

Written as task statements, not as a link dump:

| Rule form | Example | Serves the task |
| :- | :- | :- |
| Every detail links up to its index | Room to "all rooms" | Recover from a wrong turn |
| Every detail links across to its natural next step | Room to enquiry, with the room pre-filled | Book from interest |
| Docs pages end with related product pages | Docs sharing to Pricing | Evaluate while learning |
| Pricing links to the proof and the FAQ | Pricing to case studies | Decide with evidence |

Rules of thumb:

- Each cross-link rule names the persona task it serves; a rule with no task is decoration [studio opinion].
- Two to four cross-links per page as a pattern; a page with twelve links has no hierarchy and teaches the visitor to ignore them all [convention].
- Cross-links sit where the task ends, not scattered mid-copy: the end of a section, the foot of a page.
- Breadcrumbs: for sites with depth of three levels or more, and they follow the sitemap exactly; they are structure made visible, not a decorative path.

## What does not belong here

Canonical tags, hreflang, sitemap.xml and robots directives are technical-seo's; this file states the structure and hands over. Anchors within a page are wireframing's layout decisions. Link wording in body copy is visual-storytelling's craft; this file plans where the task-serving links exist, not how the sentence reads.
