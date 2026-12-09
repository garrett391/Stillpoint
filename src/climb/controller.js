// Gameplay state for one climber: which limb is on which hold, the body
// settling toward its pose, limb motion arcs, grip, chalk, slips.
import * as THREE from 'three';
import {
  LIMBS, isHand, sideOf, otherHand, contactPoint, tryMove, settlePose, contactsFor, gripRate,
} from './body.js';
import { clamp, easeInOut, damp } from '../core/util.js';

const LIMB_INDEX = { LH: 0, RH: 1, LF: 0, RF: 1 };

export class ClimberController {
  constructor({ wall, holds, dims, model, start, topId, npc = false, pump = 1, on = () => {} }) {
    this.pump = pump;
    this.wall = wall;
    this.holds = holds;
    this.dims = dims;
    this.model = model;
    this.startAssign = { ...start };
    this.topId = topId;
    this.npc = npc;
    this.on = on;
    this.eff = {};
    for (const l of LIMBS) {
      this.eff[l] = { p: new THREE.Vector3(), n: new THREE.Vector3(0, 0, 1), goal: new THREE.Vector3(), attached: true, anim: null };
    }
    this.focus = new THREE.Vector3();
    this.back = new THREE.Vector3(0, 0, 1);
    this._v = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
    this.pose = {
      pelvis: new THREE.Vector3(), pelvisUp: new THREE.Vector3(0, 1, 0), chestUp: new THREE.Vector3(0, 1, 0),
      back: this.back, twist: 0, breath: 0, look: this.focus, wallZ: (x, y) => this.wall.z(x, y),
      hands: [0, 1].map(() => ({ p: new THREE.Vector3(), n: new THREE.Vector3(0, 0, 1), attached: true, reaching: false })),
      feet: [0, 1].map(() => ({ toe: new THREE.Vector3(), n: new THREE.Vector3(0, 0, 1), attached: true, reaching: false })),
    };
    this.reset();
  }

  reset(assign = this.startAssign) {
    this.assign = { ...assign };
    const lf = this.holds[assign.LF] || this.holds[assign.LH];
    const sol = settlePose(this.dims, this.wall, contactsFor(this.dims, this.assign, this.holds), { x: lf.x + 0.2, y: lf.y + 0.55, th: 0 });
    this.target = sol;
    this.aim = { x: sol.x, y: sol.y, th: sol.th };
    this.shift = null;
    this.sag = 0;
    this.body = { x: sol.x, y: sol.y, th: sol.th, vx: 0, vy: 0, vth: 0 };
    this.mode = 'climb';
    this.grip = 1;
    this.chalkBoost = 0;
    this.history = [];
    this.moves = 0;
    this.slips = 0;
    this.time = 0;
    this.breath = 0;
    this.queued = null;
    this.twist = 0;
    this.fallT = 0;
    this.tremble = 0;
    this.idleT = 0;
    this.rateCache = null;
    for (const l of LIMBS) {
      const e = this.eff[l];
      e.anim = null;
      e.attached = this.assign[l] != null;
      this.contactFor(l, e.p, e.n);
      e.goal.copy(e.p);
    }
    this.focus.set(sol.x, sol.y + 0.9, this.wall.z(sol.x, sol.y + 0.9));
    this.reach = null;
    this.reachKey = '';
    this.updateBack(1);
  }

  // ---------------------------------------------------------------- geometry
  contactFor(limb, outP, outN) {
    const hid = this.assign[limb];
    if (hid == null) return false;
    const h = this.holds[hid];
    let shared = false;
    for (const o of LIMBS) if (o !== limb && this.assign[o] === hid) shared = true;
    const cp = contactPoint(limb, h, shared);
    outP.set(cp.x, cp.y, cp.z);
    if (outN) outN.set(h.n.x, h.n.y, h.n.z);
    return true;
  }

