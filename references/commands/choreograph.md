# choreograph — scroll-driven motion and camera

## Purpose

Map one normalized progress value (0..1) to a readable sequence of stations:
camera moves, assembly/explosion, holds, and labels that each explain a
story beat. Scroll is choreography, not a progress bar with a canvas behind
it.

## Inputs

Required:

- Station list with narrative jobs and copy from the brief (`shape`).
- Validated scene spec with parts, phases, and camera waypoints
  (`construct`); `05-choreography-and-camera.md` and
  `06-scroll-systems.md`.

Optional:

- Existing scroll implementation to extend (GSAP ScrollTrigger, native).
- Mobile camera waypoints, if `adapt` already defined them.

## Steps

1. Build the station table first (`06-scroll-systems.md`): one row per
   station — progress range, copy, camera/part state, label. Minimum 4
   stations; first and last get wider ranges (arrival/closing dwell), no
   middle station below ~0.12 of total progress. Two stations sharing a
   camera state are one station.
2. Pick the pattern per `05-choreography-and-camera.md`: A object
   choreography (parts move, camera mostly still), B camera rails
   (waypoints through a space), or C combined — only when the narrative
   calls for it. Never animate camera and every part aggressively at once.
3. Implement the recipe in `06-scroll-systems.md`: sticky stage inside a
   tall `data-scroll-3d-track`, stacked station panels, one scrubbed GSAP
   timeline driving scene, panels, station label, and progress indicator
   from the same smoothed progress so nothing can drift apart. Reach for
   `pin: true` only for the cases that file lists.
4. Budget scroll distance ~100–140vh per station; each station holds still
   for at least 40% of its segment so copy can be read. Motion happens
   between stations, not under reading text. Panel exit finishes before
   the next panel enters; never stack two headlines.
5. Frame components deliberately: `focusPart` + offset from bounding-box
   center and radius (`05-choreography-and-camera.md`), recomputed on
   resize. Focal changes must be meaningful, not decorative zoom.
6. Use frame-rate-independent damping (`alpha = 1 - exp(-delta * k)`), one
   progress source, linear scrub mapping. Multiple progress sources are
   how parts jump while scrolling.
7. Test reverse scrolling end to end: every state must be reversible with
   no jumps, clipping, or parts disappearing behind text. Then check the
   reduced-motion path: essential information immediate, object stable or
   poster, no required scrub (see `08-performance-and-accessibility.md`).
8. Verify against the "Verify before calling it done" list in
   `06-scroll-systems.md`, then hand off to `compose`/`adapt` and capture
   stations for `critique`.

## Output artifact

Implemented scroll choreography: station table, scrubbed timeline wired to
scene + panels + progress UI, reversible in both directions, with a
reduced-motion alternative. Spec updated if waypoints/phases changed
(re-run `validate-spec.mjs`).

## Quality gate

Pass when all of these hold:

- ≥4 stations, each with distinct copy, label, and camera/part state;
  static hero copy across the scroll is an automatic fail.
- One progress value drives everything; reverse scroll is clean.
- Holds are long enough to read; panels never overlap each other or cover
  critical geometry.
- Reduced motion preserves the story without scrubbed movement.

Fail if every element animates together, if pinning/horizontal flow is used
without a story reason, or if motion pacing was judged from code instead of
scrolling the built page.
