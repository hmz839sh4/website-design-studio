# Worked examples in full

Read this to see a finished proto-persona, forces table, scenario, journey map and requirements table before writing your own. Both projects are fictional: finding IDs, counts and percentages show the format only.

## Example 1: private dental clinic

Two dentists, one hygienist, one location. Evidence held: six months of analytics (F-1), search queries (F-2), reception staff's account (F-4), a two-week reception call log (F-5), 50 public reviews coded (F-7). No patient was interviewed.

Status: Proto-personas. Real users reached: none. 3 of P1's 10 attributes rest wholly on grade A or B evidence, and 2 more in part.

### P1 The overdue returner (primary)

To validate: five interviews with patients who joined in the last three months, run by the practice manager.

| Attribute | Content | Grade | Finding |
| :- | :- | :- | :- |
| Situation | Adult who has not seen a dentist for three years or more and now has a problem | C | F-4 |
| Job | When a tooth problem I have ignored starts to hurt or show, I want a dentist who will fix it without judging me or surprising me on cost, so I can stop dreading it | D | built from F-4, F-7 |
| Trigger | Pain, a broken tooth, or an event with photographs | B | F-5: 22 of 61 calls ask for a same-day slot |
| Current way | Painkillers and postponing | D | |
| Questions before acting | 1. What will a first visit cost? 2. Will they lecture me? 3. Who will treat me? 4. How soon? | B, B, D, B | F-5, F-7 |
| Anxieties | Being judged; pain; an open-ended bill | B, B, D | F-7: 14 of 50 reviews mention being put at ease |
| Context of use | Phone, evening, alone | A | F-1: 68% of sessions on phones; 41% between 19:00 and 23:00 |
| Their words | "check-up", "scared of the dentist", "emergency appointment" | A | F-2 |
| Success | Booked without a phone call, knowing the fee | D | |
| Will skip | Equipment lists, the clinic's history, treatment brand names | D | |

| Force | Content | Grade | Answer on the site (page) | REQ |
| :- | :- | :- | :- | :- |
| Push | Pain; embarrassment about how teeth look | C | Emergency route; plain words about common problems (emergency page) | REQ-1 |
| Pull | A named dentist known for putting people at ease | B | Real portraits, first-person introductions (team page) | REQ-4 |
| Anxiety | Cost unknown; fear of a lecture | D, B | First-visit fee and what happens (new patient page) | REQ-3 |
| Habit | Putting it off again tonight | D | A booking that takes under a minute, no phone call | REQ-5 |

### S1 (P1): the tooth that broke on Sunday

- Trigger: part of a back tooth has broken off; it does not hurt much yet.
- Setting: phone, Sunday evening, at home, alone, ten minutes.
- Entry point: a search for a dentist nearby, then the map listing.
- Goal: know what it will cost to be seen this week and get a slot.
- End state: an appointment booked, or the clinic's number saved for the morning.

### J1: the tooth that broke on Sunday

Moments of truth: Evaluate, Book.

| Stage | Goal | Questions | Channel | Emotion | Drop-off risk | Answer (page) | REQ |
| :- | :- | :- | :- | :- | :- | :- | :- |
| Trigger | Decide whether it can wait | Is this urgent? | Phone search | Anxious [C] | Lands on a general home page with no urgent route | What counts as urgent; same-day call route and its fee (emergency page) | REQ-1 |
| Shortlist | Find two clinics that feel safe | Will they judge me? What do others say? | Map listing, review site, site | Wary [B] | Stock photographs; no real team; listing hours wrong | Real portraits; review excerpts with source; correct listing data (team page, home) | REQ-4, REQ-2 |
| Evaluate | Know the cost and what will happen | What does a first visit cost and include? | Site | Guarded [D] | "Prices on request" | Fee, length and steps of a first visit, above any form (new patient page) | REQ-3 |
| Book | Commit without phoning | Can I book now? What if I must cancel? | Site, booking system | Relieved or stalled [D] | Medical history demanded before a slot is offered | Four-field booking; cancellation terms beside the button (booking) | REQ-5 |
| Before the visit | Not back out | What do I bring? Where do I park? | Confirmation page, email, text | Nervous [C] | Silence until the day | What happens, who to ask for, directions (confirmation page and message) | REQ-6 |

### Page requirements

| REQ | Persona | Stage | The page must let them know or do | Page type | Priority | Grade | Consumer |
| :- | :- | :- | :- | :- | :- | :- | :- |
| REQ-1 | P1 | Trigger | Tell an urgent case from a routine one and reach same-day help in one action | Emergency page | Must | B | IA, wireframing |
| REQ-2 | P1 | Shortlist | Find the same hours, address and phone on the site as on the map listing | Home, contact | Should | C | wireframing |
| REQ-3 | P1 | Evaluate | Learn the first-visit fee, its length and its steps before any form | New patient page | Must | B | wireframing |
| REQ-4 | P1 | Shortlist | See who will treat them: name, registration, a real photograph, their own words | Team page | Must | B | wireframing |
| REQ-5 | P1 | Book | Book a first visit with no phone call and four fields or fewer | Booking | Must | D | wireframing, conversion-rate-design |
| REQ-6 | P1 | Before | Know what to bring, where to park and who to ask for | Confirmation | Should | C | wireframing |

Top tasks: 1 get seen urgently (B); 2 find the first-visit fee (B); 3 book a first visit (D); 4 see who the dentists are (B); 5 find hours and location (A).

Assumption carried: online booking is wanted (REQ-5 is a Must on D evidence). Check: interviews before wireframes; a booking-start event at launch.

## Example 2: procurement-led B2B software purchase

