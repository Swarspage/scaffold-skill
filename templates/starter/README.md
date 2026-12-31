# Starter template

A small Vite site demonstrating the procedural watch spec, the framework-neutral Three.js runtime, and a GSAP ScrollTrigger adapter.

```bash
npm install
npm run dev
npm run build
```

The runnable demo keeps a local copy at `src/watch.json`; the canonical sample is `assets/examples/watch.json` at the skill root. Copy the spec you want into the starter and update `src/watch-spec.js`.

The runtime supports `box`, `sphere`, `cylinder`, `torus`, `cone`, `ring`, and `lathe` procedural geometry. Lathe profiles use `geometry.points` as `[radius, height]` pairs. The scene spec can also provide `camera.mobileWaypoints` to give the mobile composition its own framing path. Validate the spec before running it.

For GLB/GLTF, set `source.type` to `gltf`, set `source.url`, and give every part a unique `nodeName` matching an object name in the model. Run the GLB inspector and verify the result in a browser first.

The demo intentionally uses no Lenis dependency. Add Lenis only when the project needs its smooth-scroll behavior, and follow `references/06-scroll-systems.md` for synchronization and cleanup.

## This starter is an example, not the default look

The watch on dark ground with gold accents demonstrates ONE preset —
**Dark Cinematic** (`references/design-tokens.md`). It is not the skill's
house style. Every project names its preset in the brief before building.

- `?theme=light` demonstrates the **Light Editorial** preset: paper ground,
  rust accent, Fraunces/Instrument Sans, bright diffuse lighting, softer
  shadows. Same runtime, same spec structure, different tokens + scene
  overrides in `src/main.js`.
- To make it yours: replace `src/watch.json` with your product spec, rewrite
  the station panels in `index.html`, keep the preset you chose and delete
  the other theme's tokens. Never ship the watch copy, gold-on-black, or
  Playfair/Manrope pairing unless Dark Cinematic was deliberately chosen.
