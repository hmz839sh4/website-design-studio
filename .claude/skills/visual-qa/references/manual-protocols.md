# Manual protocols

Read before the keyboard, forms, engines and worst-case checks (Method steps 4 to 7).

## The keyboard walk-through

Per page, through the Playwright MCP tools (snapshot, Tab in a loop, click, key press):

1. Tab from the top: the first stop is the skip link if the spec has one; every subsequent stop is visible (the ring) and in reading order.
2. Operate every control: buttons, links, the menu toggle, tabs, any overlay trigger.
3. Open and close every overlay: Escape closes; focus returns to the trigger; the overlay trapped nothing.
4. Any trap, invisible focus or dead stop is a blocker written with the page, the step count and the element.

The walk is manual and stays "not run" until a session does it; axe does not substitute, and neither does a previous run's walk on a changed build [studio rule].

Tool facts that save time (verified in this studio):

- Playwright MCP `browser_resize` works at 375 directly.
- Chrome DevTools MCP `resize_page` cannot go below the browser's minimum window width; for phone widths use its `emulate` with a viewport such as `375x812x1,mobile,touch`.
- Element refs change after a navigation; take a new snapshot before acting on a new page.
- Screenshot file names passed to either server resolve from the workspace root.
- Both servers run headless and isolated: no saved logins, nothing persists between sessions.

## The forms matrix

Per form, three submissions:

| Submission | Checks |
| :- | :- |
| Empty | Every required field's message appears, is tied to its field, and focus lands on the summary or the first error |
| Wrong | Format errors per the conversion rules; the message says what to do; the value survives; the error clears on correction |
| Right | The success state (the confirmation or the inline result) appears and reads correctly |

Then the states: loading (the button or region's loading state exists), error (a network failure path, if the stack can simulate one), empty (a form region with nothing to show, if that state exists). The axe pass catches unlabelled controls; this matrix catches messages that exist but do not help.

## Three engines on Windows

- Chromium, Firefox and WebKit captures come with the full run (`--only browsers` re-runs them alone).
- WebKit on Windows approximates Safari; the report says so, and a WebKit-only finding says "approximation, verify on Safari hardware if the release needs it" [studio rule].
- Cross-engine findings name the engine in the first line; a defect in all three is a defect, a defect in one is a lead with a narrower blast radius.
- Never test on a live third-party host; the engines run against the localhost build only.

## Worst-case content

With the `break-ui` skill's catalogue, applied to the real build through the MCP tools (type into fields, inject via a query parameter where the page reads one):

| Input | Applied to |
| :- | :- |
| A 40+ character unbreakable string | Headings, table cells, form values, URL displays |
| A one-character name | Forms, greetings, initials |
| Empty (zero items) | Every list, grid, feed |
| Huge count (999+) | Pagination, badges, totals |
| Non-Latin text (Arabic, CJK, with combining marks) | Every text container, form fields |
| Emoji and long emoji sequences | Headings, labels, messages |

What breaks is a finding with the exact input recorded; the toggle that demonstrates it is not added to the codebase unless the developer hands one over [studio rule].

## Layout shift measurement

The `fix-layout-shift` skill's script, measuring what moves and when:

```
NODE_PATH=tools/qa/node_modules node .claude/skills/fix-layout-shift/scripts/shifts.cjs <url> --out <run-folder>
```

- Throttled, cache disabled, at mobile and desktop widths; the output and its path land inside the run folder.
- The report names the shifting elements and the shift values; the developer fixes; the next run re-measures. A shift over about 0.1 of the viewport's height is a major finding [studio opinion]; the CLS number itself is performance-audit's to interpret at the site level.

## Never, in any protocol

- Never report a result this session did not produce; a previous run's evidence is history, not a result.
- Never fix, hide or work around a defect to make a gate pass.
- Never submit a real form or upload anything on a live third-party site; localhost only.
- Never treat a Lighthouse or axe number as proof of anything beyond what it measures; the numbers are inputs to the specialists' audits.
