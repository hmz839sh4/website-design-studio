# Forms and pricing: detailed rules

Read this when specifying a form or a pricing block for `conversion-plan.md` or a wireframe. It holds the field, validation and price-presentation rules that SKILL.md steps 5 and 7 summarise. Form code belongs to frontend-engineering, state styling to micro-interactions, the WCAG audit to accessibility-audit.

## Part A. Forms

### A1. Decide each field

Put every proposed field through these questions in order and record the verdict in the plan's field table.

1. Is it needed to deliver the very next step the visitor asked for (send the quote, book the call, ship the order)? Keep it, required.
2. Is it needed later but not now? Defer it to the confirmation step, onboarding or the first conversation.
3. Can it be inferred or looked up (company from email domain, town from postcode, card type from number)? Do not ask.
4. Does someone "want to have it"? Ask who reads it and which decision it changes. No named reader and decision: cut. If it survives, it is optional and last.

Usual verdicts [convention]:

| Field | Verdict |
| :- | :- |
| Confirm email | Cut. Show the address back on the confirmation step with a link to correct it |
| Confirm password | Cut. One field with a show-password control |
| Title or salutation | Cut unless the law or the culture requires it |
| First and last name | One "Full name" field unless a downstream system truly needs two |
| Phone | Optional, with the reason for asking ("Only if we cannot reach you by email"). Required only when the service is a call |
| Company size, budget, timeline | Defer. Qualifying questions before any value is given is the commonest lead-form friction |
| "How did you hear about us?" | Defer to the confirmation step, optional. Attribution is our need, not theirs |
| Date of birth | Only where the law or the service requires it, with the reason stated |
| Marketing consent | An unticked checkbox, separate from the terms |
| CAPTCHA | Not by default. See A6 |

### A2. Layout and labels

- One column [convention]. Exception: short inputs that form one answer, such as expiry month and year.
- A visible label above every field. Placeholder text is never the label: it disappears on input, and the HTML Standard says placeholder should not be used as an alternative to a label [established]. Help needed while typing sits between the label and the field.
- Mark the minority. If most fields are required, write "(optional)" on the others and say nothing on the rest. Never an asterisk without a legend.
- Field width hints at the length of the answer: postcode short, email long.
- Order follows how the visitor thinks, easiest first, payment or sensitive details last.
- More than about seven fields, or two distinct topics: split into steps, one topic per step, "Step 2 of 3" stated, Back keeps every answer [studio opinion on the number].
- One primary button labelled with the outcome ("Request my quote"). No Reset button.
- Beside the button, say what happens next, in words the client has confirmed ("We reply within one working day").
- Never ask twice in one process for something already given (WCAG 3.3.7 Redundant Entry) [established].

### A3. Input types and autocomplete

The tokens are from the HTML Standard. WCAG 1.3.5 Identify Input Purpose (AA) expects fields that collect information about the user to expose their purpose, which these tokens do [established].

| Field | `type` | `inputmode` | `autocomplete` |
| :- | :- | :- | :- |
| Full name | text | | name |
| Given name, family name | text | | given-name, family-name |
| Email | email | | email |
| Phone | tel | | tel |
| Company | text | | organization |
| Job title | text | | organization-title |
| Street address | text | | address-line1, address-line2 |
| Town or city | text | | address-level2 |
| County, state or region | text | | address-level1 |
| Postcode | text | numeric only where codes are all digits | postal-code |
| Country | select | | country or country-name |
| Card number | text | numeric | cc-number |
| Name on card | text | | cc-name |
| Expiry | text | numeric | cc-exp |
| Security code | text | numeric | cc-csc |
| New password | password | | new-password |
| Current password | password | | current-password |
| One-time code | text | numeric | one-time-code |
| Date of birth | three text fields | numeric | bday-day, bday-month, bday-year |

- `type="number"` is for quantities only. The HTML Standard calls it inappropriate for input that merely consists of digits, such as card numbers or postal codes, and points to `type="text"` with `inputmode` [established].
- Accept what people type: spaces in phone and card numbers, any letter case in postcodes, a leading plus sign. Normalise on the server. Never make the visitor match the storage format.
- Never block paste in password or code fields. Password managers and paste are the help that WCAG 3.3.8 Accessible Authentication (Minimum) relies on [established].
- Two to five options: radio buttons, all visible. Longer known lists: a select. A date near today (a booking): a picker. A remembered date (birth): typed day, month and year [convention].

