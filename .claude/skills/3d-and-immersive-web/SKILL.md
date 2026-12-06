---
name: 3d-and-immersive-web
description: Decides whether 3D is justified, then does it well: Three.js and React Three Fiber scenes, the glTF asset pipeline with compression, lighting and materials, shaders, scroll-linked scenes, performance budgets, fallbacks, and canvas accessibility. Use when 3D or immersive scenes enter a brief, or a 3D build needs fixing.
---

# 3D and immersive web

The studio's discipline for 3D: first the honest decision about whether it earns its cost at all, then, when it does, the craft that makes it serve the page instead of owning it: a compressed asset pipeline, deliberate lighting and materials, scenes that respect the device, fallbacks that keep the page whole, and canvas content that does not hide the interface from anyone. Notes land in `site/ARCHITECTURE.md` and the scenes in `site/`.

Three rules matter most:

1. 3D is justified when the subject is the product and interaction earns understanding (a configurator, a space, an object whose shape is the argument), not when a page wants to feel expensive [studio opinion]. A hero that could be a photograph gets a photograph.
2. The device budget decides the scene, not the other way around: polygons, textures and shaders are chosen for the median phone, and the fallback is designed, not an error [studio rule].
3. A canvas never hides content from people or machines: the meaning exists in HTML beside or behind it, and motion respects the reduced-motion stance [studio rule].

## Responsibility

Owns the 3D decision and its execution: Three.js and React Three Fiber scenes, the glTF asset pipeline and compression, lighting and materials, shaders, scroll-linked scenes, 3D performance budgets, fallbacks, and canvas accessibility.

