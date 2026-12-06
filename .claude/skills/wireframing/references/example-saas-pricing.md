# Worked example: SaaS pricing page

Read this when wireframing a transactional or product page with signed-in differences, a comparison, or a control that must change type between widths. Tessel (client reporting dashboards for marketing agencies) is fictional. Grammar: `notation.md`.

What to notice:

- Plans are genuinely parallel items compared on the same attributes, the one case where equal columns are honest. From 1440 the comparison table sits under the same three columns.
- At 375 the table changes control type (`as TABS`) instead of shrinking.
- Commitment terms sit under the price, where the doubt arises, not in the FAQ.
- Signed-in states are written per section for three roles: trial, customer, member.
- The priority guide cut a logo strip and an ROI calculator: no visitor question called for them.

## pricing: Pricing

### Priority guide

| Rank | Block | Visitor question | Copy | Verdict |
| :- | :- | :- | :- | :- |
| 1 | Plans: who each is for, the limit that separates them, price | Which plan am I, and what does it cost? | [real] | keep |
| 2 | Terms: trial, billing, cancelling, data | What am I committing to? | [real] | keep, directly under the plans |
| 3 | Full feature comparison | Does the cheaper plan do what I need? | [real] | keep, differences only |
| 4 | Questions about paying and switching | What could go wrong? | [draft] | keep |
| 5 | Two customer quotes, one per agency size | Do agencies my size think it is worth it? | [gap] permissions, owner: client | keep only if named and approved |
| 6 | Contact for larger agencies | We do not fit a plan; who do I talk to? | [real] | merge into the Agency plan |
| 7 | "Trusted by" logo strip | None found | n/a | cut |
| 8 | ROI calculator | None found, and no data to base it on | n/a | cut |

### Plan content [real]

| Plan | Limit | Who it is for | Monthly | Annual | Adds |
| :- | :- | :- | :- | :- | :- |
| Solo | Up to 5 clients | For a freelancer or a two-person shop. | £29 a month | £290 a year | 1 user; scheduled email reports; PDF and live-link reports; email support |
| Studio | Up to 25 clients | For agencies with account managers. | £89 a month | £890 a year | 10 users; your logo and colours; client logins; approval before sending |
| Agency | Unlimited clients | For groups and agencies with compliance needs. | £249 a month | £2,490 a year | Unlimited users; single sign-on; audit log; a named support contact |

### Wireframe

