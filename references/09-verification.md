# Verification and visual quality assurance

## A screenshot report is evidence, not a design review

A browser script can prove that a page loaded, a canvas exists, WebGL initialized, screenshots were captured, and no configured errors were detected. It cannot prove that the model is accurate, attractive, well-composed, or useful. A vision-capable agent or human must inspect the actual images.

## Verification ladder

1. **Asset decision:** ensure the asset research report is complete. Verify the chosen model's listing and license. Do not treat this as an engineering test.
2. **Structure:** run `python scripts/inspect-gltf.py` for GLB/GLTF and inspect the output. Confirm selected parts exist and are separate.
3. **Spec:** run `node scripts/validate-spec.mjs path/to/scene.json`.
4. **Static checks:** run host lint and production build.
5. **Browser pass:** start the site and run:

   ```bash
   npm install --no-save playwright
   npx playwright install chromium
   node scripts/verify-experience.mjs http://localhost:5173 --out ./verification --require-visible-canvas
   ```

   The verifier captures desktop (1440×900) and mobile (390×844) at 0%, 25%, 50%, 75%, and 100%, checks errors and tests whether the canvas is visibly inside the viewport. Use `--desktop-only` only for a narrow debugging pass, not final handoff. Those five stops are a floor, not the capture set: the rubric gate below requires **every scroll station** at both viewports, so when station boundaries do not align with the verifier's stops, add captures at each station's hold midpoint (settled state, copy readable) until no station is unjudged.
6. **Visual review and rubric scoring:** open every capture and compare it to the reference pack and the brief. Score each capture 1–5 on composition, typography, 3D quality, and lighting against the anchored descriptors in `visual-critique.md`; fill `assets/templates/visual-review-checklist.md`. Inspect all stations, not only the hero, and spot-check one mid-transition frame per station change.
7. **Viewport pass:** also check tablet and a narrow phone if the design changes materially at breakpoints. Check orientation, touch scrolling, cards, nav and text overflow.
8. **Physical device pass:** test a real phone and a low/mid-tier laptop before saying the experience is production-ready.

## Hard pass/fail gates

A visual experience is not ready when any of these fail:

- **Object identity:** recognizable silhouette and major proportions match the researched references. A stack of primitive cylinders is not a bottle silhouette.
- **Part truth:** exploded pieces correspond to real named model components or intentionally constructed parts. No arbitrary slabs/blocks presented as authentic inner components.
- **Material truth:** glass reads as glass, metal as metal, paper as paper, rubber as rubber. Use reflections and controlled highlights; do not rely on color alone.
- **Camera composition:** the object remains in frame when required; focus views center the named component with comfortable margins; focal changes are meaningful.
- **Story continuity:** each phase has a clear narrative purpose; parts do not jump, clip, overlap unintentionally or disappear behind text.
- **Page composition:** type, nav, labels, cards and CTA are readable and do not cover critical geometry. No clipped headings or overlapping cards.
- **Mobile parity:** at a 390px viewport the 3D object/scene is still visible by default and the experience preserves the key story. If WebGL capability or performance forces a fallback, show a designed static product image/illustration and identify the reason. Do not simply hide the canvas and leave an empty gradient.
- **Motion/accessibility:** reduced motion, keyboard/touch usability, cleanup and accessible DOM content are implemented.
- **Screenshot rubric:** every station captured at 1440×900 and 390×844 and scored per `visual-critique.md`, with no dimension (composition, typography, 3D quality, lighting) below 4 at any station.

The hard gates above and the rubric gate are both blockers. A high average cannot cancel an inaccurate silhouette, a missing mobile object, or one weak station: a dimension's score is its lowest station score across both viewports.

## Screenshot rubric gate

The rubric turns "looks good" into a checkable claim. Full anchored
descriptors (what a 1, 2, 3, 4, and 5 look like per dimension), the
recording table, and the broader 0–3 scorecard live in
`visual-critique.md`; the contract is:

1. **Capture** every scroll station at desktop 1440×900 and mobile
   390×844, at each station's hold. The verifier's 0/25/50/75/100 stops
   count only where they coincide with station holds; add station-midpoint
   captures for the rest.
2. **Score** each capture 1–5 on composition, typography, 3D quality, and
   lighting, citing observed evidence for every score below 5. Dimension
   score = lowest station score across both viewports.
3. **Iterate** until no dimension is below 4: batch up to three high-value
   fixes per round (identity/silhouette before material, lighting, or type
   tuning), recapture affected stations at both viewports, rescore. At
   most three correction rounds; after that, ship only with the remaining
   sub-4 dimensions named as known limitations, or escalate for a decision.
