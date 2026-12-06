# Worked example: restaurant home page

Read this when wireframing a content-led page for a venue, shop or local service, or when you need a complete page in the notation to imitate. Marram is fictional. Grammar: `notation.md`.

What to notice:

- The priority guide put booking and today's hours in the first screen, merged two blocks into it and cut the newsletter block.
- No two sections share a structure: a form, a priced list, label and value pairs beside a map, open questions and answers, an editorial split. There is no card grid: nothing here is a set of parallel, browsable items.
- Every change line names a move. Where a composition holds, it says where the extra width goes.
- S1 was corrected by its greybox (`../templates/greybox.html`). The first draft stacked the form at 375 and kept a 4:5 image at 1440; the captures showed the button below the fold line at both, hence `d(2 col)` and `e(4:3)`.

## home: Home

### Priority guide

| Rank | Block | Visitor question | Copy | Verdict |
| :- | :- | :- | :- | :- |
| 1 | Booking: date, guests, time | Can I get a table when I want one? | [real] | keep, first screen |
| 2 | This week's menu with prices | What will I eat and what will it cost? | [real] | keep |
| 3 | Hours, address, phone | Are you open, and where are you? | [real] | keep; today's hours also in first screen |
| 4 | The room and the idea | What is it like to be there? | [draft] | merge into rank 1: one image, two lines |
| 5 | Diets, children, access, dogs, groups | Will it work for my party? | [gap] access details, owner: client | keep |
| 6 | Kitchen and suppliers | Where does the food come from? | [draft] | keep, short |
| 7 | Guide listings | Do people who know food rate it? | [real] | merge into rank 1: one line |
| 8 | Private dining enquiry | Can I bring twelve people? | [real] | move to /private-dining; link from rank 5 |
| 9 | Newsletter sign-up | None found in research | n/a | cut; link in footer |

### Wireframe

