# Materials and lighting

Material appearance comes from geometry, environment, and light as well as
shader values. Use `metalness`, `roughness`, `clearcoat`, `transmission`,
`thickness`, `ior`, `emissive`, and `envMapIntensity` as controls, not
realism switches. Start from the preset table below; adjust from captures,
not from adjectives.

- Brushed/satin metal needs directional highlights and moderated roughness; polished chrome needs credible reflections.
- Glass needs thickness, transmission/refraction choices, edge highlights, and a scene worth reflecting; tint alone reads as plastic.
- Ceramic uses low metalness and broad soft highlights; rubber uses high roughness with form-defining light.
- Leather, concrete, carbon fibre, wood, liquid, and holographic surfaces need appropriate texture/normal detail or deliberate stylization.

Start with a key, restrained fill/environment, and rim or separation light.
Add lights only when they clarify form. Keep output color space and tone
mapping deliberate, then confirm in captures.

## Material presets

Tested starting values. `MeshPhysicalMaterial` is required wherever
clearcoat or transmission is non-zero; `MeshStandardMaterial` silently
ignores both. Colour is the base/albedo tint — for metals it tints the
reflection, so keep it near-white unless the metal itself is coloured.

| Material | metalness | roughness | clearcoat | transmission / thickness / ior | envMapIntensity | Notes |
|---|---|---|---|---|---|---|
| Brushed steel | 0.9 | 0.35–0.42 | 0 | — | 1.1 | Base `#c8ccd2`. Needs a directional roughness/normal map along the brush direction or `anisotropy: 0.6` (physical material) — uniform roughness reads as grey plastic. |
| Polished chrome | 1.0 | 0.05–0.08 | 0 | — | 1.3 | Base `#ffffff`. Pure mirror: with no environment map it renders black. Never use without the env recipe below. |
| Anodized aluminium | 0.85–0.9 | 0.3–0.38 | 0.25 | — | 1.0 | Colour lives in base colour (e.g. `#3a3f47` graphite, `#7a4a2b` bronze); clearcoatRoughness 0.3. Satin, not mirror. |
| Matte ceramic | 0 | 0.5–0.6 | 0.15 | — | 0.7 | Broad soft highlight, slight clearcoat sheen. Glazed variant: roughness 0.15, clearcoat 0.8. |
| Glossy plastic | 0 | 0.2–0.28 | 0.6 | — | 0.9 | clearcoatRoughness 0.25. Saturated base colours darken under ACES — pick one step brighter than the swatch. |
| Rubber | 0 | 0.85–0.95 | 0 | — | 0.35 | Near-black base `#17181a`, never pure `#000` (kills form). Needs rim light to separate from dark grounds. |
| Glass (clear) | 0 | 0.05 | 0 | 1.0 / 0.5–2.0 / 1.5 | 1.2 | Thickness in world units — scale it to the object (a bottle wall ≈ 0.05–0.15 of its radius, a solid lens ≈ its depth). `specularIntensity: 1`. |
| Tinted glass | 0 | 0.06 | 0 | 0.9 / 0.5–2.0 / 1.5 | 1.2 | Tint via `attenuationColor` + `attenuationDistance` (smaller distance = deeper colour), keep base near-white; tinting base and attenuation together double-darkens to opaque. |
| Leather-ish | 0 | 0.6–0.7 | 0.08 | — | 0.5 | Grain normal/bump map mandatory, repeat scaled so grain is ~1–2mm at product scale; without it this is brown rubber. Sheen 0.3 for suede. |
| Carbon fibre | 0.2 | 0.35 | 1.0 | — | 1.0 | clearcoatRoughness 0.12. Woven normal + roughness map mandatory and aligned to the part; flat black with clearcoat reads as glossy plastic. |
| Emissive accent | 0 | 0.4 | 0 | — | 0.3 | Base near-black, `emissive` = preset emissive token, `emissiveIntensity` 1.5–3. Small areas only; large emissive surfaces flatten the scene and blow out under bloom. |

Rules:

- Metalness is 0 or ~0.9, rarely between. Mid values (0.4–0.6) give the
  grey-plastic look unless a texture map drives them per-pixel.
- Roughness below 0.1 only for chrome/glass. Everything else needs enough
  roughness to show a highlight gradient across curved form.
- One hero material, one supporting material, one accent. Five materials at
  equal prominence read as a material test sphere, not a product.

## Environment map (mandatory)

No scene ships without an environment map. Metals and glass reflect the
environment; without one they render black or flat — the plastic look.
Lights alone cannot fix this.

```js
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
```

- `RoomEnvironment` is the default. A custom HDRI is allowed when the
  preset calls for a specific world (warm interior, cool studio), loaded
  through the same PMREM path.
- `scene.environment` lights the scene; it is not the background. Keep
  `scene.background` unset (CSS ground shows through with `alpha: true`) or
  set it to the preset ground token. Setting the env as background by
  accident is a common cause of "random room behind product".
