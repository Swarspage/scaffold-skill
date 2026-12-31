# Design tokens and art-direction presets

Copy values from this file. Do not invent sizes, spacing, or palettes from
memory — unspecified values are where generic output comes from. Adjust a
token only with a reason recorded in the brief.

## Hard rule: choose a preset before building

- The brief must name exactly one preset from this file (or a supplied brand
  system that replaces it) before any scene or CSS is written.
- The starter look — near-black `#08090c` ground, gold/copper accent
  (`#c28a5a`, `#d39b6d`, `#d18a52`), radial gold glow, Playfair Display italic
  + Manrope + DM Mono — is the **Dark Cinematic** preset. It is forbidden
  unless Dark Cinematic is the chosen preset. Finding those hexes or that
  font trio in a build whose brief names another preset is a fail.
- Never mix presets: no Neon glow on a Light Editorial ground, no Brutalist
  grid under Soft Product cards, no gold accent borrowed into another preset.
  One preset owns palette, background, type pairing, radius, and lighting mood.
- Copy the chosen preset into CSS custom properties using the `:root`
  template below. Components reference tokens, never raw hexes or one-off
  pixel sizes. The Three.js scene reads the same values (ground, accent,
  emissive) so DOM and canvas are one image.

## Type scale

One scale for every preset; presets change the faces, not the sizes.

| Role | `font-size` | Line-height | Letter-spacing | Weight | Max width |
|---|---|---|---|---|---|
| display-xl (hero) | `clamp(3.25rem, 8.5vw, 8.5rem)` | 0.92–0.98 | −0.03em | 600–800 display | 11ch |
| display-l (station headline) | `clamp(2.25rem, 5vw, 4.5rem)` | 1.0–1.05 | −0.025em | 600–800 display | 14ch |
| h2 (section/closing) | `clamp(1.875rem, 3.5vw, 3rem)` | 1.08–1.15 | −0.02em | 600–700 | 20ch |
| h3 (card/panel title) | `clamp(1.25rem, 1.8vw, 1.5rem)` | 1.2–1.3 | −0.01em | 600 | 28ch |
| body | `clamp(1rem, 1.15vw, 1.125rem)` | 1.6–1.7 | 0 | 400–450 | 58ch |
| small (secondary copy) | `0.875rem` | 1.55 | 0.005em | 400–500 | 52ch |
| eyebrow / mono label | `0.6875rem` (11px) | 1.4 | 0.18em, uppercase | 500 mono | — |
| caption / metadata | `0.75rem` (12px) | 1.5 | 0.02em | 400–500 | 40ch |

Rules:

- Never `vw`-only sizes; every fluid size has a floor and a ceiling.
- Display text: maximum 3 lines desktop, 4 mobile. If it needs more, cut
  copy before shrinking type below the floor.
- Negative tracking only at display/h2 sizes. Body tracking stays 0;
  positive tracking is reserved for uppercase mono labels.
- Weight carries hierarchy before size does: one display weight, body at
  400–450, emphasis at 600. Do not use 800 for body or 300 for anything
  under 24px — thin weights vanish over a moving canvas.
- Italic serif accent words are a Dark Cinematic / Light Editorial device,
  maximum one or two words per headline, never whole lines.
- Check the scale at 360px and 1440px wide. The clamp floor must still read
  as a headline on mobile; the ceiling must not push copy over the object.

## Spacing scale (4/8pt)

| Token | Value | Typical use |
|---|---|---|
| `--space-1` | 4px | icon-to-label, hairline offsets |
| `--space-2` | 8px | label-to-value, tight stacks |
| `--space-3` | 12px | eyebrow-to-headline (small panels) |
| `--space-4` | 16px | eyebrow-to-headline, card padding (mobile) |
| `--space-5` | 24px | headline-to-body, card padding |
| `--space-6` | 32px | body-to-CTA, panel internal gaps |
| `--space-7` | 48px | block-to-block within a section |
| `--space-8` | 64px | section sub-blocks, panel-to-edge (desktop) |
| `--space-9` | 96px | section padding (mobile floor) |
| `--space-10` | 128px | section padding (desktop) |
| `--space-11` | 160px | closing-section padding ceiling |

