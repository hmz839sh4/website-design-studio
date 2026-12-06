# Crawl and structure

Read when checking the site-wide plumbing (Method step 4) and rendering (step 6).

## robots.txt

- Present, reachable at `/robots.txt`, and honest: it blocks what should not be indexed (staging surfaces, internal tools) and blocks nothing the sitemap lists [established contradiction: a URL in both files is a finding].
- No crawl-delay theatre and no wildcards hoping for magic: the file is a gate, not a strategy [studio opinion].
- The sitemap's URL is declared in it [convention].

## sitemap.xml

- Every indexable URL, and no URL that redirects, 404s, is noindexed or is canonicalised away [established hygiene].
- `lastmod` honest: the date the content actually changed; a fabricated lastmod trains crawlers to distrust it [convention].
- Alternates for each language where hreflang applies, matching the pages' own declarations exactly.
- Generated, not hand-maintained: a build step or the framework's route-aware generation; a hand-edited sitemap is a drift finding waiting [studio opinion].

## Status codes

- The 404 page returns 404 (and the 410 where content is gone for good) [established, the long-standing convention].
- No soft 404s: a "page not found" served with a 200 hides dead ends from crawlers and analytics alike.
- Redirects are single-hop 301s (302 only for genuinely temporary moves), with the redirect map from `sitemap.md` honoured end to end; chains and loops are findings with the hops listed.

## Duplicate content

- Trailing-slash and www/apex twins: one canonical form, the other redirected or canonicalised [convention].
- Parameter twins (sort, filter) canonicalised to the clean URL.
- Near-duplicate templates (two pages with the same content and different URLs) are flagged to the owner as a content problem wearing a technical hat [studio opinion].

## Crawl depth and internal linking

- Any indexable page reachable within a few clicks of the home page, cross-checked against information-architecture's three-click rule; an orphan page (in the sitemap, unlinked from anywhere) is a finding for the sitemap or the nav [established concern, the orphan problem].
- Descriptive link text audit per page (no "click here", no bare URLs as anchor text) [established usability and SEO overlap; accessibility-audit reads the same markup from its own side].
- The footer's links actually resolve; a footer sitemap that lies about the site is worse than none.

## Rendering: the no-JavaScript fetch

The studio's stacks server-render or statically render marketing pages for many reasons; the SEO reason is the check:

1. Fetch the page without executing scripts (a plain fetch of the URL).
2. The initial HTML holds: the page's title and headings, its primary text content, its links, its images with alt attributes.
3. A page whose meaning appears only after script execution is a finding for the frontend-developer (the rendering strategy is frontend-engineering's decision; the audit reports the legibility consequence).

Hydration adding behaviour on top of complete HTML is correct; hydration delivering the content is a structural finding, and it will also be an accessibility finding (a screen reader's first pass, like a crawler's, reads what is served) [studio opinion, cross-checked with accessibility-audit rather than duplicated].

## The evidence habit

Every check quotes what was fetched: the robots.txt path or its absence, the sitemap's URL count against the sitemap's plan, the status code observed per tested URL, the fetch's content summary. Coverage stated (which URLs were tested) before findings, so the reader knows the sample [studio rule].
