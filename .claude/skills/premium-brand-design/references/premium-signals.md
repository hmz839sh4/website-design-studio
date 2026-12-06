# Premium signals

Read this at step 9 of the method, when choosing signal commitments and bans, and whenever a design, a page of copy or a competitor has to be judged as premium or merely expensive-looking.

## The test: cost to fake [studio opinion]

A signal persuades when it is hard to fake. On a website three things are hard to fake:

- **Time.** Craft nobody was obliged to spend: a wordmark kerned by eye, a table set properly, dust retouched off a product, a 404 page that was written.
- **Discipline.** Saying no. One type family where three were available. Empty space left empty. The same margin on the least visited page.
- **Substance.** Something true and specific to say: a batch number, a measured latency, a named maker.

Anything that can be bought or switched on is cheap to fake: a gold gradient, a script font, a marble texture, parallax, the word "luxury". Anyone can add these, so they signal nothing; the low end of every market uses them to look expensive, so in practice they signal the opposite.

Decision rule: for any proposed device ask, "could a competitor with a template and an afternoon add this?" If yes, it is not doing premium work. It may stay for another reason, but not for that one.

## Which codes fit which model

| | Luxury | Premium | Premium feel, mainstream price |
| :- | :- | :- | :- |
| What is signalled | Authorship, rarity, permanence | Superior performance, proven | Care |
| Argument | None. The brand does not compare itself | Explicit, with evidence | Modest and plain |
| Time | Slow. Nothing is urgent | Current. Fast is a virtue | Unhurried |
| Access | Selective. Never pleads | Easy to evaluate, try and leave | Easy |
| Price | Stated without justification, never discounted | Stated and justified | Stated early |
| Voice | Says less | Says exactly | Says it plainly |
| Typical costume error | Borrowed heritage: crests, "Est.", Latin mottos | Borrowed luxury: black and gold, "exclusive" | Borrowed scarcity: "limited", countdowns |

The luxury column follows the argument that luxury is not comparative [convention: Kapferer and Bastien, The Luxury Strategy]. The rest is studio practice.

## The signal table

| Signal | Reads as premium | Reads as expensive-looking but cheap | Check |
| :- | :- | :- | :- |
| Restraint | One emphasis per viewport. Two or three colours. One or two type families. Effects absent | Bold plus colour plus size plus animation on one element. Shadows, glows and gradients stacked | Count emphasis devices in each viewport at 1440 and 375. More than one: remove |
| Consistency | Basket, 404, emails, legal pages and forms set to the home page's standard. Same margins, crop logic and voice | A polished hero over default components. A new style on every page | Open the three least visited templates first |
| Material detail | Blacks and whites chosen, not defaulted. Hairline rules. Real small caps and italics. Numerals aligned in tables and prices. Punctuation hung where it shows | Imitation materials: gold foil, marble, brushed metal, paper grain as a background image. Bevels | Zoom to 200 percent. Does it get better or worse? |
| Confident space | Margins held even when content is short. Asymmetric space used on purpose. One object given a whole viewport | Space filled with ornament, badges and dividers. Or emptiness with nothing anchoring it | Remove every element that carries no content. If nothing is lost it was filler |
| Specificity | Names, places, numbers with units, dates, methods. Limits admitted | "Finest", "world-class", "crafted with passion", "bespoke" said of something standard | Swap test: could a competitor publish the sentence unchanged? |
| Typography | Text set to be read. A display face with a point of view, used sparingly | Script as "elegance". Thin capitals letterspaced wide on everything. Faux bold or faux italic | Spec belongs to `typography-mastery`. Here, check only for costume |
| Colour | Colour that comes from the product or material. Deep, slightly impure neutrals. One accent with a job | Black with metallic gold. Purple as "royal". Gradients with no light source | Name the job of every colour. No job: remove |
| Imagery | Real product, real place, one light source, true scale, imperfection left in | Over-retouched renders, lens flare, stock lifestyle scenes, champagne, hands on a laptop | Spec belongs to `photography-and-imagery`. Here, check for borrowed scenes |
| Language | Short declaratives. Understatement. The noun, not the adjective | Superlatives, exclamation marks, "indulge", "elevate", "curated", "experience" for everything | Delete every adjective. Restore only those that carry a fact |
| Price and offer | Price shown plainly, with no apology | Strike-through prices, timers, "only 2 left" with no basis, pop-up discounts | Mechanics belong to `conversion-rate-design`. Flag any false urgency |
| Motion | Few, slow, purposeful movements. Stillness by default | Shimmer, sparkle, cursor trails, parallax on everything | Spec belongs to `motion-design`. Ask what each movement explains |
| Behaviour | Fast pages. No interruption in the first minute. Forms that ask little and work | Newsletter modal on arrival, chat bubble over content, autoplaying sound | Load the page cold on a phone and count interruptions |
| Authorship and time | A real person, place and date. Editions and batch numbers. Evidence of continuity | Invented heritage. Founding stories with no names. Stock "artisan" hands | Every heritage claim has a row in the proof inventory |