Every margin, padding, and gap is one of these values. A 20px or 36px gap
means the scale was ignored — round to the nearest token.

## Layout: margins, gutters, text widths

- Page margin: `clamp(20px, 5vw, 80px)` each side. Mobile floor 20px,
  never edge-to-edge text; desktop ceiling 80px so copy stays in the scene.
- Content max-width 1440px, centred; the canvas itself is full-bleed.
- Grid: 12 columns desktop, gutter 24px; 4 columns mobile, gutter 16px.
  Copy panels occupy 4–5 columns desktop, full width minus margins mobile.
- Text max-widths: display 11–14ch, h2 20ch, lede 44ch / 520px, body 58ch /
  560px, caption 40ch. Body copy wider than 65ch is a fail — it reads as a
  document, not a scene caption.
- Section padding rhythm (non-pinned sections): `padding-block:
  clamp(96px, 12vw, 160px)`. Alternate dense and quiet sections; two
  equally padded, equally dense sections in a row flatten the scroll.
- Pinned stage: one station per 100–140vh of scroll track. Each station
  holds still for at least 40% of its segment so copy can be read; motion
  happens between stations, not under reading text.

## Station copy panel placement

- One panel visible at a time. The outgoing panel finishes exiting before
  the incoming panel enters; never stack two headlines.
- Panel sits opposite the object's focal mass: object right-of-centre →
  panel left, and vice versa. Alternate sides across stations only when the
  camera move justifies it; random alternation reads as indecision.
- Desktop panel: max-width 480px, anchored at the page margin, vertically
  centred or top at 24–32% of viewport height. Keep the panel's bounding
  box clear of the object's silhouette at every station — check in captures,
  not by assumption.
- Panel internal rhythm: eyebrow, `--space-4`, headline, `--space-5`, body
  (2–3 lines, 45 words maximum), `--space-6`, meta/CTA row. No paragraph
  walls over a 3D scene.
- Scrim only when contrast fails in a capture: a directional gradient from
  the panel edge, ground colour at 55–75% opacity fading to transparent
  across 45% of the viewport. No frosted glass card by default; cards are a
  Soft Product device.
- Mobile: panel moves to a bottom sheet zone — full width minus 20px
  margins, bottom offset `--space-6`, object stage reserved in the top
  55–60% of the viewport. Headline drops to display-l floor; body stays
  ≥16px. Never shrink desktop composition into the corner.
- Progress indicator and station index (mono, e.g. `02 / 05`) live at a
  fixed margin position, outside the panel, identical at every station.

## Preset 1 — Light Editorial

Bright paper ground, ink text, one warm accent. Print-magazine restraint.

| Role | Value |
|---|---|
| ground | `#f4f1ea` |
| surface | `#fffdf8` |
| text | `#1a1815` |
| muted | `#6b6459` |
| accent | `#b44a2b` |
| emissive | `#ff7a45` (sparingly; mostly for scene cues) |

Background recipe:

```css
background:
  radial-gradient(ellipse 90% 70% at 68% 42%, #fffdf8 0%, transparent 60%),
  linear-gradient(180deg, #f7f4ec 0%, #efe9dd 100%);
/* optional: 1px hairline rules at margin positions, #1a1815 at 8% opacity */
```

- Type: Fraunces (display, optical sizing on, 500–600) + Instrument Sans
  (body) + IBM Plex Mono (labels). Serif italic accent word allowed.
- Lighting mood: bright diffuse daylight. High environment intensity, soft
  key from upper left, contact shadow light (`ShadowMaterial` opacity
  0.15–0.22), fog colour matched to ground or none. Exposure 1.0–1.15.
