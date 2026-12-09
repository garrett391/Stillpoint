// Motion check: replays climbs without the game around them and measures how
// the body moves, so a knee that whips round or a pose that settles badly
// shows up as a number. Build: npm run preview, then open
// tools/preview/motion.html and call motion.run(...) or motion.strip(...)
// from the console (tools/motion-check.mjs does this for every route).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ClimberModel, LOOKS } from '../../src/render/character.js';
import { ClimberController } from '../../src/climb/controller.js';
import { makeDims, LIMBS } from '../../src/climb/body.js';
import { makeGymWall, makeCragWall, makeCanyonWall } from '../../src/climb/walls.js';
import { ROUTES } from '../../src/climb/routes-def.js';
import { ROUTE_DATA } from '../../src/climb/routes-data.js';
import { mulberry32 } from '../../src/core/util.js';

const walls = { gym: makeGymWall(7), crag: makeCragWall(31), canyon: makeCanyonWall(53) };
const models = {};
const DT = 1 / 60;
const JOINTS = ['kneeL', 'kneeR', 'elbowL', 'elbowR'];

function setup({ route = '1-1', look = 'a', seed = 1, mode = 'beta' }) {
  const def = ROUTES.find((r) => r.id === route);
  const data = ROUTE_DATA.routes[route];
  const wall = walls[def.loc];
  const model = models[look] || (models[look] = new ClimberModel(look));
  for (const b of model._bend) b.live = false;
  const C = new ClimberController({ wall, holds: data.holds, dims: makeDims(LOOKS[look].scale), model, start: data.start, topId: data.top, pump: def.pump || 1 });
  model.update(C.pose, DT);
  const rnd = mulberry32(seed * 7919 + 13);
  let bi = 0, wait = 0.4, t = 0, done = false, idle = 0;
  const log = [];
  function act() {
    if (mode === 'beta') {
      if (bi >= data.beta.length) { done = true; return; }
      const [l, h] = data.beta[bi];
      const r = C.requestMove(l, h);
      if (r.ok) { bi++; log.push({ t, l, h }); } else { log.push({ t, l, h, fail: r.reason }); bi++; }
      return;
    }
    // the way a player climbs: tap a hold nearby, and the game picks the limb
    if (rnd() < 0.06) { if (C.chalk()) log.push({ t, chalk: 1 }); return; }
    const px = C.target.x, py = C.target.y, cands = [];
    data.holds.forEach((h, id) => {
      if (Math.hypot(h.x - px, h.y - (py + 0.3)) > 1.6) return;
      const best = C.chooseLimb(id);
      if (best) cands.push({ id, best, w: 1 + Math.max(0, h.y - py) * (mode === 'wander' ? 0 : 1.5) });
    });
    if (!cands.length) { done = true; return; }
    let tot = 0; for (const c of cands) tot += c.w;
    let r = rnd() * tot, pick = cands[0];
    for (const c of cands) { r -= c.w; if (r <= 0) { pick = c; break; } }
    C.requestMove(pick.best.limb, pick.id, pick.best.r);
    log.push({ t, l: pick.best.limb, h: pick.id });
  }
  function step() {
    if (C.mode === 'top') done = true;
    if (!C.isBusy()) {
      idle += DT;
      if (idle >= wait) { act(); idle = 0; wait = rnd() < 0.3 ? 0.02 : 0.15 + rnd() * 1.3; }
    } else idle = 0;
    C.update(DT);
    model.update(C.pose, DT);
    t += DT;
  }
  return { C, model, wall, data, step, log, get t() { return t; }, get done() { return done; } };
}

const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _r = new THREE.Vector3();
// the joint's turn about its limb's line, measured from "straight off the wall"
function swingOf(root, mid, end) {
  _a.subVectors(end, root); const L = _a.length(); _a.divideScalar(L || 1);
  _b.subVectors(mid, root); _b.addScaledVector(_a, -_b.dot(_a));
  const r = _b.length();
  _r.set(0, 0, 1).addScaledVector(_a, -_a.z); // reference: off the wall
  if (_r.lengthSq() < 1e-4) _r.set(0, 1, 0).addScaledVector(_a, -_a.y);
  _r.normalize(); _c.crossVectors(_a, _r);
  return { phi: Math.atan2(_b.dot(_c), _b.dot(_r)), r, L };
}

