# Brand platform template

Read this when you start or restructure `projects/<slug>/03-creative-direction/brand-platform.md`. It is the exact structure of that file. Keep the headings and their order, replace every bracketed prompt, and delete nothing except the prompts themselves.

## How to use it

- Fill sections 2 to 10 in order. Write section 1 last.
- Square brackets are prompts. A bracket left in the file means the section is unfinished.
- Sections 3, 5, 6, 8 and 9 are never cut, however small the project. Sections 2, 4, 7 and 10 may be short. Sections 11 and 12 may be one line each.
- Length: the finished platform should fit in about four screens, tables included [studio opinion]. If it is longer, the team will not use it.

## Who reads which section

| Reader | Sections they work from | What they do with it |
| :- | :- | :- |
| Art director | 5, 6, 8, 9 | Builds territories inside the primitives; uses "rules out" and the bans as the fence |
| Visual designer | 6 (looks like), 8 | Specifies type, colour and imagery within Must and Must not |
| Whoever writes narrative.md | 3, 4, 7, 10 | Takes the tension, the reasons to believe, the voice and the proof |
| UI/UX designer | 3, 7 (tone chart) | Uses the reader's state per context for microcopy and form tone |
| Design critic | 6, 9 | Scores "brand consistency" against attributes and signal commitments |

## The template