- Radius: 2–4px. Hairline borders `#1a1815` at 12% opacity.
- Use for: furniture, beauty, food, publishing, ceramics, fashion objects.
- Avoid for: gaming, night-tech, anything whose story is darkness or glow;
  pale/white products that would vanish into the ground without a shadow.

## Preset 2 — Dark Cinematic (the starter look)

The starter template's look, named so it stops being the silent default.
Near-black ground, warm gold accent, serif-italic luxury voice.

| Role | Value |
|---|---|
| ground | `#08090c` |
| surface | `#14161b` |
| text | `#f2eee8` |
| muted | `#a8a29b` |
| accent | `#c9975f` |
| emissive | `#e8a15c` |

Background recipe:

```css
background:
  radial-gradient(ellipse at 67% 48%, #272018 0%, #111114 34%, #08090c 73%);
/* plus a faint warm glow behind the object: rgba(201,126,66,.16), 28% radius */
```

- Type: Playfair Display italic accent + Manrope (display/body) + DM Mono
  (labels). This trio belongs to this preset only.
- Lighting mood: low-key. Warm key, cool faint rim for separation, dark
  environment, deep soft shadow. Exposure 0.9–1.05. Emissive is a small
  warm cue, never a light source for the whole scene.
- Radius: 0–2px. Borders gold at 35–55% opacity.
- Use for: watches, jewellery, spirits, fragrance, premium audio — products
  that are genuinely sold on darkness and material richness.
- Avoid for: anything playful, clinical, daylight, or mass-market; and as a
  default when the brief has not asked for luxury. If in doubt, it is the
  wrong preset — that doubt is the signal.

## Preset 3 — Brutalist Mono

Flat ground, hard grid, one signal colour, no atmosphere. Structure is the
decoration.

| Role | Value |
|---|---|
| ground | `#f2f2ed` |
| surface | `#ffffff` |
| text | `#0a0a0a` |
| muted | `#5a5a55` |
| accent | `#ff4d00` |
| emissive | `#ff4d00` |

Background recipe:

```css
background-color: #f2f2ed;
background-image:
  linear-gradient(#0a0a0a14 1px, transparent 1px),
  linear-gradient(90deg, #0a0a0a14 1px, transparent 1px);
background-size: 72px 72px; /* align to the layout grid, not arbitrary */
```

- Type: Anton or Archivo Black (display, uppercase, tracking −0.01em) +
  Space Mono / IBM Plex Mono for everything else, including body at 15–16px.
  No serif, no italic accent.
- Lighting mood: hard directional key, low environment intensity, crisp
  shadows, matte materials. No fog, no glow, no gradient backdrop.
  Exposure 1.0–1.1.
- Radius: 0 everywhere. Borders 1–2px solid `#0a0a0a`. Panels are outlined
  boxes or bare text on the grid, never floating cards.
- Use for: tools, architecture, streetwear, industrial equipment, dev
  products with an anti-polish stance.
- Avoid for: beauty, wellness, luxury, anything needing warmth or trust
  softness; long-form reading (mono body fatigues past ~60 words a panel).

## Preset 4 — Soft Product

Pale tinted ground, rounded surfaces, friendly consumer-tech calm.

| Role | Value |
|---|---|
| ground | `#eef3f1` |
| surface | `#ffffff` |
| text | `#1e2a28` |
| muted | `#687773` |
| accent | `#2f7d6b` |
| emissive | `#7ed3b2` |

Background recipe:

```css
background:
  radial-gradient(circle 55vmax at 72% 38%, rgba(126,211,178,.28), transparent 65%),
  linear-gradient(180deg, #f4f8f6 0%, #e7efec 100%);
/* one soft colour field only; a second hue turns it into a gradient poster */
```

- Type: Bricolage Grotesque (display, 600–700) + Instrument Sans (body) +
  IBM Plex Mono (labels, used sparingly). Sentence case headlines.
