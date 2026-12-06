# Heuristic evaluation protocol

Read this before evaluating an existing site in phase 2. It gives the procedure in a real browser, Nielsen's ten usability heuristics with probes written for websites, the severity scale and the record format.

## What this method is and is not

A heuristic evaluation is an expert inspection: an evaluator walks real tasks and judges the interface against recognised principles. It finds likely problems cheaply. It does not show what users do. Nielsen Norman Group's own guidance says heuristic evaluation cannot replace research with users [established]. Every finding is therefore written as a verified site fact plus a predicted impact, graded C at best.

## Before you start

1. **Tasks.** Take three to five top tasks from the brief, each with a start point and an end state: "From a search result for the hotel's name, check availability for two nights and reach the payment step." Tasks stated as "look at the home page" produce opinions, not findings.
2. **Entry pages.** Add the pages people actually land on. If analytics is supplied, use the top landing pages; otherwise the home page plus one deep page per task.
3. **Baseline run.** From the studio root:

```
node tools/qa/run-qa.mjs --url <live-url> --out projects/<slug>/02-research/baseline --paths /,/rooms,/contact --skip browsers --label existing-site
```

Read `report.md` in that folder first. It gives site facts for the listed paths: horizontal overflow per width, console errors and failed requests, broken links, form controls without labels, axe violations, Lighthouse lab scores. Quote numbers from the report with its path. Lighthouse values are lab values, not what real users experienced. Exit code 1 means a hard gate failed, which on an existing site is a finding, not a tool fault; exit code 2 is a tool error to report.

4. **Conduct on a live site.** Never complete a real booking, purchase, payment or enquiry. Trigger validation with empty or plainly invalid input only. Do not create accounts. If a task cannot be judged without submitting, stop and ask the Creative Director whether the client has a test route.

## Procedure in the browser

Use the Playwright MCP tools (`mcp__playwright__*`): navigate, resize, snapshot, take screenshot, click, type, press key, console messages, network requests.

1. Resize to 1440 wide. Walk the task once without judging, to learn the flow (pass one).
2. Walk it again and judge every step against the ten heuristics (pass two). Two passes is the procedure Nielsen Norman Group describes [established].
3. Resize to 375 wide and repeat pass two. A resized desktop browser shows the layout at that width; it is not a phone, has no touch input and no mobile browser chrome. Say so under limits.
4. At each step take a screenshot and store it under `projects/<slug>/02-research/baseline/walkthrough/` named `<task>-<step>-<width>.png`. Use the snapshot (the accessibility tree) to read control names, roles and heading order without guessing from pixels.
5. Run the keyboard once per task at 1440: Tab through, activate with Enter or Space, close overlays with Escape. Note where focus is lost or invisible.
6. Check console messages and failed network requests during the task flow, not only on page load.
7. Review the baseline screenshots at all six widths (375, 390, 768, 1024, 1440, 1920) for the entry pages.

## The ten heuristics with website probes

Names as published by Jakob Nielsen and Nielsen Norman Group, spelling anglicised [established]. Cite a finding by number and name.

