# Manual protocol

Read when running steps 3 to 5 of the audit: the procedure behind each row of the protocol table, the sweep of the remaining A and AA criteria, the screen reader commands, and the Playwright MCP scripts that capture evidence. The automated pass in step 2 is the floor; this protocol is the audit `[established]`.

Work keyboard first on every sampled page: it finds the most blocking failures and it needs no special tool. Then the visual checks, then the reader. Record the browser and screen reader with versions in the report.

## How to work a page

For each sampled template, at 1440 and at 375:

1. Load the page, press Tab once. Is the first stop the skip link? Follow it.
2. Tab through the whole page without touching the mouse. Note the order, every stop, and whether the ring is visible.
3. Open every overlay (menu, dialog, carousel, accordion). Try to escape each with Escape and with Tab.
4. Submit the main form once empty, then once with a bad value, then once correct.
5. Zoom to 200 percent and to 320 px wide, check for clipping, overlap and two-dimensional scrolling.
6. Run the reader spot check.

A check that cannot run (no login, no form) is "not applicable", never "pass".

## The 24 checks: procedure per row

### Keyboard, 2.1.1 A
Tab reaches every control; Shift+Tab reverses; Enter activates links and buttons; Space activates buttons and checkboxes; arrows move within radio groups, tabs, selects and sliders. Nothing works only on hover or only on click. Done when every control was operated with the keyboard alone.

### No trap, 2.1.2 A
In every overlay and widget, Tab and Shift+Tab can leave; Escape closes. Native `dialog` handles this. Done when no loop holds focus with no keyboard exit.

### Focus order, 2.4.3 A
The Tab order follows the visual and reading order. No element has a positive `tabindex`. Opening a dialog moves focus inside it. Done when the order reads down the page and overlays take focus.

### Focus visible, 2.4.7 AA, 1.4.11 AA
Every stop shows an indicator. Measure it against the background at that point with the contrast script; 3:1 minimum. Done when every stop, on every background, has a visible ring.

### Focus not obscured, 2.4.11 AA (new)
Scroll a focused control under any sticky header, footer, cookie banner or chat widget. Done when no focused control is entirely hidden; partial obscuring is allowed but name it.

### Skip link and landmarks, 2.4.1 A, 1.3.1 A
First Tab reveals a skip link that moves focus to `main`. One `main`, one `h1`; `header`, `nav`, `footer` present and named when repeated. See Pattern 1.

### Headings, 1.3.1 A, 2.4.6 AA
One `h1` naming the page. Levels step down without skipping. No heading chosen for its size. Read the headings list from the browser snapshot (step 5). Done when the list reads as an outline of the page.

### Names, 2.4.4 A, 4.1.2 A, 2.5.3 A
Every link and button has a name that says its purpose, alone or in its sentence. Icon-only buttons have an accessible name. The visible label is part of the accessible name (2.5.3). "Read more" repeated without context fails 2.4.4. Done when every control's name matches its visible purpose.

### Images, 1.1.1 A, 1.4.5 AA
From the accessibility tree, list every image and its name. Informative images carry equivalent text; decorative ones are hidden; no text is baked into images. See Pattern 2.

### Form labels, 1.3.1 A, 3.3.2 A, 1.3.5 AA
Every control has a visible, programmatic label. Required and format rules appear before input. Personal fields carry the right `autocomplete` token (`email`, `tel`, `given-name`, `postal-code`, and so on) `[established]`. Done when every field's label and requirement are known before typing.

### Form errors, 3.3.1 A, 3.3.3 AA
Submit empty and with a bad value. Each error is in text, tied to its field, announced, and suggests a correction. See Pattern 5.

### Redundant entry, 3.3.7 A (new)
Walk a multi-step process (checkout, sign-up). Data given in an earlier step is filled in or offered, not asked again without reason. Done when no field repeats a value the user already gave.

### Authentication, 3.3.8 AA (new)
Where a login exists: passwords can be pasted, password managers work, and no cognitive test (puzzle, memory, transcription) is the only way in. Done when paste works and a non-memory alternative exists.

### Text contrast, 1.4.3 AA
Sample every text style on every background: body, captions, placeholders, hover and focus text, text over images. Compute the ratio; 4.5:1 body, 3:1 large (24 px or 18.66 px bold). Never round up. See Pattern 11.

