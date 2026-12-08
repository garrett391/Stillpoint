// Stillpoint — entry point: renderer, scene, state machine, input, camera.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { makeGymWall, makeCragWall } from './climb/walls.js';
import { ROUTES, PALETTE, routeById, nextRoute } from './climb/routes-def.js';
import { ROUTE_DATA } from './climb/routes-data.js';
import { makeDims, LIMBS, isHand } from './climb/body.js';
import { ClimberController } from './climb/controller.js';
import { ClimberModel, LOOKS } from './render/character.js';
import { buildHoldsMesh, buildTape, buildTicks } from './render/holds.js';
import { buildGym, buildAutoBelay } from './render/gym.js';
import { buildCrag } from './render/crag.js';
import { ChalkFX, Strand, Rings } from './render/fx.js';
import { SoundScape } from './audio/audio.js';
import { UI } from './ui/ui.js';
import { clamp, damp, easeInOut } from './core/util.js';

// ------------------------------------------------------------------ storage
const KEY = 'stillpoint.v1';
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
const isMobile = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 560;
const ui = new UI({
  begin: () => { audio.init(); applyAudioSettings(); audio.ui(); toMenu(); },
  pick: (id) => { audio.init(); audio.ui(); loadRoute(id); },
  pause: () => pause(),
  resume: () => resume(),
  restart: () => { audio.ui(); loadRoute(G.def.id); },
  routes: () => { audio.ui(); toMenu(); },
  next: () => { audio.ui(); loadRoute(nextRoute(G.def.id).id); },
  chalk: () => doChalk(),
  look: (l) => { store.data.look = l; store.save(); ui.setSettings(store.data); audio.ui(); if (G.def) loadRoute(G.def.id, { preview: false, keepState: true }); },
  setting: (k, v) => { store.data[k] = v; store.save(); applyAudioSettings(); },
  selectLimb: (l) => { if (G.state === 'climb') { selectLimb(G.selected === l ? null : l); audio.ui(); } },
});
ui.setSettings(store.data);

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  ui.fatal('Stillpoint needs WebGL, which isn’t available in this browser.');
  throw e;
}
const maxPR = Math.min(window.devicePixelRatio || 1, 2);
let pixelRatio = isMobile ? Math.min(maxPR, 1.75) : maxPR;
renderer.setPixelRatio(pixelRatio);
renderer.setSize(innerWidth, innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.05, 9000);
{
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
}
const hemi = new THREE.HemisphereLight('#ffffff', '#888888', 1);
scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2);
sun.castShadow = true;
sun.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
sun.shadow.bias = -0.0003;
sun.shadow.normalBias = 0.025;
sun.shadow.radius = 3;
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

// ------------------------------------------------------------------ world
const walls = { gym: makeGymWall(7), crag: makeCragWall(31) };
const envs = {};
const fxRoot = new THREE.Group();
scene.add(fxRoot);
const chalkFX = new ChalkFX(fxRoot);
const rings = new Rings(fxRoot);

