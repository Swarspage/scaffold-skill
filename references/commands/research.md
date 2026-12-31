# research — evidence-backed asset decision

## Purpose

For a recognizable object, gather multi-angle visual evidence and inspect
real model candidates so the asset strategy — procedural, licensed GLTF,
supplied model, or honest fallback — rests on sources, not on the agent's
memory of what the product looks like.

## Inputs

Required:

- Exact product/object identity from the brief or `PRODUCT.md` (brand,
  model, version where relevant).
- `02-research-and-asset-discovery.md`, followed end to end.
- Available web/image/browser tools, inventoried before starting.

Optional:

- User-supplied photos, manuals, or model files.
- Fidelity requirement from the brief (hero-accurate vs. evocative).

## Steps

1. Detect available research tools first (search, image search, browser,
   download, image inspection). If web access is unavailable, say so, ask
   for references, or proceed only with an explicitly labeled approximation.
   Never imply research happened when it did not.
2. Build a visual reference pack: search exact name plus view terms (front,
   side/profile, back, detail close-ups). Prefer official product/press
   pages, then manuals/catalogues, then identified editorial photography.
   Open source pages; snippets and thumbnails are discovery aids, not proof.
3. Record what each reference proves — silhouette, proportions, component
   layout, materials, branding — and mark unseen surfaces/dimensions as
   unknown. One front photo never licenses invented hidden geometry.
4. Search separately for an actual 3D asset (GLB/GLTF/FBX/OBJ/BLEND) by exact
   product and by category. For each candidate open its listing and record
   creator, canonical URL, format, downloadability, license name/URL,
   attribution, commercial/modification/redistribution terms, trademark
   caveats, combined-vs-named-parts structure, and file size.
5. Score candidates 0–5 per the criteria in
   `02-research-and-asset-discovery.md` §4, with evidence per score. A
   "free" badge or preview image does not establish a license; unverifiable
   license means `unknown`, and unknown means do not silently publish.
6. Choose the strategy explicitly (§5): procedural construction, licensed or
   supplied GLTF, hybrid, or redesigned treatment/fallback. State what
   fidelity is achievable and what will be labeled approximation.
7. If a model is selected and obtainable lawfully, inspect it (§6):
   `python scripts/inspect-gltf.py <model>`; confirm named parts exist and
   are separate where the story needs explosion or focus.
8. Write the report from `assets/templates/asset-research-report.json` and
   validate it with `node scripts/validate-asset-report.mjs <report>`.

## Output artifact

A validated asset research report in the target project: reference pack with
per-image evidence, candidate table with licenses, scored decision, chosen
strategy, and explicit unknowns. Hand off to `construct`.

## Quality gate

Pass when all of these hold:

- References depict the exact product/version, from opened source pages,
  covering more than one angle or with missing views marked unknown.
- Every candidate's license is verified from its listing or recorded as
  `unknown`; no invented URLs, models, or permissions.
- The chosen strategy names its fidelity ceiling and fallback honestly.
- Report validates against the schema.

Fail if geometry decisions were made from memory, if a single image was
treated as multi-angle truth, or if access/login/payment restrictions were
bypassed to obtain a model.
