---
name: landing-page-optimisation
description: The applied playbook for one single-purpose page: traffic source and message match, awareness-level section order, above-the-fold composition, offer, proof, objection handling, and a scored audit of an existing landing page with a prioritised fix list. Use when building, fixing or auditing a landing page.
---

# Landing page optimisation

The single-purpose page, done properly: it matches the ad or email that sent the visitor, states its offer in the first screen, orders its sections by the visitor's awareness, answers objections as they arise, and asks once. Written as `05-wireframes/landing-page-audit.md` when auditing, and as decisions in the page's wireframe when building. A landing page has one job, and every section either does that job or leaves.

Four rules matter most:

1. Message match first: the page continues the sentence the ad started. A visitor who clicked "Save 20 percent on winter rates" must see those words, or the page has already lost them [convention, message match].
2. One page, one goal, one primary action. A landing page with a navigation bar, three offers and a blog is a home page wearing a costume [studio opinion].
3. Section order follows the visitor's awareness level, not the client's org chart or a template [convention, the awareness ladder].
4. The audit scores what a real visitor experiences at 375 and at 1440, with evidence, and its fixes are ranked by expected return against effort.

## Responsibility

Owns the applied playbook for one single-purpose page: traffic source and message match, awareness-level section order, above-the-fold composition, the offer statement, proof and objection placement, and the scored audit with a prioritised fix list.

Not this skill: persuasion principles across a whole site or funnel (conversion-rate-design; this skill applies them to one page and links back); the page's story craft and headline writing beyond the offer statement (visual-storytelling); page speed measurement (performance-audit); the built page's visual defects (visual-qa) and accessibility (accessibility-audit); experiment design (conversion-rate-design's reference, used here unchanged).

Why single pages work as they do: `design-knowledge/10-conversion-design.md`.

## When to use

- A campaign needs a new landing page: build from the playbook.
- An existing landing page underperforms: run the scored audit.
- The ad or email changes: re-check message match before anything else.
- A client asks "why doesn't our landing page convert?": the audit answers with evidence.

## When not to use

- The page is one node of a site funnel, not a campaign destination: conversion-rate-design.
- The problem is traffic quality or the ad itself: flag it to the owner; the page cannot fix the ad.
- The complaint is about speed, layout defects or accessibility: the matching skill owns the fix; this audit may find them and routes them.

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): the traffic source and its actual wording (the ad copy, the email, the QR context; if none exists yet, the campaign plan), the one goal defined in business terms, and the client's real numbers (visitors, conversions) when auditing an existing page.

Produces:

- When auditing: `05-wireframes/landing-page-audit.md`: the scorecard with evidence, the objection matrix, and the prioritised fix list with owners.
- When building: the decisions recorded in the page's wireframe (message match block, awareness level and section order, above-the-fold spec) rather than a separate file, unless the owner wants the audit shape kept.
- Requests per owner in `PROJECT.md` for anything the fixes need from others.

## Method

### 1. Fix the source and the goal

Name the traffic source and copy its exact wording into the file. If there are several sources with different promises, there are several landing pages, or one page whose hero holds the common promise and the ad appends its own detail; decide which, and record it. State the goal as one measurable action. Done when the page's single sentence exists: "People who clicked <source wording> come here to <goal>."

### 2. Place the visitor on the awareness ladder

