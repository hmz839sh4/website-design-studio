---
name: user-personas-and-journeys
description: Builds evidence-labelled proto-personas, jobs to be done with switching forces, scenarios and journey maps, then converts them into page requirements for information architecture and wireframing. Use when graded research findings exist and the team needs an honest, shared picture of who the site serves and what each page must answer.
---

# User personas and journeys

Turn graded research into a small set of proto-personas, the jobs they are trying to get done, and journey maps that end in page requirements. Every attribute carries its evidence grade, so a guess stays visibly a guess and fiction cannot pass as research.

**Standing rules.** No attribute without a grade (A to D, defined in `ux-research`). No invented quote, biography, photograph or statistic. A persona or journey that produces no page requirement is deleted.

## Responsibility

Owns: behavioural segmentation, proto-personas, job statements and the four forces, scenarios, journey maps, and the page requirements, top tasks and entry points derived from them.

Not this skill:
- Gathering or grading evidence: `ux-research`.
- Sitemap, navigation, labels: `information-architecture`.
- Section order and layout of a page: `wireframing`.
- CTA hierarchy, friction audit, proof placement: `conversion-rate-design`.
- Audience tension at brand level: `premium-brand-design`.

## When to use

- Phase 2, after `research-findings.md` exists and before the sitemap or wireframes.
- The team argues from "the user" with different people in mind.
- New evidence arrives: update grades and requirements.

## When not to use

- No findings exist: run `ux-research` first. Personas written from nothing are fiction.
- To decorate a presentation. If nobody will design from it, do not make it.

## Inputs and outputs

Inputs: `projects/<slug>/02-research/research-findings.md` (required, for finding IDs and grades), `competitor-analysis.md`, `01-discovery/brief.md`.

Output: `projects/<slug>/02-research/personas-and-journeys.md`, written only by the ux-researcher, plus a handoff note in `PROJECT.md`. Consumers: `information-architecture` (top tasks, entry points, vocabulary), `wireframing` (requirements by page and priority), `conversion-rate-design` (anxieties, moments of truth).

Background: `design-knowledge/09-ux-research.md`, `design-knowledge/10-conversion-design.md`.

## Method

### 1. Declare the status
Count findings per grade. The first line of the file states what the personas rest on: "Proto-personas. Real users reached: none. 4 of 31 attributes are grade A or B." Proto-personas are assumption-based by definition [convention: the term comes from Lean UX]; the labels show which parts have been checked.

### 2. Segment by behaviour, not demographics
List the variables that change what the site must do: the job, the trigger, knowledge of the category, role in the decision, urgency, device and setting, first-time or returning. Draw each as a line between two poles, place every piece of evidence on it, and look for variables that move together: those clusters are the personas [convention].
- In a B2B purchase list the roles first: user, champion, budget holder, and those who can veto (security, legal, procurement). Each role that visits the site with its own questions is a candidate persona.
- Two personas who need the same pages for the same reasons are one persona.
- Two to four personas [studio opinion]. One is primary: the design is optimised for them and the others are served without harming them [convention].
- Add an anti-persona when the client must turn someone away.
- Age, gender, income and location appear only when evidence shows they change a design decision.

### 3. Write each proto-persona
Use [references/templates.md](references/templates.md). Give a descriptive handle ("The overdue returner"), not a human name and face [studio opinion]: a name and a photograph lend false reality to unverified attributes. Fields: situation, job, trigger, questions before acting, anxieties, decision criteria, context of use, their words, what success is. Every line ends with a grade and a finding ID. A persona with more than half its attributes at D is marked "unvalidated", with the step that would validate it.

### 4. Write the job and the four forces
`When [situation], I want to [progress], so I can [outcome].` The job describes progress, not a feature. Then the forces around switching to the client [convention: the four forces model of Moesta and Spiek]:

| Force | Question | The site answers with |
| :- | :- | :- |
| Push | What is wrong with how they manage now? | A problem stated in terms they recognise |
| Pull | What attracts them to this offer? | Proposition and proof |
| Anxiety | What might go wrong if they choose it? | Reassurance at the point of doubt: price, process, guarantee |
| Habit | What keeps them where they are? | Switching help: comparison, migration, a small first step |

