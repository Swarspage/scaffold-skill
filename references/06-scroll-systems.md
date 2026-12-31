# Scroll systems and DOM choreography

A scroll story is not one progress number with a hero headline stuck on top.
It is a sequence of **stations**: each station owns a slice of scroll, shows
its own DOM copy panel, and puts the camera/parts in its own state. If the
same headline is readable at progress 0.1 and progress 0.9, the choreography
was skipped — that is a failed build, not a style choice.

Minimum bar for any scroll-driven piece:

- **At least 4 stations** (5–6 is the sweet spot; past 7 the track gets
  fatiguing). Every station has distinct copy, a distinct camera/part state,
  and a distinct label. Two stations sharing a camera state are one station.
- Copy **changes on scroll**, animated by a scrubbed GSAP timeline — panel
  in/out tweens synced to the camera move, not a static overlay.
- A progress indicator and a station/part label that update with scroll.
- The first panel is visible at load with no scroll; the last panel stays
  put at the end of the track (no fade-out into emptiness).
- Mobile keeps the same stations; reduced motion gets a static, readable
  version. Neither is an afterthought bolted on at the end.

Copy the recipe below and change the station data, copy, and art direction.
Do not simplify it back down to a single `onUpdate`.

## The station model

Design the stations before writing code. One row per station, agreed with
the scene's camera/part keyframes:

| # | Progress | Panel copy job | Camera / part state | Label |
|---|----------|----------------|---------------------|-------|
| 1 | 0.00–0.20 | Arrival: name the object, one-line promise | Assembled, wide three-quarter | `01 / 05 · ASSEMBLED` |
| 2 | 0.20–0.42 | Surface: material/finish claim + evidence | Close on case and dial, slow orbit | `02 / 05 · SURFACE` |
| 3 | 0.42–0.62 | Mechanism: how it works | Exploded or cutaway, parts separated | `03 / 05 · MECHANISM` |
| 4 | 0.62–0.80 | Control detail: the part you touch | Macro on crown/control, shallow angle | `04 / 05 · CONTROLS` |
| 5 | 0.80–1.00 | Closing: reassembled, call to action | Reassembled hero angle, settled | `05 / 05 · REASSEMBLED` |

Rules that make the table work:

- Ranges are contiguous, cover 0→1 exactly, and are the single source of
  truth shared by the DOM timeline, the label lookup, and the scene
  keyframes. If the scene settles into station 3's state at 0.55, the table
  says so — no second set of magic numbers in the runtime.
- First and last stations get wider ranges (arrival dwell, closing dwell).
  Middle stations can be narrower, but none below ~0.12 of total progress:
  the reader needs a hold where copy is fully in and the camera is settled.
- Each panel: eyebrow (category), headline (a claim about *this* state),
  1–2 lines of subcopy (evidence/detail the camera is currently showing).
  Never repeat the hero headline in a later panel with different subcopy.
- The label names the part/state on screen, not the marketing claim.

## Keep the scene and the page decoupled

The Three.js runtime does not import GSAP, ScrollTrigger, Lenis, or React.
It exposes `setProgress(0..1)`; the page owns scrolling and passes progress
in. This lets the same scene run under GSAP, native scroll, an app-specific
controller, or a future React/Vue adapter, and lets the DOM choreography be
built and tested without touching the renderer.

Easing split: the scroll→progress bridge is **linear** (`ease: 'none'`).
Physical easing (part settle, camera arc) lives inside the scene's
keyframe interpolation; text easing lives in the panel tweens. Easing the
bridge makes copy, label, and camera disagree about where the story is.

## The recipe: sticky stage, scrubbed timeline, stacked panels

Structure: a tall `.scroll-track` creates the scroll distance; a
`.stage` sticks inside it for the whole journey; `.station-panel` copy
blocks are absolutely stacked inside the stage and crossfade per station.

### HTML

All copy is real DOM inside the stage. Canvas is decorative
(`aria-hidden`), headlines exist once each, `h1` only in the first panel.

