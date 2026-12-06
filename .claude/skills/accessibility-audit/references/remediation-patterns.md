# Remediation patterns

Read when writing a Fix line in an audit finding, or when the owner of a file asks what correct looks like. Each pattern gives the native-first fix, an ARIA fallback only where HTML has no element for the job, the keyboard behaviour that must then be re-tested, and the success criteria it satisfies. Proposed in this order: native element, then native element with ARIA, then a full custom widget. A role without its keyboard behaviour is worse than no role [established].

Cite the pattern by number in the Fix line, for example "Pattern 6, disclosure navigation".

## Pattern 1. Skip link and landmarks

Fails 2.4.1 A and 1.3.1 A when the first Tab stop is not a skip link or the page has no `main`, `header`, `nav`, `footer`.

```html
<a class="skip-link" href="#main">Skip to main content</a>
<header>...</header>
<nav aria-label="Primary">...</nav>
<main id="main" tabindex="-1">...</main>
<footer>...</footer>
```

```css
.skip-link { position: absolute; left: -999px; top: 0; }
.skip-link:focus { left: 1rem; top: 1rem; z-index: 100; }
```

Re-test: the first Tab reveals the link, Enter moves focus into `main`, and the visible order of landmarks matches the visual order. One `main` per page `[established]`. The skip link must be the first focusable element, which means it comes before the header in the DOM `[convention]`.

## Pattern 2. Image alt text

Fails 1.1.1 A when informative images have no equivalent text, or decorative images announce a filename. It fails 1.4.5 AA when text is baked into an image.

- Informative: `alt` states the information the image carries, not what it looks like. "Lobby at dusk, two guests at the desk", not "hotel image".
- Decorative: `alt=""` and no `role`. CSS background images carry no alt and are always decorative.
- A complex image (chart, diagram, map) needs a short `alt` plus a text description nearby, or `aria-describedby` pointing at it.
- An icon inside a named button is `aria-hidden="true"` and the button carries the name.

Re-test: screen reader announces each image's purpose and skips decorative ones. Check with a browser accessibility snapshot, then with a real reader.

## Pattern 3. Native form controls and the select-only combobox

Fails 2.1.1 A and 4.1.2 A when a `div` with click handlers acts as a control: not focusable, no role, no name. Fails 1.3.1 A and 3.3.2 A when a visible label is not programmatically tied to the control.

Native first:

```html
<label for="billing-period">Billing period</label>
<select id="billing-period" name="billingPeriod">
  <option value="monthly">Monthly</option>
  <option value="annual">Annual, two months free</option>
</select>
```

Re-test: Tab reaches it, arrow keys change the option, the accessible name is "Billing period", the value is announced.

When the design needs rich option content (a price, a description) that `<select>` cannot show, use the select-only combobox from the ARIA Authoring Practices Guide (APG) `[established]`. It is a `button`-based `role="combobox"`, not a text field, because it does not accept typing to filter:

```html
<div class="combobox">
  <label id="bp-label">Billing period</label>
  <button type="button" role="combobox" aria-labelledby="bp-label bp-value"
          aria-haspopup="listbox" aria-expanded="false" aria-controls="bp-listbox">
    <span id="bp-value">Monthly</span>
  </button>
  <ul id="bp-listbox" role="listbox" aria-labelledby="bp-label" tabindex="-1" hidden>
    <li role="option" id="bp-monthly" aria-selected="true">Monthly, billed each month</li>
    <li role="option" id="bp-annual" aria-selected="false">Annual, two months free</li>
  </ul>
</div>
```

Keyboard contract to implement and re-test `[established]`: Enter, Space or Down opens the listbox and places focus on the selected option; Up and Down move the active option; Home and End jump to the ends; Enter or Space selects and closes; Escape closes and keeps the current value; typing a letter moves to the next option starting with it. Set `aria-expanded` and `aria-activedescendant` as state changes. If picking this path costs more than the design is worth, change the design to a native `select`. Say so in the finding.

## Pattern 4. Modal dialog

Fails 2.1.2 A (focus trapped with no way out), 2.4.3 A (focus not moved in), and 4.1.2 A when a `div` overlay has no role or name. The native element handles focus, Escape, the backdrop and the top-layer stacking for you `[established]`:

```html
<dialog id="invite" aria-labelledby="invite-title">
  <h2 id="invite-title">Invite a teammate</h2>
  <form method="dialog">
    <label for="invite-email">Email</label>
    <input id="invite-email" type="email" autocomplete="email" required>
    <button value="cancel">Cancel</button>
    <button value="send" aria-describedby="invite-hint">Send invite</button>
  </form>
</dialog>
```

Open with `dialog.showModal()`; `showModal` makes the rest of the page inert, traps focus, closes on Escape and returns focus to the trigger `[established]`. Move initial focus to the first field or the heading, not the close button. A custom overlay, if one is unavoidable, needs `role="dialog" aria-modal="true" aria-labelledby`, a focus trap, Escape to close, a visible close control, and focus returned to the trigger.

Re-test: Tab cycles inside the dialog only, Shift+Tab wraps, Escape closes and focus lands on the trigger, the name is announced on open.

## Pattern 5. Form errors and status messages

Fails 3.3.1 A when an error is not identified in text, 3.3.3 AA when no correction is suggested, and 4.1.3 AA when an error or success is not announced.

