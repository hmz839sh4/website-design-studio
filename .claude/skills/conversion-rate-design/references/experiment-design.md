# Experiment design

Read this when someone proposes an A/B test, when writing the "Measurement and experiments" section of `conversion-plan.md`, or when reporting what a change did. It decides whether a test is worth running, how the hypothesis is written, what is measured and how the result is reported. The absolute rule holds throughout: no invented or borrowed conversion statistics, and no promised uplift.

## 1. Decide whether to test at all

| Situation | Do this |
| :- | :- |
| A defect: broken form, unreadable text, missing label, wrong price | Fix it. Defects are not hypotheses |
| A change backed by an established usability or accessibility requirement | Ship it. Compare before and after as a sanity check, not as proof |
| A real choice between two reasonable designs, on a page with enough traffic (section 4) | Run a controlled test |
| A real choice, but too little traffic | Decide on evidence that needs no volume (section 8), ship, watch the guardrails |
| A change to price, terms or checkout | Client sign-off first. Test if traffic allows; otherwise stage the release and watch the guardrails daily |

## 2. Hypothesis format

```
Because <evidence: what was observed, where, and its source>,
we believe <one change> for <which visitors>
will <change in behaviour>,
shown by <primary metric> over <period>.
Guardrails: <metrics that must not get worse>.
We are wrong if <the result that would disprove it>.
```

- Evidence comes first. An idea with no observation behind it is an assumption: label it so and rank it low.
- "We believe" is not a promise. State the direction expected, never a size. The smallest difference worth detecting (section 4) is a planning input, not a forecast.
- One change per hypothesis, or accept in writing that a bundle cannot say which part worked.
- The falsifier is required. A hypothesis that nothing could disprove teaches nothing.

## 3. Metrics

- **One primary metric**, fixed before launch. Choose the measure nearest the business outcome that can be counted reliably: demo attended, not form submitted; first box delivered and kept, not checkout started. The further upstream the metric, the easier it is to move and the less it means.
- **Guardrails**: outcomes the change must not damage, each with a tolerance agreed in advance. If a guardrail breaks its tolerance, the change is rejected even when the primary metric improved.

| Funnel | Typical guardrails |
| :- | :- |
| Lead generation | Share of leads that sales accepts; no-show rate; unsubscribes and spam complaints |
| E-commerce | Refund and return rate; average order value; support contacts per order |
| Subscription | Cancellation in the first billing period; refund requests; payment disputes |
| Any | Page speed (ask performance-audit); error rate; accessibility regressions |

- Everything else is diagnostic. It helps explain a result and cannot declare one: with many metrics, some will move by chance [established].

## 4. Sample size and duration

Decide the sample before starting. The inputs are the baseline rate, the smallest difference worth detecting, the significance level and the power (commonly 5 per cent two-sided and 80 per cent [convention]).

A standard approximation for those settings [established]:

```
visitors per variant = 16 x p x (1 - p) / (d x d)
```

where p is the baseline rate and d the smallest absolute difference worth detecting, both as proportions. This is arithmetic, not a forecast. With p = 0.03 and d = 0.006 it gives 16 x 0.03 x 0.97 / 0.000036, about 12,900 visitors per variant and about 25,900 in all. Halving d multiplies the sample by four.

Use a proper calculator for the real plan. The formula is for the feasibility decision:

- **Feasible** when the page can reach the sample within about two to six weeks [studio opinion]. Run whole weeks so that every weekday counts equally.
- **Not feasible** otherwise, and then the test is not run. A page with 4,000 visitors a month would need more than six months for the example above, and a test that long is distorted by seasons, campaigns and returning visitors.

## 5. Why underpowered tests mislead

[established]

- They usually miss real effects, so "no difference" from a small test means little.
- When a small test does reach significance, the measured effect is exaggerated, because only an overestimate could clear the bar. This is the winner's curse.
- A larger share of its "wins" are false positives.

The result that looks most exciting, a big win from a small sample, is the one to trust least.

## 6. Why peeking misleads

[established] The stated false-positive rate of a fixed-sample test holds only if the result is read once, at the planned sample. Checking as data arrives and stopping at the first significant reading gives chance many opportunities to cross the line, and the real false-positive rate climbs well above the stated one.

- Fix the sample and the end date in advance. Read the result once.
- Or use a sequential method built for continuous monitoring and follow its stopping rule exactly. Check what the client's testing tool actually implements before relying on it.
- Looking for breakage is not peeking. Stop at once if the variant is broken or a guardrail collapses. Stopping for harm is allowed; stopping early for a win is not.

## 7. Validity checks before believing a result

- **Sample ratio.** The visitors in each variant match the planned split. A clear mismatch means the set-up is faulty and the result is void.
- **Same period.** Control and variant run at the same time. Comparing this month with last month is not a test.
- **Nothing changed mid-test.** No edits to variants, traffic sources or tracking.
- **Equal tracking.** Events fire the same way in both variants; internal and test traffic are excluded.
- **Segments named in advance.** A "win" found by slicing afterwards is a hypothesis for the next test.

## 8. When there is too little traffic

Most studio clients are here. In order of evidence value:

1. Fix the defects found in QA and heuristic review.
2. Watch five people from the audience attempt the task (method: ux-research).
3. Run the value proposition test from SKILL.md step 2.
4. Read what the client already has: sales and support questions, abandonment by form field, on-site search queries.
5. Ship the reasoned change and compare matching periods before and after. Report it as an observation with its caveats (season, campaigns, traffic mix), never as proof.

## 9. Reporting

Report in this shape, with the client's real counts:

```
Variant: <conversions> of <visitors>. Control: <conversions> of <visitors>.
Planned sample: <n> per variant. Reached: yes | no. Read once at the end: yes | no.
Interval for the difference: <low> to <high>.
Guardrails: <metric, tolerance, outcome> for each.
Decision: ship | reject | inconclusive, and why.
```

Never write:

- "Increased conversion by N per cent" without the counts, the interval and whether the plan was followed.
- "Winner" for a test that stopped early or never reached its sample.
- A yearly revenue figure multiplied out from a point estimate.
- Another company's test result as a prediction for this client.

An inconclusive test is reported as inconclusive. That is a result, and it costs less than a false win.

## 10. Experiment card

One per hypothesis, in the plan's backlog.

```
Experiment: <name>        Owner: <who>        Status: planned | running | ended
Hypothesis: Because ... we believe ... will ..., shown by ... over ...
Evidence grade: observed | heuristic | assumption
Primary metric: <one>     Baseline: <rate, source, date range> or "no baseline"
Guardrails: <metric: tolerance>; <metric: tolerance>
Smallest difference worth detecting: <d>   Sample per variant: <n>   Duration: <whole weeks>
Feasible: yes | no (if no, the route from section 8)
Falsifier: <result that disproves it>
Result: <counts, interval, guardrails, plan followed?>   Decision: ship | reject | inconclusive
```

Background: `design-knowledge/10-conversion-design.md`. Standard text: Kohavi, Tang and Xu, "Trustworthy Online Controlled Experiments" (Cambridge University Press, 2020).