The first five rows are the core signals named in the platform template. The others are where those five most often fail in practice.

## Cliche lists by category

For the bans in section 9 of the platform, choose the five that this client's direct competitors use most (the pattern inventory in `02-research/competitor-analysis.md`). Starting lists:

| Category | Worn-out devices | Worn-out words |
| :- | :- | :- |
| Luxury goods and fragrance | Black and gold. Letterspaced serif capitals over a thin rule. Model gazing off-frame. Silk, smoke, water splash. Monogram pattern. Mood film with no product | "The art of", "timeless", "iconic", "discover" on every button, "Maison" on a brand with no French house |
| Hospitality | Drone sunset hero. Couple in robes with flutes. Infinity pool edge. Script logo. Carousel of every room. Stock spa stones | "Escape", "sanctuary", "nestled", "unwind", "hidden gem" |
| B2B software | Dark page with neon gradient. Glowing orbs, meshes, abstract 3D. Isometric servers. Dashboards with invented numbers. Typing-terminal animation. Logo wall as first proof. Monospace headlines | "Seamless", "blazing", "supercharge", "enterprise-grade", "at scale" with no number |
| Professional services | Handshake, skyline, chess pieces, compass. Arms-crossed headshots. Navy and gold. Values as three icons | "Trusted partner", "tailored solutions", "excellence", "holistic" |
| Food and drink | Kraft paper texture. Chalk lettering. Rustic board with scattered ingredients | "Artisan", "small-batch" with no batch size, "passion", "lovingly" |

A cliche stays only as a reasoned exception written in `PROJECT.md`, as the design philosophy rule requires.

## Premium for B2B without luxury codes

A buyer of infrastructure, finance or professional software pays more for lower risk. The signals that say "lower risk":

| Signal | How it shows |
| :- | :- |
| Precision | Every claim has a number, a unit and how it was measured. Tabular numerals. Tables before adjectives |
| Evidence in the open | Status history, dated changelog, incident write-ups, documented limits, full pricing |
| Documentation as a brand surface | Docs, error messages and emails set to the standard of the marketing pages |
| Speed | The site itself is fast, because slowness contradicts the claim. `performance-audit` measures it |
| Calm | No urgency devices, no animated backgrounds, one accent with a meaning |
| Honest limits | A "not for you if" line near the top of the product page |

Refuse: scarcity, heritage devices, velvet-rope language ("exclusive access", "by invitation") unless literally true, and dark-and-gold. They borrow from a model in which price is not argued; a B2B buyer has to argue the price to a finance team.

## The ten-minute signal audit [studio opinion]

Run it on a competitor, on the client's current site, or on our own build before critique. Score each line 0 (fails), 1 (partly) or 2 (holds), and write one line of reason for each.

1. One emphasis per viewport on the home page at 1440.
2. The same at 375.
3. The least visited template matches the home page's standard.
4. Numerals, quotation marks and small type survive a 200 percent zoom.
5. No imitation material and no gradient without a job.
6. Every colour has a nameable job.
7. Five consecutive sentences pass the swap test: a competitor could not publish them.
8. No superlative without a fact beside it.
9. No interruption in the first minute on a phone.
10. Every claim of heritage, scarcity or performance is evidenced on the page.

| Total | Reading | Action |
| :- | :- | :- |
| 16 to 20 | Reads as premium | Protect what scored 2 in the commitments |
| 11 to 15 | Mixed | Fix every 0 first; they undo the rest |
| 0 to 10 | Expensive-looking at best | Start from the platform, not from the surface |

This is a judged score, not a measurement. Record the page, the viewport and the date, and quote the result in section 2 of the platform when auditing the client's current site.
