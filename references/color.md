# Color across DOM and scene

The DOM overlay and the WebGL canvas are one image with two renderers.
Colour fails on scroll-3D pages when each side is art-directed separately:
a CSS palette that passes on swatches, over a scene whose lights, fog, and
tone mapping quietly repaint it. Palettes come from the chosen preset in
`design-tokens.md`; this file governs how colour is allocated, synchronised,
and proven.

## Roles and their area budget

Every preset defines six roles. Allocate by viewport area, not taste:

| Role | Token | Share of viewport | Used for |
|---|---|---|---|
| ground | `--ground` | 70–85% | page + scene backdrop, fog |
| surface | `--surface` | 5–15% | panels/cards where the preset allows them |
| text | `--text` | 2–5% | headlines, body |
| muted | `--muted` | 1–3% | secondary copy, metadata |
| accent | `--accent` | ≤5% | CTA, eyebrow rule, one scene cue |
| emissive | `--emissive` | ≤1–2% | the lit detail the story points at |

- If accent covers more than ~5% of pixels in a capture, it has stopped
  being an accent. Demote something to muted or ground.
- Emissive is a narrative pointer (the charging LED, the heated coil), not
  ambient decoration. Two emissive colours means the preset was mixed —
  the one exception is Neon Tech's magenta counter-rim at ≤30% of rim
  intensity, and only with a second colour story in the product.
- The object's own material colours are product truth, not palette. A red
  product on Light Editorial keeps its red; the accent `#b44a2b` then
  steps back to eyebrows/CTAs so two reds do not fight.

## One source of truth

- Copy the preset into `:root` exactly as in `design-tokens.md`. Scene
  code reads the same values (ground, accent, emissive) — via
  `getComputedStyle` or a shared constants module generated from the same
  source. A hex typed twice will drift.
- No raw hexes in components. `color-mix(in srgb, var(--text) 12%,
  transparent)` for hairlines, per the `:root` template.
- Finding Dark Cinematic hexes (`#08090c`, gold `#c28a5a`/`#d39b6d`/
  `#d18a52`) or a radial gold glow in a build whose brief names another
  preset is a fail, however good it looks.

## Colour management: where DOM and canvas diverge

- Renderer: `outputColorSpace = SRGBColorSpace`, tone mapping and exposure
  per preset (ACESFilmic, exposure 0.85–1.2 depending on preset — see
  `design-tokens.md` and `materials-and-lighting.md`). Tone mapping
  desaturates and darkens; a scene colour equal to a CSS hex will not
  render equal to it.
- Set scene background and fog to the ground token, then verify in a
  capture that canvas edge and page ground are indistinguishable. A
  visible rectangle seam means fog/background/exposure disagree.
- Material `color` multiplies the texture. White texture × accent colour
  is a tint, not the accent. Judge material colour from captures, never
  from the hex in code.
- Light colour is palette too: warm key on Dark Cinematic, daylight on
  Light Editorial, cyan rim on Neon Tech. A neutral-white key on a warm
  preset greys the whole frame.
- Background gradients use the preset recipe verbatim (one radial field +
  one linear, or Brutalist Mono's flat grid). A second hue in the gradient
  is preset mixing. No purple-blue wash as a default "tech" signal.

## Contrast over a moving scene

- Contrast is proven on rendered captures at every station, sampling the
  brightest canvas region behind each text block — specular highlights
  move during scrub, so check mid-transition frames too, not only rests.
- Thresholds: body and mono labels ≥4.5:1, display ≥3:1, muted text
  ≥4.5:1 where it carries information (specs, prices). Muted that fails
  is decoration pretending to be copy; darken it or cut it.
- Fix order: move the panel opposite the focal mass → adjust camera or
  key light → directional scrim (ground at 55–75% opacity fading across
  45% of viewport width) → change token (recorded in the brief). Text
  shadows and outlined text are not on the list.
- Check the closing/CTA section separately: it often sits on surface or
  a photograph, not the scene, and fails in the opposite direction.

## States and functional colour

- Hover/focus/active derive from accent by a fixed step (e.g. accent →
  `color-mix` 85% accent + 15% text on hover), never a new hue.
- Focus ring: 2px solid accent, 2px offset, visible over both ground and
  canvas. If accent-on-ground is <3:1, the ring uses text colour.
- Disabled/loading states use muted at 60% opacity, not grey invented
  per component.
- Error/success colours, if the mode needs them (Operate), are the one
  sanctioned addition to the preset: pick hues that survive the ground
  (test at 4.5:1) and use them only for state, never decoration.
- Selected variant swatches in a configurator show product truth; the
  selected ring uses accent so state reads without a label.

## Station-to-station colour story

- The ground may shift value across stations (dawn → noon) only within
  the preset's family: interpolate ground toward surface or toward a
  10–15% darker ground, over the scrub, never a hue jump.
- One station may spend the accent budget fully (the emissive reveal);
  neighbouring stations then run quieter. Five stations all at maximum
  accent reads as noise.
- Fog colour animates with ground. Fog left at station 1's colour while
  the ground shifts is the most common seam bug.

## Do / don't

- Do ration emissive to ≤2% of pixels with bloom threshold >0.85 (Neon
  Tech). Don't bloom the whole frame so headlines smear.
- Do match fog, scene background, and CSS ground to one token. Don't
  eyeball three near-identical hexes.
- Do let a pale product on Light Editorial keep its colour and add a
  contact shadow (opacity 0.15–0.22) for separation. Don't darken the
  product to fit the ground.
- Do derive every state colour from tokens with `color-mix`. Don't paste
  a Tailwind palette step (`#f59e0b`) next to a preset accent.
- Do check contrast mid-scrub. Don't certify from rest frames only.

## Worked example — skincare serum bottle, Soft Product

Preset: Soft Product (ground `#eef3f1`, surface `#ffffff`, text
`#1e2a28`, muted `#687773`, accent `#2f7d6b`, emissive `#7ed3b2`).
Five stations, bottle right, panels left on white 24px-radius cards.

- Area check on station 2 capture: ground+gradient ≈78% of pixels,
  white card ≈11%, text ≈3%, accent appears only in the CTA pill, the
  eyebrow, and a 2px progress fill — ≈2%. Emissive `#7ed3b2` is the
  dropper's liquid glow at station 4 only, ≈1% of frame, no bloom.
- Scene sync: renderer clear colour and fog set from `--ground`; the
  CSS radial field (`rgba(126,211,178,.28)` at 72% 38%) sits behind the
  canvas, so the canvas is transparent (`alpha: true`) and the gradient
  shows through — one gradient, owned by CSS, not duplicated in WebGL.
- Exposure 1.1 (preset range 1.05–1.2); bottle glass tint judged from
  capture, since ACES pulled the coded tint ~10% darker.
- Contrast: muted `#687773` spec text sits on the white card (5.0:1,
  pass), never directly on the gradient. The one bare-text station
  (closing) puts text `#1e2a28` on ground `#eef3f1` at >12:1.
- Failure caught in review: an early build used a gold CTA borrowed from
  the starter. Removed — accent is `#2f7d6b` everywhere or the preset is
  not Soft Product.

## Verify

- Brief names one preset; every hex in CSS and scene code traces to it.
- Accent ≤5%, emissive ≤2% of pixels in station captures.
- No canvas/page seam; fog, background, ground agree at every station.
- Contrast ≥4.5:1 body/muted/mono, ≥3:1 display, proven mid-scrub.
- State colours derived from tokens; focus ring visible over canvas.
