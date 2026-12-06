# Concept templates

Read this before writing `concepts.md` or `art-direction.md` in `projects/<slug>/03-creative-direction/`. It holds the exact structure of both files and the rules for turning a stance into something another person can execute. Replace every bracketed prompt.

## 1. Structure of concepts.md

```markdown
# Concepts: [project]

| Field | Value |
| :- | :- |
| Status | Draft / Presented / Decided (see PROJECT.md, Decisions, [date]) |
| Owner | art-director |
| Sources | [brief.md, brand-platform.md, competitor-analysis.md, references used] |

## 1. The fence

| # | Constraint | Source |
| :- | :- | :- |
| 1 | [brand idea] | brand-platform.md, section 5 |
| 2 | [attribute and its "looks like"] | brand-platform.md, section 6 |
| .. | [ten lines at most: primitives, bans, page job, audience, device split, asset reality, conventions to refuse] | |

## 2. Territories at a glance

| | A | B | C |
| :- | :- | :- | :- |
| Name | | | |
| One-line idea | | | |
| Leading axis | | | |
| Distance from category | close-in / adjacent / far | | |

## 3. Territory A: [name]

- **Idea:** [one line, 25 words or fewer]
- **Why it fits the platform:** [the brand idea first, then one clause per attribute]

| Reference | Kind | Principle taken | Not copied |
| :- | :- | :- | :- |
| [library path or named work] | web / print / film / object / place | [a relationship, stated without naming a surface] | [the surface we leave behind] |

- **Type stance:** [rule. Reason. One measurable constraint]
- **Colour stance:** [rule. Reason. One measurable constraint]
- **Image stance:** [rule. Reason. One measurable constraint]
- **Layout stance:** [rule. Reason. One measurable constraint]
- **Motion stance:** [rule. Reason. One measurable constraint]
- **What it never does:** [five items]
- **Proof frames:**
  - Home hero at 1440: [what is on screen in order of visual weight; where the eye lands first]
  - Home hero at 375: [what is recomposed, not what shrinks]
  - The plainest page ([name it]): [how the idea survives with no hero and no image]
  - One dense section ([name it]): [how the idea handles volume]
- **Asset and build implications:** [shoot, type licences, illustration, motion, performance risk]
- **Risks:** [two or three, each with a mitigation]
- **Originality check:** 1. [references and principles] 2. [visible differences] 3. [what it has that none of them has]

## 4. Territory B: [name]

[same format]

## 5. Territory C: [name]

[same format; omit if only two territories are justified, and say why]

## 6. Divergence

| Row | A | B | C |
| :- | :- | :- | :- |
| Leading axis | | | |
| Distance from category | | | |
| Type | | | |
| Colour | | | |
| Image | | | |
| Layout | | | |
| Motion | | | |
| Density | | | |

- Pair counts: A and B differ on [n] of 8; A and C on [n]; B and C on [n]. [Each must be 5 or more.]
- Thumbnail test: [one sentence per territory]
- Swap test: [result for each pair]
- Noun test: [the key noun of each idea]

## 7. Scoring

Weights fixed on [date], before scoring, because [what the brief makes most important].

| Criterion | Weight | A | B | C |
| :- | :- | :- | :- | :- |
| Platform fit | | [score: reason, with source] | | |
| Audience fit | | | | |
| Distinctiveness | | | | |
| Carries the content | | | | |
| Assets and build | | | | |
| Range | | | | |
| Accessibility risk | | | | |
| Longevity | | | | |
| **Weighted total (out of 5)** | 100 | | | |

Vetoes applied: [none, or which and why]

## 8. Recommendation

[The territory. Three reasons, each tied to a line of the brief. What we give up by not choosing each of the others. What new fact would change the recommendation.]

## 9. References used

[Library paths. Date the update to 02-research/references.md was requested in PROJECT.md.]
```

Weighted total: multiply each score by its weight, add them up, divide by 100.

## 2. Structure of art-direction.md

Written only after the choice is recorded. This file is the contract with every downstream role, so it contains rules, not persuasion.

