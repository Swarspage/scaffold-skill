# shape — plan the experience before building it

## Purpose

Turn captured context into an experience brief: mode, object role, narrative
stations, and constraints, agreed before any scene spec or code exists.
Shaping is where the story gets decided; `construct` and `choreograph` only
execute what shape settled.

## Inputs

Required:

- Project-local `PRODUCT.md` (from `init`) or equivalent confirmed facts.
- The user's goal for the page: what a visitor must understand or do.

Optional:

- Existing `DESIGN.md` / `EXPERIENCE.md`, brand rules, reference sites.
- Asset research report, if `research` already ran.
- Performance budget, target devices, deadline or scope limits.

## Steps

1. Read `workflow.md` and create the brief from
   `assets/templates/EXPERIENCE-BRIEF.template.md` in the target project.
   Fill product truth from `PRODUCT.md`; do not re-invent it here.
2. Choose the surface mode from `design-modes.md` — **Persuade**,
   **Experience**, **Operate**, or **Read** — by what the visitor must
   accomplish. A page may mix modes per section; name the primary one.
3. Define the object role: hero, explainer, explorer, or environment. If the
   object is recognizable and asset rights/fidelity are unknown, stop and
   route to `research` first; do not shape around an asset you may not have.
4. Draft the narrative as stations, per `06-scroll-systems.md`: minimum 4
   stations (5–6 is the sweet spot), each with a distinct narrative job,
   distinct DOM copy, and a distinct camera/part state. Write the one-line
   job of each station ("prove the movement is in-house") before any copy.
5. State constraints explicitly in the brief: target devices, performance
   budget and fallback policy, reduced-motion and accessibility needs,
   available models/images/fonts and their licenses.
6. Name success evidence: what must be visible on desktop and on mobile, and
   what verification will prove it (see `09-verification.md`). If success
   cannot be observed in a capture, it is not yet a criterion.
7. Ask at most three questions for gaps that change mode, story, or rights;
   label everything else as an assumption in the brief.
8. Hand off: brief ready for `direct` (preset + thesis) and, if needed,
   `research`. Do not write a scene spec in this command.

## Output artifact

A completed experience brief in the target project (from
`EXPERIENCE-BRIEF.template.md`): product truth, mode, object role, station
list with narrative jobs, constraints, success evidence, labeled assumptions.

## Quality gate

Pass when all of these hold:

- Mode is named and matches the visitor's actual job; spectacle does not
  obscure operation or comprehension in Operate/Read surfaces.
- At least 4 stations, each with a distinct job, copy direction, and camera
  or part state; no station exists only to fill scroll length.
- Constraints and fallback policy are written down, not implied.
- Unknown asset rights or product truth are flagged as blockers routed to
  `research`/`init`, not assumed away.

Fail if shaping produced a scene spec, geometry, or code; if stations share
one headline across the scroll; or if the brief asserts facts `PRODUCT.md`
does not support.