  bodyZ(x, y) {
    const w = this.wall, r = 0.3;
    return (w.z(x, y) * 2 + w.z(x + r, y) + w.z(x - r, y) + w.z(x, y + r) + w.z(x, y - r)) / 6;
  }

  shoulderPos(side, out, at = this.body) {
    const { x, y, th } = at, d = this.dims;
    const c = Math.cos(th), s = Math.sin(th);
    const mx = x - s * d.ps, my = y + c * d.ps;
    const sx = mx + c * side * d.sh, sy = my + s * side * d.sh;
    return out.set(sx, sy, this.bodyZ(sx, sy) + d.shoulderZ);
  }
  hipPos(side, out, at = this.body) {
    const { x, y, th } = at, d = this.dims;
    const c = Math.cos(th), s = Math.sin(th);
    const hx = x + c * side * d.hh, hy = y + s * side * d.hh - 0.05;
    return out.set(hx, hy, this.bodyZ(hx, hy) + d.hipZ);
  }

  // Where a travelling limb is `k` of the way along its move (0 to 1), before
  // any way round the body.
  pathAt(limb, a, k, out) {
    out.lerpVectors(a.from, a.to, easeInOut(k)).addScaledVector(a.toN, Math.sin(Math.PI * k) * a.lift);
    if (isHand(limb)) out.y += Math.sin(Math.PI * k) * 0.03;
    return out;
  }

  // A limb on its way to a hold goes round the body, not through it: a foot
  // stepping across passes under its hip and a hand passes beside its
  // shoulder, so the leg or arm is never folded flat on the way, where its
  // knee or elbow would have nowhere to point and would whip round. The
  // straight way is checked against where the hip or shoulder will be, the
  // body followed forward through its weight shift just as update() moves
  // it; if it passes too close, it bows away, most at its closest point and
  // not at all at either end.
  planDetour(limb, a) {
    const hand = isHand(limb), side = sideOf(limb), d = this.dims, B = this.body, T = this.target;
    const need = (hand ? 0.27 : 0.42) * d.scale;
    const S = this.shift && this.shift.limb === limb ? this.shift : null;
    const [w, z] = this.mode === 'recover' ? [3.2, 0.9] : [5.4, 0.74];
    const p = new THREE.Vector3(), r = new THREE.Vector3(), at = { x: B.x, y: B.y, th: B.th };
    let vx = B.vx, vy = B.vy, vt = B.vth, sag = this.sag;
    let near = Infinity, nk = 0.5, ox = 0, oy = 0, oz = 0;
    const h = 1 / 60, end = a.delay + a.dur * 0.9;
    for (let t = h; t <= end; t += h) {
      let tx = T.x, ty = T.y, tt = T.th;
      if (S) {
        const pre = easeInOut(clamp(t / (a.delay + a.dur * 0.35), 0, 1));
        const post = easeInOut(clamp((t - a.delay - a.dur * 0.3) / (a.dur * 0.7), 0, 1));
        const mx = S.from.x + (S.mid.x - S.from.x) * pre, my = S.from.y + (S.mid.y - S.from.y) * pre, mt = S.from.th + (S.mid.th - S.from.th) * pre;
        tx = mx + (T.x - mx) * post; ty = my + (T.y - my) * post; tt = mt + (T.th - mt) * post;
      }
      sag *= Math.exp(-h / 0.9);
      vx += (w * w * (tx - at.x) - 2 * z * w * vx) * h;
      vy += (w * w * (ty - sag - at.y) - 2 * z * w * vy) * h;
      vt += (w * w * (tt - at.th) - 2 * z * w * vt) * h;
      at.x += vx * h; at.y += vy * h; at.th += vt * h;
      const k = (t - a.delay) / a.dur;
      if (k < 0.1) continue;
      if (hand) this.shoulderPos(side, r, at); else this.hipPos(side, r, at);
      this.pathAt(limb, a, k, p);
      const dist = p.distanceTo(r);
      if (dist < near) { near = dist; nk = k; ox = p.x - r.x; oy = p.y - r.y; oz = p.z - r.z; }
    }
    if (near >= need) return;
    // away from the hip or shoulder across the wall. Passing right over it
    // there is no such way, so it goes round to one side of its own path: a
    // foot under its hip, a hand outside its shoulder.
    const flat = Math.hypot(ox, oy), want = Math.sqrt(Math.max(0, need * need - oz * oz));
    let dx = ox / flat, dy = oy / flat, by = want - flat;
    if (!(flat > 0.04 * d.scale)) {
      const tx = a.to.x - a.from.x, ty = a.to.y - a.from.y, tl = Math.hypot(tx, ty) || 1;
      // square to the path, on the side that faces down (feet) or out (hands)
      dx = -ty / tl; dy = tx / tl;
      if ((hand ? dx * side : -dy) < 0) { dx = -dx; dy = -dy; }
      by = want;
    }
    a.detour = new THREE.Vector3(dx * by, dy * by, 0);
    a.peak = clamp(nk, 0.2, 0.8);
  }
  danglePos(limb, out) {
    const side = sideOf(limb);
    if (isHand(limb)) {
      this.shoulderPos(side, out);
      return out.add(this._v2.set(side * 0.1, -0.55, 0.16));
    }
    this.hipPos(side, out);
    return out.add(this._v2.set(side * 0.12, -0.8, 0.05));
  }

