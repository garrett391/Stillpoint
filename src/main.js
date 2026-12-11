// Stillpoint — entry point: renderer, scene, state machine, input, camera.
import * as THREE from 'three';
import { Pipeline, captureEnvironment } from './render/pipeline.js';
import { makeGymWall, makeCragWall, makeCanyonWall } from './climb/walls.js';
import { ROUTES, PALETTE, routeById, nextRoute, gradeLevel } from './climb/routes-def.js';
import { ROUTE_DATA } from './climb/routes-data.js';
import { makeDims, LIMBS, isHand } from './climb/body.js';
import { ClimberController } from './climb/controller.js';
import { ClimberModel, LOOKS } from './render/character.js';
import { buildHoldsMesh, buildTape, buildHoldDecals } from './render/holds.js';
import { buildGym, buildAutoBelay, ROOM } from './render/gym.js';
import { buildCrag } from './render/crag.js';
import { buildCanyon } from './render/canyon.js';
import { ChalkFX, Strand, Rings } from './render/fx.js';
import { SoundScape } from './audio/audio.js';
import { MusicPlayer } from './audio/player.js';
import { UI } from './ui/ui.js';
import { clamp, easeInOut, isTouchDevice } from './core/util.js';

// ------------------------------------------------------------------ storage
const KEY = 'stillpoint.v2';
const store = {
  data: { best: {}, look: 'a', sound: true, music: true, hints: true, tut: 0, last: '1-1' },
  load() { try { Object.assign(this.data, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* private mode */ } },
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* ignore */ } },
};
store.load();
const params = new URLSearchParams(location.search);
if (params.get('look')) store.data.look = params.get('look') === 'b' ? 'b' : 'a';

// ------------------------------------------------------------------ renderer
const canvas = document.getElementById('scene');
const isMobile = isTouchDevice() || Math.min(innerWidth, innerHeight) < 560;
const ui = new UI({
  begin: () => { audio.init(); applyAudioSettings(); audio.ui(); toMenu(); },
  // the route you're already on, picked from the routes over it: back to it as it was
  pick: (id) => { audio.init(); audio.ui(); if (G.picking && id === G.def?.id) backToClimb(); else loadRoute(id); },
  pause: () => pause(),
  resume: () => resume(),
  restart: () => { audio.ui(); loadRoute(G.def.id); },
  routes: () => { audio.ui(); openRoutes(); },
  home: () => { audio.ui(); if (G.picking) backToClimb(); else toTitle(); },
  next: () => { const n = nextRoute(G.def.id); audio.ui(); if (n) loadRoute(n.id); else toMenu(); },
  chalk: () => doChalk(),
  look: (l) => { store.data.look = l; store.save(); ui.setSettings(store.data); audio.ui(); if (G.def) loadRoute(G.def.id, { preview: false, keepState: true }); },
  setting: (k, v) => { store.data[k] = v; store.save(); applyAudioSettings(); },
  selectLimb: (l) => { if (G.state === 'climb') { selectLimb(G.selected === l ? null : l); audio.ui(); } },
  pods: () => togglePods(),
  song: (d) => { audio.init(); audio.ui(); if (d === 0) player.toggle(); else player.step(d); },
  tipsAgain: () => { store.data.tut = 0; store.save(); audio.ui(); },
  tap: () => audio.ui(),
});
ui.setSettings(store.data);

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  ui.fatal('Stillpoint needs WebGL, which isn’t available in this browser.');
  throw e;
}
// Sharpness is capped twice: by pixel ratio, and by the pixels drawn in all.
// A big tablet screen at full ratio is more than its graphics memory allows
// for, and the browser drops the page when it runs out.
const PIXEL_BUDGET = isMobile ? 3.2e6 : 6e6;
const maxPR = Math.min(window.devicePixelRatio || 1, 2);
let pixelRatio = isMobile ? Math.min(maxPR, 1.75) : maxPR; // lowered further if frames run slow
function applyPixelRatio() {
  const fit = Math.sqrt(PIXEL_BUDGET / (innerWidth * innerHeight));
  renderer.setPixelRatio(Math.max(Math.min(1, pixelRatio), Math.min(pixelRatio, fit)));
}
applyPixelRatio();
renderer.setSize(innerWidth, innerHeight, false);

// The system can take the graphics memory back (most often on a tablet, when
// you switch apps or lock the screen). The scene can't be drawn until it's
// returned, and then it's simplest to start again where you were.
let contextLost = false;
canvas.addEventListener('webglcontextlost', () => {
  contextLost = true;
  // if it isn't given back soon, offer to start again
  setTimeout(() => { if (contextLost) ui.lost(() => location.reload()); }, 1500);
});
canvas.addEventListener('webglcontextrestored', () => location.reload());

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 9000);
const pipeline = new Pipeline(renderer, scene, camera, { quality: params.get('q') || (isMobile ? 'low' : 'high') });
const hemi = new THREE.HemisphereLight('#ffffff', '#888888', 1);
scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2);
sun.castShadow = true;
sun.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
sun.shadow.bias = -0.0003;
sun.shadow.normalBias = 0.025;
sun.shadow.radius = 4;
const SC = sun.shadow.camera;
SC.near = 1; SC.far = 60;
scene.add(sun, sun.target);
const sunDir = new THREE.Vector3(0, 1, 0);

const audio = new SoundScape();
function applyAudioSettings() {
  audio.setSound(store.data.sound);
  audio.setMusic(store.data.music);
}
audio.sound = store.data.sound;
audio.music = store.data.music;

