# polish — final restraint and coherence pass

## Purpose

After the experience works and passes critique, remove the few defects that
most affect hierarchy, material clarity, pacing, and brief fit. Polish is
subtraction and alignment, not added effects; a busier page is not a better
one.

## Inputs

Required:

- Experience passing the screenshot rubric gate (`critique`) and audit, or
  an explicit list of accepted limitations.
- `quality-floor.md`, brief with named preset/thesis, latest station
  captures at 1440×900 and 390×844.

Optional:

- `materials-and-lighting.md` plastic-look checklist, for material defects.
- Prior critique rounds showing which fixes already landed.

## Steps

1. Confirm the floor before touching anything: run the `quality-floor.md`
   list against the current build — no default aesthetic, no preset mixing
   or starter-look leakage, env map present, ≥4 distinct stations, mobile
   canvas visible, no unsupported claims. A floor failure is a fix, not
   polish; route it back to the owning command.
2. Re-open the final captures and list candidate defects with evidence:
   hierarchy (competing focal points), material clarity (plastic look,
   muddy highlights), pacing (holds too short, transitions rushed), brief
   fit (thesis drift, anti-pattern creeping in).
3. Rank by visitor impact and pick the few — typically three or fewer —
   whose fix changes comprehension or trust. Everything else is recorded
   as known limitation, not chased.
4. Fix by restraint first: remove a glow, a card, a particle layer, a
   competing accent; align spacing/type to tokens; retune one light rather
   than adding another. Any new effect must name the story beat it serves.
5. Keep changes inside the preset: polish never introduces another
   preset's palette, fonts, radius, or background recipe, and never
   reintroduces starter hexes under a different preset name.
6. Recapture every affected station at both viewports and rescore the
   rubric dimensions touched (`visual-critique.md`). Polish that drops any
   dimension below 4 is reverted, however good it looked in isolation.
7. Re-run the quick technical checks the change could affect (build,
   verifier smoke, reduced motion) per `09-verification.md`.
8. Report: defects fixed with before/after captures, defects consciously
   left, and final rubric scores. Hand off to `document`.

## Output artifact

Polished build with before/after station captures, updated rubric scores,
and a short list of remaining known limitations.

## Quality gate

Pass when all of these hold:

- Quality floor holds in full; no floor item was traded for effect.
- Each change traces to an observed defect in a capture and improves
  hierarchy, material clarity, pacing, or brief fit.
- No rubric dimension fell below 4 after the pass; preset coherence intact.
- Nothing was added merely to make the page look busier or more "premium."

Fail if polish began before identity/story were credible, if effects were
layered over an unresolved P0, or if the pass is claimed without recaptured
evidence.