```html
<section class="scroll-track" id="scroll-track" aria-label="Product story">
  <div class="stage">
    <canvas id="scene" aria-hidden="true"></canvas>

    <article class="station-panel is-active">
      <p class="eyebrow">THE OBJECT</p>
      <h1>Built as one piece.</h1>
      <p class="subcopy">Scroll to take it apart.</p>
    </article>
    <article class="station-panel">
      <p class="eyebrow">SURFACE</p>
      <h2>Finished by hand, checked by eye.</h2>
      <p class="subcopy">The case is polished in three passes…</p>
    </article>
    <article class="station-panel">
      <p class="eyebrow">MECHANISM</p>
      <h2>Every part earns its place.</h2>
      <p class="subcopy">Nine components, no decoration…</p>
    </article>
    <article class="station-panel">
      <p class="eyebrow">CONTROLS</p>
      <h2>The part your fingers learn.</h2>
      <p class="subcopy">Knurled, weighted, positive click…</p>
    </article>
    <article class="station-panel">
      <p class="eyebrow">REASSEMBLED</p>
      <h2>Understood, then worn.</h2>
      <p class="subcopy">See it in person.</p>
      <a href="#closing">Book a viewing</a>
    </article>

    <div class="part-label" id="part-label" aria-live="polite">
      <span class="part-index">01 / 05</span>
      <span class="part-name">ASSEMBLED</span>
    </div>
    <div class="progress-track" aria-hidden="true">
      <div id="progress-fill"></div>
    </div>
  </div>
</section>
```

Replace the example copy with station-specific claims for the actual
product. Keep the class names — the CSS and JS below key off them.

### CSS

Structural only; colors and type come from the design tokens / chosen
preset, not from this file.

```css
/* Scroll distance: ~100–130vh per station on desktop (5 → 550vh). */
.scroll-track { position: relative; height: 550vh; }

.stage {
  position: sticky; top: 0;
  height: 100svh; min-height: 560px;
  overflow: hidden; isolation: isolate;
}
#scene { position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; }

/* Panels stack in the same spot; the timeline crossfades them.
   Hidden state is gated on .js (add it with a tiny inline script in
   <head>) so no-JS still shows readable copy instead of a blank stage. */
.station-panel {
  position: absolute; z-index: 6;
  left: 8vw; top: 27%; max-width: 34rem;
  pointer-events: none; /* let scroll/touch pass; re-enable on links */
}
.station-panel a { pointer-events: auto; }
html.js .station-panel { opacity: 0; visibility: hidden; }
html.js .station-panel.is-active { opacity: 1; visibility: visible; }
.station-panel h1, .station-panel h2 {
  margin: 0; font-size: clamp(2.75rem, 7vw, 6.5rem); line-height: 0.95;
}
.station-panel .subcopy { max-width: 38ch; line-height: 1.7; }

.part-label {
  position: absolute; z-index: 7; right: 7vw; bottom: 18%;
  display: grid; gap: 0.5rem; text-align: right;
}
.progress-track {
  position: absolute; z-index: 9; left: 0; right: 0; bottom: 0; height: 2px;
}
#progress-fill {
  width: 100%; height: 100%;
  transform: scaleX(0); transform-origin: left center;
  background: currentColor;
}
```

Notes:

- `100svh`, not `100vh`: mobile browser chrome resizing `vh` makes the
  stage jump mid-scroll.
- No `overflow: hidden/auto` on `html`, `body`, or any ancestor of
  `.stage` — it breaks `position: sticky`. For horizontal overflow use
  `overflow-x: clip` on `body`, which does not create a scroll container.
- Text over canvas needs a scrim/gradient behind the panel zone (in the
  stage background or an `.atmosphere` layer) so copy stays readable at
  every camera state, not just the hero angle.

### Sticky stage vs `pin: true`

Default to the sticky stage above. Reach for ScrollTrigger pinning only
when sticky cannot express the layout.

| | Sticky stage (default) | `pin: true` |
|---|---|---|
| Scroll distance | Tall `.scroll-track` in normal flow | `end: '+=4000'` + pin-spacer |
| Layout impact | None; anchors, find-in-page, following sections just work | Injects a spacer; refresh-sensitive |
| Resize / font load | Stage stays stuck; only trigger measurements change | Pin position recalculated on refresh; can jump |
| Fixed children | Behave normally | Pin transform breaks `position: fixed` descendants |
| Best for | Full-viewport stage inside a tall track (this recipe) | Pinning a non-full-height section, horizontal tracks, sequencing several pinned scenes back-to-back |

If you do pin: `anticipatePin: 1`, never animate the pinned element itself
(animate its children), and test mobile address-bar resize
(`ScrollTrigger.config({ ignoreMobileResize: true })` if it jumps).

### JS: one timeline drives scene, panels, label, and progress bar