4. **Attach** the final capture set and the filled rubric to the delivery.
   Scores without captures are assertions, not evidence.
5. **Report honestly when capture is impossible.** If screenshot tooling is
   unavailable, the build cannot be reached, or the agent cannot view
   images, the rubric result is `NOT TESTED` with the reason stated —
   never inferred from a browser smoke pass, console output, or code
   inspection. Name what a human still needs to check.

## What the verifier measures

`scripts/verify-experience.mjs`:
- Opens a URL with Playwright/Chromium.
- Collects page errors, console errors, failed requests and HTTP errors.
- Maps normalized scroll progress to the element marked `data-scroll-3d-track`.
- Saves five screenshots each for desktop (1440×900) and mobile (390×844), at 0/25/50/75/100% of the scroll track. These stops are not automatically station holds; supplement them so every station is captured (see Screenshot rubric gate).
- Checks canvas presence, WebGL context and canvas CSS visibility/viewport intersection at each screenshot.
- Checks horizontal overflow and samples RAF intervals as a rough diagnostic.
- Writes a JSON report and can fail on a hidden canvas with `--require-visible-canvas`.

Limitations:
- Canvas presence/visibility does not prove geometry was drawn or that the object looks good.
- Headless frame timings are diagnostic only, not a real-device benchmark.
- A successful WebGL context does not prove that the browser rendered the intended meshes.
- Screenshot inspection is still mandatory. If the agent cannot view images, report `NOT TESTED` rather than saying visual review passed.

## Mobile rules

- Do not set the main scene canvas to `display:none` at mobile breakpoints as a default optimization.
- Re-compose the scene: use dedicated mobile camera waypoints, a wider camera offset, a tighter object scale, fewer particles/lights/shadows and shorter pin durations.
- Rearrange the DOM into a readable vertical flow and reserve canvas space for the object.
- For complex scenes that are still too heavy, offer a deliberate static poster or short image sequence rather than empty space.
- A fallback must preserve object identity and meaningful information.

## Failure modes

| Symptom | Likely cause | Response |
|---|---|---|
| Bottle looks like stacked green blocks | Geometry authored from cylinders instead of a continuous profile/model | Use a real bottle model or measured LatheGeometry profile; re-check reference silhouette |
| Branded object looks generic | Agent guessed from memory or used category-level references | Re-run exact-product image/model research; replace asset or label approximation |
| Correct front view, wrong side | Only one image reference was used | Find profile/back views; mark hidden geometry unknown |
| Exploded view shows meaningless slabs | Arbitrary geometry cuts or a non-separable asset | Use actual named nodes or redesign the story as camera inspection |
| Canvas missing on mobile | CSS hides canvas or mobile layout drops the scene | Require visible-canvas check; add mobile camera path/layout or deliberate fallback |
| Camera misses the component | Wrong local/world coordinates, stale bounds or scale mismatch | Update world matrices and recompute bounds; inspect screenshots after correction |
| Parts jump while scrolling | Multiple progress sources or non-linear scrub mapping | Use one progress value, linear scrub and frame-rate-independent damping |
| Looks polished but object is inaccurate | Styling was added before silhouette was approved | Strip effects, fix identity/shape first, then reapply materials and lighting |
| One station scores below 4, rest pass | Dimension judged by average, or that station never captured at its hold | Dimension score is the station minimum; capture the hold at both viewports, fix that station, recapture and rescore |
| Captures exist but rubric claimed without viewing | Screenshot report treated as design review | Open every capture and score against the anchors, or report `NOT TESTED` |

## Reporting honestly

Use precise statements:
- “Asset research completed” — source pages and tool access are recorded; this does not mean a model was found.
- “License verified” — specific listing license and intended-use permission were reviewed.
- “Model structure inspected” — node hierarchy was inspected; not visual correctness.
- “Spec validation passed” — only structured config checks passed.
- “Browser smoke test passed” — configured browser checks passed.
- “Canvas visible on desktop and mobile” — canvas CSS visibility was checked at the test points; still not a visual review.
- “Visual review passed” — screenshots were actually inspected against the references and hard gates.
- “Rubric gate passed (composition 4, typography 5, 3D quality 4, lighting 4)” — every station captured at 1440×900 and 390×844, scored against the anchors in `visual-critique.md`, no dimension below 4, captures attached to the delivery.
- “Rubric NOT TESTED — <reason>” — capture tooling unavailable, build unreachable, or images unviewable. State what remains unchecked; do not substitute a smoke pass.
- “Real-device tested” — list the device and browser.

Never compress these into “fully verified” when some checks remain incomplete.