```wire
PAGE      pricing
URL       /pricing
JOB       Work out which plan fits my agency and what it costs for a year, then start a trial without talking to anyone.
PRIMARY   Start free trial -> /signup?plan={plan}
SECONDARY Talk to us -> /contact?topic=agency (Agency plan only)
ENTRY     Header link from product pages (knows what Tessel does). Search for "Tessel pricing" (comparing tools; may not have seen the product).
SOURCES   content-model.md "Pricing"; conversion-plan.md sections 3 and 7; price list v4 [real]

USE SH-header

S1 plans
  why: rank 1. The limit that separates the plans (clients) leads each one, because that is how agencies size themselves.
  a H1 "Priced by the number of clients you report to" (max 50ch)
  b TOGGLE "Billing" [Monthly* / Annual, two months free] ^N1
  c REPEAT plan x3 (Solo, Studio, Agency): name / limit / who it is for (max 60ch) / price line / BTN primary "Start free trial" -> /signup?plan={plan} / LIST x4: what this plan adds ^N2 ^N3
  d P "Every plan includes unlimited reports and data sources. Prices exclude VAT."
  e META "14 days free on the Studio plan. No card needed. Nothing is charged unless you choose a plan." [real]
  @375  stack: a b c(stack) FOLD d e ^N4
  @768  cols 5 3: [a] / [b] then stack: c(row) d e
        > b moves beside a; c unstacks into three equal columns whose parts align across columns (name, limit, price, button, list)
  @1024 cols 8 4: [a] / [b] then stack: c(row) then cols 6 6: [d] / [e]
        > d and e unstack into one row; each plan column is now wide enough for its list items to sit on one line
  @1440 cols 3 9: [a b d] / [c(row) e]
        > a, b and d move into a left rail of 3 columns; the plans take the three columns that the table in S3 uses, so the table reads as their continuation; e moves under the plans
  @1920 hold 1440
        > content capped at 1440 and centred; extra width to margins; plan columns do not widen
  STATE empty, loading, success: n/a (three plans always exist; prices are rendered on the server; the buttons are links)
  STATE error: the account service does not answer for a signed-in visitor => the signed-out page, plus META "We could not load your plan." and LINK "Manage billing" -> /settings/billing
  STATE long: "£2,490 a year" sits on one line at 375 and in a 3-column cell at 1440; who-it-is-for wraps to 3 lines => parts align across columns from 768, so a long line in one plan moves all three buttons together
  STATE short: a plan with fewer than 4 list items => its column ends early; buttons stay aligned because they sit above the lists
  STATE auth(trial): each button reads "Choose {plan}" -> /settings/billing/checkout?plan={plan}; e reads "{n} days left in your trial. Nothing is charged until you choose."
  STATE auth(customer): the current plan shows BADGE "Your plan" and no button; the others show BTN secondary "Switch to {plan}" -> /settings/billing/change?plan={plan} ^N5
  STATE auth(member): buttons are replaced by META "Ask an account admin to change the plan."
  N1 [behaviour] On toggle: every price line updates in place, the change is announced once as a status message (WCAG 4.1.3), and the choice is written to the URL (?billing=annual) so a shared link shows the same prices.
  N2 [content] The price line states the amount charged: "£89 a month" or "£890 a year". An annual price is never shown as a monthly figure. The Agency plan adds LINK "Talk to us" under its button.
  N3 [rationale] Plans run cheapest to dearest at every width. Leading with the dearest at 375 was rejected: a visitor comparing on a phone cannot see that the order was changed.
  N4 [content] At 375 the name, limit and price of the first plan sit above the fold; a is held to 50ch so that this survives.
  N5 [behaviour] Switching to a cheaper plan uses the same button and the same number of steps as switching to a dearer one.

S2 terms
  why: rank 2. Commitment questions are answered beside the price and not left to the FAQ.
  a H2 "Before you start"
  b DL x4 [real]:
      "After the trial" / "Your account pauses on day 15. Nothing is charged until you choose a plan."
      "Billing" / "Monthly plans renew each month, annual plans each year. We email you 14 days before an annual renewal."
      "Cancelling" / "Cancel in Settings in two steps. You keep access until the period you paid for ends."
      "Your data" / "Export every report and table at any time, and for 90 days after you cancel."
  @375  stack: a b
  @768  stack: a b(2 col)
        > b unstacks into two columns of two terms
  @1024 cols 3 9: [a] / [b(2 col)]
        > a moves into a left column
  @1440 hold 1024
        > a sits in the same rail as S1; answers capped at 45ch, and the extra width becomes the gutter
  @1920 hold 1440
        > content capped at 1440 and centred; extra width to margins
  STATE empty, loading, error, success: n/a (static content; all four terms are required)
  STATE long: an answer over 30w => it wraps; the two columns grow together
  STATE short: n/a (fixed copy)
  STATE auth(customer): "After the trial" is dropped; "Billing" reads "Your {plan} plan renews on {date}."

S3 compare
  why: rank 3. Eighteen attributes across three plans is a table and nothing else.
  a H2 "Compare every feature"
  b TABLE 4x18: feature / Solo / Studio / Agency, in five groups (Reports, Data sources, Branding, Team and access, Support) ^N6 ^N7
  @375  stack: a b(as TABS [Solo / Studio* / Agency]) ^N8
  @768  stack: a b
        > b becomes a full table with all three plan columns; the TABS are dropped
  @1024 stack: a b
        > b adds a visible description (max 80ch) under each feature name; below 1024 it sits behind "What is this?"
  @1440 hold 1024
        > the feature column takes the 3-column rail and the plan columns sit exactly under the S1 plans
  @1920 hold 1440
        > content capped at 1440 and centred; extra width to margins
  STATE empty, loading, error, success: n/a (static content, rendered on the server)
  STATE long: a feature name at 40ch wraps to 2 lines => cells never truncate
  STATE short: n/a (fixed content)
  STATE auth(customer): the visitor's plan column is headed "{plan}, your plan"
  N6 [content] Rows identical for all three plans are removed from the table and stated once in S1.d. The table shows differences only.
  N7 [a11y] Every cell has text: "Included", "Not included" or the limit. Never a tick or a dash alone. Row and column headers are marked up as headers.
  N8 [behaviour] At 375 the feature column and one plan column show. The TABS choose the plan, stick below SH-header while the table is in view and never cover a focused control (WCAG 2.4.11). Default is the plan in the URL, else Studio.

S4 questions
  why: rank 4. Nine questions taken from sales and support email, in the customers' wording.
  a H2 "Questions people ask before they pay"
  b ACCORDION x9: question / answer (max 60w) (first open)
  c P "Something else? Email billing@tessel.example and a person replies within one working day." [real]
  @375  stack: a b c
  @768  cols . 6 .: [a b c]
        > the block is inset one column each side to hold the measure
  @1024 cols 3 . 8: [a] / [b c]
        > a moves into a left column; b stays an accordion
  @1440 cols 3 9: [a] / [b(as DL, 2 col) c]
        > b becomes an open two-column list: with room to show all nine answers, hiding them saves nothing
  @1920 hold 1440
        > content capped at 1440 and centred; extra width to margins
  STATE empty: fewer than 3 questions published => the section is not rendered and c moves to the end of S2
  STATE loading, error, success, auth: n/a (static content)
  STATE long: an answer over 60w => it wraps; no accordion inside an accordion
  STATE short: 3 to 5 questions => b is open at every width (as DL)

S5 proof
  why: rank 5. Evidence that agencies of each size pay and stay. If permissions do not arrive the section is cut, not filled.
  a QUOTE ~30w [gap]: a Solo-size owner on the hours the monthly report used to take; by: full name, role, agency. Owner: client
  b QUOTE ~30w [gap]: a Studio-size agency on client logins replacing emailed PDFs; by: full name, role, agency. Owner: client
  @375  stack: a b
  @768  cols 4 4: [a] / [b]
        > the quotes unstack side by side
  @1024 cols . 5 5 .: [a] / [b]
        > inset one column each side
  @1440 cols . . . 4 . 4: [a] / [b]
        > the quotes move right of the empty rail, in line with the plans and the table
  @1920 hold 1440
        > content capped at 1440 and centred; extra width to margins
  STATE empty: no approved quote => the section is not rendered
  STATE short: one approved quote => it is set alone, 6 columns wide from 1024; never a placeholder second quote
  STATE long: a quote over 40w => edited down with the speaker's approval, not truncated
  STATE loading, error, success, auth: n/a (static content)

USE SH-footer

PAGE STATES
  signed in: SH-header shows the account menu in place of "Start free trial"; sections follow their auth states
  no JavaScript: prices render on the server for the billing option in the URL; S1.b is a pair of links; S3.b renders as the full table and scrolls sideways inside its own container at 375
```

### Open questions

1. Named, approved quotes for S5. Owner: client, before design starts.
2. Can S3.b be generated from the entitlement data the app uses, so the table cannot drift from the product? Owner: frontend-architect.
3. Confirm the wording of S2.b with whoever owns the terms of service. Owner: client.
