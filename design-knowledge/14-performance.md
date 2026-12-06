# Performance

Why the metrics exist and what each one actually measures. The performance-audit skill runs the numbers; this document is the reasoning, so a budget discussion with a client is about causes rather than thresholds.

## Core Web Vitals

Three field metrics define whether a page feels fast to a real visitor on a real device [established, defined by Google and used by its ranking systems]:

- **LCP, Largest Contentful Paint, good at 2.5 seconds or less.** When the biggest visible element appears. It is almost always an image or a text block at the top, and its causes are usually a slow server response, a render-blocking resource, or an image with no priority [established].
- **INP, Interaction to Next Paint, good at 200 milliseconds or less.** Whether the interface responds when clicked. Its cause is nearly always main-thread work: a bundle too large, a handler doing too much, a third-party script taking the thread away [established]. INP replaced FID in March 2024 [established].
- **CLS, Cumulative Layout Shift, good at 0.1 or less.** Whether content moves under the reader. Its causes are images without dimensions, late fonts or banners, or content injected above what is already read [established].

Each is measured in the field on real visits and in the lab with Lighthouse; the two disagree often, because lab runs have no real users, real devices or real networks. The studio treats lab numbers as diagnosis and field numbers as truth [studio opinion].

## The budgets underneath

- **Transmit less.** A page that ships 1MB of JavaScript parses slower on a mid-range phone than on the developer's laptop; the network and the parse both cost [established].
- **Unblock rendering.** Stylesheets and sync scripts in the head delay first paint; font files delay text; every one needs a strategy (subsets, font-display, preloads) rather than hope [established].
- **Images are the usual half of the weight.** Right-sized, modern formats, lazy below the fold, and the LCP image never lazy [established].
- **Third parties spend the budget you gave them.** Each tag is a script on your thread; the studio asks what each one earns [studio opinion].

## What fast is for

Performance is not a score; it is whether the brand holds. A slow page loses readers before they see the design, and the quality standards treat a failing Core Web Vital as a defect, not a nice-to-have [studio rule]. The honest workflow order: measure first, find the cause in the trace, fix the cause, re-measure. Optimising without a trace is guessing with extra steps [studio opinion].
