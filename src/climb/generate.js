// Build-time route generator. Walks a virtual climber up the wall, placing
// each new hold only where both climbers can actually reach it, so every
// route ships with a known-good sequence ("beta").

import { mulberry32 } from '../core/util.js';
import { makeDims, contactsFor, settlePose, tryMove, gripRate, otherHand } from './body.js';

const SIZES = {
  jug: [0.17, 0.22], top: [0.24, 0.27], edge: [0.14, 0.18], crimp: [0.1, 0.13],
  sloper: [0.2, 0.26], pinch: [0.12, 0.16], pocket: [0.12, 0.15], foot: [0.065, 0.09],
};

export function makeHold(wall, x, y, type, rnd, extra = {}) {
  const [a, b] = SIZES[type];
  const size = a + (b - a) * rnd();
  const n = wall.normal(x, y);
  const rotSpan = type === 'jug' || type === 'top' ? 0.5 : type === 'foot' ? 3.0 : 1.4;
  return {
    x: +x.toFixed(3), y: +y.toFixed(3), z: +wall.z(x, y).toFixed(3),
    n: { x: +n.x.toFixed(4), y: +n.y.toFixed(4), z: +n.z.toFixed(4) },
    type, size: +size.toFixed(3), rot: +((rnd() - 0.5) * rotSpan).toFixed(3),
    v: Math.floor(rnd() * 1000), ...extra,
  };
}

function pickType(weights, rnd) {
  let total = 0;
  for (const k in weights) total += weights[k];
  let r = rnd() * total;
  for (const k in weights) { r -= weights[k]; if (r <= 0) return k; }
  return 'jug';
}

export function generateRoute(def, wall, avoid = []) {
  const rnd = mulberry32(def.seed);
  const dimsList = [makeDims(1.0), makeDims(1.06)];
  const holds = [];
  const beta = [];
  const add = (h) => { holds.push(h); return holds.length - 1; };
  const center = (y) => def.x + Math.sin(y * def.wanderFreq + def.seed * 0.37) * def.wander;
  const farEnough = (x, y, d = 0.27) =>
    holds.every((h) => Math.hypot(h.x - x, h.y - y) >= d) && avoid.every((a) => Math.hypot(a.x - x, a.y - y) >= 0.27);

  const sy = 1.74;
  const assign = {};
  assign.LH = add(makeHold(wall, center(sy) - 0.2, sy - 0.04, 'jug', rnd, { start: true }));
  assign.RH = add(makeHold(wall, center(sy) + 0.2, sy + 0.06, 'jug', rnd, { start: true }));
  assign.LF = add(makeHold(wall, center(0.4) - 0.21, 0.42, 'foot', rnd, { startFoot: true }));
  assign.RF = add(makeHold(wall, center(0.4) + 0.2, 0.36, 'foot', rnd, { startFoot: true }));
  const start = { ...assign };
  let poses = dimsList.map((d) =>
    settlePose(d, wall, contactsFor(d, assign, holds), { x: center(0.9), y: 0.9, th: 0 }));
  if (!poses.every((p) => p.ok)) throw new Error(`${def.id}: start not feasible`);

  let topId = null;
  let lastHand = 'RH';

  function commit(limb, hid, results) {
    assign[limb] = hid;
    beta.push([limb, hid]);
    poses = results.map((r) => r.pose);
    if (limb[1] === 'H') lastHand = limb;
  }
  function testAll(limb, hid, list) {
    const res = [];
    for (let i = 0; i < dimsList.length; i++) {
      const r = tryMove(dimsList[i], wall, list, assign, limb, hid, poses[i]);
      if (!r.ok) return null;
      res.push(r);
    }
    return res;
  }

  function handMove() {
    // finishing: match the top hold
    if (topId != null) {
      const limb = assign.LH === topId ? 'RH' : 'LH';
      const r = testAll(limb, topId, holds);
      if (r) { commit(limb, topId, r); return true; }
      return false;
    }
    const hy = { LH: holds[assign.LH].y, RH: holds[assign.RH].y };
    let order = hy.LH < hy.RH - 0.05 ? ['LH', 'RH'] : hy.RH < hy.LH - 0.05 ? ['RH', 'LH'] : [otherHand(lastHand), lastHand];
    for (const limb of order) {
      const other = holds[assign[otherHand(limb)]];
      const cur = holds[assign[limb]];
      const side = limb === 'LH' ? -1 : 1;
      const baseY = Math.max(other.y, cur.y);
      // try the finish hold when it's within a move
      if (baseY + def.stepMax >= def.top) {
        const tx = center(def.top);
        if (farEnough(tx, def.top, 0.2)) {
          const h = makeHold(wall, tx, def.top, 'top', rnd, { finish: true });
          const r = testAll(limb, holds.length, [...holds, h]);
          if (r) { topId = add(h); commit(limb, topId, r); return true; }
        }
      }
      const cands = [];
      for (let k = 0; k < 90; k++) {
        const y = baseY + def.stepMin + (def.stepMax - def.stepMin) * rnd();
        if (y > def.top - 0.25) continue;
        const x = center(y) + side * 0.14 + (rnd() * 2 - 1) * def.lateral;
        if (limb === 'LH' && x > other.x + 0.12) continue;
        if (limb === 'RH' && x < other.x - 0.12) continue;
        if (y < cur.y + 0.22) continue;
        const score = (y - baseY) - Math.abs(x - center(y) - side * 0.15) * 0.5 + rnd() * 0.2;
        cands.push({ x, y, score });
      }
      cands.sort((a, b) => b.score - a.score);
      for (const c of cands) {
        if (!farEnough(c.x, c.y)) continue;
        const type = holds.length < 6 && def.holds.jug > 0 ? 'jug' : pickType(def.holds, rnd);
        const h = makeHold(wall, c.x, c.y, type, rnd);
        const r = testAll(limb, holds.length, [...holds, h]);
        if (r) { const id = add(h); commit(limb, id, r); return true; }
      }
    }
    return false;
  }

  function footMove() {
    const fy = { LF: holds[assign.LF].y, RF: holds[assign.RF].y };
    const minHand = Math.min(holds[assign.LH].y, holds[assign.RH].y);
    const order = fy.LF <= fy.RF ? ['LF', 'RF'] : ['RF', 'LF'];
    for (const limb of order) {
      const cur = holds[assign[limb]];
      const side = limb === 'LF' ? -1 : 1;
      const px = poses[0].x;
      const maxY = minHand - 0.7; // a body's length of room between hands and feet
      // re-use earlier hand holds as feet when possible (hands become feet)
      const reuse = holds
        .map((h, id) => ({ h, id }))
        .filter(({ h, id }) => h.y > cur.y + 0.15 && h.y < maxY && Math.abs(h.x - px) < 0.55 &&
          id !== assign.LH && id !== assign.RH && id !== assign[limb] && h.type !== 'top' &&
          (side < 0 ? h.x < px + 0.12 : h.x > px - 0.12))
        .sort((a, b) => b.h.y - a.h.y);
      for (const { id } of reuse) {
        const r = testAll(limb, id, holds);
        if (r) { commit(limb, id, r); return true; }
      }
      const cands = [];
      for (let k = 0; k < 70; k++) {
        const y = cur.y + 0.2 + 0.5 * rnd();
        if (y > maxY) continue;
        const x = px + side * (0.06 + 0.34 * rnd());
        cands.push({ x, y, score: y + rnd() * 0.1 });
      }
      cands.sort((a, b) => b.score - a.score);
      for (const c of cands) {
        if (!farEnough(c.x, c.y, 0.22)) continue;
        const h = makeHold(wall, c.x, c.y, 'foot', rnd);
        const r = testAll(limb, holds.length, [...holds, h]);
        if (r) { const id = add(h); commit(limb, id, r); return true; }
      }
    }
    return false;
  }

  for (let step = 0; step < 160; step++) {
    if (topId != null && assign.LH === topId && assign.RH === topId) break;
    const minHand = Math.min(holds[assign.LH].y, holds[assign.RH].y);
    const maxFoot = Math.max(holds[assign.LF].y, holds[assign.RF].y);
    const gap = minHand - maxFoot;
    const order = gap > def.footGap || topId != null ? [footMove, handMove] : [handMove, footMove];
    if (topId != null) order.reverse();
    let moved = false;
    for (const f of order) if (f()) { moved = true; break; }
    if (!moved) throw new Error(`${def.id}: stuck at step ${step} (hands ${minHand.toFixed(2)})`);
  }
  if (!(assign.LH === topId && assign.RH === topId)) throw new Error(`${def.id}: did not finish`);

  // a few optional holds: alternatives and decoys within the route's band
  let tries = 0, extras = 0;
  while (extras < def.extras && tries++ < 400) {
    const y = 0.5 + rnd() * (def.top - 1.0);
    const x = center(y) + (rnd() * 2 - 1) * (def.lateral + 0.35);
    if (!farEnough(x, y, 0.32)) continue;
    const type = rnd() < 0.45 ? 'foot' : pickType(def.holds, rnd);
    holds.push(makeHold(wall, x, y, type, rnd, { extra: true }));
    extras++;
  }

  return { id: def.id, holds, beta, start, top: topId };
}