function ensureEnv(loc) {
  if (envs[loc]) return envs[loc];
  const wall = walls[loc];
  const E = loc === 'gym' ? buildGym(wall) : buildCrag(wall);
  E.loc = loc;
  E.camOff = loc === 'gym' ? 0.75 : 2.1;
  if (loc === 'gym') {
    E.group.add(buildHoldsMesh(ROUTE_DATA.decor.gym, { colorOf: (h) => PALETTE[h.color], chalk: 0.45, seed: 5 }));
    for (const def of ROUTES.filter((r) => r.loc === 'gym')) {
      const d = ROUTE_DATA.routes[def.id];
      E.group.add(buildHoldsMesh(d.holds, { colorOf: () => PALETTE[def.color], chalk: 0.65, seed: def.seed }));
      E.group.add(buildTape(d.holds, PALETTE[def.color]));
      const top = d.holds[d.top];
      E.group.add(buildAutoBelay(top.x, wall.top - 0.3, wall.z(top.x, wall.top - 0.3)));
    }
    const npcData = ROUTE_DATA.npc;
    E.group.add(buildHoldsMesh(npcData.holds, { colorOf: () => PALETTE.moss, chalk: 0.6, seed: 77 }));
    E.group.add(buildTape(npcData.holds, PALETTE.moss));
    const nt = npcData.holds[npcData.top];
    E.group.add(buildAutoBelay(nt.x, wall.top - 0.3, wall.z(nt.x, wall.top - 0.3)));
    E.people = makeGymPeople(E, wall);
  } else {
    E.group.add(buildHoldsMesh(ROUTE_DATA.decor.crag, { colorOf: () => '#928c83', rock: true, chalk: 0.0, seed: 6 }));
    for (const def of ROUTES.filter((r) => r.loc === 'crag')) {
      const d = ROUTE_DATA.routes[def.id];
      E.group.add(buildHoldsMesh(d.holds, { colorOf: () => '#a6987f', rock: true, chalk: 0.55, seed: def.seed }));
      // anchor bolts
      const top = d.holds[d.top];
      const ax = top.x + 0.12, ay = top.y + 0.75;
      const n = walls.crag.normal(ax, ay);
      for (const dx of [-0.12, 0.12]) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.007, 6, 14), new THREE.MeshStandardMaterial({ color: '#8d8f91', roughness: 0.5, metalness: 0.4 }));
        ring.position.set(ax + dx, ay, walls.crag.z(ax + dx, ay) + 0.02);
        ring.lookAt(ring.position.clone().add(new THREE.Vector3(n.x, n.y, n.z)));
        E.group.add(ring);
      }
    }
  }
  E.group.visible = false;
  scene.add(E.group);
  envs[loc] = E;
  return E;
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
  sunDir.copy(env.sun.dir);
  scene.environmentIntensity = env.envIntensity;
  renderer.toneMappingExposure = env.exposure;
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

function loadRoute(id, { preview = true, keepState = false } = {}) {
  const def = routeById(id) || ROUTES[0];
  const data = ROUTE_DATA.routes[def.id];
  const E = showEnv(def.loc);
  const wall = walls[def.loc];
  G.def = def; G.data = data; G.wall = wall;
  const look = store.data.look;
  const model = ensureModel(look);
  G.C = new ClimberController({ wall, holds: data.holds, dims: makeDims(LOOKS[look].scale), model, start: data.start, topId: data.top, pump: def.pump || 1, on: onClimbEvent });
  model.update(G.C.pose, 0.016);
  // rope / strap
  G.strand?.dispose(); G.strand2?.dispose();
  const top = data.holds[data.top];
  if (def.loc === 'gym') {
    G.anchor = new THREE.Vector3(top.x, wall.top - 0.52, wall.z(top.x, wall.top - 0.3) + 0.13);
    G.strand = new Strand(scene, { color: '#6f7d86', flat: true });
    G.strand2 = null;
  } else {
    const ax = top.x + 0.12, ay = top.y + 0.75;
    G.anchor = new THREE.Vector3(ax, ay - 0.03, wall.z(ax, ay) + 0.05);
    G.strand = new Strand(scene, { color: '#93876f', radius: 0.0055 });
    G.strand2 = new Strand(scene, { color: '#93876f', radius: 0.0055 });
    G.strand2.set(G.anchor.clone().add(new THREE.Vector3(0.05, 0, 0.02)), new THREE.Vector3(ax + 0.55, 0.05, wall.z(ax + 0.55, 0.3) + 0.55));
  }
  if (G.ticks) { G.ticks.parent?.remove(G.ticks); G.ticks = null; }
  if (def.loc === 'crag') { G.ticks = buildTicks(data.holds); E.group.add(G.ticks); }
  G.timer = 0;
  G._ai = 0;
  G.selected = null;
  G.hover = null;
  G.matchHinted = false;
  camState.off.set(0, 0);
  camState.zoom = 1;
  ui.setRoute(def);
  ui.clearToast();
  store.data.last = def.id;
  store.save();
  if (keepState && (G.state === 'menu' || G.state === 'title')) return;
  ui.show(null);
  ui.hud(true);
  if (preview) { G.state = 'preview'; G.previewT = 0; ui.toast(`${def.name} · ${def.grade}`, 3200); }
  else startClimb();
}

