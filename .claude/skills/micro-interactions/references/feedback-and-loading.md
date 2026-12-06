# Feedback and loading

Read when specifying validation feedback, loading, skeletons, toasts and announcements (Method step 4).

## Form validation feedback

The timing rules are conversion-rate-design's (never during first typing; on leaving a field only if something was entered; instant re-check once an error shows; on submit, focus to the summary or the first error). This file owns the states themselves:

- The error state: the field's error pair (border or ring plus message text), the message beside its field, announced politely. Colour never alone: the message is the feedback [established, WCAG 3.3.1].
- The correction moment: the error clears the instant the value is valid, with a 100 to 150 ms fade on the message's way out, never a hard blink [studio opinion].
- The success state: only where the check tells the person something they could not know (availability, a found address, an applied code); no green ticks as wallpaper [studio opinion].
- Character counts and rule hints: guidance, live from the start, updating as they type; they never appear as a punishment after the fact.

## Loading

The principle: loading feedback answers "is it working?" while holding the layout still.

- **Under about 100 ms:** nothing. A flash of a spinner is worse than none [convention, response-time thresholds].
- **100 to 400 ms:** a passive indicator on the control that started it (the button's loading row: label swap, spinner, width held).
- **Over about 400 ms:** the waiting area shows its skeleton.

## Skeletons

- A skeleton holds the exact box the content will fill: measured against the real content's dimensions, never guessed. A skeleton that shifts the layout when content replaces it has failed at its only job [studio rule, and the fix-layout-shift skill's territory when it recurs].
- Shimmer or pulse: one loop, 1.2 to 1.5 s period, opacity or a composite transform only; static grey blocks are acceptable and are the reduced-motion default [studio opinion].
- Skeletons for text: line-shaped blocks at the content's measure; a single grey rectangle for an article is a placeholder, not a skeleton [studio opinion].
- The skeleton is announced (or deliberately not) per the component's contract; a region that goes quiet for seconds with no announcement is an accessibility finding waiting [established, status messages].

## Toasts and announcements

- Toasts are for site-level news (a session expiring, a background sync, a system message), not for local answers (a copy, a saved field, a form error) [studio opinion].
- One at a time where possible; stacked toasts are a design smell (each one says the previous one was mistimed) [studio opinion].
- The toast's matrix row: entrance (a slide or fade on transform and opacity, 200 ms in, 150 ms out), a dwell of about 4 to 8 s (longer for long text, stated), a dismiss control reachable by keyboard, and a live-region announcement paired with the visual, polite for routine, assertive only for something demanding immediate attention [established, the aria-live etiquette].
- Errors that require a decision never live only in a toast: the decision belongs in the interface (the row's retry control, the form's error state).

## Empty and completed states

- An empty state is a designed state (design-system-builder's inventory lists it): a line of honest copy, an illustration per graphic-design's rules, and the one action that fills it. The moment of arrival is a state, not usually a transition; when it animates, it is one row like any other [studio opinion].
- A completed state (a sent enquiry, a finished upload) shows the outcome in place plus the polite announcement; the interface then returns to its resting state or offers the next step, stated per component.

## The reduced-motion stance

Every row in this file has a still equivalent: the swap without the fade, the skeleton without the shimmer, the toast that appears and dwells. Motion-design owns the system stance; this file's duty is that no feedback exists only as movement, because a person's answer must not depend on their motion settings [studio rule].
