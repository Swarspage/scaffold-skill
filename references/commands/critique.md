# critique — evidence-ranked visual review

## Purpose

Judge the built experience from captured images, not from code or intent:
score every station against the screenshot rubric, rank fixes by evidence,
and iterate until the gate passes or the remaining limitation is reported
honestly.

## Inputs

Required:

- Running build (local URL) with station table from `choreograph`.
- `visual-critique.md` (rubric + scorecard) and `09-verification.md`
  (capture sequence); reference pack and brief with named preset.

Optional:

- Prior critique rounds and their captures, for before/after comparison.
- `assets/templates/visual-review-checklist.md` as the recording sheet.

## Steps

1. Capture every scroll station at desktop 1440×900 and mobile 390×844,
   following `09-verification.md`: run `scripts/verify-experience.mjs`
   with `--require-visible-canvas`, and add captures at each station's hold
   midpoint when station boundaries don't align with the verifier's stops.
   If capture tooling is unavailable, record `NOT TESTED` — never critique
   from memory or from a browser smoke pass.
2. Open every capture. Compare against the reference pack (identity,
   silhouette, materials) and the brief (preset, thesis, station jobs).
   Inspect all stations, not only the hero; transitions get a spot check.
3. Score each capture 1–5 on composition, typography, 3D quality, and
   lighting using the anchored descriptors in `visual-critique.md`. A
   dimension's score is its lowest station score; averages do not cancel a
   weak station. Note the observed evidence behind every score below 5.
4. Run the broader 0–3 scorecard in `visual-critique.md` (object identity,
   hierarchy, motion pacing, mobile, accessibility, brief fit, …) and check
   the hard gates in `09-verification.md`. A P0 anywhere blocks shipment.
5. Rank fixes P0 (ship blocker) → P3 (polish). Batch up to three
   high-value fixes per round, ordered so identity/silhouette fixes land
   before material, lighting, or type tuning.
6. Apply the batch, recapture the affected stations at both viewports, and
   rescore. Repeat until no rubric dimension is below 4 at any station, up
   to three correction rounds; then ship with known limitations stated, or
   escalate for a decision — do not loop silently.
7. Attach the final capture set and the filled scorecard to the delivery.
   State plainly what was inspected, what scored what, and anything left
   `NOT TESTED` (real device, unavailable tooling, unviewable images).

## Output artifact

Filled rubric + scorecard (per station, per viewport, with evidence),
ranked fix list with round history, and the final desktop + mobile capture
set attached to the delivery.

## Quality gate

Pass when all of these hold:

- Every station was captured and actually viewed at 1440×900 and 390×844.
- No dimension (composition, typography, 3D quality, lighting) scores
  below 4 at any station; no P0 or hard-gate failure remains.
- Scores cite observed evidence; fixes were verified by recapture, not
  assumed fixed.
- Captures and scorecard are attached to the delivery.

Fail if critique ran on a subset of stations, if a high average was used to
excuse a failing station, or if visual review was claimed when images were
never opened.
