# direct — choose one art direction and one preset

## Purpose

Translate the brief into a single coherent visual thesis and lock it to one
named art-direction preset from `design-tokens.md`, with its tokens copied
into the project. Direction decided here governs `compose`, materials, and
lighting; no build starts without it.

## Inputs

Required:

- Completed experience brief (from `shape`): mode, object role, stations.
- `design-tokens.md` (presets and token scales) and `art-direction.md`.

Optional:

- Supplied brand system, logo, or explicit visual references from the user.
- `design-vocabulary.md`, when selecting or changing an aesthetic system.
- Existing project-local `DESIGN.md` with prior confirmed choices.

## Steps

1. Read the brief and any brand rules. An explicit user direction or supplied
   brand system wins; do not override it with taste. A supplied brand system
   replaces the preset wholesale — record that substitution in the brief.
2. If direction is ambiguous, present three materially distinct directions
   per `art-direction.md`. Each names concept, intended feeling, palette
   roles, type pairing, materials, lighting, camera/motion character, page
   composition, and main risk. Wait for selection before implementing.
3. Write the creative thesis in one or two sentences connecting object,
   visual world, lighting, type, interface, and motion. "Dark and
   futuristic" is not a thesis; reject it and sharpen.
4. Choose exactly one preset from `design-tokens.md` — Light Editorial, Dark
   Cinematic, Brutalist Mono, Soft Product, or Neon Tech — whose "use for /
   avoid for" fits the product. The starter's dark-and-gold look is Dark
   Cinematic only; choosing it by inertia, or when in doubt, is a failure.
5. Name the preset in the brief, then copy its tokens into the project's
   `:root` using the template in `design-tokens.md`, keeping the
   `/* preset: <name> */` comment. Adjust a token only with a reason
   recorded in the brief. Never mix presets: no borrowed accent, glow, or
   font trio from another preset.
6. Record the thesis, preset, and explicit anti-patterns (what this
   direction must never look like) in project-local `DESIGN.md` when durable
   context is useful; amend, never silently replace, existing content.
7. Sanity-check the pairing against the object: pale product on Light
   Editorial ground, emissive story absent but Neon Tech chosen, long-form
   copy under Brutalist Mono — each is a preset mismatch to catch now.
8. Hand off to `research`/`construct` with thesis + preset named. No preset
   named, no build.

## Output artifact

Brief updated with one named preset (or recorded brand-system substitution),
project `:root` tokens copied from that preset, and thesis + anti-patterns
recorded in `DESIGN.md` where applicable.

## Quality gate

Pass when all of these hold:

- Exactly one preset is named in the brief and repeated in the `:root`
  comment; tokens trace to `design-tokens.md`, not memory.
- No starter hex (`#08090c`, gold accents) or Playfair/Manrope/DM Mono trio
  survives unless Dark Cinematic was the chosen preset.
- Thesis connects object, light, type, interface, and motion; anti-patterns
  are written down.
- Ambiguous direction was resolved by user selection among three distinct
  options, not by agent default.

Fail if presets are mixed, if the preset was chosen after CSS/scene work
began, or if direction is a mood adjective with no token-level commitment.
