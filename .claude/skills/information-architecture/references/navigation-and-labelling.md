# Navigation and labelling

Read when designing navigation systems or naming labels (Method steps 4 and 5).

## The four systems

| System | Where | Holds | Size discipline |
| :- | :- | :- | :- |
| Global | Every page | The four to seven primary destinations | Seven or fewer [convention] |
| Local | Within a section | The section's children or siblings: side nav, tabs, prev and next | Matches the section's shape, not a default |
| Utility | Every page, quiet | Search, account, language, basket, contact | Three or fewer visible |
| Footer | Every page | Every section, legal, contact, social | The one place depth is free |

Rules:

- The global nav answers "where can I go?"; the local answers "where am I within this?"; the footer answers "where is everything?". A global nav with twelve items is doing the footer's job in the wrong place [studio opinion].
- The current section's global label is marked in the built page (the "you are here" state); that state is component-architecture's to specify, this skill's to require.
- Search enters the utility row only when the content volume justifies it (a rule of thumb: over about 30 pages or a docs set [convention]); a search box on a six-page site is an admission the structure failed.
- Local navigation pattern per section shape: a stable set of children takes a side nav or tabs; a reading sequence takes prev and next; a short set of three or fewer takes in-page anchors.

## Mobile

- The global nav collapses into one labelled menu control ("Menu", not an icon alone [established, WCAG 2.4.4 territory]); the pattern is chosen here so wireframes do not invent a third one.
- Local side navigation moves into the page (collapsible sections or a select) at 768 and below; tabs scroll horizontally as one control.
- The utility row stays visible; the footer stays a footer. Nothing moves into the menu that is not in the desktop nav: the menu is a collapse of systems, not a new structure [studio opinion].

## Labelling rules

1. Plain words the visitor uses; the client's internal vocabulary stays internal. "Stay" beats "Accommodation Solutions" every time it is tested [studio opinion, and it usually is].
2. Nouns for destinations, verbs for actions. "Enquiry" is a page; "Enquire" is a button. Mixing them puts a verb where a destination belongs.
3. No two labels in the same system share a first word; "Our Rooms" and "Our Story" become "Rooms" and "The House" [convention, scannability].
4. A label makes a promise the page keeps: "Pricing" must show prices, not a form to request a call.
5. No label needs a tooltip, a subtitle or a moment of thought. Label length: one or two words; three at the outside.
6. Home is labelled Home or the wordmark; a "Home" item beside the wordmark is duplication.

## The recognition test

Five to eight people outside the project, async is fine (a shared message with the label list, no explanations given):

- Per label: "Where would you click to <task>?" One task per label, drawn from the personas' journeys.
- Per hesitation or wrong answer: the label is renamed or the structure is at fault; find out which before changing words.
- Record raw answers in the sitemap file; a test nobody can fail proves nothing, and a test nobody took proves less.

## Labelling the unglamorous

- 404: a plain apology, the global nav, a search or the sitemap's top tasks, never a bare joke and a dead end.
- Legal pages keep their conventional names (Privacy, Terms); clarity beats brand voice in the utility row.
- Pagination and filter labels follow the index patterns (editorial-design) and the component specs (component-architecture); this file fixes only their words: "Next", "Filter", honest counts.