  effectiveAssign() {
    const a = {};
    for (const l of LIMBS) if (this.assign[l] != null && this.eff[l].attached) a[l] = this.assign[l];
    return a;
  }

  isBusy() {
    if (this.mode !== 'climb') return true;
    for (const l of LIMBS) if (this.eff[l].anim) return true;
    return false;
  }

  // ---------------------------------------------------------------- moves
  check(limb, holdId) {
    return tryMove(this.dims, this.wall, this.holds, this.assign, limb, holdId, this.target);
  }

  // Pick the most natural limb for a tapped hold.
  chooseLimb(holdId) {
    const h = this.holds[holdId];
    let best = null, bestScore = Infinity;
    const py = this.target.y;
    for (const limb of LIMBS) {
      if (this.assign[limb] === holdId) continue;
      const r = this.check(limb, holdId);
      if (!r.ok) continue;
      const cur = this.holds[this.assign[limb]];
      const rel = h.y - py;
      let s = 0;
      if (isHand(limb)) {
        s += rel > 0.25 ? 0 : 1.6 + (0.25 - rel) * 2;
        const other = this.holds[this.assign[otherHand(limb)]];
        if (other) {
          if (limb === 'LH' && h.x > other.x + 0.06) s += 0.7;
          if (limb === 'RH' && h.x < other.x - 0.06) s += 0.7;
          s += (cur.y - other.y) * 0.8; // the lower hand usually moves
        }
        if (this.assign[otherHand(limb)] === holdId) s -= 0.4; // matching is deliberate
      } else {
        s += rel < -0.05 ? 0 : 1.4 + rel * 2;
        const ol = limb === 'LF' ? 'RF' : 'LF';
        const other = this.holds[this.assign[ol]];
        if (other) {
          if (limb === 'LF' && h.x > other.x + 0.1) s += 0.5;
          if (limb === 'RF' && h.x < other.x - 0.1) s += 0.5;
          s += (cur.y - other.y) * 0.6;
        }
      }
      s += Math.hypot(h.x - cur.x, h.y - cur.y) * 0.5;
      s -= gripRate(this.dims, this.holds, r.assign, r.pose, 0, this.pump) * 4;
      if (s < bestScore) { bestScore = s; best = { limb, r }; }
    }
    return best;
  }

  requestMove(limb, holdId, pre) {
    if (this.mode !== 'climb') return { ok: false, reason: 'mode' };
    if (this.isBusy()) { this.queued = { limb, holdId }; return { ok: true, queued: true }; }
    const r = pre || this.check(limb, holdId);
    if (!r.ok) {
      this.reject(limb, holdId, r.reason);
      return r;
    }
    this.startMove(limb, holdId, r);
    return r;
  }

