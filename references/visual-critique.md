# Visual critique: screenshot rubric and scorecard

Visual quality is judged from captured images, never from code, build logs,
or intent. This file defines the gate; `09-verification.md` defines the
capture sequence that feeds it. Two instruments live here and must not be
confused: the **screenshot rubric** (1–5, four dimensions, the ship gate)
and the **broader scorecard** (0–3, diagnostic breadth). The rubric decides
pass/fail; the scorecard explains what else is weak.

## Capture set (prerequisite)

No captures, no critique. The minimum set is **every scroll station** at
**desktop 1440×900** and **mobile 390×844**, taken at each station's hold
(the settled state a visitor reads), following `09-verification.md`.
`scripts/verify-experience.mjs` already shoots those two viewports; when
station boundaries do not align with its stops, add captures at each
station's hold midpoint so no station goes unjudged. Spot-check one
mid-transition frame per station change for clipping or panel overlap.

If capture tooling is unavailable, or the agent cannot view images, record
`NOT TESTED` for the rubric and say why. A browser smoke pass, a visible
canvas, or a clean console is not visual critique and must never be
reported as one.

## Screenshot rubric (the gate)

Score **each capture** 1–5 on four dimensions: **composition**,
**typography**, **3D quality**, **lighting**. A dimension's score for the
experience is its **lowest** station score across both viewports — a weak
mobile station fails the dimension even if desktop is flawless. Averages
are reported for discussion only; they cancel nothing.

**Gate: iterate until no dimension is below 4 at any station**, batching up
to three high-value fixes per round and recapturing affected stations,
for at most three correction rounds. After three rounds, ship only with
the remaining sub-4 dimensions named as known limitations, or escalate for
a decision. Every score below 5 cites observed evidence from the capture
("panel edge crosses the dial at station 3, mobile"), not taste.

### Anchored descriptors

Score against the anchor the capture actually matches, not the one intended.

**Composition** — object, copy, and negative space as one frame.

| Score | Anchor |
| --- | --- |
| 1 | Object cropped, lost, or fighting the copy; focal point unclear; panels overlap geometry or each other. |
| 2 | Object present but misplaced (dead-centre with copy squeezed aside, or vice versa); margins arbitrary; hierarchy needs effort. |
| 3 | Object and panel occupy deliberate zones; nothing overlaps; balance is correct but static or predictable. |
| 4 | Focal mass and panel counterweight each other; negative space is shaped, margins token-true; eye lands where the station job intends. |
| 5 | Frame feels inevitable: crop, scale, and spacing serve the thesis; removing any element would weaken it. |

**Typography** — type as rendered over the canvas, per `design-tokens.md`.

| Score | Anchor |
| --- | --- |
| 1 | Clipped, overflowing, or unreadable over the scene; wrong faces (starter trio under another preset); body below 16px on mobile. |
| 2 | Legible but generic or off-scale: one-off sizes, tracking errors, paragraph walls, contrast marginal over bright canvas regions. |
| 3 | Correct preset faces and scale; hierarchy clear; spacing rhythm mostly token-true; contrast passes. |
| 4 | Hierarchy reads in one glance; display/body/mono roles distinct; line lengths and panel rhythm exactly per tokens at both viewports. |
| 5 | Type carries the thesis (weight, italic accent, mono labels used with intent); indistinguishable from art-directed print at station holds. |

**3D quality** — identity, geometry, and material truth of the object.

| Score | Anchor |
| --- | --- |
| 1 | Wrong or unrecognizable object; bare primitives as hero form; arbitrary slabs presented as real parts. |
| 2 | Recognizable category, wrong specifics: silhouette off vs. references, faceted curves, plastic materials, missing env reflections. |
| 3 | Silhouette and proportions match references; materials read correctly (glass/metal/paper/rubber); parts truthful. Minor surface or detail gaps. |
| 4 | Identity convincing at hold distance; bevels, edge highlights, and material presets hold up in close-up stations; no plastic look. |
| 5 | Object survives scrutiny at every station including focus close-ups; detail rewards attention without noise. |

**Lighting** — key, fill, rim, shadow, exposure, and DOM/scene colour unity.

| Score | Anchor |
| --- | --- |
| 1 | Flat, blown out, or murky; object merges with ground; shadows absent or detached; scene colours fight the DOM palette. |
| 2 | Visible but unshaped: default three-point look, grey shadows, emissive/glow doing the work of light, exposure off-preset. |
| 3 | Preset lighting mood present (direction, softness, exposure range); object separates from ground; contact shadow grounds it. |
| 4 | Light sculpts the form and directs attention per station; rim/fill separation deliberate; scene tokens match DOM ground/accent. |
| 5 | Lighting is the thesis made visible: mood, material richness, and focal hierarchy all read as one decision across stations. |

### Recording

One row per station per viewport; attach the capture filenames.

| Station | Viewport | Capture | Composition | Typography | 3D quality | Lighting | Evidence / fix |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 arrival | 1440×900 | `…` | | | | | |
| 1 arrival | 390×844 | `…` | | | | | |
| … | … | … | | | | | |

Dimension score = column minimum. Gate result: PASS only when every column
minimum is ≥4 and no hard gate in `09-verification.md` fails.

## Broader scorecard (diagnostic)

Beyond the four rubric dimensions, score each category 0–3 with observed
evidence, a priority, and a corrective action: object identity,
material/light, camera framing, hierarchy/legibility, motion pacing,
DOM/scene coherence, mobile, accessibility, originality, and brief fit.
Where a category overlaps a rubric dimension (material/light, hierarchy),
the rubric score governs the gate; the scorecard adds the why.

| Score | Meaning |
| --- | --- |
| 0 | blocking failure or missing requirement |
| 1 | visible weakness that changes comprehension or trust |
| 2 | sound, with a clear improvement available |
| 3 | convincingly serves the brief |

Rank fixes P0 (ship blocker), P1 (material), P2 (noticeable), P3 (polish).
A P0 in object identity, mobile visibility, essential accessibility, or
functional interaction blocks shipment regardless of rubric scores or
averages. Order batches so identity/silhouette fixes land before material,
lighting, or typography tuning — polishing an inaccurate object only makes
the inaccuracy expensive.

## Delivery requirements

- Attach the final capture set (every station, both viewports) and the
  filled rubric + scorecard to the delivery. Scores without captures are
  assertions, not evidence.
- State the gate result plainly: PASS with column minima, or the sub-4
  dimensions/stations remaining after three rounds, or `NOT TESTED` with
  the reason (tooling unavailable, images unviewable, build unreachable).
- Never compress a partial review into "visual review passed." Name what
  was inspected, what was not, and what a human still needs to check
  (real device, motion feel between holds, interaction states).