function startClimb() {
  G.state = 'climb';
  ui.hud(true);
  if (store.data.tut < 1) { ui.toast('Tap a hold to reach for it.', 4200); store.data.tut = 1; store.save(); }
}

function toMenu() {
  G.state = 'menu';
  ui.buildRouteList(store.data.best);
  ui.hud(false);
  ui.show('menu');
}

function pause() {
  if (G.state !== 'climb' && G.state !== 'preview') return;
  G.prevState = G.state;
  G.state = 'paused';
  ui.setSettings(store.data);
  ui.show('pause');
}
function resume() {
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

function onClimbEvent(type, d) {
  const C = G.C;
  switch (type) {
    case 'lift': audio.lift(); break;
    case 'place': {
      const q = { jug: 1, top: 1, edge: 0.6, pinch: 0.5, sloper: 0.3, pocket: 0.5, crimp: 0.2, foot: 0.1 }[d.type] ?? 0.5;
      if (isHand(d.limb)) { audio.handPlace(q); chalkFX.emit(d.pos, 3, 0.5); } else audio.footPlace();
      if (C.moves % 4 === 3 && Math.random() < 0.6) setTimeout(() => audio.breath(true, 0.022), 300);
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
        reach: 'Out of reach from here.', high: 'Feet stay below your hands.', occupied: 'That hold is taken.',
        cross: 'Too crossed up.', nohand: 'Keep one hand on.',
      }[d.reason];
      if (msg) ui.toast(msg, 1800);
      break;
    }
    case 'chalkDip': audio.chalk(); chalkFX.emit(d.pos, 6, 0.8); break;
    case 'chalkDone': chalkFX.emit(d.pos, 3, 0.4); break;
    case 'slip': audio.slip(); ui.toast('The rope catches you. Breathe.', 3200); selectLimb(null); break;
    case 'top': finishRoute(); break;
  }
}

function tutorialAfterMove(moves) {
  const s = store.data;
  if (s.tut === 1 && moves >= 3) { ui.toast('To choose a limb yourself, tap a hand or foot first — or the little figure.', 5200); s.tut = 2; store.save(); }
  else if (s.tut === 2 && moves >= 8) { ui.toast('The ring is your grip. Big holds and good feet let it recover.', 5200); s.tut = 3; store.save(); }
  else if (s.tut === 3 && moves >= 13) { ui.toast('Chalk up when it runs low. Drag to look around.', 5200); s.tut = 4; store.save(); }
}

function finishRoute() {
  G.state = 'topped';
  G.doneT = 0;
  audio.top();
  const prev = store.data.best[G.def.id];
  const t = G.timer;
  if (!prev || t < prev) store.data.best[G.def.id] = Math.round(t * 10) / 10;
  store.save();
  G.result = { def: G.def, time: t, moves: G.C.moves, slips: G.C.slips, best: store.data.best[G.def.id] };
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
  C.reject(limb, id, r.reason === 'occupied' || r.reason === 'cross' || r.reason === 'high' ? r.reason : 'reach');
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
  if (G.state === 'climb') {
    const map = { q: 'LH', e: 'RH', a: 'LF', d: 'RF', 1: 'LH', 2: 'RH', 3: 'LF', 4: 'RF' };
    if (map[k]) { selectLimb(G.selected === map[k] ? null : map[k]); audio.ui(); }
    if (k === ' ' || k === 'c') { e.preventDefault(); doChalk(); }
    if (k === 'escape' || k === 'p') pause();
    if (k === 'r') loadRoute(G.def.id);
  } else if (G.state === 'paused' && (k === 'escape' || k === 'p')) resume();
  else if (G.state === 'preview' && (k === ' ' || k === 'enter')) G.previewT = 99;
  else if (G.state === 'preview' && (k === 'escape' || k === 'p')) pause();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) { audio.suspend(); if (G.state === 'climb') pause(); } else audio.resume();
});
window.addEventListener('resize', onResize);
function onResize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}

