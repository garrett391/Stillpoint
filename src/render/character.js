// Procedural climber: realistic proportions, simplified surfaces, no face
// detail beyond planes. Arms and legs are tubes rebuilt every frame from IK so
// elbows and knees bend smoothly instead of looking like a jointed mannequin.
import * as THREE from 'three';
import { loft, BendTube, curve } from './geom.js';
import { clamp } from '../core/util.js';

export const LOOKS = {
  a: {
    scale: 1.0, skin: '#d9b498', top: '#6c6e4d', topStyle: 'tank', bottom: '#46464b', bottomStyle: 'crop',
    hair: '#4b3426', hairStyle: 'pony', limb: 1.0,
  },
  b: {
    scale: 1.06, skin: '#d2aa8c', top: '#c9bea7', topStyle: 'tee', bottom: '#696849', bottomStyle: 'shorts',
    hair: '#3d2b20', hairStyle: 'short', limb: 1.12,
  },
  // background people in the gym
  c: {
    scale: 1.03, skin: '#c49b7d', top: '#8b9273', topStyle: 'tee', bottom: '#4a4a4e', bottomStyle: 'crop',
    hair: '#2a2420', hairStyle: 'short', limb: 1.08,
  },
  d: {
    scale: 0.98, skin: '#e0bea4', top: '#a58f78', topStyle: 'tank', bottom: '#59574f', bottomStyle: 'crop',
    hair: '#6b4b34', hairStyle: 'pony', limb: 0.97,
  },
};

const WEB = '#575049', WEB_ACCENT = '#a8865f', BAG = '#b7ac8f', BAG_RIM = '#4c4843';
const SHOE = '#3a3938', SHOE_RAND = '#ab7a43', SHOE_STRAP = '#2c2b2b';

function resample(keys, n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const y = keys[0].y + (keys[keys.length - 1].y - keys[0].y) * t;
    let k = 0;
    while (k < keys.length - 2 && keys[k + 1].y < y) k++;
    const a = keys[k], b = keys[k + 1];
    let f = (y - a.y) / (b.y - a.y);
    f = f * f * (3 - 2 * f) * 0.5 + f * 0.5;
    const L = (p) => (a[p] || 0) + ((b[p] || 0) - (a[p] || 0)) * f;
    out.push({ y, rx: L('rx'), rz: L('rz'), cx: L('cx'), cz: L('cz') });
  }
  return out;
}

const scaleSt = (st, s) => st.map((o) => ({ y: o.y * s, rx: o.rx * s, rz: o.rz * s, cx: (o.cx || 0) * s, cz: (o.cz || 0) * s }));

function twoBone(root, target, a, b, pole, outMid, outEnd) {
  const d = new THREE.Vector3().subVectors(target, root);
  let L = d.length();
  const dir = L > 1e-6 ? d.divideScalar(L) : d.set(0, -1, 0);
  L = clamp(L, Math.abs(a - b) + 1e-3, a + b - 1e-3);
  const cosA = clamp((a * a + L * L - b * b) / (2 * a * L), -1, 1);
  const sinA = Math.sqrt(1 - cosA * cosA);
  const p = pole.clone().addScaledVector(dir, -pole.dot(dir));
  if (p.lengthSq() < 1e-8) p.set(0, 0, 1);
  p.normalize();
  outMid.copy(root).addScaledVector(dir, a * cosA).addScaledVector(p, a * sinA);
  outEnd.copy(root).addScaledVector(dir, L);
}

const _m = new THREE.Matrix4();
function basisQuat(x, y, z, q) {
  _m.makeBasis(x, y, z);
  return q.setFromRotationMatrix(_m);
}