  startMove(limb, holdId, r) {
    const e = this.eff[limb];
    const fromP = e.p.clone();
    this.assign = r.assign;
    this.target = r.pose;
    this.rateCache = null;
    e.attached = false;
    const to = new THREE.Vector3();
    const toN = new THREE.Vector3();
    this.contactFor(limb, to, toN);
    const dist = fromP.distanceTo(to);
    const hand = isHand(limb);
    // Look, shift the weight, then move: the body first settles onto the three
    // limbs that stay, and only then does the fourth let go.
    const rest = { ...r.assign };
    delete rest[limb];
    const from = this.aim;
    const sh = settlePose(this.dims, this.wall, contactsFor(this.dims, rest, this.holds), { x: from.x, y: from.y, th: from.th }, { iters: 90 });
    this.shift = { from: { x: from.x, y: from.y, th: from.th }, mid: sh.viol < 0.06 ? sh : r.pose, limb };
    e.anim = {
      kind: 'move', t: 0, delay: hand ? 0.26 : 0.2, dur: (hand ? 0.44 : 0.36) + dist * (hand ? 0.5 : 0.42),
      from: fromP, to, toN, lift: hand ? 0.1 + dist * 0.06 : 0.075, hold: holdId,
    };
    this.planDetour(limb, e.anim);
    const h = this.holds[holdId];
    this.focus.set(h.x, h.y, h.z);
    this.idleT = 0;
    this.on('lift', { limb, hold: holdId });
  }

  forceMove(limb, holdId) {
    const next = { ...this.assign, [limb]: holdId };
    const pose = settlePose(this.dims, this.wall, contactsFor(this.dims, next, this.holds), this.target);
    this.startMove(limb, holdId, { ok: true, assign: next, pose });
  }

  reject(limb, holdId, reason) {
    if (this.isBusy()) return;
    const e = this.eff[limb];
    const h = this.holds[holdId];
    const to = new THREE.Vector3(h.x, h.y, h.z);
    const from = e.p.clone();
    const reachable = reason === 'reach' || reason === 'high' || reason === 'step';
    if (!reachable) { this.on('reject', { limb, hold: holdId, reason }); return; }
    e.attached = false;
    // a short way toward it and back: far enough to read as a try, and never
    // so far that the arm or leg folds up past its own shoulder or hip
    const gap = from.distanceTo(to), most = (isHand(limb) ? 0.26 : 0.18) * this.dims.scale;
    const part = from.clone().lerp(to, gap > 1e-6 ? Math.min(0.45, most / gap) : 0);
    e.anim = { kind: 'reject', t: 0, delay: 0.05, dur: 0.75, from, to: part, toN: e.n.clone(), lift: 0.08, hold: this.assign[limb] };
    this.focus.copy(to);
    this.on('reject', { limb, hold: holdId, reason });
  }

  chalk(prefer) {
    if (this.isBusy()) return false;
    if (this.assign.LH == null || this.assign.RH == null) return false;
    let hand = prefer && isHand(prefer) ? prefer : null;
    if (!hand) {
      const q = (l) => this.holds[this.assign[l]].type;
      const effort = { jug: 0, top: 0, edge: 1, pinch: 1.2, sloper: 1.5, pocket: 1.5, crimp: 2, foot: 3 };
      // keep the better hold, chalk the other hand
      hand = (effort[q('LH')] ?? 1) <= (effort[q('RH')] ?? 1) ? 'RH' : 'LH';
    }
    if (this.assign[hand] === this.assign[otherHand(hand)]) {
      // matched: still fine, other hand holds the whole hold
    }
    const e = this.eff[hand];
    e.attached = false;
    e.anim = { kind: 'chalk', t: 0, delay: 0.05, dur: 1.55, from: e.p.clone(), toN: e.n.clone(), hold: this.assign[hand], dipped: false };
    this.rateCache = null;
    this.on('chalkStart', { limb: hand });
    return true;
  }

