# Typography

Why the type rules in typography-mastery hold. The skill carries the method and the numbers; this document carries the reasoning.

## Type is the interface

On a text-bearing site, most of what a reader "sees" is type: the product is the reading. A typeface is chosen for the voice and then gets out of the way; the reader remembers the room, not the chair [studio opinion]. This is why the studio specifies faces once, in one spec, with a licence check: the voice of the brand is not a per-page decision.

## Why the measure matters

Reading is a two-part act: recognise the words, then find the next line. A line of about 45 to 75 characters (aiming near 60) keeps both halves cheap: long lines lose the return sweep, short ones break phrase rhythm and hyphenate the mind [convention; the range is Bringhurst's, standing in practice for decades]. The measure is set on the container in `ch`, checked on the longest real paragraph, because filler text never wraps like real copy.

## Why leading is a range, not a number

Line height exists to keep successive lines separate without breaking the paragraph's shape. Body text at 1.4 to 1.6 works because ascenders and descenders clear while the block reads as one; display type at 1.1 to 1.25 works because at large sizes the eye tracks lines by their shape alone [convention]. The unitless value is used so the leading scales with the step, and WCAG 1.4.12's line-height floor (1.5 for body) is respected wherever a reader can override spacing [established].

## Why the scale is generated

A modular scale (a ratio applied to a base) produces steps that relate to each other the way musical notes do: the relationships are audible (visible) even when the reader cannot name them [convention]. Generating it with a script rather than by hand keeps the relationships exact and the spec honest; hand-typed numbers drift, and drifted steps read as mistakes even to readers who cannot say why [studio opinion].

## Why fluid between anchors

Type that steps at breakpoints jumps twice on a tablet; type that interpolates between 375 and 1920 changes continuously and never jumps [established behaviour of clamp()]. The cost is a flagged spread: a step whose max is more than about 2.5 times its min can defeat 200 percent zoom (WCAG 1.4.4), so the script flags it and the designer narrows it or tests it [studio rule].

## Why pairing is structural

Two faces read as a pair when their structures differ meaningfully (a serif with a sans; a humanist with a geometric) and their x-heights sit within about 10 percent: the reader's eye changes instrument without changing key [convention]. Two similar faces read as a mistake because the difference looks accidental: the eye is excellent at detecting near-identical-but-not.

## Why the fallback is tuned

A font swap moves the page when the fallback's metrics differ; a metric-matched fallback (`size-adjust` and friends) holds the layout still [established, the point of the CSS Fonts Level 4 override properties]. The reader never consciously sees a good swap; they consciously see a bad one, every time, on the slow connection the launch audience will actually have [studio opinion].