```js
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// One entry per station. Ranges must match the scene's keyframes.
const STATIONS = [
  { id: 'arrival',   start: 0.00, end: 0.20, index: '01 / 05', name: 'ASSEMBLED' },
  { id: 'surface',   start: 0.20, end: 0.42, index: '02 / 05', name: 'SURFACE' },
  { id: 'mechanism', start: 0.42, end: 0.62, index: '03 / 05', name: 'MECHANISM' },
  { id: 'controls',  start: 0.62, end: 0.80, index: '04 / 05', name: 'CONTROLS' },
  { id: 'closing',   start: 0.80, end: 1.00, index: '05 / 05', name: 'REASSEMBLED' },
];
const TRANSITION = 0.05;       // panel crossfade window, in progress units
const STATIC_PROGRESS = 0.10;  // assembled hero state for reduced motion

export function initScrollStory({ root, experience }) {
  const track = root.querySelector('.scroll-track');
  const panels = gsap.utils.toArray('.station-panel', root);
  const progressFill = root.querySelector('#progress-fill');
  const partLabel = root.querySelector('.part-label');
  const partIndex = partLabel.querySelector('.part-index');
  const partName = partLabel.querySelector('.part-name');
  let activeIndex = -1;

  // Single sync point: scene, progress bar, label, and panel a11y state
  // all read the same scrub-smoothed progress, so they cannot drift apart.
  function sync(progress) {
    experience?.setProgress(progress);
    progressFill.style.transform = `scaleX(${progress})`;
    const found = STATIONS.findIndex((s) => progress >= s.start && progress < s.end);
    const index = found === -1 ? STATIONS.length - 1 : found;
    if (index !== activeIndex) {
      activeIndex = index;
      partIndex.textContent = STATIONS[index].index;
      partName.textContent = STATIONS[index].name;
      panels.forEach((panel, i) => {
        const active = i === index;
        panel.classList.toggle('is-active', active);
        panel.setAttribute('aria-hidden', String(!active));
        panel.inert = !active;
      });
    }
  }

  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const proxy = { progress: 0 };
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: () => sync(proxy.progress),
        scrollTrigger: {
          trigger: track,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          onRefresh: () => sync(proxy.progress),
        },
      });

      // The bridge: linear, spans the whole timeline (duration 1 =
      // progress 0→1). All other tweens are placed in progress units.
      tl.to(proxy, { progress: 1, duration: 1, ease: 'none' }, 0);

      panels.forEach((panel, i) => {
        const station = STATIONS[i];
        tl.addLabel(station.id, station.start);

        if (i === 0) {
          // First panel: visible at load, no in-tween.
          gsap.set(panel, { autoAlpha: 1, y: 0, filter: 'blur(0px)' });
        } else {
          // In-tween: starts just before the boundary, settles after it.
          tl.fromTo(panel,
            { autoAlpha: 0, y: 36, filter: 'blur(8px)' },
            { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: TRANSITION,
              ease: 'power2.out', immediateRender: false },
            station.start - TRANSITION * 0.2);
          // Children stagger in behind the panel fade.
          tl.fromTo(panel.querySelectorAll(':scope > *'),
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: TRANSITION * 0.8, stagger: 0.008,
              ease: 'power2.out', immediateRender: false },
            station.start);
        }

        if (i < panels.length - 1) {
          // Out-tween: starts before the boundary so the old copy is
          // leaving as the camera begins its move. Last panel has none —
          // it stays for the closing dwell.
          tl.fromTo(panel,
            { autoAlpha: 1, y: 0, filter: 'blur(0px)' },
            { autoAlpha: 0, y: -28, filter: 'blur(6px)', duration: TRANSITION,
              ease: 'power2.in', immediateRender: false },
            station.end - TRANSITION * 0.6);
        }
      });

      sync(proxy.progress); // correct state if page loads mid-track
      return () => { activeIndex = -1; };
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      // No scrub, no crossfade: static assembled scene, all copy in flow
      // (layout handled by .is-static CSS below).
      track.classList.add('is-static');
      panels.forEach((panel) => {
        panel.removeAttribute('aria-hidden');
        panel.inert = false;
      });
      experience?.setProgress(STATIC_PROGRESS);
      progressFill.style.transform = `scaleX(${STATIC_PROGRESS})`;
      partIndex.textContent = STATIONS[0].index;
      partName.textContent = STATIONS[0].name;
      return () => track.classList.remove('is-static');
    });
  }, root);

  // Track height depends on fonts/layout settling; refresh once they do,
  // or start/end are measured against the wrong page height.
  const refresh = () => ScrollTrigger.refresh();
  if (document.readyState === 'complete') refresh();
  else window.addEventListener('load', refresh, { once: true });
  document.fonts?.ready.then(refresh);

  // Cleanup / unmount (in React: return this from the effect, or use
  // useGSAP with the same context body).
  return () => {
    window.removeEventListener('load', refresh);
    ctx.revert(); // kills timeline, ScrollTrigger, matchMedia, inline styles
  };
}
```