// Replay the beta with the grip model to make sure a calm climber who rests
// and chalks sensibly never slips.
export function simulateGrip(route, wall, scale = 1.0, pump = 1) {
  const dims = makeDims(scale);
  const assign = { ...route.start };
  let pose = settlePose(dims, wall, contactsFor(dims, assign, route.holds), { x: route.holds[route.start.LF].x, y: 0.9, th: 0 });
  let grip = 1, t = 0, minGrip = 1, rests = 0, chalks = 0;
  for (const [limb, hid] of route.beta) {
    const from = route.holds[assign[limb]];
    const to = route.holds[hid];
    const dist = Math.hypot(to.x - from.x, to.y - from.y);
    const mid = { ...assign }; delete mid[limb];
    const dur = 0.5 + dist * 0.55;
    grip += gripRate(dims, route.holds, mid, pose, 0, pump) * dur; t += dur;
    minGrip = Math.min(minGrip, grip);
    const r = tryMove(dims, wall, route.holds, assign, limb, hid, pose);
    if (!r.ok) return { ok: false, reason: `move ${limb}->${hid} failed: ${r.reason}` };
    Object.assign(assign, { [limb]: hid });
    pose = r.pose;
    const rate = gripRate(dims, route.holds, assign, pose, 0, pump);
    grip += rate * 2.0; t += 2.0;
    if (grip < 0.45) {
      if (rate > 0.004) { const need = (0.85 - grip) / rate; grip = 0.85; t += need; rests++; }
      else { grip += 0.2; chalks++; t += 1.6; }
    }
    grip = Math.min(1, grip);
    minGrip = Math.min(minGrip, grip);
    if (grip <= 0) return { ok: false, reason: 'slipped', t };
  }
  return { ok: true, t, minGrip, rests, chalks, moves: route.beta.length };
}
