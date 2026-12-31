# Quality floor

- No default aesthetic, invented product detail, fake asset availability, or unsupported claim.
- No recognizable complex product represented as arbitrary primitives when fidelity is required.
- No unlicensed external 3D asset or unverified attribution.
- No decorative motion without narrative purpose, desktop-only composition, or hidden mobile canvas as a shortcut.
- No automatic purple/blue gradient, universal glow, or glass-card wallpaper.
- No visual-pass claim based only on build logs, console output, or a WebGL context.
- Respect the supplied brief over personal taste; do not trade usability, accessibility, or performance for spectacle.
- No starter palette or fonts unless the brief's named preset is Dark Cinematic; the preset is chosen and named before building, and presets are never mixed (see `design-tokens.md`).
- No static hero copy across the scroll: minimum 4 stations, each with distinct copy and camera state; one headline parked over 500vh is a fail.
- No scene without an environment map (PMREM `RoomEnvironment` or HDRI); metals and glass without reflections are the plastic look (see `materials-and-lighting.md`).
- No Tier 3 object (vehicle, humanoid, machinery, architecture) faked procedurally: real licensed GLB or named stylization only; no camera dolly into detail that does not exist (see `complex-objects.md`).
- No delivery with `scripts/detect-slop.mjs` errors outstanding.
- No bare-primitive hero: no unmodified box/cylinder/sphere as product form; bevels, segment minimums, and a passed silhouette check are required (see `03-geometry-and-assets.md`).
