# Structure of competitor-analysis.md

Read this when writing `projects/<slug>/02-research/competitor-analysis.md`. It gives the section order, what each section must contain, and a filled example of each kind of section. The example is a fictional B2B analytics client; every company name is invented and every figure only shows the format.

## Section order

```markdown
# Competitor analysis: <project name>

Date: <date>. Author: ux-researcher. Sites visited: <first date> to <last date>, at 375 and 1440.
Screenshots are held in the reference library and are not reproduced here.

## 1. Summary
## 2. The buyer's choice
## 3. The set
## 4. Comparison table
## 5. Teardowns
## 6. Performance comparison (only if run)
## 7. Positioning map
## 8. Pattern inventory
## 9. Refuse-to-imitate list
## 10. Opportunities
## 11. Limits
## 12. Handoffs
```

The summary comes first because it is all some readers will read. The teardowns sit in the middle as the audit trail.

## 1. Summary

Five lines at most: the cluster, the gap, the conventions to keep, the cliche to refuse, the recommended move.

```markdown
- Three of four direct competitors sell through a demo form and show claims in place of the product.
- The one self-serve competitor leads on proof, but our client cannot go self-serve (implementation is assisted).
- Open position: sales-assisted with everything shown. Conditional on the client publishing pricing logic.
- Keep: Pricing and Docs in the main navigation; a security page linked from the footer and from pricing.
- Refuse: the dark gradient hero with a tilted dashboard (3 of 4 direct).
```

## 2. The buyer's choice

One sentence, then the alternatives that are not websites.

```markdown
A finance or operations lead at a 200 to 2,000 person company, asked to replace spreadsheet reporting,
is choosing which three vendors to put in front of procurement.
Alternatives outside the set: keep the spreadsheets; ask the data team to build it; extend the existing BI tool.
Evidence: research-findings F-2 (C), F-6 (D).
```

## 3. The set

```markdown
| Site | Type | Why included | How found | Visited | Reference entry |
| :- | :- | :- | :- | :- | :- |
| Gridmoth | Direct | Named in 4 of the client's last 9 lost deals | Client's sales notes | 2 Dec | references/saas/gridmoth/reference.md |
| Tallyhawk | Direct | Top result for the buyer query "finance reporting tool" | Search, not named by client | 2 Dec | references/saas/tallyhawk/reference.md |
| Quantaforge | Direct | Same price band, same sector focus | Review-site category page | 3 Dec | references/saas/quantaforge/reference.md |
| Vellum BI | Direct | Incumbent in two of the client's accounts | Client | 3 Dec | references/saas/vellum-bi/reference.md |
| Ledgerloom Templates | Indirect | Spreadsheet templates: what buyers do instead | Buyer forum threads | 3 Dec | references/saas/ledgerloom/reference.md |
| Paperkite | Aspirational | Developer platform the client's founders admire for clarity | Brief | 4 Dec | references/saas/paperkite/reference.md |
| Fenwater Observatory | Out of category | Public data institute: makes dense figures credible to non-experts | Chosen for the problem "earning trust in numbers" | 4 Dec | references/editorial/fenwater/reference.md |
```

Rules: at least one direct competitor the client did not name; the reason and the route to finding it for every site; the out-of-category site chosen for a named problem.

## 4. Comparison table

One row per dimension, one column per site, observations only. Keep cells to one line; the detail is in the teardowns.

```markdown
| Dimension | Gridmoth | Tallyhawk | Quantaforge | Fenwater Observatory |
| :- | :- | :- | :- | :- |
| Proposition | Platform claim; no user or outcome named | Names finance teams and the task | "Unified data intelligence" | States scope and limits of each dataset |
| Structure | Home, 6 solution pages, no pricing page | Home, product, pricing, customers, docs | Home, platform, resources | Topics, data, methods |
| Navigation | 5 items; one panel of 18 links | 4 items plus sign in | 6 items; two mega menus | 4 items |
| Type | One geometric sans, all weights | Grotesque with a monospace for figures | One geometric sans | Serif text, sans tables |
| Colour | Dark, purple to blue gradient | Light, one blue | Dark, teal gradient | White, black, one red for revisions |
| Imagery | Tilted dashboard render | Flat screenshots at real size | Abstract 3D shapes | Charts and tables only |
| Interaction | Animated hero; chat prompt at 5 s | None beyond hover states | Scroll-triggered counters | Sortable tables |
| Tone | Superlatives; "AI-powered" 4 times in the first screen | Plain, second person | Abstract nouns | Dry, exact, states uncertainty |
| Conversion path | Demo form, 9 fields | Email only, then product | Demo form, 7 fields | Download, no sign-up |
| Mobile, 375 | Screenshot unreadable; menu 3 levels | Screenshots swapped for crops | Horizontal overflow on pricing table | Tables scroll in a captioned container |
```

## 5. Teardowns

One block per site, using the sheet in `teardown-sheet.md`: observation, counts, verdict, then "does best", "does worst", "signature".

## 6. Performance comparison

