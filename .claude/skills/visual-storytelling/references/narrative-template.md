# Narrative template

Read this before writing `projects/<slug>/03-creative-direction/narrative.md`. It is the exact structure of that file. Keep the headings and order, replace every bracketed prompt, and repeat section 5 for each key page.

## How to use it

- Fill sections 1 to 4 once for the site. Fill section 5 once per key page (usually the home page, the main product or service page and the story page). Minor pages need only a job, a one thing and a list of beats.
- The beat sheet is split in two so it stays readable: the argument (what each beat says) and the form (how it is shown).
- Nothing in this file is invented. Proof that does not exist yet is written "[PROOF NEEDED: what]" and listed in section 6.
- Headlines here are drafts in the platform's voice. Body copy is written later, from this file.

## The template

```markdown
# Narrative: [project]

| Field | Value |
| :- | :- |
| Status | Draft / In review / Approved by Creative Director on [date] |
| Owner | art-director. Message hierarchy reviewed by brand-strategist on [date] |
| Sources | [brief.md, brand-platform.md, personas-and-journeys.md, art-direction.md] |

## 1. Reader and beliefs

- **Reader:** [persona and situation, linked to personas-and-journeys.md]
- **Arrives believing:** [one sentence] [source, or A for assumption]
- **Must leave believing:** [one sentence]
- **Arrives from:** [search, referral, advert, direct; what they have just read]
- **Device and moment:** [from the brief or research]

## 2. Message hierarchy

- **The one thing:** [12 words or fewer; a claim someone could dispute]
- **Because test:** "[One thing], because [S1], [S2] and [S3]."

| Support | Claim | Proof IDs | Status |
| :- | :- | :- | :- |
| S1 | | [P1, P2] | proved / partly / [PROOF NEEDED] |
| S2 | | | |
| S3 | | | |

- **Left out on purpose:** [two or three true messages we chose not to carry, each with the reason]

## 3. Reader's questions

| # | Question, in the reader's words | Answered in beat |
| :- | :- | :- |
| 1 | [six to ten questions, in the order they arise] | [page and beat number] |

## 4. Arc

- **Chosen:** [arc], because [arrival belief and the proof we hold]
- **Rejected:** [arc], because [reason]
- **Across the site:** [which page carries which support; one line per page]

## 5. Page story: [page name]

- **Job of the page:** [one sentence: who arrives, what they should do or believe on leaving]
- **One thing for this page:** [may be one support of the site's one thing]

### 5.1 Beat sheet: the argument

| # | Beat | Reader's question | Message in one sentence | Headline draft | Section lead (25 words or fewer) |
| :- | :- | :- | :- | :- | :- |
| 1 | | | | | |

### 5.2 Beat sheet: the form

| # | Medium | Copy says | Image shows | Together they mean | Proof | D | Length at 1440 / 375 |
| :- | :- | :- | :- | :- | :- | :- | :- |
| 1 | [type only / photograph / sequence / table / quote / diagram / film] | | | | [ID] | [1 to 5] | [viewport heights, for example 1 / 1.5] |

### 5.3 Pacing

- **Density sequence:** [for example 2 4 1 3 2 4 1 5 2]
- **Checks:** first screen at 3 or lower [yes/no]; no more than two dense beats in a row [yes/no]; a rest in every four beats [yes/no]; peak at beat [n], between one third and two thirds [yes/no]; no neighbours alike [yes/no]; last beat returns to the first [yes/no]
- **Rest beats:** [which beats, and what the eye rests on]
- **Open questions held across beats:** [what is withheld, where it is released]
- **At 375:** [for each paired beat, which comes first when stacked: copy or image]

### 5.4 Headline-only read

[The headline drafts in order, as one paragraph. It must give the argument with nothing else on the page.]

### 5.5 Set piece

| # | Question | Answer | Note |
| :- | :- | :- | :- |
| 1 | Sequence in which order matters? | | |
| 2 | In-between states carry information? | | |
| 3 | Stacked still version keeps the meaning? | | |
| 4 | Reader exploring, not looking up or completing a task? | | |
| 5 | Budget for motion design and QA at six viewports, within thresholds? | | |
| 6 | The only set piece on the page? | | |

- **Decision:** [build / still composition]
- **Still version:** [always specified, because it is also the reduced-motion and small-screen version]

## 6. Proof register

| ID | Supports | Kind | Exact content | Source | Status |
| :- | :- | :- | :- | :- | :- |
| P1 | S1 | demonstration / fact / process / named third party / independent / try it | [the number with unit and period, the quote with name and role, the clip] | [platform proof inventory ID, document or person] | verified / unverified / [PROOF NEEDED] |

## 7. Voice notes for headlines

[Three lines from the platform's voice chart that govern headlines. The never-say list. One headline in voice and one out of voice.]

## 8. Handoff

| To | They take | Open questions |
| :- | :- | :- |
| wireframing (ui-ux-designer) | Beat order, density and length per beat, stacking order at 375 | |
| photography-and-imagery (visual-designer) | The image each beat needs and its pairing | |
| motion-design (motion-designer) | The set-piece decision and still version | |
| conversion-rate-design (ui-ux-designer) | Where the ask sits; which proofs exist | |
```

## The density scale

| D | What is on screen | Role |
| :- | :- | :- |
| 1 | One image or one line, nothing else | Rest |
| 2 | A headline, one image, a line or two | Statement |
| 3 | Headline, lead and one supporting block | Explanation |
| 4 | Several blocks: a comparison, a set of quotes, a short table | Evidence |
| 5 | Reference material: specification, pricing, questions and answers | Lookup |

Density is about how much the reader must take in, not how much space is used. A full-viewport photograph with no words is density 1.

## Filling rules that are easy to get wrong

- **Section 1.** The arrival belief is what they think about the category or the problem, not about the client. Most arrive with no opinion of the client at all.
- **Section 2.** If you cannot choose between two candidates for the one thing, ask which the other supports. That one is the support.
- **Section 3.** Write the questions before looking at any existing page. Existing sections bias the list towards what the client wants to say.
- **Section 5.1.** A beat without a reader's question is cut, however much the client likes it. A rest beat is the one exception, and it has no headline.
- **Section 5.2.** Fill "together they mean" last. If it reads the same as "copy says", the image is decoration; if it reads the same as "image shows", the copy is a caption.
- **Section 5.4.** The headline-only read is the fastest review tool in this file. Run it with someone who has not seen the page.
- **Section 6.** The register is the single list of proof for the project. If the platform's proof inventory changes, update the IDs here the same day.
- **Length.** Give length in viewport heights at 1440 and 375. If the 375 total passes about twelve screens, cut beats before anything is shrunk [studio opinion].
