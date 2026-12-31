# adapt — mobile and reduced-motion compositions

## Purpose

Design the narrow-viewport and reduced-motion versions as compositions in
their own right — mobile camera, DOM arrangement, quality budget — not as a
shrunk or disabled desktop page. The central object and core story survive
wherever WebGL is viable.

## Inputs

Required:

- Working desktop experience with station table and scene spec.
- `responsive-experience.md`, `08-performance-and-accessibility.md`, and the
  mobile rules in `09-verification.md` and `design-tokens.md`.

Optional:

- Analytics on target devices; known low-end device constraints.
- Poster/static imagery for a deliberate fallback, if one is justified.

## Steps

1. Re-compose, don't shrink. Define `camera.mobileWaypoints` in the spec
   (runtime selects them below 700px): wider offsets, whole object in frame
   for opening/closing beats, generous offsets on component close-ups.
   Re-run `node scripts/validate-spec.mjs <scene.json>` after editing.
2. Reserve the object stage: top 55–60% of the mobile viewport for the
   scene, copy panel as a bottom-sheet zone (full width minus 20px margins,
   bottom offset `--space-6`), headline at display-l floor, body ≥16px.
   Same stations, same story; shorten pin/track duration per station.
3. Reduce quality before removing anything, in this order
   (`08-performance-and-accessibility.md`): DPR (start ~1.5 mobile), particle
   counts, shadow quality/map size, lights, reflection complexity,
   post-processing. Pause rendering off-screen and when document hidden.
4. Use `100svh`, not `100vh`, for the stage so mobile browser chrome
   resizing does not make the composition jump.
5. Build the reduced-motion mode as a functional alternative: essential
   information immediately, stable assembled object or deliberate poster,
   no scrub/parallax/particles, all text and controls in DOM, no scroll
   required to reveal content.
6. Only if WebGL is unavailable or the budget demonstrably fails after
   simplification, ship a designed static fallback — real product render or
   accurate illustration preserving object identity — and state the reason.
   Never `display:none` the canvas and leave an empty gradient.
7. Check touch scrolling, tap targets, nav, and text overflow at 390px;
   also spot-check a tablet width and landscape phone if breakpoints
   change the layout materially.
8. Capture every station at 390×844 (see `09-verification.md`) and confirm
   the object is visible and the story legible in each capture before
   handing to `critique`/`audit`.

## Output artifact

Mobile composition (camera waypoints, bottom-sheet panels, quality budget),
reduced-motion mode, and — only if justified — a designed static fallback
with its reason recorded. Spec re-validated.

## Quality gate

Pass when all of these hold:

- At 390×844 the 3D object is visible by default at every station and the
  key story is preserved; canvas is never hidden as a breakpoint shortcut.
- Mobile captures show no clipped text, horizontal overflow, or panel
  covering the object's focal mass.
- Reduced motion delivers the same core content without scrubbed movement.
- Any fallback is deliberate, identity-preserving, and reasoned in writing.

Fail if mobile is the desktop layout scaled down, if quality was cut by
removing the object instead of effects, or if adaptation was claimed
without mobile captures.
