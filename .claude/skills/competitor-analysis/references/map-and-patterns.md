# Positioning map, pattern inventory and refuse list

Read this once the teardowns are complete and you are turning observations into a positioning map, a pattern inventory, the refuse-to-imitate list and opportunity statements. Company names in the examples are invented.

## 1. Choosing axes that reveal something

A positioning map earns its place only if it shows what the teardown tables do not: a cluster, a gap, or a trade-off the whole category accepts.

### Start from the buyer

Take the buyer's decision criteria from `02-research/research-findings.md`, with their evidence grades. Where findings are thin, use the criteria the competitors argue about on their own sites, and state that the axis rests on C or D evidence.

### Axis bank

Candidates to adapt. Each needs anchors written for the project in hand.

| Family | Axis | Low anchor | High anchor |
| :- | :- | :- | :- |
| Offer | Breadth | One product or service | Everything for everyone |
| Offer | Route to value | Talk to sales first | Use it without talking to anyone |
| Offer | Price transparency | No prices shown | Full price list or calculator |
| Offer | Specialism | Generalist | Built for one sector or one use |
| Expression | Depth of proof | Claims only | Named customers, figures, method shown |
| Expression | Guidance | Assumes expertise | Leads a newcomer to a choice |
| Expression | Voice | Technical, for insiders | Plain, for outsiders |
| Expression | Visual register | Decorative, loud | Restrained, typographic |
| Expression | Product visibility | Abstract imagery | The real product or place at readable size |
| Relationship | Human presence | Anonymous company | Named people, faces, direct contact |

Offer axes describe what the business is. Expression and relationship axes describe how the site presents it, and are the ones a website project can move. Use at least one of them, or the map will describe a problem the studio cannot solve.

### Four tests for an axis

1. **Buyers use it.** If no finding and no competitor argument supports it, drop it.
2. **Observable.** Write an anchor for every score from 0 to 4, so two people would place a site the same way. Example for depth of proof: 0 claims only; 1 logos; 2 testimonials with names; 3 case studies with figures; 4 figures plus stated method or third-party verification.
3. **Not a synonym for good.** "Quality", "innovation", "trust" and "modern" fail: every site claims them, and the client always lands in the best corner.
4. **Independent of the other axis.** If high on one nearly always means high on the other, the map is a line.

### Reading the plot

- A diagonal line: the axes are correlated. Replace one.
- One clump: the axis does not discriminate within this set. Replace it.
- Direct competitors in at least three quadrants, with a visible cluster and a visible space: keep it.
- Try three pairs before settling, and list the rejected pairs with the reason. Rejected maps are part of the evidence.

### Testing the space

An empty area is a hypothesis, not an opportunity. Ask:

1. Is there evidence that buyers want it? Grade that evidence.
2. Why is nobody there: hard to deliver, unprofitable, unwanted, or simply unnoticed?
3. Can the client occupy it truthfully, with content and proof it really has?
4. Does an indirect or out-of-category site already show it working?

If the answers are weak, say so. "No clear space; compete on execution of X" is a legitimate result and more useful than an invented gap.

### Drawing it in markdown

Give the coordinates as a table, which is the source of truth, and add a text plot when it helps the reader:

```
Y: provenance depth
4 |            MV
3 |  M&V                 LTC  [target]
2 |  TH  [client]
1 |
0 |                      PC
  +----+----+----+----+----
  0    1    2    3    4      X: guidance for a non-expert
```

Always mark the client today and the target. Placement on an unmeasured axis is judgement [studio opinion]: show the anchor each placement rests on. The move from today to target is what the site must achieve; pass it to `premium-brand-design`, which owns the positioning decision.

## 2. Pattern inventory

### Collecting

Go through the teardown tables one dimension at a time and list anything two or more sites share: page types, navigation labels, section order, proof formats, image types, palettes, phrases, interaction habits, checkout steps. Count each among direct competitors and across the whole set.

### Sorting

