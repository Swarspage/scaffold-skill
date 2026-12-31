# Changelog

## 0.4.0 — 2026-12-31

- Added `references/design-tokens.md`: concrete type scale, spacing, margins, and 5 named art-direction presets. The starter dark-and-gold look is now one named preset (Dark Cinematic) and is forbidden unless chosen in the brief.
- Rewrote `references/06-scroll-systems.md` around a station model (minimum 4 stations, distinct copy + camera state each) with a copy-paste scrubbed GSAP timeline recipe; starter now implements per-station text panels instead of static hero copy.
- 3D quality floor: starter runtime loads a RoomEnvironment PMREM env map by default, PCFSoft shadows with a contact-shadow ground, optional gradient backdrop/fog, spec-driven exposure, MeshPhysicalMaterial presets (clearcoat/transmission), and rounded-box geometry support.
- Expanded `references/materials-and-lighting.md` with an 11-material preset table and lighting/shadow recipes; added a geometry quality floor (bare-primitive hero ban, bevel and segment minimums, silhouette check) to `references/03-geometry-and-assets.md` and matching bullets to `references/quality-floor.md`.
- Brief template now requires naming the preset and the station beats before building.

## 0.3.0 — 2026-11-11

- Added the Scroll-3D skill router, command playbooks, brief and project-context templates.
- Added original immersive design guidance for direction, composition, typography, color, materials, responsive design, critique, and quality review.
- Added skill-link validation.
- Preserved the existing scene schema, examples, starter runtime, GLTF inspector, and browser verifier unchanged.