Five rungs [convention, Schwartz's awareness levels]: unaware, problem aware, solution aware, product aware, most aware. Cold traffic (a display ad, a podcast read) sits low and needs the problem named before the offer; search and retargeting sit high and can open with the offer. The level decides the section order, and the decision is written down with the source as its evidence.

### 3. Match the message

The ad's promise appears in the page's first screen in the same words the visitor clicked. Rules in `references/message-match-and-awareness.md`: echo the ad's headline promise, keep its specifics (the number, the deadline, the noun), never swap to brand voice mid-promise. Message mismatch is checked before any other finding, because nothing downstream survives it [convention].

### 4. Compose the above-the-fold

At 375 and at 1440, the first screen holds: the offer statement (headline plus one line), one primary action, and the proof that buys the next scroll (a rating, a client row, a guarantee). No navigation to elsewhere [studio opinion]; the logo stays. The composition rules in `references/above-the-fold.md`: the headline is read before anything else, so its position, size and measure come from typography and the story, and the button is below the fold on a phone only when the offer statement earns the scroll; if it does not, the statement is rewritten, not the layout [studio opinion].

### 5. Order the sections by awareness

The default spine, adjusted per rung (table in `references/message-match-and-awareness.md`): offer, why-us (the one difference, not five), proof, how it works, objections, the ask repeated with what happens next. Each section answers the question the visitor holds at that point; a section that answers a question the visitor has not asked yet is a section out of order, and the audit flags it.

### 6. Build the objection matrix

List the real reasons a visitor does not act (price, trust, timing, effort, fit, "what happens after I click?"), each with its evidence from the client's sales questions, support tickets, reviews or the personas. Per objection: the answer, and the exact section and position where the answer sits. An objection with no answer in the matrix is either answered by the offer itself or it is a leak recorded in the fix list [studio opinion].

### 7. Specify the ask

One primary action per page, repeated after the sections that justify it. Its label states the outcome ("Start the 14-day trial", "Book the viewing"); what happens next sits beside it, in the client's committed words. Any secondary action (a download, a chat) is visually and positionally subordinate, and the page names it in the file so wireframing cannot promote it by accident.

### 8. Score the audit (existing pages)

The rubric in `references/audit-playbook.md`, 100 points across message match, offer clarity, section order and awareness, proof, objections, the ask, and mobile composition. Every score carries its evidence: the screenshot, the wording quoted, the measurement. Scored from the real page in a real browser at 375 and 1440 (screenshots through `node tools/qa/screenshots.mjs` or the Playwright MCP server), never from memory or a PDF export.

### 9. Write the prioritised fix list

Every finding becomes a fix with: what to change, the evidence, the owner, and a return-versus-effort rank (high return low effort first). Rules in `references/audit-playbook.md`. Findings owned by other skills (speed, contrast, overflow) are routed with a request line in `PROJECT.md`, not fixed here. The list is capped at what the page's goal justifies; a fix list of thirty items is a rebuild, and the audit says so [studio opinion].

### 10. Hand over and re-check

The audit's fixes go to their owners; when the page is rebuilt or amended, the audit re-runs and the file records the before and after scores side by side. An audit is never finished by the fixes being agreed; it is finished by the re-score [studio opinion].

## Worked examples

### Saltmarsh House winter campaign (fictional)

Source: an email, "Winter stays from £140 a night, coastal walks from the door". Awareness: product aware (past guests and list subscribers). Message match: the first screen repeats the email's promise verbatim, then the price per night with its terms. Spine: offer, proof (two attributed guest reviews naming winter), the winter guide, objection "is the house open in winter?" answered with the opening dates, the ask (enquiry with dates pre-filled). Audit of the previous version: 61 of 100, the largest loss 20 points for message mismatch (the ad said "from £140", the page said "seasonal rates"); fixed and re-scored at 84.

### Tallyboard integration feature page (fictional)

Source: search and a retargeted ad, "Tallyboard syncs with your existing spreadsheet". Awareness: solution aware. Message match holds; the first screen shows the real sync interface capture (the design philosophy's real-product rule), the one difference (two-way sync, no rebuild), and the ask (start trial, no card, 14 days, last-day behaviour stated). Objection matrix: four objections from support tickets, each with its section. Audit: 88 of 100; the two fixes are a slow LCP image (routed to performance-audit) and a repeated ask after the how-it-works section.

## Quality criteria

- The source's exact wording is quoted in the file; the first screen matches it.
- The awareness level is stated with the source as evidence, and the spine follows it.
- The above-the-fold holds offer, one action and one proof, at both 375 and 1440.
- Every objection has an answer with its position; unplaced objections are recorded as leaks.
- The audit's scores each carry evidence; the total is arithmetic from the rubric, not a feeling.
- The fix list is ranked by return against effort, with owners and routes for other skills' findings.
- A re-audit exists after fixes, or the file says when it will run.

## Common failure modes

| Failure | Correction |
| :- | :- |
| Brand voice replacing the ad's promise in the first screen | Message match rule; the promise keeps the ad's words |
| A nav bar and a blog on the campaign page | One page one goal; strip the exits |
| A template's section order on cold traffic | Awareness ladder decides the order; problem before offer |
| A score given from a PDF or memory | Scored in a real browser at both widths, screenshots as evidence |
| Thirty fixes, no ranking | Rank by return against effort; a list of thirty is a rebuild |
| A "Most popular" badge with no data | conversion-rate-design's pricing rules apply here too |
| Findings from other skills fixed in place | Route them: speed to performance-audit, contrast to colour or audit |

## Final verification checklist

- [ ] Source and its wording quoted; goal is one measurable action.
- [ ] Awareness level stated with evidence; spine ordered from the table.
- [ ] Above-the-fold spec'd at 375 and 1440; one primary action only.
- [ ] Objection matrix complete; each answer placed or recorded as a leak.
- [ ] Audit scored from the real page with evidence per score, both widths.
- [ ] Fix list ranked, owned, routed; nothing outside this skill's scope fixed here.
- [ ] Re-audit planned or run; before and after scores recorded.
- [ ] `landing-page-audit.md` (or the wireframe's decision block) committed; requests logged.

## Reference files

- `references/message-match-and-awareness.md`: read when fixing the source match or the section order. Message match rules, the awareness ladder, the spine table per rung.
- `references/above-the-fold.md`: read when composing the first screen. Offer statement, proof, the ask, mobile composition, what never appears.
- `references/audit-playbook.md`: read when auditing an existing page. The 100-point rubric with evidence rules, the objection matrix form, the prioritised fix list.