```markdown
# Brand platform: [client name]

| Field | Value |
| :- | :- |
| Status | Draft / In review / Approved by Creative Director on [date] |
| Version | [0.1] |
| Owner | brand-strategist |
| Sources read | [brief.md, research-findings.md, competitor-analysis.md, personas-and-journeys.md, client guidelines] |

## 1. Summary

[Write last. 150 words or fewer. Someone who reads only this can brief a designer.]

- **Model:** [luxury / premium / premium feel at mainstream price]
- **Brand idea:** [two to five words]
- **Positioning:** [one sentence]
- **Attributes:** [three words, the opposing pair marked]
- **We refuse:** [the one refusal that costs the client something]

## 2. Model and context

- **Model and reason:** [where the value rests: maker and rarity, provable superiority, or care and clarity]
- **Business goal of the site:** [quoted from brief.md]
- **Category conventions:** [three lines; link competitor-analysis.md, do not restate it]
- **Fixed assets:** [name, existing mark, legal lines, any colour or type the client will not change]

### Evidence table

| # | Claim | Type | Source |
| :- | :- | :- | :- |
| 1 | [claim about audience, category or product] | E / C / A | [file and heading, quote, or "client call, date"] |

[E is evidence in 02-research. C is a client assertion, unchecked. A is an assumption. The positioning may rest on one A at most.]

## 3. Audience and tension

- **Primary audience:** [who, in what situation, what they believe on arrival. Two sentences. Link the persona.]
- **Tension:** They want [X], but [Y].

| Test | Result | Evidence |
| :- | :- | :- |
| About them | pass / fail | [the sentence contains no brand or product name] |
| True twice | | [source for each half] |
| Costly | | [what it costs them] |
| Category-blind | | [who ignores it or makes it worse] |
| Ours to resolve | | [the fact about the client that resolves it, with proof ID] |

- **Candidates rejected:** [two lines, each with the test it failed]
- **Secondary audience:** [one line, and the one place its needs differ]

## 4. Positioning

- **Statement:** [premium form or luxury form]
- **Frame of reference:** [the category in the buyer's own words. Omit for luxury]
- **Difference:** [one]
- **Reasons to believe:** [three at most, each with its proof ID]
- **Conceded ground:** [two things a competitor owns that we will not contest]
- **Swap test:** [the competitor name tried in the statement, and why it reads false]

## 5. Brand idea

- **Idea:** [two to five words]
- **In one sentence:** [what it means, in plain words]
- **Demands:** [three things the site must do because of it]
- **Rules out:** [three things a real competitor does that we now cannot]
- **Opposite position:** [the reverse stance and who holds it]
- **Generates:** wordmark [one decision]; colour [one]; type [one]; image [one]; voice [one]

## 6. Attributes

| Attribute | Is | Is not | Looks like | Sounds like |
| :- | :- | :- | :- | :- |
| [word] | [a behaviour that makes a choice] | [the near neighbour it decays into] | [a constraint checkable on a screenshot] | ["A real sentence." Not "the counter-example"] |

- **Opposing pair:** [the two that pull against each other, and what each stops the other becoming]
- **Priority when they conflict:** [the order, with one conflict resolved as an example]

## 7. Voice and tone

### Voice principles (constant)

| Principle | Do | Do not |
| :- | :- | :- |
| [for example: say the number] | ["A sentence in voice."] | ["The tempting wrong version."] |

### Tone chart (moves with context)

Dials run 1 to 5. F: formal 1, casual 5. S: serious 1, funny 5. R: respectful 1, irreverent 5. M: matter-of-fact 1, enthusiastic 5. Pace is short, medium or long sentences.

| Context | Reader's state | F | S | R | M | Pace | Example line | Never |
| :- | :- | :- | :- | :- | :- | :- | :- | :- |
| Home hero | [curious, unconvinced] | | | | | | | |
| Product or service detail | [comparing] | | | | | | | |
| Price | [wary] | | | | | | | |
| Error or failure | [frustrated] | | | | | | | |
| Confirmation | [relieved] | | | | | | | |
| Sold out, outage or other bad news | [disappointed] | | | | | | | |

### Vocabulary

- **We say:** [ten words or phrases; give the plain meaning of any term of art]
- **We never say:** [ten, including the category's worn-out words]

### Mechanics

[Spelling variant. First or third person. How the reader is addressed. Numerals and units. Capitalisation of product names. Usual sentence length. What is never abbreviated.]

## 8. Identity primitives

[Constraints for the art director. No hex values, no typeface names, no layouts. Every Must ends with its reason in brackets: an attribute or the idea.]

### 8.1 Wordmark stance

- **Must:** [how the name behaves: size relative to content, position, what it appears beside]
- **Must not:** [devices banned, for example crest, monogram, gradient mark]
- **Free:** [what the art director may decide]

### 8.2 Colour roles

- **Must:** [roles and rough proportions: ground, text, accent; what the accent means; where colour comes from]
- **Must not:** [combinations and effects banned]
- **Free:** [hue, temperature, number of neutrals]

### 8.3 Typographic voice

- **Must:** [how type speaks: loud or quiet, how numerals are treated, how many families, what must read well at length]
- **Must not:** [costumes banned, for example script, letterspaced capitals as shorthand for elegance]
- **Free:** [classification, display scale]

### 8.4 Image stance

- **Must:** [subject, distance, light, what must be real]
- **Must not:** [subjects and treatments banned]
- **Free:** [colour or monochrome, format, surface]

### Distinctive assets

[The two or three things the brand will repeat until it is recognised without its name: a colour role, a typographic gesture, a crop, a sentence shape. Named now, designed later.]

## 9. Premium signals

### Commitments

| Signal | Where it shows on the site | How it is checked |
| :- | :- | :- |
| [restraint, consistency, material detail, confident space, specificity, or another row of premium-signals.md] | [named page and element] | [a count or a yes or no check] |

### Bans

| Cliche | Why it is cheap here | Instead |
| :- | :- | :- |
| [category cliche] | [what it borrows, and from whom] | [the specific replacement] |

## 10. Proof inventory

| ID | Fact | Kind | Source | Status |
| :- | :- | :- | :- | :- |
| P1 | [number with unit, name, place, date or method] | number / name / process / third party / record | [document or person] | verified / [verify with client] |

[Nothing enters this table from imagination. A reason to believe with no row here is cut from section 4.]

## 11. Open questions and decisions

| # | Question, assumption or decision | Owner | Needed by |
| :- | :- | :- | :- |

## 12. Handoff

[What the art director needs first. What was not done. Copy this section into PROJECT.md under "Handoffs" together with the file path.]
```

## Filling rules that are easy to get wrong

- **Section 3.** Write the tension before the positioning. If you find yourself adjusting the tension to suit a positioning the client already likes, record that as an assumption in the evidence table.
- **Section 5.** "Generates" is the test of the idea. If you cannot write one concrete decision for each of the five, the idea is a slogan; return to the tension.
- **Section 6.** Fill "is not" before "is". Naming the decay state first produces sharper definitions.
- **Section 7.** Write the error and bad-news rows first. A voice that only works when the news is good is not a voice.
- **Section 8.** After writing each Must, ask what a lazy designer would do that still complies. If the answer is a template, add a Must not.
- **Section 9.** A commitment without a named page is a wish. "Consistency" becomes "the order confirmation email uses the same type scale and margins as the product page".
- **Section 10.** Fictional or estimated figures never appear, even as placeholders in drafts shown to the client. Use "[verify with client]".