### A4. Validation timing

1. Never validate a field while the visitor is typing in it for the first time.
2. Validate on leaving the field, and only if something was entered. An empty required field is reported on submit, not on tabbing past it.
3. Once a field shows an error, re-check on every keystroke and clear the message the moment the value is valid.
4. Show a positive confirmation only where the check tells the visitor something they could not know: username available, address found, code applied. No green tick on every field.
5. On submit with errors: keep every value and show each message beside its field. If the form is longer than one screen, add a summary at the top that links to each field and move focus to it; otherwise move focus to the first field in error.
6. Help that prevents an error (password rules, a character count) is visible from the start and updates live. That is guidance, not validation.
7. Do not disable the submit button to signal an incomplete form: a disabled button cannot say what is missing. Let the visitor press it, then tell them [studio opinion].
8. On a server or network failure: say what happened, keep every value and offer another route, such as a phone number.

The timing rules are [convention]. The requirements behind them are [established]: errors identified in text (WCAG 3.3.1), a correction suggested when one is known (3.3.3), status messages announced without moving focus (4.1.3), and a review, confirmation or undo step for legal and financial commitments (3.3.4).

### A5. Error messages

Say what is wrong and how to put it right, in the field's own words, as text beside the field. Never colour alone, never blame, never a code, never a cleared field.

| Instead of | Write |
| :- | :- |
| "Invalid input" | "Enter an email address in the format name@example.com" |
| "Required" | "Enter your company name" |
| "Invalid date" | "Choose a date from tomorrow onwards" |
| "Error 422" | "We could not send your request. Nothing was lost. Try again, or call 020 7946 0100" |

### A6. Spam protection

In this order [studio opinion]: server-side validation and rate limiting; a honeypot field that real visitors and assistive technology never meet; a minimum time before submit; and only if measured abuse continues, a challenge. A visible challenge taxes every real visitor to stop a few bots, and puzzles are a known accessibility barrier.

### A7. After submit

- The confirmation says what happens next, who will be in touch and by when (a time the client commits to), and repeats what was submitted.
- It offers one useful next step: choose a call slot, answer the deferred questions, read the one relevant guide.
- The same content goes out by email.

## Part B. Pricing presentation

| Pattern | Pitfall | Rule |
| :- | :- | :- |
| Tier table, two to four plans | Tiers told apart only by long feature lists | Lead each plan with the one limit that separates it and a "who it is for" line. Four plans at most [convention]. Cheapest to dearest at every width |
| Recommended plan | An invented "Most popular" badge | Use only a true label: "Most chosen" with the client's data and date on file, or stated advice such as "Recommended for teams of 5 to 20". Otherwise no badge |
| Monthly and annual toggle | An annual price shown per month, "billed annually" in small print | Show the amount charged and when: "£890 a year". A monthly equivalent may sit beside it, never instead of it. The default period is visible |
| Reference price (was, now) | An invented or inflated earlier price | Only a price really charged before, for a meaningful period, confirmed in writing by the client. Reference pricing is regulated in many markets; the legal check is the client's |
| Per seat or usage pricing | Units nobody can estimate ("credits") | A calculator, or three worked examples at realistic sizes with totals |
| "Contact us" pricing | Small buyers forced into a call to learn they cannot afford it | A starting price or typical range and what moves it; what the call involves and how long it takes |
| Free trial | Silent conversion to paid | Beside the button: length, whether a card is needed, exactly what happens on the last day, and that a reminder precedes any charge |
| Consumer subscription | Terms discovered at checkout | Beside the price: price per period, frequency, minimum term if any, how to pause or cancel, next charge date |
| Total cost | Fees, delivery or tax appearing at the last step | Every unavoidable cost shown before the visitor commits. Say whether tax is included; in B2B write "excluding VAT" by the price |
| Feature comparison | Rows of identical ticks | Differences only. Shared features stated once as "Every plan includes". Cells in words, not ticks alone |
| Decoy tier | A plan built to be rejected so another looks cheap | Refuse [studio opinion]. Every tier must be a sensible choice for some real customer |
| Charm prices (.99) | Used by habit on a premium brand | A brand decision, not a conversion rule [studio opinion]. Record it in the plan |

The stranger check for any pricing block: within a minute, could someone who has never seen the product say what they pay today, what they pay later and when, what they get, and how they stop? Any answer that needs the FAQ moves up beside the price.