Not this skill: ordinary motion and the motion tokens (motion-design; 3D borrows its durations and reduced-motion stance); general performance audit and budgets for the whole page (performance-audit; 3D's budgets feed it); component APIs around the canvas (component-architecture); responsive behaviour of the page around the scene (responsive-design); the WebGL rendering tricks of specific products (out of scope; the studio builds sites and product moments, not games).

Why 3D on the web works as it does: `design-knowledge/12-animation-principles.md` for motion, `14-performance.md` for the budget mind.

## When to use

- A brief proposes 3D, XR or an immersive scene: run the justification first.
- A product's shape is the argument (furniture, packaging, a floor plan, an instrument).
- An existing 3D scene needs repair: janky, heavy, unreadable on phones.
- A scroll-linked scene is proposed: this skill owns the decision and the budget.

## When not to use

- The justification fails: say so, offer the alternative (photography, illustration, video), and stop [studio opinion].
- The "3D" is a CSS transform or a parallax effect: motion-design.
- A static render would do (a single beautiful angle): photography-and-imagery or a rendered image, not a live scene.
- Game or XR mechanics (physics, controllers, multiplayer): out of the studio's scope unless the brief says otherwise.

## Inputs and outputs

Must exist first (paths under `projects/<slug>/`): the brief's actual need (what understanding the 3D must produce), `04-design-system/motion.md` (durations, easing, the reduced-motion stance), `site/ARCHITECTURE.md` (the stack; 3D adds its dependencies here), and the target devices from the brief.

Produces:

- The decision record: a section in `site/ARCHITECTURE.md` stating what was justified, on what evidence, with the fallback.
- The scene code in `site/`, its assets in the project's asset folder, and its budgets recorded for performance-audit to measure.

## Method

### 1. Run the justification

The full test in `references/justification-and-pipeline.md`. The short version: 3D is justified when all three hold: the subject's three-dimensionality carries information a flat image cannot; the visitor can act on it (orbit, configure, explore) rather than watch; and the page's core message needs it, not the brand's vanity. One yes and two maybes is a no [studio opinion]. A failed justification offers the honest alternative and records the decision where the next session will find it, so the same idea is not re-argued monthly.

### 2. Design for the median device

Write the budget before the scene: the target frame time (16.6 ms for 60 fps, with 8 ms of headroom left for the page [convention]), the draw calls (tens, not hundreds), the triangle count (hundreds of thousands on desktop, a fraction of that on the median phone), the texture memory, and the initial payload (a 3D scene has no business multi-megabyte-ing the first load; lazy and compressed). The numbers are recorded in `ARCHITECTURE.md` and handed to performance-audit as the measured baseline.

### 3. Build the asset pipeline

Models as glTF (`.glb` for delivery) [established, the web's 3D transfer standard], geometry compressed (Draco or meshopt; check the current guidance for the chosen renderer and use its supported codec), textures in a GPU-native compressed format (KTX2 with the renderer's supported basis codecs) rather than raw PNG in the model [established pipeline practice]. Prep rules (decimation, texture atlasing, instance reuse) in `references/justification-and-pipeline.md`. Every asset's licence and source recorded like photography's (photography-and-imagery's provenance discipline applies to models and textures unchanged).

### 4. Structure the scene

Three.js directly or React Three Fiber where the stack is React (the declarative wrapper; the choice follows `site/ARCHITECTURE.md`, and version-specific setup comes from the current official docs, never from memory). Structure: one canvas mount, the scene's objects as data-driven components, the loop paused when the canvas is off-screen or the tab is hidden, and cleanup on unmount. The scene's public surface (what the page can ask it to do) is a small API, not a spray of globals [studio opinion].

### 5. Light and material deliberately

Lighting: a key light doing the work, a fill for the shadows' readability, and an environment for the materials' reflections; three deliberate choices beat a default hemisphere plus five point lights [studio opinion]. Materials from the design system's palette (a physically-based material's colour takes the brand's hex; roughness and metalness are art-direction decisions recorded in the notes). Shaders only where the standard materials cannot do the thing (a dissolve, a custom gradient), written small, profiled, and dropped when they cost the budget.

### 6. Wire the interaction

Orbit and configure moments: pointer drag with touch and pinch, plus a keyboard path (arrow keys rotate; focus moves to the canvas with instructions exposed), plus the reduced-motion stance: interaction is fine (the person causes it), idle loops and scroll-linked motion follow motion-design's stance [studio rule]. Scroll-linked scenes: the scroll drives positions and crossfades, nothing mid-scroll hijacks the scroll itself, and the scene degrades to keyframe stills when motion is off. The anti-generic rule holds: a scroll scene must carry the page's argument, not its need to feel modern [studio opinion].

### 7. Design the fallback and the failure path

- No WebGL, or a low-power device by feature detection: the designed fallback (a rendered still, an illustration, or nothing plus the HTML content that was always there). The page must be complete without the scene [studio rule].
- Loading: the scene's region holds its skeleton or still; a loading screen that blocks the page belongs to no site this studio builds [studio opinion].
- The scene failing at runtime degrades silently to the fallback and logs to the console check.

### 8. Keep the canvas honest

The meaning lives in HTML: headings, captions and instructions beside or behind the canvas, in the DOM, readable by people and machines (technical-seo crawls them). The canvas carries `aria` wiring per the component contract: a labelled region when it is interactive, a description of what it shows, and no vital content trapped inside pixels [established practice for canvas accessibility]. Focus never lands inside a canvas without an exit; the page's reading order never depends on the scene loading.

### 9. Verify

The numbers, measured: the frame time on the median target device (the browser's profiler through the Chrome DevTools MCP server, or the renderer's stats), the payload weight, the first-load cost, and the fallback path exercised by disabling WebGL. Hand the measured numbers to performance-audit's report. The visual read at 375 and 1440 through the usual screenshots. Done when the budgets hold on the device, the fallback is proven, and the meaning survives with the scene deleted [studio rule].

## Worked examples

### Saltmarsh House walled-garden configurator (fictional)

Justification passed: the garden's seasonal planting is three-dimensional information, the visitor chooses a season, and the visit planning page's argument is "see it before you come". Budget: 180k triangles desktop, 60k phone via a decimated variant; one 4K environment texture, KTX2; payload 1.8 MB, lazy after first paint. Fallback: the photographer's master of the same bed, same crop table row. Accessibility: the season chooser is a real HTML control group beside the canvas; the canvas region is labelled "seasonal garden view" and described in a caption. Reduced motion: seasons still swap, the idle sway stops.

### Tallyboard (fictional)

Justification failed for a 3D dashboard hero: the argument is the data, the interaction would be watching, and the message needs no depth. The decision is recorded in `ARCHITECTURE.md` with the alternative shipped (a real interface capture, per the design philosophy's real-product rule), so the idea does not return monthly.

## Quality criteria

- The justification is recorded, with the failed cases and their alternatives as honest as the passed ones.
- Budgets written before the scene; measured after; both in `ARCHITECTURE.md`.
- Assets delivered compressed (geometry and textures) with sources and licences recorded.
- The loop pauses off-screen; the scene unmounts clean.
- Lighting and materials are deliberate and from the palette; shaders profiled or gone.
- Keyboard path and reduced-motion stance hold; idle motion off when reduced.
- The fallback is designed and exercised; the page is complete without the scene.
- The meaning lives in HTML; the canvas is labelled and described.

## Common failure modes

| Failure | Correction |
| :- | :- |
| 3D chosen to feel expensive | The justification test; most briefs fail it and that is fine |
| A multi-megabyte model on first load | Budget first; lazy, compress, decimate |
| Raw PNG textures inside the model | KTX2 pipeline; GPU-native formats |
| The loop running off-screen | Visibility-driven pause; battery is part of the budget |
| Content trapped in the canvas | The meaning in HTML; the canvas is a view, not a document |
| An error screen as the fallback | The fallback is designed: a still, an illustration, or the page itself |
| Scroll hijacked for the scene | Scroll drives; it is never taken over |

## Final verification checklist

- [ ] Justification recorded with evidence, including any refused 3D and its alternative.
- [ ] Budgets stated and measured; frame time checked on the median device.
- [ ] Assets compressed, licenced, sourced, recorded.
- [ ] Scene structured (one mount, small API, paused off-screen, clean unmount).
- [ ] Interaction: pointer, touch, keyboard, reduced-motion stance honoured.
- [ ] Fallback designed and exercised with WebGL off.
- [ ] Canvas labelled and described; meaning survives without the scene.
- [ ] Numbers handed to performance-audit; visual read at 375 and 1440 recorded.

## Reference files

- `references/justification-and-pipeline.md`: read before any 3D is agreed, and before assets are prepared. The justification test, the device budgets, glTF and compression, model prep, asset provenance.
- `references/scene-craft.md`: read when building the scene. Renderer choice and structure, lighting and materials, shaders, scroll-linked scenes.
- `references/fallbacks-and-accessibility.md`: read when designing what happens without WebGL or without motion. Fallback design, failure paths, canvas labelling, keyboard paths.
