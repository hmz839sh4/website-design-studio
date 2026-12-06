# Research plan and findings templates

Read this when writing `02-research/research-plan.md` or `02-research/research-findings.md`, and whenever you are unsure which grade a piece of evidence deserves or how strongly to word a finding. Copy the structures, keep the headings and IDs, and fill every cell: write "none" or "not available", never leave a blank.

## 1. Structure of research-plan.md

```markdown
# Research plan: <project name>

Status: draft | accepted by the Creative Director on <date>
Researcher: ux-researcher. Brief read: <date>. Time-box: <hours or days>.

## 1. Decisions this research serves
| # | Decision | Who decides | Needed by |
| :- | :- | :- | :- |
| D-1 | <for example: what leads the home page> | <role> | <phase> |

## 2. Access position
| Source | Status | Detail |
| :- | :- | :- |
| Existing site | have / none | <URL> |
| Analytics export | have / requested <date> / unavailable | <tool, period> |
| Search query export | | |
| Site-search terms | | |
| Support inbox or enquiry log | | |
| Public reviews and forums | | <where> |
| Staff who meet customers | | <who> |
| Real users the owner or client can reach | | <how many, how recruited> |

Real users this research will reach: <n, or "none">.

## 3. Research questions
| ID | Question | Decision | If X we will; if Y we will |
| :- | :- | :- | :- |
| RQ-1 | | D-1 | |

## 4. Assumption map
| ID | Assumption, stated so it can be false | Importance 1-5 | Evidence 1-5 | Cell | Action |
| :- | :- | :- | :- | :- | :- |
| AS-1 | | | | research first / build on it / record only / park | |

## 5. Methods
| RQ or AS | Method | Source or sample | Best grade reachable | Effort | Run by |
| :- | :- | :- | :- | :- | :- |

## 6. What this research cannot tell us
- <for example: why people who never reach the site choose a competitor>

## 7. Field work requested from the owner or client
Guide: <path, or "none requested">. Sample asked for: <n>.
Cost needing owner approval (incentives, tools): <amount, or "none">.

## 8. Stop rules
Desk research stops at <time-box>, or after three sources with nothing new.
Findings due: <date>.
```

## 2. Structure of research-findings.md

```markdown
# Research findings: <project name>

Date: <date>. Researcher: ux-researcher. Plan accepted: <date>.

## 1. Summary
<Three to five sentences: what is now known, how well, and what it changes.>
Evidence profile: A <n>, B <n>, C <n>, D <n>.
Real users reached: <n, or "none: every finding about motives is C or D">.

## 2. Insights
### I-1 <short title>
- We saw: <evidence, with finding IDs and grades>
- We think it means: <interpretation>
- So the design should: <implication>
- This changes: <decision ID and what moves>
- To be surer: <cheapest upgrade>

## 3. Answers to the research questions
| RQ | Answer | Status | Findings | Grade of the answer |
| :- | :- | :- | :- | :- |
| RQ-1 | | answered / partly / unanswered | F-1, F-4 | |

## 4. Findings register
| ID | Finding | Grade | Source | Date or period | Base | RQ |
| :- | :- | :- | :- | :- | :- | :- |

## 5. Existing site
### 5.1 What works and must survive
### 5.2 Problems
| ID | Where (URL, viewport, element) | What happens | Heuristic | Severity | Evidence | Predicted impact |
| :- | :- | :- | :- | :- | :- | :- |
### 5.3 Baseline measures
<Numbers quoted from `02-research/baseline/report.md`, labelled as lab values, with the run date.>

## 6. Vocabulary
| Users say | Client says | Source | Grade |
| :- | :- | :- | :- |

## 7. Assumptions still carried
| ID | Assumption | Importance | Why unresolved | Risk if wrong | How to check, and when |
| :- | :- | :- | :- | :- | :- |

## 8. What we could not learn

## 9. Limits of this research
<Who was not reached; periods and sample sizes; single evaluator; anything not run, and why.>

## 10. Sources
| # | Title | Publisher | Date | URL and date opened | Tier | Used for |
| :- | :- | :- | :- | :- | :- | :- |

## 11. Handoffs
- `user-personas-and-journeys`: <findings to build on>
- `information-architecture`: <vocabulary, top tasks>
- `conversion-rate-design`: <objections and anxieties, with grades>
```