| # | Heuristic | Probe on a website |
| :- | :- | :- |
| 1 | Visibility of system status | Is the current page marked in the navigation? Does a multi-step flow show the step and what remains? After a click that takes time, is there feedback? After submitting, is there a clear confirmation and a next step? Does the basket or selection count update? |
| 2 | Match between system and the real world | Are labels the words customers use (compare with reviews and search queries) or internal terms? Is information in the order people need it: price and availability before a form? Are dates, currency and units local? |
| 3 | User control and freedom | Does the browser Back button work at every step, including inside overlays and booking engines? Can a selection be changed without starting again? Does every overlay have a visible close and respond to Escape? Can moving content be paused? Can filters be cleared in one action? |
| 4 | Consistency and standards | Does the same label always lead to the same place? Do links look like links and buttons like buttons? Are web conventions kept: logo links home, basket and account top right, underlined or clearly coloured links? Is the primary action worded the same on every page? |
| 5 | Error prevention | Do date pickers refuse impossible dates? Are formats tolerated (spaces in phone numbers, upper or lower case postcodes)? Is required information stated before the user submits? Is a destructive action confirmed? |
| 6 | Recognition rather than recall | Are the main options visible, or hidden behind a menu at widths where there is room? Does a booking or checkout keep the chosen dates, items and price in view at each step? Do fields have persistent labels, not placeholders that vanish? |
| 7 | Flexibility and efficiency of use | Are there faster routes for people who know what they want: search, filters, sort, direct links? Do forms carry `autocomplete` attributes so browsers can fill them? Are phone numbers `tel:` links? Does the URL keep filter state so a view can be shared? |
| 8 | Aesthetic and minimalist design | In the first screen at 375 and 1440, can you name the page's purpose and its primary action? Count competing calls to action. What pushes the key facts below the first screen: carousels, pop-ups, banners, decorative blocks? The heuristic concerns irrelevant information, not visual style. |
| 9 | Help users recognise, diagnose and recover from errors | Submit an empty form and an invalid email; open a mistyped URL; search for a nonsense term. Is each message in plain language, beside the problem, saying how to fix it, with entered data kept? Does the 404 page and the empty search offer routes onward? |
| 10 | Help and documentation | Is a contact route reachable from every page? Do the FAQs answer the questions in the support data? Are delivery, returns, cancellation and price terms linked at the point of decision, not only in the footer? |

One problem can breach several heuristics. Record the one that best explains the harm and list the others.

## Severity

Use the studio's four levels (`.claude/rules/quality-standards.md`). Judge by Nielsen's three factors [established]: frequency (how many people meet it), impact (can they get past it) and persistence (once, or every time).

| Level | Definition | Nielsen's 0 to 4 scale |
| :- | :- | :- |
| blocker | A top task cannot be completed, or most people will fail it | 4, usability catastrophe |
| major | A top task is completed only with a workaround or real difficulty, or a secondary task is blocked | 3, major problem |
| minor | Slows or irritates; people get past it unaided | 2, minor problem |
| polish | Cosmetic; fix if time allows | 1, cosmetic problem |

Rate severity after the walk, not during it, and rate from the task's point of view: a flaw on the route to booking outranks the same flaw on the press page.

## Record format

```markdown
| ID | Where | What happens (site fact) | Heuristic | Severity | Evidence | Predicted impact |
| :- | :- | :- | :- | :- | :- | :- |
| H-07 | /rooms, 375, "Check availability" button | The button sits 3,900 px down the page, below a 14-image gallery; no price is shown before the booking engine opens | 6 Recognition rather than recall; also 8 | major | baseline/walkthrough/book-02-375.png | People on phones may leave before learning whether dates and budget fit (C) |
```

The example row is illustrative. Rules for the record:
- "What happens" is reproducible by anyone following "Where". No adjectives, no "users".
- "Predicted impact" always carries its grade. If analytics corroborates it, cite the finding ID and say "corroborated".
- A breach of WCAG 2.2 AA or a hard-gate failure in the baseline is a requirement regardless of user evidence. Record it and point to `accessibility-audit` or `visual-qa` for depth; do not attempt the full audit here.

## What works

List at least three things the current site does well for the top tasks, with evidence, under "What works and must survive". Redesigns routinely remove a working route (a phone number in the header, a price table, a direct booking link) because nobody wrote down that it worked.

## Second evaluator

Nielsen Norman Group recommends that three to five people evaluate independently and do not see each other's notes until finished [established]. In the studio:
1. Ask the Creative Director to assign a second agent (the ui-ux-designer or design-critic) the same tasks and this protocol.
2. Neither evaluator reads the other's record first.
3. Merge: keep the union of problems, combine duplicates, and where severities differ keep the higher with both reasons.
4. If no second pass happens, write "single evaluator" under limits.

## Limits to state in the findings

- No user was observed. Impacts are predictions.
- Inspections produce false alarms as well as misses; a finding corroborated by analytics or support data outranks one that is not.
- One evaluator, or two. Widths emulated in a desktop browser. Lighthouse lab values only.
- Pages and tasks covered, and those not covered.
