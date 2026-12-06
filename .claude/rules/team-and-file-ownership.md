# Team, delegation and file ownership

Thirteen roles. Each role is defined in `.claude/agents/<role>.md` and exists as an agent in the Bloks room "Website Design Team". The Creative Director is the senior lead: assigns work, integrates it, and owns final quality.

## Who does what

Paths are relative to `projects/<slug>/`. The full layout is in `projects/README.md`.

| Role | Owns (writes) | Phases |
| :- | :- | :- |
| creative-director | `PROJECT.md`, `01-discovery/brief.md`, `03-creative-direction/direction.md`, `13-handoff/` | 1, 3 sign-off, 13, every gate |
| ux-researcher | everything in `02-research/` | 2 |
| brand-strategist | `03-creative-direction/brand-platform.md` | 3 |
| art-director | `03-creative-direction/concepts.md`, `art-direction.md`, `narrative.md` | 3, reviews 4 to 8 |
| ui-ux-designer | `04-design-system/DESIGN.md`, everything in `05-wireframes/` | 4, 5 |
| visual-designer | `04-design-system/typography.md`, `colour.md`, `graphic-language.md`, `imagery.md`; `06-design/editorial-layouts.md`; image, icon and font files in `site/public/` | 4, 6 |
| figma-specialist | `06-design/figma.md`, `06-design/exports/`, the Figma file | 6 |
| frontend-architect | `site/ARCHITECTURE.md`, the scaffold and config in `site/`, `04-design-system/tokens.json`, `04-design-system/components.md`, token code | 4, 7 |
| frontend-developer | pages and components in `site/` | 7, 11 |
| motion-designer | `04-design-system/motion.md`; motion code in `site/` once the developer hands a section over | 4, 8 |
| design-critic | everything in `10-critique/`. Read-only everywhere else | 10 |
| qa-engineer | the run folders in `09-qa/` and `visual-qa.md` inside them. Read-only on `site/` | 9, 11 re-test, 12 |
| accessibility-seo-specialist | `accessibility-audit.md`, `performance-audit.md` and `seo-audit.md` in the run folder; metadata and structured data in `site/` only when assigned | 12 |

## Agents that are not team members

`.claude/agents/` also holds five files named `impeccable-*`. They were installed with the Impeccable skill and are its internal helpers: the skill starts them itself during some of its commands. They own no studio files. Never assign studio work to them and never count them as part of the team of thirteen.

## Delegation order

Researcher researches. Brand Strategist sets positioning. Art Director sets visual direction. UI/UX Designer structures the interface. Figma Specialist handles design files. Frontend Architect sets the implementation architecture. Frontend Developer builds. Motion Designer handles interaction. Design Critic challenges the result. QA Engineer tests. Accessibility and SEO Specialist audits. The Creative Director integrates.

## One writer per file

- The owner in the table writes the file. Everyone else reads it.
- Need a change in someone else's file? Write the request in `PROJECT.md` under "Requests", or message the owner. Do not edit it yourself.
- A second role may write a named part of someone else's file only while it holds a lock recorded in `PROJECT.md` under "Locks" (file or folder, section, holder, since). Examples: the Motion Designer adding state specs to `components.md`; the Frontend Developer adding responsive notes to `DESIGN.md`; the Motion Designer working in a `site/` section the developer has handed over. Release the lock in the handoff note.
- Two agents never edit the same file at the same time. The Creative Director grants and records locks.
- Code work in parallel uses separate git branches or worktrees per agent, merged by the Frontend Architect.
- Critic, QA and the auditor report findings. They do not fix. The owner of the file fixes and the finder re-checks.

## Handoffs

Every handoff is a short note appended to `PROJECT.md` under "Handoffs", with: what was delivered and where (file paths), the decisions made and why, open questions, what the next role needs to know, what was not done, and any lock released. A handoff without file paths is not a handoff.

## No duplicated work

- Read the upstream deliverable before starting. Do not redo research, positioning or direction that exists; build on it or challenge it in writing.
- If a task belongs to another role, hand it over instead of doing a lesser version of it.
- If two roles reach different conclusions, the Creative Director decides and records the decision in `PROJECT.md` under "Decisions".
- Before starting, check `PROJECT.md` for the current phase, your assignment and any lock on the files you need. No assignment, no work.