- Intensity interaction: final environment contribution ≈
  `material.envMapIntensity × scene.environmentIntensity` (the scene-level
  multiplier exists in recent Three.js; where unavailable, per-material
  values alone apply). Set `scene.environmentIntensity` once per preset
  (Light Editorial / Soft Product 0.9–1.1, Dark Cinematic / Neon Tech
  0.35–0.55, Brutalist Mono 0.5–0.7) and tune materials relative to it.
  Never max both — blown highlights with no shadow detail is the symptom.

## Lighting recipe

Let `R` = bounding-sphere radius of the hero object. Positions scale with
`R` so the recipe survives any product size. Directional intensity does not
fall off with distance; spot/point intensity does — prefer directional for
key and rim.

| Light | Type | Intensity | Position (object at origin) | Job |
|---|---|---|---|---|
| Key | Directional, casts shadow | 2.5–4.0 | `(2.5R, 3R, 2R)`, aimed at origin | Defines form; the only shadow caster by default |
| Fill | Directional or hemisphere | 0.5–1.0 | `(-3R, 1R, 2.5R)` | Lifts shadow side; never equal to key |
| Rim / separation | Directional or spot | 2.0–5.0 | `(-2R, 2R, -3R)` behind-side | Edge highlight against the ground; tint with accent on dark presets |
| Environment | PMREM (above) | see presets | — | Reflections and base ambient; replaces ambient light |

- No `AmbientLight` on top of an environment map — it flattens everything
  the env was giving you. Fill comes from env + fill light only.
- Key:fill ratio at least 3:1 on dark presets, 2:1 on light presets.
  Equal lights = catalogue flatness.
- One shadow-casting light. A second caster needs a written reason.

## Shadows

```js
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048); // 1024 on mobile / low-power
key.shadow.camera.left = key.shadow.camera.bottom = -1.6 * R;
key.shadow.camera.right = key.shadow.camera.top = 1.6 * R;
key.shadow.camera.near = 0.5 * R;
key.shadow.camera.far = 10 * R;
key.shadow.bias = -0.0002;
key.shadow.normalBias = 0.02 * R;
key.shadow.radius = 4; // honoured by PCF/VSM; PCFSoft ignores it
```

- Fit the shadow camera to the object, not the scene. An oversized frustum
  is why shadows look blocky at 2048.
- Acne (striped self-shadow) → raise `normalBias` first, then `bias`.
  Peter-panning (shadow detached from base) → lower both.
- `shadow.radius` has no effect under `PCFSoftShadowMap`; for a genuinely
  blurred contact shadow use VSM (`VSMShadowMap`, radius 8–16,
  `blurSamples` 12–16, materials `castShadow` + `receiveShadow`) or a
  baked radial-gradient contact plane.
- Ground: `ShadowMaterial` catcher at the object's resting plane, opacity
  0.15–0.25 light presets, 0.3–0.45 dark presets. A floating product with
  no contact shadow is a fail unless floating is the stated concept, in
  which case the shadow still grounds it from below.

## Tone mapping and exposure

```js
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
```

| Preset | `toneMappingExposure` | `scene.environmentIntensity` |
|---|---|---|
| Light Editorial | 1.0–1.15 | 0.9–1.1 |
| Dark Cinematic | 0.9–1.05 | 0.35–0.55 |
| Brutalist Mono | 1.0–1.1 | 0.5–0.7 |
| Soft Product | 1.05–1.2 | 0.9–1.1 |
| Neon Tech | 0.85–1.0 | 0.35–0.55 |

Exposure is the last knob, not the first. If the scene is dark, check env
intensity and key intensity before touching exposure; if highlights clip,
lower envMapIntensity on the clipping material before lowering exposure
for the whole frame. Saturated accent colours shift under ACES — judge
them in captures, not swatches.

## Fog

Fog is for depth falloff of background geometry, never atmosphere sprayed
over the hero.

```js
scene.fog = new THREE.Fog(groundHex, start, end);
```

- Colour exactly matches the preset ground token, or the horizon line shows.
- With `D` = camera-to-object distance at the widest station: start at
  `1.8 × D`, end at `4 × D`. The hero at rest must be outside the fog.
- Dark Cinematic / Neon Tech: fog earns its place (background recedes).
  Light Editorial / Soft Product: only when background geometry exists;
  fog over a paper ground greys the product edges. Brutalist Mono: no fog.
- Prefer linear `Fog` with explicit distances over `FogExp2`; density
  values are unguessable across scene scales.

## Plastic-look checklist

When a capture looks like a toy, check in this order before changing
materials: (1) environment map present? (2) env intensity in preset range?
(3) metalness 0 or 0.9, not between? (4) roughness high enough to gradient?
(5) contact shadow present? (6) geometry bevelled (see
`03-geometry-and-assets.md`)? Most plastic output fails at step 1.
