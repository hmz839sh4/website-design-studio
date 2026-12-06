---
name: premium-brand-design
description: Builds the brand platform from brief and research, covering positioning, audience tension, brand idea, behavioural attributes, voice and tone, identity primitives and premium signals. Use when writing or revising brand-platform.md, defining what premium means for a client, or judging whether work reads as premium or merely expensive-looking.
---

# Premium brand design

Turn a brief and research into `brand-platform.md`: the document that tells the art director, designers and writers what this brand is, what it refuses, and which signals will make it read as premium. A platform is a set of testable constraints, not a mood. Anyone on the team should be able to reject a layout or a sentence by pointing at a line in it.

## Responsibility

Owns: the luxury-or-premium model decision, audience tension, positioning, brand idea, behavioural attributes, voice and tone chart, identity primitives written as constraints (wordmark stance, colour roles, typographic voice, image stance), premium signal commitments and bans, and the proof inventory.

Not this skill:
- Visual concept territories and moodboards: `art-direction`.
- Palette values and contrast: `colour-theory`. Typeface choice and scale: `typography-mastery`.
- Competitor teardown: `competitor-analysis`. Personas and journeys: `user-personas-and-journeys`.
- Page messages, headlines and section order: `visual-storytelling`.
- Drawing a logo: a separate commission. Raise it with the Creative Director.

## When to use

- Phase 3, before any concept work. No platform, no territories.
- The client asks for "premium" or "luxury" and nobody has defined what that means for this audience.
- A design, a page of copy or a competitor needs judging as premium or merely expensive-looking.

## When not to use

- An approved, current platform exists: summarise it into the template and list the gaps. Do not reposition unasked.
- Research is missing: request it in `PROJECT.md` under "Requests". Do not invent an audience.

## Inputs and outputs

Paths are relative to `projects/<slug>/`.

| Read first | Needed for |
| :- | :- |
| `01-discovery/brief.md` | Business goal, audience, constraints. Required |
| `02-research/research-findings.md`, `personas-and-journeys.md` | Evidence for the tension |
| `02-research/competitor-analysis.md` | Category conventions, positions already taken |
| Client brand guidelines, if any | Fixed assets that must be kept |

Output: `03-creative-direction/brand-platform.md`, written only by the brand strategist, in the exact structure of [references/brand-platform-template.md](references/brand-platform-template.md). Then a handoff note in `PROJECT.md` under "Handoffs".

## Method

1. **Sort evidence from hope.** Table every claim about audience, category and product as E (evidence, with file and quote), C (client assertion) or A (assumption). Done when the positioning rests on no more than one A; otherwise log requests to the UX researcher and flag each A.

2. **Decide the model before any wording.**

   | Model | Value rests on | Positioning form |
   | :- | :- | :- |
   | Luxury | Maker, place, time, rarity. The price is not argued | Identity statement, never comparative [convention: Kapferer and Bastien, The Luxury Strategy] |
   | Premium | Pay more, get more: superiority that can be shown | Comparative statement with reasons to believe |
   | Premium feel, mainstream price | Care and clarity | Comparative, modest claims |

   Done when one row is chosen and written down. Luxury codes on a comparative product (crests on software, "exclusive" on something anyone can buy) are the commonest cause of expensive-looking but cheap.

3. **Find the audience tension.** Write three candidates as "They want X, but Y", laddering from research: ask "why does that matter?" up to three times, then "what stops them?". Keep the one that passes all five tests.

   | Test | Passes when |
   | :- | :- |
   | About them | The sentence does not mention the brand |
   | True twice | Each half has a source in `02-research/` or is tagged A |
   | Costly | Unresolved, it costs them money, time, status or peace |
   | Category-blind | Competitors ignore it or make it worse (cite the teardown) |
   | Ours to resolve | A verifiable fact about the client resolves it |

   If nothing passes the fifth test, the problem is the offer, not the wording. Tell the Creative Director.

4. **Write the positioning.** Premium: "For [audience] who [tension], [brand] is the [frame of reference] that [one difference], because [up to three reasons to believe]." Luxury: "[Brand] is [what], made by [whom], [where and how], for people who [value]." Done when every reason to believe is in the proof inventory and the swap test fails: with a competitor's name in it, the sentence becomes untrue.