Details that are load-bearing, not decoration:

- **Proxy object, not `onUpdate: self => setProgress(self.progress)`.**
  Tweening `proxy.progress` inside the timeline means the scene receives
  the scrub-smoothed value on the same playhead as the panel tweens.
  Reading `self.progress` in a ScrollTrigger `onUpdate` gives raw scroll
  progress — the camera would race ahead of the text during fast scroll.
- **`immediateRender: false` on every `fromTo`.** Without it, later
  panels' from-states render at setup and fight the out-tweens; panels
  flash or stick. Initial states come from CSS + the first panel's
  `gsap.set`, not from from-tweens.
- **`autoAlpha`, not `opacity`.** It toggles `visibility`, so faded-out
  panels leave the tab order and hit-testing instead of sitting invisible
  but focusable over the stage.
- **Blur is capped at 8px** and only on the panel. Blur on large type
  repaints every frame; if profiling shows jank (or on low-end mobile),
  drop `filter` and keep opacity/y, or swap blur for a `clip-path` reveal
  (`inset(0 0 100% 0)` → `inset(0 0 0% 0)`). Never blur the canvas.
- **Labels per station** (`tl.addLabel`) give nav dots, deep links, and
  optional snapping something to target: `tl.tweenTo('mechanism')` is not
  used with scrub, but `ScrollTrigger` snap and label-based progress
  checks are. Keep label names = station ids.
- If WebGL fails, `experience` is null and `sync` still drives panels,
  label, and progress bar over the fallback — copy choreography must not
  depend on the scene existing.

## Timing math

The timeline's total duration is **1**, so timeline position = progress.
Placing a tween "at 0.42" means "at 42% of the scroll track". If you
prefer a longer timeline (duration 10), multiply every position and
duration by 10 — the ratios below are what matter.

- **Transition window:** `TRANSITION ≈ 0.25–0.35 × station width`. For
  five stations of ~0.2 width, 0.05. On a 550vh track the scrollable
  distance is ~450vh, so a 0.05 crossfade spans ~22vh of scrolling —
  long enough to read as a transition, short enough to leave a hold.
