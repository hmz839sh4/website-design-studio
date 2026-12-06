# The audit playbook

Read when scoring an existing landing page (Method steps 6 to 9 in the skill). The audit is evidence first: every score quotes what was seen, where, at which width.

## Conditions

Record before scoring: URL, date, device and browser, the traffic source whose wording is the match standard, the page's stated goal, and the client's real numbers (visitors, conversions, period) if available. Score from the live page or the built preview in a real browser; never from a PDF, a recording or memory. Screenshots at 375 and 1440 are the file's evidence.

## The rubric, 100 points

| Area | Points | Full marks when |
| :- | -: | :- |
| Message match | 20 | The source's promise appears in the first screen, literally, with its specifics |
| Offer clarity | 15 | A stranger states the offer after five seconds; the supporting line carries the specific |
| Awareness and section order | 10 | The spine matches the source's rung; no section answers an unasked question early |
| Above-the-fold composition | 10 | Offer, one ask, one proof, logo, no exits, at both widths |
| Proof | 10 | Attributed, specific, placed where doubt arises; no dataless badges |
| Objection handling | 15 | The matrix's real objections each answered in place; none silently open |
| The ask | 10 | One primary action, outcome label, what happens next stated, repeated after conviction |
| Mobile composition | 10 | First screen at 375 earns the scroll; no horizontal clutter; the ask reachable |

Score each area with a sentence of evidence and the number. A rubric item not checkable (no source wording available) is marked "not checkable" and its points are excluded from the denominator, recorded as such; uncheckable is not the same as full marks [studio opinion].

## The objection matrix

| Objection | Evidence it is real | The answer | Where it sits |
| :- | :- | :- | :- |
| "Is the house open in winter?" | Two of the top ten support questions | Opening dates and what winter stays include | Third section, beside the winter proof |

Sources for real objections: the client's sales and support questions, reviews (theirs and competitors'), the personas' switching forces, on-site search queries. An objection with no evidence is a guess and is labelled one; a guess may still be placed, but the fix list ranks it lower.

## The prioritised fix list

Per fix:

```
L1 | Message mismatch: the ad says "from £140", the page says "seasonal rates"
    Evidence: ad copy vs first screen, screenshots lp-375-01, lp-1440-01
    Fix: headline to "Winter stays from £140 a night" with terms line beneath
    Owner: brand-strategist (copy), frontend-developer (build)
    Return vs effort: high return, low effort
```

Ranking rules:

1. Message match and offer clarity fixes come before everything; downstream sections do not matter to a visitor who already left [studio opinion].
2. High return, low effort first; low return, high effort last or dropped with the reason.
3. Findings owned elsewhere are routed, not fixed: speed to performance-audit, contrast and WCAG to accessibility-audit or colour-theory, layout defects to visual-qa. Each gets a request line in `PROJECT.md`.
4. The list holds the fixes the goal justifies. When the audit's honest conclusion is a rebuild (a score under about 40 with structural causes [studio opinion]), the file says "rebuild" and the playbook runs as a build, not a patch series.

## Re-audit

After the fixes ship, re-score with the same rubric, same source, both widths, and record before and after side by side. Areas re-scored from new screenshots, never from the memory of the old page. The audit is closed by the re-score, not by the agreement to fix.
