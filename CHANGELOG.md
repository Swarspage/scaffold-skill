# Changelog

## 0.6.0 — 2027-01-01

- Added `references/complex-objects.md` after field tests: procedural headphones passed, a procedural superbike failed (toy proportions, torus tires, cylinder trellis, no secondary detail, flat materials, floating, camera dollying into missing detail). Three complexity tiers; Tier 3 (vehicles, humanoid, machinery, architecture) requires a real licensed GLB (sourcing, Draco, scale) or written-accepted stylization. Forced-procedural rules: silhouette-first with measured proportion ratios, per-category secondary-detail checklist, 3+ material families, mandatory contact shadow, camera distance floor, honest silhouette/blueprint fallback.
- Added `scripts/detect-slop.mjs`: dependency-free deterministic scanner (file:line findings, severity, `--json`, exit codes) for no scrubbed choreography, static hero copy, bare-primitive heroes, missing environment map, missing shadows, dark+gold default without a named preset, and single-roughness materials. Wired into the SKILL.md verification gate: zero errors before claiming done.

## 0.5.0 — 2026-12-31

- Expanded stub references into real playbooks with concrete values, do/don't pairs, and worked examples: typography, color, interface composition, responsive experience, art direction, design modes.
- Rewrote all 12 command playbooks (inputs, steps, output artifact, quality gate) from 3-line stubs.
- Screenshot rubric gate: capture every station at 1440x900 and 390x844, score composition/typography/3D/lighting 1-5 against anchored descriptors, iterate until no dimension below 4, attach captures; NOT TESTED honesty when tooling unavailable.
- Starter neutralized: watch/dark-gold labelled as the Dark Cinematic example; `?theme=light` demonstrates Light Editorial (tokens, fonts, scene lighting overrides).
- Added `references/example-gallery.md`: annotated good/bad compositions (illustrative).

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