  // A hand comes off to put the earbuds in (or take them out), the way it
  // would to chalk up. Returns false when that can't happen now.
  pods(prefer) {
    if (this.isBusy() || this.mode !== 'climb') return false;
    if (this.assign.LH == null || this.assign.RH == null) return false;
    let hand = prefer && isHand(prefer) ? prefer : null;
    if (!hand) {
      const q = (l) => this.holds[this.assign[l]].type;
      const effort = { jug: 0, top: 0, edge: 1, pinch: 1.2, sloper: 1.5, pocket: 1.5, crimp: 2, foot: 3 };
      hand = (effort[q('LH')] ?? 1) <= (effort[q('RH')] ?? 1) ? 'RH' : 'LH';
    }
    const e = this.eff[hand];
    e.attached = false;
    e.anim = { kind: 'pods', t: 0, delay: 0.05, dur: 1.35, from: e.p.clone(), toN: e.n.clone(), hold: this.assign[hand], touched: false };
    this.rateCache = null;
    this.on('lift', { limb: hand });
    return true;
  }

  slip() {
    if (this.mode !== 'climb') return;
    this.mode = 'fall';
    this.shift = null;
    this.fallT = 0;
    this.slips++;
    for (const l of LIMBS) { this.eff[l].attached = false; this.eff[l].anim = null; }
    this.fallFrom = { x: this.body.x, y: this.body.y };
    this.body.vy -= 0.6;
    this.queued = null;
    this.on('slip', {});
  }

  recover() {
    // go back a couple of moves: a calm, readable consequence
    const idx = Math.max(0, this.history.length - 3);
    const snap = this.history.length ? this.history[idx] : { assign: this.startAssign };
    this.history.length = idx;
    this.assign = { ...snap.assign };
    this.target = settlePose(this.dims, this.wall, contactsFor(this.dims, this.assign, this.holds), { x: this.body.x, y: this.body.y, th: 0 });
    this.mode = 'recover';
    this.shift = null;
    this.fallT = 0;
    const order = ['LH', 'RH', 'LF', 'RF'];
    order.forEach((l, i) => {
      const e = this.eff[l];
      const to = new THREE.Vector3(), toN = new THREE.Vector3();
      this.contactFor(l, to, toN);
      e.anim = { kind: 'move', t: 0, delay: 0.25 + i * 0.22, dur: 0.7, from: e.p.clone(), to, toN, lift: 0.08, hold: this.assign[l], silent: i > 1 };
      this.planDetour(l, e.anim);
    });
    this.grip = Math.max(this.grip, 0.72);
    this.rateCache = null;
    this.on('recover', {});
  }

