---
name: conversion-rate-design
description: Plans the persuasion architecture across a site or funnel: value proposition clarity, CTA hierarchy, friction and anxiety audit, trust and proof placement, form and pricing rules, ethical limits, and honest experiment design. Use when writing the conversion plan, fixing a leaky funnel, or deciding whether to test a change.
---

# Conversion rate design

Makes the site's ask work: what the offer is and whether a stranger understands it, what the asks are and in what order, where doubt and friction sit, and how a change is measured without lying, written as `05-wireframes/conversion-plan.md`. Conversion is not a trick applied to traffic; it is the removal of everything between a person who wants the thing and the thing.

Four rules matter most:

1. The value proposition is the conversion. A page whose offer a stranger cannot state in five seconds does not have a button problem [studio opinion].
2. No invented numbers, no borrowed statistics, no promised uplift, anywhere. Evidence grades and honest intervals only [studio rule, aligned with the evidence rule].
3. No dark pattern leaves this studio: no decoy tiers, no forced continuity, no confirmshaming, no disguised costs. Persuasion is clarity plus trust; the ethical limits are a gate, not a garnish [studio opinion].
4. A change is measured with the discipline in `references/experiment-design.md`, or it is reported as an observation with its caveats. There is no third kind of claim.

## Responsibility

Owns persuasion architecture across a site or funnel: value proposition clarity, the CTA hierarchy, the friction and anxiety audit, trust and proof placement, form design, pricing presentation, the ethical limits, and hypothesis and experiment design.

Not this skill: the single landing page's section order and above-the-fold composition (landing-page-optimisation); the story a page tells (visual-storytelling); site structure and navigation (information-architecture); form engineering and validation code (frontend-engineering); form state styling (micro-interactions); the WCAG audit of a built form (accessibility-audit); research method (ux-research); the client's pricing strategy itself (business advice, flagged to the owner).

Why conversion design works as it does: `design-knowledge/10-conversion-design.md`.

## When to use

- Phase 5, once wireframes outline the pages: write the plan per funnel.
- A funnel leaks: few enquiries, abandoned forms, stalled checkouts.
- A new offer, price or tier structure enters the site.
- Anyone proposes "we should A/B test that": the decision procedure is here.
- An existing page needs a conversion audit before redesign.

## When not to use

- No funnel exists to plan (a portfolio with no ask).
- The problem is findability (information-architecture) or page speed (performance-audit); fix those first, then return.
- The client asks for guaranteed uplift or borrowed "industry conversion rates": refuse both, in writing, and offer the honest route.
- Legal advice on pricing, claims or consent is wanted: the client's lawyer; this skill flags the regulated areas.

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): the brief's business goal (what a win is, in the client's words), `02-research/personas-and-journeys.md` (who is being persuaded and their switching forces), `05-wireframes/sitemap.md` (the structure the funnel lives in), and the client's real numbers where any exist (traffic, conversion counts, sales and support questions).

Produces:

- `05-wireframes/conversion-plan.md`: the funnel definition, the value proposition work, the CTA hierarchy, the friction and anxiety register, the form field tables, the pricing presentation decision, the ethical limits check, and the measurement and experiments backlog. The ui-ux-designer writes it with the Creative Director.
- One request line per owner in `PROJECT.md` for anything the plan requires from others (copy, client data, engineering).

## Method

### 1. Fix the funnel and its definitions

Define the primary conversion in the client's business terms (an enquiry accepted by sales, a booked viewing, a paid first order), then the funnel stages a visitor passes to reach it (landing, consider, act, confirm), and any micro-conversions worth counting (newsletter, guide download). One primary per funnel; everything else is diagnostic. Done when the funnel is a diagram or table in the plan with a stage, a page and a definition per row.

### 2. Test the value proposition

