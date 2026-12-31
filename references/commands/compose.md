# compose — design the whole page as one system

## Purpose

Design opening, navigation, object stage, station panels, supporting
sections, controls, CTA, and close as a single DOM/scene composition, using
the chosen preset's tokens for every size, gap, and colour. The DOM and the
canvas are one image, not a page with a 3D widget embedded in it.

## Inputs

Required:

- Brief with mode, stations, and named preset; `:root` tokens copied
  (`direct`). `interface-composition.md` and `design-tokens.md`.
- Working scene + choreography, or at minimum the station table with
  camera states, so panel placement can respect the object's focal mass.

Optional:

- Final copy deck, brand assets, CTA destination.
- `typography.md` / `color.md` for face-role and palette-role decisions.

## Steps

1. Start with the opening viewport (`interface-composition.md`): visitor
   recognizes the object, understands the proposition, and sees a clear
   next action or exploration cue. Foreground/midground/background are
   assigned deliberately; negative space around the object is protected.
2. Lay out on the token grid: page margin `clamp(20px, 5vw, 80px)`, content
   max 1440px, 12 columns/24px gutter desktop. Every margin, padding, and
   gap is a `--space-*` value; a 20px or 36px gap means the scale was
   ignored. Type comes from the `design-tokens.md` scale — fluid sizes
   always with floor and ceiling, never `vw`-only.
3. Place station panels per `design-tokens.md`: one visible at a time,
   opposite the object's focal mass, max-width 480px, internal rhythm
   eyebrow → headline → body (≤45 words) → meta/CTA. Scrim only when a
   capture proves contrast fails; no frosted-glass card by default.
4. Vary density across the scroll — arrival, orientation, evidence/anatomy,
   detail, action, close — alternating dense and quiet sections. Cards,
   metadata, and overlays only when they advance the selected mode; read
   `interface-composition.md` before adding generic cards.
5. Keep semantics real: headings, labels, and CTAs are DOM, keyboard
   reachable, in reading order; canvas is `aria-hidden` when decorative
   with equivalent information in HTML. Progress indicator and station
   index (`02 / 05`) sit at a fixed margin position at every station.
6. Check contrast against the rendered canvas at each station, not token
   swatches: muted text over the brightest canvas region still passes
   4.5:1 body / 3:1 display (see `color.md`).
7. Confirm no preset leakage: colours, fonts, radius, and background recipe
   all trace to the named preset; scene reads the same ground/accent/
   emissive tokens so DOM and WebGL cannot drift.
8. Capture every station (see `09-verification.md`) and check panel boxes
   clear the object's silhouette in the captures, not by assumption.
   Hand off to `adapt`, then `critique`.

## Output artifact

Composed page: opening, nav, stage, station panels, supporting sections,
CTA, and close implemented with preset tokens and semantic DOM, ready for
mobile adaptation and screenshot critique.

## Quality gate

Pass when all of these hold:

- Every size, gap, and colour traces to a `design-tokens.md` token; no
  one-off hexes or pixel values in components.
- Copy never covers critical geometry; no clipped headings, overlapping
  cards, or stacked headlines at any station capture.
- Hierarchy reads in one glance per station: eyebrow, headline, body, CTA
  in that order, body ≤58ch.
- Semantic, keyboard-accessible DOM carries the full story without canvas.

Fail if generic cards/overlays were added without a mode reason, if the
starter look appears under another preset's name, or if composition was
approved without station captures.
