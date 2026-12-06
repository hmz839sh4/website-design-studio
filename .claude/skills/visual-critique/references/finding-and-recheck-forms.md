# Finding and re-check forms

Read when writing findings (Method step 9) or the re-check (step 11), or structuring the round file.

## The finding form

```
C-03 | major | requirement
Where: /rooms, 375 and 390, the room card grid under the heading "Stay"
(screenshot r1-shots/rooms-375.png)
What: the third card's image squashes to 61 percent of its ratio; the other
two crop correctly.
Why it matters: the brief promises every room shown with equal care; a
squashed room reads as a lesser room.
Owner: frontend-developer
Fix: the card's aspect ratio is set per the crop table row 3 (imagery.md);
the image element takes the ratio from the CSS, not from the loaded file.
Replaces: nothing recorded.
```

Rules:

- **One root cause per finding**, every instance listed. Ten cards with the same defect are one finding with ten paths.
- **Severity**:

| Severity | Definition |
| :- | :- |
| blocker | The page cannot ship: the promise is broken for a visitor group, or a hard gate fails |
| major | A client would notice, or the brief's promise is dented for a part of the audience |
| minor | A defect a careful visitor notices; the promise holds |
| polish | An improvement, no defect: label it so it never masquerades as urgency |

- **Requirement or opinion**, stated on the line. Requirements carry their rule or spec; opinions carry their argument from the brief.
- **The fix is specific enough to build**: the file, the row, the token, the replacement block. "Improve spacing" is not a fix; "set the section space to `space.stack.lg` per DESIGN.md's rhythm table" is.
- **Owner** from the team roles, so the handoff needs no conversation.

## The round file's structure

```
# Critique round <N>, <date>
For: <what this round covers; the phase or the gate>
Evidence: <run folder or r<N>-shots path; the widths opened>
Promises read: brief, platform, direction, art direction, narrative, DESIGN.md

## Re-check of round <N-1>            (from round 2 onward; at the top)
| Finding | Verdict | Evidence |

## First glance
## Judged scores
## Avoid table sweep
## Originality answers
## The width walk
## Motion review
## Findings                      (severity order, the form above)
## Second-opinion appendix
## Verdict                       (one paragraph)
```

The re-check sits at the top because it is the first thing the next round's reader owes the last round's owners [studio opinion].

## The re-check protocol

1. New evidence first: the newest screenshots of the fixed pages, opened this session.
2. Per finding of the round before: closed (with the screenshot path that proves it) or open (restated in the findings section with its new evidence).
3. The fix's neighbours are checked too: a fixed grid can push a defect one section down.
4. Nothing is closed by the maker's word, by a commit message, or by a diff. The re-check is from screenshots [studio rule].
5. A finding closed and re-broken in a later round reopens with its history; the round files are one continuous record, not a series of fresh starts.

## The verdict paragraph

One paragraph, the state of the work in plain words: what is strong, the biggest thing standing between the work and the bar (the score or finding that decides the next round), and what the next round should do first. No new findings appear in the verdict; it summarises the file above it. A stranger reading only the verdict and the findings should be able to act correctly.