  // ---------------------------------------------------------------- update
  update(dt) {
    this.time += dt;
    const B = this.body;
    // ---- limb animations
    for (const l of LIMBS) {
      const e = this.eff[l];
      const a = e.anim;
      if (!a) continue;
      a.t += dt;
      const k = clamp((a.t - a.delay) / a.dur, 0, 1);
      if (a.kind === 'move' || a.kind === 'reject') {
        if (a.kind === 'move') {
          this.pathAt(l, a, k, e.p);
          if (a.detour) {
            const w = k < a.peak ? (0.5 * k) / a.peak : 0.5 + (0.5 * (k - a.peak)) / (1 - a.peak);
            e.p.addScaledVector(a.detour, Math.sin(Math.PI * w));
          }
        } else {
          const kk = Math.sin(Math.PI * k);
          e.p.lerpVectors(a.from, a.to, kk).addScaledVector(a.toN, kk * a.lift);
        }
        if (k >= 1) {
          e.anim = null;
          if (a.kind === 'move') {
            e.attached = true;
            e.n.copy(a.toN);
            this.rateCache = null;
            if (this.mode === 'recover') {
              if (LIMBS.every((x) => this.eff[x].attached)) { this.mode = 'climb'; this.on('recovered', {}); }
            } else {
              this.moves++;
              this.history.push({ assign: { ...this.assign } });
              // weight arrives: a small drop onto a hand, a press up off a foot,
              // then a slow sag as the body relaxes into the new position
              if (isHand(l)) B.vy -= 0.2; else B.vy += 0.05;
              this.sag = isHand(l) ? 0.03 : 0.016;
              if (this.shift && this.shift.limb === l) this.shift = null;
              this.on('place', { limb: l, hold: a.hold, type: this.holds[a.hold].type, pos: e.p.clone(), reach: a.from.distanceTo(a.to) });
              if (this.topId != null && this.assign.LH === this.topId && this.assign.RH === this.topId && !this.npc) {
                this.mode = 'top';
                this.on('top', {});
              }
            }
          } else {
            e.attached = true;
            this.rateCache = null;
          }
          this.idleT = 0;
        }
      } else if (a.kind === 'pods') {
        const ear = this.model ? this.model.earPoint(l === 'LH' ? -1 : 1, this._v) : this._v.set(B.x, B.y + 0.6, this.bodyZ(B.x, B.y) + 0.3);
        const home = this._v2;
        this.contactFor(l, home, null);
        const p1 = 0.38, p2 = 0.62;
        if (k < p1) e.p.lerpVectors(home, ear, easeInOut(k / p1));
        else if (k < p2) {
          e.p.copy(ear);
          if (!a.touched) { a.touched = true; this.on('podsTouch', { limb: l }); }
        } else e.p.lerpVectors(ear, home, easeInOut((k - p2) / (1 - p2)));
        if (k >= 1) {
          e.anim = null;
          e.attached = true;
          this.rateCache = null;
          this.on('place', { limb: l, type: this.holds[a.hold].type, pos: e.p.clone() });
        }
      } else if (a.kind === 'chalk') {
        const bag = this.model ? this.model.bagPoint(this._v) : this._v.set(B.x, B.y, this.bodyZ(B.x, B.y) + 0.4);
        const home = this._v2;
        this.contactFor(l, home, null);
        const p1 = 0.3, p2 = 0.7;
        if (k < p1) e.p.lerpVectors(home, bag, easeInOut(k / p1));
        else if (k < p2) {
          const w = (k - p1) / (p2 - p1);
          e.p.copy(bag).add(this._v2.set(Math.sin(w * 18) * 0.02, Math.sin(w * 9) * 0.015 - 0.02, 0));
          if (!a.dipped) { a.dipped = true; this.on('chalkDip', { limb: l, pos: bag.clone() }); }
        } else {
          this.contactFor(l, home, null);
          e.p.lerpVectors(bag, home, easeInOut((k - p2) / (1 - p2)));
        }
        if (k >= 1) {
          e.anim = null;
          e.attached = true;
          this.grip = Math.min(1, this.grip + 0.2);
          this.chalkBoost = 1;
          this.rateCache = null;
          this.on('chalkDone', { limb: l, pos: e.p.clone() });
        }
      }
    }

    // ---- attached limbs glide to their exact contact (e.g. when matching)
    for (const l of LIMBS) {
      const e = this.eff[l];
      if (e.anim) continue;
      if (e.attached) {
        if (this.contactFor(l, e.goal, null)) e.p.lerp(e.goal, damp(dt, 0.08));
      } else {
        this.danglePos(l, e.goal);
        if (!isHand(l)) e.goal.add(this._v2.set(0, -0.06, -0.12));
        e.p.lerp(e.goal, damp(dt, this.mode === 'fall' ? 0.12 : 0.25));
      }
    }

    // ---- body spring toward the solved pose
    // While a limb travels, aim first at the weight-shifted pose, then ease
    // into the final one as the limb arrives.
    const A = this.aim;
    if (this.shift && this.eff[this.shift.limb].anim) {
      const a = this.eff[this.shift.limb].anim, S = this.shift;
      const pre = easeInOut(clamp(a.t / (a.delay + a.dur * 0.35), 0, 1));
      const post = easeInOut(clamp((a.t - a.delay - a.dur * 0.3) / (a.dur * 0.7), 0, 1));
      const mx = S.from.x + (S.mid.x - S.from.x) * pre, my = S.from.y + (S.mid.y - S.from.y) * pre, mt = S.from.th + (S.mid.th - S.from.th) * pre;
      A.x = mx + (this.target.x - mx) * post; A.y = my + (this.target.y - my) * post; A.th = mt + (this.target.th - mt) * post;
    } else {
      A.x = this.target.x; A.y = this.target.y; A.th = this.target.th;
    }
    this.sag *= Math.exp(-dt / 0.9);
    let tx = A.x, ty = A.y - this.sag, tth = A.th;
    let w = 5.4, z = 0.74;
    if (this.mode === 'fall') {
      tx = this.fallFrom.x; ty = this.fallFrom.y - 0.45; tth = 0; w = 4.2; z = 0.32;
      this.fallT += dt;
      if (this.fallT > 1.9) this.recover();
    }
    if (this.mode === 'recover') { w = 3.2; z = 0.9; }
    if (this.mode === 'top') { w = 4.5; z = 0.8; }
    const ax = w * w * (tx - B.x) - 2 * z * w * B.vx;
    const ay = w * w * (ty - B.y) - 2 * z * w * B.vy;
    const at = w * w * (tth - B.th) - 2 * z * w * B.vth;
    const h = Math.min(dt, 1 / 30);
    B.vx += ax * h; B.vy += ay * h; B.vth += at * h;
    B.x += B.vx * h; B.y += B.vy * h; B.th += B.vth * h;

    // ---- grip
    if (this.mode === 'climb' && !this.npc) {
      if (!this.rateCache) {
        const ea = this.effectiveAssign();
        this.rateCache = { r: gripRate(this.dims, this.holds, ea, this.target, 0, this.pump) };
      }
      let r = this.rateCache.r;
      if (r < 0) r *= 1 - 0.35 * this.chalkBoost;
      this.grip = clamp(this.grip + r * dt, 0, 1);
      this.gripRateNow = r;
      if (this.grip <= 0) this.slip();
    } else {
      this.gripRateNow = 0;
    }
    this.chalkBoost = Math.max(0, this.chalkBoost - dt / 14);

    // queued move
    if (this.queued && !this.isBusy()) {
      const q = this.queued; this.queued = null;
      this.requestMove(q.limb, q.holdId);
    }

    // look: drift toward the hands when idle
    this.idleT += dt;
    if (this.idleT > 1.6) {
      const lh = this.eff.LH.p, rh = this.eff.RH.p;
      this._v.set((lh.x + rh.x) / 2, Math.max(lh.y, rh.y) + 0.35, (lh.z + rh.z) / 2);
      this.focus.lerp(this._v, damp(dt, 1.5));
    }

    // breathing: slower and calmer when grip is good
    const breathHz = this.npc ? 0.22 : 0.2 + (1 - this.grip) * 0.25;
    this.breath += dt * Math.PI * 2 * breathHz;
    this.tremble = !this.npc && this.mode === 'climb' && this.grip < 0.25 ? (0.25 - this.grip) * 4 : 0;
    this.updateBack(dt);
    this.updateRender(dt);
  }