- Lighting mood: bright studio softbox. High environment intensity, large
  soft shadow (opacity 0.12–0.2), pastel-tinted fill matching the accent.
  Exposure 1.05–1.2.
- Radius: 20–28px panels, pill CTAs. Shadows diffuse and tinted with the
  accent at low opacity, never neutral grey drops.
- Use for: consumer tech, skincare, home goods, health, kids/family
  products, anything sold on approachability.
- Avoid for: heavy industry, heritage luxury, horror/thriller moods,
  products whose credibility comes from precision metal and darkness.

## Preset 5 — Neon Tech

Blue-black ground, one electric accent, emissive edges. Glow is rationed.

| Role | Value |
|---|---|
| ground | `#05070f` |
| surface | `#0b1020` |
| text | `#eaf2ff` |
| muted | `#8b9bb8` |
| accent | `#22d3ee` |
| emissive | `#00f0ff` |

Background recipe:

```css
background:
  radial-gradient(ellipse 70% 55% at 68% 46%, rgba(34,211,238,.14), transparent 62%),
  linear-gradient(180deg, #070b18 0%, #05070f 100%);
/* optional floor grid fading with distance; no purple-blue gradient wash */
```

- Type: Space Grotesk (display/body) + JetBrains Mono (labels, data
  readouts). Uppercase mono eyebrows; display in sentence or title case,
  never all-caps display at hero size.
- Lighting mood: dark environment, cyan rim from behind-side, faint magenta
  counter-rim (`#ff2d95` at ≤30% of rim intensity) only if the product has
  a second colour story. Emissive parts carry the accent; bloom only with a
  threshold above 0.85 so text and highlights do not smear. Exposure
  0.85–1.0.
- Radius: 6–10px. Borders accent at 25–40% opacity.
- Use for: gaming hardware, EV/mobility, audio, dev tools, anything with a
  real light-emitting or electronic story.
- Avoid for: natural/organic products, heritage brands, medical trust,
  daylight retail; and as a synonym for "tech" when the product has no
  emissive element — then choose Light Editorial or Brutalist Mono.

## `:root` template

Copy, fill from the chosen preset, delete nothing. Scene code reads the
colour tokens so CSS and WebGL cannot drift apart.

```css
:root {
  /* preset: <name it here> */
  --ground: #f4f1ea;
  --surface: #fffdf8;
  --text: #1a1815;
  --muted: #6b6459;
  --accent: #b44a2b;
  --emissive: #ff7a45;
  --border: color-mix(in srgb, var(--text) 12%, transparent);
  --radius: 3px;

  --font-display: "Fraunces", Georgia, serif;
  --font-body: "Instrument Sans", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;

  --text-display-xl: clamp(3.25rem, 8.5vw, 8.5rem);
  --text-display-l: clamp(2.25rem, 5vw, 4.5rem);
  --text-h2: clamp(1.875rem, 3.5vw, 3rem);
  --text-h3: clamp(1.25rem, 1.8vw, 1.5rem);
  --text-body: clamp(1rem, 1.15vw, 1.125rem);
  --text-small: 0.875rem;
  --text-eyebrow: 0.6875rem;
  --text-caption: 0.75rem;

  --space-1: 4px;  --space-2: 8px;   --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px;  --space-7: 48px; --space-8: 64px;
  --space-9: 96px; --space-10: 128px; --space-11: 160px;

  --page-margin: clamp(20px, 5vw, 80px);
  --panel-max: 480px;
  --body-max: 58ch;
}
```

## Before building, verify

- Brief names one preset; `:root` comment repeats it.
- No starter hex or font survives unless Dark Cinematic was chosen.
- Every font size, gap, and colour in the CSS traces to a token above.
- Contrast checked against rendered captures at each station, not swatches:
  muted text over the brightest canvas region still passes 4.5:1 for body,
  3:1 for display.
