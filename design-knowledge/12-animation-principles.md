# Animation principles

Why motion rules exist rather than the rules themselves: the motion-design skill sets the system, micro-interactions sets the states, this document is the reasoning a new team member reads once.

## Purpose before motion

An animation earns its place by doing one of three jobs [studio opinion, consistent with published interface guidance]: showing where something came from, showing that the interface noticed you, or keeping the eye on the thing that changed. Decoration is not on the list. Motion with no job is the most common way a page reads as made by a machine.

## Durations and why they are short

- **Micro feedback 100 to 200ms, transitions 200 to 400ms, large stage moves up to about 500ms** [convention, from decades of interface practice and perception research]. Below roughly 100ms motion reads as instant (and wasted), above roughly 500ms the user starts waiting rather than seeing [convention].
- **Distance and size scale the duration**: a panel travelling 400px needs longer than a badge travelling 20px, and a large element can move slower and still feel as fast [convention].
- **The interruption rule beats the elegance rule**: an animation that cannot be reversed or interrupted mid-flight makes the interface feel broken to anyone faster than the designer [established in practice; the gestures skill exists for this].

## Easing

Ease-out for entrances (fast start, gentle land), ease-in for exits (gentle start, fast leave), ease-in-out only for moves between two on-screen states [convention]. Linear reads mechanical except for colour shifts and loops. Springs read physical when the interaction is physical: drag, fling, a toggle [studio opinion].

## The frame budget

60 frames a second means 16.7ms per frame; a dropped frame is a visible stutter [established]. So the studio animates **transform and opacity** where possible, both composite-friendly, and leaves width, height, top and left alone except where layout really must move [established, from browser rendering architecture]. The animation-performance skill exists for when a budget breaks; the cause is nearly always layout-affecting properties, uncontrolled will-change, or main-thread work during the animation.

## Motion and health

- **prefers-reduced-motion is a health signal, not a taste setting**: honour it with a real alternative (a crossfade, an instant state change), never with nothing [established].
- **The vestibular triggers**: large-scale movement, parallax against scroll, and spinning or zooming content are the classic causes of motion-induced nausea [established]. WCAG's animation-from-interactions criterion sits at AAA because it is hard to guarantee site-wide, but the studio treats the triggers as avoidable by default [studio rule].
- **No autoplay loops in reading areas**: a looping element beside text is a steady tax on attention; loops belong where watching is the point [studio opinion].

## Choreography

When several elements move together, one thing leads and the rest follow within about 50ms; simultaneous identical motion reads as one stiff object, long cascades read as showing off [studio opinion]. The choreograph skill holds the method; the principle underneath is that a group should read as one decision.