A vendor of workforce scheduling software sold to organisations of 500 to 5,000 staff. Evidence held: the founder's notes on nine deals (F-2) and fourteen requests for proposal received from buyers (F-3). No buyer was interviewed.

Status: Proto-personas. Real users reached: none in person; F-3 is first-hand written material from buyers (B).

Roles: operations manager (user, the product's primary persona, P1), head of operations (champion), procurement lead (P2), security reviewer (P3), finance approver. P2 is mapped here because four of nine recorded deals were lost at that stage (F-2, C).

### P2 The procurement lead (primary for this journey)

To validate: three conversations with procurement leads at existing customers, arranged by the founder.

| Attribute | Content | Grade | Finding |
| :- | :- | :- | :- |
| Situation | Runs supplier selection for a purchase requested by operations; will not use the product | C | F-2 |
| Job | When the business asks for a tool in this category, I want to qualify vendors against our mandatory requirements quickly, so I can present a shortlist that will not fail security or legal review later | C | F-2, F-3 |
| Current way | A requirements spreadsheet sent to each vendor | B | F-3: 14 of 14 arrived as spreadsheets |
| Questions before acting | 1. Do they meet our mandatory requirements? 2. How is it priced? 3. Where is data held? 4. Which certifications do they hold? 5. What are the contract terms? | B | F-3: asked in 14, 12, 13, 14 and 9 of 14 |
| Decision criteria | Compliance first, then total cost, then supplier risk | C | F-2 |
| Anxieties | A vendor that fails security review late; hidden cost; lock-in | C | F-2 |
| Others involved | Security reviewer, legal, finance approver, the requesting team | B | F-3 |
| Context of use | Desktop, spreadsheet open, copying answers and forwarding links | D | |
| Their words | "data residency", "single sign-on", "total cost of ownership", "exit terms" | B | F-3 |
| Success | Every mandatory row answered from public material, with a document to attach | D | |

| Force | Content | Grade | Answer on the site (page) | REQ |
| :- | :- | :- | :- | :- |
| Push | A deadline from operations; an audit finding on the current tool | D | Not addressed to this persona; covered for P1 | none planned |
| Pull | Vendors whose answers are public and documented | C | Requirements summary and downloadable pack (trust page) | REQ-10, REQ-12 |
| Anxiety | Failed security review; hidden cost; lock-in | C | Certifications held, data location, pricing logic, exit terms (trust, pricing, legal pages) | REQ-11, REQ-13 |
| Habit | Renew the incumbent; stay on the preferred supplier list | D | Migration and onboarding timeline (onboarding page) | REQ-14 |

### S2 (P2): filling in the supplier spreadsheet

- Trigger: operations has named three vendors and wants a decision this quarter.
- Setting: desktop, office, an hour set aside, the requirements spreadsheet open.
- Entry point: the vendor's home page from a link in an email, then looking for anything about security or pricing.
- Goal: answer the mandatory rows and decide whether this vendor stays on the list.
- End state: rows filled from public pages, documents downloaded, one email sent with the remaining questions.

### J2: filling in the supplier spreadsheet

Moments of truth: Qualify, Security and legal review.

| Stage | Goal | Questions | Channel | Emotion | Drop-off risk | Answer (page) | REQ |
| :- | :- | :- | :- | :- | :- | :- | :- |
| Intake | Understand what was asked for | What does this product do, in one line? | Email, site | Neutral [D] | Home page speaks only to users | One-line statement of what it is and for whom (home) | P1's REQ |
| Longlist | Remove vendors that cannot comply | Do they meet our mandatory requirements? | Site, review sites | Wary [D] | Requirements scattered or gated | One summary: sign-on, hosting regions, certifications held (trust page) | REQ-10 |
| Qualify | Compare cost on equal terms | How is it priced, and what drives the total? | Site, spreadsheet | Guarded [C] | "Contact sales" with no pricing logic | Pricing model, what drives cost, what is included (pricing page) | REQ-11 |
| Security and legal review | Pass documents to reviewers | Can I get the documents without a call? | Site, email | Impatient [D] | Documents only after a sales conversation | Downloadable security pack, data processing terms, service levels (trust and legal pages) | REQ-12, REQ-13 |
| Contract and onboarding | Reassure the requester on timing | How long until it is in use? | Calls, site | Unknown [D] | No timeline | Onboarding steps and typical duration (onboarding page) | REQ-14 |

### Page requirements

| REQ | Persona | Stage | The page must let them know or do | Page type | Priority | Grade | Consumer |
| :- | :- | :- | :- | :- | :- | :- | :- |
| REQ-10 | P2 | Longlist | Check the mandatory requirements in one place: sign-on, hosting regions, certifications actually held | Trust page | Must | B | IA, wireframing |
| REQ-11 | P2 | Qualify | Understand the pricing model and what drives cost, without a form | Pricing page | Must | B | wireframing, conversion-rate-design |
| REQ-12 | P2 | Review | Download the security documentation without a sales call | Trust page | Must | B | wireframing |
| REQ-13 | P2 | Review | Read data processing terms, service levels and exit terms | Legal pages | Should | B | IA |
| REQ-14 | P2 | Onboarding | See the onboarding steps and how long they usually take | Onboarding page | Should | D | IA, wireframing |

Conflict recorded: P1 (the user) needs the product shown first on the home page; P2 needs a route to trust and pricing. P1 wins the first screen; P2 gets "Security" and "Pricing" in the global navigation (passed to `information-architecture`).

Gap recorded: REQ-10 says "certifications actually held", and the vendor's certification is still in progress. Until it is granted the page says so plainly; nothing is implied.