Only when speed is part of the client's case. State the conditions, quote medians, give report paths.

```markdown
Lighthouse mobile preset, lab values, median of 3 runs each on 4 Dec, home page.
| Site | Performance score | LCP | TBT | CLS | Report |
| :- | :- | :- | :- | :- | :- |
| Gridmoth | 41 | 5.8 s | 890 ms | 0.21 | references/saas/gridmoth/screenshots/lighthouse/ |
| Tallyhawk | 88 | 2.3 s | 120 ms | 0.02 | references/saas/tallyhawk/screenshots/lighthouse/ |
These are lab measurements on one machine, not what the competitors' real visitors experience.
```

If not run, write "Not run: speed is not part of the client's proposition."

## 7. Positioning map

```markdown
Axes
- X, route to value: 0 demo form only; 1 demo plus recorded tour; 2 demo plus public pricing logic;
  3 free trial after a form; 4 use the product without talking to anyone.
- Y, shown work: 0 claims only; 1 logos; 2 named testimonials; 3 case studies with figures;
  4 real product at readable size, real figures, stated method.
Evidence for the axes: F-2 buyers ask to see the product before a call (C); F-5 procurement asks for pricing logic (C).

| Site | X | Y | Placement rests on |
| :- | :- | :- | :- |
| Gridmoth | 0 | 1 | Demo form only; 12 logos |
| Quantaforge | 1 | 1 | Demo plus video; logos |
| Vellum BI | 0 | 2 | Demo only; named quotes |
| Tallyhawk | 4 | 3 | Email-only start; 2 case studies with figures |
| Paperkite (aspirational) | 4 | 4 | Live sandbox; public changelog and method notes |
| Client today | 1 | 2 | Demo plus tour; 3 named quotes |
| Client target | 2 | 4 | Assisted, with pricing logic, real screens and method notes |

Reading: three direct competitors sit bottom left. Top right is held by self-serve products.
Middle top (assisted, but everything shown) is empty.
Test of the space: wanted (F-2, F-5, both C); empty because sales-led vendors fear exposing price;
the client can occupy it only if it agrees to publish pricing logic. Conditional.

Rejected pairs: price against feature count (correlated: a line); "enterprise-ready" against "easy" (both synonyms for good).
```

## 8. Pattern inventory

```markdown
| Pattern | Dimension | Direct | Whole set | Class | Reason | Action |
| :- | :- | :- | :- | :- | :- | :- |
| Pricing in the main navigation | Navigation | 1 of 4 | 2 of 6 | Open question | Buyers ask for it (F-5, C) though the category hides it | Treat as opportunity |
| Security page linked from footer | Structure | 4 of 4 | 5 of 6 | Keep | Procurement looks for it | Follow; also link from pricing |
| Logo strip under the hero | Proposition | 4 of 4 | 4 of 6 | Break | Logos without figures prove little | Replace with one case and its number |
| Dark gradient with tilted dashboard | Imagery | 3 of 4 | 3 of 6 | Break | Product unreadable; interchangeable | Refuse |
| "AI-powered" in the headline | Tone | 3 of 4 | 3 of 6 | Break | Names no user or outcome | Refuse |
```

## 9. Refuse-to-imitate list

```markdown
| Refuse | Whose | Why | Principle we may take |
| :- | :- | :- | :- |
| Question-as-headline construction | Tallyhawk | Their signature voice | Name the buyer and the task in the first line |
| Live sandbox framed as a terminal | Paperkite | Their signature interaction | Let people see real output before a conversation |
| Red revision marks beside charts | Fenwater Observatory | Their visual device | State what a number covers and when it last changed |
| Dark gradient with tilted dashboard | Category cliche | Interchangeable; on the studio's Avoid table | Show real screens flat, at readable size |
```

## 10. Opportunities

```markdown
1. Gap: no sales-led competitor shows real product or pricing logic (0 of 3). Buyers ask for both (F-2, F-5: C).
   Position: the assisted vendor with nothing hidden.
   Requires: the client's agreement to publish pricing logic; real, readable screens; method notes.
   Risk: without pricing logic the claim is hollow. Conditional; raised with the brand strategist.
2. Gap: every direct site addresses "teams"; only one names finance (1 of 4).
   Position: built for finance and operations leads.
   Requires: case studies from that role. The client has three.
```

## 11. Limits

State: dates of the visits; pages and widths covered; anything behind a login that was not seen; that widths were emulated in a desktop browser; that verdicts are judgement; that nothing is known about competitors' results.

## 12. Handoffs

```markdown
- premium-brand-design: sections 7 and 10 (the move, and its conditions).
- art-direction and visual-critique: section 9 (refuse list).
- information-architecture: section 8 keeps; navigation labels across the set (section 4).
- conversion-rate-design: conversion path observations (sections 4 and 5).
```

Also add a line for every captured entry to `projects/<slug>/02-research/references.md`, with the principle taken and what must not be copied, and append the handoff note to `PROJECT.md` with these file paths.
