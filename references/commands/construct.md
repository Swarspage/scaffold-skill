# construct — build or integrate the object

## Purpose

Produce a credible object and a valid scene spec: procedural geometry only
where it can meet the required fidelity, otherwise an inspected, lawful
supplied/licensed model — or an honestly redesigned treatment. Silhouette
truth comes before materials, lighting, and motion.

## Inputs

Required:

- Brief with named preset (`direct`) and station list (`shape`).
- Asset research report with chosen strategy (`research`), for any
  recognizable object; reference pack for silhouette comparison.
- `03-geometry-and-assets.md` and `04-scene-spec.md`.

Optional:

- Supplied GLB/GLTF file, dimensions, or technical drawings.
- `materials-and-lighting.md` preset table, once silhouette passes.

## Steps

1. Confirm the asset route from the research report. Procedural only when
   the form is simple or measurable (lathe profiles, extrusions, assemblies
   of shaped parts); complex or recognizable forms use inspected/licensed
   GLTF. If neither can meet fidelity, change the treatment or label the
   approximation — do not ship primitives dressed as the product.
2. For GLTF, run `python scripts/inspect-gltf.py <model>` before wiring.
   Confirm named parts exist and are separate where the story explodes or
   focuses them; a combined mesh cannot explode truthfully — redesign the
   story as camera inspection instead (see `03-geometry-and-assets.md`).
3. For procedural forms, derive geometry from evidence: measured profiles
   (`LatheGeometry` for bottles/cans, never stacked cylinders), bevels on
   every hero edge, segment minimums and smooth normals per
   `03-geometry-and-assets.md`. No bare box/cylinder/sphere as hero form.
4. Author the scene spec per `04-scene-spec.md`: stable descriptive part IDs
   (`watch-case`, not `mesh-12`), source type, rest/intro/exploded offsets,
   phases, camera waypoints (plus `mobileWaypoints` when needed), quality.
   Keep dimensions and camera offsets in one consistent scale.
5. Validate before wiring: `node scripts/validate-spec.mjs <scene.json>`.
   Fix stagger/window math so the last part finishes inside its phase.
6. Run the neutral-light silhouette check from `03-geometry-and-assets.md`:
   flat material, no effects, compare outline and proportions against the
   reference pack from front and profile. Fix identity here; styling an
   inaccurate silhouette only makes the inaccuracy expensive.
7. Only after silhouette passes, apply materials from the preset table in
   `materials-and-lighting.md` — start from a preset, never guessed values —
   with a PMREM environment map (`RoomEnvironment` or HDRI). No env map,
   no metal/glass credibility.
8. Keep boundaries clean: scene owns rendering, page owns scroll/DOM/
   controls, one normalized progress value crosses the bridge. Hand off to
   `choreograph` and `compose`.

## Output artifact

Working object in the scene (procedural or integrated GLTF), a validated
scene spec JSON in the target project, and silhouette-check evidence
(capture vs. reference) recorded for `critique`.

## Quality gate

Pass when all of these hold:

- `validate-spec.mjs` passes; GLTF structure was inspected, named parts
  confirmed separate where the story requires it.
- Silhouette and major proportions match references in neutral light.
- No bare-primitive hero form; bevels, segment minimums, edge highlights
  present per `03-geometry-and-assets.md`.
- Materials start from a named preset; environment map present; preset
  tokens (ground/accent/emissive) match the DOM side.

Fail if exploded pieces are arbitrary slabs presented as real internals, if
an unlicensed model was integrated, or if materials/lighting were tuned
before the silhouette was approved.
