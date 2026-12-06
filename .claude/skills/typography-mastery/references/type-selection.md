# Type selection and licensing

Read when choosing or pairing a typeface, or when checking a licence before a face goes in the spec. The skill's Method steps 2 and 3 say what to do; this file says what to look at and what the licences mean.

## What to read in a typeface

Judge a face at real sizes on real copy, at 375 and 1440, not at 128 px on a specimen site.

- **x-height.** A large x-height reads smaller than its point size and survives dense interfaces; a small one reads elegant and needs more leading. Pair faces with x-heights within about 10 percent of each other or the smaller one looks broken [convention].
- **Aperture.** Open apertures (Inter, Source Sans) stay legible small; closed ones (many geometric sans) clog at 14 px.
- **Contrast.** The difference between thick and thin strokes. High contrast (didone serifs) is display-only: on a low-quality screen or small size the thin strokes vanish.
- **Stroke endings and terminals.** Flared or bracketed terminals read warm and editorial; sheared or flat terminals read technical.
- **Figures.** Proportional by default in most faces; tabular needs `tnum` or a tabular cut. Check with `font-inspect.mjs`, which prints the default and the switches in the file.
- **Variable axes.** `wght` is standard; `opsz` (optical size) re-draws the face for display sizes and is worth having on an editorial brand; `ital` replaces a second file.

## Pairing rules

1. Pair by structure: a serif for voice and a sans for interface, or two sans with genuinely different skeletons (humanist plus geometric). Two faces of the same skeleton read as a mistake, not a pair [studio opinion].
2. Pair by role, not by decoration: the display face carries headlines and pull quotes, the text face carries everything else. A third family is a mono for figures, and it must be chosen for its tabular figures.
3. Test on the project's real headline, the longest real paragraph and a price or date. Pangrams hide the problems (no repeated letter pairs, no digits).
4. One voice per brand: the pair must share the brand's stance words from `art-direction.md`. If the art director cannot say which face is "the brand" in one sentence, the pair is wrong.
5. Every extra style file is a request on the wire: weights 400, 500 and 600 from one variable file beat three static files [established for variable fonts].

## Licensing models

- **SIL Open Font License, Apache 2.0, UFL.** Free to embed, subset and self-host, including commercially [established]. Google Fonts serves these. The only duty is keeping the licence file with the fonts.
- **Commercial per-style or per-family.** One-off purchase per style; web use is usually a separate licence from desktop. Read whether the web licence counts domains, pageviews per month, or both, and whether subsetting is allowed.
- **Subscription platforms (Monotype, Adobe Fonts through CC).** Licensed while the subscription runs; a client ending the subscription loses the face. Record this in the spec so nobody is surprised [convention].
- **Free-for-mockups.** Some foundry freebies license personal or mock-up use only. Never assume; the EULA text is in the font file's name table and `font-inspect.mjs` prints it.

Record in the spec for every face: licence name, source URL, version, the date the licence was read, and the budget line. A missing licence line blocks the spec's approval [studio opinion].

## Candidate faces by stance

All free faces below are OFL or Apache 2.0 and cover Latin as a minimum; check the coverage for other scripts with `font-inspect.mjs` before committing. Commercial faces are named as examples of their class; check the current catalogue and price yourself.

| Stance words | Free candidates | Commercial class |
| :- | :- | :- |
| Warm editorial, country house, heritage | Fraunces, Newsreader, Source Serif 4 | GT Sectra, Tiempos, Freight Text |
| Neutral confidence, corporate, trusted | Inter, IBM Plex Sans, Source Sans 3 | Söhne, Suisse Int'l, Neue Haas Grotesk |
| Technical, precise, engineered | IBM Plex Sans, Space Grotesk, Archivo | Neue Machina, PP Neue Montreal, Roboto Mono for figures |
| Quiet luxury, fashion, gallery | Cormorant, Libre Caslon, Marcellus | Canela, Söhne Mono, Ecza |
| Friendly, direct, community | Public Sans, Work Sans, Figtree | Sofia Pro, Poppins-adjacent geometric class |
| Figures-first products | IBM Plex Sans plus Plex Mono, Inter plus JetBrains Mono | Söhne Mono, GT America Mono |

This table is a starting shortlist, not a ceiling: the right face may be none of these, and an art direction that names a commercial class the budget cannot carry goes back to the Creative Director, not down to a free face silently [studio opinion].

## Mono for figures

A mono is worth its request only when numbers compare vertically (tables, prices, counters). Choose it for tabular figures by default and a zero that cannot read as an O, and set `font-variant-numeric: tabular-nums` even on the sans for small numeric UI, which the sans usually carries alone.
