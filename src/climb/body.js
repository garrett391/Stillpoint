// The climbing body model. Pure JS (no three.js) so it can also run in Node to
// generate and validate routes at build time.
//
// The body is reduced to a pelvis position (x, y) and a torso roll (th) in the
// wall plane. Each attached limb is a constraint between a root joint
// (shoulder or hip) and its contact point on a hold. We find the pose that
// minimises a small energy: gravity pulls the pelvis down, legs push it up,
// arms and legs can't stretch past their length. "Settling" in the renderer is
// the body springing toward this pose.

export const LIMBS = ['LH', 'RH', 'LF', 'RF'];
export const isHand = (l) => l[1] === 'H';
export const sideOf = (l) => (l[0] === 'L' ? -1 : 1);
export const otherHand = (l) => (l === 'LH' ? 'RH' : 'LH');

export function makeDims(scale = 1) {
  const s = scale;
  return {
    scale: s,
    ps: 0.465 * s, // pelvis -> shoulder line
    sh: 0.175 * s, // half shoulder width
    hh: 0.085 * s, // half hip width
    hipDrop: 0.05 * s,
    upperArm: 0.29 * s,
    foreArm: 0.32 * s, // elbow -> grip point
    thigh: 0.43 * s,
    shin: 0.42 * s,
    armMax: 0.6 * s,
    armMin: 0.2 * s,
    legMax: 0.835 * s,
    legMin: 0.38 * s,
    // how far an ankle may sit above its hip joint: a high step, the toe
    // about level with the belt. Higher than that the knee can't come up over
    // the foot, so the hips have to rock up over it first.
    stepMax: 0.2 * s,
    // how far a foot may sit across toward the other side, past its own hip:
    // at hip height hardly at all, and further the lower it is, the way a
    // leg steps through under the body. Further across, the leg would have
    // to fold up across the front of the hips.
    crossMax: 0.05 * s,
    crossSlope: 0.5,
    hipZ: 0.23,
    shoulderZ: 0.3,
    ankleUp: 0.055 * s,
    ankleOut: 0.125 * s,
    ankleTurn: 0.075 * s,
  };
}

// Hold quality for a hand: how hard it is to hang on (effort multiplier).
export const HOLD_EFFORT = {
  jug: 0.15,
  top: 0.12,
  edge: 0.55,
  sloper: 0.8,
  pinch: 0.65,
  pocket: 0.8,
  crimp: 1.0,
  foot: 1.7,
};

// Where a limb actually touches a hold. Matched limbs split the hold.
export function contactPoint(limb, hold, shared) {
  const n = hold.n;
  const hand = isHand(limb);
  const off = shared ? sideOf(limb) * Math.min(0.05, hold.size * 0.3) : 0;
  const out = hand ? hold.size * 0.42 : hold.size * 0.35;
  const up = hand ? hold.size * 0.18 : hold.size * 0.25;
  return {
    x: hold.x + n.x * out + off,
    y: hold.y + n.y * out + up,
    z: hold.z + n.z * out,
  };
}

// Where the reach model puts the ankle for a toe contact: out from the wall,
// a little up and a little to the foot's side. It only measures how far a leg
// must reach; the drawn foot sets its own heel to follow the knee.
export function ankleFromToe(dims, toe, n, side = 0) {
  return {
    x: toe.x + n.x * dims.ankleOut + side * dims.ankleTurn,
    y: toe.y + n.y * dims.ankleOut + dims.ankleUp,
    z: toe.z + n.z * dims.ankleOut,
  };
}

// How the body holds itself, most particular first: how strongly the torso
// keeps to its lean (`kTh`), how much of the way toward its hands it leans
// (`lean`) and how far at most (`leanMax`, radians), how strongly a hand
// left below its shoulder holds the body down (`kLow`), and how strongly the
// hips keep from sitting outside a foot (`kIn`). The first keeps the
// body nearly upright and below its hands, the way a climber stands on a
// wall. A stance that can't be held that way is tried more loosely, and the
// last is loose enough for anything the limbs can reach (see settlePose).
export const POSTURES = [
  { kTh: 6, lean: 0.5, leanMax: 0.35, kLow: 12, kIn: 12 },
  { kTh: 2, lean: 0.6, leanMax: 0.45, kLow: 4, kIn: 4 },
  { kTh: 0.5, lean: 0.7, leanMax: 0.55, kLow: 0, kIn: 0 },
];
// How far above the hips a hold must be for a hand to be put on it, in metres
// at scale 1.
const HAND_OVER_HIPS = 0.12;
// How far below its shoulder a hand may sit before it starts to hold the
// body down, in metres at scale 1.
const LOW_HAND = 0.1;