function run(opts) {
  const S = setup(opts), { C, model, wall } = S;
  const maxT = opts.maxT || 400;
  const prev = JOINTS.map(() => null), prevP = JOINTS.map(() => new THREE.Vector3());
  const prevR = JOINTS.map(() => new THREE.Vector3()), prevE = JOINTS.map(() => new THREE.Vector3());
  const events = [], stats = { frames: 0, moves: 0, swingMax: [0, 0, 0, 0], inWall: [0, 0, 0, 0], gap: [0, 0, 0, 0] };
  const rests = [];
  let still = 0, lastBody = { x: C.body.x, y: C.body.y, th: C.body.th };
  const trace = opts.trace ? [] : null;
  while (!S.done && S.t < maxT) {
    S.step();
    stats.frames++;
    const limbs = [
      [model.hips[0], model.knees[0], model.ankles[0]], [model.hips[1], model.knees[1], model.ankles[1]],
      [model.shoulders[0], model.elbows[0], model.handEnds[0]], [model.shoulders[1], model.elbows[1], model.handEnds[1]],
    ];
    const row = trace ? { t: +S.t.toFixed(3), th: +C.body.th.toFixed(3), j: [] } : null;
    for (let j = 0; j < 4; j++) {
      const [root, mid, end] = limbs[j];
      const s = swingOf(root, mid, end);
      const clear = mid.z - wall.z(mid.x, mid.y);
      // how much faster the joint goes than either end of its limb: a limb
      // carried along moves all together, a joint swinging round outruns it
      let v = 0;
      if (prev[j]) v = Math.max(0, mid.distanceTo(prevP[j]) - Math.max(root.distanceTo(prevR[j]), end.distanceTo(prevE[j]))) / DT;
      prevR[j].copy(root); prevE[j].copy(end);
      if (Math.abs(v) > stats.swingMax[j]) stats.swingMax[j] = Math.abs(v);
      if (clear < 0.02) stats.inWall[j]++;
      const thr = opts.swing || 0.8;
      if (Math.abs(v) > thr && C.mode === 'climb') {
        const last = events[events.length - 1];
        if (last && last.kind === 'swing' && last.j === j && S.t - last.t1 < 0.3) { last.t1 = S.t; last.peak = Math.max(last.peak, Math.abs(v)); last.turn += v * DT; }
        else events.push({ kind: 'swing', j, joint: JOINTS[j], t: S.t, t1: S.t, peak: v, turn: v * DT });
      }
      if (row) row.j.push([+s.phi.toFixed(2), +s.r.toFixed(3), +clear.toFixed(3), +v.toFixed(2)]);
      prev[j] = s; prevP[j].copy(mid);
    }
    if (trace) trace.push(row);
    // a settled pose, to look over afterwards
    const B = C.body;
    const moving = Math.hypot(B.x - lastBody.x, B.y - lastBody.y) / DT > 0.02 || C.isBusy() || C.mode !== 'climb';
    lastBody = { x: B.x, y: B.y, th: B.th };
    still = moving ? 0 : still + DT;
    if (still > 0.5 && still - DT <= 0.5) {
      const P = C.pose, rest = { t: +S.t.toFixed(2), th: +B.th.toFixed(3), j: [] };
      for (let j = 0; j < 4; j++) {
        const [root, mid, end] = limbs[j];
        const s = swingOf(root, mid, end);
        const tgt = j < 2 ? null : P.hands[j - 2].p;
        rest.j.push({
          phi: +s.phi.toFixed(2), r: +s.r.toFixed(3), ext: +(s.L / (j < 2 ? model.thigh + model.shin : model.upperArm + model.foreArm)).toFixed(3),
          clear: +(mid.z - wall.z(mid.x, mid.y)).toFixed(3), out: +(mid.z - root.z).toFixed(3),
          dx: +((mid.x - root.x) * (j % 2 ? 1 : -1)).toFixed(3), dy: +(mid.y - root.y).toFixed(3),
          gap: tgt ? +end.distanceTo(tgt).toFixed(3) : 0,
        });
      }
      rests.push(rest);
    }
  }
  stats.moves = C.moves; stats.t = +S.t.toFixed(1); stats.topped = C.mode === 'top'; stats.slips = C.slips;
  return { stats, events, rests, log: S.log, trace };
}

