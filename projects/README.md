# Projects

One folder per client project. Create one with:

```
node tools/studio/new-project.mjs <slug> --name "Client or project name"
```

That copies `projects/_template/` to `projects/<slug>/`. Folders are numbered by the phase of the `design-website` workflow that fills them.

## Canonical layout

Every skill and agent reads and writes these exact paths. Do not rename them.

```
projects/<slug>/
  PROJECT.md                      Status board: phase, gates, decisions, locks, requests, handoffs (Creative Director)
  01-discovery/
    brief.md                      The one-page creative brief (Creative Director)
  02-research/
    research-plan.md              What we need to learn and how (ux-research)
    research-findings.md          Evidence-graded findings (ux-research)
    competitor-analysis.md        Teardowns, positioning map, pattern inventory (competitor-analysis)
    personas-and-journeys.md      Proto-personas, jobs, journey maps (user-personas-and-journeys)
    references.md                 Reference entries used and the principle taken from each
  03-creative-direction/
    brand-platform.md             Positioning, attributes, voice, identity primitives (premium-brand-design)
    concepts.md                   Two or three distinct concept territories (art-direction)
    art-direction.md              The chosen territory in full (art-direction)
    narrative.md                  Message hierarchy and page story (visual-storytelling)
    direction.md                  Approved one-page creative direction (Creative Director)
  04-design-system/
    DESIGN.md                     Master design system document; links the specs below (design-system-builder)
    typography.md                 Typefaces, scale, rules (typography-mastery)
    colour.md                     Palette, roles, contrast pairs, modes (colour-theory)
    graphic-language.md           Grid, shape, iconography, illustration, devices (graphic-design)
    imagery.md                    Photography and image direction, sourcing, treatment (photography-and-imagery)
    motion.md                     Motion principles, tokens, choreography (motion-design)
    components.md                 Component inventory and API specs (component-architecture)
    tokens.json                   Design tokens, DTCG format (design-tokens-and-theming)
  05-wireframes/
    sitemap.md                    Sitemap, navigation model, URL plan (information-architecture)
    content-model.md              Page types and content inventory (information-architecture)
    wireframes.md                 Page-by-page structure, all breakpoints (wireframing)
    wireframes/                   Optional greybox HTML files
    conversion-plan.md            Value proposition, CTA hierarchy, friction, proof (conversion-rate-design)
    landing-page-audit.md         Landing page scoring, when the project has one (landing-page-optimisation)
    prototypes/                   Optional throwaway prototypes (the public `prototype` skill); deleted once a version is chosen
  06-design/
    figma.md                      Figma file key, page map, node links, variable sync log (figma-specialist)
    editorial-layouts.md          Long-form templates, when the project has them (editorial-design)
    exports/                      Exported frames and assets
    taste-draft/                  Optional Taste Skill sandbox draft, something to react to, never shipped (skill-precedence.md)
  site/                           The codebase (phases 7 and 8)
    ARCHITECTURE.md               Stack choice, structure, dependencies and reasons (frontend-engineering)
  09-qa/
    <run-id>/                     One folder per QA run, written by tools/qa
      report.md, report.json      Machine results
      screenshots/, axe/, lighthouse/
      visual-qa.md                Reviewed visual findings (visual-qa)
      accessibility-audit.md      WCAG 2.2 AA audit (accessibility-audit)
      performance-audit.md        Core Web Vitals and Lighthouse analysis (performance-audit)
      seo-audit.md                Technical SEO audit (technical-seo)
  10-critique/
    critique-r1.md, critique-r2.md  One file per critique round (visual-critique)
  13-handoff/
    final-report.md               Completed work, test results, limitations, outstanding issues
    quality-scorecard.md          The fourteen criteria with evidence
```

Run ids look like `20261205-1430-phase9`.

## Rules

- Who may write which file: `.claude/rules/team-and-file-ownership.md`.
- A project never reaches the next phase without the gate recorded in `PROJECT.md`.
- Client material stays in its project folder. Shared, reusable assets go in `assets/`.
- Folders starting with `_` are studio fixtures, not client work.
