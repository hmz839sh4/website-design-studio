# Studio skill authoring standard

How every skill in `.claude/skills/` is written. Follow it when adding or revising a skill. `node tools/studio/validate-skills.mjs` checks the mechanical parts.

## What a skill is here

A skill is working expertise for one area of responsibility: the method a senior specialist follows, the decisions they make, and the standard they hold. It is not a prompt, a pep talk or a list of principles. Test every line: would a capable generalist do the job differently, and better, because this line exists? If not, cut it.

## Files

```
.claude/skills/<skill-name>/
  SKILL.md            Required. The method. Under 15,000 characters and under 400 lines (hard limits).
  references/*.md     Depth that is loaded only when needed: decision tables, templates, checklists, catalogues, long examples.
  templates/*         Optional. Fill-in deliverable templates.
  scripts/*           Optional. Small runnable helpers (Node, no extra dependencies).
```

Give every skill at least one reference file; most need two or three. Each reference file has one job and says in its first line when to read it. Link every reference file from SKILL.md under "Reference files".

## Frontmatter

```yaml
---
name: <skill-name>          # identical to the folder name
description: <what it does, then "Use when ..."; third person; 150 to 350 characters; most important keywords first>
---
```

Only these two fields. The description is what makes the skill trigger, and the listing budget is shared by about forty skills, so keep it tight and specific. No angle brackets in the description.

## Required sections of SKILL.md, in this order

1. `# Title` and a two or three sentence statement of what this skill lets you do.
2. `## Responsibility`: what this skill owns, and "Not this skill" naming the sibling skill that owns each neighbouring topic.
3. `## When to use` and `## When not to use`.
4. `## Inputs and outputs`: the files that must exist first and the exact file this skill produces, using the canonical paths in `projects/README.md`.
5. `## Method`: numbered steps. Each step says what to do, how, and the decision rule or threshold that tells you it is done. This is the bulk of the file.
6. `## Worked examples`: at least two, from different kinds of project (for instance a luxury editorial brand and a B2B SaaS product). Show real output, not a description of output.
7. `## Quality criteria`: what good looks like, measurable wherever possible.
8. `## Common failure modes`: the specific ways this goes wrong and the correction.
9. `## Final verification checklist`: checkboxes, each one checkable.
10. `## Reference files`: each file and when to read it.

Put the most important instructions near the top: after a long session only the start of a skill may survive in context.

## Content rules

- **Differentiated.** Each skill owns its topic and only that. Where a topic belongs to a sibling, write one line pointing to it. Do not restate it.
- **Concrete.** Numbers, names, thresholds, file paths, decision tables. Never "ensure good hierarchy"; say how to produce it and how to check it.
- **Established versus opinion.** Mark a claim `[established]` when it rests on a standard, a specification or well-replicated research, `[convention]` when it is common practice without strong proof, and `[studio opinion]` when it is our taste. Never present taste as fact.
- **True.** State only standards facts you are certain of (WCAG success criterion numbers, Core Web Vitals thresholds, CSS behaviour). If unsure, check the official source or leave it out. Never invent statistics, studies, quotes or URLs. Cite a URL only if you have confirmed it resolves.
- **Current.** Do not pin framework versions or write config from memory. Tell the reader to check the current official docs for the installed version.
- **Studio-aware.** Honour `.claude/rules/`: the design philosophy and its Avoid table, the six viewport widths (375, 390, 768, 1024, 1440, 1920), WCAG 2.2 AA, file ownership, evidence over claims. Principles and background live in `design-knowledge/NN-topic.md`; link there instead of duplicating.
- **Runnable here.** Windows 11, PowerShell and Git Bash, Node 24. Commands are run from the studio root, use forward slashes, and must work in both shells. QA tooling is `tools/qa` (see `tools/qa/README.md`); do not invent other commands.
- **Plain.** Imperative voice, British spelling (colour, optimisation), no filler, no em or en dashes, no emoji.

## The QA toolkit contract (use these exact commands)

```
node tools/qa/run-qa.mjs --url <base-url> --project <slug> [--paths /,/pricing] [--only <checks>] [--skip <checks>] [--label <text>]
    checks: screenshots, overflow, console, links, forms, a11y, lighthouse, browsers
    writes projects/<slug>/09-qa/<run-id>/report.md and report.json (or use --out <dir> instead of --project)
    exit 0 = hard gates pass, 1 = a hard gate failed, 2 = tool error
node tools/qa/screenshots.mjs  --url <url> --out <dir> [--paths ...] [--widths 375,390,768,1024,1440,1920]
node tools/qa/a11y.mjs         --url <url> --out <dir> [--paths ...]
node tools/qa/lighthouse.mjs   --url <url> --out <dir> [--paths ...] [--preset mobile|desktop|both]
node tools/qa/links.mjs        --url <url> --out <dir> [--paths ...] [--external]
node tools/qa/forms.mjs        --url <url> --out <dir> [--paths ...]
node tools/qa/console.mjs      --url <url> --out <dir> [--paths ...]
node tools/qa/visual-diff.mjs  --actual <png> --expected <png> --out <diff.png> [--threshold 0.1]
node tools/qa/capture-reference.mjs --url <url> --category <category> [--slug <slug>] [--title "<title>"]
node tools/qa/serve.mjs <dir> [--port 4173]
```

Interactive browser work uses the Playwright MCP server (`mcp__playwright__*`: navigate, snapshot, take screenshot, resize, click, type, console messages, network requests) and, for performance traces and deep inspection, Chrome DevTools MCP (`mcp__chrome-devtools__*`). Figma work uses the Figma MCP tools (`mcp__claude_ai_Figma__*`).

## Before you finish a skill

- [ ] `name` equals the folder name; description is 150 to 350 characters and starts with what the skill does.
- [ ] SKILL.md is under 15,000 characters and under 400 lines, with all ten sections in order.
- [ ] Two or more worked examples with real output.
- [ ] Every reference file is linked from SKILL.md and opens with when to read it.
- [ ] No overlap with a sibling skill beyond a one-line pointer.
- [ ] Every factual claim is one you are sure of; opinions are labelled.
- [ ] No em or en dashes, no emoji, British spelling.