### Non-text contrast, 1.4.11 AA
Control boundaries, the visible edge of inputs and buttons, state indicators (checked, focus, error) and meaningful graphics reach 3:1. Done when each is measured against its neighbour.

### Resize text, 1.4.4 AA
Browser zoom to 200 percent. Nothing clipped, overlapped or lost, and no horizontal scroll except for content that needs 2D layout. Done at 200 percent on every template.

### Reflow, 1.4.10 AA
Viewport at 320 CSS px wide (not zoom). No two-dimensional scrolling and no loss of content or function, data tables and maps excepted. See Pattern 12.

### Text spacing, 1.4.12 AA
Apply the bookmarklet values: line height 1.5, paragraph spacing 2 times, letter spacing 0.12em, word spacing 0.16em `[established]`. Done when no text is clipped or overlapped with all four applied.

### Target size, 2.5.8 AA (new)
Measure every interactive element's box at 375 px. Under 24 by 24 px needs the spacing, inline or equivalent exception. See Pattern 8.

### Dragging, 2.5.7 AA (new)
Every drag (slider, sortable list, map pan, carousel swipe) has a single-pointer alternative such as buttons or steppers. Done when each drag can be completed without dragging.

### Motion and auto-play, 2.2.2 A, 1.4.2 A, 2.3.1 A
Anything moving by itself over 5 s can be paused, stopped or hidden; audio over 3 s can be stopped; nothing flashes more than three times a second. See Pattern 9.

### Status messages, 4.1.3 AA
Trigger a result, a success, an error and a loading state that appear without moving focus. Each is announced through a live region. See Pattern 5.

### Title and language, 2.4.2 A, 3.1.1 A, 3.1.2 AA
Each page has a unique, descriptive `title`. `lang` on `html`. Passages in another language carry their own `lang`. Done when the title is unique and every language change is marked.

### Consistency, 3.2.3 AA, 3.2.6 A (new), 1.4.13 AA
Navigation and help keep the same relative order across pages. A component that appears on several pages is identified the same way (3.2.4 AA). Hover and focus popups are dismissible, hoverable and persistent (1.4.13 AA). Done when repeated elements do not move or rename between pages.

## The remaining A and AA criteria: the sweep

The 24 checks do not cover every criterion. After them, walk the rest of the WCAG 2.2 A and AA list and mark each pass, fail or not applicable per template. The ones the checks above do not already answer:

| Criterion | Check |
| :- | :- |
| 1.1.1 Non-text content | Every non-text element has an equivalent (covered for images; also check icons, charts, CAPTCHA alternative) |
| 1.2.1 to 1.2.5 Time-based media (A, AA) | Any audio or video has captions, and audio description where visual information is not in the audio. "Not applicable" if no media |
| 1.3.2 Meaningful sequence (A) | Reading order in the DOM matches the visual order; check with CSS off |
| 1.3.3 Sensory characteristics (A) | Instructions do not rely on shape, colour, size or position alone ("the round button on the right") |
| 1.3.4 Orientation (AA) | Works in portrait and landscape; not locked to one |
| 1.3.5 Identify input purpose (AA) | Personal-data fields carry the correct `autocomplete` token |
| 1.4.1 Use of colour (A) | Colour is not the only way information is conveyed (links in text, errors, required marks) |
| 1.4.5 Images of text (AA) | Text is real text, not an image of text, except a logo |
| 2.4.2 Page titled (A) | Covered by the title and language check |
| 2.4.5 Multiple ways (AA) | More than one way to find a page: navigation plus search or sitemap |
| 2.4.6 Headings and labels (AA) | Headings and labels describe topic or purpose |
| 2.4.7 Focus visible (AA) | Covered above |
| 3.1.1 Language of page (A) | Covered above |
| 3.2.1 On focus (A) | Focus alone does not change context (no auto-submit, no popup on focus) |
| 3.2.2 On input (A) | Changing a value does not submit or navigate without warning |
| 3.2.3 Consistent navigation (AA) | Covered above |
| 3.2.4 Consistent identification (AA) | Same function, same label, site-wide |
| 3.3.4 Error prevention, legal, financial, data (AA) | For a financial or legal submission: reversible, checked, or confirmed before finalising |
| 4.1.1 Parsing (A) | No duplicate `id`s, well-formed markup; use a validator, not axe alone |