```wire
PAGE     home
URL      /
JOB      Decide whether Marram suits tonight or a date ahead and book a table, or get the hours and address at a glance.
PRIMARY  Book a table -> sheet:booking (labelled "Find a table" where date, guests and time are already on screen)
ENTRY    Search for the name and map listings (wants hours, menu, a table). Instagram (saw a dish; wants price and feel).
SOURCES  content-model.md "Home"; narrative.md section 2; menu supplied 28 November [real]

SH-header
  why: the way home and the booking action are reachable from every page at every width
  a LINK "Marram" -> /
  b NAV [Menu / Find us / Private dining / Vouchers]
  c BTN primary "Book a table" -> sheet:booking
  @375  cols 2 1 1: [a] / [b(as MENU)] / [c] ^N1
  @768  hold 375
        > extra width becomes space between a and b
  @1024 cols 2 7 3: [a] / [b] / [c]
        > b becomes a visible NAV; the MENU button is dropped
  @1440 hold 1024
        > extra width becomes space between a and b
  @1920 hold 1440
        > header content capped at 1440 and centred; its background bleeds
  STATE empty, loading, error, success, long, short, auth: n/a (fixed content, no accounts)
  N1 [a11y] Source order is wordmark, navigation, button at every width, so focus order matches what is seen (WCAG 2.4.3). The header sticks; in-page targets are offset by its height (WCAG 2.4.11).

S1 arrival
  why: ranks 1, 3, 4 and 7 before any scroll. One photograph carries the feel, so there is no separate "about" teaser.
  a H1 "Wood-fired cooking on the quay at Wellsby"
  b P "Thirty-eight seats, one fire, and a menu that changes with the boats and the market garden."
  c META "{open-status}" ^N2
  d FORM booking: FIELD date "Date" (default today) / FIELD select[8] "Guests" (default 2) / FIELD select "Time" (15 minute slots) / BTN primary "Find a table" -> sheet:booking ^N3
  e IMG 4:5 "the dining room mid-service seen from the pass: full tables, evening light, nobody posing" focal:centre
  f META "Michelin Guide 2026. Good Food Guide 2026." [real] ^N4
  @375  stack: a b c d(2 col, full) FOLD e(bleed) f
  @390  hold 375
        > nothing moves; the first screen is 177 px taller, so the top of e enters it
  @768  stack: e(bleed, 16:9) a b c d(row) FOLD f
        > e moves above the text and resizes to 16:9; d unstacks into one row of four
  @1024 cols 6 6: [a b c d(2 col) f] / [e(4:5)]
        > e moves beside the text; d returns to two columns, because six columns cannot hold four controls in a row
  @1440 cols 5 . 6: [a b c f] / [e(4:3, bleed)] then stack: d(row) FOLD
        > d becomes a full-width bar under both columns; e resizes to 4:3 so that the bar stays above the fold, and bleeds right
  @1920 hold 1440
        > content capped at 1440 and centred; e stops bleeding; extra width to margins
  STATE loading: after "Find a table" the button reads "Checking tables" and is disabled => wait; after 8 seconds show error(network)
  STATE empty: the sheet opens on "Nothing at 19:30 on Friday 11 December. Nearest tables: 18:45 and 21:15." => choose a nearby time (buttons) or change the date
  STATE error(network): "We cannot check tables right now. Call 01632 960142 and we will book you in." => tel: link; entered values are kept
  STATE success: n/a (the sheet owns confirmation; see page "booking")
  STATE long: a at 60ch wraps to 4 lines at 375 => a is capped at 60ch and b at 90ch in the CMS so that the button in d stays above FOLD
  STATE short: a under 20ch => no change; e never grows to fill the gap
  STATE auth: n/a (no accounts)
  N2 [logic] {open-status} comes from the CMS opening hours and the visitor's clock: "Open now until 22:00", "Opens today at 17:30" or "Closed today. Open Wednesday from 12:00".
  N3 [behaviour] On "Find a table": sheet:booking opens with date, guests and time carried over and never asked again. Below 768 the sheet fills the screen. Closing it returns focus to the button.
  N4 [content] Only listings the client can evidence for the current year. If there are none, f is removed, not replaced with review-site star counts.

S2 menu
  why: rank 2. A menu is a priced list, so it is set as a list. Dish cards were rejected: fourteen dishes are not fourteen products, and the client has photographs of three.
  a H2 "This week"
  b META "Menu for the week of {week-start}. It changes on Wednesdays."
  c LIST x10..16 in four groups under H3 "Snacks", "Small plates", "From the fire", "Puddings": dish name / description (max 70ch) / price / dietary keys ^N5
  d LINK "Full menu and wine list" -> /menu ^N6
  e IMG 3:2 "one plate from this week's menu on the bare table, from above" focal:centre
  @375  stack: a b c d e(bleed)
  @768  stack: a b c(2 col) d e(bleed, 21:9)
        > c unstacks into two columns, split between groups and never inside one; e resizes to 21:9
  @1024 cols 4 . 7: [a b d e(4:5)] / [c(2 col)]
        > a, b, d and e move into a left column that stays in view while c scrolls; d moves up under b
  @1440 cols 3 . 8: [a b d e(4:5)] / [c(2 col)]
        > the left column resizes from 4 to 3 so that dish descriptions stop wrapping
  @1920 hold 1440
        > content capped at 1440 and centred; extra width to margins; the menu measure does not grow
  STATE empty: no menu published this week => the last published menu, with b reading "Sample menu from {date}"; never a heading over nothing
  STATE loading, error, success, auth: n/a (rendered on the server from the CMS; no action; no accounts)
  STATE long: 16 dishes, or a description at 70ch => the description wraps under the name; the price stays on the name line
  STATE short: fewer than 6 dishes (set-menu weeks) => c stays in one column at every width, 6 columns wide from 1024
  N5 [a11y] Dietary keys (v, vg, gf) get a visible legend after the list and a full name for assistive technology. Never colour alone.
  N6 [logic] /menu is an HTML page built from the same CMS entry, not a PDF.

S3 find-us
  why: rank 3 in full. Reference facts, so label and value pairs beside a map, not paragraphs.
  a H2 "Find us"
  b DL x7 hours: day / opening hours ^N7
  c DL x3 contact: "14 Quay Street, Wellsby" / "01632 960142" -> tel: / "hello@marram.example" -> mailto:
  d LINK "Get directions" -> ext:maps
  e MAP "the restaurant, the quay car park and the station" -> ext:maps ^N8
  f P "Pay-and-display parking on the quay, two minutes on foot. Wellsby station is ten minutes away."
  @375  stack: a b c d e(3:2) f
  @768  cols 4 4: [a b] / [c d f] then stack: e(bleed, 21:9)
        > hours and contact unstack into two columns; e moves below both and resizes to 21:9
  @1024 cols 3 3 6: [a b] / [c d f] / [e(1:1)]
        > e moves beside the lists and resizes to 1:1
  @1440 cols 3 3 . 5: [a b] / [c d f] / [e(4:3)]
        > a one-column gap opens before the map; e resizes to 4:3
  @1920 hold 1440
        > content capped at 1440 and centred; extra width to margins
  STATE empty, loading, error, success, auth: n/a (required CMS fields, rendered on the server; no accounts)
  STATE long: split service ("12:00 to 14:30, 17:30 to 22:00") => the hours wrap; the day stays on the first line
  STATE short: a closed day reads "Closed", never a blank value
  N7 [logic] Today's row is marked with the word "Today", not colour alone, from the same data as S1.c.
  N8 [behaviour] e is a static image linked to the map service. No third-party map script loads on this page.

S4 good-to-know
  why: rank 5. Five short answers, set open. Five items do not earn an accordion.
  a H2 "Good to know"
  b DL x5: question / answer (max 45w): "Dietary needs" / "Children" / "Step-free access" [gap] owner: client / "Dogs" / "Groups of nine or more" with LINK "Private dining" -> /private-dining
  @375  stack: a b
  @768  cols 2 6: [a] / [b]
        > a moves into a narrow left column; the answers keep a readable measure
  @1024 cols 3 . 8: [a] / [b(2 col)]
        > b unstacks into two columns of questions
  @1440 hold 1024
        > answers capped at 60ch; extra width becomes the gutter between the two columns
  @1920 hold 1440
        > content capped at 1440 and centred; extra width to margins
  STATE empty, loading, error, success, auth: n/a (static content)
  STATE long: an answer over 45w => it wraps; no "read more"
  STATE short: fewer than 4 questions => b stays in one column at every width

S5 kitchen
  why: rank 6. One short story and one photograph, so an editorial split. Suppliers are a text list, not logos.
  a IMG 4:5 "the hearth with a cook at work: hands and fire, no face needed" focal:lower-third
  b H2 "One fire, short journeys"
  c P ~80w: who cooks, what the fire does to the food, how far the fish and vegetables travel
  d LIST x4..8: supplier / what they supply / place
  @375  stack: a(bleed) b c d
  @768  cols 3 5: [a] / [b c d]
        > a moves beside the text
  @1024 cols 5 . 6: [a] / [b c d(2 col)]
        > d unstacks into two columns
  @1440 cols . 4 . 5 .: [a] / [b c d(2 col)]
        > the block is inset one column each side, a pause between wider sections
  @1920 hold 1440
        > content capped at 1440 and centred; extra width to margins
  STATE empty, loading, error, success, auth: n/a (static content)
  STATE long: 8 suppliers => d keeps two columns; c never exceeds 80w
  STATE short: fewer than 4 suppliers => d is dropped; the places move into c

USE SH-footer

PAGE STATES
  notice: when the CMS notice field is filled (holiday closure, private hire) a text banner sits above SH-header, and S1.d disables the dates inside the closure
  no JavaScript: S1.d submits to /book as an ordinary form; S1.c shows today's hours as text
```

### Open questions

1. Does the booking provider accept date, guests and time passed in from our form? If not, S1.d becomes a single button. Owner: frontend-architect, before design starts.
2. Is there a waiting list for full services? If so it joins S1 `STATE empty`. Owner: client, 12 December.
3. Step-free access details for S4. Owner: client, 12 December.
