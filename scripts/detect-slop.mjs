#!/usr/bin/env node
// detect-slop.mjs — deterministic anti-slop scanner for scroll-3D projects.
// No dependencies. Scans a project directory for the mechanical tells of a
// generic AI build: no scrubbed scroll choreography, static hero copy,
// bare-primitive hero geometry, missing environment map, missing shadows,
// the dark+gold default palette, and one-roughness-everywhere materials.
//
// Usage: node scripts/detect-slop.mjs <project-dir> [--json]
// Exit:  0 = no errors (warnings allowed), 1 = at least one error, 2 = usage.
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const json = args.includes('--json');
const target = args.find((a) => !a.startsWith('--'));
if (!target || !fs.existsSync(target)) {
  console.error('Usage: node scripts/detect-slop.mjs <project-dir> [--json]');
  process.exit(2);
}

const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', '.git', '.next', 'coverage']);
const EXTS = new Set(['.js', '.jsx', '.ts', '.tsx', '.mjs', '.html', '.css', '.vue', '.svelte']);
const files = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(path.join(dir, entry.name));
    } else if (EXTS.has(path.extname(entry.name))) {
      files.push(path.join(dir, entry.name));
    }
  }
})(target);

const findings = [];
const add = (severity, rule, file, line, message) =>
  findings.push({ severity, rule, file: path.relative(target, file), line, message });

const sources = files.map((file) => ({ file, text: fs.readFileSync(file, 'utf8') }));
const allText = sources.map((s) => s.text).join('\n');
const has3D = /three|WebGLRenderer|@react-three/i.test(allText);
const lineOf = (text, index) => text.slice(0, index).split('\n').length;

// 1. Scroll choreography: a scroll page needs scrubbed ScrollTrigger (or an
// equivalent scroll-linked progress). ScrollTrigger without scrub = triggers,
// not choreography.
if (has3D) {
  const hasScrub = /scrub\s*:/.test(allText);
  const hasScrollProgress = /scrollY|scrollTop|useScroll|ScrollControls/.test(allText);
  if (!hasScrub && !hasScrollProgress) {
    add('error', 'no-scroll-choreography', target, 0,
      'No scrubbed ScrollTrigger and no scroll-linked progress found. Scroll must drive the scene (see references/06-scroll-systems.md).');
  } else if (/ScrollTrigger/.test(allText) && !hasScrub) {
    add('warning', 'scrolltrigger-without-scrub', target, 0,
      'ScrollTrigger is used but never with scrub: — stations will jump instead of scrubbing.');
  }
}

// 2. Static hero: count distinct text panels/stations in markup.
{
  const panelMatches = allText.match(/class(Name)?=["'][^"']*(station|panel|beat|chapter)[^"']*["']/gi) ?? [];
  const sections = allText.match(/<section[\s>]/gi) ?? [];
  const count = Math.max(panelMatches.length, sections.length);
  if (has3D && count > 0 && count < 4) {
    add('error', 'static-hero', target, 0,
      `Only ${count} text panel(s)/section(s) found; minimum 4 stations with distinct copy. One headline parked over the whole scroll is a fail.`);
  } else if (has3D && count === 0) {
    add('warning', 'no-stations-found', target, 0,
      'No station/panel/section markup found. If copy is rendered another way, verify 4+ distinct stations manually.');
  }
}

// 3. Bare-primitive hero: many raw Box/Cylinder/Torus/Sphere geometries and
// no bevel/rounded/lathe/extrude counterweight.
{
  let primitives = 0;
  let shaped = 0;
  let firstPrimitive = null;
  for (const { file, text } of sources) {
    for (const m of text.matchAll(/\b(Box|Cylinder|Torus|Sphere|Cone)Geometry\b/g)) {
      primitives += 1;
      if (!firstPrimitive) firstPrimitive = { file, line: lineOf(text, m.index) };
    }
    shaped += (text.match(/\b(RoundedBox|Lathe|Extrude|Tube)Geometry\b|roundedBox|bevel/gi) ?? []).length;
  }
  if (primitives >= 4 && shaped === 0) {
    add('error', 'bare-primitive-hero', firstPrimitive.file, firstPrimitive.line,
      `${primitives} raw primitive geometries (Box/Cylinder/Torus/Sphere/Cone) and zero rounded/lathe/extrude/bevel usage. Hero built from primitives reads as a toy (see references/complex-objects.md).`);
  } else if (primitives >= 15 && shaped < primitives / 4) {
    add('warning', 'primitive-heavy', firstPrimitive.file, firstPrimitive.line,
      `${primitives} raw primitives vs ${shaped} shaped geometries. Audit hero parts for bare primitives.`);
  }
}

// 4. Environment map: metals/glass without reflections = plastic look.
if (has3D && !/RoomEnvironment|PMREMGenerator|scene\.environment|environmentIntensity|HDRI|envMap/i.test(allText)) {
  add('error', 'no-environment-map', target, 0,
    'No environment map (RoomEnvironment/PMREM/scene.environment) found. Metals and glass will render as flat plastic.');
}

// 5. Shadows: renderer shadow map + cast/receive somewhere.
if (has3D && !/shadowMap|castShadow|receiveShadow|ContactShadows/i.test(allText)) {
  add('error', 'no-shadows', target, 0,
    'No shadow configuration found. Ungrounded objects float; contact shadow is mandatory.');
}

// 6. Dark+gold default: near-black background hex + gold hex, with no named
// preset in the project to justify it.
{
  const darkHex = /#0[0-9a-f]{5}\b/i;
  const goldHex = /#(c9a227|d4af37|b8860b|c8a24a|d9b45b|e3c878|caa53d|bf953f)\b/i;
  const presetNamed = /dark[- ]cinematic|preset/i.test(allText);
  for (const { file, text } of sources) {
    const gold = text.match(goldHex);
    if (gold && darkHex.test(allText) && !presetNamed) {
      add('warning', 'dark-gold-default', file, lineOf(text, gold.index),
        `Gold ${gold[0]} on near-black with no named art-direction preset. Dark+gold is one preset (Dark Cinematic), not a default (see references/design-tokens.md).`);
      break;
    }
  }
}

// 7. One roughness everywhere: >=4 roughness values, all identical.
{
  const values = [...allText.matchAll(/roughness\s*[:=]\s*([0-9.]+)/g)].map((m) => m[1]);
  if (values.length >= 4 && new Set(values).size === 1) {
    add('warning', 'single-roughness', target, 0,
      `All ${values.length} roughness values are ${values[0]}. Hero needs 3+ material families (paint/rubber/metal/glass).`);
  }
}

const errors = findings.filter((f) => f.severity === 'error').length;
const warnings = findings.length - errors;
if (json) {
  console.log(JSON.stringify({ target, filesScanned: files.length, errors, warnings, findings }, null, 2));
} else {
  console.log(`detect-slop: ${files.length} files scanned in ${target}`);
  for (const f of findings) {
    const where = f.line ? `${f.file}:${f.line}` : f.file;
    console.log(`${f.severity.toUpperCase()} [${f.rule}] ${where} — ${f.message}`);
  }
  console.log(findings.length === 0
    ? 'clean: no slop tells found. (Detector pass is not visual review — screenshot rubric still applies.)'
    : `${errors} error(s), ${warnings} warning(s)`);
}
process.exit(errors > 0 ? 1 : 0);
