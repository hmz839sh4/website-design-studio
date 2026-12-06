# Scoring guide

Read while scoring the judged criteria (Method step 3). The criteria list belongs to `.claude/rules/quality-standards.md`; this file unpacks how each is judged and what the numbers mean on a real page.

## The scale, unpacked

| Score | The test |
| :- | :- |
| 5 | A client would pay for this criterion specifically; it is a reason the site wins work |
| 4 | Deliberate and confident; you look for problems and the looking finds nothing |
| 3 | Sound and unremarkable; the standard held; nobody would mention it either way |
| 2 | A client would notice within a minute; the criterion is working at cross purposes somewhere visible |
| 1 | The criterion works against the page; fixing it is part of fixing the page |

A 3 is a respectable score: it means the system held. Reserving 5 for the exceptional and refusing to soften a 2 is what makes the numbers mean anything across rounds [studio opinion].

## The seven criteria

**Visual originality.** Judged with the originality check's answers and the Avoid sweep's findings in view. The question is not "have I seen this before?" but "could this page be mistaken for a competitor's, or for a template's?" A page that borrowed honestly and transformed deliberately scores 3 to 4; a page that is a collage of patterns it did not digest scores 2.

**Brand consistency.** Against `brand-platform.md` and `DESIGN.md`: does every page sound and look like the one brand? Two type systems on one page, an illustration style that disagrees with the photography, a voice that switches registers mid-scroll: each is a reason, with the page and screenshot named.

**Typography.** Against `typography.md`: the scale as rendered, the measure on the longest paragraph, the hierarchy through type alone, the rhythm. A page that follows its own spec scores 4; one that forgot its spec at 375 scores 2 with the paragraph and width named.

**Composition.** Against `graphic-language.md`: the grid honoured (or broken deliberately, with the decision recorded somewhere), focal points present per viewport, alignment consistent within sections, figure and ground readable.

**Visual hierarchy.** From the first-glance notes: does the eye land where the narrative says it should, and does the page's actual order of notice match the intended one? The first-glance test is the criterion's evidence; a hierarchy score of 2 with a first glance that proves it is the strongest finding a round can hold [studio opinion].

**Whitespace.** Against the spacing tokens and the density stance: is the space deliberate (rhythm) or accidental (gaps where content ran out)? Uniform space everywhere is a 3; space that shapes the reading is a 4 to 5; crowding that fights the stance is a 2.

**Navigation (the judged half).** Labels against the sitemap, the current-section state, the mobile pattern's readability, the footer's completeness. The measured half (link checks, keyboard) is visual-qa's and accessibility-audit's; judge what the eye and the mind receive.

## Worked rationales

```
Typography: 4. The scale renders as specified at 1440 (type scale table,
typography.md) and the measure holds 62 to 68 characters on every sampled
paragraph (screenshots r1-shots/home-1440.png, rooms-375.png). The journal
index's standfirsts break the caption measure (journal-375.png): minor,
noted as a finding, not a score reduction.
```

```
Composition: 2. The rooms grid holds the 12-column span at 1024 and above,
but the three feature cards under the hero float between columns at 768
(home-768.png), which graphic-language.md's span list does not allow, and
the misalignment is visible in the screenshots' column overlay.
```

The pattern: score, the spec it is judged against, the screenshot that proves it, and the precision to say a defect is a finding rather than a score reduction when the criterion otherwise held. A score is the criterion's state; a finding is the specific defect with its fix. Both live in the file; they are not the same thing [studio opinion].

## Scoring honestly

- Score the work in front of you, not the effort behind it.
- A round that scores everything 4 has usually not looked; a round that scores everything 2 has usually brought its own taste. Either way, the reasons expose it [studio opinion].
- Report the bar honestly at the end: "navigation 2; release blocked until the mobile menu's focus state is fixed" is a sentence the next round can act on.