The six criteria added or changed in WCAG 2.2: 2.4.11 Focus Not Obscured (AA), 2.5.7 Dragging Movements (AA), 2.5.8 Target Size (AA), 3.2.6 Consistent Help (A), 3.3.7 Redundant Entry (A), 3.3.8 Accessible Authentication (AA). Each must have an explicit result; the first three have an axe rule only for target size, and only when the `wcag22aa` tag is enabled. `[established]`

## Screen reader spot check

Install only with the owner's approval. Narrator is built into Windows 11; NVDA is free from nvaccess.org. Run one, in one browser (Edge or Chrome), per template, about ten minutes.

### Narrator (Windows 11)
Start with `Ctrl+Win+Enter`. Switches: heading list `Caps Lock+F6`, landmarks `Caps Lock+F5`, links list `Caps Lock+F7`, tab order `Caps Lock+F1`, stop speech `Ctrl`. Read the current line with `Caps Lock+Up`. In forms, Tab moves and Narrator reads the label, role, state and any description.

### NVDA
Download from nvaccess.org. Start with `Ctrl+Alt+N`. Elements list `NVDA+F7` (headings, links, form fields, buttons, landmarks). Read title `NVDA+T`. Route to the current line `NVDA+Up`. Focus and browse mode toggle `NVDA+Space`. Form fields read label, value and state on Focus.

### What to do
Per template: hear the page title on load; open the headings list and confirm the outline; open the landmarks list; Tab through the header and the primary action; submit the main form once with an error and hear it announced; open and close every overlay and hear the name and state change. Passes when every control announces a name, role and state that match what is visible, and every change (error, expanded, added, loaded) is spoken. Record reader, version, browser. A spot check is not full assistive-technology testing, and the report says so.

## Playwright MCP scripts

The Playwright MCP server exposes `mcp__playwright__*` tools. These are the calls used to capture evidence in step 5. They show the accessibility tree and computed styles; they do not say how a reader speaks, so they never replace the screen reader check.

### Accessibility tree
```
mcp__playwright__browser_navigate  { "url": "http://localhost:3000/rooms" }
mcp__playwright__browser_snapshot
```
The snapshot lists roles, names, states, heading levels and landmarks. Copy the heading list and the landmark list into the report as evidence.

### Keyboard walk-through
Press Tab in a loop and log the focused element each time:
```
mcp__playwright__browser_press_key  { "key": "Tab" }
mcp__playwright__browser_evaluate  { "function": "() => { const e = document.activeElement; const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return { tag: e.tagName, text: (e.innerText||e.getAttribute('aria-label')||'').slice(0,60), outline: s.outlineStyle + ' ' + s.outlineWidth + ' ' + s.outlineColor, box: [r.x|0, r.y|0, r.width|0, r.height|0] }; }" }
```
Repeat until focus returns to the top of the page. The sequence is the tab order evidence; the `outline` value is the focus-visible evidence; the `box` is the target-size evidence. Screenshot a failing stop with `mcp__playwright__browser_take_screenshot`.

### Reflow and zoom
```
mcp__playwright__browser_resize  { "width": 320, "height": 800 }
mcp__playwright__browser_evaluate { "function": "() => ({ scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth })" }
```
`overflow: true` at 320 px is a 1.4.10 finding, except inside a data-table container. For 200 percent text zoom, set `document.body.style.zoom = '2'` in `browser_evaluate` and check for clipping, then reset.

### Contrast of a computed pair
Read the computed colour and background of a text node, then run the studio contrast script on the two hex values:
```
mcp__playwright__browser_evaluate { "function": "() => { const el = document.querySelector('p.lede'); const s = getComputedStyle(el); return { color: s.color, background: s.backgroundColor }; }" }
```
Convert the `rgb()` values to hex and run `node .claude/skills/colour-theory/scripts/contrast.mjs "#rrggbb" "#rrggbb"`. For text over an image, the computed background is transparent; measure the contrast against the darkest and lightest part of the image beneath it and report the worst.

### Console errors
```
mcp__playwright__browser_console_messages
```
Log any error that appears on load or on interaction; a console error is not itself a WCAG failure, but it often explains a broken control.
