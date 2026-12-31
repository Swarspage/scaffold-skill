# Example gallery — annotated compositions

Illustrative descriptions, not screenshots. Use them to calibrate judgement
before building and while scoring captures (see `visual-critique.md`).
Each entry names the preset from `design-tokens.md` it demonstrates.

## Good

### G1. Light Editorial headphone story
Warm paper ground `#f4f1ea`, object right-of-center at 55% viewport width,
Fraunces display headline left at clamp(56px, 8vw, 120px), one muted
paragraph max 42ch, rust accent only on eyebrow + progress. Stations alternate
copy side as camera orbits. Works because: negative space is the design;
contrast comes from type scale, not glow; contact shadow grounds the object.

### G2. Dark Cinematic watch assembly
Near-black ground, single warm key light, parts explode along one axis while
station panels crossfade at phase boundaries. Works because: darkness is
motivated (movement detail reads like a loupe), gold is rationed to labels,
camera moves are small and continuous — no jump cuts.

### G3. Brutalist Mono configurator
Flat `#e8e8e6` ground, black mono labels, hard grid lines, object centered
with spec table pinned bottom. Works because: the interface *is* the
aesthetic; no gradients, no rounded glass cards; color appears only in the
selected variant swatch.

### G4. Soft Product skincare bottle
Pale sage backdrop gradient, diffuse daylight, bottle at 40% height with
generous top margin, rounded sans, copy bottom-left. Works because: lighting
matches the brand promise (gentle), shadow opacity 0.18, motion is slow
dolly only — restraint reads as premium.

## Bad

### B1. Generic dark-gold everything
Dark radial glow, gold italic serif word in every headline, glass cards,
purple-blue gradient button. Fails: no preset chosen, starter look copied,
accent used everywhere so nothing is accented. Fix: name a preset in the
brief; if Dark Cinematic, ration accent to labels/progress only.

### B2. Primitive product
Recognizable shoe built from boxes and cylinders, flat shading, no env map,
floating over a void. Fails: geometry quality floor, plastic materials, no
contact shadow. Fix: licensed GLTF or researched procedural form with
bevels/segments, RoomEnvironment, grounded shadow — or change the concept
to an abstract object the primitives can honestly represent.

### B3. Static hero, endless scroll
One headline pinned for 500vh while the object spins; no station copy.
Fails: scroll has no narrative job; users churn by station two. Fix:
minimum 4 stations, distinct copy + camera state each, scrubbed timeline
with labels (`06-scroll-systems.md`).

### B4. Text over busy canvas
White 14px copy over moving specular highlights, full-width paragraphs,
tracking on body text. Fails: contrast at some stations, line length > 70ch,
no quiet backing. Fix: token type scale, max-widths, copy placed in the
preset's quiet zone, contrast checked on captures at every station.
