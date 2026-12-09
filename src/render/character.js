// The climber. Realistic proportions, simplified surfaces: a person, not a
// character. Rigid parts (torso, pelvis, head) are lofted shells; arms and
// legs are tubes rebuilt from IK every frame so elbows and knees flex as one
// surface. Clothing edges are drawn per pixel in the material, so a neckline
// or a hem stays a clean line at any distance.
import * as THREE from 'three';
import { loft, BendTube, curve, resample, scaleStations, chainTube, mergeParts } from './geom.js';
import { weaveNormal } from './textures.js';
import { clamp } from '../core/util.js';

export const LOOKS = {
  a: {
    scale: 1.0, skin: '#dfbfa8', top: '#6d7050', topStyle: 'tank', bottom: '#47484b', bottomStyle: 'crop',
    hair: '#4a3427', hairStyle: 'pony', limb: 1.0, shoulders: 1.0, hips: 1.0, waist: 1.0, chest: 1.0,
    voice: 'f',
  },
  b: {
    scale: 1.06, skin: '#dab89f', top: '#c8bca4', topStyle: 'tee', bottom: '#676648', bottomStyle: 'shorts',
    hair: '#3b2a20', hairStyle: 'short', limb: 1.1, shoulders: 1.09, hips: 0.93, waist: 1.08, chest: 0.3,
    voice: 'm',
  },
  // background people in the gym
  c: {
    scale: 1.03, skin: '#c1977a', top: '#8a9173', topStyle: 'tee', bottom: '#4b4b4f', bottomStyle: 'crop',
    hair: '#2a2420', hairStyle: 'short', limb: 1.07, shoulders: 1.07, hips: 0.94, waist: 1.06, chest: 0.3,
  },
  d: {
    scale: 0.98, skin: '#e0bda3', top: '#a48e78', topStyle: 'tank', bottom: '#5a5850', bottomStyle: 'crop',
    hair: '#6a4a34', hairStyle: 'pony', limb: 0.97, shoulders: 0.98, hips: 1.0, waist: 1.0, chest: 0.9,
  },
};

const WEB = '#5f5a54', WEB_TRIM = '#9c8667', BAG = '#aaa688', BAG_RIM = '#ddd8c8', BUCKLE = '#8c8d8c';
const SHOE = '#3d3c3b', SHOE_RAND = '#a8804f', SHOE_STRAP = '#b89263';

// ---------------------------------------------------------------- materials
// One material for skin + cloth. `garment` is GLSL returning a signed distance
// in metres at body scale: positive inside the cloth.
const GARMENTS = {
  skin: 'return -1.0;',
  cloth: 'return 1.0;',
  // scoop neck in front, racerback behind, open at the arms
  tank: `
    float ax = abs(p.x);
    float strap = min(ax - 0.05, 0.44 - p.y);
    float neckF = 0.298 + ax * ax * 11.0;
    float neckB = 0.33 + ax * ax * 7.0;
    float neck = mix(neckF, neckB, smoothstep(-0.025, 0.025, p.z));
    float d = max(neck - p.y, strap);
    // armholes curve in toward the shoulder
    float arm = 0.116 - max(0.0, p.y - 0.266) * 0.22 - ax;
    d = min(d, max(arm, 0.266 - p.y));
    return d;`,
  // crew neck
  tee: `
    float ax = abs(p.x);
    float front = 0.378 + ax * ax * 3.2 - p.y;
    float back = 0.402 - p.y;
    return mix(front, back, smoothstep(-0.02, 0.02, p.z));`,
  // along a limb: cloth from the root down to the hem
  limb: 'return (uHem - g.x) * uLen;',
};
function bodyMaterial(kind, { skin, cloth = '#888888', scale = 1, hem = 0, len = 1, clothNormal = true } = {}) {
  const mat = new THREE.MeshPhysicalMaterial({
    color: '#ffffff', roughness: 0.6, metalness: 0,
    sheen: 0.35, sheenRoughness: 0.7, sheenColor: new THREE.Color('#fff1e4'),
  });
  if (clothNormal && kind !== 'skin') {
    mat.normalMap = weaveNormal(1);
    mat.normalScale = new THREE.Vector2(0.22, 0.22);
  }
  const uniforms = {
    uSkin: { value: new THREE.Color(skin) }, uCloth: { value: new THREE.Color(cloth) },
    uScale: { value: scale }, uHem: { value: hem }, uLen: { value: len },
  };
  mat.userData.uniforms = uniforms;
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 aGarment;\nvarying vec3 vLocalPos;\nvarying vec2 vGarment;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLocalPos = position;\nvGarment = aGarment;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform vec3 uSkin; uniform vec3 uCloth; uniform float uScale; uniform float uHem; uniform float uLen;
        varying vec3 vLocalPos; varying vec2 vGarment;
        float garment(vec3 p, vec2 g) { ${GARMENTS[kind]} }
        float gMask;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        {
          vec3 lp = vLocalPos / uScale;
          float gd = garment(lp, vGarment);
          float aa = max(fwidth(gd), 1e-5);
          gMask = smoothstep(-aa, aa, gd);
          float hemLine = (1.0 - smoothstep(0.0015, 0.0045, abs(gd - 0.005))) * gMask;
          diffuseColor.rgb = mix(uSkin, uCloth * (1.0 - 0.14 * hemLine), gMask);
        }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(0.58, 0.9, gMask);')
      .replace('#include <normal_fragment_maps>', kind === 'skin' ? '#include <normal_fragment_maps>' : `
        #ifdef USE_NORMALMAP
          { vec3 nrm0 = normal;
            #include <normal_fragment_maps>
            normal = normalize(mix(nrm0, normal, gMask)); }
        #endif`);
  };
  mat.customProgramCacheKey = () => `body:${kind}`;
  return mat;
}

function twoBone(root, target, a, b, pole, outMid, outEnd) {
  const d = _tb.subVectors(target, root);
  let L = d.length();
  const dir = L > 1e-6 ? d.divideScalar(L) : d.set(0, -1, 0);
  L = clamp(L, Math.abs(a - b) + 1e-3, a + b - 1e-3);
  const cosA = clamp((a * a + L * L - b * b) / (2 * a * L), -1, 1);
  const sinA = Math.sqrt(1 - cosA * cosA);
  const p = _tp.copy(pole).addScaledVector(dir, -pole.dot(dir));
  if (p.lengthSq() < 1e-8) p.set(0, 0, 1);
  p.normalize();
  outMid.copy(root).addScaledVector(dir, a * cosA).addScaledVector(p, a * sinA);
  outEnd.copy(root).addScaledVector(dir, L);
}
const _tb = new THREE.Vector3(), _tp = new THREE.Vector3();

const _m = new THREE.Matrix4();
function basisQuat(x, y, z, q) {
  _m.makeBasis(x, y, z);
  return q.setFromRotationMatrix(_m);
}
const UP = new THREE.Vector3(0, 1, 0);
const AXIS_Y = new THREE.Vector3(0, 1, 0), AXIS_Z = new THREE.Vector3(0, 0, 1);
// Foot turn-out, in radians from pointing straight into the wall: the turn
// when the knee says nothing, the share of the shin's turn a foot follows, and
// the range a foot stays within.
const FOOT_YAW_REST = 0.75, FOOT_FOLLOW = 0.8, FOOT_YAW_MIN = -0.1, FOOT_YAW_MAX = 1.15;
// How far a heel may rise about the toe when the leg is at full stretch.
const FOOT_LIFT_MAX = 0.8;
// How far a knee or elbow may turn about its limb's line to clear the wall: a
// little past square to the side.
const KNEE_TURN_MAX = 1.75;
// Which way an elbow points when its arm reaches straight into the wall: out
// to its side and down.
const ELBOW_OUT = 0.8, ELBOW_UP = -0.6;
// How fast a knee or elbow may swing round its limb, in metres a second. When
// the way it should point changes faster than the limb moves, it swings
// across at this speed rather than jumping there in one frame.
const BEND_SPEED = 3;
// How many times faster a knee swings while it is inside the wall, so that
// it is out again quickly.
const BEND_HURRY = 2.5;
// How far, in radians, where a joint should point may move in one frame and
// still be followed at once; more than that is a jump, and spread out.
const BEND_JUMP = 0.2;
// How far into the wall, in metres, an elbow weighs the same as pointing a
// quarter turn from where it would; how much better another place must be,
// in the same measure, before it leaves the one it is in; and how fast it
// swings, as a share of BEND_SPEED.
const ELBOW_SINK = 0.04, ELBOW_STAY = 0.15, ELBOW_SPEED = 0.55;
const _fs = new THREE.Vector3();