A switch needs push plus pull to outweigh anxiety plus habit. Teams over-serve pull, so check that every anxiety and habit has a named answer. Grade each force.

### 5. Write scenarios
One to three per persona: who, trigger, setting (device, time pressure, who else is present), entry point (the query, link or referral that brings them), goal, end state. No interface in a scenario. Most visits do not begin on the home page: name the real entry. Each scenario becomes a journey, a tree-test task for `information-architecture` and a QA walk-through.

### 6. Map the journey
One map per scenario, four to seven stages, one row per stage (skeletons in [references/stage-library.md](references/stage-library.md)). Start before the site, at the trigger, and end after the conversion (confirmation, first use, return): doubt comes back after the decision, and most maps stop too early. Columns for every stage:

| Column | Content | Rule |
| :- | :- | :- |
| Goal | What they are trying to achieve now | One per stage |
| Questions | What they need answered, in their words | Each maps to a requirement or a logged gap |
| Channel | Search, map listing, review site, the site, phone, email, procurement portal | Include steps off the site: the site must hand over to them |
| Emotion | One word and a grade | D unless users said it |
| Drop-off risk | What makes them leave or stall | Each gets a countermeasure or an accepted risk |
| Answer | The content or feature, and the page type that carries it | Named; never "improve the experience" |

Mark one to three moments of truth per journey: the points where the decision is made or lost. Design effort goes there first.

### 7. Translate into page requirements
One row per need:

`REQ-n | persona | stage | the page must let them know or do X | page type | priority | grade | consumer`

- State what the page must enable, never how it looks.
- Must: answers a question at a moment of truth for the primary persona, or is required by law or accessibility. Should: other primary needs and secondary personas' moments of truth. Could: the rest.
- A must resting only on D evidence is allowed, but is listed under "Assumptions carried" with a way to check it.
- Where personas conflict, the primary wins and the conflict is recorded.
- Every requirement traces to a journey question; every question at a moment of truth has a requirement.

Then list the top tasks (ranked, at most seven), entry points and vocabulary for `information-architecture`.

### 8. Check, write and keep current
Run the failure modes below against the draft. Write the file in the structure from the templates, date it, and append the handoff note. When new evidence arrives (owner-run interviews, launch analytics), change the grades, then every requirement that depended on them, and say what changed in a new handoff note.

## Worked examples

Fictional projects; finding IDs and figures show the format only. Complete versions: [references/worked-examples.md](references/worked-examples.md).

### Private dental clinic

**P1 (primary): The overdue returner.** Proto; 3 of the 9 attributes shown are D; validate with five new-patient interviews.
- Situation: adult, no dentist for three years or more, now has a problem [C, F-4 reception staff]
- Job: When a tooth problem I have ignored starts to hurt or show, I want a dentist who will fix it without judging me or surprising me on cost, so I can stop dreading it [D, from F-4 and F-7]
- Push: pain, embarrassment [C, F-4]. Pull: being put at ease [B, F-7: 14 of 50 reviews]. Anxiety: cost unknown [D]; being lectured [B, F-7]. Habit: painkillers and postponing [D]
- Context: phone, evening, alone [A, F-1: 68% of sessions on phones]
- Their words: "check-up", "scared of the dentist", "emergency appointment" [A, F-2 search queries]

| Stage | Question | Channel | Emotion | Drop-off risk | Answer (page) |
| :- | :- | :- | :- | :- | :- |
| Trigger | Is this urgent? | Phone search | Anxious [C] | Generic home page, no urgent route | Same-day call route and fee (emergency page) |
| Shortlist | Will they judge me? | Map listing, reviews, site | Wary [B] | Stock smiles, no real team | Real portraits; nervous-patient page |
| Evaluate (moment of truth) | What will the first visit cost and involve? | Site | Guarded [D] | "Prices on request" | Fee, length and steps of a first visit (new patient page) |
| Book (moment of truth) | Can I book without phoning? | Site | Relieved or stalled [D] | Medical history form before a slot | Four-field booking; cancellation terms beside the button |