// ------------------------------------------------------------ pictures
let R = null;
function renderer() {
  if (R) return R;
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  r.setPixelRatio(1);
  r.toneMapping = THREE.NeutralToneMapping;
  document.body.appendChild(r.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#e6e0d8');
  scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.8;
  const sun = new THREE.DirectionalLight('#fff3e2', 2.0);
  sun.position.set(-3, 6, 5);
  scene.add(sun);
  R = { r, scene, cam: new THREE.PerspectiveCamera(30, 1, 0.1, 80), wallMesh: null, holdG: new THREE.Group() };
  scene.add(R.holdG);
  return R;
}
function dress(S) {
  const { scene } = renderer();
  if (R.wallMesh) { scene.remove(R.wallMesh); R.wallMesh.geometry.dispose(); }
  R.holdG.clear();
  const hs = S.data.holds;
  const x0 = Math.min(...hs.map((h) => h.x)) - 1.5, x1 = Math.max(...hs.map((h) => h.x)) + 1.5;
  const y1 = Math.max(...hs.map((h) => h.y)) + 1.5;
  const nx = Math.ceil((x1 - x0) / 0.08), ny = Math.ceil(y1 / 0.08);
  const g = new THREE.PlaneGeometry(x1 - x0, y1, nx, ny);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + (x0 + x1) / 2, y = p.getY(i) + y1 / 2;
    p.setXYZ(i, x, y, S.wall.z(x, y));
  }
  g.computeVertexNormals();
  R.wallMesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#b9ae9f', roughness: 1 }));
  scene.add(R.wallMesh);
  const col = { foot: '#6f92bd', top: '#c9705c' };
  for (const h of hs) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(h.size * 0.32, 10, 8), new THREE.MeshStandardMaterial({ color: col[h.type] || '#d6a43e', roughness: 0.8 }));
    m.position.set(h.x, h.y, h.z + h.size * 0.1);
    R.holdG.add(m);
  }
  for (const k in models) scene.remove(models[k].group);
  scene.add(S.model.group);
}
// A contact sheet: the climb replayed to each of `times`, drawn from `view`
// ('back', 'side', 'left', 'three'), `cols` across.
function strip(opts) {
  const S = setup(opts);
  const { r, scene, cam } = renderer();
  dress(S);
  const times = opts.times, cols = opts.cols || times.length, rows = Math.ceil(times.length / cols);
  const views = Array.isArray(opts.view) ? opts.view : [opts.view || 'back'];
  const cw = opts.cw || 260, ch = opts.ch || 340;
  r.setSize(cols * cw, rows * ch * views.length);
  r.setScissorTest(true);
  const dist = opts.dist || 4.6;
  let n = 0;
  for (const tt of times) {
    while (S.t < tt - 1e-6) S.step();
    const B = S.C.body, cx = B.x, cy = B.y + 0.25, cz = S.wall.z(B.x, B.y) + 0.25;
    views.forEach((view, vi) => {
      const dir = view === 'side' ? [1, 0.05, 0.12] : view === 'left' ? [-1, 0.05, 0.12] : view === 'three' ? [0.6, 0.1, 0.8] : view === 'threeL' ? [-0.6, 0.1, 0.8] : [0, 0.08, 1];
      const l = Math.hypot(...dir);
      cam.aspect = cw / ch; cam.updateProjectionMatrix();
      cam.position.set(cx + (dir[0] / l) * dist, cy + (dir[1] / l) * dist, cz + (dir[2] / l) * dist);
      cam.lookAt(cx, cy, cz);
      const col = n % cols, row = Math.floor(n / cols) * views.length + vi;
      const y = (rows * views.length - 1 - row) * ch;
      r.setViewport(col * cw, y, cw, ch); r.setScissor(col * cw, y, cw, ch);
      r.render(scene, cam);
    });
    n++;
  }
  return { w: cols * cw, h: rows * ch * views.length };
}

// how low the hands sit against the hips at rest, and how near a travelling
// hand or foot passes its own shoulder or hip
function probe(opts) {
  const S = setup(opts), { C, model } = S;
  let low = 0, n = 0, minOver = 9; const near = [];
  let cur = null;
  while (!S.done && S.t < (opts.maxT || 400)) {
    S.step();
    let moving = null;
    for (const l of LIMBS) if (C.eff[l].anim && C.eff[l].anim.kind === 'move' && C.mode === 'climb') moving = l;
    if (moving) {
      const i = moving[0] === 'L' ? 0 : 1, hand = moving[1] === 'H';
      const d = hand ? model.shoulders[i].distanceTo(C.eff[moving].p) : model.hips[i].distanceTo(model.ankles[i]);
      if (!cur || cur.l !== moving) { cur = { l: moving, d, t: S.t }; } else if (d < cur.d) { cur.d = d; cur.t = S.t; }
    } else if (cur) {
      if (cur.d < (cur.l[1] === 'H' ? 0.2 : 0.33) * model.S) near.push(cur.d);
      if (opts.list && cur.d < (cur.l[1] === 'H' ? 0.2 : 0.33) * model.S) opts.list.push({ l: cur.l, d: +cur.d.toFixed(3), t: +cur.t.toFixed(2) });
      cur = null;
      for (const l of ['LH', 'RH']) {
        const over = C.holds[C.assign[l]].y - C.target.y; n++;
        if (over < 0.25 * model.S) low++;
        minOver = Math.min(minOver, over);
      }
    }
  }
  return { low, n, minOver, near };
}
window.motion = { run, strip, probe, routes: ROUTES.map((r) => r.id) };
window.done = true;