// The climber's own music: earbuds in, the world goes quiet and the playlist
// plays. Only offered when there are songs in music/.
const player = new MusicPlayer(audio, () => showPods());
player.i = store.data.track || 0;
player.load().then((n) => { if (player.i >= n) player.i = 0; });
function showPods() {
  ui.setPods({ available: player.available, on: G.pods, playing: player.playing, title: player.title });
  if (player.available && store.data.track !== player.i) { store.data.track = player.i; store.save(); }
}
function togglePods() {
  if (!player.available || G.podsPending) return;
  audio.init();
  applyAudioSettings();
  G.pods = !G.pods;
  // the song has to start inside this tap; it stays silent until the buds are in
  if (G.pods && player.wanted) player.play({ silent: true });
  const C = G.C;
  if (G.state === 'climb' && C && C.pods(G.selected && isHand(G.selected) ? G.selected : null)) {
    G.podsPending = true; // a hand goes up to the ear first
    selectLimb(null);
  } else podsSeated();
  showPods();
}
// the moment the buds go in (or come out)
function podsSeated() {
  G.podsPending = false;
  G.model?.setPods(G.pods);
  audio.podClick(G.pods);
  audio.setPods(G.pods);
  if (G.pods) player.fadeIn(); else player.pause();
  showPods();
}
// leaving the wall: the music waits, and the world sounds as it is
function holdMusic() {
  if (G.podsPending) podsSeated();
  if (player.playing) player.pause();
  audio.setPods(false);
}

// ------------------------------------------------------------------ world
const walls = { gym: makeGymWall(7), crag: makeCragWall(31), canyon: makeCanyonWall(53) };
const envs = {};
const fxRoot = new THREE.Group();
fxRoot.userData.noAO = true;
scene.add(fxRoot);
const chalkFX = new ChalkFX(fxRoot);
const rings = new Rings(fxRoot);

function ensureEnv(loc) {
  if (envs[loc]) return envs[loc];
  const wall = walls[loc];
  const E = (loc === 'gym' ? buildGym : loc === 'crag' ? buildCrag : buildCanyon)(wall);
  E.loc = loc;
  const lightDir = E.env.sun.dir;
  if (loc === 'gym') {
    const sets = [{ holds: ROUTE_DATA.decor.gym, colorOf: (h) => PALETTE[h.color], chalk: 0.4, seed: 5, haze: 0.25 }];
    for (const def of ROUTES.filter((r) => r.loc === 'gym')) {
      const d = ROUTE_DATA.routes[def.id];
      sets.push({ holds: d.holds, colorOf: () => PALETTE[def.color], chalk: 0.6, seed: def.seed, haze: 0.5, tape: PALETTE[def.color], top: d.holds[d.top] });
    }
    const npc = ROUTE_DATA.npc;
    sets.push({ holds: npc.holds, colorOf: () => PALETTE.moss, chalk: 0.55, seed: 77, haze: 0.45, tape: PALETTE.moss, top: npc.holds[npc.top] });
    for (const s of sets) {
      E.group.add(buildHoldsMesh(s.holds, s));
      E.group.add(buildHoldDecals(s.holds, { lightDir, chalk: s.haze, seed: s.seed }));
      if (s.tape) E.group.add(buildTape(s.holds, s.tape));
      if (s.top) E.group.add(buildAutoBelay(s.top.x, wall.top - 0.3, wall.z(s.top.x, wall.top - 0.3)));
    }
    E.people = makeGymPeople(E, wall);
  } else {
    E.group.add(buildHoldsMesh(ROUTE_DATA.decor[loc], { colorOf: E.rockColor, rock: true, chalk: 0, seed: 6, material: E.rockMaterial }));
    for (const def of ROUTES.filter((r) => r.loc === loc)) {
      const d = ROUTE_DATA.routes[def.id];
      E.group.add(buildHoldsMesh(d.holds, { colorOf: E.rockColor, rock: true, chalk: 0.7, seed: def.seed, material: E.rockMaterial }));
      E.group.add(buildHoldDecals(d.holds, { lightDir, chalk: 0.6, shadow: 0.2, seed: def.seed }));
      E.group.add(buildAnchor(wall, d.holds[d.top]));
    }
  }
  E.group.visible = false;
  scene.add(E.group);
  envs[loc] = E;
  return E;
}

// Two bolts and rings above the last hold of an outdoor route.
function anchorPoint(wall, top) {
  const ax = top.x + 0.12, ay = top.y + 0.75;
  return new THREE.Vector3(ax, ay, wall.z(ax, ay));
}
function buildAnchor(wall, top) {
  const g = new THREE.Group();
  const a = anchorPoint(wall, top);
  const mat = new THREE.MeshStandardMaterial({ color: '#8d8f91', roughness: 0.45, metalness: 0.7 });
  for (const dx of [-0.12, 0.12]) {
    const n = wall.normal(a.x + dx, a.y);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.006, 8, 18), mat);
    ring.position.set(a.x + dx, a.y, wall.z(a.x + dx, a.y) + 0.02);
    ring.lookAt(ring.position.clone().add(new THREE.Vector3(n.x, n.y, n.z)));
    ring.castShadow = true;
    g.add(ring);
  }
  return g;
}

function showEnv(loc) {
  const E = ensureEnv(loc);
  for (const k in envs) envs[k].group.visible = k === loc;
  const env = E.env;
  scene.background = new THREE.Color(env.background);
  scene.fog = env.fog ? new THREE.Fog(env.fog.color, env.fog.near, env.fog.far) : new THREE.FogExp2(env.fogExp.color, env.fogExp.density);
  hemi.color.set(env.hemi.sky);
  hemi.groundColor.set(env.hemi.ground);
  hemi.intensity = env.hemi.intensity;
  sun.color.set(env.sun.color);
  sun.intensity = env.sun.intensity;
  sun.shadow.radius = env.sun.radius ?? 4;
  sunDir.copy(env.sun.dir);
  renderer.toneMappingExposure = env.exposure;
  // light the scene with its own surroundings
  if (!E.envMap) {
    scene.environment = null;
    sun.position.copy(E.probe).addScaledVector(sunDir, 25);
    sun.target.position.copy(E.probe);
    sun.target.updateMatrixWorld();
    E.envMap = captureEnvironment(renderer, scene, E.probe, { hide: [fxRoot, ...(G.model ? [G.model.group] : []), ...(E.hideInProbe || [])] });
  }
  scene.environment = E.envMap;
  scene.environmentIntensity = env.envIntensity;
  audio.setEnv(loc);
  G.E = E;
  return E;
}

