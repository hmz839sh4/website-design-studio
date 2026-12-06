# Claude Code end-to-end check of the browser MCP servers

- Date: 2026-12-05
- Claude Code: 2.1.337
- Started in: the studio root, non-interactive (`claude -p`), model alias `haiku`
- Page under test: QA fixture `tools/qa/fixtures/good` served on http://localhost:4173

## What was asked

Open the home page with the Playwright MCP server and read its h1; open the contact page with the Chrome DevTools MCP server and count its text fields.

## What happened

Project MCP servers reported at session start: playwright (pending, source project), chrome-devtools (pending, source project). "pending" at start means still connecting; the calls below then succeeded.

Tool calls made by the session, in order:

- `ToolSearch {"query":"select:mcp__playwright__browser_navigate,mcp__playwright__browser_snapshot,mcp__`
- `mcp__playwright__browser_navigate {"url":"http://localhost:4173/"}`
- `mcp__chrome-devtools__new_page {"url":"http://localhost:4173/contact.html"}`
- `mcp__playwright__browser_snapshot {}`
- `mcp__chrome-devtools__take_snapshot {"pageId":2}`

Permission denials: 0. Result: success in 6 turns.

## Answer returned

```
PLAYWRIGHT: Printed slowly, on purpose.
DEVTOOLS: 3
```

Both answers are correct for the fixture: the h1 is "Printed slowly, on purpose." and the contact form has three text fields.

## What this proves and what it does not

- Proves: a Claude Code session started in the studio folder loads both servers from `.mcp.json` without a prompt and can call their tools. Bloks agents run as Agent SDK sessions in this folder, which load project servers the same way.
- Does not prove: the interactive terminal case. `claude mcp list` shows both servers as "Pending approval" until the owner runs `claude` once in this folder, accepts the workspace trust dialog and approves the two servers.