export class ClimberModel {
  constructor(lookId = 'a') {
    const L = LOOKS[lookId] || LOOKS.a;
    this.look = L;
    const S = (this.S = L.scale);
    this.group = new THREE.Group();
    this.group.name = 'climber';
    const flat = (color, rough = 0.85, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
    const vcol = (rough = 0.85) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, metalness: 0 });
    const mk = (g, m, parent = this.group) => {
      const mesh = new THREE.Mesh(g, m);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };
    const skin = L.skin;
    const skinMat = bodyMaterial('skin', { skin, scale: S });
    const webMat = flat(WEB, 0.92), trimMat = flat(WEB_TRIM, 0.9);
    const ls = L.limb, lsq = Math.sqrt(ls);

    // ---------------- pelvis: hips, harness, chalk bag
    this.pelvisG = new THREE.Group();
    this.group.add(this.pelvisG);
    const hk = L.hips, wk = L.waist;
    const pelvisKeys = [
      { y: -0.172, rx: 0.03, rz: 0.03, cz: 0.004 },
      { y: -0.15, rx: 0.075 * hk, rz: 0.058, cz: 0.008 },
      { y: -0.115, rx: 0.128 * hk, rz: 0.09, cz: 0.014 },
      { y: -0.07, rx: 0.158 * hk, rz: 0.108, cz: 0.02 },
      { y: -0.025, rx: 0.164 * hk, rz: 0.108, cz: 0.016 },
      { y: 0.03, rx: 0.154 * hk, rz: 0.098, cz: 0.007 },
      { y: 0.085, rx: 0.132 * (hk + wk) / 2, rz: 0.088, cz: 0.001 },
      { y: 0.13, rx: 0.121 * wk, rz: 0.084, cz: 0.0 },
    ];
    const pelvisSt = scaleStations(resample(pelvisKeys, 16), S);
    const hipShape = (x, y, z) => {
      // a little volume behind, so it is a body and not a cylinder
      if (z > 0) {
        const k = Math.exp(-(((y / S + 0.065) / 0.06) ** 2)) * Math.exp(-(((Math.abs(x) / S - 0.07) / 0.06) ** 2));
        z += k * 0.02 * S;
      }
      return [x, y, z];
    };
    const bottomMat = bodyMaterial('cloth', { skin, cloth: L.bottom, scale: S });
    mk(loft(pelvisSt, { segs: 32, shape: hipShape, exponent: 2.25 }), bottomMat, this.pelvisG);
    // harness waist belt: webbing with a lighter trim edge, sitting on the hips
    const beltAt = (y, pad = 0.0075) => {
      let k = 0;
      while (k < pelvisSt.length - 2 && pelvisSt[k + 1].y < y * S) k++;
      const a = pelvisSt[k], b = pelvisSt[k + 1], f = clamp((y * S - a.y) / (b.y - a.y), 0, 1);
      return { y: y * S, rx: a.rx + (b.rx - a.rx) * f + pad * S, rz: a.rz + (b.rz - a.rz) * f + pad * S, cz: a.cz + (b.cz - a.cz) * f };
    };
    const beltSt = [0.026, 0.03, 0.0375, 0.0385, 0.066, 0.0955, 0.0965, 0.104, 0.108].map((y) => beltAt(y));
    for (const i of [0, 8]) { beltSt[i].rx -= 0.005 * S; beltSt[i].rz -= 0.005 * S; }
    mk(loft(beltSt, {
      segs: 32, capTop: false, capBottom: false, exponent: 2.25,
      color: (x, y) => (y < 0.038 * S || y > 0.096 * S ? WEB_TRIM : WEB),
    }), vcol(0.92), this.pelvisG);
    const front = beltAt(0.066);
    // buckle, belay loop, gear loops
    const buckle = mk(new THREE.BoxGeometry(0.034 * S, 0.036 * S, 0.008 * S), flat(BUCKLE, 0.45, { metalness: 0.7 }), this.pelvisG);
    buckle.position.set(-0.05 * S, 0.066 * S, front.cz - front.rz * 0.93);
    buckle.rotation.y = 0.32;
    const belay = mk(new THREE.TorusGeometry(0.03 * S, 0.0065 * S, 6, 16), trimMat, this.pelvisG);
    belay.scale.set(0.5, 1.25, 1);
    belay.rotation.y = Math.PI / 2;
    belay.position.set(0, 0.012 * S, front.cz - front.rz - 0.012 * S);
    for (const sx of [-1, 1]) {
      for (const zo of [-0.035, 0.05]) {
        const m = mk(new THREE.TorusGeometry(0.03 * S, 0.0045 * S, 5, 12, Math.PI), webMat, this.pelvisG);
        m.position.set(sx * (front.rx * 0.97), 0.04 * S, zo * S);
        m.rotation.set(Math.PI, sx * (Math.PI / 2 - zo * 4), 0);
        m.scale.set(1, 1.2, 0.5);
      }
    }
    // chalk bag: canvas, fleece rim, hanging at the small of the back
    const bagG = new THREE.Group();
    bagG.position.set(0.012 * S, -0.03 * S, front.cz + front.rz + 0.046 * S);
    bagG.rotation.x = 0.1;
    this.pelvisG.add(bagG);
    const prof = [[0.0, -0.07], [0.03, -0.07], [0.043, -0.058], [0.049, -0.02], [0.048, 0.03], [0.05, 0.042]].map(([r, y]) => new THREE.Vector2(r * S, y * S));
    const bagGeo = new THREE.LatheGeometry(prof, 22);
    { const uv = bagGeo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 5, uv.getY(i) * 2); }
    mk(bagGeo, flat(BAG, 0.97, { normalMap: weaveNormal(1), normalScale: new THREE.Vector2(0.18, 0.18) }), bagG);
    const rim = mk(new THREE.TorusGeometry(0.048 * S, 0.0075 * S, 8, 22), flat(BAG_RIM, 1), bagG);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.044 * S;
    const inside = mk(new THREE.CircleGeometry(0.044 * S, 18), flat('#e9e5dc', 1), bagG);
    inside.rotation.x = -Math.PI / 2;
    inside.position.y = 0.034 * S;
    inside.castShadow = false;
    const cord = mk(new THREE.TorusGeometry(0.012 * S, 0.003 * S, 5, 10), webMat, bagG);
    cord.position.set(0, 0.052 * S, -0.043 * S);
    this.hipLocal = [new THREE.Vector3(-0.088 * S * hk, -0.05 * S, 0.006 * S), new THREE.Vector3(0.088 * S * hk, -0.05 * S, 0.006 * S)];
    this.tieInLocal = new THREE.Vector3(0, -0.02 * S, front.cz - front.rz - 0.02 * S);
    this.bagLocal = new THREE.Vector3(0.012 * S, 0.04 * S, front.cz + front.rz + 0.06 * S);

    // ---------------- chest: torso, neck, head
    this.chestG = new THREE.Group();
    this.group.add(this.chestG);
    const sk = L.shoulders;
    const torsoKeys = [
      { y: -0.04, rx: 0.13 * wk, rz: 0.091, cz: 0 },
      { y: 0.0, rx: 0.1225 * wk, rz: 0.086, cz: 0 },
      { y: 0.08, rx: 0.126 * wk, rz: 0.089, cz: -0.004 },
      { y: 0.16, rx: 0.138 * (wk + sk) / 2, rz: 0.097, cz: -0.009 },
      { y: 0.24, rx: 0.15 * sk, rz: 0.1, cz: -0.011 },
      { y: 0.3, rx: 0.158 * sk, rz: 0.094, cz: -0.006 },
      { y: 0.345, rx: 0.157 * sk, rz: 0.08, cz: 0.002 },
      { y: 0.378, rx: 0.128 * sk, rz: 0.064, cz: 0.006 },
      { y: 0.404, rx: 0.082, rz: 0.053, cz: 0.008 },
      { y: 0.426, rx: 0.05, rz: 0.045, cz: 0.009 },
    ];
    const tee = L.topStyle === 'tee';
    const torsoSt = scaleStations(resample(torsoKeys, 40), S);
    if (tee) for (const s of torsoSt) { if (s.y < 0.392 * S) { s.rx += 0.007 * S; s.rz += 0.007 * S; } }
    // the top is tucked under the harness: below the waist it follows the hips
    for (const s of torsoSt) {
      const yp = s.y / S + 0.1;
      if (yp > 0.135) continue;
      const h = beltAt(yp, 0.0035);
      const k = clamp((0.135 - yp) / 0.03, 0, 1);
      s.rx += (h.rx - s.rx) * k; s.rz += (h.rz - s.rz) * k; s.cz += (h.cz - s.cz) * k;
    }
    const chest = L.chest;
    const torsoShape = (x, y, z) => {
      const yy = y / S, ax = Math.abs(x) / S;
      if (z < 0) {
        // soft chest volume
        const k = Math.exp(-(((yy - 0.235) / 0.055) ** 2)) * Math.exp(-(((ax - 0.07) / 0.055) ** 2));
        z -= k * 0.02 * chest * S;
      } else {
        // shoulder blades and the dip of the spine
        const k = Math.exp(-(((yy - 0.27) / 0.07) ** 2)) * Math.exp(-(((ax - 0.075) / 0.05) ** 2));
        z += k * 0.008 * S;
        z -= Math.exp(-((ax / 0.022) ** 2)) * 0.006 * S * clamp((yy - 0.02) / 0.1, 0, 1) * clamp((0.36 - yy) / 0.08, 0, 1);
      }
      return [x, y, z];
    };
    const topMat = bodyMaterial(L.topStyle, { skin, cloth: L.top, scale: S });
    this.torso = mk(loft(torsoSt, { segs: 56, shape: torsoShape, exponent: 2.3 }), topMat, this.chestG);
    this.shoulderLocal = [new THREE.Vector3(-0.161 * S * sk, 0.343 * S, 0.006 * S), new THREE.Vector3(0.161 * S * sk, 0.343 * S, 0.006 * S)];
    // deltoids: rounded caps that follow the upper arm
    const sleeveMat = bodyMaterial('cloth', { skin, cloth: L.top, scale: S });
    const capR = (tee ? 0.0495 : 0.0465) * S * ls;
    this.shoulderCaps = [0, 1].map(() => mk(new THREE.SphereGeometry(capR, 20, 14), tee ? sleeveMat : skinMat));
    // neck
    mk(loft(scaleStations([
      { y: 0.372, rx: 0.056, rz: 0.05, cz: 0.012 },
      { y: 0.405, rx: 0.05, rz: 0.047, cz: 0.012 },
      { y: 0.445, rx: 0.046, rz: 0.045, cz: 0.011 },
      { y: 0.5, rx: 0.045, rz: 0.044, cz: 0.008 },
    ], S), { segs: 20, capTop: false }), skinMat, this.chestG);

    this.headG = new THREE.Group();
    this.headG.position.set(0, 0.47 * S, 0.006 * S);
    this.chestG.add(this.headG);
    const headKeys = [
      { y: -0.014, rx: 0.014, rz: 0.02, cz: -0.056 },
      { y: 0.0, rx: 0.031, rz: 0.05, cz: -0.039 },
      { y: 0.022, rx: 0.048, rz: 0.071, cz: -0.02 },
      { y: 0.055, rx: 0.0635, rz: 0.088, cz: -0.006 },
      { y: 0.095, rx: 0.0735, rz: 0.096, cz: 0.003 },
      { y: 0.135, rx: 0.076, rz: 0.098, cz: 0.008 },
      { y: 0.172, rx: 0.071, rz: 0.089, cz: 0.01 },
      { y: 0.198, rx: 0.056, rz: 0.07, cz: 0.01 },
      { y: 0.215, rx: 0.031, rz: 0.04, cz: 0.01 },
      { y: 0.222, rx: 0.008, rz: 0.01, cz: 0.01 },
    ];
    const headSt = scaleStations(resample(headKeys, 34), S);
    const G2 = (v, c, w) => Math.exp(-(((v - c) / w) ** 2));
    const faceShape = (x, y, z, u, phi, s) => {
      const yy = y / S, xx = x / S, ax = Math.abs(xx);
      const frontness = clamp(-(z - s.cz) / (s.rz || 1), 0, 1);
      if (frontness > 0) {
        let dz = 0;
        // a flatter facial plane than a sphere would give
        dz += 0.006 * frontness * frontness;
        // brow, eye sockets, cheekbones, the bridge and tip of the nose, lips, chin
        dz -= 0.002 * G2(yy, 0.128, 0.014) * G2(ax, 0.03, 0.03);
        dz += 0.0024 * G2(yy, 0.108, 0.012) * G2(ax, 0.031, 0.018);
        dz -= 0.003 * G2(yy, 0.082, 0.02) * G2(ax, 0.044, 0.02);
        const along = clamp((0.126 - yy) / 0.05, 0, 1);
        const nose = G2(xx, 0, 0.0075 + 0.006 * along) * (0.0035 + 0.0115 * along * along) * (yy > 0.076 ? clamp((0.134 - yy) / 0.012, 0, 1) : G2(yy, 0.076, 0.009));
        dz -= nose;
        dz -= 0.0032 * G2(yy, 0.05, 0.008) * G2(xx, 0, 0.022);
        dz += 0.0016 * G2(yy, 0.0375, 0.005) * G2(xx, 0, 0.03);
        dz -= 0.004 * G2(yy, 0.016, 0.014) * G2(xx, 0, 0.022);
        z += dz * S * frontness;
      }
      return [x, y, z];
    };
    mk(loft(headSt, { segs: 72, shape: faceShape, exponent: 2.08 }), skinMat, this.headG);
    for (const sx of [-1, 1]) {
      const eg = new THREE.SphereGeometry(0.019 * S, 12, 10);
      eg.scale(0.42, 1.3, 0.85);
      const ear = mk(eg, skinMat, this.headG);
      ear.position.set(sx * 0.0745 * S, 0.094 * S, 0.014 * S);
      ear.rotation.y = sx * 0.25;
    }
    // earbuds, for the climber's own music: hidden until they go in. A round
    // bud in the ear with a short stem angled down toward the jaw.
    this.pods = new THREE.Group();
    this.pods.visible = false;
    this.headG.add(this.pods);
    const podMat = new THREE.MeshStandardMaterial({ color: '#f4f3ef', roughness: 0.28, metalness: 0 });
    for (const sx of [-1, 1]) {
      const g = new THREE.Group();
      g.position.set(sx * 0.0815 * S, 0.091 * S, 0.012 * S);
      const bud = new THREE.Mesh(new THREE.SphereGeometry(0.0105 * S, 14, 10), podMat);
      bud.scale.set(0.75, 1, 1);
      const stem = new THREE.Mesh(new THREE.CapsuleGeometry(0.0036 * S, 0.026 * S, 4, 8), podMat);
      stem.position.set(sx * 0.001 * S, -0.018 * S, -0.0025 * S);
      stem.rotation.x = 0.14;
      g.add(bud, stem);
      this.pods.add(g);
    }
    this.earLocal = [-1, 1].map((sx) => new THREE.Vector3(sx * 0.1 * S, 0.088 * S, 0.02 * S));
    this._earM = new THREE.Matrix4();
    // hair
    const hairMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, side: THREE.DoubleSide });
    const pony = L.hairStyle === 'pony';
    mk(hairCap(headSt, S, pony
      ? { front: 0.174, side: 0.112, back: 0.034, thick: 0.013, tousle: 0.003, sweep: 1, fringe: 0.03 }
      : { front: 0.176, side: 0.13, back: 0.05, thick: 0.018, tousle: 0.015, sweep: 0, fringe: 0.01 }, L.hair), hairMat, this.headG);
    this.pony = null;
    if (pony) {
      const tie = mk(new THREE.TorusGeometry(0.017 * S, 0.0055 * S, 6, 12), flat('#2f2d2b', 0.8), this.headG);
      tie.position.set(0, 0.138 * S, 0.106 * S);
      tie.rotation.x = 0.9;
      const ponyTube = new BendTube({
        radial: 10, rows: 18, color: (u) => shadeHex(L.hair, 0.92 + 0.1 * Math.sin(u * 9)),
        profile: curve([[0, 0.022 * S], [0.22, 0.039 * S], [0.6, 0.034 * S], [0.9, 0.018 * S], [1, 0.004 * S]]),
        flat: 0.72, round: 0.05,
      });
      this.ponyMesh = mk(ponyTube.geometry, hairMat);
      this.ponyMesh.frustumCulled = false;
      this.pony = {
        tube: ponyTube,
        baseLocal: new THREE.Vector3(0, 0.136 * S, 0.114 * S),
        base: new THREE.Vector3(), mid: new THREE.Vector3(), tip: new THREE.Vector3(),
        pMid: new THREE.Vector3(), pTip: new THREE.Vector3(), init: false,
      };
    }

    // ---------------- arms
    const up = curve([[0, 0.0462], [0.2, 0.0465], [0.55, 0.041], [0.9, 0.035], [1, 0.034]]);
    const fo = curve([[0, 0.034], [0.2, 0.0385], [0.6, 0.031], [1, 0.0235]]);
    this.upperArm = 0.29 * S;
    this.foreArm = 0.32 * S;
    this.wristAt = 0.218 * S;
    const armLen = this.upperArm + this.wristAt;
    const sleeveU = 0.17 * S / armLen;
    const armMat = bodyMaterial('limb', { skin, cloth: L.top, scale: S, hem: tee ? sleeveU : -1, len: armLen });
    this.arms = [0, 1].map(() => {
      const t = new BendTube({
        radial: 14, rows: 30, round: 0.05 * S,
        profile: (u, seg, lt) => S * ls * (seg === 0 ? up(lt) + (tee ? 0.005 * (1 - clamp((u - sleeveU + 0.02) / 0.02, 0, 1)) : 0) : fo(lt)),
        flat: (u) => 1 - 0.2 * clamp((u - 0.72) / 0.28, 0, 1),
      });
      const m = mk(t.geometry, armMat);
      m.frustumCulled = false;
      return t;
    });
    // hands: real fingers, one morph from open to gripping
    this.hands = [-1, 1].map((side) => {
      const m = mk(handGeometry(S * lsq * 1.04, side), skinMat);
      m.morphTargetInfluences = [0];
      return m;
    });

    // ---------------- legs
    const th = curve([[0, 0.087], [0.22, 0.083], [0.62, 0.068], [1, 0.053]]);
    const sh = curve([[0, 0.053], [0.26, 0.057], [0.62, 0.044], [1, 0.033]]);
    const crop = L.bottomStyle === 'crop';
    this.thigh = 0.43 * S;
    this.shin = 0.42 * S;
    const legLen = this.thigh + this.shin;
    const hemU = crop ? (0.43 + 0.42 * 0.56) / 0.85 : (0.43 * 0.66) / 0.85;
    const legMat = bodyMaterial('limb', { skin, cloth: L.bottom, scale: S, hem: hemU, len: legLen });
    this.legs = [0, 1].map(() => {
      const t = new BendTube({
        radial: 16, rows: 36, round: 0.065 * S,
        profile: (u, seg, lt) => {
          const base = seg === 0 ? th(lt) : sh(lt);
          // cloth sits a little proud of the skin, looser at the hem of shorts
          const inside = 1 - clamp((u - hemU + 0.012) / 0.012, 0, 1);
          const cloth = inside * (crop ? 0.006 : 0.007 + 0.007 * clamp(u / hemU, 0, 1));
          return S * lsq * (base + cloth);
        },
      });
      const m = mk(t.geometry, legMat);
      m.frustumCulled = false;
      return t;
    });
    this.legLoops = [0, 1].map(() => {
      // a band of webbing with trimmed edges, clear of the cloth under it
      const r = (th(0.26) + (crop ? 0.006 : 0.0098) + 0.0045) * S * lsq, h = 0.019 * S, lip = 0.006 * S;
      const g = new THREE.LatheGeometry([[r - lip, -h], [r, -h * 0.8], [r, -h * 0.55], [r, h * 0.55], [r, h * 0.8], [r - lip, h]].map(([x, y]) => new THREE.Vector2(x, y)), 28);
      const c = [], cc = new THREE.Color(), y = g.attributes.position;
      for (let k = 0; k < y.count; k++) { cc.set(Math.abs(y.getY(k)) > h * 0.6 ? WEB_TRIM : WEB); c.push(cc.r, cc.g, cc.b); }
      g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
      g.rotateX(Math.PI / 2);
      return mk(g, vcol(0.92));
    });
    this.risers = [0, 1].map(() => {
      const g = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 1, 6);
      g.translate(0, 0.5, 0);
      return mk(g, webMat);
    });

    // shoes
    const shoeMat = vcol(0.8);
    this.shoes = [-1, 1].map((side) => {
      const outer = new THREE.Group();
      this.group.add(outer);
      const m = mk(shoeGeometry(S, side), shoeMat, outer);
      m.rotation.x = Math.atan2(0.06, 0.178);
      return outer;
    });

    // scratch
    this._v = Array.from({ length: 12 }, () => new THREE.Vector3());
    this._q = new THREE.Quaternion();
    this._headQ = new THREE.Quaternion();
    this._e = new THREE.Euler(0, 0, 0, 'YXZ');
    this.shoulders = [new THREE.Vector3(), new THREE.Vector3()];
    this.hips = [new THREE.Vector3(), new THREE.Vector3()];
    this.elbows = [new THREE.Vector3(), new THREE.Vector3()];
    this.knees = [new THREE.Vector3(), new THREE.Vector3()];
    this.wrists = [new THREE.Vector3(), new THREE.Vector3()];
    this.handEnds = [new THREE.Vector3(), new THREE.Vector3()];
    this.ankles = [new THREE.Vector3(), new THREE.Vector3()];
    this.curl = [0.3, 0.3];
    this._headM = new THREE.Matrix4();
    this._kneeV = Array.from({ length: 2 }, () => new THREE.Vector3());
    // knees then elbows: where each one points off its limb's line, and which
    // way round it last turned to clear the wall
    this._bend = Array.from({ length: 4 }, () => ({ dir: new THREE.Vector3(), goal: new THREE.Vector3(), axis: new THREE.Vector3(), root: new THREE.Vector3(), way: 1, live: false }));
    this._bendV = Array.from({ length: 6 }, () => new THREE.Vector3());
    this._turns = [{ a: 0, ok: false }, { a: 0, ok: false }];
    this._dt = 0;
    this.footDirs = [new THREE.Vector3(), new THREE.Vector3()];
    this._plant = [1, 1];
    this._fv = Array.from({ length: 6 }, () => new THREE.Vector3());
  }

  // A foot points the way its knee points. The shin carries the foot: at rest
  // the foot sits square across the front of the shin, so a knee over the
  // foot points the toe into the wall and a knee opened to the side stands the
  // foot on its inside edge. The shin turns the foot back toward the wall a
  // little, so a frog's feet open wide but never lie flat along the wall. The
  // toe stays on its contact and the heel swings around it, keeping the sole
  // level; a foot off the wall hangs with its toe dropped (`plant` 0).
  //
  // The turn is read from a knee placed for a heel at the rest turn, then the
  // knee is placed again for the turned heel, bending the same way round.
  // Reading the turn from the knee it then moves would let each push the
  // other.
  // Writes knee, ankle and the foot's forward direction (heel to toe).
  placeLeg(hip, f, side, X, Y, Z, wallZ, plant, knee, ankle, fwd) {
    const S = this.S;
    const [inw, lat, front, kneeOff, toward, target] = this._fv;
    // level directions into the wall and out to this foot's side. The wall's
    // slope is taken across half a metre, so a toe crossing a seam between
    // two flat panels turns the foot smoothly.
    if (wallZ) {
      const w = 0.25;
      inw.set((wallZ(f.toe.x + w, f.toe.y) - wallZ(f.toe.x - w, f.toe.y)) / (2 * w), 0, -1);
    } else {
      inw.set(-f.n.x, 0, -f.n.z);
      if (inw.lengthSq() < 1e-6) inw.set(-Z.x, 0, -Z.z);
    }
    inw.normalize();
    lat.set(-inw.z, 0, inw.x).multiplyScalar(side);
    const up = (0.09 - 0.035 * plant) * S;
    const heel = (yaw, lift = 0) => {
      // turned out, the foot stands on the ball of its inside edge, so the
      // heel comes in a little and the foot's centre line moves off the wall.
      // `lift` raises the heel about the toe, onto tiptoe.
      const sn = Math.sin(yaw), c = Math.cos(yaw), s = Math.max(0, sn);
      const along = (0.125 + 0.021 * plant - 0.016 * s) * S;
      const len = Math.hypot(along, up), pitch = Math.atan2(up, along) + lift;
      const back = len * Math.cos(pitch), rise = len * Math.sin(pitch);
      const edge = 0.03 * s * S;
      fwd.copy(inw).multiplyScalar(c).addScaledVector(lat, sn);
      target.copy(f.toe).addScaledVector(fwd, -back).addScaledVector(UP, rise)
        .addScaledVector(lat, edge * c).addScaledVector(inw, -edge * sn);
      fwd.multiplyScalar(back).addScaledVector(UP, -rise).normalize();
    };
    heel(FOOT_YAW_REST);
    this.placeKnee(hip, target, side, X, Y, Z, wallZ, knee, ankle, false);
    // the front of the shin: across it, on the side the knee bends toward
    let yaw = FOOT_YAW_REST;
    toward.subVectors(ankle, hip).normalize();
    kneeOff.subVectors(knee, hip);
    kneeOff.addScaledVector(toward, -kneeOff.dot(toward));
    const off = kneeOff.length();
    if (off > 1e-5) {
      front.copy(toward).multiplyScalar(off).addScaledVector(kneeOff, _fs.subVectors(ankle, knee).dot(toward) / off);
      const hx = front.dot(lat), hz = front.dot(inw), hl = Math.hypot(hx, hz);
      // trust the shin only while its front is fairly level and faces the
      // wall more than away from it; elsewhere ease back to the rest turn
      const trust = clamp((hl / (front.length() || 1) - 0.15) / 0.25, 0, 1) * clamp((hz / (hl || 1) + 0.35) / 0.45, 0, 1);
      yaw = clamp(FOOT_YAW_REST + (Math.atan2(hx, hz) * FOOT_FOLLOW - FOOT_YAW_REST) * trust, FOOT_YAW_MIN, FOOT_YAW_MAX);
    }
    // a heel past the leg's reach first swings round the toe toward the hip,
    // then rises onto tiptoe, each only as far as the leg needs, so the toe
    // stays on its hold
    const reach = this.thigh + this.shin - 2e-3;
    const far = () => target.distanceTo(hip) > reach;
    const edgeOf = (set) => {
      let lo = 0, hi = 1;
      for (let it = 0; it < 10; it++) {
        const t = (lo + hi) / 2;
        set(t);
        if (far()) lo = t; else hi = t;
      }
      return hi;
    };
    let lift = 0;
    heel(yaw);
    if (far()) {
      toward.subVectors(f.toe, hip);
      const near = clamp(Math.atan2(toward.dot(lat), toward.dot(inw)), FOOT_YAW_MIN, FOOT_YAW_MAX);
      heel(near);
      if (!far()) yaw += (near - yaw) * edgeOf((t) => heel(yaw + (near - yaw) * t));
      else {
        yaw = near;
        heel(yaw, FOOT_LIFT_MAX);
        lift = far() ? FOOT_LIFT_MAX : FOOT_LIFT_MAX * edgeOf((t) => heel(yaw, FOOT_LIFT_MAX * t));
      }
      heel(yaw, lift);
    }
    this.placeKnee(hip, target, side, X, Y, Z, wallZ, knee, ankle, true);
  }

  // Knees bend forward, toward the wall (-Z is the front of the body), and open
  // a little outward. When that would push the knee into the wall, the knee
  // turns about the line from hip to ankle (see bend), always to the same
  // side of that line as seen from behind: a low foot's knee opens out to
  // the side, the way a climber frogs; a high foot's knee rises over the
  // foot, the way a climber steps high; and the knee of a foot stepped across
  // under the body drops below it. Those run into each other as the foot
  // moves, so the knee never has a side to change to. `wallZ(x, y)` is the
  // wall surface depth; without it there is nothing to clear. `commit` keeps
  // where the knee ended up for the next frame; a trial placement doesn't.
  placeKnee(hip, ankle, side, X, Y, Z, wallZ, knee, end, commit) {
    const [pole, pull] = this._kneeV;
    pole.copy(X).multiplyScalar(side * 0.55).addScaledVector(Z, -1).addScaledVector(Y, 0.2);
    pull.subVectors(ankle, hip);
    pull.crossVectors(Z, pull).multiplyScalar(side);
    this.bend(side < 0 ? 0 : 1, hip, ankle, this.thigh, this.shin, pole, pull, wallZ, 0.085 * this.S, knee, end, commit, false);
  }

  // Elbows point out to the side and down. Which way that is depends on
  // where the hand is, and it has to change smoothly as the hand moves: with
  // a fixed direction to point along, there is always one reach where that
  // direction lies along the arm, and an elbow passing it spins round. So the
  // direction is set for an arm reaching straight into the wall and carried
  // from there to where the arm really points, the short way round. That
  // leaves only one reach with no answer, a hand straight behind its
  // shoulder, where a hand on the wall never is. Elbows keep off the wall as
  // knees do.
  placeArm(i, sp, hand, Xc, Yc, Zc, wallZ, elbow, end) {
    const side = i === 0 ? -1 : 1;
    const [pole, pull] = this._kneeV;
    pole.subVectors(hand, sp).normalize();
    // the arm's line: out to its side, up, and back off the wall
    const ax = pole.dot(Xc) * side, ay = pole.dot(Yc), az = pole.dot(Zc);
    const k = (ELBOW_OUT * ax + ELBOW_UP * ay) / Math.max(1 - az, 0.05);
    pole.copy(Xc).multiplyScalar(side * (ELBOW_OUT - k * ax)).addScaledVector(Yc, ELBOW_UP - k * ay).addScaledVector(Zc, k * (1 - az));
    pull.copy(Xc).multiplyScalar(side).addScaledVector(Zc, 0.5);
    this.bend(2 + i, sp, hand, this.upperArm, this.foreArm, pole, pull, wallZ, 0.05 * this.S, elbow, end, true, true);
  }

  // Places the middle joint of a limb, a knee or an elbow (`j`: knees 0 and 1,
  // elbows 2 and 3), between `root` and `target`. It points the way `pole`
  // says. If that puts it into the wall it turns about the root to target
  // line, the one way it can move without moving either end, and always to
  // the side `pull` lies on, so it has no other side to flip to. A knee
  // turns as far as it takes to clear, or as far as clears most; an elbow
  // (`wrap`) balances the turn against the wall (see below).
  //
  // A joint can't jump. When where it should point changes faster than the
  // limb moves it swings there at BEND_SPEED, the short way round.
  bend(j, root, target, a, b, pole, pull, wallZ, minClear, mid, end, commit, wrap) {
    const st = this._bend[j];
    const [axis, front, turn, centre, prev, aim] = this._bendV;
    // a whole-body jump (a new route, a reset) starts afresh
    const fresh = !st.live || !(this._dt > 0) || st.root.distanceToSquared(root) > 0.04;
    // Folded almost flat, the line from root to end turns wildly as the end
    // moves by a little, and the joint would whip round with it: the line
    // keeps close to where it was instead.
    aim.subVectors(target, root);
    const len = aim.length(), fold = 0.25 * (a + b);
    if (!fresh && len < fold) {
      aim.addScaledVector(st.axis, 2 * (fold - len));
      aim.setLength(len).add(root);
      target = aim;
    }
    twoBone(root, target, a, b, pole, mid, end);
    axis.subVectors(end, root).normalize();
    centre.copy(root).addScaledVector(axis, front.subVectors(mid, root).dot(axis));
    front.subVectors(mid, centre);
    const r = front.length();
    if (r < 1e-5) { if (commit) st.live = false; return; }
    front.divideScalar(r);
    turn.crossVectors(axis, front);
    const at = (ang) => mid.copy(centre).addScaledVector(front, r * Math.cos(ang)).addScaledVector(turn, r * Math.sin(ang));
    const clear = (ang) => { at(ang); return mid.z - wallZ(mid.x, mid.y) - minClear; };
    let goal = 0, way = st.way;
    const angleOf = (v) => {
      prev.copy(v).addScaledVector(axis, -v.dot(axis));
      return prev.lengthSq() > 1e-6 ? Math.atan2(prev.dot(turn), prev.dot(front)) : NaN;
    };
    const was = fresh ? NaN : angleOf(st.goal);
    if (wallZ && wrap) {
      // An elbow only ever clears the wall on its outer side: the other way
      // round would tuck it in between the chest and the wall. On that side
      // it weighs how far it is turned from where it would point against how
      // far that leaves it in the wall, and settles where the two balance,
      // so grazing the wall turns it a little and not all the way clear. It
      // gets there by sliding from where it settled last frame, and leaves
      // for a better place elsewhere only when that is better by a good deal.
      const p = turn.dot(pull);
      if (fresh || Math.abs(p) > 0.3 * pull.length()) way = Math.sign(p) || 1;
      const cost = (ang) => {
        const c = Math.min(0, clear(way * ang)) / ELBOW_SINK;
        return 1 - Math.cos(ang) + c * c;
      };
      const out = this._turns[0];
      const settle = (a0, c0) => {
        let h = 0.15;
        for (let it = 0; it < 9; it++) {
          const au = Math.min(KNEE_TURN_MAX, a0 + h), ad = Math.max(0, a0 - h);
          const cu = au > a0 ? cost(au) : Infinity, cd = ad < a0 ? cost(ad) : Infinity;
          if (cu < c0 && cu <= cd) { a0 = au; c0 = cu; } else if (cd < c0) { a0 = ad; c0 = cd; } else h *= 0.5;
        }
        out.a = a0; out.c = c0;
      };
      let best = 0, bestC = cost(0);
      if (bestC > 0) {
        for (let k = 1; k <= 8; k++) {
          const a = (KNEE_TURN_MAX * k) / 8, c = cost(a);
          if (c < bestC) { bestC = c; best = a; }
        }
        settle(best, bestC);
        best = out.a; bestC = out.c;
      }
      goal = best;
      if (was === was && way === st.way) {
        const from = clamp(way * was, 0, KNEE_TURN_MAX);
        settle(from, cost(from));
        if (out.c - bestC < ELBOW_STAY) goal = out.a;
      }
      goal *= way;
    } else if (wallZ) {
      // a knee turns the one way it is pulled (see placeKnee), as far as it
      // takes to clear, or as far as clears most
      const p = turn.dot(pull);
      if (Math.abs(p) > 0.05 * pull.length()) way = Math.sign(p);
      if (clear(0) < 0) goal = this.clearTurn(clear, way, this._turns[0]).a;
    }
    const goalAt = goal;
    if (!fresh) {
      // the joint keeps up with where it should be as that moves, and only a
      // jump in it is spread out
      const wrapped = (d) => (wrap ? d - Math.round(d / (2 * Math.PI)) * 2 * Math.PI : d);
      const from = angleOf(st.dir);
      if (from === from) {
        const moved = was === was ? Math.abs(wrapped(goal - was)) : Infinity;
        // a knee caught inside the wall hurries out of it
        const hurry = wallZ && !wrap && clear(from) < -minClear ? BEND_HURRY : 1;
        const step = (hurry * (wrap ? ELBOW_SPEED : 1) * BEND_SPEED * this._dt) / Math.max(r, 0.05) + (moved < BEND_JUMP ? moved : 0);
        goal = from + clamp(wrapped(goal - from), -step, step);
      }
    }
    at(goal);
    if (commit) {
      const c = Math.cos(goalAt), s = Math.sin(goalAt);
      st.axis.copy(axis);
      st.goal.copy(front).multiplyScalar(c).addScaledVector(turn, s);
      st.dir.subVectors(mid, centre).divideScalar(r);
      st.root.copy(root);
      st.way = way;
      st.live = true;
    }
  }

  // The least turn one way (`dir` 1 or -1) that clears the wall, found to a
  // fraction of a degree, or, if none up to KNEE_TURN_MAX does, the turn that
  // comes closest. `clear(angle)` is the clearance left at that turn.
  clearTurn(clear, dir, out) {
    let lo = 0, hi = -1, best = 0, bestC = clear(0);
    for (let k = 1; k <= 12; k++) {
      const a = (KNEE_TURN_MAX * k) / 12;
      const c = clear(dir * a);
      if (c >= 0) { hi = a; break; }
      if (c > bestC) { bestC = c; best = a; }
      lo = a;
    }
    if (hi >= 0) {
      for (let it = 0; it < 10; it++) {
        const a = (lo + hi) / 2;
        if (clear(dir * a) >= 0) hi = a; else lo = a;
      }
      out.a = dir * hi; out.ok = true;
      return out;
    }
    // golden-section search around the best of the samples
    const g = 0.381966;
    let x0 = Math.max(0, best - KNEE_TURN_MAX / 12), x3 = Math.min(KNEE_TURN_MAX, best + KNEE_TURN_MAX / 12);
    let x1 = x0 + g * (x3 - x0), x2 = x3 - g * (x3 - x0);
    let c1 = clear(dir * x1), c2 = clear(dir * x2);
    for (let it = 0; it < 12; it++) {
      if (c1 > c2) { x3 = x2; x2 = x1; c2 = c1; x1 = x0 + g * (x3 - x0); c1 = clear(dir * x1); }
      else { x0 = x1; x1 = x2; c1 = c2; x2 = x3 - g * (x3 - x0); c2 = clear(dir * x2); }
    }
    out.a = dir * (x1 + x2) / 2; out.ok = false;
    return out;
  }

  tieIn(out) {
    return out.copy(this.tieInLocal).applyMatrix4(this.pelvisG.matrix);
  }
  bagPoint(out) {
    return out.copy(this.bagLocal).applyMatrix4(this.pelvisG.matrix);
  }
  // where a hand goes to put an earbud in: just beside the ear (side -1 left, 1 right)
  earPoint(side, out) {
    this.headG.updateMatrix();
    const m = this._earM.multiplyMatrices(this.chestG.matrix, this.headG.matrix);
    return out.copy(this.earLocal[side < 0 ? 0 : 1]).applyMatrix4(m);
  }
  setPods(on) { this.pods.visible = on; }
  // The joints of the current pose, for the HUD's limb figure, so it holds
  // the same pose as the climber on the wall. Valid after update().
  figurePose() {
    if (!this._fig) {
      this._fig = { neck: new THREE.Vector3(), head: new THREE.Vector3(), shoulders: this.shoulders, elbows: this.elbows, hands: this.handEnds, hips: this.hips, knees: this.knees, ankles: this.ankles, feet: this.footDirs };
    }
    const m = this.chestG.matrix;
    this._fig.neck.set(0, 0.36 * this.S, 0).applyMatrix4(m);
    this._fig.head.set(0, 0.59 * this.S, 0).applyMatrix4(m);
    return this._fig;
  }

  // pose: see ClimberController.updateRender
  update(pose, dt) {
    const S = this.S;
    this._dt = dt;
    const [X, Y, Z, Xc, Yc, Zc, tmp, tmp2, pole, mid, end, raise] = this._v;
    // pelvis
    Y.copy(pose.pelvisUp).normalize();
    Z.copy(pose.back).addScaledVector(Y, -pose.back.dot(Y)).normalize();
    X.crossVectors(Y, Z).normalize();
    basisQuat(X, Y, Z, this.pelvisG.quaternion);
    if (pose.hipTwist) this.pelvisG.quaternion.multiply(this._q.setFromAxisAngle(AXIS_Y, pose.hipTwist));
    this.pelvisG.position.copy(pose.pelvis);
    this.pelvisG.updateMatrix();
    X.set(1, 0, 0).applyQuaternion(this.pelvisG.quaternion);
    Z.set(0, 0, 1).applyQuaternion(this.pelvisG.quaternion);
    // chest
    Yc.copy(pose.chestUp).normalize();
    Zc.copy(pose.back).addScaledVector(Yc, -pose.back.dot(Yc)).normalize();
    Xc.crossVectors(Yc, Zc).normalize();
    basisQuat(Xc, Yc, Zc, this.chestG.quaternion);
    if (pose.twist) this.chestG.quaternion.multiply(this._q.setFromAxisAngle(AXIS_Y, pose.twist));
    this.chestG.position.copy(pose.pelvis).addScaledVector(Y, 0.1 * S);
    const b = Math.sin(pose.breath || 0);
    this.chestG.scale.set(1 + 0.007 * b, 1 + 0.003 * b, 1 + 0.016 * b);
    this.chestG.updateMatrix();
    Xc.set(1, 0, 0).applyQuaternion(this.chestG.quaternion);
    Zc.set(0, 0, 1).applyQuaternion(this.chestG.quaternion);

    // arms
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? -1 : 1;
      const h = pose.hands[i];
      const sp = this.shoulders[i].copy(this.shoulderLocal[i]).applyMatrix4(this.chestG.matrix);
      // the shoulder girdle rises and closes in as the arm goes overhead
      raise.subVectors(h.p, sp);
      const rl = raise.length() || 1;
      const lift = clamp(raise.dot(Yc) / rl, 0, 1);
      sp.addScaledVector(Yc, 0.034 * S * lift).addScaledVector(Xc, -side * 0.018 * S * lift);
      if (pose.elbowPole) {
        // a set pose (standing, sitting) says which way its elbows point
        pole.copy(pose.elbowPole).x *= side;
        twoBone(sp, h.p, this.upperArm, this.foreArm, pole, this.elbows[i], this.handEnds[i]);
        this._bend[2 + i].live = false;
      } else this.placeArm(i, sp, h.p, Xc, Yc, Zc, pose.wallZ, this.elbows[i], this.handEnds[i]);
      const dir = tmp.subVectors(this.handEnds[i], this.elbows[i]).normalize();
      this.wrists[i].copy(this.elbows[i]).addScaledVector(dir, this.wristAt);
      this.arms[i].update(sp, this.elbows[i], this.wrists[i], Zc);
      const ad = tmp2.subVectors(this.elbows[i], sp).normalize();
      const cap = this.shoulderCaps[i];
      cap.position.copy(sp);
      cap.quaternion.setFromUnitVectors(AXIS_Y, ad);
      // hand: fingers continue the forearm, the palm faces the hold
      const hand = this.hands[i];
      const hy = tmp2.copy(dir);
      if (h.attached) hy.lerp(UP, 0.4).normalize();
      const hz = h.attached || h.reaching ? mid.copy(h.n) : mid.copy(Xc).multiplyScalar(side).addScaledVector(Zc, 0.35);
      hz.addScaledVector(hy, -hz.dot(hy));
      if (hz.lengthSq() < 1e-6) hz.copy(Zc);
      hz.normalize();
      const hx = end.crossVectors(hy, hz).normalize();
      basisQuat(hx, hy, hz, hand.quaternion);
      hand.position.copy(this.wrists[i]);
      const target = h.attached ? 1 : h.reaching ? 0.12 : 0.4;
      this.curl[i] += (target - this.curl[i]) * Math.min(1, dt * 11);
      hand.morphTargetInfluences[0] = this.curl[i];
    }

    // legs
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? -1 : 1;
      const f = pose.feet[i];
      const hp = this.hips[i].copy(this.hipLocal[i]).applyMatrix4(this.pelvisG.matrix);
      const F = this.footDirs[i];
      if (pose.kneePole) {
        // a set pose (standing, sitting) places its own ankles
        pole.copy(pose.kneePole).x *= side;
        twoBone(hp, f.ankle, this.thigh, this.shin, pole, this.knees[i], this.ankles[i]);
        this._bend[i].live = false;
        F.subVectors(f.toe, this.ankles[i]);
        if (F.lengthSq() < 1e-6) F.set(0, -0.3, -1);
        F.normalize();
      } else {
        // a foot settles onto the wall, or lets its toe drop, over a moment
        this._plant[i] += ((f.attached || f.reaching ? 1 : 0) - this._plant[i]) * Math.min(1, dt * 10);
        this.placeLeg(hp, f, side, X, Y, Z, pose.wallZ, this._plant[i], this.knees[i], this.ankles[i], F);
      }
      this.legs[i].update(hp, this.knees[i], this.ankles[i], Z);
      // leg loop around the upper thigh, riser strap up to the belt
      const loop = this.legLoops[i];
      const td = tmp.subVectors(this.knees[i], hp).normalize();
      loop.position.copy(hp).addScaledVector(td, 0.112 * S);
      loop.quaternion.setFromUnitVectors(AXIS_Z, td);
      const riser = this.risers[i];
      const r0 = tmp2.copy(loop.position).addScaledVector(Z, 0.08 * S);
      const r1 = mid.set(side * 0.085 * S, 0.04 * S, 0.1 * S).applyMatrix4(this.pelvisG.matrix);
      riser.position.copy(r0);
      end.subVectors(r1, r0);
      const rlen = end.length() || 1e-3;
      riser.quaternion.setFromUnitVectors(AXIS_Y, end.divideScalar(rlen));
      riser.scale.set(1, rlen, 1);
      // shoe: forward axis from the heel toward the toe
      const shoe = this.shoes[i];
      const Fy = tmp2.set(0, 1, 0).addScaledVector(F, -F.y).normalize();
      const Fz = mid.copy(F).negate();
      const Fx = end.crossVectors(Fy, Fz).normalize();
      Fy.crossVectors(Fz, Fx).normalize();
      basisQuat(Fx, Fy, Fz, shoe.quaternion);
      shoe.position.copy(this.ankles[i]);
    }

    // head: the eyes go to the next hold before the hand does
    if (pose.look) {
      const hw = tmp.copy(this.headG.position).applyMatrix4(this.chestG.matrix);
      const d = tmp2.subVectors(pose.look, hw).applyQuaternion(this._q.copy(this.chestG.quaternion).invert());
      const yaw = clamp(-Math.atan2(d.x, -d.z), -0.95, 0.95);
      const pitch = clamp(Math.atan2(d.y, Math.hypot(d.x, d.z)), -0.5, 0.6);
      this._headQ.setFromEuler(this._e.set(pitch, yaw, 0));
      this.headG.quaternion.slerp(this._headQ, Math.min(1, dt * 3.2));
    }

    // ponytail: two verlet points behind the head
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
        const vx = (p.x - pp.x) * 0.92, vy = (p.y - pp.y) * 0.92, vz = (p.z - pp.z) * 0.92;
        pp.copy(p);
        p.x += vx; p.y += vy - 9.8 * sdt * sdt; p.z += vz;
      }
      for (let k = 0; k < 3; k++) {
        constrain(P.base, P.mid, 0.09 * S, true);
        constrain(P.mid, P.tip, 0.12 * S, false);
        for (const p of [P.mid, P.tip]) {
          const d = tmp2.subVectors(p, hc);
          const l = d.length();
          if (l < 0.112 * S) p.copy(hc).addScaledVector(d.normalize(), 0.112 * S);
          // keep it behind the neck and shoulders
          const back = tmp2.subVectors(p, this.chestG.position).dot(Zc);
          if (back < 0.085 * S) p.addScaledVector(Zc, 0.085 * S - back);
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

const _sc = new THREE.Color();
function shadeHex(hex, k) {
  _sc.set(hex);
  return new THREE.Color(_sc.r * k, _sc.g * k, _sc.b * k);
}

// Hair as a shell over the skull, from the crown down to a hairline that
// varies around the head. `tousle` roughens short hair into soft clumps.
// The shell is closed over the crown by a shallow dome: left open, the top
// ring showed the scalp through it as a bald spot.
function hairCap(headSt, S, o, hex) {
  const prof = (y) => {
    let k = 0;
    while (k < headSt.length - 2 && headSt[k + 1].y < y) k++;
    const a = headSt[k], b = headSt[k + 1];
    const f = clamp((y - a.y) / (b.y - a.y), 0, 1);
    return { rx: a.rx + (b.rx - a.rx) * f, rz: a.rz + (b.rz - a.rz) * f, cz: a.cz + (b.cz - a.cz) * f };
  };
  const crown = headSt[headSt.length - 1].y;
  const rows = 30, segs = 56, ring = segs + 1;
  const pos = [], col = [], idx = [];
  const c = new THREE.Color(hex);
  // hair over the top of the skull, as thick as the volume at the first row
  const crownVol = o.thick * S * 0.45;
  for (let i = 0; i < rows; i++) {
    // rows close together near the crown, where the skull curves fastest, so
    // the flat facets between them never cut under the scalp. `t` is how far
    // down toward the hairline a row sits, which shapes volume and clumps.
    const down = Math.pow(i / (rows - 1), 1.35);
    const t = Math.pow(down, 1 / 0.85);
    for (let j = 0; j < ring; j++) {
      const phi = (j / segs) * Math.PI * 2;
      const fr = -Math.sin(phi); // 1 at the face, -1 at the nape
      const side = Math.abs(Math.cos(phi));
      // hairline: high over the forehead, dipping at the temples, low at the nape
      let hl = fr > 0 ? o.side + (o.front - o.side) * Math.pow(fr, 1.5) : o.side + (o.back - o.side) * Math.pow(-fr, 1.1);
      if (fr > 0) hl -= 0.012 * Math.exp(-(((side - 0.72) / 0.16) ** 2));
      // a fringe swept across the forehead from a side parting
      if (fr > 0 && o.fringe) hl -= o.fringe * Math.pow(fr, 0.7) * (0.25 + 0.75 * clamp(0.5 + Math.cos(phi) * 1.4, 0, 1));
      hl *= S;
      const y = crown - (crown - hl) * down;
      const p = prof(y);
      // clumps settle into a smooth whorl at the crown instead of a frill
      const ct = clamp(t / 0.22, 0, 1);
      const settle = 0.2 + 0.8 * ct * ct * (3 - 2 * ct);
      const clump = o.tousle ? o.tousle * S * (0.5 + 0.5 * Math.sin(phi * 11 + t * 6) * Math.cos(phi * 5 - t * 9)) * (1 - t * 0.5) * settle : 0;
      // volume: fullest on top, tapering to nothing at the hairline
      const vol = o.thick * S * (0.45 + 0.55 * Math.sin(Math.min(1, t * 1.3) * Math.PI * 0.5)) * (1 - Math.pow(t, 6) * 0.93);
      const k = 1.012;
      const x = Math.cos(phi) * (p.rx * k + vol + clump);
      const z = p.cz + Math.sin(phi) * (p.rz * k + vol + clump);
      pos.push(x, y, z);
      // strands: streaks that run from the crown, swept back for tied hair
      const streak = Math.sin(phi * 17 + t * (o.sweep ? 1.5 : 5)) * 0.5 + Math.sin(phi * 41 + t * 3) * 0.3;
      const shade = 0.93 + 0.07 * streak;
      col.push(c.r * shade, c.g * shade, c.b * shade);
    }
  }
  for (let i = 0; i < rows - 1; i++) {
    for (let j = 0; j < segs; j++) {
      const a = i * ring + j, b = a + 1, d = a + ring, e = d + 1;
      idx.push(a, b, d, b, e, d);
    }
  }
  // the crown: one point above the top of the skull, fanned to the first row
  const apex = pos.length / 3;
  pos.push(0, crown + crownVol + 0.002 * S, prof(crown).cz);
  col.push(c.r * 0.93, c.g * 0.93, c.b * 0.93);
  for (let j = 0; j < segs; j++) idx.push(j, apex, j + 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const n = g.attributes.normal;
  for (let i = 0; i < rows; i++) {
    const a = i * ring, b2 = a + segs;
    const x = n.getX(a) + n.getX(b2), y = n.getY(a) + n.getY(b2), z = n.getZ(a) + n.getZ(b2);
    const l = Math.hypot(x, y, z) || 1;
    n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b2, x / l, y / l, z / l);
  }
  return g;
}

// A hand with four fingers and a thumb. Local frame: origin at the wrist, +Y
// toward the fingertips, -Z is the palm. One morph target curls it to a grip.
function handGeometry(k, side) {
  const tx = -side; // thumb side
  const V = (x, y, z) => new THREE.Vector3(x * k, y * k, z * k);
  const build = (curl) => {
    const parts = [];
    // palm: a flattened, slightly cupped pad
    const palmSt = [
      { y: 0.0, rx: 0.0255, rz: 0.0165 },
      { y: 0.02, rx: 0.033, rz: 0.0175 },
      { y: 0.05, rx: 0.04, rz: 0.016 },
      { y: 0.08, rx: 0.0415, rz: 0.014 },
      { y: 0.094, rx: 0.039, rz: 0.011 },
    ].map((s) => ({ y: s.y * k, rx: s.rx * k, rz: s.rz * k, cz: -curl * 0.004 * k * (s.y / 0.094) }));
    const pg = loft(palmSt, { segs: 14, exponent: 3 });
    parts.push({ pos: Array.from(pg.attributes.position.array), idx: Array.from(pg.index.array) });
    // fingers: index → little
    const fx = [0.029, 0.0098, -0.0092, -0.0272];
    const flen = [0.07, 0.078, 0.072, 0.057];
    const open = [0.14, 0.2, 0.14], grip = [0.5, 1.25, 0.75];
    for (let f = 0; f < 4; f++) {
      const L = flen[f], seg = [L * 0.46, L * 0.3, L * 0.24];
      const r0 = 0.0088 - f * 0.0003 - (f === 3 ? 0.0009 : 0);
      const pts = [], rad = [];
      let p = V(tx * fx[f], 0.088 - Math.abs(f - 1.2) * 0.003, -curl * 0.004);
      let ang = 0;
      const splay = (1 - curl) * (f - 1.5) * -0.05 * tx;
      pts.push(p.clone()); rad.push(r0 * k);
      for (let s = 0; s < 3; s++) {
        ang += open[s] + (grip[s] - open[s]) * curl * (f === 3 ? 1.06 : 1);
        const d = new THREE.Vector3(Math.sin(splay), Math.cos(ang), -Math.sin(ang)).normalize();
        const half = p.clone().addScaledVector(d, seg[s] * k * 0.5);
        p = p.clone().addScaledVector(d, seg[s] * k);
        pts.push(half); rad.push((r0 - s * 0.0008) * k);
        pts.push(p.clone()); rad.push((r0 - (s + 1) * 0.0008 + (s < 2 ? 0.0004 : -0.0004)) * k);
      }
      parts.push(chainTube(pts, rad, { radial: 7, up: new THREE.Vector3(1, 0, 0), flat: 0.9 }));
    }
    // thumb: opposes the fingers when gripping
    {
      const base = V(tx * 0.026, 0.022, -0.006 - curl * 0.004);
      const d0 = new THREE.Vector3(tx * (0.78 - 0.3 * curl), 0.6 + 0.1 * curl, -0.2 - 0.55 * curl).normalize();
      const d1 = new THREE.Vector3(tx * (0.5 - 0.45 * curl), 0.85, -0.2 - 0.75 * curl).normalize();
      const p1 = base.clone().addScaledVector(d0, 0.036 * k);
      const p2 = p1.clone().addScaledVector(d1, 0.03 * k);
      const pts = [base, base.clone().lerp(p1, 0.5), p1, p1.clone().lerp(p2, 0.5), p2];
      parts.push(chainTube(pts, [0.0125, 0.0112, 0.0102, 0.0094, 0.0082].map((r) => r * k), { radial: 7, up: new THREE.Vector3(0, 0.3, 1).normalize(), flat: 0.92 }));
    }
    return mergeParts(parts);
  };
  const open = build(0);
  const curled = build(1);
  open.morphAttributes.position = [curled.attributes.position];
  open.morphAttributes.normal = [curled.attributes.normal];
  open.morphTargetsRelative = false;
  return open;
}

// A climbing shoe: low, asymmetric, pointed toe, rubber rand, two straps.
// Built along local -Z (toe forward) with the origin at the ankle.
function shoeGeometry(S, side) {
  const keys = [
    { f: -0.076, rx: 0.019, ry: 0.024, cy: -0.034, cx: 0 },
    { f: -0.068, rx: 0.03, ry: 0.041, cy: -0.031, cx: 0 },
    { f: -0.045, rx: 0.036, ry: 0.052, cy: -0.026, cx: 0 },
    { f: -0.012, rx: 0.039, ry: 0.052, cy: -0.027, cx: 0 },
    { f: 0.02, rx: 0.041, ry: 0.045, cy: -0.033, cx: 0 },
    { f: 0.055, rx: 0.043, ry: 0.038, cy: -0.041, cx: 0.002 },
    { f: 0.09, rx: 0.043, ry: 0.032, cy: -0.048, cx: 0.004 },
    { f: 0.125, rx: 0.038, ry: 0.026, cy: -0.055, cx: 0.008 },
    { f: 0.152, rx: 0.028, ry: 0.019, cy: -0.06, cx: 0.012 },
    { f: 0.17, rx: 0.016, ry: 0.012, cy: -0.063, cx: 0.015 },
    { f: 0.178, rx: 0.005, ry: 0.005, cy: -0.064, cx: 0.016 },
  ];
  const strapRows = new Set([4, 6]);
  // big toe on the inside: the point of the shoe leans toward the other foot
  const st = keys.map((k) => ({ y: k.f * S, rx: k.rx * S, rz: k.ry * S, cz: k.cy * S, cx: -side * k.cx * S }));
  const segs = 24;
  const g = loft(st, {
    segs, exponent: 2.2,
    color: (x, y, z, u, phi) => {
      const row = Math.round(u * (keys.length - 1));
      const down = -Math.sin(phi); // 1 under the sole, -1 over the top of the foot
      if (down > 0.3 || row >= keys.length - 2) return SHOE_RAND;
      if (strapRows.has(row) && down < -0.35) return SHOE_STRAP;
      return SHOE;
    },
  });
  g.rotateX(-Math.PI / 2); // +Y -> -Z, +Z -> +Y
  return g;
}