// background people: a regular climbing up and down, someone stretching
function makeGymPeople(E, wall) {
  const data = ROUTE_DATA.npc;
  const model = new ClimberModel('c');
  E.group.add(model.group);
  const C = new ClimberController({ wall, holds: data.holds, dims: makeDims(LOOKS.c.scale), model, start: data.start, topId: data.top, npc: true });
  const strap = new Strand(E.group, { color: '#6f7d86', flat: true });
  const top = data.holds[data.top];
  const strapTop = new THREE.Vector3(top.x, wall.top - 0.52, wall.z(top.x, wall.top - 0.3) + 0.13);
  const drv = { i: 0, dir: 1, wait: 2.5, prev: [] };

  const sitter = new ClimberModel('d');
  E.group.add(sitter.group);
  const sp = {
    pelvis: new THREE.Vector3(-8.9, 0.12, 4.3), pelvisUp: new THREE.Vector3(0, 0.96, -0.28), chestUp: new THREE.Vector3(0, 0.8, -0.6),
    back: new THREE.Vector3(0, 0.3, 1), twist: 0, breath: 0, look: new THREE.Vector3(-8.9, 0.1, 3.2),
    hands: [-1, 1].map((s) => ({ p: new THREE.Vector3(-8.9 + s * 0.11, 0.2, 3.55), n: new THREE.Vector3(0, 1, 0), attached: false })),
    feet: [-1, 1].map((s) => ({ toe: new THREE.Vector3(-8.9 + s * 0.13, 0.2, 3.38), ankle: new THREE.Vector3(-8.9 + s * 0.12, 0.07, 3.5), n: new THREE.Vector3(0, 0, 1), attached: true })),
    kneePole: new THREE.Vector3(0.25, 1, 0.1), elbowPole: new THREE.Vector3(0.7, -0.6, 0.2),
  };
  let t = 0;
  return {
    update(dt) {
      t += dt;
      C.update(dt);
      model.update(C.pose, dt);
      model.tieIn(strap._tmp || (strap._tmp = new THREE.Vector3()));
      strap.set(strap._tmp, strapTop);
      if (!C.isBusy()) {
        drv.wait -= dt;
        if (drv.wait <= 0) {
          if (drv.dir > 0) {
            if (drv.i < data.beta.length) {
              const [l, h] = data.beta[drv.i];
              drv.prev[drv.i] = C.assign[l];
              C.forceMove(l, h);
              drv.i++;
              drv.wait = 0.7 + Math.random() * 1.6;
            } else { drv.dir = -1; drv.wait = 7; }
          } else if (drv.i > 0) {
            drv.i--;
            const [l] = data.beta[drv.i];
            C.forceMove(l, drv.prev[drv.i]);
            drv.wait = 0.6 + Math.random() * 1.2;
          } else { drv.dir = 1; drv.wait = 9; }
        }
      }
      // slow seated forward fold
      const k = (Math.sin(t * 0.35) * 0.5 + 0.5);
      sp.chestUp.set(0, 0.85 - k * 0.3, -0.5 - k * 0.45).normalize();
      for (const [i, s] of [[0, -1], [1, 1]]) sp.hands[i].p.set(-8.9 + s * 0.12, 0.24 + (1 - k) * 0.12, 3.75 - k * 0.3);
      sp.breath += dt * 1.3;
      sitter.update(sp, dt);
    },
  };
}

// ------------------------------------------------------------------ game state
const G = {
  state: 'boot', def: null, data: null, wall: null, E: null, C: null, model: null, modelLook: null,
  timer: 0, selected: null, hover: null, previewT: 0, doneT: 0, strand: null, strand2: null, ticks: null, tutStep: 0,
  pods: false, podsPending: false,
  picking: false, // the routes are open over a climb that's still going
};
const camState = {
  pos: new THREE.Vector3(0, 2.5, 9), look: new THREE.Vector3(0, 2, 0), zoom: 1,
  off: new THREE.Vector2(), offHold: 0, t: 0,
};

function ensureModel(look) {
  if (G.model && G.modelLook === look) return G.model;
  if (G.model) G.model.group.parent?.remove(G.model.group);
  G.model = new ClimberModel(look);
  G.modelLook = look;
  scene.add(G.model.group);
  return G.model;
}

