# Scroll-3D Experiences

An AI skill for building object-led, scroll-driven 3D web experiences — product stories, 3D explainers, portfolios, and configurators where the object, motion, interface, and evidence tell one story.

Version 0.6.0. Framework-neutral Three.js starter included, with an original design-decision workflow: product and asset evidence, art direction, composition, choreography, responsive treatment, and visual review.

## Who this is for
- Developers building cinematic product/portfolio pages with AI IDEs (Cursor, Claude Code, Antigravity)
- Anyone tired of AI-generated 3D pages that look impressive in a screenshot and break on mobile

## What it does
- Routes requests through named playbooks: `init`, `shape`, `direct`, `research`, `construct`, `choreograph`, `compose`, `adapt`, `critique`, `audit`, `polish`, `document`
- Enforces product truth: no invented attributes, model availability, or licensing claims
- Treats mobile and reduced-motion as real compositions, not disabled desktop pages
- Ships concrete design tokens and 5 named art-direction presets, so output stops defaulting to one dark-and-gold look
- Ships validators for scene specs and asset reports, plus a visual-review scorecard
- Classifies object complexity: vehicles/machinery/humanoids need a real GLB or honest stylization, never procedural fake realism
- Ships `scripts/detect-slop.mjs`: deterministic scanner for generic-build tells (no scrub, static hero, bare primitives, no env map/shadows, dark+gold default, single roughness)
- Never claims visual or real-device validation that did not happen

## Install
Clone into your skills directory (adjust for your tool):

```bash
git clone https://github.com/Swarspage/scaffold-skill.git
```

Then point your AI IDE/agent at `SKILL.md`, or copy the folder into your project's skills directory. Start with a request like: "Use scroll-3d-experiences to shape a scroll-driven product page for [your product]."

## Validate
```bash
node scripts/validate-skill.mjs
node scripts/validate-spec.mjs assets/examples/watch.json
node scripts/detect-slop.mjs path/to/your-project
```

## Structure
- `SKILL.md` — entry point, principles, command routing
- `references/` — workflow, art direction, geometry, choreography, verification playbooks
- `assets/` — templates, schemas, JSON examples (watch, speaker, bottle, camera tour)
- `scripts/` — validators and GLTF inspection
- `templates/starter` — runnable Three.js starter

## Boundaries
This skill does not manufacture a legally usable model, turn a single image into accurate multi-angle geometry, or make static video/mask effects equivalent to live 3D. See `references/10-scope-and-limits.md`.

## License
MIT — see [LICENSE](LICENSE).

Built by [Swar Shinde](https://swarshinde.dev). Part of the Scaffold project: https://scaffold.swarshinde.dev