Order matters. The summary and insights come first because they are what the next role reads; the register is the audit trail behind them.

## 3. Grading: boundary cases

| Evidence | Grade | Reason |
| :- | :- | :- |
| An analytics export showing where a funnel loses sessions | A | Recorded behaviour of this client's users |
| Site-search terms or Search Console queries | A | People typed them; it is what they did |
| A log of customer questions kept by staff at the time | B | Users' own statements, recorded as they happened |
| Staff recollection of what customers "usually ask" | C | Second-hand and filtered by memory |
| A public review | B | First-hand; note that reviewers select themselves and skew to strong opinions |
| Twelve survey responses from a mailing list | B, thin | First-hand, small and self-selected: report counts, not percentages |
| Interview notes supplied by the owner | B | Record who ran it, when, how people were recruited |
| The owner's memory of an interview, no notes | C | Recall, not a record |
| A published study of comparable users | C | Similar people, not these people: state its sample, place and date |
| A vendor report with no stated method | D until traced; then C with the vendor's interest noted | A claim, not evidence |
| A usability problem the evaluator reproduced | Site fact; predicted impact C | The fault is verified, the effect on users is not observed |
| An axe violation or a failed WCAG criterion | Site fact against a standard | A requirement whatever users say: pass to `accessibility-audit` |
| "All competitors show prices" | Site fact about competitors; "users expect prices" is C or D | Pass detail to `competitor-analysis` |
| A statement in the brief with no data behind it | D | Belief of the client |
| Anything an AI model said about users, including a simulated interview | D | Not evidence. Trace it to a source or keep it as an assumption |

Modifiers, written after the grade:
- **thin**: a base under 100 sessions, or fewer than five people [studio opinion].
- **dated**: evidence older than 24 months [studio opinion]; behaviour and devices move.
- **corroborated**: two independent sources of different kinds agree (for example analytics and reviews). Two sources that copy each other count once.
- **single source**: only one piece of evidence supports the finding.

A finding takes the lowest grade it depends on. "Phone visitors leave because the price is hidden" joins an A (they leave) to a D (why): the finding is D until someone asks them.

## 4. Wording by grade

The verb must match the grade, so the prose cannot claim more than the evidence.

| Grade | Write | Do not write |
| :- | :- | :- |
| A | "Analytics show", "the booking records show", "site-search logs record" | "Users prefer" (behaviour does not reveal preference) |
| B | "Reviewers wrote", "survey respondents said", "customers told the owner" | "Users want" (a few people are not all users) |
| C | "Published research on [who] suggests", "staff report", "expert review predicts" | "Users struggle", "users cannot find" |
| D | "We assume", "the brief states, without data" | Any unhedged statement |

## 5. Quoting rules

- Verbatim only. Cut with [...] and never alter words to improve the point.
- Give the source for every quote: file path or URL, date, and participant ID (P1, P2) instead of a name.
- If only a paraphrase exists, write "paraphrase" beside it.
- Public reviews: quote briefly, say where it was published, omit the reviewer's name.
- No quote, no participant and no number is ever written to "illustrate" a point. If the evidence is missing, the sentence says so.

## 6. Insight test

An insight joins evidence to a design decision. Check each against these:

| Weak | Why it fails | Stronger |
| :- | :- | :- |
| "Users value trust" | True of every site; changes nothing | "Reviewers mention being put at ease by a named dentist (B). So the team page carries real portraits and first-visit detail, not a stock gallery." |
| "The home page should have a booking widget" | A solution with no evidence | "Phone sessions reach booking at half the desktop rate (A) and dates are four screens down (site fact). So dates and a from-price lead the phone layout." |
| "Most users are on mobile" | A fact with no implication | Keep it in the register and cite it from the insight it supports |

Five to nine insights is the working range [studio opinion]. More than nine usually means facts are being listed as insights; fewer than five on a full project usually means the research stayed on the surface.
