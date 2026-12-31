# document — update project context without overwrite

## Purpose

Record what the finished (or changed) experience actually is, so the next
session starts from truth: enduring product facts in `PRODUCT.md`, confirmed
system choices in `DESIGN.md`, implementation narrative in `EXPERIENCE.md` —
updated, never silently replaced.

## Inputs

Required:

- Existing project-local context files, read before writing anything.
- The shipped state: brief, named preset, scene spec, asset report, final
  captures and rubric/audit results.
- Templates in `assets/templates/` for any file being created.

Optional:

- Decision log, client feedback, or analytics that changed earlier facts.
- Known limitations list from `critique`/`polish`.

## Steps

1. Review existing `PRODUCT.md`, `DESIGN.md`, and `EXPERIENCE.md` first.
   Note what is approved/confirmed vs. stale; documentation amends with
   sources, it does not rewrite history.
2. Update `PRODUCT.md` only with enduring truth: product identity, audience,
   claims and their evidence, licensing status of shipped assets. Remove or
   correct facts the build disproved, noting the correction.
3. Update `DESIGN.md` with confirmed system choices: thesis, named preset
   (and any recorded token deviations with reasons), type/palette roles,
   anti-patterns. If a supplied brand system replaced the preset, record
   that substitution explicitly.
4. Update `EXPERIENCE.md` with implementation-specific narrative: mode,
   station table (jobs, copy, camera/part states), asset route and fidelity
   ceiling, mobile and reduced-motion behavior, fallback policy and reason
   if engaged, performance budget.
5. Record verification evidence at its true level (`09-verification.md`
   vocabulary): which stations were captured at 1440×900 / 390×844, final
   rubric scores, audit results, and every `NOT TESTED` item — real-device
   status included. Link or path the capture set and reports.
6. Flag contradictions instead of resolving them silently: if shipped work
   diverges from approved context (preset changed, station cut, claim
   softened), write the divergence and its reason where a future reader
   will see it, and surface it in the handoff.
7. Keep context in the target project, not in the installed skill. Delete
   nothing approved without the user's say-so; superseded text is marked
   superseded, with date or version where useful.
8. Hand off with a summary: files changed, facts added/corrected, open
   questions carried forward.

## Output artifact

Updated project-local `PRODUCT.md`, `DESIGN.md`, and/or `EXPERIENCE.md`
(only those with confirmed content to record), plus a change summary with
evidence links and open questions.

## Quality gate

Pass when all of these hold:

- Every recorded fact traces to the shipped build, brief, or evidence;
  assumptions remain labeled as assumptions.
- Approved context is preserved or explicitly marked superseded; zero
  silent overwrites.
- Preset, stations, asset route, mobile/reduced-motion behavior, and
  verification level are recoverable from the files alone.
- Limitations and `NOT TESTED` items are written down, not omitted.

Fail if documentation describes the intended experience instead of the
shipped one, if verification is overstated, or if context was written into
the skill directory instead of the target project.