// The pose for a stance, held as well as it can be. The loose posture says
// whether the stance can be held at all; if it can, the first of the more
// particular ones that still reaches everything is the pose.
export function settlePose(dims, wall, contacts, init, opts = {}) {
  const last = POSTURES.length - 1;
  const loose = solvePose(dims, wall, contacts, init, { ...opts, posture: POSTURES[last] });
  if (!loose.ok) return loose;
  for (let i = 0; i < last; i++) {
    const pose = solvePose(dims, wall, contacts, init, { ...opts, posture: POSTURES[i] });
    if (pose.ok) return pose;
  }
  return loose;
}

// contacts: [{ limb, p:{x,y,z} }] where p is the grip point (hands) or ankle
// target (feet). Returns pose + feasibility: `viol` is the worst miss,
// `reachViol` how far a limb is out of reach (or folded too tight),
// `stepViol` how far a foot still sits too high above its hip and
// `crossViol` how far a foot still sits too far across.
export function solvePose(dims, wall, contacts, init, opts = {}) {
  // Weight lives on the feet: legs want to be nearly straight and arms long,
  // so the body stands up on its footholds and hangs from its hands rather
  // than crouching between them.
  const G = 1.0, KH = 500, kArm = 1.5, kLeg = 3.6, kX = 1.6;
  const { kTh, lean, leanMax, kLow, kIn } = opts.posture || POSTURES[0];
  const armRest = dims.armMax * 0.95;
  const legRest = dims.legMax * 0.88;
  let cxw = 0, cx = 0, hxs = 0, hys = 0, hn = 0;
  for (const k of contacts) {
    const w = isHand(k.limb) ? 0.55 : 1.0;
    cx += k.p.x * w; cxw += w;
    if (isHand(k.limb)) { hxs += k.p.x; hys += k.p.y; hn++; }
  }
  cx = cxw ? cx / cxw : init.x;
  const sides = contacts.map((k) => sideOf(k.limb));
  const hands = contacts.map((k) => isHand(k.limb));

  function E(px, py, th) {
    const c = Math.cos(th), s = Math.sin(th);
    let e = py * G;
    const zP = wall.z(px, py) + dims.hipZ;
    const smx = px - s * dims.ps, smy = py + c * dims.ps;
    const zS = wall.z(smx, smy) + dims.shoulderZ;
    for (let i = 0; i < contacts.length; i++) {
      const p = contacts[i].p, side = sides[i];
      if (hands[i]) {
        const rx = smx + c * side * dims.sh, ry = smy + s * side * dims.sh;
        const d = Math.hypot(p.x - rx, p.y - ry, p.z - zS);
        if (d > dims.armMax) e += KH * (d - dims.armMax) ** 2;
        if (d < dims.armMin) e += KH * (dims.armMin - d) ** 2;
        if (d < armRest) e += kArm * (armRest - d) ** 2;
        // a hand well below its shoulder draws the body down toward it
        if (kLow && ry - p.y > LOW_HAND * dims.scale) e += kLow * (ry - p.y - LOW_HAND * dims.scale) ** 2;
      } else {
        const rx = px + c * side * dims.hh + s * dims.hipDrop;
        const ry = py + s * side * dims.hh - c * dims.hipDrop;
        const d = Math.hypot(p.x - rx, p.y - ry, p.z - zP);
        if (d > dims.legMax) e += KH * (d - dims.legMax) ** 2;
        if (d < dims.legMin) e += KH * (dims.legMin - d) ** 2;
        if (d < legRest) e += kLeg * (legRest - d) ** 2;
        // a straight leg pushes the hips away from its foot, which is down
        // when the foot is high: a high foot lifts the hips toward it instead
        const rise = p.y - ry;
        if (rise > dims.stepMax) e += KH * (rise - dims.stepMax) ** 2;
        // likewise a foot far across draws the hips over toward it
        const across = -side * (p.x - rx);
        const over = across - dims.crossMax - dims.crossSlope * Math.max(0, -rise);
        if (over > 0) e += KH * over * over;
        // and short of that, the hips would sooner sit over a foot than outside it
        if (kIn && across > 0) e += kIn * across * across;
      }
    }
    let thPref = 0;
    if (hn) {
      const dx = hxs / hn - px, dy = hys / hn - py;
      thPref = Math.max(-leanMax, Math.min(leanMax, Math.atan2(-dx, Math.max(0.2, dy)) * lean));
    }
    e += kTh * (th - thPref) ** 2;
    e += kX * (px - cx) ** 2;
    return e;
  }

  let x = init.x, y = init.y, t = init.th || 0;
  let e = E(x, y, t);
  let lr = 0.05;
  const h = 1e-4;
  const iters = opts.iters || 160;
  for (let it = 0; it < iters; it++) {
    const gx = (E(x + h, y, t) - E(x - h, y, t)) / (2 * h);
    const gy = (E(x, y + h, t) - E(x, y - h, t)) / (2 * h);
    const gt = (E(x, y, t + h) - E(x, y, t - h)) / (2 * h);
    const gl = Math.hypot(gx, gy, gt);
    if (gl < 1e-7) break;
    const nx = x - (gx / gl) * lr, ny = y - (gy / gl) * lr, nt = t - (gt / gl) * lr;
    const ne = E(nx, ny, nt);
    if (ne < e) {
      x = nx; y = ny; t = nt; e = ne;
      lr = Math.min(lr * 1.35, 0.25);
    } else {
      lr *= 0.45;
      if (lr < 2e-5) break;
    }
  }

  // feasibility check
  const c = Math.cos(t), s = Math.sin(t);
  const zP = wall.z(x, y) + dims.hipZ;
  const smx = x - s * dims.ps, smy = y + c * dims.ps;
  const zS = wall.z(smx, smy) + dims.shoulderZ;
  let viol = 0, stepViol = 0, crossViol = 0;
  const ext = {};
  for (let i = 0; i < contacts.length; i++) {
    const p = contacts[i].p, side = sides[i];
    let d, max, min;
    if (hands[i]) {
      const rx = smx + c * side * dims.sh, ry = smy + s * side * dims.sh;
      d = Math.hypot(p.x - rx, p.y - ry, p.z - zS);
      max = dims.armMax; min = dims.armMin;
    } else {
      const rx = x + c * side * dims.hh + s * dims.hipDrop;
      const ry = y + s * side * dims.hh - c * dims.hipDrop;
      d = Math.hypot(p.x - rx, p.y - ry, p.z - zP);
      max = dims.legMax; min = dims.legMin;
      stepViol = Math.max(stepViol, p.y - ry - dims.stepMax);
      crossViol = Math.max(crossViol, -side * (p.x - rx) - dims.crossMax - dims.crossSlope * Math.max(0, ry - p.y));
    }
    ext[contacts[i].limb] = d / max;
    viol = Math.max(viol, d - max, min - d);
  }
  const worst = Math.max(viol, stepViol, crossViol);
  return { x, y, th: t, viol: worst, reachViol: viol, stepViol, crossViol, ok: worst < 0.018, ext };
}