function loadRoute(id, { preview = true, keepState = false, hist = true } = {}) {
  const def = routeById(id) || ROUTES[0];
  const data = ROUTE_DATA.routes[def.id];
  const E = showEnv(def.loc);
  const wall = walls[def.loc];
  G.def = def; G.data = data; G.wall = wall;
  const look = store.data.look;
  if (G.podsPending) podsSeated();
  const model = ensureModel(look);
  model.setPods(G.pods);
  G.C = new ClimberController({ wall, holds: data.holds, dims: makeDims(LOOKS[look].scale), model, start: data.start, topId: data.top, pump: def.pump || 1, on: onClimbEvent });
  G.effortAt = -99;
  model.update(G.C.pose, 0.016);
  // rope / strap
  G.strand?.dispose(); G.strand2?.dispose();
  const top = data.holds[data.top];
  if (def.loc === 'gym') {
    G.anchor = new THREE.Vector3(top.x, wall.top - 0.52, wall.z(top.x, wall.top - 0.3) + 0.13);
    G.strand = new Strand(scene, { color: '#6f7d86', flat: true });
    G.strand2 = null;
  } else {
    const ap = anchorPoint(wall, top);
    const ax = ap.x, ay = ap.y;
    G.anchor = new THREE.Vector3(ax, ay - 0.03, ap.z + 0.05);
    G.strand = new Strand(scene, { color: '#93876f', radius: 0.0055 });
    G.strand2 = new Strand(scene, { color: '#93876f', radius: 0.0055 });
    G.strand2.set(G.anchor.clone().add(new THREE.Vector3(0.05, 0, 0.02)), new THREE.Vector3(ax + 0.55, 0.05, wall.z(ax + 0.55, 0.3) + 0.55));
  }
  G.timer = 0;
  G._ai = 0;
  G.selected = null;
  G.hover = null;
  G.matchHinted = false;
  rings.clear();
  camState.off.set(0, 0);
  camState.zoom = 1;
  ui.setRoute(def);
  ui.clearToast();
  store.data.last = def.id;
  store.save();
  if (keepState && (G.state === 'menu' || G.state === 'title')) return;
  // a new climber chosen with the climb paused (or the routes open over it):
  // that climb starts again from the ground, and waits until you go back to it
  if (keepState && G.state === 'paused') { G.prevState = 'climb'; return; }
  G.picking = false;
  if (hist) mark('climb');
  ui.show(null);
  ui.hud(true);
  // back on the wall with the buds in: the music carries on
  if (G.pods) { audio.setPods(true); if (player.wanted && !player.playing) player.play(); }
  showPods();
  if (preview) { G.state = 'preview'; G.previewT = 0; ui.toast(`${def.name} · ${gradeLevel(def.grade)} ${def.grade}`, 3200); }
  else startClimb();
}

function startClimb() {
  G.state = 'climb';
  ui.hud(true);
  if (store.data.tut < 1) { ui.toast('Tap a hold to reach for it.', 4200); store.data.tut = 1; store.save(); }
}

function toMenu() {
  holdMusic();
  G.picking = false;
  G.state = 'menu';
  ui.buildRouteList(store.data.best);
  ui.hud(false);
  ui.show('menu');
  mark('routes');
}

// A climb that's still going (perhaps paused), not finished or left.
function climbLive() {
  const s = G.state === 'paused' ? G.prevState : G.state;
  return !!G.C && (s === 'climb' || s === 'preview');
}
// The routes from a climb that's still going (the route name in the corner,
// or Routes in the pause menu) open over it. The climb waits as it is, the
// songs carry on, and back, or the same route again, returns to it. Picking
// another route starts that one. Otherwise it's the routes page itself.
function openRoutes() {
  if (G.picking) return;
  if (!climbLive()) { toMenu(); return; }
  if (G.state !== 'paused') G.prevState = G.state;
  G.state = 'paused';
  G.picking = true;
  ui.buildRouteList(store.data.best, G.def.id);
  ui.hud(false);
  ui.show('menu', { over: true });
  mark('pick');
}
function backToClimb() {
  if (!G.picking) return;
  G.picking = false;
  G.state = G.prevState === 'preview' ? 'preview' : 'climb';
  ui.show(null);
  ui.hud(true);
  mark('climb');
  showPods();
}

function toTitle() {
  holdMusic();
  G.picking = false;
  G.state = 'title';
  ui.hud(false);
  ui.show('title');
  mark('title');
}

// ------------------------------------------------------------------ places
// Three places, one inside the next: the start page, the routes, and a climb
// (its pause and finish panels included), and a fourth inside a climb: the
// routes open over it. Each is a step in the browser's history, so the
// phone's back button or an edge swipe walks back out (routes over the climb,
// climb, routes, start, then away), and a reload stays where you were.
// The buttons move through the same history, so the two never disagree.
const DEPTH = { title: 0, routes: 1, climb: 2, pick: 3 };
const placeOf = (state) => (state === 'menu' ? 'routes' : G.picking ? 'pick' : state === 'title' || state === 'boot' ? 'title' : 'climb');
const histAt = () => history.state || { place: 'title' };
function mark(place) {
  try {
    const at = histAt();
    if (at.place === place) return;
    if (DEPTH[place] > DEPTH[at.place]) history.pushState({ place, below: at.place }, '');
    else if (at.below === place) history.back(); // the step below is this place: step back onto it
    else history.replaceState(place === 'title' ? null : { place, below: 'title' }, '');
  } catch (e) { /* no history: buttons still work */ }
}
window.addEventListener('popstate', () => {
  const want = histAt().place;
  if (want === placeOf(G.state)) return; // a button already took us there
  if (ui.sheetOpen) {
    // with a card open, back just closes the card: put the step back and stay
    ui.closeSheet();
    try { history.pushState({ place: placeOf(G.state), below: want }, ''); } catch (e) { /* ignore */ }
    return;
  }
  audio.ui();
  if (want === 'title') toTitle();
  else if (want === 'routes') toMenu();
  else if (want === 'pick') { if (climbLive()) openRoutes(); else loadRoute(store.data.last); }
  else if (G.picking) backToClimb(); // back from the routes over a climb
  else loadRoute(store.data.last); // forward again: start that climb afresh
});

function pause() {
  if (G.state !== 'climb' && G.state !== 'preview' && G.state !== 'topped') return;
  G.prevState = G.state;
  G.state = 'paused';
  ui.setSettings(store.data);
  ui.show('pause');
}
function resume() {
  if (G.picking) { backToClimb(); audio.ui(); return; }
  if (G.state !== 'paused') return;
  G.state = G.prevState || 'climb';
  ui.show(null);
  audio.ui();
}

function selectLimb(l) {
  G.selected = l;
}