export class ClimberModel {
  constructor(lookId = 'a') {
    const L = LOOKS[lookId] || LOOKS.a;
    this.look = L;
    const S = (this.S = L.scale);
    this.group = new THREE.Group();
    this.group.name = 'climber';
    const mat = (this.mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 }));
    const skinMat = (this.skinMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0 }));
    const mk = (g, m = mat, parent = this.group) => {
      const mesh = new THREE.Mesh(g, m);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };
    const skin = L.skin;

    // ---------------- pelvis (shorts/pants + harness + chalk bag)
    this.pelvisG = new THREE.Group();
    this.group.add(this.pelvisG);
    const pelvisKeys = [
      { y: -0.168, rx: 0.02, rz: 0.02, cz: 0.004 },
      { y: -0.15, rx: 0.065, rz: 0.05, cz: 0.006 },
      { y: -0.12, rx: 0.115, rz: 0.08, cz: 0.012 },
      { y: -0.075, rx: 0.145, rz: 0.102, cz: 0.02 },
      { y: -0.03, rx: 0.152, rz: 0.104, cz: 0.016 },
      { y: 0.03, rx: 0.145, rz: 0.096, cz: 0.006 },
      { y: 0.09, rx: 0.124, rz: 0.084, cz: 0.0 },
      { y: 0.13, rx: 0.106, rz: 0.074, cz: 0.0 },
    ];
    const pelvisSt = scaleSt(resample(pelvisKeys, 12), S);
    mk(loft(pelvisSt, { segs: 22, color: L.bottom }), mat, this.pelvisG);
    // harness waist belt: a band hugging the hips
    const beltSt = scaleSt([
      { y: 0.035, rx: 0.152, rz: 0.104, cz: 0.008 },
      { y: 0.045, rx: 0.156, rz: 0.108, cz: 0.008 },
      { y: 0.095, rx: 0.144, rz: 0.098, cz: 0.002 },
      { y: 0.105, rx: 0.14, rz: 0.095, cz: 0.0 },
    ], S);
    mk(loft(beltSt, {
      segs: 26, capTop: false, capBottom: false,
      color: (x, y) => (y < 0.044 * S || y > 0.098 * S ? WEB_ACCENT : WEB),
    }), mat, this.pelvisG);
    // gear loops + belay loop
    for (const sx of [-1, 1]) {
      const g = new THREE.TorusGeometry(0.032 * S, 0.006 * S, 6, 14, Math.PI);
      const m = mk(g, new THREE.MeshStandardMaterial({ color: WEB, roughness: 0.9 }), this.pelvisG);
      m.position.set(sx * 0.14 * S, 0.035 * S, -0.02 * S);
      m.rotation.set(Math.PI, sx * 1.2, 0);
    }
    // chalk bag at the back
    const bagG = new THREE.Group();
    bagG.position.set(0.0, 0.0, 0.142 * S);
    bagG.rotation.x = 0.12;
    this.pelvisG.add(bagG);
    const bag = mk(new THREE.CylinderGeometry(0.052 * S, 0.06 * S, 0.12 * S, 18, 1), new THREE.MeshStandardMaterial({ color: BAG, roughness: 0.95 }), bagG);
    bag.position.y = -0.02 * S;
    const rim = mk(new THREE.TorusGeometry(0.052 * S, 0.008 * S, 8, 20), new THREE.MeshStandardMaterial({ color: BAG_RIM, roughness: 0.9 }), bagG);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.04 * S;
    const brush = mk(new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.07 * S, 6), new THREE.MeshStandardMaterial({ color: '#8b7b62', roughness: 0.9 }), bagG);
    brush.position.set(0.058 * S, 0.0, 0.01 * S);
    this.hipLocal = [new THREE.Vector3(-0.085 * S, -0.05 * S, 0.005 * S), new THREE.Vector3(0.085 * S, -0.05 * S, 0.005 * S)];
    this.tieInLocal = new THREE.Vector3(0, 0.02 * S, -0.12 * S);
    this.bagLocal = new THREE.Vector3(0, 0.07 * S, 0.17 * S);

    // ---------------- chest (torso, neck, head)
    this.chestG = new THREE.Group();
    this.group.add(this.chestG);
    const torsoKeys = [
      { y: -0.08, rx: 0.128, rz: 0.09, cz: 0 },
      { y: 0.0, rx: 0.117, rz: 0.084, cz: 0 },
      { y: 0.08, rx: 0.123, rz: 0.087, cz: -0.004 },
      { y: 0.16, rx: 0.136, rz: 0.094, cz: -0.01 },
      { y: 0.24, rx: 0.148, rz: 0.097, cz: -0.012 },
      { y: 0.3, rx: 0.157, rz: 0.091, cz: -0.006 },
      { y: 0.345, rx: 0.16, rz: 0.078, cz: 0.002 },
      { y: 0.38, rx: 0.128, rz: 0.062, cz: 0.006 },
      { y: 0.405, rx: 0.075, rz: 0.05, cz: 0.008 },
      { y: 0.425, rx: 0.046, rz: 0.042, cz: 0.008 },
    ];
    const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
    const tank = (x, y, z) => {
      y /= S; x /= S; z /= S;
      const ax = Math.abs(x);
      const body = 1 - ss(0.255, 0.285, y);
      const strap = ss(0.042, 0.06, ax) * (1 - ss(0.09, 0.108, ax)) * (1 - ss(0.412, 0.432, y));
      const front = Math.max(1 - ss(0.285, 0.315, y), strap);
      const half = 0.034 + Math.max(0, 0.355 - y) * 0.95;
      const back = (1 - ss(half - 0.014, half + 0.014, ax)) * (1 - ss(0.412, 0.432, y));
      const w = ss(-0.03, 0.03, z);
      return Math.max(body, front + (back - front) * w);
    };
    const tee = (x, y) => 1 - ss(0.398, 0.41, y / S);
    const topFn = L.topStyle === 'tank' ? tank : tee;
    const skinC = new THREE.Color(skin), topC = new THREE.Color(L.top), mixC = new THREE.Color();
    const torsoSt = scaleSt(resample(torsoKeys, 34), S);
    if (L.topStyle === 'tee') for (const s of torsoSt) { if (s.y < 0.39 * S) { s.rx += 0.008 * S; s.rz += 0.008 * S; } }
    // shirt hem hangs over the pants
    torsoSt[0].rx += 0.012 * S; torsoSt[0].rz += 0.01 * S;
    torsoSt[1].rx += 0.008 * S; torsoSt[1].rz += 0.007 * S;
    this.torso = mk(loft(torsoSt, { segs: 44, color: (x, y, z) => mixC.copy(skinC).lerp(topC, topFn(x, y, z)) }), mat, this.chestG);
    this.shoulderLocal = [new THREE.Vector3(-0.163 * S, 0.352 * S, 0.006 * S), new THREE.Vector3(0.163 * S, 0.352 * S, 0.006 * S)];
    // shoulder caps round off the join between torso and arm
    const capColor = L.topStyle === 'tee' ? L.top : skin;
    const capR = (L.topStyle === 'tee' ? 0.0545 : 0.0435) * S * L.limb;
    this.shoulderCaps = this.shoulderLocal.map(() => {
      const g = new THREE.SphereGeometry(capR, 18, 14);
      paint(g, capColor);
      return mk(g, L.topStyle === 'tee' ? mat : skinMat);
    });
    // neck
    const neck = mk(loft(scaleSt([
      { y: 0.38, rx: 0.05, rz: 0.047, cz: 0.012 },
      { y: 0.43, rx: 0.046, rz: 0.045, cz: 0.012 },
      { y: 0.49, rx: 0.044, rz: 0.043, cz: 0.008 },
    ], S), { segs: 18, color: skin, capTop: false }), skinMat, this.chestG);
    neck.castShadow = true;

    this.headG = new THREE.Group();
    this.headG.position.set(0, 0.468 * S, 0.006 * S);
    this.chestG.add(this.headG);
    const headKeys = [
      { y: -0.012, rx: 0.02, rz: 0.025, cz: -0.05 },
      { y: 0.0, rx: 0.044, rz: 0.055, cz: -0.032 },
      { y: 0.025, rx: 0.06, rz: 0.075, cz: -0.016 },
      { y: 0.06, rx: 0.07, rz: 0.09, cz: -0.004 },
      { y: 0.1, rx: 0.075, rz: 0.097, cz: 0.004 },
      { y: 0.14, rx: 0.077, rz: 0.098, cz: 0.008 },
      { y: 0.175, rx: 0.071, rz: 0.088, cz: 0.01 },
      { y: 0.2, rx: 0.055, rz: 0.069, cz: 0.01 },
      { y: 0.216, rx: 0.03, rz: 0.04, cz: 0.01 },
      { y: 0.222, rx: 0.008, rz: 0.01, cz: 0.01 },
    ];
    const headSt = scaleSt(resample(headKeys, 22), S);
    const faceShape = (x, y, z) => {
      const yy = y / S, xx = x / S;
      if (z < 0) {
        // flatter face plane, softly recessed eye line
        z *= 0.94;
        const eye = Math.exp(-(((yy - 0.112) / 0.018) ** 2)) * Math.exp(-(((Math.abs(xx) - 0.031) / 0.02) ** 2));
        z += eye * 0.006 * S;
      }
      return [x, y, z];
    };
    mk(loft(headSt, { segs: 28, color: skin, shape: faceShape }), skinMat, this.headG);
    // nose
    const noseSt = scaleSt([
      { y: 0.07, rx: 0.002, rz: 0.003, cz: -0.103 },
      { y: 0.074, rx: 0.012, rz: 0.012, cz: -0.1 },
      { y: 0.09, rx: 0.01, rz: 0.01, cz: -0.098 },
      { y: 0.115, rx: 0.006, rz: 0.006, cz: -0.094 },
      { y: 0.122, rx: 0.002, rz: 0.002, cz: -0.092 },
    ], S);
    mk(loft(noseSt, { segs: 10, color: skin }), skinMat, this.headG);
    for (const sx of [-1, 1]) {
      const ear = mk(new THREE.SphereGeometry(0.02 * S, 10, 8), skinMat, this.headG);
      paint(ear.geometry, skin);
      ear.position.set(sx * 0.074 * S, 0.095 * S, 0.012 * S);
      ear.scale.set(0.45, 1.2, 0.8);
    }
    // hair: an open cap from the crown down to a hairline
    const hairMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.74, side: THREE.DoubleSide });
    const pony = L.hairStyle === 'pony';
    mk(hairCap(headSt, S, pony ? { front: 0.172, side: 0.112, back: 0.028, puff: 0.0, tousle: 0 } : { front: 0.176, side: 0.128, back: 0.05, puff: 0.006, tousle: 0.008 }, L.hair), hairMat, this.headG);
    this.pony = null;
    if (L.hairStyle === 'pony') {
      const tie = mk(new THREE.TorusGeometry(0.018 * S, 0.006 * S, 6, 12), new THREE.MeshStandardMaterial({ color: '#2f2d2b', roughness: 0.8 }), this.headG);
      tie.position.set(0, 0.135 * S, 0.103 * S);
      tie.rotation.x = 0.9;
      const ponyTube = new BendTube({
        radial: 10, rows: 16, color: () => L.hair,
        profile: curve([[0, 0.022 * S], [0.25, 0.03 * S], [0.6, 0.026 * S], [0.9, 0.014 * S], [1, 0.004 * S]]),
        flat: 0.75,
      });
      this.ponyMesh = mk(ponyTube.geometry, hairMat);
      this.ponyMesh.frustumCulled = false;
      this.pony = {
        tube: ponyTube,
        baseLocal: new THREE.Vector3(0, 0.132 * S, 0.112 * S),
        base: new THREE.Vector3(), mid: new THREE.Vector3(), tip: new THREE.Vector3(),
        pMid: new THREE.Vector3(), pTip: new THREE.Vector3(), init: false,
      };
    }

    // ---------------- arms
    const ls = L.limb;
    const up = curve([[0, 0.043], [0.14, 0.046], [0.5, 0.04], [0.88, 0.034], [1, 0.032]]);
    const fo = curve([[0, 0.032], [0.18, 0.036], [0.55, 0.03], [1, 0.022]]);
    const sleeve = L.topStyle === 'tee';
    this.arms = [0, 1].map(() => {
      const t = new BendTube({
        radial: 12, rows: 28,
        profile: (u, seg, lt) => S * ls * (seg === 0 ? up(lt) + (sleeve && lt < 0.42 ? 0.011 : 0) : fo(lt)),
        color: (u) => (sleeve && u < 0.2 ? L.top : skin),
      });
      const m = mk(t.geometry, skinMat);
      m.frustumCulled = false;
      return t;
    });
    this.upperArm = 0.29 * S;
    this.foreArm = 0.32 * S;
    this.wristAt = 0.235 * S;

    // hands with a curl morph target
    this.hands = [-1, 1].map((side) => {
      const g = handGeometry(S * Math.sqrt(ls) * 1.12, skin, side);
      const m = mk(g, skinMat);
      m.morphTargetInfluences = [0];
      return m;
    });

    // ---------------- legs
    const th = curve([[0, 0.082], [0.2, 0.077], [0.6, 0.064], [1, 0.05]]);
    const sh = curve([[0, 0.05], [0.25, 0.053], [0.6, 0.042], [1, 0.03]]);
    const crop = L.bottomStyle === 'crop';
    const legLen = 0.43 + 0.42;
    this.legs = [0, 1].map(() => {
      const t = new BendTube({
        radial: 14, rows: 32,
        profile: (u, seg, lt) => {
          const base = seg === 0 ? th(lt) : sh(lt);
          let cloth = 0;
          if (crop) cloth = seg === 0 || lt < 0.58 ? 0.009 : 0;
          else cloth = seg === 0 && lt < 0.8 ? 0.016 + (lt > 0.6 ? (lt - 0.6) * 0.03 : 0) : 0;
          return S * Math.sqrt(ls) * (base + cloth);
        },
        color: (u) => {
          const s = u * legLen;
          if (crop) return s < 0.43 + 0.42 * 0.585 ? L.bottom : skin;
          return s < 0.43 * 0.805 ? L.bottom : skin;
        },
      });
      const m = mk(t.geometry, mat);
      m.frustumCulled = false;
      return t;
    });
    this.thigh = 0.43 * S;
    this.shin = 0.42 * S;
    this.legLoops = [0, 1].map(() => {
      const m = mk(new THREE.TorusGeometry(0.088 * S * Math.sqrt(ls), 0.011 * S, 6, 22), new THREE.MeshStandardMaterial({ color: WEB, roughness: 0.9 }));
      return m;
    });

    // shoes
    this.shoes = [-1, 1].map(() => {
      const outer = new THREE.Group();
      this.group.add(outer);
      const g = shoeGeometry(S);
      const m = mk(g, mat, outer);
      m.rotation.x = Math.atan2(0.064, 0.178);
      return outer;
    });

    // scratch
    this._v = Array.from({ length: 12 }, () => new THREE.Vector3());
    this._q = new THREE.Quaternion();
    this._headQ = new THREE.Quaternion();
    this.shoulders = [new THREE.Vector3(), new THREE.Vector3()];
    this.hips = [new THREE.Vector3(), new THREE.Vector3()];
    this.elbows = [new THREE.Vector3(), new THREE.Vector3()];
    this.knees = [new THREE.Vector3(), new THREE.Vector3()];
    this.wrists = [new THREE.Vector3(), new THREE.Vector3()];
    this.handEnds = [new THREE.Vector3(), new THREE.Vector3()];
    this.ankles = [new THREE.Vector3(), new THREE.Vector3()];
    this.curl = [0.3, 0.3];
    this._headM = new THREE.Matrix4();
  }

  tieIn(out) {
    return out.copy(this.tieInLocal).applyMatrix4(this.pelvisG.matrix);
  }
  bagPoint(out) {
    return out.copy(this.bagLocal).applyMatrix4(this.pelvisG.matrix);
  }

  // pose: see ClimberController.computeRenderPose
  update(pose, dt) {
    const S = this.S;
    const [X, Y, Z, Xc, Yc, Zc, tmp, tmp2, pole, mid, end] = this._v;
    // pelvis
    Y.copy(pose.pelvisUp).normalize();
    Z.copy(pose.back).addScaledVector(Y, -pose.back.dot(Y)).normalize();
    X.crossVectors(Y, Z).normalize();
    basisQuat(X, Y, Z, this.pelvisG.quaternion);
    this.pelvisG.position.copy(pose.pelvis);
    this.pelvisG.updateMatrix();
    // chest
    Yc.copy(pose.chestUp).normalize();
    Zc.copy(pose.back).addScaledVector(Yc, -pose.back.dot(Yc)).normalize();
    Xc.crossVectors(Yc, Zc).normalize();
    basisQuat(Xc, Yc, Zc, this.chestG.quaternion);
    if (pose.twist) this.chestG.quaternion.multiply(this._q.setFromAxisAngle(tmp.set(0, 1, 0), pose.twist));
    this.chestG.position.copy(pose.pelvis).addScaledVector(Y, 0.1 * S);
    const b = Math.sin(pose.breath || 0);
    this.chestG.scale.set(1 + 0.008 * b, 1 + 0.004 * b, 1 + 0.014 * b);
    this.chestG.updateMatrix();

    // arms
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? -1 : 1;
      const h = pose.hands[i];
      const sp = this.shoulders[i].copy(this.shoulderLocal[i]).applyMatrix4(this.chestG.matrix);
      const below = clamp((sp.y - h.p.y) / 0.4, -1, 1);
      pole.copy(Xc).multiplyScalar(side * (0.75 - 0.35 * Math.max(0, below)))
        .addScaledVector(Yc, -0.55 + 0.9 * Math.max(0, below))
        .addScaledVector(Zc, 0.55 + 0.3 * Math.max(0, below));
      if (pose.elbowPole) pole.copy(pose.elbowPole).x *= side;
      twoBone(sp, h.p, this.upperArm, this.foreArm, pole, this.elbows[i], this.handEnds[i]);
      const dir = tmp.subVectors(this.handEnds[i], this.elbows[i]).normalize();
      this.wrists[i].copy(this.elbows[i]).addScaledVector(dir, this.wristAt);
      this.arms[i].update(sp, this.elbows[i], this.wrists[i], Zc);
      const ad = tmp2.subVectors(this.elbows[i], sp).normalize();
      this.shoulderCaps[i].position.copy(sp).addScaledVector(ad, 0.003 * S);
      // hand orientation
      const hand = this.hands[i];
      const hy = tmp2.copy(dir);
      if (h.attached) hy.lerp(tmp.set(0, 1, 0), 0.35).normalize();
      const hz = mid.copy(h.attached ? h.n : Zc);
      hz.addScaledVector(hy, -hz.dot(hy)).normalize();
      const hx = end.crossVectors(hy, hz).normalize();
      basisQuat(hx, hy, hz, hand.quaternion);
      hand.position.copy(this.wrists[i]);
      const target = h.attached ? 1 : h.reaching ? 0.1 : 0.35;
      this.curl[i] += (target - this.curl[i]) * Math.min(1, dt * 10);
      hand.morphTargetInfluences[0] = this.curl[i];
    }

    // legs
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? -1 : 1;
      const f = pose.feet[i];
      const hp = this.hips[i].copy(this.hipLocal[i]).applyMatrix4(this.pelvisG.matrix);
      pole.copy(X).multiplyScalar(side * 0.6).addScaledVector(Z, 1.0).addScaledVector(Y, 0.08);
      if (pose.kneePole) pole.copy(pose.kneePole).x *= side;
      twoBone(hp, f.ankle, this.thigh, this.shin, pole, this.knees[i], this.ankles[i]);
      this.legs[i].update(hp, this.knees[i], this.ankles[i], Z);
      // leg loop around upper thigh
      const loop = this.legLoops[i];
      const td = tmp.subVectors(this.knees[i], hp).normalize();
      loop.position.copy(hp).addScaledVector(td, 0.075 * S);
      loop.quaternion.setFromUnitVectors(tmp2.set(0, 0, 1), td);
      // shoe: forward axis toward the toe
      const shoe = this.shoes[i];
      const F = tmp.subVectors(f.toe, this.ankles[i]);
      if (F.lengthSq() < 1e-6) F.set(0, -0.3, -1);
      F.normalize();
      const Fy = tmp2.set(0, 1, 0).addScaledVector(F, -F.y).normalize();
      const Fz = mid.copy(F).negate();
      const Fx = end.crossVectors(Fy, Fz).normalize();
      Fy.crossVectors(Fz, Fx).normalize();
      basisQuat(Fx, Fy, Fz, shoe.quaternion);
      shoe.position.copy(this.ankles[i]);
    }

    // head look
    if (pose.look) {
      // look target is in climber-group space; head position in same space
      const hw = tmp.copy(this.headG.position).applyMatrix4(this.chestG.matrix);
      const d = tmp2.subVectors(pose.look, hw).applyQuaternion(this._q.copy(this.chestG.quaternion).invert());
      const yaw = clamp(-Math.atan2(d.x, -d.z), -0.9, 0.9);
      const pitch = clamp(Math.atan2(d.y, Math.hypot(d.x, d.z)), -0.45, 0.55);
      const e = new THREE.Euler(pitch, yaw, 0, 'YXZ');
      this._headQ.setFromEuler(e);
      this.headG.quaternion.slerp(this._headQ, Math.min(1, dt * 3.5));
    }

    // ponytail secondary motion (verlet in climber space)
    if (this.pony) {
      const P = this.pony;
      this.headG.updateMatrix();
      const headM = this._headM.multiplyMatrices(this.chestG.matrix, this.headG.matrix);
      P.base.copy(P.baseLocal).applyMatrix4(headM);
      const hc = tmp.set(0, 0.1 * S, 0).applyMatrix4(headM);
      if (!P.init) {
        P.mid.copy(P.base).add(tmp2.set(0, -0.08, 0.05));
        P.tip.copy(P.mid).add(tmp2.set(0, -0.12, 0.01));
        P.pMid.copy(P.mid); P.pTip.copy(P.tip); P.init = true;
      }
      const sdt = Math.min(dt, 1 / 30);
      for (const [p, pp] of [[P.mid, P.pMid], [P.tip, P.pTip]]) {
        const vx = (p.x - pp.x) * 0.93, vy = (p.y - pp.y) * 0.93, vz = (p.z - pp.z) * 0.93;
        pp.copy(p);
        p.x += vx; p.y += vy - 9.8 * sdt * sdt; p.z += vz + 0.6 * sdt * sdt;
      }
      for (let k = 0; k < 3; k++) {
        constrain(P.base, P.mid, 0.09 * S, true);
        constrain(P.mid, P.tip, 0.12 * S, false);
        for (const p of [P.mid, P.tip]) {
          const d = tmp2.subVectors(p, hc);
          const l = d.length();
          if (l < 0.11 * S) p.copy(hc).addScaledVector(d.normalize(), 0.11 * S);
          // keep it behind the shoulders
          const back = tmp2.subVectors(p, this.chestG.position).dot(Zc);
          if (back < 0.07 * S) p.addScaledVector(Zc, 0.07 * S - back);
        }
      }
      P.tube.update(P.base, P.mid, P.tip, Zc);
    }
  }
}

