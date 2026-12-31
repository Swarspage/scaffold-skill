# Compose the complete experience

The DOM and the scene are one composition with two renderers. Composition
is decided in the opening viewport and then varied — never repeated — across
stations. Margins, grid, panel placement, and spacing tokens come from
`design-tokens.md`; this file decides what goes where, in what order, and
how density changes over the scroll.

## The opening viewport (first 3 seconds)

A visitor must get three things without scrolling: what the object is,
what the proposition is, and what to do next (scroll cue or CTA).

- Object occupies 35–55% of viewport width, its focal mass clear of the
  panel by ≥48px (`--space-7`) at rest and mid-scrub.
- Headline (display-xl, ≤7 words) + one lede line ≤44ch + one CTA or an
  explicit scroll cue. Not both competing at equal weight: Persuade leads
  with CTA, Experience leads with the cue (see `design-modes.md`).
- Navigation is a thin fixed bar, 56–72px tall, ground-coloured or
  transparent-over-ground — never a glass slab by default. Logo left,
  ≤4 links, one CTA. It must not cover the object's silhouette at any
  station; check captures, not intentions.
- Station index/progress (`01 / 05`, 2px progress fill in accent) sits at
  a fixed margin position from station 1, so its later movement is never
  a surprise. It lives outside the copy panel.
- Nothing essential below the fold except the scroll cue's promise; a hero
  that needs a scroll to reveal the product name has failed.

## Layout skeleton

- Page margin `clamp(20px, 5vw, 80px)`; content max-width 1440px centred;
  canvas full-bleed behind everything.
- 12-column grid desktop, 24px gutter; copy panels span 4–5 columns
  (max-width 480px). 4-column grid mobile, 16px gutter, panels full
  width minus 20px margins.
- Layer order, fixed: background gradient (CSS) → canvas → scrim (only
  where contrast demands) → copy panels → progress/index → nav → modal/
  configurator UI. Z-index values assigned once in tokens, not per
  component (`--z-canvas: 1` … `--z-nav: 50`).
- Pointer events: canvas is `pointer-events: none` unless Operate/
  Experience needs direct manipulation; panels enable events only on
  interactive children so scroll never snags on invisible boxes.

## Panel composition (every station)

Internal rhythm is fixed; only content changes:

1. Eyebrow (11px mono, uppercase, 0.18em) — `03 — THE MECHANISM`
2. `--space-4` (16px)
3. Headline (display-l, ≤7 words, ≤14ch, ≤3 lines)
4. `--space-5` (24px)
5. Body (≤45 words, ≤58ch, 2–3 lines)
6. `--space-6` (32px)
7. Meta/CTA row: one action + ≤2 mono specs

- One panel visible at a time; outgoing finishes exiting before incoming
  enters. Panel sits opposite the object's focal mass; sides alternate
  across stations only when the camera move justifies it.
- Desktop panel anchored at the page margin, vertically centred or top at
  24–32% of viewport height. Bottom-anchored desktop panels collide with
  progress UI and read as captions.
- Cards are a Soft Product device (20–28px radius). Light Editorial and
  Brutalist Mono use bare text / outlined boxes; Dark Cinematic and Neon
  Tech use bare text with a scrim only when contrast fails. A frosted
  glass card on every preset is preset mixing.

## Density arc across the scroll

Minimum 4 stations, each with distinct copy and a distinct camera/part
state. Shape density like a story, not a slideshow of equals:

| Beat | Job | Density | Object scale |
|---|---|---|---|
| 1 Arrival | name + proposition | quiet: headline, lede, cue | full object, 35–55% width |
| 2 Orientation | how it works / parts | medium: panel + 2 specs | 3/4 view, one part highlighted |
| 3 Evidence | mechanism, numbers | densest: panel + spec row or annotation | close-up, part fills 50–70% |
| 4 Detail | material / craft / proof | quiet again: short panel | macro or exploded state |
| 5 Action/close | price, CTA, reassurance | medium, then non-pinned closing section | full object returns, hero framing |

- Alternate dense and quiet. Two equally dense stations in a row flatten
  the scroll; two quiet ones stall it.
- Non-pinned sections (spec table, reviews, FAQ, closing) use
  `padding-block: clamp(96px, 12vw, 160px)` and may switch to surface
  ground — the canvas story pauses, the page becomes a document briefly,
  then the close returns to the object.
- Annotations belong to Read/evidence beats: ≤3 per station, mono
  11–12px, 1px lines at 40–60% opacity, hidden when the part faces away.

## Negative space and focal discipline

- At every station, ≥30% of the viewport is empty ground. If copy, nav,
  progress, and object fill the frame edge to edge, something is cut.
- One focal point per station. If the eye lands in three places, demote two.
- Keep critical geometry (face, logo, mechanism) out of the panel's
  bounding box and out of the nav band at all scrub positions — verify
  with mid-transition captures, where overlaps actually happen.
- Background stays quiet: preset gradient/grid only, no decorative blobs
  or stock backdrops unless the brief's thesis names them.

## Controls and chrome

- Touch targets ≥44×44px, ≥8px apart; swatches ≥40px with labels.
- Scroll cue: mono label + 1px line, fades after station 1, never returns.
- Sound/motion toggles sit bottom-right at the margin, 44px, mono-labelled.
- Loading state is composed, not blank: ground, wordmark, mono progress.
  A white flash before a Dark Cinematic scene is a defect.

## Do / don't

- Do return to hero framing for the close — bookending reads as intent.
  Don't end on a random close-up with the CTA.
- Do vary object scale across stations (full → close → macro → full).
  Don't keep the object at one size and only rotate it; that is a
  turntable, not choreography.
- Do let one station be almost empty (object + 4-word headline). Don't
  fill every station to the 70-word budget.
- Do put price/specs in mono tabular figures, not display size.
- Do design the closing section as DOM on surface. Don't pin a fifth
  panel over the scene and call it a checkout.

## Worked example — oak lounge chair, Light Editorial

Preset: Light Editorial (ground `#f4f1ea`, ink `#1a1815`, accent
`#b44a2b`, Fraunces + Instrument Sans + IBM Plex Mono, radius 3px).

- Station 1 (arrival): chair right-of-centre at 48% viewport width,
  panel left at 80px margin. Eyebrow `THE HALLA CHAIR`, display-xl
  "Sit lower. *Stay* longer." (4 words, 2 lines), lede 38ch, scroll cue
  bottom-left, index `01 / 05` bottom-right. Nav 64px, transparent.
- Station 2 (orientation): camera orbits 35° to 3/4 rear; panel stays
  left (camera move does not justify a side swap). Specs in meta row:
  `SEAT H 38 CM · 11.4 KG`.
- Station 3 (evidence, densest): close-up on the steam-bent joint, chair
  fills 65% width; two annotations (`SOLID OAK`, `NO SCREWS`) with 1px
  leader lines; body carries the load-test number.
- Station 4 (detail, quiet): macro on grain, headline 3 words, body
  22 words, no CTA. ≥45% empty ground in the capture.
- Station 5 + close: camera returns to station-1 framing, panel adds
  price in mono + accent CTA; then a non-pinned surface section
  (`#fffdf8`, 128px block padding) with dimensions table and delivery
  terms. Mobile: every station re-composes to top 55–60% object stage,
  bottom-sheet panel (see `responsive-experience.md`).

## Verify

- Opening viewport answers what / why / next without scrolling.
- ≥4 stations, distinct copy + camera state each; density alternates.
- Panel rhythm and spacing tokens identical at every station.
- ≥30% empty ground per capture; no panel/nav overlap mid-scrub.
- Layer order and pointer-events audited; loading frame matches preset.