function doChalk() {
  if (G.state !== 'climb') return;
  if (!G.C.chalk(G.selected && isHand(G.selected) ? G.selected : null)) return;
  selectLimb(null);
}

// A hard catch (a small or slopey hold, a long reach, tiring hands) now and
// then gets a small effort sound in the climber's voice. Never within eight
// moves of the last one, or of a fall: about one on an easy route, five or
// six on the hardest.
const HARD_HOLD = { crimp: 1, pocket: 0.8, sloper: 0.8, pinch: 0.6, edge: 0.3 };
function effortOnCatch(d) {
  const C = G.C;
  if (!isHand(d.limb) || d.hold == null || d.hold === C.topId) return false;
  const hard = (HARD_HOLD[d.type] || 0) * 0.6 + clamp((d.reach - 1) / 0.2, 0, 1) * 0.5 + clamp((0.7 - C.grip) / 0.3, 0, 1) * 0.6;
  if (hard < 0.5 || C.moves - G.effortAt < 8 || Math.random() > 0.8) return false;
  G.effortAt = C.moves;
  return audio.effort(LOOKS[G.modelLook]?.voice);
}

function onClimbEvent(type, d) {
  const C = G.C;
  switch (type) {
    case 'lift': audio.lift(); break;
    case 'place': {
      const q = { jug: 1, top: 1, edge: 0.6, pinch: 0.5, sloper: 0.3, pocket: 0.5, crimp: 0.2, foot: 0.1 }[d.type] ?? 0.5;
      if (isHand(d.limb)) { audio.handPlace(q); chalkFX.emit(d.pos, 3, 0.5); } else audio.footPlace();
      if (!effortOnCatch(d) && C.moves % 4 === 3 && Math.random() < 0.6) setTimeout(() => audio.breath(true, 0.022), 300);
      tutorialAfterMove(C.moves);
      if (!G.matchHinted && C.topId != null && (C.assign.LH === C.topId) !== (C.assign.RH === C.topId)) {
        G.matchHinted = true;
        ui.toast('Match both hands on the top hold.', 3200);
      }
      break;
    }
    case 'reject': {
      audio.reject();
      const msg = {
        reach: 'Out of reach from here.', high: 'Feet stay below your hands.', step: 'Too high a step from here.',
        occupied: 'That hold is taken.', cross: 'Too crossed up.', nohand: 'Keep one hand on.', low: 'Too low for a hand from here.',
      }[d.reason];
      if (msg) ui.toast(msg, 1800);
      break;
    }
    case 'chalkDip': audio.chalk(); chalkFX.emit(d.pos, 6, 0.8); break;
    case 'chalkDone': chalkFX.emit(d.pos, 3, 0.4); break;
    case 'slip': G.effortAt = C.moves; audio.slip(LOOKS[G.modelLook]?.voice); ui.toast('The rope catches you. Breathe.', 3200); selectLimb(null); if (G.podsPending) podsSeated(); break;
    case 'podsTouch': podsSeated(); break;
    case 'top': finishRoute(); break;
  }
}

function tutorialAfterMove(moves) {
  const s = store.data;
  if (s.tut === 1 && moves >= 3) { ui.toast('To choose a limb yourself, tap a hand or foot first — or the little figure.', 5200); s.tut = 2; store.save(); }
  else if (s.tut === 2 && moves >= 8) { ui.toast('The ring around Chalk is your grip. Big holds and good feet let it recover.', 5200); s.tut = 3; store.save(); }
  else if (s.tut === 3 && moves >= 13) { ui.toast('Tap Chalk to top the ring up before it runs out. Drag to look around.', 5200); s.tut = 4; store.save(); }
  else if (s.tut === 4 && moves >= 19 && player.available) {
    if (!G.pods) ui.toast('Tap the earbuds at the top to put them in and play some songs.', 5200);
    s.tut = 5; store.save();
  }
}

function finishRoute() {
  G.state = 'topped';
  G.doneT = 0;
  audio.top();
  const prev = store.data.best[G.def.id];
  const t = G.timer;
  if (!prev || t < prev) store.data.best[G.def.id] = Math.round(t * 10) / 10;
  store.save();
  G.result = { def: G.def, time: t, moves: G.C.moves, best: prev && prev < t ? prev : null, next: nextRoute(G.def.id) };
  selectLimb(null);
}

// ------------------------------------------------------------------ input
const pointers = new Map();
let gesture = null;
const ndc = new THREE.Vector3();

