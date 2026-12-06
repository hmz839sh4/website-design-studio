# Environment audit

The studio's platform, checked 2026-12-06. Versions re-checked at the time of writing; everything else is carried from the session 1 audit recorded in `PROGRESS.md` section 1.

## Platform and tools

| What | Result |
| :- | :- |
| Operating system | Windows 11 Pro |
| Working directory | `C:\Users\user\Website_Design_Studio` (the path `C:\Website-Design-Studio` in the mission brief does not exist; decision 1) |
| Node.js | v24.11.0 |
| npm | 11.6.1 |
| Git | 2.54.0.windows.1, repository on branch `main` |
| Python | 3.12.7 |
| Claude Code | 2.1.337, signed in |
| Browsers | Chrome and Edge installed (both drive the QA toolkit) |
| ffmpeg | Not installed. Optional (Taste Skill video, before-and-after clips); nothing in the studio requires it |

## Claude Code configuration

| What | State |
| :- | :- |
| Skills available | A fresh session listed 68: the 30 studio skills, `design-website`, the installed public systems, and their references |
| Project settings | `.claude/settings.json`: 76 allow, 131 ask, 13 deny rules. Manual mode; no hooks registered |
| MCP servers | `playwright` and `chrome-devtools`, project level, headless and isolated. Verified: `reports/mcp/20261205-174958/smoke.md` and live use on 2026-12-06 |
| Telemetry | Five switches set in the project env block; Impeccable telemetry off |
| Folder trust | Not yet accepted by the owner. Until it is, Claude Code ignores the project's allow rules (deny, ask, env and skills still apply) |
| Figma connector | Signed in (one Student-plan team with a Full seat, one Starter team with a View seat). File-context read not yet tested: it needs a file link from the owner |

## Bloks

Bloks runs the studio session. Two agents exist today (Creative Director, Nova); the room "Website Design Team" and the other 12 hires are the next milestone, done from the Bloks side after the skills exist.

## What the audit implies

Nothing blocks the build except the two owner steps named above (folder trust, Figma file link). All studio tooling runs from project-level dependencies; no global installs are needed or used.
