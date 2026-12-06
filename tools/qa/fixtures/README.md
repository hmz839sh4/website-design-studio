# QA fixtures

Two tiny static sites used only by `node tools/qa/selftest.mjs` to prove the toolkit works.

- `good/` is built to pass every automated hard gate.
- `bad/` has one planted defect per gate (overflow at phone widths, an uncaught error, a console error, a missing image, a broken link, a broken anchor, a placeholder-only field, an unnamed button, low contrast, an image without alt text, no page language).

They are test fixtures, not design examples. Do not copy them into client work.