5. **Compress to a brand idea of two to five words** that resolves the tension. It is an organising thought, not a tagline. It must be exclusive (it rules out three things a real competitor does), opposable (its opposite is a position a sane competitor could hold; "quality" fails), generative (it yields one decision per primitive and one for voice) and true. Write what it demands and what it rules out.

6. **Define three attributes behaviourally** (four at most), each as is / is not / looks like / sounds like.
   - Empty words (innovative, trusted, modern, authentic, passionate, premium) are banned unless the definition makes a choice.
   - "Is not" names the near neighbour the attribute could decay into (calm is not sleepy), never its plain opposite.
   - One pair must pull against each other (exacting and sensual). Character comes from tension [studio opinion].
   - "Looks like" is a constraint a critic can check on a screenshot. "Sounds like" is a real sentence with a counter-example.

7. **Chart voice and tone.** Voice is constant: three principles, each with a do and a do-not line. Tone moves with context: set NN/g's four tone dimensions [convention] plus pace for at least six contexts, including a price, an error and a confirmation, each with an example line. Add ten words the brand uses and ten it never uses. Done when a hero line and an error message written from the chart are recognisably one brand.

8. **Write identity primitives as constraints.** Four blocks, each with Must, Must not and Free. No hex values, no typeface names, no layouts. Each Must carries its reason (an attribute or the idea). Over-specified means only one design could satisfy it; under-specified means any design could. Done when you can imagine three different territories that all comply.

9. **Commit to premium signals.** Apply the cost-to-fake test [studio opinion]: a signal reads as premium when it takes time, discipline or real substance to produce, and as cheap when it can be bought off the shelf.

   | Signal | Reads as premium | Expensive-looking but cheap |
   | :- | :- | :- |
   | Restraint | One emphasis per viewport, few colours, few typefaces | Everything emphasised, effects stacked |
   | Consistency | The 404, the basket and the emails match the home page | Polished hero, default everything else |
   | Material detail | Aligned numerals, real small caps, considered blacks | Gold gradients, foil and marble textures |
   | Confident space | Margins held even when content is short | Space filled with ornament |
   | Specificity | Names, places, numbers, dates, method | "Finest", "exclusive", script fonts as elegance |

   Choose three signals to invest in, each with a named place on the site, and five cliches of this category to ban. Full table and category lists: [references/premium-signals.md](references/premium-signals.md).

10. **Build the proof inventory, then the summary.** List every specific fact available (number with unit, name, place, date, method) with source and status; unverified items read "[verify with client]". Never invent proof. Write the one-screen summary last, in 150 words or fewer.

## Worked examples

Both clients and their facts are fictional. Fuller excerpts: [references/worked-platforms.md](references/worked-platforms.md).

### 1. Independent luxury fragrance house (Halden, Bath)

Model: luxury, so the positioning is an identity statement and names no competitor.

> **Tension.** They want to choose a fragrance on their own judgement, but the category sells them faces and invented myths and will not say who made it or what is in it.
> **Positioning.** Halden is a fragrance house owned and run by its perfumer, Ines Halden, who composes, compounds and bottles every scent in Bath in numbered batches of 400, for people who trust their own nose.
> **Brand idea.** Signed work. Demands: author, batch and date wherever a product is shown. Rules out: campaign faces, invented origin myths, gendered ranges, discount codes.

| Attribute | Is | Is not | Looks like | Sounds like |
| :- | :- | :- | :- | :- |
| Exacting | Precise about material, quantity, date | Clinical, technical for show | Batch, date and ml set as carefully as the name | "Batch 31. 400 bottles. Compounded 3 March." Not "an olfactory journey" |
| Sensual | About skin, resin, peel, weight | Seductive, soft-focus | Raw materials at true scale in side daylight | "It smells like the inside of a cello case." |
| Candid | Says what is in it and why it costs this | Chatty, confessional | Materials as a plain list; price without ceremony | "This one costs more because orris does." |

> **Image stance.** Must: one subject per frame, daylight from one side, real surfaces. Must not: models, silk, smoke, splashes. Free: colour or monochrome.
> **Signals.** Invest: specificity (batch line on every product page), consistency (basket and emails to home-page standard), confident space (one fragrance per viewport). Ban: black and gold, "luxury" and "exclusive", newsletter pop-ups, crests and "Est." devices, shimmer.

