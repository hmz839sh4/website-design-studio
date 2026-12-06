# Index pages

Read when designing issue, category, author or list pages (Method step 6). The index's job is to move a reader from many titles to the right one; it is a reading page, not a landing page.

## The teaser

The unit of every index: image (when the content has one), kicker, title, standfirst or dek, date, reading time. Rules:

- Title at subhead step, one or two lines at 375; a teaser title that wraps three lines is an article title doing teaser work.
- Standfirst one sentence, truncated honestly with an ellipsis where the system truncates; never mid-word.
- The teaser is one link region (title and image both), with the title as the accessible name and everything else plain text [WCAG 2.4.4 territory; the built result is audited by accessibility-audit].
- Image at the article's lead crop, one aspect ratio across the index (the crop rules are photography-and-imagery's).

## Patterns

| Pattern | Use | Notes |
| :- | :- | :- |
| Lead plus list | A magazine or journal home | First teaser at double width and larger type; the lead is an editorial choice, stated in the file |
| Even grid | Category and tag pages | Two up at 768, three up at 1440; no lead |
| Grouped list | Documentation, changelogs, archives | Group headings by month, product area or series; title and standfirst only, no images |
| Mixed stream | A home that blends article types | Type labels on every teaser; capped at three types before it reads as noise [studio opinion] |

The lead decision is made per issue (per week, per release), by the editor or the Creative Director, and recorded; a mechanically newest-first lead is a decision too, so name it.

## Pagination and loading

Decided with the frontend-developer, but the design states the contract:

- Under about 30 items: no pagination needed; group and be done.
- Above: numbered pagination when readers return to positions (documentation), "load more" or infinite scroll when they skim (magazines). Infinite scroll never carries a footer as its only navigation: provide a way back to the top [convention].
- Every pattern states its empty state (a written message, not a blank grid) and its loading state (skeleton teasers that hold the layout, per micro-interactions).

## Index page furniture

- A page header: the index's name and one line of intent ("Field notes from the house and its coast"), not a marketing hero.
- Filters (category, author, date) as compact controls above the list, counted ("Rooms (12)"), never a wall of chips; the count is real or absent.
- Search lives here only when the brief asks; it is a component, and its spec belongs to component-architecture.
- The footer is the site's, unchanged.

## Reading comfort checks for indexes

At 375: one teaser per row, no horizontal clipping of standfirsts, the filter row scrolls horizontally as one control (with keyboard access to the off-screen options, flagged for accessibility-audit). At 1440: the grid holds the gutter from `graphic-language.md`, and no teaser's image is wider than its own column. At 1920 the grid stops at the max content width; the index never stretches teasers to the screen edge [studio opinion].