// Build contact list from limb->hold assignments.
export function contactsFor(dims, assign, holds) {
  const out = [];
  for (const limb of LIMBS) {
    const hid = assign[limb];
    if (hid == null || hid < 0) continue;
    const hold = holds[hid];
    let shared = false;
    for (const o of LIMBS) if (o !== limb && assign[o] === hid) shared = true;
    const cp = contactPoint(limb, hold, shared);
    out.push({ limb, hold: hid, p: isHand(limb) ? cp : ankleFromToe(dims, cp, hold.n, sideOf(limb)), toe: cp });
  }
  return out;
}

// Validate a limb move. Returns { ok, pose, reason }.
export function tryMove(dims, wall, holds, assign, limb, holdId, init) {
  const hold = holds[holdId];
  if (!hold) return { ok: false, reason: 'none' };
  if (assign[limb] === holdId) return { ok: false, reason: 'same' };
  // occupancy rules: up to two limbs of the same kind per hold
  for (const o of LIMBS) {
    if (o === limb || assign[o] !== holdId) continue;
    if (isHand(o) !== isHand(limb)) return { ok: false, reason: 'occupied' };
  }
  if (isHand(limb) && assign[otherHand(limb)] == null) return { ok: false, reason: 'nohand' };
  const next = { ...assign, [limb]: holdId };
  // crossing limits
  const px = (l) => (next[l] != null ? holds[next[l]].x : null);
  if (px('LH') != null && px('RH') != null && px('LH') - px('RH') > 0.32) return { ok: false, reason: 'cross' };
  if (px('LF') != null && px('RF') != null && px('LF') - px('RF') > 0.1) return { ok: false, reason: 'cross' };
  // feet must stay below the hands
  if (!isHand(limb)) {
    const hy = Math.min(...['LH', 'RH'].filter((l) => next[l] != null).map((l) => holds[next[l]].y));
    if (hold.y > hy - 0.35) return { ok: false, reason: 'high' };
  }
  const contacts = contactsFor(dims, next, holds);
  let pose = settlePose(dims, wall, contacts, init);
  if (!pose.ok) {
    // retry from a neutral start in case we got stuck in a poor basin
    const hs = contacts.filter((k) => isHand(k.limb));
    const mx = hs.reduce((a, k) => a + k.p.x, 0) / Math.max(1, hs.length);
    const my = hs.reduce((a, k) => a + k.p.y, 0) / Math.max(1, hs.length);
    const alt = settlePose(dims, wall, contacts, { x: mx, y: my - 0.9 * dims.scale, th: 0 });
    if (alt.viol < pose.viol) pose = alt;
  }
  if (!pose.ok) {
    // and once more the loose way from the start: from where the body would
    // hang loosely in the stance it is leaving
    const loose = { posture: POSTURES[POSTURES.length - 1] };
    const from = solvePose(dims, wall, contactsFor(dims, assign, holds), init, loose);
    const alt = solvePose(dims, wall, contacts, from, loose);
    if (alt.viol < pose.viol) pose = alt;
  }
  if (!pose.ok) {
    // a foot the leg could reach, but only with the hips far below it or
    // far off to the other side
    let reason = 'reach';
    if (!isHand(limb) && Math.max(pose.stepViol, pose.crossViol) >= 0.018 &&
      settlePose({ ...dims, stepMax: Infinity, crossMax: Infinity }, wall, contacts, init).ok) {
      reason = pose.crossViol > pose.stepViol ? 'cross' : 'step';
    }
    return { ok: false, reason, pose };
  }
  // a hand goes on a hold above the hips, not down beside them
  if (isHand(limb) && hold.y < pose.y + HAND_OVER_HIPS * dims.scale) return { ok: false, reason: 'low', pose };
  return { ok: true, pose, assign: next };
}

// Grip: one number in [0,1]. Effort comes from how much the hands carry and
// how poor the holds are. Good stances recover.
export function gripRate(dims, holds, assign, pose, chalkBoost = 0, pump = 1) {
  let feet = 0;
  for (const l of ['LF', 'RF']) if (assign[l] != null) feet++;
  const handsOn = ['LH', 'RH'].filter((l) => assign[l] != null);
  if (!handsOn.length) return -1;
  const support = feet === 2 ? 0.45 : feet === 1 ? 0.7 : 1.25;
  const per = support / handsOn.length;
  let effort = feet === 0 ? 0.35 : 0;
  for (const l of handsOn) {
    const h = holds[assign[l]];
    const q = HOLD_EFFORT[h.type] ?? 0.6;
    const ext = pose && pose.ext && pose.ext[l] != null ? pose.ext[l] : 0.9;
    const bend = ext < 0.7 ? 1 + (0.7 - ext) * 1.6 : 1;
    effort += q * per * bend;
  }
  effort *= 1 - 0.3 * chalkBoost;
  return 0.05 - 0.11 * effort * pump;
}