### 2. B2B infrastructure SaaS, premium without luxury cliches (Keelson, managed Postgres)

Model: premium: pay more, get more, see the proof. No scarcity, no heritage, no dark-and-gold. Third attribute (Calm): see the reference file.

> **Tension.** They want to stop running Postgres themselves, but they will not depend on a black box: every vendor says "reliable" and none shows its incidents.
> **Positioning.** For platform teams who want to hand over Postgres but refuse a black box, Keelson is the managed Postgres service that shows its workings, because every failover is measured and published, every incident is written up in public, and every limit is documented before you hit it.
> **Brand idea.** Show the workings. Opposite position, held by competitors: "it just works, trust us".

| Attribute | Is | Is not | Looks like | Sounds like |
| :- | :- | :- | :- | :- |
| Exact | Number, unit, method of measurement | Pedantic, dense for show | Tabular figures, units always present, tables before adjectives | "Median failover 1.8 s over 412 events last quarter." Not "blazing fast" |
| Open | Publishes limits, incidents, prices | Self-flagellating, casual | Status history on the home page, full pricing table | "Keelson is the wrong choice above 64 TB per cluster." |

> **Colour roles.** Must: a light ground for long reading, dark only as a reader preference; one accent that means "measured value" and nothing else. Must not: gradients, neon on black. Free: hue and temperature.
> **Tone, error message.** Formal, serious, respectful, matter-of-fact, short: "The cluster was not resized. Nothing changed. Target size is below current disk use (212 GB)."
> **Signals.** Invest: specificity (every claim carries a number and its method), consistency (docs to the standard of marketing pages), restraint (one accent). Ban: glowing orbs, fake typing terminals, "seamless" and "blazing", logo walls as first proof, monospace headlines as developer costume.

## Quality criteria

- The tension passes all five tests; each half cites a source or is tagged A.
- The brand idea is two to five words and names at least three things it rules out.
- Three or four attributes, every cell filled, one opposing pair, no undefined empty word.
- Tone chart covers six or more contexts including price, error and confirmation, each with an example line.
- Each primitive has Must, Must not and Free, with zero hex values, typeface names or layouts.
- Decision test: given only the platform, a colleague sorts six sample artefacts (three on-brand, three off) correctly and cites the line used.

## Common failure modes

| Failure | Correction |
| :- | :- |
| Attribute soup: adjectives nobody could oppose | Run the opposite test; rewrite as behaviour |
| Tension about the brand ("they need a better platform") | Remove the brand from the sentence; ladder from research |
| Strategist picks the typeface or palette | Replace the specimen with the constraint and its reason |
| "Clean, modern, elegant" primitives | Add Must not lines until a wrong design can be rejected |
| Proof assumed or invented | Mark "[verify with client]"; a claim with no proof is cut |
| Mission, vision and values boilerplate | Cut any section no downstream role uses |

## Final verification checklist

- [ ] Model stated; evidence table present; at most one assumption under the positioning.
- [ ] Tension test results recorded; positioning fails the swap test; idea has "demands" and "rules out".
- [ ] Attribute table complete, with an opposing pair and a priority order.
- [ ] Three voice principles, tone chart for six contexts, both vocabulary lists.
- [ ] Four primitives with Must, Must not and Free, no specimens; three signal commitments with a named place each; five bans.
- [ ] Proof inventory has sources and statuses; nothing invented. Summary is 150 words or fewer.
- [ ] Handoff note in `PROJECT.md` with file path, decisions and open questions.

## Reference files

- [references/brand-platform-template.md](references/brand-platform-template.md): the exact structure of `brand-platform.md`. Read before writing a line.
- [references/premium-signals.md](references/premium-signals.md): full signal table, cliche lists, the signal audit. Read at step 9 and whenever work is judged.
- [references/worked-platforms.md](references/worked-platforms.md): longer excerpts of both example platforms. Read to calibrate the standard.

Background: `design-knowledge/01-design-principles.md`, `03-typography.md`, `04-colour-theory.md`.
