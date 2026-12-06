# The anti-generic pass

Read this at method step 5, and again after any substantial edit: it gives, for each row of the Avoid table in `.claude/rules/design-philosophy.md`, how to detect the tell in a build and the concrete move that replaces it. The table itself lives in the rule file; this file is how to act on it.

## How to run it

1. Run the style census below at 1440 and at 375.
2. Go through the nine rows in order. For each one write a line: found or not found, where, what you did.
3. Re-shoot the six widths after the fixes and look again. A fix for one tell often exposes another.
4. A tell that the brief really calls for stays only when its reason is written in `PROJECT.md`. Without a reason it is a defect.
5. Optional cross-check: the Impeccable detector and the public skills listed in `.claude/rules/skill-precedence.md`. They advise; the direction decides.

### Style census

Run with the Playwright MCP evaluate tool. It shows what the page really uses, not what the stylesheet intends.

```js
() => {
  const census = (prop) => {
    const seen = new Map();
    for (const el of document.querySelectorAll('body *')) {
      const value = getComputedStyle(el)[prop];
      seen.set(value, (seen.get(value) || 0) + 1);
    }
    return [...seen.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);
  };
  return {
    fontFamily: census('fontFamily'),
    fontSize: census('fontSize'),
    radius: census('borderTopLeftRadius'),
    gradients: [...document.querySelectorAll('body *')].filter((el) => getComputedStyle(el).backgroundImage.includes('gradient')).length,
    blurred: [...document.querySelectorAll('body *')].filter((el) => (getComputedStyle(el).backdropFilter || 'none') !== 'none').length,
    centred: [...document.querySelectorAll('h1, h2')].filter((el) => getComputedStyle(el).textAlign === 'center').length,
  };
}
```

Read it against the system: more font sizes than the type scale has steps, or more radii than the radius scale, means values are leaking in from defaults.

## Row by row

### 1. Generic AI aesthetics

Detect: `fontFamily` top entries differ from `typography.md`, or a system or library default appears. `centred` counts the hero headline. The hero holds two buttons of equal weight with a radius of half their height. A gradient sits behind the hero.

Move: take the hero from the layout stance, not from habit. Hang the headline from a line, set it at display size, give the page one designed primary action.

```css
.hero {
  grid-column: full;
  display: grid;
  grid-template-columns: subgrid;
  align-items: end;
  min-block-size: min(88svh, 52rem);
  padding-block-end: var(--space-2xl);
}
.hero__title { grid-column: wide-start / text-end; font-size: var(--step-6); text-align: start; }
.hero__action { grid-column: text-end / wide-end; justify-self: end; }
```

The second call to action becomes a text link in the lede, or moves to the section where the visitor is ready for it (`conversion-rate-design` owns the hierarchy).

### 2. Repetitive card grids

Detect: three or four sibling blocks with the same anatomy (icon, heading, two lines). The same anatomy used by more than one section. Icons that could be exchanged between cards without anyone noticing.

Move: ask what the content is, then use the structure that content has.

| Content is | Structure |
| :- | :- |
| A sequence | Ruled, numbered list |
| A comparison | A real `table` |
| Facts and figures | `dl` on subgrid, numerals in tabular figures |
| One claim | A single statement at display size |
| Parallel, browsable items (articles, products, people) | Cards, with subgrid rows |

```html
<ol class="steps" role="list">
  <li><h3>Survey</h3><p>Two days on site with a laser level and the original drawings.</p></li>
  <li><h3>Drawings</h3><p>Sections at 1:5 for every joint we will cut.</p></li>
</ol>
```

```css
.steps { counter-reset: step; margin: 0; padding: 0; list-style: none; }
.steps > li {
  counter-increment: step;
  display: grid;
  grid-template-columns: 4ch minmax(0, 18rem) minmax(0, 1fr);
  column-gap: var(--space-l);
  align-items: baseline;
  padding-block: var(--space-m);
  border-block-start: 1px solid var(--color-rule);
}
.steps > li::before {
  content: counter(step, decimal-leading-zero);
  font-variant-numeric: tabular-nums;
  color: var(--color-ink-muted);
}
```

`role="list"` is there because some screen readers stop announcing a list once `list-style: none` is applied. The three-column row needs a narrow-width form: `responsive-design`.

