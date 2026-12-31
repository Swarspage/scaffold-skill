# Typography for immersive pages

Type is the second object on screen. On a scroll-3D page it competes with a
moving, lit, specular surface, so it needs fewer words, larger floors, and
stricter roles than a normal landing page. Sizes, tracking, and widths come
from `design-tokens.md` — this file decides how to use them, not new values.

## Roles, not fonts

Assign three roles before naming any face. The preset in
`design-tokens.md` then supplies the actual pairing; do not re-pair freely.

| Role | Job | Budget per station |
|---|---|---|
| Display | Personality + the one claim | 2–7 words, max 3 lines desktop / 4 mobile |
| Body | Proof, mechanism, caveat | 25–45 words, 2–3 lines |
| Mono label | Eyebrow, station index, spec, unit | 1–4 words, uppercase, 0.18em tracking |

- One display weight (600–800 per preset), body 400–450, emphasis 600.
  A fourth weight needs a named job in the brief.
- Preset pairings are fixed: Fraunces + Instrument Sans + IBM Plex Mono
  (Light Editorial), Playfair Display italic accent + Manrope + DM Mono
  (Dark Cinematic only), Anton/Archivo Black + mono-everything (Brutalist
  Mono), Bricolage Grotesque + Instrument Sans + IBM Plex Mono (Soft
  Product), Space Grotesk + JetBrains Mono (Neon Tech). Finding the
  Playfair/Manrope/DM Mono trio outside Dark Cinematic is a fail.
- Do not default to Inter or Poppins for convenience. If the brief supplies
  a brand system, it replaces the preset pairing wholesale — record that.

## Scale in use

Copy the token scale verbatim (`--text-display-xl` through
`--text-caption`). Then apply these usage rules:

- Hero uses display-xl once. Stations use display-l. The closing section
  drops to h2 so the page de-escalates instead of shouting twice.
- Never two display sizes in one viewport. If a spec number matters
  (`38 h`, `2.4 kg`), set it at h3 in mono with tabular figures, not at
  display size competing with the headline.
- Negative tracking only at display/h2 (−0.03em to −0.02em). Body tracking
  is 0. Positive tracking is reserved for uppercase mono labels.
- Line-height tightens as size grows: 0.92–0.98 display-xl, 1.0–1.05
  display-l, 1.6–1.7 body. Body copy over canvas at line-height <1.5
  reads as a block, not a caption.
- Measure caps are hard: display 11–14ch, h2 20ch, body 58ch/560px,
  caption 40ch. Wider than 65ch body is a fail.
- Check at 360px and 1440px. At 360px the display-xl floor (3.25rem) must
  still break into ≤4 lines; if it needs 5, cut words, not size.

## Copy budgets per station

Words are a layout material. Overflow is fixed by editing, not shrinking.

- Eyebrow: ≤4 words (`02 — THE MECHANISM`). It orients; it never repeats
  the headline.
- Headline: ≤7 words, one claim, verb early. No headline that only makes
  sense with the previous station's copy — stations get screenshotted and
  deep-linked alone.
- Body: ≤45 words, one idea, numbers over adjectives (`charges in 38
  minutes`, not `blazing fast charging`).
- Meta/CTA row: one primary action + at most two mono specs. Three CTAs
  at a station means the mode is undecided (see `design-modes.md`).
- Total visible words per station: ≤70. Past that, split the station.

## Text over a moving canvas

- Contrast is measured on captures at each station, against the brightest
  canvas region behind the panel: body ≥4.5:1, display ≥3:1, mono labels
  ≥4.5:1 (they are small; the display allowance does not apply).
