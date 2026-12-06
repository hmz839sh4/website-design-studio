# Scene craft

Read when building the scene (Method steps 4 to 6).

## Renderer choice and structure

- React Three Fiber where the stack is React (the declarative wrapper around Three.js); plain Three.js elsewhere. The choice follows `site/ARCHITECTURE.md`, and the version-specific setup (installation, Suspense boundaries for loaded assets, the canvas component's props) comes from the current official docs for the installed versions, never from memory [studio rule, the authoring standard's currency rule].
- One canvas mount per scene. The mount: a sized container (the canvas never dictates the page's layout), the renderer created once, disposed on unmount (geometries, materials, textures all disposed; a scene that leaks GPU memory on navigation is a defect) [convention, every renderer's disposal discipline].
- The scene's public surface is small: what the page can ask (setSeason, focusOn, resetCamera), exposed as functions or a store, not a spray of reachable internals. The page owns the buttons; the scene obeys [studio opinion].
- The loop: render on demand where the renderer supports it (frames only when something changed), otherwise the standard loop, paused when the canvas is off-screen (`IntersectionObserver`) or the tab hidden (`visibilitychange`) [established practice; battery is part of the budget].

## Lighting

- A key light does the work (direction and angle chosen for the subject's form), a fill lifts the shadows to readability, an environment map gives the materials their reflections. Three deliberate choices [studio opinion].
- The default hemisphere plus a pile of point lights is the tell of an un-designed scene; each light earns its draw.
- Shadows are expensive: one shadow-casting light at most, and the shadow map sized to the budget, or dropped for contact-shadow approximations on the phone variant.
- The scene's exposure and tone mapping are set once, matched to the page's look (the design system's dark or light mode), not left at defaults that fight the palette.

## Materials

- Physically based materials (`MeshStandardMaterial` class and its peers), colours from the design system's hex values, so the scene belongs to the brand.
- Roughness and metalness are art-direction decisions, recorded in `ARCHITECTURE.md` (a matte ceramic, a waxed oak: the words of the art direction become the two numbers) [studio opinion].
- Instanced reuse for repeated objects (a wall of the same tile: one geometry, many instances), and shared materials across objects that share a finish.

## Shaders

- Only where the standard materials cannot produce the effect (a dissolve, a flow, a custom gradient tied to the brand). Written small, uniform-driven, and profiled before they stay [studio rule].
- A shader that costs the frame budget is replaced or cut; no effect outranks the device floor.
- The shader's uniforms come from the scene's palette and the motion tokens where they animate, so the moment still belongs to the system.

## Scroll-linked scenes

- The scroll drives: positions, rotations and crossfades are functions of scroll progress; the scroll itself is never hijacked, trapped or rewritten (the reader's momentum is theirs) [studio opinion].
- Progress mapping is designed, not defaulted: the beats of the scene (the object turns, the label crossfades) sit at the page's argument beats, the same pacing discipline as visual-storytelling's scroll pacing. A scene that moves constantly while the reader reads nothing is decoration with a frame cost [studio opinion].
- Reduced motion: the scene renders its keyframe stills at the same beats; the scroll still works, the motion does not. The stills are designed (good angles, the same lighting), not frame-zero accidents [studio rule].
- Off-screen pause applies doubled: a scroll scene below the fold costs nothing until approached.

## Interaction

- Orbit and configure: pointer drag, wheel zoom, touch drag and pinch; all pointer-driven, plus a keyboard path (arrow keys rotate, focus enters the canvas with its instructions exposed, Escape or Tab leaves cleanly).
- Interaction-triggered motion is allowed under reduced motion (the person caused it); idle loops and scroll automation are not (motion-design's stance, applied to the scene).
- The scene's controls sit in the HTML beside the canvas, not inside it: real buttons, real labels, the canvas is the view [studio rule].
