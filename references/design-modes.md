# Experience modes

Choose the mode by what a visitor must accomplish on this surface, before
choosing a preset or a camera move. The mode decides how much spectacle is
allowed, how much copy a station carries, who controls the camera, and
what "done" means. Record the mode (and any hybrid split) in the brief
alongside the preset from `design-tokens.md`.

## The four modes

| Mode | Primary success | 3D role | Design priority |
|---|---|---|---|
| Persuade | understand value and act | proof and desire | clarity, attention, credible CTA |
| Experience | inhabit or explore an artifact | the artifact itself | presence, surprise, control without clutter |
| Operate | complete a task accurately | inspect / configure | legibility, state, input precision |
| Read | understand a subject | spatial explanation | sequencing, annotation, cognitive ease |

## Mode parameters

Concrete settings per mode. Deviating needs a reason in the brief.

| Parameter | Persuade | Experience | Operate | Read |
|---|---|---|---|---|
| Stations | 4–6 | 3–5 beats, free order OK | task steps, not stations | 4–8, strict sequence |
| Words per station | ≤70 total | ≤40, often ≤15 | labels only, ≤25 | ≤90, body may reach 60 |
| Headline | claim + verb, ≤7 words | fragment or none | task name, plain | question or finding |
| Primary CTA | 1 per station max, always reachable | 0–1, at exit | the task control itself | next/continue only |
| Camera control | authored scrub | visitor drag/orbit + authored beats | visitor orbit/zoom, constrained | authored, annotation-led |
| Scroll track | 100–140vh per station | short or none; drag-led | no pinned scrub over controls | 110–150vh, longer holds |
| Hold still | ≥40% of segment | n/a (visitor-paced) | always; motion on input only | ≥50% of segment |
| Annotations | ≤2, proof specs | 0–1, discoverable | state readouts, always on | ≤3, leader lines |
| Success metric | CTA click / enquiry | time in scene, beats reached | task completion, error rate | comprehension, completion |

## Choosing: three questions

1. **What must the visitor do?** Act → Persuade. Explore → Experience.
   Configure/inspect to decide → Operate. Learn how/why → Read.
2. **What happens if they only see station 1?** If that must still
   convert, it is Persuade and station 1 carries name, claim, CTA.
   If station 1 alone is meaningless by design, it is Read/Experience —
   confirm the client accepts that.
3. **Who controls the camera?** If the visitor must inspect freely to
   trust the result (configurator, fit check), Operate rules apply to
   that section even inside a Persuade page: no scrub fighting input,
   controls ≥44px, state always visible.

If answers conflict, the page is a hybrid — sequence the modes, do not
blend them within a station.

## Hybrids: sequence, don't blend

Most real pages are hybrids. Rules:

- One mode per station/section. A station that persuades and teaches and
  configures does none of them; split it.
- Typical arc: Persuade (arrival) → Read (mechanism/anatomy) → Operate
  (configure) → Persuade (close). Experience usually stands alone or
  opens a portfolio piece.
- Budget the split in the brief (e.g. 40% Persuade / 35% Read / 25%
  Operate by scroll length) so a late "add a configurator" request has a
  visible cost.
- Mode transitions are signalled: panel treatment, annotation density,
  or a non-pinned section break. The visitor should feel "now I can
  touch it" when Operate begins — controls appear, scrub releases.
- The preset does not change across modes. Mode changes density and
  control, never palette or type pairing.

## Per-mode rules

**Persuade.** Price or price anchor visible by the close, earlier if it
is the differentiator. Every claim paired with proof in the same station
(number, material, guarantee). CTA label is a verb + object (`Book a
test ride`), never `Learn more` at the closing station. No station
without a reason to keep scrolling stated or shown.

**Experience.** Chrome minimal: index, exit, one hint (`Drag to orbit`)
that fades after first interaction. No copy walls; if a beat needs >40
words it is Read wearing a costume. Idle motion ≤2° sway or slow drift,
stops on interaction, respects reduced motion. Always provide a
non-3D path to the same content (list/text alternative).

**Operate.** The scene is an instrument: constrained orbit (e.g. azimuth
±60°, polar 35–80°), zoom limits that keep the object framed, reset-view
control. Every state change reflected in DOM text (selected variant,
price delta) for assistive tech and for screenshots. No pinned scroll
over controls; the configurator section scrolls normally or is fixed
height. Errors and unavailable combinations stated in text, not colour
alone.

**Read.** Sequence is the argument: each station answers the question
the previous one raised. Annotations ≤3, anchored, hidden when the part
faces away. Numbers carry units and comparisons (`38 min, vs 2 h
typical`). A summary station or non-pinned recap closes the argument;
Read without recap tests memory, not understanding.

## Do / don't

- Do record mode + hybrid split in the brief. Don't discover mid-build
  that the page must also take bookings.
- Do release the scrub when Operate begins. Don't pin a configurator
  inside a 600vh track and make users scroll to change colour.
- Do keep Experience copy ≤40 words a beat. Don't paste the Persuade
  panel into an explorable scene.
- Do give Read stations ≥50% hold. Don't scrub past an annotated
  diagram at Persuade speed.
- Do measure by the mode's metric. Don't judge an Operate section by
  dwell time or a Persuade page by compliments.

## Worked example — home EV charger, hybrid page

Brief: wallbox charger, sold on install simplicity and charge speed.
Mode split recorded: Persuade 40% / Read 35% / Operate 25%. Preset:
Neon Tech is tempting, but the unit has one small LED — emissive story
is thin, so Light Editorial is chosen instead (see `art-direction.md`);
mode and preset decided independently.

- Stations 1–2, Persuade: arrival (name, claim "Full charge by
  breakfast", CTA `Check my home`), proof station (7.4 kW, 38 min to
  80% in mono spec row). ≤70 words each, authored scrub, 120vh each.
- Stations 3–4, Read: how load balancing works — cutaway state, 3
  annotations (`CT CLAMP`, `LOAD SHARE`, `APP LIMIT`), body 58 words,
  hold 55% of a 140vh segment, recap line at station 4's foot.
- Section 5, Operate: non-pinned configurator — cable length (5 m /
  7.5 m), finish swatches ≥40px with labels, constrained orbit
  (azimuth ±50°), price updates in DOM text, reset-view button.
  Scrub fully released; section scrolls normally.
- Close, Persuade: hero framing returns, installed price, one CTA,
  reassurance line (warranty years). Total pinned track ≈560vh.
- Success judged per mode: CTA rate (Persuade), annotation-station
  completion (Read), configuration completion without error (Operate).

## Verify

- Brief names mode (or hybrid split with percentages) + preset.
- Each station has exactly one mode; parameters match the table.
- Operate sections have no scrub over controls and DOM-visible state.
- Experience beats ≤40 words with a non-3D content path.
- Success metric per mode stated before building, checked after.