function toScreen(x, y, z) {
  ndc.set(x, y, z).project(camera);
  return { x: (ndc.x * 0.5 + 0.5) * innerWidth, y: (-ndc.y * 0.5 + 0.5) * innerHeight, front: ndc.z < 1 };
}
function pickHold(sx, sy, radius = 34) {
  if (!G.data) return null;
  let best = null, bd = Infinity;
  const holds = G.data.holds;
  const mpp = metersPerPixel();
  for (let i = 0; i < holds.length; i++) {
    const h = holds[i];
    const p = toScreen(h.x + h.n.x * 0.04, h.y, h.z + h.n.z * 0.04);
    if (!p.front) continue;
    const d = Math.hypot(p.x - sx, p.y - sy);
    const r = Math.max(radius, (h.size * 0.6) / mpp);
    if (d < r && d < bd) { bd = d; best = i; }
  }
  return best;
}
function metersPerPixel() {
  const dist = camState.pos.distanceTo(camState.look);
  return (2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / innerHeight;
}

function onTap(sx, sy) {
  audio.init();
  if (G.state === 'preview') { G.previewT = 99; return; }
  if (G.state !== 'climb') return;
  const C = G.C;
  const id = pickHold(sx, sy);
  if (id == null) { if (G.selected) selectLimb(null); return; }
  const occ = LIMBS.filter((l) => C.assign[l] === id);
  if (G.selected && occ.includes(G.selected)) { selectLimb(null); return; }
  // the finish hold: tapping it with one hand on means "match"
  if (!G.selected && id === C.topId && occ.length === 1 && isHand(occ[0])) {
    const other = occ[0] === 'LH' ? 'RH' : 'LH';
    const r = C.requestMove(other, id);
    if (r.ok || r.queued) return;
  }
  if (!G.selected && occ.length === 1) { selectLimb(occ[0]); audio.ui(); return; }
  if (!G.selected && occ.length === 2) { selectLimb(occ[1]); audio.ui(); return; }
  if (G.selected) {
    const r = C.requestMove(G.selected, id);
    if (r.ok) selectLimb(null);
    else if (r.reason === 'occupied' && occ.length) selectLimb(occ[0]);
    return;
  }
  const best = C.chooseLimb(id);
  if (best) { C.requestMove(best.limb, id, best.r); return; }
  // nothing can reach: show the most natural limb trying
  const h = G.data.holds[id];
  const above = h.y > C.target.y + 0.1;
  const cands = above ? ['LH', 'RH'] : ['LF', 'RF'];
  const limb = cands.sort((a, b) => C.eff[a].p.distanceTo(new THREE.Vector3(h.x, h.y, h.z)) - C.eff[b].p.distanceTo(new THREE.Vector3(h.x, h.y, h.z)))[0];
  const r = C.check(limb, id);
  C.reject(limb, id, ['occupied', 'cross', 'high', 'step', 'low'].includes(r.reason) ? r.reason : 'reach');
}

canvas.addEventListener('pointerdown', (e) => {
  canvas.setPointerCapture?.(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now() });
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    gesture = { kind: 'pinch', d0: Math.hypot(a.x - b.x, a.y - b.y), z0: camState.zoom };
  } else if (pointers.size === 1) gesture = { kind: 'tap' };
});
canvas.addEventListener('pointermove', (e) => {
  const p = pointers.get(e.pointerId);
  if (!p) {
    if (e.pointerType === 'mouse' && G.state === 'climb') G.hover = pickHold(e.clientX, e.clientY, 26);
    return;
  }
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  p.x = e.clientX; p.y = e.clientY;
  if (gesture?.kind === 'pinch' && pointers.size >= 2) {
    const [a, b] = [...pointers.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    camState.zoom = clamp(gesture.z0 * (gesture.d0 / Math.max(10, d)), 0.6, 1.7);
    return;
  }
  if (gesture?.kind === 'tap' && Math.hypot(p.x - p.x0, p.y - p.y0) > 10) gesture.kind = 'drag';
  if (gesture?.kind === 'drag' && (G.state === 'climb' || G.state === 'topped' || G.state === 'paused')) {
    const mpp = metersPerPixel();
    camState.off.x -= dx * mpp;
    camState.off.y += dy * mpp;
    camState.offHold = 1.6;
  }
});
const endPointer = (e) => {
  const p = pointers.get(e.pointerId);
  pointers.delete(e.pointerId);
  if (!p) return;
  if (gesture?.kind === 'tap' && pointers.size === 0 && performance.now() - p.t0 < 650) onTap(e.clientX, e.clientY);
  if (pointers.size === 0) gesture = null;
};
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', (e) => { pointers.delete(e.pointerId); gesture = null; });
canvas.addEventListener('pointerleave', () => { G.hover = null; });
canvas.addEventListener('wheel', (e) => { e.preventDefault(); camState.zoom = clamp(camState.zoom * Math.exp(e.deltaY * 0.0012), 0.6, 1.7); }, { passive: false });
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('gesturestart', (e) => e.preventDefault());

window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  const k = e.key.toLowerCase();
  // Enter or Space on a focused button already presses it
  const onButton = (k === 'enter' || k === ' ') && e.target.closest?.('button, summary, input');
  // a card is open over the screen: Esc closes it, and the game keys wait
  if (ui.sheetOpen) { if (k === 'escape') ui.closeSheet(); return; }
  if (G.state === 'title') {
    if ((k === 'enter' || k === ' ') && !onButton) { e.preventDefault(); ui.h.begin(); }
  } else if (G.state === 'menu') {
    if (k === 'escape') ui.h.home();
  } else if (G.state === 'done') {
    if (k === 'enter' && !onButton) (G.result.next ? ui.h.next : ui.h.routes)();
    else if (k === 'r') ui.h.restart();
    else if (k === 'escape') ui.h.routes();
  } else if (G.state === 'topped') {
    if (k === 'escape' || k === 'p') pause();
  } else if (G.state === 'climb') {
    const map = { q: 'LH', e: 'RH', a: 'LF', d: 'RF', 1: 'LH', 2: 'RH', 3: 'LF', 4: 'RF' };
    if (map[k]) { selectLimb(G.selected === map[k] ? null : map[k]); audio.ui(); }
    if (k === ' ' || k === 'c') { e.preventDefault(); doChalk(); }
    if (k === 'escape' || k === 'p') pause();
    if (k === 'r') loadRoute(G.def.id);
    if (k === 'm') togglePods();
  } else if (G.state === 'paused' && (k === 'escape' || k === 'p')) resume();
  else if (G.state === 'preview' && (k === ' ' || k === 'enter')) G.previewT = 99;
  else if (G.state === 'preview' && (k === 'escape' || k === 'p')) pause();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    audio.suspend();
    if (G.state === 'climb') pause();
    G.musicHeld = player.playing;
    if (player.playing) player.el.pause();
  } else {
    audio.resume();
    if (G.musicHeld && player.playing) player.el.play().catch(() => {});
  }
});
window.addEventListener('resize', onResize);
function onResize() {
  applyPixelRatio();
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  pipeline.resize();
}

