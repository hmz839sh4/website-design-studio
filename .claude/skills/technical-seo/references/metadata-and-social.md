# Metadata and social

Read when checking pages' metadata and social cards (Method steps 2 to 3).

## Titles

- Unique per page, descriptive, front-loaded with the page's actual subject; the brand can trail after a separator [convention].
- Under about 60 characters before truncation risk in the common result display [convention, a display guideline, not a rule engines enforce].
- The home page's title names the site and its one-line offer; a template's title interpolates the page's own name ("Walled Garden Room | Saltmarsh House").
- Never the site name alone on every page; never "Home", never a template default left in the build.

## Descriptions

- Present, honest, unique where the pages differ, under about 155 characters [convention].
- A description is a promise in a sentence: what the page holds, written from the page, not from the brand deck. The audit compares it with the page's first viewport [studio opinion].
- Missing is a minor finding; present but describing a different page is a major one.

## Canonical

- Absolute, self-referencing on the canonical version of a page [established, the long-standing convention].
- The URL plan's pattern is the law: a canonical that disagrees with `sitemap.md`'s patterns is a finding against the plan's owner, not the page's.
- Parameter or twin pages point their canonicals at the canonical version, or the twins are redirected; leaving both indexed and uncanaled is the duplicate finding in `crawl-and-structure.md`.

## hreflang

Only where the brief has languages or markets [studio rule: no speculative machinery]:

- Each language version declares its own URL and its siblings', including itself, with `x-default` for the unspecified visitor [established, the standard usage].
- The tags agree with the sitemap's alternates, and both agree with what is actually served: a declared URL that 404s is a blocker.
- A machine-translated page with its own URL but no human review is flagged to the owner as a content decision, not an SEO fix.

## Open Graph and cards

Per page, from the served HTML, and the image fetched and looked at:

| Tag | Check |
| :- | :- |
| `og:title`, `og:description` | Present; may differ from the meta title (the card sells the click to a social reader, not a crawler) |
| `og:image` | Present, fetchable, the right crop: 1200 by 630 is the common default that survives most platforms [convention]; the imagery spec's social crop is the source |
| `og:url` | The canonical URL |
| `og:type` | `website` or `article` per template |
| Twitter card tags | Where the brief cares about the platform; `summary_large_image` for the hero crops |

The fetch-and-look rule [studio rule]: an og:image that 404s, or serves a crop with the subject's head cut off, is a finding with the fetched URL as evidence. Social platforms cache: after a fix, the re-check notes the cache and the owner's re-validation step, rather than claiming the card is instantly corrected everywhere.

## Framework metadata, honestly framed

Where the stack is Next.js, metadata is generated through its metadata conventions; Astro and others have their own. The audit's rule: read the served HTML, and when a fix lands in framework code, check the installed version's official docs for the exact API [studio rule, the currency rule; no API is written from memory]. The framework's conventions decide the how; this audit decides the what: unique, honest, canonical, carded, on every template.