`REQ-3 | P1 | Evaluate | State the first-visit fee, length and steps above any form | New patient page | Must | B | wireframing`

### Procurement-led B2B software purchase

**P2: The procurement lead.** Not a user of the product. Proto; questions evidenced by 14 buyer requests for proposal [B, F-3].
- Job: When the business asks for a tool in this category, I want to qualify vendors against our mandatory requirements quickly, so I can present a shortlist that will not fail security or legal review later [C, F-2 founder's notes]
- Push: a deadline, an audit finding [D]. Pull: vendors whose answers are public [C, F-2]. Anxiety: hidden cost, a failed security review, lock-in [C, F-2]. Habit: renew the incumbent [D]
- Context: desktop, a requirements spreadsheet open, forwarding links to security and legal [D]

| Stage | Question | Channel | Drop-off risk | Answer (page) |
| :- | :- | :- | :- | :- |
| Longlist | Do they meet our mandatory requirements? | Search, review sites, site | Requirements scattered or gated | Sign-on, hosting regions, certifications held (security page) |
| Qualify (moment of truth) | How is it priced, and what will it cost in total? | Site, RFI | "Contact sales" with no pricing logic | Pricing model, what drives cost, typical ranges (pricing page) |
| Security and legal review | Can I get the documents without a call? | Site, email | Documents behind a sales conversation | Downloadable security pack, DPA, terms (trust page) |

`REQ-11 | P2 | Qualify | Explain the pricing model and what drives cost without a form | Pricing page | Must | B | wireframing, conversion-rate-design`

## Quality criteria

- 100% of persona attributes, forces and journey emotions carry a grade and, above D, a finding ID.
- Two to four personas, one primary; no two need the same pages for the same reasons.
- Every journey question maps to a requirement ID or a logged gap; every drop-off risk has a countermeasure or an accepted risk.
- Each journey marks one to three moments of truth and yields at least three requirements.
- Each requirement says what a page must enable and names a page type, priority and consumer.

## Common failure modes

| Failure | Correction |
| :- | :- |
| Demographic fluff: age 34, two children, likes yoga | Keep only graded attributes that change a design decision |
| Stock-photo persona with a name and a made-up quote | A handle, no face; quotes only verbatim from a source |
| A persona per department or product line | Segment by behaviour and need |
| The persona is really the client or the team | Trace each attribute to a finding; the rest is D |
| A journey with no decision attached | Add moments of truth and requirements, or delete it |
| Happy path only | Fill the drop-off row and the steps off the site |
| An emotion curve drawn from imagination | One word per stage, with its grade |
| Only the buyer mapped when several roles decide | Add approver, user and blocker (stage library) |
| Requirements that prescribe layout | Rewrite as what the person must be able to know or do |

## Final verification checklist

- [ ] First line states the status, real users reached and the share of attributes at A or B.
- [ ] Every attribute, force and emotion has a grade; everything above D cites a finding ID.
- [ ] No invented quote, name-and-photo, biography or statistic.
- [ ] A primary persona is named; an anti-persona was considered.
- [ ] Each persona has a job statement and four graded forces, each with a site answer.
- [ ] Each scenario names its entry point.
- [ ] Each journey has goal, questions, channel, emotion, risk and answer per stage, with moments of truth marked.
- [ ] Requirements carry page type, priority, grade and consumer.
- [ ] Top tasks, entry points and vocabulary are listed for `information-architecture`.
- [ ] "Assumptions carried" lists each D that a must depends on, with how to check it.
- [ ] Handoff note appended to `PROJECT.md`.

## Reference files

- [references/templates.md](references/templates.md): structure of `personas-and-journeys.md` and fill-in templates for persona, job, forces, scenario, journey and requirements. Read when writing the file.
- [references/stage-library.md](references/stage-library.md): journey stage skeletons by project type, typical questions and drop-off risks, B2B buying roles. Read when evidence is thin; label what you take from it D.
- [references/worked-examples.md](references/worked-examples.md): the two examples in full. Read to see a finished persona, journey and requirements table.
