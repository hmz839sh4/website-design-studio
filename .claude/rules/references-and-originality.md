# References and originality

References exist to raise the standard and sharpen the brief. They are never a template.

## Rules

- **Never copy another website wholesale.** Not its layout plus its type plus its palette, not its copy, not its imagery, not its code. A person who knows the reference should not recognise it in our work.
- Borrow principles, not surfaces. "They let one headline own the whole viewport" is a principle. "Their hero" is a surface.
- Draw on at least three references from different sources for any direction, and at least one from outside the client's industry. One reference is a copy; several is research.
- Every reference entry records **what works** and **what should not be copied**. An entry without both is incomplete.
- Fonts, photographs, illustrations and icons seen on a reference are someone's licensed property. Never lift them. Find the licence or choose something else.
- Screenshots of third-party sites are for private study inside `references/`. They are not committed to git and never appear in client deliverables.

## Where references live

- Library: `references/<category>/<slug>/reference.md` with screenshots beside it. Index: `references/INDEX.md` and `references/index.json`.
- Capture a new one: `node tools/qa/capture-reference.mjs --url <url> --category <category>`.
- Sources and what each is good for: `references/SOURCES.md`.
- Per project: `projects/<slug>/02-research/references.md` lists the entries used and what was taken from each.

## The originality check

Before the Art Director presents a concept and before the Design Critic signs off, answer in writing:

1. Which references informed this, and what principle came from each?
2. Put our page beside each reference. What is visibly different in type, colour, layout and imagery?
3. What does this design have that none of the references has?

If question 3 has no answer, the concept is not finished.
