import baseSpec from './watch-spec.js';

// Theme = art-direction preset (references/design-tokens.md). Default is the
// Dark Cinematic example; ?theme=light demonstrates Light Editorial. A real
// project picks ONE preset in the brief and deletes the other.
const theme = new URLSearchParams(location.search).get('theme') === 'light' ? 'light' : 'dark';
document.documentElement.dataset.theme = theme;
const spec = theme === 'light'
  ? { ...baseSpec, scene: { ...baseSpec.scene,
      background: '#f4f1ea',
      fog: { color: '#f4f1ea', near: 14, far: 38 },
      exposure: 1.05, environmentIntensity: 0.9, shadowOpacity: 0.18,
      lighting: { ...baseSpec.scene.lighting, ambient: 0.85, keyColor: '#fff4e0', keyIntensity: 1.6, rimColor: '#b44a2b', rimIntensity: 0.9 } } }
  : baseSpec;
import './style.css';

const canvas = document.querySelector('#scene');
const fallback = document.querySelector('#fallback');
const status = document.querySelector('#status');
const progressFill = document.querySelector('#progress-fill');
const partLabel = document.querySelector('#part-label');
const panels = [...document.querySelectorAll('.station-panel')];

// One station = one copy panel + one camera/part state. Keep these ranges in
// sync with the spec phases/camera waypoints. Minimum 4 stations; static
// hero copy across the whole scroll is a quality-floor failure.
const stations = [
  { at: 0.00, end: 0.20, index: '01 / 06', name: 'ASSEMBLY' },
  { at: 0.20, end: 0.43, index: '02 / 06', name: 'ASSEMBLED WATCH' },
  { at: 0.43, end: 0.58, index: '03 / 06', name: 'DIAL DETAIL' },
  { at: 0.58, end: 0.76, index: '04 / 06', name: 'MOVEMENT DETAIL' },
  { at: 0.76, end: 0.86, index: '05 / 06', name: 'WINDING CROWN' },
  { at: 0.86, end: 1.01, index: '06 / 06', name: 'REASSEMBLY' },
];

let experience;
let context;
let motionMedia;
let gsap;
let ScrollTrigger;
let disposed = false;
let refreshAfterLoad;

function updateLabels(progress) {
  const current = stations.find((item) => progress >= item.at && progress < item.end) ?? stations.at(-1);
  partLabel.querySelector('.part-index').textContent = current.index;
  partLabel.querySelector('.part-name').textContent = current.name;
  progressFill.style.transform = `scaleX(${progress})`;
}

function showFallback(message) {
  document.querySelector('#scroll-track')?.classList.add('is-static');
  fallback.hidden = false;
  status.textContent = message;
  canvas.hidden = true;
}

async function start() {
  try {
    const [gsapModule, scrollTriggerModule, runtimeModule] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('./scene-runtime.js'),
    ]);
    gsap = gsapModule.gsap;
    ScrollTrigger = scrollTriggerModule.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    experience = await runtimeModule.createScroll3DExperience({
      canvas,
      spec,
      onStatus(event) {
        if (event.type === 'low-performance') {
          experience?.dispose();
          experience = null;
          showFallback('LOW FRAME RATE · SHOWING THE STATIC EXPERIENCE');
        }
        if (event.type === 'reduced-motion') {
          status.textContent = 'REDUCED MOTION · STATIC ASSEMBLED VIEW';
          updateLabels(0.21);
        }
      },
    });

    context = gsap.context(() => {
      // Scrubbed master timeline. The stage is CSS-sticky inside a tall
      // track (no pin spacer math, works with native scroll); the timeline
      // duration is an arbitrary 10 units mapped linearly to progress.
      // The proxy tween drives the scene; panel tweens sit at station
      // boundaries so copy changes exactly when the camera state does.
      const DURATION = 10;
      const proxy = { progress: 0 };
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: '#scroll-track',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          onUpdate: (self) => updateLabels(self.progress),
          onRefresh: (self) => updateLabels(self.progress),
        },
      });

      timeline.to(proxy, {
        progress: 1,
        duration: DURATION,
        onUpdate: () => experience?.setProgress(proxy.progress),
      }, 0);

      panels.forEach((panel, i) => {
        const station = stations[i];
        if (!station) return;
        const startAt = station.at * DURATION;
        const endAt = Math.min(station.end, 1) * DURATION;
        const fade = Math.min(0.06 * DURATION, (endAt - startAt) / 3);
        timeline.addLabel(station.name.toLowerCase().replaceAll(' ', '-'), startAt);
        if (i === 0) {
          gsap.set(panel, { opacity: 1, y: 0 });
        } else {
          timeline.fromTo(panel,
            { opacity: 0, y: 44 },
            { opacity: 1, y: 0, duration: fade, ease: 'power2.out' },
            startAt);
        }
        // Last panel stays on screen into the closing section handoff.
        if (i < panels.length - 1) {
          timeline.to(panel,
            { opacity: 0, y: -36, duration: fade, ease: 'power2.in' },
            endAt - fade);
        }
      });

      motionMedia = gsap.matchMedia();
      motionMedia.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo('.closing .eyebrow, .closing h2, .closing p:not(.eyebrow), .closing a',
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.closing', start: 'top 72%', once: true },
          },
        );
      });
    });
    updateLabels(experience.getProgress());
    refreshAfterLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', refreshAfterLoad, { once: true });
  } catch (error) {
    console.error('3D scene failed to initialize:', error);
    experience?.dispose();
    experience = null;
    showFallback('3D UNAVAILABLE · SHOWING THE STATIC EXPERIENCE');
  }
}

function cleanup() {
  if (disposed) return;
  disposed = true;
  motionMedia?.revert();
  context?.revert();
  experience?.dispose();
  window.removeEventListener('load', refreshAfterLoad);
}

window.addEventListener('pagehide', cleanup, { once: true });
start();