| Class | Definition | Test | Action |
| :- | :- | :- | :- |
| Keep (functional convention) | Users rely on it to find or complete something | Would a visitor be slower or less confident if we did it differently? | Follow it. Record it for `information-architecture` and `wireframing` |
| Break (category cliche) | A shared habit with no function for the user | Remove it mentally: does any task get harder? If not, it is habit | Add to the refuse list with what to do instead |
| Signature | One site only, and distinctive | Would someone who knows that site recognise it in ours? | Refuse |
| Open question | Shared, but its function is unclear | No evidence either way | Record as an assumption and raise with `ux-research` |

Why conventions matter: people spend most of their time on other sites and expect a new one to work the way those do. This is known as Jakob's law [established as a named principle]. It applies to where things are and how they behave. It does not oblige anyone to look the same.

Typical keeps [convention]: logo links home; basket, account and search towards the top right; pricing reachable from the main navigation on a product site; filters beside or above a product list; contact details in the footer; docs linked from the header on a developer product.

Typical breaks: a palette the whole category shares; one kind of stock photograph; the same three-word claim; a decorative device with no meaning; a home page in the same section order as everyone else. Check each against the Avoid table in `.claude/rules/design-philosophy.md`; a category cliche that is also on that table is refused twice over.

Threshold [studio opinion]: a pattern on two thirds or more of direct competitors is a convention, and must be consciously kept or broken. Below that it is one option among several.

A leader's pattern is evidence of the leader's choice. Without their data nobody outside knows whether it works, or works only for a brand of that size. Grade "it works for them" as C at best.

### Format

```markdown
| Pattern | Dimension | Direct | Whole set | Class | Reason | Action |
| :- | :- | :- | :- | :- | :- | :- |
| Basket icon top right with count | Navigation | 4 of 4 | 6 of 6 | Keep | Users look there first | Follow |
| Roast level and tasting notes on product cards | Structure | 4 of 4 | 5 of 6 | Keep | Needed to compare without opening each product | Follow, in our own layout |
| Kraft and black palette | Colour | 3 of 4 | 4 of 6 | Break | No function; makes sites interchangeable | Refuse; palette comes from the brand platform |
| Origin as the only way to browse | Navigation | 3 of 4 | 4 of 6 | Break | Serves experts only; findings show newcomers choose by taste | Add browsing by taste |
```

## 3. Refuse-to-imitate list

Purpose: make the originality rule concrete before design starts. The studio's rule is that a person who knows a reference should not recognise it in our work, and that principles may be borrowed while surfaces may not (`.claude/rules/references-and-originality.md`).

For each competitor list one to three surfaces that are recognisably theirs. Then add every "Break" pattern.

```markdown
| Refuse | Whose | Why | Principle we may take |
| :- | :- | :- | :- |
| Illustrated mascots on a yellow field | Pocket Comet | Their signature | A consistent, ownable image system can carry warmth |
| Category names built on moods | Low Tide Cellar | Their wording and idea | Let non-experts browse by use, in our own words |
| Dark gradient hero with a tilted dashboard | Category cliche, 3 of 4 | Interchangeable; on the studio's Avoid table | Show the real product at readable size |
```

Rules:

- Name the surface precisely enough for the design critic to check a screenshot against it.
- Pair every refusal with a principle. A list that only forbids gives the designer nothing to do.
- Fonts, photographs, illustrations, icons and copy are never taken, whether or not they are listed.
- If the client asks for something on the list, the Creative Director records the request and the risk in `PROJECT.md` under "Decisions".

## 4. Opportunity statements

```
Gap:      <what no direct competitor does, with counts, and the graded evidence that buyers want it>
Position: <what the client could be known for, in one line>
Requires: <content, proof or capability the client must really have>
Risk:     <what happens if the client claims it without the substance>
```

Write three to five. Rank by strength of evidence, not by excitement. Anything that needs proof the client does not yet hold is marked "conditional" and raised with the brand strategist before it reaches the brand platform.