The offer, stated in one sentence a stranger could repeat: what it is, for whom, and the one thing that makes it different. Then the five-second test: show the landing page (or wireframe) to five people outside the project for five seconds, ask "what is this, and who is it for?", and record their answers verbatim. The offer passes when most answers are close; fails when they scatter. A scattered result is not fixed with a bigger button: rewrite the headline with the brand-strategist (visual-storytelling owns the craft; this step owns the test and the verdict). Record the raw answers in the plan.

### 3. Build the CTA hierarchy

Per page in the funnel: one primary action, one secondary, everything else tertiary or absent. The primary is the visitor's next step, labelled with the outcome ("Request my quote", not "Submit"). Rules: the primary appears once per viewport above the fold and repeats after the argument that justifies it; a tertiary link never dresses as a primary button; two competing primaries on one page means the page has two jobs and wireframing splits it. The hierarchy is a table: page, primary, secondary, and where each sits.

### 4. Audit the friction and anxiety register

Two lists, per funnel stage:

- **Friction** (work the visitor must do): fields, steps, reading load, decisions with no default, waits. Each entry names its cost honestly (a field, a page, a page load).
- **Anxiety** (doubt the visitor feels): "what happens after I press this?", "will they spam me?", "can I get my money back?", "is this the real price?". Each entry gets its answer placed where the doubt arises, not in an FAQ three clicks away.

Every entry in the register gets a disposition: removed, reduced, or answered in place. An entry left in place with no disposition is a leak by default [studio opinion].

### 5. Specify the forms

The field decisions are made with `references/forms-and-pricing.md` Part A: the four questions per field, the field table per form (field, verdict, required, type, autocomplete token, label), the layout and validation timing rules. The plan carries the field table; the code contract (React Hook Form, Zod) is frontend-engineering's; the error state styling is micro-interactions'; the built form's audit is accessibility-audit's. This step's gate: no form ships with a field that failed the four questions and stayed.

### 6. Place the proof and trust

