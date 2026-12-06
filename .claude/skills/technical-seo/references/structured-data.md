# Structured data

Read when writing or checking JSON-LD (Method step 5).

## The honesty line

Structured data describes what the page already shows [established, the search engines' own guidance]. The line, enforced:

- A rating, a review count, a price, an availability, an event date: claimed in markup only when visible on the page.
- `Organization` on the home or about page because the page is about the organisation; `LocalBusiness` with the real address and hours because the page shows them.
- Marking up a page as an `Article` when it is a marketing page, or a `Product` with no offer, is the spam category, and the search engines' own documentation says the consequence is a penalty [established, their stated policy]. The studio's rule is narrower than theirs: only visible facts, always.

## The standard types, and when each is honest

| Type | On | Honest when |
| :- | :- | :- |
| `Organization` | Home, about | Name, logo, sameAs links to the brand's real profiles |
| `LocalBusiness` (and its variants: `Hotel`, `Restaurant`) | The place's page(s) | Real address, real hours, the price range as the page shows it |
| `Article` or `BlogPosting` | Journal articles | Headline, dates, author as the page displays them |
| `Product` with `Offer` | Product pages | A price truly shown, availability truly stated, the currency's code |
| `BreadcrumbList` | Pages with a real breadcrumb | The breadcrumb as rendered, matching the visible one |
| `FAQPage` | A genuine FAQ | Questions and answers as the page displays them; not invented for markup's sake |
| `WebSite` with `SearchAction` | Sites with a real search | The search URL pattern actually works |

Required properties per type are defined by the current official documentation (schema.org and the search engines' own structured data docs); check them at use rather than from memory [studio rule, the currency rule].

## Validation

- Validate with the current official validator (the search engines' Rich Results test and schema.org's validator both work), and record the output path in the report.
- A validator passing is necessary, not sufficient: it checks syntax and known-required properties, not honesty. The auditor's read of the page against the markup is the honesty check, and no tool does it [studio rule].
- Errors are findings; warnings are read: some are noise, some are a missing property that costs the rich result its eligibility.

## Implementation habits

- JSON-LD in the page (a script block or the framework's structured-data helpers); the served HTML is checked, per the no-JavaScript fetch rule.
- One coherent block per page beats five overlapping fragments; where the page is genuinely two things (an article about a place), both types can coexist, each honest.
- The generated markup is part of the template: a template's markup interpolates the page's real values; hand-written markup per page is a maintenance trap [studio opinion].
- The markup's URLs are absolute, matching the canonical.

## The spam line, restated as a refusal

A client asks for five stars in the results. The answer: the studio marks up real ratings on real reviews, and refuses invented ones [studio rule]. The refusal is written into the audit when the request arrives, with the alternative offered, so the refusal itself is on record.