// ------------------------------------------------------------------ camera
const tmpV = new THREE.Vector3();
const desiredPos = new THREE.Vector3();
const desiredLook = new THREE.Vector3();
function baseDist() {
  const t = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  return Math.max(3.5 / t, 2.7 / (t * camera.aspect));
}
function updateCamera(dt) {
  camState.t += dt;
  const C = G.C, wall = G.wall;
  if (!C) return;
  const E = G.E;
  let fx, fy, dist = baseDist() * camState.zoom, off = E.camOff, up = 0.35, tau = 0.9, tauL = 0.55;
  const startY = G.data.holds[G.data.start.LH].y - 0.4;
  const topY = G.data.holds[G.data.top].y;
  if (camState.offHold > 0) camState.offHold -= dt;
  else camState.off.multiplyScalar(1 - damp(dt, 1.1));
  switch (G.state) {
    case 'preview': {
      const k = easeInOut(clamp(G.previewT / 4.2, 0, 1));
      fx = G.def.x + (C.body.x - G.def.x) * k;
      fy = topY - 0.6 + (C.body.y + (camera.aspect < 0.8 ? 0.95 : 0.5) - (topY - 0.6)) * k;
      dist *= 1.3 - 0.3 * k;
      tau = 0.35; tauL = 0.3;
      break;
    }
    case 'topped':
    case 'done': {
      const k = easeInOut(clamp(G.doneT / 3.5, 0, 1));
      fx = C.body.x;
      fy = C.body.y + 0.3 + (((startY + topY) / 2 + 0.6) - (C.body.y + 0.3)) * k;
      dist *= 1 + 1.15 * k;
      off *= 1 + 0.8 * k;
      tau = 1.6; tauL = 1.3;
      break;
    }
    case 'title':
    case 'menu': {
      const wide = camera.aspect > 1.1;
      fx = C.body.x + (wide ? -1.5 : 0) + Math.sin(camState.t * 0.05) * 0.4;
      fy = wide ? 2.4 : 1.3;
      dist *= 1.55;
      off = E.camOff + Math.sin(camState.t * 0.04) * 1.8;
      up = 0.6;
      tau = 1.4; tauL = 1.2;
      break;
    }
    default: {
      fx = C.body.x;
      fy = C.body.y + (camera.aspect < 0.8 ? 0.95 : 0.5);
    }
  }
  if (G.state === 'climb' || G.state === 'topped' || G.state === 'paused') {
    camState.off.y = clamp(camState.off.y, startY - 1 - fy, topY + 1.2 - fy);
    camState.off.x = clamp(camState.off.x, -2.2, 2.2);
    fx += camState.off.x;
    fy += camState.off.y;
  }
  const fz = wall.z(clamp(fx, wall.bounds.x0, wall.bounds.x1), clamp(fy, 0.1, wall.top - 0.1));
  desiredLook.set(fx, fy, fz + 0.15);
  desiredPos.set(fx + off * (dist / 5), fy + up, fz + dist);
  if (G.state !== 'paused') {
    camState.pos.lerp(desiredPos, damp(dt, tau));
    camState.look.lerp(desiredLook, damp(dt, tauL));
  }
  camera.position.copy(camState.pos);
  camera.lookAt(camState.look);
  // shadows follow what we're looking at
  sun.target.position.copy(camState.look);
  sun.position.copy(camState.look).addScaledVector(sunDir, 25);
  const ext = G.state === 'title' || G.state === 'menu' || G.state === 'done' || G.state === 'topped' ? 8 : 5.5;
  if (SC.right !== ext) {
    SC.left = -ext; SC.right = ext; SC.top = ext; SC.bottom = -ext;
    SC.updateProjectionMatrix();
  }
}