Proof (evidence the offer works: results, cases, reviews, clients, guarantees) is placed where doubt arises, not in one testimonial ghetto. Rules: a claim plus its evidence travel together (the number and its source); logos without claims are decoration; reviews are real, attributed and verifiable, or absent; the guarantee sits where the money decision is made; security and privacy signals sit at the moment data or payment is asked for. One proof block per funnel stage as a floor, each named in the plan with its source and grade (the grades are ux-research's).

### 7. Present the price

The pricing pattern is chosen and its pitfalls answered with `references/forms-and-pricing.md` Part B: tier tables with one separating limit per plan, honest recommended labels, visible billing totals, regulated reference prices only with written client confirmation, and the stranger check ("what do I pay today, later, and how do I stop?") run on the block. The client's prices are theirs; the presentation is ours; a pricing structure decision (tiers, tiers count) goes to the Creative Director with the plan's recommendation.

### 8. Apply the ethical limits

The gate before anything above ships. Refused outright: decoy tiers built to be rejected, forced continuity and silent trials, confirmshaming (an opt-out worded as "No thanks, I hate saving money"), disguised ads and sponsored content posing as content, pre-ticked consent, costs revealed at the last step, urgency counters with no real deadline, and any "most popular" badge without data [studio opinion]. Grey areas (charm pricing, an exit-intent offer) are recorded in the plan as brand decisions with their reasoning. A client request that crosses a line is answered with the refusal, the reason, and the honest alternative, and the Creative Director is told.

### 9. Plan the measurement and experiments

The backlog section of the plan, built with `references/experiment-design.md`: a hypothesis per proposed change in its card format, feasibility checked against the real traffic (most studio clients will be in the "too little traffic" route: defects fixed, five people observed, the value proposition test, the client's own data read, before and after compared as an observation), guardrails per funnel, and the reporting shape. No test starts without its card; no result is reported without its counts.

### 10. Write the plan and hand over

`05-wireframes/conversion-plan.md`, sections in this order: funnel and definitions, value proposition and its test evidence, CTA hierarchy, the friction and anxiety register with dispositions, form field tables, proof and trust placement, pricing presentation with the stranger check's answers, the ethical limits record, measurement and experiments. Hand the form tables to frontend-engineering, the proof list to the content owner, and the pricing decision to the Creative Director; log each request in `PROJECT.md`.

## Worked examples

### Saltmarsh House enquiries (fictional)

Funnel: land (home), consider (rooms, journal), act (enquiry), confirm (reply within one working day). Value proposition test: five answers, four close ("a boutique coastal hotel, expensive, quiet"), one "a rental site?" fixed by changing the standfirst. Friction register: the enquiry form's 11 fields cut to 4 (full name, email, dates, message; phone optional with its reason); "how did you hear" deferred to the confirmation step. Proof: one review per room page, attributed; the cancellation terms beside the deposit. Measurement: traffic too low to test; the change is shipped and compared over matching four-week periods, reported as an observation.

### Tallyboard sign-ups (fictional)

Funnel: land, consider (product, pricing), act (start trial), confirm (activated in 14 days). Pricing: three tiers, each led by its separating limit (seats, integrations, audit log); "Most chosen" removed for lack of data, replaced with "Recommended for teams of 5 to 20", a stated advice label. Ethical gate refused the client's decoy fourth tier in writing; the alternative (a genuine starter tier) shipped. Trial: length, no card, the last-day behaviour and the reminder all beside the button. Experiment card for a pricing-page headline change: feasible (traffic about 40,000 a month, d = 0.005, about 5 weeks), primary metric trials started, guardrails activation and refund rate.

## Quality criteria

- The funnel has one primary conversion, defined in the client's terms, with stages and pages.
- The value proposition passed a real five-second test; the raw answers are in the plan.
- Every page in the funnel has one primary action; the hierarchy table is complete.
- Every friction and anxiety entry has a disposition; none are left silent.
- Form field tables complete, each field surviving the four questions; no field kept "because sales wants it" without a named reader and decision.
- Proof is attributed and graded; claims travel with their evidence.
- The pricing block answers the stranger check's four questions beside the price, not in the FAQ.
- The ethical limits check is recorded, with refusals and their alternatives.
- Every proposed change has an experiment card or is labelled an observation; no number in the plan is invented.

## Common failure modes

| Failure | Correction |
| :- | :- |
| A bigger button for a broken offer | Step 2 first; the offer, then the asks |
| Fields kept by committee | The four questions, verdicts recorded; deferrals listed by name |
| Proof in one testimonial ghetto on the home page | Proof placed where doubt arises, per stage |
| "Most popular" with no data | Remove it or replace with stated advice; the rule is in Part B |
| A test run on 200 visitors and called a win | The feasibility check; too little traffic takes the no-volume route |
| Peeking until it looks significant | Fixed sample, read once; the rules in the experiment reference |
| Urgency with no real deadline | Refused in the ethical limits; a real deadline may be shown with its terms |
| Reported uplift without counts | The reporting shape, or it does not go in the plan |

## Final verification checklist

- [ ] Funnel defined with one primary conversion; stages and pages tabled.
- [ ] Five-second test run and its raw answers recorded; the verdict stated.
- [ ] CTA hierarchy table complete; one primary per page per viewport.
- [ ] Friction and anxiety register complete with a disposition per entry.
- [ ] Form field tables pass the Part A rules; deferrals listed.
- [ ] Proof placed per stage with sources and grades; guarantees at the money moment.
- [ ] Pricing block passes the stranger check; regulated claims have written client confirmation.
- [ ] Ethical limits recorded; every refusal has its alternative.
- [ ] Experiment cards or observation labels on every proposed change; no invented numbers anywhere.
- [ ] `conversion-plan.md` committed; requests logged in `PROJECT.md`.

## Reference files

- `references/experiment-design.md`: read when any change is proposed, tested or reported. The test-or-not table, hypothesis format, metrics and guardrails, sample arithmetic, low-traffic routes, reporting shape, the experiment card.
- `references/forms-and-pricing.md`: read when specifying a form or a pricing block. Part A: the field questions, layout, input types, validation timing, error messages, spam protection. Part B: the pricing patterns, their pitfalls and the stranger check.
