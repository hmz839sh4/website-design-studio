# Templates for personas-and-journeys.md

Read this when writing `projects/<slug>/02-research/personas-and-journeys.md`. It gives the document structure and a fill-in template for each part. Grades A to D are defined in the `ux-research` skill. Every grade cell must be filled, and everything above D must cite a finding ID from `research-findings.md`.

## 1. Document structure

```markdown
# Personas and journeys: <project name>

Status: Proto-personas. Real users reached: <n, or "none">. <x> of <y> attributes are grade A or B.
Date: <date>. Author: ux-researcher.
Built on: research-findings.md (<date>), competitor-analysis.md (<date>).

## 1. Summary
<Who the site is primarily for, in two sentences. The moments of truth. The "must" requirements.>

## 2. Segmentation
### 2.1 Behavioural variables
### 2.2 Personas at a glance
| ID | Handle | Role in the decision | Job in one line | Priority |
| :- | :- | :- | :- | :- |

## 3. Proto-personas
### P1 <handle> (primary)
### P2 <handle> (secondary)
### Anti-persona (if any)

## 4. Scenarios
## 5. Journey maps
## 6. Page requirements
## 7. Top tasks, entry points and vocabulary
## 8. Assumptions carried and how to check them
## 9. Handoffs
```

## 2. Behavioural variables

```markdown
| Variable | Pole A | Pole B | Evidence placed (finding, grade) | What it changes on the site |
| :- | :- | :- | :- | :- |
| Urgency | Needs it today | Planning months ahead | | |
| Knowledge of the category | New to it | Expert | | |
| Role in the decision | Uses it | Approves the spend | | |
| Trigger | A problem | An opportunity | | |
| Relationship | First time | Returning | | |
| Setting | Phone, on the move | Desk, with documents | | |
```

A variable stays only if its last column is filled: if it changes nothing on the site, it is biography. A persona is a set of positions on at least two variables that move together [studio opinion].

## 3. Proto-persona

```markdown
### P<n> <descriptive handle> (<primary | secondary | anti-persona>)
Status: proto. <x> of <y> attributes at D. To validate: <the step that would raise them>.

| Attribute | Content | Grade | Finding |
| :- | :- | :- | :- |
| Situation | <who they are in relation to this need, one line> | | |
| Job | When <situation>, I want to <progress>, so I can <outcome> | | |
| Trigger | <what happened that made them start> | | |
| Current way | <what they do or use now> | | |
| Questions before acting | 1. <...> 2. <...> 3. <...> | | |
| Decision criteria | <what they compare on, in order> | | |
| Anxieties | <what could go wrong, in their eyes> | | |
| Others involved | <who else has a say> | | |
| Context of use | <device, place, time, pressure> | | |
| Their words | "<term>", "<term>" | | |
| Success | <what a good outcome looks like to them> | | |
| Will skip | <content the client wants to say that this person does not need> | | |
```

Rules:
- The handle describes behaviour ("The overdue returner", "The procurement lead"), not a person. No first name, no photograph, no age unless it is evidenced and changes a decision.
- "Their words" holds only terms that appear in real material (queries, reviews, messages). It is never a made-up sentence in the persona's voice.
- When an attribute lists several items, grade each in order ("B, B, D"). When a single statement joins evidence of different grades, it takes the lowest.
- "Will skip" is the most useful row for content decisions and the one most often left out.

## 4. Job and forces

```markdown
Job: When <situation>, I want to <progress>, so I can <outcome>.
Functional: <the practical result>. Emotional: <how they want to feel>. Social: <how they want to be seen>.

| Force | Content | Grade | Finding | Answer on the site (page type) | REQ |
| :- | :- | :- | :- | :- | :- |
| Push: what is wrong with now | | | | | |
| Pull: what attracts them here | | | | | |
| Anxiety: what might go wrong | | | | | |
| Habit: what keeps them where they are | | | | | |
```