// ------------------------------------------------------------------ loop
const clock = new THREE.Timer();
let frameAvg = 16, frames = 0, prAdjustT = 0, firstFrame = true;
const tieIn = new THREE.Vector3();

function frame() {
  requestAnimationFrame(frame);
  clock.update();
  const rawDt = clock.getDelta();
  const dt = Math.min(rawDt, 1 / 20);
  const C = G.C;
  const running = G.state !== 'paused';

  if (running && C) {
    if (G.state === 'climb') G.timer += dt;
    if (G.state === 'preview') { G.previewT += dt; if (G.previewT > 4.6) startClimb(); }
    if (G.state === 'topped' || G.state === 'done') {
      G.doneT += dt;
      if (G.state === 'topped' && G.doneT > 2.4) { G.state = 'done'; ui.hud(false); ui.showDone(G.result); }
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

  // hints and selection rings
  rings.begin();
  if (C && G.state === 'climb') {
    if (store.data.hints) {
      const R = C.reachStep(isMobile ? 2.5 : 4, G.selected);
      if (R && !C.isBusy()) for (const [id] of R.map) rings.add(G.data.holds[id], { opacity: G.selected ? 0.75 : 0.5 });
    }
    if (G.selected && C.assign[G.selected] != null) rings.add(G.data.holds[C.assign[G.selected]], { color: '#d6a43e', opacity: 0.95, scale: 1.15 });
    if (G.hover != null) rings.add(G.data.holds[G.hover], { opacity: 0.95, scale: 1.05 });
  }
  rings.end();

  // HUD
  if (C && (G.state === 'climb' || G.state === 'preview' || G.state === 'topped' || G.state === 'paused')) {
    const B = C.body;
    const ends = {};
    for (const l of LIMBS) ends[l] = { x: C.eff[l].p.x, y: C.eff[l].p.y, attached: C.eff[l].attached };
    ui.updateFigure({ pelvis: { x: B.x, y: B.y }, th: B.th, ends, selected: G.selected, grip: C.grip, dims: C.dims });
    ui.updateProgress(C.progress(), G.timer);
    ui.chalkState(C.grip < 0.45 && !C.isBusy(), C.isBusy() || C.mode !== 'climb');
    if (G.state === 'climb' && C.grip < 0.5 && C.gripRateNow < -0.01 && !G.lowWarned) {
      G.lowWarned = true;
      ui.toast('Grip is fading. Find a bigger hold, get your feet on, or chalk up.', 3800);
    }
    if (C.grip > 0.8) G.lowWarned = false;
  }

  renderer.render(scene, camera);
  if (firstFrame) { firstFrame = false; ui.loaded(); }

  // adaptive resolution
  frames++;
  frameAvg += (rawDt * 1000 - frameAvg) * 0.05;
  prAdjustT += rawDt;
  if (prAdjustT > 2.5 && frames > 90) {
    prAdjustT = 0;
    if (frameAvg > 26 && pixelRatio > 1) { pixelRatio = Math.max(1, pixelRatio - 0.25); renderer.setPixelRatio(pixelRatio); renderer.setSize(innerWidth, innerHeight, false); }
  }
}

// ------------------------------------------------------------------ boot
function boot() {
  const startId = params.get('route');
  if (startId && routeById(startId)) {
    G.state = 'boot';
    loadRoute(startId, { preview: params.get('skip') !== '1' });
  } else {
    G.state = 'title';
    loadRoute(store.data.last || '1-1', { keepState: true });
    ui.show('title');
    ui.hud(false);
  }
  // camera starts somewhere sensible
  const C = G.C;
  camState.pos.set(C.body.x + 2, 3, G.wall.z(C.body.x, 2) + baseDist() * 1.6);
  camState.look.set(C.body.x, 2.4, 0);
  frame();
}

// test hooks (used by the automated checks; harmless in play)
window.stillpoint = {
  get state() { return G.state; },
  get C() { return G.C; },
  G, loadRoute, camera, toScreen, camState, renderer,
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
