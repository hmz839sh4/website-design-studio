# Loading and fallbacks

Read when planning font delivery (Method step 9) or when the built page shifts or flashes on font load. The weight of what ships is measured by performance-audit; this file only decides what ships and how.

## Formats and files

- Ship woff2 only; every current browser has supported it since 2016 to 2019, and it is smaller than woff at the same outlines [established]. No other format unless a support matrix in the brief demands it.
- Self-host by default: the studio controls caching, subsetting and preload, and no third-party request is needed [studio opinion]. A link to a hosted CSS (Google Fonts) is acceptable for a prototype, not for the spec.
- One variable file replaces the static weights inside its axes; check the axes with `font-inspect.mjs` and ship `wght` (plus `opsz` or `ital` when used) rather than four files [established].
- Subset per script: `unicode-range` on each `@font-face` block, so a Latin-only page never downloads the Cyrillic or Arabic file [established]. The browser assembles the subsets it needs.
- Record the shipped weight budget in the spec (for example: display 60 KB, body 45 KB, mono 30 KB, woff2, gzipped is not assumed) and hand it to performance-audit as the baseline.

## Loading order

1. `preload` the one or two files the first viewport needs, as `<link rel="preload" as="font" type="font/woff2" crossorigin>` in the head. Preloading more than two competes with the LCP resource and is a performance-audit finding waiting to happen.
2. Everything else loads on encounter, no preload.
3. `font-display` per block, from the decision table below.

## The font-display decision

| Value | Behaviour | Use when |
| :- | :- | :- |
| `swap` | Invisible text up to about 100 ms, then fallback shows until the font loads | Default for text faces with a metric-matched fallback |
| `optional` | About 100 ms invisible, then the fallback for this visit; the font is cached for the next | Faces the page can live without, or very small pages where a flash costs more than the font |
| `block` | Invisible text until the font loads or about 3 s | Almost never: invisible text fails the reader more than a brief swap [studio opinion] |
| `auto` | Browser's choice, usually `block`-like | Never: the spec states its behaviour |

The table's times are the specification's defined periods (block period, swap period) [established]; the felt duration depends on the connection, so throttle-test rather than trusting them.

## Metric-matched fallbacks

A bare fallback (`Arial`) has different widths and vertical metrics, so the swap re-flows the page. Match the fallback with the `@font-face` override properties (`size-adjust`, `ascent-override`, `descent-override`, `line-gap-override`) [established, CSS Fonts Level 4], tuned against real project copy:

```
node .claude/skills/typography-mastery/scripts/font-inspect.mjs <webfont-file> --text-file projects/<slug>/05-wireframes/copy.txt --fallback arial
```

It prints a ready `@font-face` block for a local fallback (Arial, Times, Georgia or Courier New, or a path to any font file). Rules:

- Weight the measurement with the project's real text: `--text` or `--text-file`, never the built-in sample, when the copy is not ordinary English prose.
- The overrides come from the default instance of a variable font; re-check the other weights in the browser [limit of the script].
- The family list becomes `"Inter", "Inter Fallback", Arial, sans-serif`: the named fallback block, then the OS face for the rare system that lacks even that.
- A serif web font falls back to Georgia or Times; the match will be rougher, so throttle-test display sizes especially.

## Verifying the swap

Through the Playwright MCP server: reload the page with the network throttled to a slow profile, watch for reflow when each face arrives, and screenshot before and after. Two verdicts: no visible shift (column positions, line counts, button widths all stable) is a pass; a visible shift means the fallback is not matched or the measure is set on the wrong element. A structural shift that survives a matched fallback belongs to fix-layout-shift, and the measured cost goes to performance-audit.

## Accessibility and the swap

The fallback and the web font must both pass the contrast pairs in `colour.md`; a transparent-until-loaded trick would leave text invisible, which is why `block` is rejected above. Reduced motion is not affected by font loading; no exception is needed here.
