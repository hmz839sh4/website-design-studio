# Licenses of the vendored skills

The studio's own files are MIT (see LICENSE). These third-party skill systems
are vendored into `.claude/skills/` so the studio works offline and travels
with the repository. Each keeps its own license; redistributing this
repository redistributes them under these terms, with attribution.

| System | Folder | License | Source and commit |
| :- | :- | :- | :- |
| Emil Kowalski's skills (21 skills, including `animate`, `gestures`, `review-animations`, `emil-design-eng`, `animate-expo`, `write-swift`) | `emil-design-eng/`, `animate/`, `animation-performance/`, `animation-vocabulary/`, `apple-design/`, `ask-emil/`, `ask-sonner/`, `break-ui/`, `choreograph/`, `find-animation-opportunities/`, `fix-layout-shift/`, `gestures/`, `improve-animations/`, `learn-taste/`, `mobile-native/`, `pick-ui-library/`, `prototype/`, `remove-animations/`, `review-animations/`, `animate-expo/`, `write-swift/` | MIT | github.com/emilkowalski/skills, commit `f2a50de` |
| Taste Skill (Leon Lin), as `design-taste-frontend` | `design-taste-frontend/` | MIT | github.com/Leonxlnx/taste-skill, commit `952435f` |
| Impeccable (Paul Bakaus) | `impeccable/` and the five `impeccable-*` agent files | Apache 2.0 | github.com/pbakaus/impeccable, installed by its own installer (4.13.2). Apache 2.0 requires this notice: the vendored copy is unmodified |
| Vercel web-design-guidelines | `web-design-guidelines/` | MIT (source repo) | github.com/vercel-labs/web-interface-guidelines, commit `5a37a63`, file `command.md` |
| UI UX Pro Max | `ui-ux-pro-max/` (its six bundled siblings, switched off in settings, are also present) | Apache 2.0 (ships in the bundle) | Installed by its official installer (2.15.0) |
| Anthropic frontend-design | not vendored | Anthropic's plugin terms | Installed as the plugin `frontend-design@claude-plugins-official`, nothing of it is in this repository |

The switched-off siblings of UI UX Pro Max (`banner-design`, `brand`,
`design`, `design-system`, `slides`, `ui-styling`) stay on disk, hidden in
`.claude/settings.json`, because the studio keeps its own skills for those
jobs and duplicates would conflict.

`skills-lock.json` records the exact source commit of every vendored skill,
so anyone can verify a copy against its upstream.