```html
<label for="email">Email</label>
<input id="email" type="email" name="email" autocomplete="email"
       aria-invalid="true" aria-describedby="email-error">
<p id="email-error" class="error">Enter an email in the form name@example.com.</p>
```

- The message names the field, says what is wrong and how to fix it. "Enter an email in the form name@example.com", not "Invalid input".
- Tie it with `aria-describedby` and set `aria-invalid="true"`. Do not rely on colour alone; add an icon and text.
- Announce asynchronous results with a live region: `role="status"` for success and loading, `role="alert"` for errors that appear without a submit. Keep the region in the DOM from load; fill it later, do not inject the region itself.
- State required fields before input (a visible mark plus words), not only after a failed submit. Use `required` and keep the native message off with `novalidate` only if a custom message is at least as clear.

Re-test: submit empty, hear the error announced and tied to the field, correct it and hear the field pass.

## Pattern 6. Disclosure navigation

Fails 2.1.2 A and 2.4.3 A when a mobile menu traps focus or cannot be closed with the keyboard. The disclosure pattern is a button that shows or hides a region; the button owns the state `[established]`.

```html
<button type="button" aria-expanded="false" aria-controls="site-menu" class="menu-toggle">
  Menu
</button>
<nav id="site-menu" hidden>...</nav>
```

```js
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('site-menu');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  menu.hidden = open;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    toggle.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
    toggle.focus();
  }
});
```

Re-test, the exact case in the Saltmarsh finding: open the menu, Tab through every link, reach the toggle again with no cycle that skips it, press Escape and confirm focus returns to the toggle and the menu closes. `aria-expanded` on the button, not on the nav. `hidden` removes the closed menu from the accessibility tree and the tab order. If the menu must be a full-screen overlay that takes focus, it is a dialog, use Pattern 4.

## Pattern 7. Visible focus indicator

Fails 2.4.7 AA when focus is invisible, and 1.4.11 AA when the indicator is below 3:1 against what sits next to it.

```css
:focus-visible {
  outline: 3px solid #1a4fd0;
  outline-offset: 2px;
}
```

- Do not remove the outline without replacing it with something at least as visible.
- Check the ring on every background it lands on: light, dark, accent, image. Two colours (a light ring and a dark outline) survive all of them `[studio opinion]`.
- The ring must be 3:1 against both the component and its background `[established]` (WCAG 2.2 focus appearance is AAA, but 2.4.7 AA requires a visible indicator and 1.4.11 covers the contrast).

Re-test: Tab through every page, screenshot each stop with `browser_evaluate` logging the focused element's outline and computed colours.

## Pattern 8. Target size

Fails 2.5.8 AA (new in WCAG 2.2) when a pointer target is under 24 by 24 CSS px with no exception. Exceptions: the target has 24 px of spacing from other targets, it is inline in a sentence, or an equivalent larger control exists on the page `[established]`.

```css
.icon-button { min-width: 24px; min-height: 24px; display: inline-flex; align-items: center; justify-content: center; }
```

Prefer 44 by 44 for primary touch controls `[studio opinion]`. Re-test by measuring the bounding box of every interactive element at 375 px.

## Pattern 9. Pause, stop, motion and reduced motion

Fails 2.2.2 A when movement lasting over 5 s that starts by itself cannot be paused, stopped or hidden; 1.4.2 A when audio over 3 s cannot be stopped; 2.3.1 A on more than three flashes a second. The studio rule beyond AA: honour `prefers-reduced-motion` `[studio opinion]`.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
```

For an autoplaying carousel or background video, provide a visible pause control and do not start motion until the user acts when reduced motion is set. Re-test with the OS reduce-motion setting on and off.

## Pattern 10. Tabs and composite widgets

Fails 2.1.1 A and 2.4.3 A when a tab list cannot be operated by keyboard or every tab is a tab stop. Use the APG tabs pattern `[established]`: `role="tablist"`, each `role="tab"` with `aria-selected` and `aria-controls`, panels `role="tabpanel"` with `aria-labelledby`. Roving tabindex: only the selected tab is in the tab order; Left and Right move between tabs, Home and End jump to the ends; activation follows focus or is on Enter, and the choice is stated. Re-test with the keyboard and confirm only one tab stop in the group.

## Pattern 11. Text and non-text contrast

Fails 1.4.3 AA below 4.5:1 for body text, or 3:1 for large text (24 px, or 18.66 px bold); 1.4.11 AA below 3:1 for control boundaries, state indicators and meaningful graphics. Compute, never estimate.

```
node .claude/skills/colour-theory/scripts/contrast.mjs "#767676" "#ffffff"
```

Placeholders, hover and focus text, disabled text that still conveys meaning, and text over images or gradients all count. For text over a photo, add a scrim strong enough to reach 4.5:1, or move the text off the photo. The fix names the pair, the measured ratio and the token to change.

## Pattern 12. Tabular data and reflow

Fails 1.4.10 AA when at 320 CSS px a page needs two-dimensional scrolling, except for data tables, maps and content that needs its 2D layout `[established]`. Keep data tables scrollable in their own container rather than forcing the whole page wide:

```css
.table-scroll { overflow-x: auto; max-width: 100%; }
```

Fails 1.3.1 A when a layout table is used for presentation, or a data table has no header cells. Use `<th scope="col">` and a `<caption>`. Re-test at 320 px wide with no horizontal scrollbar on the page itself.
