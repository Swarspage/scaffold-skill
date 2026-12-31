# Responsive experience

Mobile is a separate composition, not a shrunk desktop. A 390px viewport
has a different aspect ratio, a thumb instead of a cursor, a weaker GPU,
and a browser chrome that eats height. Re-compose camera, panel, scroll
length, and effects for it — and design reduced-motion as its own mode,
not as the desktop page with animation switched off.

## Breakpoints by composition, not device

Design and capture at these widths; add a breakpoint only where the
composition actually breaks:

| Width | Composition |
|---|---|
| 360px | smallest supported; display floors, bottom-sheet panel |
| 390–430px | typical phone; same composition, more air |
| 768px | tablet portrait; panel may return to side at 4–5 columns |
| 1024px | small laptop / tablet landscape; desktop composition, tighter margins |
| 1440px | design ceiling; content max-width 1440px, canvas full-bleed |

- Use `svh`/`dvh` for stage height, never bare `vh` (chrome resize jumps).
- Landscape phones (height ≤480px) get the tablet side-panel composition;
  a bottom sheet there leaves no object stage.

## Mobile composition (≤767px)

- Object stage: top 55–60% of the viewport. Panel: bottom sheet zone,
  full width minus 20px margins, bottom offset `--space-6` (32px),
  above the progress indicator.
- Headline drops to display-l floor (2.25rem), ≤4 lines; body stays
  ≥16px; eyebrow and index stay 11px mono. Never shrink body to fit a
  desktop panel height — cut words to the same ≤45-word budget, then
  cut again to ≤35 if the sheet covers the object.
- Nav collapses to wordmark + one CTA (56px tall). Progress/index moves
  to the top-right margin or directly above the sheet — one fixed spot,
  identical at every station.
- Touch targets ≥44×44px, ≥8px apart; CTAs full-width or ≥48px tall in
  the sheet, reachable by thumb without crossing the object stage.
- Scroll cue sits inside the sheet zone on station 1 only.

## Mobile camera and object

Desktop waypoints do not transfer. Define mobile waypoints explicitly:

- Pull the camera back or widen FOV by 5–10° so the object fits the
  narrower frustum: target object width 70–85% of the stage width,
  never clipped by the sheet.
- Raise the look-at target so the focal mass sits in the top stage, not
  behind the panel. Verify silhouette clearance in captures at rest and
  mid-scrub.
- Reduce orbit amplitude: a 60° desktop orbit becomes 30–40° on mobile,
  where side views crop fastest. Close-ups (evidence beat) crop to the
  part, not the whole object — that is allowed and desirable.
- Annotations: ≤2 per station on mobile, labels ≥11px, leader lines
  shortened; drop annotations that would cross the sheet.

## Scroll length and motion on mobile

- Station segment: 100–120vh of scroll track on mobile (desktop
  100–140vh), each station still holding ≥40% of its segment so copy
  can be read. Total pinned track for 5 stations: ≈550vh mobile,
  ≈650vh desktop. Longer is fatigue, not premium.
- Higher scrub smoothing on touch; snap is forbidden (fights velocity).
- Parallax: at most 1 background layer on mobile, amplitude ≤24px.

## Performance tiers

Degrade effects before degrading composition. In order:

1. Cap devicePixelRatio at 2 desktop, 1.5–2 mobile (1.5 for large
   canvases / weak GPUs). DPR 3 on a full-screen canvas is the single
   most common mobile frame-rate killer.
2. Shadows: one shadow-casting light, map ≤2048 desktop / ≤1024 mobile;
   contact shadow only on the lowest tier.
3. Post-processing: bloom/DoF off on mobile unless the preset is Neon
   Tech and the emissive story needs it — then half resolution.
4. Particles/instancing counts halved; geometry LOD or decimation for
   close-up-only detail.
5. Environment map stays, at 256–512px.

Budgets: ≥50fps scrub on a mid-range phone, first frame ≤2.5s on 4G,
3D payload ≤5MB compressed. Below 30fps, drop a tier — never ship jank.

## Reduced motion

`prefers-reduced-motion: reduce` gets a designed mode:

- All copy present in normal document flow, readable without scrolling
  through a pinned track. Stations become stacked sections, each with
  its headline, body, and a still of the object at that station's
  camera state (rendered frame or live scene at rest).
- No scrub, parallax, auto-rotation, or particle motion. Camera changes
  only on explicit user action (buttons/stepper), instant or ≤200ms
  crossfade.
- Panel entrances: opacity only or instant. No translate, no stagger.
- Progress becomes a simple section index; scroll cue removed.
- The object is still present and lit per preset — reduced motion is
  not a grey fallback. A static poster replaces live 3D only when
  WebGL is unavailable or the performance budget demonstrably fails,
  and the reason is stated in the brief.

## Fallbacks

- No WebGL / context creation fails: poster image per station (same
  framing, same preset ground), full copy, working CTA. Never a blank
  ground with a headline.
- Slow network: ground + wordmark + mono progress immediately; object
  fades in over ≤600ms when ready. Layout must not shift — panel and
  stage sizes are reserved in CSS before the canvas loads.
- JavaScript disabled: semantic HTML carries headline, body, specs, CTA.

## Do / don't

- Do define mobile camera waypoints in the scene spec. Don't reuse
  desktop waypoints and hope the crop works.
- Do shorten copy for the sheet. Don't shrink type below floors.
- Do cap DPR and halve effects. Don't hide the canvas on mobile as a
  breakpoint fix — a hidden canvas is a failed composition.
- Do test with browser chrome visible and collapsing. Don't certify in
  a desktop device-emulator alone; at least one real-device pass.
- Do keep the CTA reachable in the sheet at every station. Don't bury
  it under a pinned panel that only appears at station 5.

## Worked example — oak lounge chair at 390×844

Desktop station 3 (Light Editorial): chair close-up fills 65% width,
panel left 480px, two annotations. Re-composed for 390×844:

- Stage: top 58% (≈490px). Camera FOV 40°→47°, distance +18%, look-at
  raised so the steam-bent joint sits at 32% of viewport height.
  Chair width ≈80% of stage; joint close-up preserved.
- Sheet: 350px wide (20px margins), bottom offset 32px. Eyebrow
  `03 — THE JOINT`, headline at 2.25rem floor over 3 lines, body cut
  41→33 words at 16px/1.6, meta row `SOLID OAK · NO SCREWS` (the two
  desktop annotations become one mono line — leader lines dropped).
- Segment 110vh (vs 130vh desktop), hold ≥44vh. DPR capped 1.75,
  shadow map 1024, no post-processing. Scrub holds ≥50fps on a
  mid-range Android; capture checked mid-transition for sheet/object
  overlap — joint clears the sheet top by 56px.
- Reduced motion at same width: five stacked sections, stills rendered
  from the mobile waypoints, same copy, CTA after station 5.

## Verify

- Captures at 360 / 390 / 768 / 1024 / 1440px, rest and mid-scrub.
- Object never behind sheet or nav; body ≥16px; targets ≥44px.
- `svh`/`dvh` used; no stage jump when mobile chrome collapses.
- ≥50fps scrub on mid-range phone; payload ≤5MB; DPR capped.
- Reduced-motion and no-WebGL modes carry full copy and CTA.
