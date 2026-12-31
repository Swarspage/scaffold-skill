# init — capture durable project context

## Purpose

Establish what is actually true about the product, audience, and constraints
before any design or scene work, and record it in project-local context files
so later commands (`shape`, `direct`, `document`) start from evidence, not
from memory or invention. Init captures facts; it does not design anything.

## Inputs

Required:

- The user's request, in their own words, including the object/product named.
- Access to the target project (repo, folder, or supplied files) to inspect.

Optional:

- Existing `PRODUCT.md`, `DESIGN.md`, `EXPERIENCE.md` in the target project.
- Brand assets, product photos, spec sheets, or a supplied model file.
- Prior briefs or research reports from earlier sessions.

## Steps

1. Inspect before asking. Read the project: README, package manifest, existing
   context files, asset folders, and any copy that states product claims.
   Note what is confirmed by evidence vs. merely implied by filenames.
2. List the gaps that would change product truth, rights, or a material
   technical choice (per `workflow.md` §1): exact product/version, audience,
   page purpose, trademark/licensing status, available models or photos.
3. Ask at most three questions, only for those material gaps. Everything else
   becomes a clearly labeled assumption, never a silent fact.
4. Create or update project-local `PRODUCT.md` from
   `assets/templates/PRODUCT.template.md`, filling only durable, confirmed
   facts: product identity, audience, claims with their evidence, licensing
   status, constraints. Mark assumptions and unknowns as such, in place.
5. Do not overwrite existing context. If a file already exists, diff your
   findings against it; append or amend with the source noted, and flag any
   contradiction to the user instead of silently replacing approved text.
6. Create `DESIGN.md` or `EXPERIENCE.md` only if confirmed design or
   narrative decisions already exist to record; otherwise leave them for
   `direct` / `shape` / `document`. Empty scaffolding is not context.
7. If the object is recognizable or branded, note in `PRODUCT.md` that
   `research` is mandatory before geometry work (see
   `02-research-and-asset-discovery.md`); do not start modelling from init.
8. Report back: facts captured, assumptions made, questions still open, and
   the recommended next command (usually `shape`).

## Output artifact

Project-local `PRODUCT.md` (created or amended, never silently replaced),
plus a short handoff note listing confirmed facts, labeled assumptions, and
open questions. No scene, CSS, or brief is produced by this command.

## Quality gate

Pass when all of these hold:

- Every claim in `PRODUCT.md` traces to user statement or inspected evidence;
  zero invented product attributes, endorsements, or licensing claims.
- Assumptions and unknowns are labeled where they appear, not buried.
- Existing approved context is preserved; contradictions are flagged, not
  overwritten.
- At most three questions were asked, each tied to a material decision.

Fail if context was written from the model's memory of the product, if an
existing file was replaced wholesale, or if design/scene decisions were
smuggled in before `shape` and `direct` ran.
