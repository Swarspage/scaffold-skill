# audit — technical and accessibility evidence

## Purpose

Verify the experience as engineering: spec validity, asset structure,
console/network health, canvas visibility, overflow, contrast over rendered
content, semantic controls, reduced motion, cleanup, and measured
performance — each reported at its true evidence level.

## Inputs

Required:

- Running build (local URL) and scene spec; model file if GLTF.
- `08-performance-and-accessibility.md` and `09-verification.md`.

Optional:

- Host lint/build/test commands; performance budget from the brief.
- Real device or low/mid-tier laptop for a physical pass.

## Steps

1. Static layer first: `node scripts/validate-spec.mjs <scene.json>`;
   `python scripts/inspect-gltf.py <model>` for GLB/GLTF; host lint and
   production build. Record exact commands and outcomes.
2. Browser pass per `09-verification.md`:
   `node scripts/verify-experience.mjs <url> --out ./verification
   --require-visible-canvas`. Collect page/console errors, failed requests,
   HTTP errors, canvas visibility at each stop, horizontal overflow, and
   the JSON report. `--desktop-only` is for debugging, never final handoff.
3. Read the report critically: canvas presence does not prove geometry was
   drawn; headless frame timings are diagnostics, not device benchmarks.
   Note verifier warnings (missing `data-scroll-3d-track`, hidden canvas)
   as findings, not noise.
4. Accessibility checks against `08-performance-and-accessibility.md`:
   semantic headings/labels/CTA, keyboard reachability and visible focus,
   canvas `aria-hidden` with equivalent DOM information, no hover-only
   interaction, no scroll hijacking, contrast measured over the rendered
   canvas at each station (4.5:1 body, 3:1 display).
5. Reduced-motion audit: emulate `prefers-reduced-motion: reduce`; confirm
   essential content is immediate, scrub/parallax/particles are off, and
   controls remain usable.
6. Performance and lifecycle: DPR caps (≈1.5 mobile, ≤2 desktop), draw
   calls, shadow-casting lights, pause off-screen/hidden, frame-rate-
   independent damping, and the cleanup checklist (loop stopped, observers
   disconnected, GSAP contexts reverted, geometries/materials/textures
   disposed once each).
7. Separate evidence levels in the report using the honest-reporting
   vocabulary in `09-verification.md`: smoke test ≠ visual review ≠
   real-device tested. List device + browser for any physical pass; mark
   unrun checks `NOT TESTED`.
8. Hand visual-quality findings to `critique`; audit does not score beauty,
   and a clean audit never substitutes for the screenshot rubric gate.

## Output artifact

Audit report: commands run, verifier JSON + captures path, findings ranked
by severity with evidence, accessibility/reduced-motion results, cleanup
status, and explicit `NOT TESTED` items.

## Quality gate

Pass when all of these hold:

- Spec validates, build passes, verifier runs clean (or every error is
  explained and accepted in writing) with visible canvas desktop + mobile.
- No horizontal overflow; contrast, keyboard, focus, and reduced-motion
  checks pass on the rendered page.
- Cleanup verified on teardown; performance budget met or fallback engaged.
- Report never compresses partial checks into "fully verified."

Fail if a smoke pass is presented as visual or real-device validation, if
console/network errors were ignored, or if audit findings lack the command
or capture that evidences them.