const _cd = new THREE.Vector3();
function constrain(a, b, len, pinA) {
  const d = _cd.subVectors(b, a);
  const l = d.length() || 1e-6;
  const diff = (l - len) / l;
  if (pinA) b.addScaledVector(d, -diff);
  else { a.addScaledVector(d, diff * 0.3); b.addScaledVector(d, -diff * 0.7); }
}

function paint(g, hex) {
  const c = new THREE.Color(hex);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
}

function hairCap(headSt, S, o, hex) {
  const prof = (y) => {
    let k = 0;
    while (k < headSt.length - 2 && headSt[k + 1].y < y) k++;
    const a = headSt[k], b = headSt[k + 1];
    const f = clamp((y - a.y) / (b.y - a.y), 0, 1);
    return { rx: a.rx + (b.rx - a.rx) * f, rz: a.rz + (b.rz - a.rz) * f, cz: a.cz + (b.cz - a.cz) * f };
  };
  const crown = headSt[headSt.length - 1].y;
  const rows = 22, segs = 40, ring = segs + 1;
  const pos = [], col = [], idx = [];
  const c = new THREE.Color(hex);
  for (let i = 0; i < rows; i++) {
    const t = i / (rows - 1);
    for (let j = 0; j < ring; j++) {
      const phi = (j / segs) * Math.PI * 2;
      const fr = -Math.sin(phi);
      const hl = (fr > 0 ? o.side + (o.front - o.side) * Math.pow(fr, 1.4) : o.side + (o.back - o.side) * Math.pow(-fr, 1.1)) * S;
      const y = crown + 0.004 * S - (crown + 0.004 * S - hl) * Math.pow(t, 0.85);
      const p = prof(Math.min(y, crown));
      const tz = o.tousle ? o.tousle * S * (0.5 + 0.5 * Math.sin(phi * 9 + t * 7) * Math.cos(phi * 4 - t * 11)) * (1 - t * 0.6) : 0;
      const k = 1.065 + (o.puff * S) / Math.max(p.rx, 0.01) * (1 - t * 0.5);
      const edge = t > 0.92 ? 1 - (t - 0.92) * 0.25 : 1;
      pos.push(Math.cos(phi) * (p.rx * k + 0.003 * S + tz) * edge, y + (i === 0 ? 0.004 * S : 0), p.cz + Math.sin(phi) * (p.rz * k + 0.004 * S + tz) * edge);
      const shade = 0.92 + 0.08 * Math.sin(phi * 14 + t * 3);
      col.push(c.r * shade, c.g * shade, c.b * shade);
    }
  }
  for (let i = 0; i < rows - 1; i++) {
    for (let j = 0; j < segs; j++) {
      const a = i * ring + j, b = a + 1, d = a + ring, e = d + 1;
      idx.push(a, b, d, b, e, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function handGeometry(S, skin, side) {
  const keys = [
    { y: 0.0, rx: 0.024, rz: 0.017 },
    { y: 0.03, rx: 0.035, rz: 0.019 },
    { y: 0.07, rx: 0.041, rz: 0.016 },
    { y: 0.1, rx: 0.039, rz: 0.014 },
    { y: 0.13, rx: 0.034, rz: 0.012 },
    { y: 0.152, rx: 0.024, rz: 0.009 },
    { y: 0.162, rx: 0.008, rz: 0.005 },
  ];
  const st = scaleSt(resample(keys, 12), S);
  const curlShape = (amt) => (x, y, z) => {
    // thumb bulge on the inner side
    const ys = y / S;
    if (ys > 0.015 && ys < 0.07 && x * -side > 0) {
      const k = Math.sin(((ys - 0.015) / 0.055) * Math.PI);
      x += -side * 0.012 * S * k;
      z -= 0.006 * S * k;
    }
    const pivot = 0.075 * S;
    if (y > pivot) {
      const a = amt * ((y - pivot) / (0.09 * S)) * 1.4;
      const dy = y - pivot;
      const ny = pivot + dy * Math.cos(a) + z * Math.sin(a);
      const nz = z * Math.cos(a) - dy * Math.sin(a);
      return [x, ny, nz];
    }
    return [x, y, z];
  };
  const open = loft(st, { segs: 14, color: skin, shape: curlShape(0.15) });
  const curled = loft(st, { segs: 14, color: skin, shape: curlShape(1.0) });
  open.morphAttributes.position = [curled.attributes.position];
  open.morphAttributes.normal = [curled.attributes.normal];
  return open;
}

function shoeGeometry(S) {
  // built along local -Z (toe forward), origin at the ankle
  const keys = [
    { f: -0.078, rx: 0.02, ry: 0.025, cy: -0.035 },
    { f: -0.068, rx: 0.031, ry: 0.042, cy: -0.031 },
    { f: -0.04, rx: 0.037, ry: 0.052, cy: -0.026 },
    { f: 0.0, rx: 0.039, ry: 0.05, cy: -0.028 },
    { f: 0.05, rx: 0.043, ry: 0.039, cy: -0.04 },
    { f: 0.1, rx: 0.042, ry: 0.031, cy: -0.05 },
    { f: 0.14, rx: 0.034, ry: 0.023, cy: -0.058 },
    { f: 0.163, rx: 0.021, ry: 0.015, cy: -0.062 },
    { f: 0.176, rx: 0.007, ry: 0.006, cy: -0.064 },
  ];
  // reuse loft along Y then rotate so +Y -> -Z
  const st = keys.map((k) => ({ y: k.f * S, rx: k.rx * S, rz: k.ry * S, cz: k.cy * S }));
  const g = loft(st, {
    segs: 18,
    color: (x, y, z) => {
      const f = y / S, h = z / S; // h is height (before rotation)
      const sole = keys.reduce((a, k) => (Math.abs(k.f - f) < Math.abs(a.f - f) ? k : a), keys[0]);
      const rel = (h - sole.cy) / sole.ry;
      if (rel < -0.45 || f > 0.15) return SHOE_RAND;
      if (f > 0.02 && f < 0.07 && rel > 0.55) return SHOE_STRAP;
      return SHOE;
    },
  });
  g.rotateX(-Math.PI / 2); // +Y -> -Z, +Z -> +Y
  return g;
}
