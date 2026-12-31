# Art direction

Art direction is the decision that makes every later choice obvious. It
ends in exactly one named preset from `design-tokens.md` (or a supplied
brand system that replaces it), recorded in the brief before any scene or
CSS is written. No preset named, no build. This file is how you choose —
and how you prove the choice was not the starter look by inertia.

## The thesis sentence

Write one sentence connecting object, world, and feeling before choosing
anything visual:

> "A [object] presented as [world/metaphor], so the visitor feels
> [feeling] and believes [claim]."

- "Dark and futuristic" is not a thesis. "A trail shoe presented as
  surveyed terrain, so the runner feels the grip is engineered, not
  marketed" is.
- The thesis must rule things out: rewrite until it forbids ≥3 of 5 presets.
- Every later decision cites the thesis; one that cannot is decoration.

## Choosing the preset

Match product truth and story, not category habit ("tech = neon" is how
generic output happens):

| Signal in the brief | Preset |
|---|---|
| Daylight, material honesty, print/editorial voice; furniture, beauty, food, ceramics, publishing | Light Editorial |
| Genuinely sold on darkness and material richness; watches, jewellery, spirits, fragrance, premium audio | Dark Cinematic |
| Structure as decoration, anti-polish stance; tools, architecture, streetwear, industrial, dev products | Brutalist Mono |
| Approachability and calm; consumer tech, skincare, home goods, health, family | Soft Product |
| A real light-emitting/electronic story; gaming hardware, EV, audio, dev tools with emissive elements | Neon Tech |

- Dark Cinematic is the starter look (near-black `#08090c`, gold accent,
  Playfair Display italic + Manrope + DM Mono). It is forbidden unless
  chosen, and doubt is the signal it is wrong: if the brief has not
  asked for luxury/darkness, choose something else.
- Neon Tech without an emissive element in the product is a costume.
  Choose Light Editorial or Brutalist Mono instead.
- Pale/white product + Light Editorial needs a contact shadow plan
  (opacity 0.15–0.22) or the object vanishes into `#f4f1ea`.
- Never mix presets: no neon glow on a Light Editorial ground, no
  Brutalist grid under Soft Product cards, no borrowed gold accent.
  One preset owns palette, background, type pairing, radius, lighting.

## When direction is ambiguous: three options

Propose exactly three, each fully specified so the choice is real. Each
option names: concept (thesis sentence), preset, intended feeling,
palette roles (from the preset, not invented), type pairing, materials,
lighting mood + exposure, camera/motion character, composition, and the
main risk. One option may be the "safe" reading; at least one must
challenge the category default.

- Options differ in thesis, not just palette — three colourways is one idea.
- State each risk honestly and how you would mitigate it.
- The chosen option is recorded in the brief with its preset name; the
  rejected two are kept one line each, so later "why not darker?"
  questions have an answer on file.

## Coherence checks (the six-way agreement)

Direction is coherent when these six tell the same story. Check pairwise;
any disagreement is a defect to resolve, not a taste call:

1. **Type** — pairing and case match the thesis (uppercase Anton is a
   stance; Fraunces italic is an editorial whisper).
2. **Palette** — ground temperature matches lighting temperature; accent
   area ≤5%, emissive ≤2% (see `color.md`).
3. **Materials** — matte/brushed/glossy choices match the claim (a
   "precision instrument" in soft-touch pastel plastic contradicts).
4. **Lighting** — key direction, shadow softness, exposure in the
   preset's range; environment map present (see
   `materials-and-lighting.md`).
5. **Camera/motion** — speed and amplitude match the feeling: luxury
   drifts (orbit ≤35° per station, long holds), Brutalist cuts or moves
   in measured steps, Soft Product bobs gently (≤2° idle sway).
6. **Interface** — radius, borders, panel treatment from the preset
   (0px Brutalist, 2–4px Light Editorial, 20–28px Soft Product);
   copy voice matches type voice.

## References and moodboard discipline

- Gather 5–8 references maximum: 2 for lighting/material, 2 for type/
  layout, 2 for motion/camera, 1–2 for the object itself. More is
  indecision with screenshots.
- Annotate each reference: one thing taken, one explicitly not taken.
- References never override product truth (colourway, proportions, claims).
- Supplied brand rules beat the preset; record replacement tokens in the
  brief and apply the same area budgets and contrast rules.

## Voice as art direction

- Copy voice is set here, not in the copy pass: sentence length, number
  density, formality. Editorial: full sentences, ≤45 words a panel.
  Brutalist: fragments, specs, mono. Soft Product: warm, plain, benefits
  before mechanism. Neon: data readouts, units, no exclamation marks.
- Headline case follows the preset (see `typography.md`).

## Do / don't

- Do name the preset in the brief and repeat it in the `:root` comment.
  Don't let the starter template choose Dark Cinematic by default.
- Do write the thesis so it forbids ≥3 presets. Don't accept "premium
  and modern" — it forbids nothing.
- Do present three thesis-level options when ambiguous. Don't present
  one option and two strawmen.
- Do check the six-way agreement on captures. Don't approve direction
  from a moodboard alone.
- Do record rejected options and risks. Don't relitigate direction
  mid-build without new information.

## Worked example — espresso machine, three directions

Brief: prosumer espresso machine, steel + walnut, sold on extraction
control. Ambiguous, so three options:

1. **Laboratory instrument** — Brutalist Mono. Thesis: "presented as
   surveyed equipment, so the home barista feels measurement, not
   ritual." Flat `#f2f2ed` grid, Anton uppercase, mono specs
   (`9 BAR · 93.5 °C`), hard side key, exposure 1.05, measured camera
   steps between stations, outlined panels. Risk: sterile density;
   mitigated by one quiet macro station on the walnut.
2. **Morning editorial** — Light Editorial. Thesis: "presented as a
   kitchen still life, so the visitor feels calm competence." Paper
   ground `#f4f1ea`, Fraunces + Instrument Sans, bright diffuse daylight,
   exposure 1.1, slow 30° orbits, bare-text panels. Risk: steel reads
   pale on paper; mitigated by contact shadow 0.2 and a darker backdrop
   gradient stop.
3. **After-dark bar** — Dark Cinematic. Thesis: "presented as a
   speakeasy object, so the visitor feels indulgence." Near-black
   ground, gold accent, Playfair italic accent word, low-key warm key,
   exposure 0.95. Risk: contradicts the control/precision claim and
   hides the gauge readouts the story depends on.

Chosen: option 1 — the claim is control, and only Brutalist Mono makes
numbers the decoration. Brief records preset + rejected options; build
copies Brutalist tokens, radius 0, no glow anywhere.

## Verify

- Brief contains thesis sentence + exactly one named preset (or recorded
  brand replacement) before building starts.
- No starter hex/font unless Dark Cinematic was the recorded choice.
- Six-way agreement checked on station captures, not moodboard.
- References ≤8, each annotated taken/not-taken.
- Rejected directions and main risk on file in the brief.