Checks:
- The job contains no product, feature or page. "I want to use the online booking form" fails; "I want to get an appointment without phoning during work" passes.
- Anxiety and habit rows are never empty. If nothing is known, write the assumption and grade it D.
- Each force has an answer and a requirement ID, or the note "no answer planned" with the reason.

The statement form is the job story, which came out of practice at Intercom [convention]. The four forces model is from Bob Moesta and Chris Spiek's switch interviews [convention]. Both are working models, not laws.

## 5. Scenario

```markdown
### S<n> (P<n>): <short title>
- Trigger: <what has just happened>
- Setting: <device, place, time available, who else is present>
- Entry point: <the search query, listing, link, advert, referral or bookmark>
- Goal: <what they want to have achieved when they stop>
- End state: <observable: booked, shortlisted, phoned, left with the answer>
```

No interface, no page names, no solution. The same scenario text is reused as a tree-test task by `information-architecture`, so avoid words that will become navigation labels.

## 6. Journey map

```markdown
### J<n>: <scenario title> (P<n>)
Moments of truth: <stage>, <stage>.

| Stage | Goal | Questions | Channel | Emotion | Drop-off risk | Answer: content or feature (page type) | REQ |
| :- | :- | :- | :- | :- | :- | :- | :- |
| <stage> | | | | <word> [grade] | | | |
```

Rules:
- Four to seven stages. The first is before the site; the last is after the conversion.
- Questions are in the person's words and each carries its grade in brackets when grades differ along the row.
- Channel names everything they touch, including what is not ours: a map listing, a review site, a phone call, a booking engine, a procurement portal.
- Emotion is one word. It is D unless a real person said it.
- Every drop-off risk is specific ("the fee is not stated before the form") and has a countermeasure in the Answer column, or the words "accepted risk" and why.
- The Answer column names content or a feature and the page type that carries it. It never says "better UX".

## 7. Page requirements

```markdown
| REQ | Persona | Stage | The page must let them know or do | Page type | Priority | Grade | Consumer |
| :- | :- | :- | :- | :- | :- | :- | :- |
| REQ-1 | P1 | Evaluate | | | Must / Should / Could | | wireframing |
```

Wording:

| Do not write | Write |
| :- | :- |
| "Add a sticky booking button" | "From any point on a treatment page the visitor can start a booking in one action" |
| "Improve trust" | "Before booking, the visitor can see who will treat them: name, registration and a real photograph" |
| "Hero with price" | "The first screen of the pricing page states what drives the cost" |

Priority:
- **Must**: answers a question at a moment of truth for the primary persona, or is required by law or by WCAG 2.2 AA.
- **Should**: other needs of the primary persona; moments of truth of secondary personas.
- **Could**: everything else.
- A Must resting only on D evidence is permitted and is listed in section 8 with a way to check it.

Consumers: `information-architecture` (which pages exist, labels, top tasks), `wireframing` (what each page carries and in which order of priority), `conversion-rate-design` (anxieties, proof, moments of truth).

## 8. Top tasks, entry points and vocabulary

```markdown
### Top tasks (ranked, at most seven)
| Rank | Task, in the user's words | Persona | Evidence | Grade |
| :- | :- | :- | :- | :- |

### Entry points
| Entry point | Persona | Lands on (page type) | Must see first |
| :- | :- | :- | :- |

### Vocabulary
| They say | The client says | Source | Grade |
| :- | :- | :- | :- |
```

Rank tasks by evidence of frequency and importance, not by what the client wants promoted. If the ranking is a guess, grade it D and say so.

## 9. Assumptions carried

```markdown
| Assumption | Used in | Grade | If it is wrong | How to check | When |
| :- | :- | :- | :- | :- | :- |
| Returners fear the cost more than the treatment | P1 anxiety; REQ-3 | D | Fee content is over-weighted | Five new-patient interviews; funnel event on the fee guide | Before wireframes; at launch |
```

Every D attribute that a Must requirement depends on appears here. The example row is illustrative.