- First fix is placement (panel opposite the object's focal mass), second
  is camera/lighting, third is a directional scrim: ground colour at
  55–75% opacity fading across 45% of the viewport. A frosted card is a
  Soft Product device, not a universal patch.
- No weight below 400 under 24px, and no 300 anywhere over canvas — thin
  strokes disappear against specular highlights mid-scrub.
- Italic serif accent: Dark Cinematic / Light Editorial only, 1–2 words
  per headline, never a full line, never in body copy.
- Text-shadow as a contrast fix is a fail. It means placement failed.

## Loading and rendering

- Self-host woff2, subset to the languages used, `font-display: swap`
  with a metric-matched fallback (`size-adjust`) so the hero does not
  reflow when the display face lands.
- Preload at most 2 files (display + body). Total font payload ≤150KB;
  a variable font covering 400–700 beats three static weights.
- Verify the weights you declare exist in the file. A declared 650 on a
  face that only ships 400/700 silently synthesises or rounds.
- Enable optical sizing where the face supports it (Fraunces); set
  `font-variant-numeric: tabular-nums` on every spec, price, and index so
  `02 / 05` does not jitter between stations.
- `text-wrap: balance` on headlines, `pretty` on body. Hand-break the
  hero headline with `<br>` only after checking 360px — a desktop break
  that strands one word on mobile is worse than no break.

## Type in motion

- Panels enter as one block: opacity 0→1, translateY 16–24px, 500–700ms,
  ease-out. Eyebrow, headline, body stagger 40–60ms apart, in that order.
- No per-letter animation on body or labels. Per-word reveal is allowed
  on the hero headline only, ≤7 words, and must finish before the first
  scroll input is likely (~900ms).
- Type never moves while it is being read: each station holds still for
  ≥40% of its 100–140vh segment (see `design-tokens.md`). Scrubbed
  letter-spacing or weight-axis animation under reading text is a fail.
- Outgoing panel finishes exiting before the incoming one enters. Two
  headlines cross-fading over each other is unreadable at any opacity.
- Reduced motion: panels appear in place, opacity only or instant, full
  copy present without scroll (see `responsive-experience.md`).

## Do / don't

- Do set the station index (`02 / 05`) in 11px mono at a fixed margin
  position. Don't restyle or move it per station.
- Do cut a headline from 11 words to 6. Don't drop display-l below its
  2.25rem floor to fit the 11 words.
- Do let one italic accent word carry the emotional beat. Don't italicise
  the whole headline for "elegance".
- Do use sentence case in Soft Product / Neon Tech headlines. Don't use
  all-caps display outside Brutalist Mono — it reads as shouting and
  destroys word shape at 8.5rem.
- Do keep body ≥16px on mobile. Don't shrink body to 14px to preserve a
  desktop panel height.

## Worked example — ceramic table lamp, Light Editorial

Preset: Light Editorial (Fraunces 500–600 + Instrument Sans + IBM Plex
Mono, ground `#f4f1ea`, accent `#b44a2b`). Station 3 of 5, object right,
panel left at the 80px desktop margin, max-width 480px:

- Eyebrow, 11px mono, 0.18em: `03 — THE GLAZE`
- Headline, display-l `clamp(2.25rem, 5vw, 4.5rem)`, Fraunces 560,
  −0.025em, 13ch: "Fired twice. *Glossed* once." (4 words, 2 lines,
  one italic accent word)
- `--space-5` (24px), then body 17px/1.65, 38 words, 52ch: mechanism and
  one number (`1,240 °C`), no adjectives doing the number's job.
- `--space-6` (32px), meta row: mono spec `H 34 CM · 2.1 KG` in tabular
  figures + one text CTA in accent `#b44a2b`.
- At 360px: headline hits the 2.25rem floor, breaks to 3 lines, panel
  becomes a bottom sheet under a 55–60% object stage, body stays 16px.
  Contrast checked on the station capture: ink `#1a1815` on the brightest
  glaze highlight behind the panel still passes 4.5:1, so no scrim.

## Verify

- Every size/tracking/width traces to a token; no one-off px font sizes.
- ≤70 visible words per station; headline ≤7 words, ≤3 lines desktop.
- Contrast proven on captures per station, not on swatches.
- Font payload ≤150KB, ≤2 preloads, declared weights exist in the files.
- 360px and 1440px captures both read as designed, not scaled.