// ------------------------------------------------------------------ camera
// A thoughtful observer: it stands a little to one side, moves slowly, and is
// never surprised. Each state is a "shot" (where to look, from how far, from
// what angle); the camera eases between shots with a critically damped spring.
const desiredPos = new THREE.Vector3();
const desiredLook = new THREE.Vector3();
const camVel = { pos: new THREE.Vector3(), look: new THREE.Vector3() };
const _cv = new THREE.Vector3();
function baseDist() {
  // fit about 3.6 m of wall vertically, or 2.7 m across on a narrow screen
  const t = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  return Math.max(3.6 / t, 2.7 / (t * camera.aspect));
}
// Critically damped follow: no overshoot, no snap.
function follow(cur, vel, target, smoothTime, dt) {
  const w = 2 / Math.max(1e-3, smoothTime);
  const x = w * dt, e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  _cv.subVectors(cur, target);
  const tx = (vel.x + w * _cv.x) * dt, ty = (vel.y + w * _cv.y) * dt, tz = (vel.z + w * _cv.z) * dt;
  vel.set((vel.x - w * tx) * e, (vel.y - w * ty) * e, (vel.z - w * tz) * e);
  cur.set(target.x + (_cv.x + tx) * e, target.y + (_cv.y + ty) * e, target.z + (_cv.z + tz) * e);
}
function updateCamera(dt) {
  camState.t += dt;
  const C = G.C, wall = G.wall;
  if (!C) return;
  const gym = G.def.loc === 'gym';
  const portrait = camera.aspect < 0.8;
  const startY = G.data.holds[G.data.start.LH].y - 0.4;
  const topY = G.data.holds[G.data.top].y;
  const side = gym ? (G.def.x > 0 ? -1 : 1) : 1; // stand toward the open side of the room
  let fx = C.body.x, fy = C.body.y + (portrait ? 0.95 : 0.55);
  let dist = baseDist() * camState.zoom, yaw = 0.15 * side, rise = 0.25, smooth = 1.1;
  if (camState.offHold > 0) camState.offHold -= dt;
  else camState.off.multiplyScalar(Math.exp(-dt / 1.4));
  switch (G.state) {
    case 'preview': {
      // read the route from the top down, the way you would from the mat
      const k = easeInOut(clamp(G.previewT / 5.2, 0, 1));
      fx = G.def.x + (C.body.x - G.def.x) * k;
      fy = topY - 0.5 + (fy - (topY - 0.5)) * k;
      dist *= 1.35 - 0.35 * k;
      smooth = 0.6;
      break;
    }
    case 'topped':
    case 'done': {
      const k = easeInOut(clamp(G.doneT / 6, 0, 1));
      fy += ((startY + topY) / 2 + 0.4 - fy) * k;
      dist *= 1 + 1.25 * k;
      yaw += 0.2 * side * k;
      rise += 0.5 * k;
      smooth = 1.8;
      break;
    }
    case 'title':
    case 'menu': {
      // an architect's view: the wall in three-quarter, the room behind it
      const wide = camera.aspect > 1.1;
      fx = C.body.x + (wide ? -side * 1.2 : 0);
      fy = wide ? 2.7 : 2.0;
      dist *= wide ? 1.75 : 1.5;
      yaw = side * (0.52 + Math.sin(camState.t * 0.035) * 0.05);
      rise = -0.6;
      smooth = 2.2;
      break;
    }
    default:
  }
  if (G.state === 'climb' || G.state === 'topped' || G.state === 'paused') {
    camState.off.y = clamp(camState.off.y, startY - 1 - fy, topY + 1.2 - fy);
    camState.off.x = clamp(camState.off.x, -2.2, 2.2);
    fx += camState.off.x;
    fy += camState.off.y;
  }
  const fz = wall.z(clamp(fx, wall.bounds.x0, wall.bounds.x1), clamp(fy, 0.1, wall.top - 0.1));
  desiredLook.set(fx, fy, fz + 0.15);
  desiredPos.set(fx + Math.sin(yaw) * dist, fy + rise, fz + Math.cos(yaw) * dist);
  // stay inside the room / above the ground
  if (gym) {
    desiredPos.x = clamp(desiredPos.x, ROOM.x0 + 0.8, ROOM.x1 - 0.8);
    desiredPos.z = Math.min(desiredPos.z, ROOM.z1 - 0.8);
    desiredPos.y = clamp(desiredPos.y, 0.9, ROOM.eave - 0.6);
  } else desiredPos.y = Math.max(desiredPos.y, 1.0);
  if (G.state !== 'paused') {
    follow(camState.pos, camVel.pos, desiredPos, smooth, dt);
    follow(camState.look, camVel.look, desiredLook, smooth * 0.8, dt);
  }
  camera.position.copy(camState.pos);
  camera.lookAt(camState.look);
  // shadows follow what we're looking at
  sun.target.position.copy(camState.look);
  sun.position.copy(camState.look).addScaledVector(sunDir, 25);
  const ext = G.state === 'climb' || G.state === 'paused' || G.state === 'preview' ? 5.5 : 9;
  if (SC.right !== ext) {
    SC.left = -ext; SC.right = ext; SC.top = ext; SC.bottom = -ext;
    SC.updateProjectionMatrix();
  }
}

// ------------------------------------------------------------------ loop
const clock = new THREE.Timer();
let frameAvg = 16, frames = 0, prAdjustT = 0, firstFrame = true;
const tieIn = new THREE.Vector3();
const wanted = new Map();

