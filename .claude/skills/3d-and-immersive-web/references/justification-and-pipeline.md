# Justification and pipeline

Read before any 3D is agreed (Method steps 1 to 3).

## The justification test

Three questions, all of which must hold:

1. **Does the subject's three-dimensionality carry information a flat image cannot?** A chair's joinery, a room's depth, a mechanism's motion: yes. A logo, a chart, a hero mood: no.
2. **Can the visitor act on it?** Orbit, configure, explore, measure: interaction that produces understanding. A turntable the visitor watches is a video with a tax [studio opinion].
3. **Does the page's core argument need it?** The scene serves the message (see the room before you book; the object you are buying), not the brand's wish to feel modern.

One yes and two maybes is a no. The decision is recorded in `site/ARCHITECTURE.md` either way: a passed justification names the understanding it will produce; a failed one names the alternative shipped (photography, illustration, video, a rendered still). Failed cases are recorded as carefully as passed ones, so the same proposal does not return monthly [studio opinion].

## The device budgets

Written before the scene exists, recorded for performance-audit to measure:

| Budget | Starting value | Notes |
| :- | :- | :- |
| Frame time | 16.6 ms, 8 ms of headroom for the page | 60 fps is the aim; 30 sustained on the median phone beats 60 spiking |
| Draw calls | Tens, not hundreds | Merge, instance, atlas |
| Triangles | Hundreds of thousands desktop; a decimated fraction on the median phone | Two variants of the model, chosen by device class |
| Texture memory | Under about 100 MB total | One environment map; compressed formats |
| Initial payload | The scene lazy after first paint; its own weight budgeted in MB | A scene never blocks content |

The median phone is the brief's device floor; when the brief is silent, budget for a mid-range device honestly rather than a flagship [studio opinion].

## The asset pipeline

- **Format:** glTF, delivered as `.glb` [established, the web's transfer standard; every current renderer consumes it].
- **Geometry compression:** Draco or meshopt, whichever the chosen renderer supports natively; check its current docs rather than trusting memory, and record the codec in `ARCHITECTURE.md` because the runtime decoder must match.
- **Textures:** KTX2 (basis universal compressed) rather than raw PNG/JPG inside the model [established pipeline practice]; one environment map for the materials' reflections.
- **Prep before export:** decimate to the budget's triangle count; delete invisible interior geometry; weld duplicate vertices; atlas the textures; reuse instances (one bolt geometry, many placements) rather than shipping duplicates.
- **Export discipline:** the source file (Blender or the model's origin) stays with the project's assets; the `.glb` is a build artifact, regenerated, not hand-edited.

## Asset provenance

Models and textures carry the same duties as photography [studio rule]:

- Source and licence recorded per asset (the model's own licence; marketplace terms; generated models labelled as generated with their prompt files, and never a real product's counterfeit).
- No recognisable person or trademarked object without rights, exactly as photography's rules.
- The provenance line lives beside the asset in the project's asset folder, blocking pages the same way an unlicensed photo would.

## What the pipeline refuses

A scene whose assets cannot be brought inside the budgets is not shipped at lower quality by stealth; it is either re-prepared, re-scoped (fewer objects, one hero, stills for the rest) or refused. The refusal route is the justification test running again with the real numbers [studio opinion].
