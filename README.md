# Website Design Studio

A studio of thirteen specialist agents, led by the Creative Director, that researches, designs, builds and tests commercially usable websites. Everything here is real: every claim the studio makes about itself names a check you can run.

**How to use it:** see [USAGE.md](USAGE.md), a complete guide from clone to shipped site. **Licenses:** this repository is MIT; the vendored public skills keep their own licenses, listed in [LICENSES.md](LICENSES.md).

## Start here

- `CLAUDE.md` loads in every session and points at the three records: `NEXT-SESSION.md` (the exact next task), `PROGRESS.md` (done, partial, pending, with evidence) and `DECISIONS.md` (what was decided and why).
- Check the real state any time: `node tools/studio/validate-studio.mjs` (configuration and inventory) and `node tools/studio/validate-skills.mjs` (the 30 studio skills against the authoring standard).

## What is here

| Path | What it holds |
| :- | :- |
| `.claude/rules/` | The seven studio rules: design philosophy, quality standards, references and originality, safety and approvals, skill precedence, team and file ownership, technical stack |
| `.claude/agents/` | The thirteen role definitions |
| `.claude/skills/` | The 30 studio skills, the `design-website` workflow, and the installed public skill systems |
| `projects/` | One folder per client project, scaffolded from `_template/` |
| `design-knowledge/` | The fifteen reasoning documents behind the rules |
| `references/` | The reference library, by category. Studied, never copied |
| `tools/qa/` | The measured QA toolkit (six widths, axe, Lighthouse, three engines) |
| `tools/studio/` | Validators, the manifest, the skill authoring standard, the project scaffold |
| `reports/` | Evidence: QA runs, MCP tests, configuration checks |
| `assets/` | Shared studio assets |

## Start a client project

```
node tools/studio/new-project.mjs <slug> --name "Client or project name"
```

That copies `projects/_template/` to `projects/<slug>/` with the numbered phase folders and a `PROJECT.md` status board. The `design-website` skill then runs the thirteen phases, one gate at a time, each with evidence on disk.

## The guarantees

- No claim without a check: audits name their output path, numbers come from runs, and "looks about right" is a defect.
- WCAG 2.2 AA on shipped work, tested with axe and the manual protocol, not asserted.
- Six viewport widths on every QA run: 375, 390, 768, 1024, 1440, 1920.
- Original by construction: references are transformed, the Avoid table names the generic patterns, and no two clients get the same site.
- Safety: purchases, publishing, deletions and permission changes go to the owner first. The ask and deny lists in `.claude/settings.json` enforce most of it.

## Status

The build state is in `PROGRESS.md`. Open questions for the owner are listed there under "Waiting on the owner".