  updateBack(dt) {
    const v = this._v.set(0, 0, 0);
    let n = 0;
    for (const l of LIMBS) {
      if (this.assign[l] == null) continue;
      const h = this.holds[this.assign[l]];
      v.x += h.n.x; v.y += h.n.y; v.z += h.n.z; n++;
    }
    const pn = this.wall.normal(this.body.x, this.body.y);
    v.x += pn.x * 2; v.y += pn.y * 2; v.z += pn.z * 2;
    v.y *= 0.5;
    v.normalize();
    this.back.lerp(v, damp(dt, 0.6)).normalize();
  }

  updateRender(dt) {
    const P = this.pose, B = this.body, d = this.dims;
    let x = B.x, y = B.y;
    if (this.tremble) { x += Math.sin(this.time * 47) * 0.004 * this.tremble; y += Math.sin(this.time * 39) * 0.003 * this.tremble; }
    P.pelvis.set(x, y, this.bodyZ(x, y) + d.hipZ);
    const pth = B.th * 0.6;
    P.pelvisUp.set(-Math.sin(pth), Math.cos(pth), 0);
    const c = Math.cos(B.th), s = Math.sin(B.th);
    const mx = x - s * d.ps, my = y + c * d.ps;
    const sz = this.bodyZ(mx, my) + d.shoulderZ;
    const wx = P.pelvis.x + P.pelvisUp.x * 0.1, wy = P.pelvis.y + P.pelvisUp.y * 0.1, wz = P.pelvis.z;
    P.chestUp.set(mx - wx, my - wy, sz - wz).normalize();
    // twist the chest toward a reaching hand
    let tw = 0;
    for (const l of ['LH', 'RH']) {
      const a = this.eff[l].anim;
      if (a && a.kind !== 'chalk') tw += -sideOf(l) * 0.2 * Math.sin(Math.PI * clamp((a.t - a.delay) / a.dur, 0, 1));
      if (a && a.kind === 'chalk') tw += sideOf(l) * 0.25 * Math.sin(Math.PI * clamp((a.t - a.delay) / a.dur, 0, 1));
    }
    this.twist += (tw - this.twist) * damp(dt, 0.15);
    P.twist = this.twist;
    P.hipTwist = this.twist * 0.35;
    P.breath = this.breath;
    for (const l of ['LH', 'RH']) {
      const e = this.eff[l], o = P.hands[LIMB_INDEX[l]];
      o.p.copy(e.p); o.n.copy(e.n); o.attached = e.attached; o.reaching = !!e.anim;
    }
    for (const l of ['LF', 'RF']) {
      // the renderer sets the heel from the toe, to follow the knee
      const e = this.eff[l], o = P.feet[LIMB_INDEX[l]];
      o.toe.copy(e.p); o.n.copy(e.n); o.attached = e.attached; o.reaching = !!e.anim;
    }
  }