- **Overlap around the boundary `b`** (next station's `start`):
  out-tween runs `b−0.03 → b+0.02`, in-tween runs `b−0.01 → b+0.04`,
  children stagger from `b`. Old copy starts leaving *before* the
  boundary, new copy finishes arriving *after* it. The label flips
  exactly at `b`, mid-crossfade — that reads as intentional.
- **Move together, hold together.** The scene should travel between
  station states inside the same window the text swaps
  (`b−0.03 → b+0.04`) and hold its settled state for the rest of the
  station. If the camera drifts continuously across the whole range,
  there is no dwell and copy never feels "arrived". Keyframe the scene
  with holds, not constant motion.
- **Hold minimum:** at least ~60% of each station's width with copy fully
  in and camera settled. If holds feel rushed, lengthen the track
  (more vh per station) before narrowing transitions.
- **Scrub smoothing:** `scrub` is catch-up time in seconds, not easing.
  `scrub: true` locks 1:1 to the wheel — jittery, every wheel notch is a
  visible step. `0.6` feels snappy/product-like, `0.8` is the default,
  `1.2` is cinematic/heavy. Past ~1.5 the page feels disconnected:
  text lags the scrollbar and reversing direction feels drunk. Note the
  scene also damps progress internally; scrub 0.8 + light scene damping
  is the budget — heavy smoothing in both layers compounds into lag.
- **Track length:** 100–130vh per station desktop. Under ~80vh/station
  transitions crowd the holds; over ~150vh/station users scroll through
  dead air and assume the page is broken.

## Mobile

Same stations, same timeline, same copy — different geometry. Do not
build a separate mobile story.

```css
@media (max-width: 700px) {
  .scroll-track { height: 420vh; }        /* ~84vh per station */
  .stage { min-height: 520px; }
  .station-panel {
    left: 22px; right: 22px; top: auto; bottom: 15svh; /* bottom-anchored */
    max-width: none;
  }
  .station-panel h1, .station-panel h2 {
    font-size: clamp(2.25rem, 11vw, 3.5rem);
  }
  .station-panel .subcopy { font-size: 0.875rem; max-width: 34ch; }
  .part-label { right: 22px; bottom: 7svh; }
}
```

- Bottom-anchored panels keep copy in thumb/read zone and leave the upper
  stage to the product; coordinate with the scene so the subject sits in
  the upper half on narrow screens (camera offset, not smaller copy over
  the product).
- Shorter track because touch scroll covers more distance per gesture;
  below ~70vh/station the crossfades blur together.
- Test with real browser chrome collapsing: `svh` sizing + sticky stage
  should not jump; if it does, the culprit is usually a `vh` height or an
  ancestor overflow, not ScrollTrigger.

## Reduced motion

`prefers-reduced-motion: reduce` means **no scrubbed choreography at
all** — not slower choreography. The `gsap.matchMedia()` branch in the
recipe handles JS (static assembled state at `STATIC_PROGRESS`, no
timeline); CSS handles layout:

```css
@media (prefers-reduced-motion: reduce) {
  .scroll-track { height: auto; }
  .stage { position: relative; height: auto; min-height: 100svh; }
  #scene { height: 100svh; } /* hero visual behind first panel only */
  html.js .station-panel {
    position: relative; inset: auto;
    opacity: 1; visibility: visible; transform: none; filter: none;
    margin: 0 8vw 12vh; pointer-events: auto;
  }
  .station-panel:first-of-type { margin-top: 22svh; }
  .progress-track { display: none; }
}
```

- Default: **all station copy readable in normal flow**, in order, over/
  after the static assembled view. The story survives without motion.
- Showing only first + closing panels is acceptable only if the middle
  stations' information is duplicated in the closing/semantic section —
  otherwise reduced-motion users get less content, which is the opposite
  of the point.
- `gsap.matchMedia()` reacts live if the OS setting changes mid-session;
  the branch cleanup removes `.is-static` and inline state. Also disable
  Lenis and CSS `scroll-behavior: smooth` under reduced motion.
- The scene runtime should independently honor reduced motion (static
  assembled render, no idle rotation) — the page not scrubbing is only
  half the contract.

## Accessibility

- **Copy lives in the DOM, never only in canvas/textures.** Headlines,
  labels, captions, CTAs are HTML; the canvas is `aria-hidden`. If WebGL
  fails, the copy story still reads start to finish.
- **Inactive panels:** `aria-hidden="true"` + `inert` (set in `sync`),
  so screen readers and keyboard focus only meet the current station.
  `visibility: hidden` from `autoAlpha` already removes them from tab
  order; `inert` covers the crossfade window when both are partly
  visible. Never leave a focusable CTA inside a faded-out panel
  reachable — put CTAs in the last panel and/or the closing section.
- **Station announcements:** `aria-live="polite"` on `.part-label` only,
  updated only when the station index changes. Do not put `aria-live` on
  panels (whole headlines announced mid-scroll) and do not update the
  label every frame.
- **Progress bar** is decorative (`aria-hidden`): the label already
  announces position. A `role="progressbar"` with per-frame
  `aria-valuenow` updates is announcement spam.
- **Focus order = DOM order** (station 1 → 5 → closing). No positive
  `tabindex`, no focus traps in the stage; the page scrolls normally by
  keyboard and the choreography follows.
- Contrast is checked against the busiest camera state behind the panel,
  with the scrim in place — not against the hero frame alone.

## Anti-patterns

Each of these has shipped in generated output; all are reject-on-sight.

1. **Single `onUpdate` + static hero copy.** One ScrollTrigger feeding
   `setProgress`, headline never changes across 500vh. This is the
   original failure. Fix: station model + scrubbed timeline above.
2. **Easing the scrub bridge.** `ease: 'power2.inOut'` on the proxy tween
   desyncs scene from panels/label. Bridge is `ease: 'none'`; ease the
   panel tweens and the scene keyframes instead.
3. **Animating the pinned/sticky element.** Transforming `.stage` (or a
   pinned section) fights the pin/sticky positioning and jitters.
   Animate children: panels, canvas wrapper, atmosphere.
4. **Panels in normal flow inside the stage.** Stacked in flow they push
   the stage taller than the viewport and scroll past instead of
   crossfading. Panels are absolutely positioned in one shared spot;
   flow layout is only for reduced-motion/no-JS.
5. **Forgetting `ScrollTrigger.refresh()`.** Fonts, images, or late
   layout change track height after measurements; stations then trigger
   at wrong scroll positions. Refresh on `load` and `document.fonts.ready`
   (in the recipe), and after any content injection above the track.
6. **Scroll-jacking.** Wheel/touch hijacking, `preventDefault` on scroll,
   forced scroll speed, or mandatory snapping on a long story. The user
   owns the scrollbar. `snap` is optional and narrow: short tracks,
   presentation/kiosk contexts, `snap: { snapTo: 'labels', duration:
   { min: 0.2, max: 0.6 }, delay: 0.1 }` — never combined with Lenis
   fighting it, never on a track the user must read while scrolling.
7. **Multiple progress sources.** Scene from `onUpdate`, label from a
   scroll listener, bar from CSS animation — three values, three stories.
   One `sync(progress)` fed by the timeline playhead.
8. **`100vh` stage / ancestor overflow.** `vh` jumps with mobile chrome;
   `overflow: hidden` on an ancestor silently kills sticky and the stage
   scrolls away. `100svh` + `overflow-x: clip`.
9. **Copy in the canvas.** Text baked into textures/sprites is invisible
   to AT, search, translation, and the no-WebGL fallback.

## Native scroll (no GSAP)

For a camera-only journey with no DOM choreography budget, a native
driver is acceptable — but panels and label must still change per station
(toggle `.is-active` with a CSS transition), or it degenerates into
anti-pattern 1.

```js
function getProgress(track) {
  const rect = track.getBoundingClientRect(); // cache; refresh on resize
  const total = track.offsetHeight - window.innerHeight;
  return total <= 0 ? 0 : Math.min(1, Math.max(0, -rect.top / total));
}
```

Cache measurements and refresh on resize; do not read `scrollHeight` and
force layout every frame. Smooth the camera with frame-rate-independent
damping in the scene:

```js
const alpha = 1 - Math.exp(-deltaSeconds * damping);
current.lerp(target, alpha);
```

## Lenis is optional

Add Lenis only when the design explicitly benefits from smooth scrolling.
If used with ScrollTrigger, synchronize both loops — one scroll source:

```js
const lenis = new Lenis();
const raf = (time) => lenis.raf(time * 1000);
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(raf);
gsap.ticker.lagSmoothing(0);

// cleanup
gsap.ticker.remove(raf);
lenis.destroy();
```

Do not combine Lenis, CSS `scroll-behavior: smooth`, and ScrollTrigger
without a single clear source. Disable Lenis under reduced motion; test
anchors, touch, and nested scrollers. Lenis changes scroll feel, not
choreography — stations, panels, and timing math are unchanged.

## Horizontal scroll

Use a pinned horizontal track only when content genuinely benefits from
lateral comparison or a card sequence — it is the main legitimate use of
`pin: true` here. Same station discipline: one label per card/panel,
copy in DOM, progress indicator driven by the same timeline. Calculate
travel distance from measured track width minus viewport width;
recalculate on resize/`refresh`. On mobile, fall back to a vertical list
or native horizontal overflow; do not trap touch users in a fake
horizontal desktop interaction.

## Verify before calling it done

- Scroll to each station midpoint —
  `scrollY = trackTop + ((start + end) / 2) × (trackHeight − viewportHeight)`
  — and screenshot desktop + mobile. At every midpoint: that station's
  copy fully in, camera settled in that station's state, label matches.
  Any midpoint showing the hero headline or a half-faded panel fails.
- Load at top: first panel visible, no flash of stacked panels. Scroll
  to track end: last panel stays. Reload mid-track: correct station
  shows immediately (the `sync(proxy.progress)` on init).
- Scroll up through a boundary: crossfade reverses cleanly, no stuck
  blur or double-exposed copy.
- Keyboard only: tab reaches the active panel's CTA and closing links,
  never a hidden panel's.
- Emulate `prefers-reduced-motion`: static scene, all copy in flow,
  nothing scrubbed. Resize across the mobile breakpoint mid-track:
  stage stays stuck, stations still align.
