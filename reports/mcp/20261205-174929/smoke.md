# Browser MCP smoke test: FAILED

- Run: `20261205-174929`
- Date: 2026-12-05 17:49:44 (local)
- Page under test: QA fixture `tools/qa/fixtures/good` served on localhost
- Scope: this starts each server with the command in `.mcp.json` and drives it over the MCP protocol. It does not test Claude Code's own connection to the server.

## playwright: FAILED

- Command: `cmd /c npx -y @playwright/mcp@latest --headless --isolated`
- Server: Playwright 1.66.0-alpha-2026-11-18, 25 tools

| Step | Result | Evidence |
| :- | :- | :- |
| server starts and lists its tools | ok | Playwright 1.66.0-alpha-2026-11-18, 25 tools |
| open the local page | ok | Page Title: Hollow Press: letterpress printing in small runs |
| read the page as an accessibility snapshot | ok | h1 found in snapshot |
| resize to 375 wide and measure the layout | ok | innerWidth 375, horizontal overflow false |
| take a screenshot | ok | reports/mcp/20261205-174929/playwright-home-375.png, 32400 bytes |
| click a navigation link and arrive on the next page | ok | Page URL: http://localhost:57065/contact.html |
| type into a labelled form field | FAILED | ### Result "" ### Ran Playwright code ```js await page.evaluate('() => document.getElementById(\'name\').value'); ``` |
| read console messages | ok | ### Result Total messages: 0 (Errors: 0, Warnings: 0)  |
| read the network log | ok | styles.css request listed |

## chrome-devtools: passed

- Command: `cmd /c npx -y chrome-devtools-mcp@latest --headless --isolated --no-usage-statistics --no-performance-crux`
- Server: chrome_devtools 1.15.0, 33 tools

| Step | Result | Evidence |
| :- | :- | :- |
| server starts and lists its tools | ok | chrome_devtools 1.15.0, 33 tools |
| open the local page | ok | page 2 |
| read the page as an accessibility snapshot | ok | h1 found in snapshot |
| resize to 375 wide and measure the layout | ok | innerWidth 375 |
| take a screenshot | ok | reports/mcp/20261205-174929/chrome-devtools-home-375.png, 44598 bytes |
| read console messages | ok | Emulating viewport: {"deviceScaleFactor":1,"isMobile":true,"hasTouch":true,"isLandscape":false,"width":375,"height":812} |
| read the network log | ok | styles.css request listed |
| record a performance trace | ok | LCP: 68 ms, CLS: 0.00 (lab trace on localhost) |
