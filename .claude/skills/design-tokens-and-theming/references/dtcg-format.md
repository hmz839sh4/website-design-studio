# DTCG format reference

Read this when writing or reviewing `04-design-system/tokens.json`. It holds the format rules as checked against the specification, every type with its value shape, the studio's modes convention, and what the build script accepts.

## Status of the specification

- The format comes from the Design Tokens Community Group, a W3C Community Group. Its reports are not W3C standards.
- Version 2025.10 was published on 28 October 2025 in three modules, each described there as stable: Format (`https://www.designtokens.org/TR/2025.10/format/`), Color (`https://www.designtokens.org/TR/2025.10/color/`) and Resolver (`https://www.designtokens.org/TR/2025.10/resolver/`).
- Editor's drafts (`https://www.designtokens.org/TR/drafts/format/`) keep moving. Before relying on anything that is not in this file, read the dated version, not the draft.
- Many files in the wild follow older drafts: colours as hex strings, dimensions as `"16px"`. Those are not valid 2025.10. The studio script passes them through with a warning and rejects them with `--strict`.

## File, groups and tokens

- The file is one JSON object. The specification recommends the extension `.tokens` or `.tokens.json` and the media type `application/design-tokens+json`. The studio path is fixed as `tokens.json` by `projects/README.md`; the content is what makes it conformant.
- A **token** is an object that has `$value`. A **group** is an object that does not. A token cannot contain child tokens or groups.
- Names are case-sensitive, must not start with `$`, and must not contain `{`, `}` or `.`.

| Property | On | Rule |
| :- | :- | :- |
| `$value` | token | Required. Its presence is what makes the object a token |
| `$type` | token, group | One of the type names below, case-sensitive. On a group it is the default for everything inside |
| `$description` | token, group | Plain string. Say what the token is for, not what it looks like |
| `$deprecated` | token, group | `true`, `false` or a string giving the reason. On a group it applies to the children; a child can set `false` |
| `$extensions` | token, group | Object for tool-specific data. Keys should be vendor-specific (the spec recommends reverse domain name notation). Tools must keep extension data they do not understand |
| `$extends` | group | Inherit another group's contents; local entries win. Not supported by the studio script |

How a token gets its type, in order: its own `$type`; else, if its value is an alias, the type of the token it points to; else the `$type` of the nearest parent group; else the token is invalid. Tools must not guess a type from the look of a value.

`$root` is a reserved token name that gives a group a base value (`color.accent.$root` beside `color.accent.hover`). The studio grammar uses a token called `default` instead, because it maps cleanly to a Figma variable name [studio opinion].

## Aliases

- Curly braces: `"$value": "{semantic.color.accent.default}"`. The whole string is the reference. It targets a complete token and resolves to that token's value. Chains are allowed. A circular chain is an error.
- Inside a composite value, each part may be an alias: `"color": "{semantic.color.shadow.default}"`.
- JSON Pointer: the specification also defines `$ref` (for example `"$ref": "#/color/blue/$value/components/0"`), which can point at part of a value. Studio files do not use it and the script rejects it.

## Types and value shapes

| `$type` | `$value` |
| :- | :- |
| `color` | `{ "colorSpace": "oklch", "components": [0.52, 0.09, 175], "alpha": 1, "hex": "#1b7a66" }`. `alpha` is optional and defaults to 1. `hex` is an optional six-digit sRGB fallback with no alpha digits |
| `dimension` | `{ "value": 1.5, "unit": "rem" }`. Unit is `px` or `rem`, and is required even for 0 |
| `duration` | `{ "value": 200, "unit": "ms" }`. Unit is `ms` or `s` |
| `number` | A JSON number: `1.5` |
| `fontFamily` | A string, or an array of strings in order of preference: `["Newsreader", "Georgia", "serif"]` |
| `fontWeight` | A number from 1 to 1000, or a keyword (below) |
| `cubicBezier` | `[0.2, 0, 0, 1]`: x1, y1, x2, y2. Both x values are within 0 to 1 |
| `strokeStyle` | `solid`, `dashed`, `dotted`, `double`, `groove`, `ridge`, `outset` or `inset`; or `{ "dashArray": [...], "lineCap": "round" }` |
| `border` | `{ "color": ..., "width": ..., "style": ... }` |
| `transition` | `{ "duration": ..., "delay": ..., "timingFunction": ... }` |
| `shadow` | `{ "color": ..., "offsetX": ..., "offsetY": ..., "blur": ..., "spread": ..., "inset": false }`, or an array of these. `inset` is optional |
| `gradient` | An array of stops: `[{ "color": ..., "position": 0 }, { "color": ..., "position": 1 }]`. Position is 0 to 1 |
| `typography` | `{ "fontFamily": ..., "fontSize": ..., "fontWeight": ..., "letterSpacing": ..., "lineHeight": ... }`. `fontSize` and `letterSpacing` are dimensions; `lineHeight` is a number, a multiple of the font size |

**Colour spaces**: `srgb`, `srgb-linear`, `hsl`, `hwb`, `lab`, `lch`, `oklab`, `oklch`, `display-p3`, `a98-rgb`, `prophoto-rgb`, `rec2020`, `xyz-d65`, `xyz-d50`. Component ranges: RGB spaces 0 to 1; `hsl` and `hwb` hue 0 to under 360 with the other two 0 to 100; `lab` and `lch` lightness 0 to 100; `oklab` and `oklch` lightness 0 to 1. A component may be the string `"none"`.