function frame() {
  requestAnimationFrame(frame);
  clock.update();
  const rawDt = clock.getDelta();
  const dt = Math.min(rawDt, 1 / 20);
  const C = G.C;
  // the start page is an opaque painting: nothing behind it needs drawing
  if (G.state === 'title' && !firstFrame) { updateCamera(Math.min(rawDt, 1 / 20)); return; }
  const running = G.state !== 'paused';

  if (running && C) {
    if (G.state === 'climb') G.timer += dt;
    if (G.state === 'preview') { G.previewT += dt; if (G.previewT > 5.6) startClimb(); }
    if (G.state === 'topped' || G.state === 'done') {
      G.doneT += dt;
      if (G.state === 'topped' && G.doneT > 3.2) { G.state = 'done'; ui.hud(false); ui.showDone(G.result); }
    }
    C.update(dt);
    G.model.update(C.pose, dt);
    G.model.tieIn(tieIn);
    G.strand?.set(tieIn, G.anchor);
  }
  if (running && G.E) {
    G.E.update(dt, clock.getElapsed());
    G.E.people?.update(dt);
  }
  chalkFX.update(dt);
  audio.update(dt);
  updateCamera(dt);

  // reach hints and selection, as hairline rings that fade
  wanted.clear();
  if (C && G.state === 'climb') {
    if (store.data.hints) {
      const R = C.reachStep(isMobile ? 2.5 : 4, G.selected);
      if (R && !C.isBusy()) for (const [id] of R.map) wanted.set(id, { opacity: G.selected ? 0.5 : 0.3 });
    }
    if (G.hover != null) wanted.set(G.hover, { opacity: 0.75, scale: 1.04 });
    if (G.selected && C.assign[G.selected] != null) wanted.set(C.assign[G.selected], { color: '#d9b25c', opacity: 0.9, scale: 1.12 });
  }
  if (G.data) rings.update(G.data.holds, wanted, dt);

  // HUD
  if (C && (G.state === 'climb' || G.state === 'preview' || G.state === 'topped' || G.state === 'paused')) {
    const B = C.body;
    const attached = {};
    for (const l of LIMBS) attached[l] = C.eff[l].attached;
    ui.updateFigure({ pelvis: { x: B.x, y: B.y }, rig: G.model.figurePose(), attached, selected: G.selected });
    ui.updateProgress(C.progress(), G.timer);
    ui.chalkState({ grip: C.grip, nudge: C.grip < 0.45 && !C.isBusy(), dim: C.isBusy() || C.mode !== 'climb' });
    if (G.state === 'climb' && C.grip < 0.5 && C.gripRateNow < -0.01 && !G.lowWarned) {
      G.lowWarned = true;
      ui.toast('Grip is fading. Find a bigger hold, get your feet on, or chalk up.', 3800);
    }
    if (C.grip > 0.8) G.lowWarned = false;
  }

  // adaptive resolution. A one-off stall (the first frame after loading,
  // a shader compiling) isn't the frame rate, so it counts as 100 ms at most.
  // Resizing the canvas wipes it, so this comes before the frame is drawn:
  // after, the blank canvas would reach the screen as a white flash.
  frames++;
  frameAvg += (Math.min(rawDt * 1000, 100) - frameAvg) * 0.05;
  prAdjustT += rawDt;
  if (prAdjustT > 2.5 && frames > 90) {
    prAdjustT = 0;
    if (frameAvg > 26 && !params.get('q')) {
      if (renderer.getPixelRatio() > 1) { pixelRatio = Math.max(1, renderer.getPixelRatio() - 0.25); applyPixelRatio(); renderer.setSize(innerWidth, innerHeight, false); pipeline.resize(); }
      else if (pipeline.quality === 'high' && frameAvg > 34) pipeline.setQuality('low');
    }
  }

  pipeline.render();
  if (firstFrame) { firstFrame = false; ui.loaded(); }
}

// ------------------------------------------------------------------ boot
function boot() {
  const startId = params.get('route');
  let at = 'title';
  try { at = histAt().place; } catch (e) { /* no history */ }
  if (startId && routeById(startId)) {
    G.state = 'boot';
    loadRoute(startId, { preview: params.get('skip') !== '1' });
  } else if (at === 'climb') { // reloaded mid-climb: that route again, from the ground
    G.state = 'boot';
    loadRoute(store.data.last || '1-1');
  } else if (at === 'pick') { // reloaded with the routes over a climb: the same, the climb from the ground
    G.state = 'boot';
    loadRoute(store.data.last || '1-1', { preview: false, hist: false });
    openRoutes();
  } else if (at === 'routes') {
    G.state = 'title';
    loadRoute(store.data.last || '1-1', { keepState: true });
    toMenu();
  } else {
    // The start page is painted at once; the 3D scene is built behind it
    // once that has reached the screen.
    G.state = 'title';
    ui.show('title');
    ui.hud(false);
    ui.loaded();
    requestAnimationFrame(() => setTimeout(() => {
      try {
        loadRoute(store.data.last || '1-1', { keepState: true });
        start();
      } catch (e) { console.error(e); ui.fatal('Something went wrong starting Stillpoint.'); }
    }, 0));
    return;
  }
  start();
}
function start() {
  // camera starts somewhere sensible
  updateCamera(0);
  camState.pos.copy(desiredPos);
  camState.look.copy(desiredLook);
  frame();
}

// test hooks (used by the automated checks; harmless in play)
window.stillpoint = {
  get state() { return G.state; },
  get C() { return G.C; },
  G, loadRoute, camera, toScreen, camState, renderer, player,
  snapCamera() { updateCamera(0); camState.pos.copy(desiredPos); camState.look.copy(desiredLook); },
  autoStep() {
    const C = G.C;
    if (G.state !== 'climb' || C.isBusy()) return null;
    const i = G._ai || 0;
    if (i >= G.data.beta.length) return null;
    const [l, h] = G.data.beta[i];
    const r = C.requestMove(l, h);
    if (r.ok) G._ai = i + 1;
    return { i, l, h, ok: r.ok, reason: r.reason };
  },
};

try { boot(); } catch (e) { console.error(e); ui.fatal('Something went wrong starting Stillpoint.'); }