### 3. Arbitrary gradients

Detect: `gradients` in the census is above zero, or a search of the styles for `gradient(` finds a use with no token and no stated job.

Move: flat colour from a token. Where the design needs a tonal step, derive it: `color-mix(in oklab, var(--color-accent) 8%, var(--color-surface))`. A gradient that survives has a job written beside it (light source, depth, a brand asset) and a named token.

### 4. Excessive rounded containers

Detect: `radius` in the census lists values outside the radius scale. Sections sit in boxes with a border, a tint and a radius. Boxes are nested in boxes.

Move: take the box away and group with the three tools that need no container:

```css
.group { padding-block: var(--space-l); border-block-start: 1px solid var(--color-rule); }
.group__label { grid-column: wide-start / text-start; }
.group__body { grid-column: text; }
```

Space separates, a hairline divides, a shared line aligns. Keep radius for controls and media, at the values in the radius scale only.

### 5. Unnecessary glassmorphism

Detect: `blurred` in the census is above zero.

Move: an opaque surface token with a hairline. Translucency is allowed only where a layer really sits over moving content (a sticky header over a scrolling page) and never behind body text. If it stays, give it a solid fallback for when the user asks for reduced transparency:

```css
.bar { background: var(--color-surface); border-block-end: 1px solid var(--color-rule); }
@media (prefers-reduced-transparency: no-preference) {
  .bar--over-media { background: color-mix(in oklab, var(--color-surface) 82%, transparent); backdrop-filter: blur(12px); }
}
```

`prefers-reduced-transparency` is not supported everywhere: check MDN. Written this way, a browser without it gets the opaque bar.

### 6. Random floating decorations

Detect: absolutely positioned elements with no content role (blobs, sparkles, dot grids), usually `aria-hidden` and usually behind a heading.

Move: delete them. If the section then feels empty, the composition was leaning on decoration: fix scale and alignment. A device may return only if `graphic-language.md` defines it (a rule weight, a numeral style, a crop, a typographic mark) and it appears where that spec says.

### 7. Generic stock imagery

Detect: an image that does not appear in the shot list or source list in `imagery.md`; placeholder services; handshakes, laptops on desks, abstract 3D shapes.

Move: use the art-directed asset. If it does not exist yet, do not fill the hole: set the section typographically (a statement, a figure, a list) and raise a request for the image with `photography-and-imagery`. Never ship a placeholder as if it were final; mark it in the handoff.

### 8. Unnecessary animation

Detect: list every `transition`, `animation` and scroll effect. Each must map to a purpose in `motion.md` (explains a change, gives feedback, directs attention).

Move: remove what has no purpose. State feedback on controls stays. Anything that stays respects `prefers-reduced-motion`. Motion decisions belong to `motion-design` and `micro-interactions`; this pass only removes what nobody specified.

### 9. Template-like layouts

Detect: write the section order as a plain list. If it reads hero, logo strip, three features, testimonial, call to action, compare it with `narrative.md`: the order should follow the argument, and the argument is rarely that.

Move: reorder by the narrative, give each section the structure of its content (row 2), and break the grid once, where the page makes its main point:

```css
.statement {
  grid-column: full;
  margin-inline: var(--gutter);
  max-inline-size: 18ch;
  font: 400 clamp(var(--step-4), 2rem + 6vw, var(--step-7)) / 0.95 var(--font-display);
  text-wrap: balance;
}
```

One break reads as intent. Three read as noise.

## What the written record looks like

```
Anti-generic pass: home, round 2
1 Generic AI aesthetics: not found. h1 family and size match typography.md at 375 and 1440.
2 Card grids: found in "How we work" (4 icon cards). Replaced with a ruled numbered list.
3 Gradients: not found (census 0).
4 Rounded containers: found, 3 radius values against a scale of 2. Removed 12px from the quote block.
5 Glassmorphism: not found (census 0).
6 Decorations: found, dot grid behind the hero. Deleted.
7 Stock imagery: 1 placeholder in "Workshop". Marked in handoff; request raised.
8 Animation: fade-up on every section removed; not in motion.md.
9 Template layout: order now follows narrative.md (claim, proof, process, offer).
Screenshots: reports/qa/<slug>/fidelity-r3/
```