  // ---------------------------------------------------------------- reach hints
  // Incrementally tests nearby holds so the frame never stalls.
  reachStep(budgetMs, limbFilter) {
    const key = JSON.stringify(this.assign) + (limbFilter || '');
    if (key !== this.reachKey) {
      this.reachKey = key;
      const jobs = [];
      const px = this.target.x, py = this.target.y;
      this.holds.forEach((h, id) => {
        if (Math.hypot(h.x - px, h.y - (py + 0.3)) > 1.75) return;
        for (const l of LIMBS) {
          if (limbFilter && l !== limbFilter) continue;
          if (this.assign[l] === id) continue;
          jobs.push([l, id]);
        }
      });
      this.reach = { jobs, i: 0, map: new Map(), done: false };
    }
    const R = this.reach;
    if (!R || R.done) return R;
    const t0 = performance.now();
    while (R.i < R.jobs.length && performance.now() - t0 < budgetMs) {
      const [l, id] = R.jobs[R.i++];
      const r = this.check(l, id);
      if (r.ok) {
        if (!R.map.has(id)) R.map.set(id, new Set());
        R.map.get(id).add(l);
      }
    }
    if (R.i >= R.jobs.length) R.done = true;
    return R;
  }

  progress() {
    // 0..1 by the highest hand relative to the route span
    const top = this.holds[this.topId];
    const startY = Math.min(this.holds[this.startAssign.LH].y, this.holds[this.startAssign.RH].y);
    const hy = Math.max(this.eff.LH.p.y, this.eff.RH.p.y);
    return clamp((hy - startY) / (top.y - startY), 0, 1);
  }
}