```markdown
# Art direction: [project], [territory name]

| Field | Value |
| :- | :- |
| Status | Draft / Approved by Creative Director on [date] |
| Decision | PROJECT.md, Decisions, [date] |
| Owner | art-director |

## 1. The idea

- **One line:** [the idea]
- **Feeling in three words:** [words taken from, or consistent with, the platform attributes]
- **From the platform:** [brand idea and the attribute lines this expresses]
- **Leading axis:** [axis]. When two elements compete for attention, [the leading element] wins.

## 2. Stances as rules

### 2.1 Type

| Rule | Reason | Threshold or test | Right | Wrong |
| :- | :- | :- | :- | :- |
| [imperative sentence] | [attribute or idea] | [a number, a count or a yes or no check] | [one-line example] | [the tempting mistake] |

### 2.2 Colour
### 2.3 Image
### 2.4 Layout
### 2.5 Motion

[Same table under each heading. Three to six rules per stance. Motion always includes the reduced-motion behaviour.]

## 3. Signature moves

| Move | Where it appears | How often | Never |
| :- | :- | :- | :- |
| [the device that makes this site recognisable] | [template and position] | [for example once per page] | [the misuse that would cheapen it] |

[Three moves at most. More than three and none is a signature.]

## 4. Key frames

[For each frame: the viewport; what is on screen in order of visual weight; where the eye lands first, second and third; what is deliberately absent.]

- Home hero, 1440
- Home hero, 375
- A content section
- The plainest page
- A detail or product page

## 5. When in doubt

[An ordered list of five to seven priorities for cases this document does not cover. Example: "To add emphasis, enlarge the type. Never add a colour."]

## 6. Never

[The Avoid-table tells this direction is most at risk of, plus the territory's own bans. One line each, with the replacement.]

## 7. Briefs to downstream skills

| Skill | Fixed by this direction | Free to decide | Deliverable |
| :- | :- | :- | :- |
| typography-mastery | | | 04-design-system/typography.md |
| colour-theory | | | 04-design-system/colour.md |
| graphic-design | | | 04-design-system/graphic-language.md |
| photography-and-imagery | | | 04-design-system/imagery.md |
| motion-design | | | 04-design-system/motion.md |
| wireframing | | | 05-wireframes/wireframes.md |
| frontend-design | | | pages and components in site/ |

## 8. Acceptance tests

[Eight or more yes or no checks a critic can run on screenshots at 1440 and 375 without asking the art director.]

## 9. Unseen cases

| Case | Answer | Rule that gives the answer |
| :- | :- | :- |
| 404 page | | |
| Pricing or specification table | | |
| Hero at 375 | | |
| Section with no image available | | |
| Promotional banner added later | | |

## 10. Originality check

[Full answers to the three questions. For each reference, the visible differences in type, colour, layout and imagery.]

## 11. Exceptions and open questions

[Any Avoid-table tell used on purpose, with the reason, copied to PROJECT.md. Questions for the Creative Director.]
```

## 3. Turning a stance into a rule

A stance is executable when it has four parts: an imperative rule, the reason (which attribute or idea it serves), a threshold or test, and a right and wrong example. The reason matters as much as the threshold: it lets a designer extend the rule to a case you did not foresee.

| Adjective direction | Rule with threshold |
| :- | :- |
| "Bold typography" | The lead headline spans at least 80 percent of content width at every viewport. Nothing else on screen exceeds a third of its size |
| "Lots of whitespace" | At 1440 no more than one content block per viewport height. Side margins never fall below 8 percent of viewport width |
| "Minimal colour" | The accent appears at most once per viewport, and never on text smaller than 24 px |
| "Editorial imagery" | Every image has a caption. No text is set over an image. No crop tighter than head and shoulders |
| "Subtle motion" | Opacity and position only. Nothing travels more than 16 px. Nothing loops. With reduced motion, states change instantly |
| "Clean layout" | One alignment edge per section. No boxed containers; grouping is by space and rules only |
| "Premium feel" | Not a rule. Point to the signal commitments in the platform and write one rule per commitment |

Threshold vocabulary that survives handoff: share of viewport or content width; count per viewport; minimum or maximum size in px or rem; number of families, colours or columns; an aspect ratio; "always" and "never" with a named exception. The numbers in these examples are illustrations; set yours from the territory and have `typography-mastery`, `colour-theory` and `responsive-design` confirm what they imply.

## 4. Writing acceptance tests

Good tests are observable on a screenshot and have one answer.

- Good: "At 375 the lead name fills the content width and is not truncated."
- Good: "No viewport at 1440 shows more than one element in the accent colour."
- Good: "No photograph appears above the first concert listing."
- Weak: "The page feels calm." Rewrite as what produces calm: "Nothing on the page moves without user input."
- Weak: "Typography is consistent." Rewrite: "Only two families and four sizes appear in any screenshot."

Write at least one test per stance and one per signature move. The design critic uses them for criteria 1 and 2 of the quality standards (visual originality, brand consistency); they do not replace the critic's judgement.
