# Complex objects: when procedural geometry lies

Field evidence (2026-12-31): procedural headphones passed review — beveled
cups, plush cushions, copper yokes, exploded ANC station. A procedural
superbike built the same way failed: toy proportions, torus tires, cylinder
trellis, no secondary detail, one flat material, floating over the floor,
and a camera that dollied into detail that was not there. Same skill, same
model class. The difference was object complexity. This file exists so the
agent classifies the object **before** choosing an asset route — not after
the screenshots embarrass everyone.

## Complexity tiers

Classify in the brief, by name, before any geometry work.

### Tier 1 — Simple: procedural is credible

Few parts, forgiving silhouette, no mechanism the viewer can audit.

- Headphones/earbuds, bottle, watch, speaker, perfume flacon, dumbbell,
  chair (simple), lamp, mug, geometric sculpture, abstract device.
- Route: procedural with the geometry quality floor in
  `03-geometry-and-assets.md` (bevels, segment minimums, silhouette check).

### Tier 2 — Medium: procedural only with reference discipline

Recognizable form, some mechanism, proportions viewers know roughly.

- Sneaker, backpack, bicycle (simple frame), camera body, game controller,
  office chair, espresso machine, guitar.
- Route: prefer GLB. Procedural only with measured proportion ratios from
  reference photos, a secondary-detail pass (below), and camera kept at
  hero/medium distance. State the fidelity limit in the brief.

### Tier 3 — Complex: procedural realism is a lie by default

Dense mechanism, iconic silhouette, hundreds of parts a viewer can name.

- Vehicles (motorcycle, car, aircraft, boat), humanoid/character, animals,
  architecture/interiors, industrial machinery, engines, robots with
  articulated joints.
- Route: **real GLB or honest stylization** (below). Procedural "realism"
  at this tier produces the VOLT failure: a placeholder-grade model inside
  a convincing UI shell, where every close-up exposes primitives. The gap
  between engineering copy ("trellis frame", "mid-mounted motor") and what
  the model shows is exactly what reads as fake.

Tier is about the object, not effort. Trying harder with cylinders does
not promote a Tier 3 object to Tier 1.

## Tier 3 route A: real GLB (preferred)

1. **Source**: user-supplied model first; otherwise licensed marketplaces /
   CC libraries (Sketchfab downloadable with license filter, Poly Pizza,
   Quaternius, Kenney, manufacturer press kits where terms allow). Record
   creator, license, attribution, commercial-use rights in the asset
   report (`02-research-and-asset-discovery.md`). Unknown license = do not
   ship it.
2. **Inspect before animating**: `python scripts/inspect-gltf.py model.glb`.
   Check node separation (wheels, doors, fork, swingarm as distinct nodes
   if the story moves them), scale/orientation, texture dependencies,
   triangle count.
3. **Optimize**: Draco or Meshopt compression, texture resize to ≤2048
   (≤1024 for secondary maps), target < 5 MB total for hero, < 150k
   triangles unless measured performance says otherwise. Use
   `gltf-transform` where available.
4. **Scale honestly**: set real-world units (a superbike wheelbase is
   ~1.42 m; wheel diameter ~0.62 m) and place the contact patches on
   y = 0. Camera distances then mean something.
5. **Materials**: keep authored PBR maps; only retune env intensity and
   tone mapping. Do not flatten a good model with guessed roughness.

## Tier 3 route B: procedural forced (no model available)

Only when the user accepts stylization in writing in the brief. Then:

### Silhouette-first, with proportion ratios

- Get side-profile reference. Extract ratios before modeling: e.g. bike
  wheelbase ÷ wheel diameter ≈ 2.3; seat height ÷ wheel diameter ≈ 1.3;
  car length ÷ wheelbase ≈ 1.55. Write the ratios in the brief and build
  to them. Toy look = wrong ratios (short wheelbase, oversized wheels) —
  it is measurable, so measure.
- Block the silhouette in one neutral material, pass the silhouette check
  in `03-geometry-and-assets.md` at thumbnail size, **then** detail.
- One continuous form language: bodywork from lathe/extrude/custom curves,
  never a wedge box with parts glued on. Parts must meet: no floating
  panels, no interpenetration, no sphere caps hiding tube ends.

### Secondary-detail checklist (vehicles; adapt per category)

A Tier 3 object is believed because of small parts. Minimum before any
close camera:

- Tires: tread pattern or at least shoulder profile + sidewall ring;
  flattened contact patch; rim with spokes/vents, brake disc with drilling
  or carrier, caliper.
- Frame: varied tube diameters, welds/gussets at joints, steering head +
  triple clamp, fasteners at mounts. Shock with damper body and real
  mounts at both ends — nothing ends in air.
- Drive: swingarm with pivot hardware, chain/belt run with correct
  geometry, sprocket/pulley teeth suggested.
- Controls & rider triangle: handlebar with grips, levers, switchgear,
  dash, mirrors (or named deletion), footpegs/rearsets, seat with seam.
- Bodywork: panel gaps (dark inset lines), fasteners, headlight/taillight
  with lens material, windscreen with transmission.
- Cables/hoses: brake lines, wiring loom at the steering head — three
  curves sell more realism than thirty boxes.

Machinery/architecture/humanoid equivalents: joints must articulate
plausibly, fasteners and seams exist, nothing floats, hands/feet/faces are
never improvised from spheres — if you cannot model it, frame it out.

### Material separation minimum

At least **3 distinct roughness/metalness families** on the hero, e.g.
painted body (roughness ~0.35, clearcoat), rubber (0.9, metalness 0),
bare metal (0.3, metalness 1), plus glass/lens where present. One shared
matte plastic across tires/seat/tank is an automatic fail. Start from the
preset table in `materials-and-lighting.md`. Accent color is paint or
anodizing, never emissive-flat.

### Grounding is mandatory

Contact shadow under every contact patch (tires, feet, base), ambient
occlusion where parts meet, floor that actually receives shadow. Underglow
is not grounding. A floating Tier 3 object reads as a toy render instantly.

### Camera distance floor

Do not dolly into detail that does not exist. If the secondary-detail
checklist is incomplete, stations stay at hero/medium framing (whole
object or half-object), and copy must not claim engineering the model
cannot show. Macro stations require macro detail — audited in the
screenshot rubric, where a torus tire at 800px scores 3D quality ≤ 2.

## Honest fallback: stylized silhouette treatment

When neither GLB nor credible procedural is possible, change the art
direction instead of faking realism:

- Silhouette/rim-light treatment: dark form, strong edge light, detail
  intentionally withheld; copy talks about shape and story, not mechanism.
- Blueprint/wireframe/x-ray treatment: line work is honest about being a
  diagram; exploded schematics read as design, not failure.
- Low-poly/toon named in the brief as the style, executed consistently.

A deliberate silhouette beats an accidental toy. State the treatment in
the brief so the user approves the trade before build, not after delivery.

## Decision summary

| Tier | Examples | Route |
| --- | --- | --- |
| 1 Simple | headphones, bottle, watch | Procedural + geometry floor |
| 2 Medium | sneaker, controller, camera | GLB preferred; procedural with ratios + detail pass |
| 3 Complex | vehicles, humanoid, machinery, architecture | GLB, or written-accepted stylization; never fake realism |

If unsure which tier: ask "can a viewer name ten parts and where they
attach?" Yes = Tier 3.
