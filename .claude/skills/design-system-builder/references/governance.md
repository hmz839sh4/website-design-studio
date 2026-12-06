# Governance

Read when a change to the system is proposed, or when writing `DESIGN.md`'s governance section (Method step 6).

## The change process

1. **Propose.** Anyone proposes; the proposal states: the value or component, the current state, the proposed state, the reason, and the affected pages (from the inventory's coverage table).
2. **Decide.** One spec's owner decides changes inside that spec (visual-designer for type and colour, and so on). Cross-spec changes, and anything touching a shared token, go to the Creative Director. The client's own rebrands are the owner's business decision, not a design vote [studio rule, aligned with the approvals rule].
3. **Carry.** An accepted change carries, in the same commit: the spec updated, `tokens.json` regenerated where a token moved (design-tokens-and-theming's change control), the Figma variables and any affected components (figma-specialist), the code usages (frontend-developer), the inventory rows and usage rules, and the change log entry. A change that cannot update everything at once is staged with the unfinished artifacts listed in the log entry as open, with owners [studio rule: same-commit or explicit staging].
4. **Verify.** The spec's own verification runs (its commands, its widths), and the affected components are re-checked in the build (visual-qa screenshots at the six widths; the specific components named). The verification evidence joins the log entry.

## The change log

One line per accepted change, newest last, in `DESIGN.md`:

```markdown
| Date | Change | Reason | Artifacts updated | Verified |
| 2026-12-06 | caption size 14 -> 15 px (primitive.font.size.-1) | legibility at 375 (design-critic r2) | typography.md, tokens.json, tokens.css, Figma variables, 4 components | screenshots quoted in visual-qa run 20261206-1430 |
```

Rules:

- The log is the system's memory; a `DESIGN.md` whose log ends before the last `site/` commit is stale, and its readers say so.
- Rejected proposals are logged too, with the reason, so they are not re-argued monthly [studio opinion].
- Renames and removals follow design-tokens-and-theming's deprecation route where a token is involved.

## Versioning the document

`DESIGN.md` carries a version word matching the last log entry, and the Figma cover states the same word. Version moves only on accepted changes; editing prose for clarity is not a version change [studio opinion].

## Gates that read the system

| Gate | What is read | Blocks on |
| :- | :- | :- |
| Before the build (phase 6 end) | The inventory and coverage table | Any element without an entry; any entry without states |
| Before content entry | The usage rules | Pages built off-inventory |
| Before QA sign-off | The change log | A change without verification evidence |
| On new page requests | The inventory | A new component slipped in as page art |

The gate-keeper is the Creative Director for design and the frontend-architect for code; both read the same file, which is the point of having one [studio opinion].