**Font weight keywords**: `thin` or `hairline` 100, `extra-light` or `ultra-light` 200, `light` 300, `normal`, `regular` or `book` 400, `medium` 500, `semi-bold` or `demi-bold` 600, `bold` 700, `extra-bold` or `ultra-bold` 800, `black` or `heavy` 900, `extra-black` or `ultra-black` 950. Numbers are easier to diff; the studio uses numbers [studio opinion].

## What the format cannot express

| You need | Do this |
| :- | :- |
| A fluid size (`clamp()`) | Two dimension tokens, `min` and `max`, plus the two viewport widths. Write the `clamp()` in CSS |
| Tracking in `em` | A `number` token; apply as `calc(var(--ds-type-display-tracking) * 1em)` |
| Measure in `ch` | A `number` token; apply as `calc(var(--ds-measure-body) * 1ch)` |
| `%`, `vw`, `vh` | A `number` with the unit added in CSS, or keep the value local |
| Opacity, z-index, a ratio | `number` |
| Breakpoints | `dimension` tokens, used for documentation, Figma frames and the Tailwind theme. A custom property cannot be used in a media query |
| Strings and booleans | No type exists. Keep them out of `tokens.json` |
| Themes and modes | Not in the Format module. See the next two sections |

Use the `typography` composite when sizes are fixed per breakpoint (product interfaces). Use separate tokens (family, size min and max, weight, leading, tracking) when type is fluid, because the composite cannot hold a `clamp()` or an `em` value.

## Modes: the studio convention

The Format module has no notion of a mode. The studio keeps each mode value beside the value it replaces:

```json
"default": {
  "$value": "{primitive.color.graphite.50}",
  "$description": "Page background.",
  "$extensions": { "studio.modes": { "dark": "{primitive.color.graphite.950}" } }
}
```

- `$value` is the default mode. Each entry under `studio.modes` has the same shape as a `$value` and is normally an alias.
- Because unknown extensions must be preserved and may be ignored, any conformant tool still reads the file correctly as its default mode.
- Only semantic tokens carry modes. A primitive is the same in every mode; the mapping changes, not the ramp.
- `light` and `dark` are special to the script: when both exist it also writes a `prefers-color-scheme` block. Any other mode name (`contrast`, a campaign name) is switched by attribute only.
- The key is not in reverse domain form. A project whose client has a house key can pass it with `--ext`.

This mirrors a Figma variable row: one name, one value per mode column.

## The Resolver module: when one file is not enough

The Resolver module is the standard way to describe themes and brands. A resolver document (recommended extension `.resolver.json`) has:

- `version`, which must be `"2025.10"`, and optional `name` and `description`.
- `sets`: named lists of `sources`. A source is a file reference (`{ "$ref": "base.tokens.json" }`) or an inline token object.
- `modifiers`: each has `contexts`, a map of context name to sources, and may have a `default`.
- `resolutionOrder`: an array of references to sets and modifiers. Later entries override earlier ones. Aliases are resolved only after the merge.

A sketch built from those rules (validate it against the tool you adopt before relying on it):

```json
{
  "version": "2025.10",
  "sets": { "core": { "sources": [{ "$ref": "core.tokens.json" }] } },
  "modifiers": {
    "theme": {
      "contexts": {
        "light": [{ "$ref": "light.tokens.json" }],
        "dark": [{ "$ref": "dark.tokens.json" }]
      },
      "default": "light"
    }
  },
  "resolutionOrder": [{ "$ref": "#/sets/core" }, { "$ref": "#/modifiers/theme" }]
}
```

Move to a resolver when the project has two or more brands and two or more modes, or needs outputs other than CSS. That means adopting a build tool that implements the module, which is a dependency: check its current support for 2025.10 and record the reason in `site/ARCHITECTURE.md`. Until then, the single file and the studio script are enough.

## What `tokens-to-css.mjs` accepts

| Feature | Behaviour |
| :- | :- |
| Groups, `$type` and `$deprecated` inheritance | Supported |
| Curly-brace aliases, including inside composites | Emitted as `var()`; missing targets, type mismatches and cycles are errors |
| `$root` | Supported; the segment is dropped from the property name |
| `color` in every 2025.10 colour space | sRGB with full alpha becomes hex; `oklch`, `oklab`, `lab`, `lch`, `hsl`, `hwb` use their CSS functions; the rest use `color()` |
| `typography` | Five properties: `-font-family`, `-font-size`, `-font-weight`, `-letter-spacing`, `-line-height` |
| `shadow`, `border`, `transition` | One property each, usable directly in `box-shadow`, `border` and after a property name in `transition` |
| `gradient` | The stop list only; use it as `linear-gradient(to right, var(--ds-...))` |
| Legacy string colours and dimensions | Passed through with a warning; an error with `--strict` |
| `$ref`, `$extends`, `strokeStyle` objects | Error. Nothing is written |
| Names outside letters, digits and hyphens | Error |
| Studio tier rules | Warning; an error with `--strict` |

JavaScript orders integer-like keys such as `50` and `900` numerically, so ramps always come out in ascending order whatever the file order.
