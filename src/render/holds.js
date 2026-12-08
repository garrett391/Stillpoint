// Climbing hold meshes. Each hold is a deformed sphere, flattened against the
// wall, with chalk dusting baked into vertex colours on its upper surfaces.
// Holds of a route are merged into one mesh (one draw call per route).
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { mulberry32 } from '../core/util.js';
import { PALETTE } from '../climb/routes-def.js';

const SHAPES = {
  jug: (x, y, z) => {
    let sx = 1.0, sy = 0.72, sz = 0.72;
    let X = x * sx, Y = y * sy, Z = z * sz;
    if (Y > 0.1) Z += (Y - 0.1) * 0.45; // lip leans out
    if (Y > 0.38) Y = 0.38 + (Y - 0.38) * 0.25; // flat, positive top
    if (Y > 0.2 && Z > 0.15) { const d = Math.max(0, 0.35 - Math.abs(X) * 0.3); Y -= d * 0.35 * (Z - 0.15); }
    return [X, Y, Z];
  },
  top: (x, y, z) => SHAPES.jug(x, y, z),
  edge: (x, y, z) => {
    let X = x, Y = y * 0.34, Z = z * 0.46;
    if (Y > 0.12) Y = 0.12 + (Y - 0.12) * 0.2;
    return [X, Y, Z];
  },
  crimp: (x, y, z) => {
    let X = x, Y = y * 0.26, Z = z * 0.3;
    if (Y > 0.08) Y = 0.08 + (Y - 0.08) * 0.15;
    return [X, Y, Z];
  },
  sloper: (x, y, z) => [x, y * 0.72, z * 0.36],
  pinch: (x, y, z) => [x * 0.34, y, z * 0.62],
  pocket: (x, y, z) => {
    let X = x, Y = y * 0.8, Z = z * 0.55;
    const r = Math.hypot(X * 0.9, (Y - 0.05) * 1.1);
    if (z > 0.1 && r < 0.48) Z -= (0.48 - r) * 1.2 * z;
    return [X, Y, Z];
  },
  foot: (x, y, z) => [x, y * 0.78, z * 0.62],
};

const geoCache = new Map();
function baseGeometry(type, variant) {
  const key = type + variant;
  if (geoCache.has(key)) return geoCache.get(key);
  const ico = new THREE.IcosahedronGeometry(1, type === 'foot' ? 1 : 2);
  ico.deleteAttribute('normal');
  ico.deleteAttribute('uv');
  const g = mergeVertices(ico, 1e-4);
  const rnd = mulberry32(variant * 977 + type.length * 31);
  const ph = Array.from({ length: 6 }, () => rnd() * Math.PI * 2);
  const amp = type === 'sloper' ? 0.05 : 0.1;
  const p = g.attributes.position;
  const f = SHAPES[type] || SHAPES.jug;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const n = Math.sin(x * 3.1 + ph[0]) * Math.sin(y * 2.7 + ph[1]) + Math.sin(z * 3.7 + ph[2] + x * 1.3) * 0.6 + Math.sin(y * 5.3 + ph[3]) * 0.25;
    const k = 1 + amp * n * 0.6;
    x *= k; y *= k; z *= k;
    let [X, Y, Z] = f(x, y, z);
    if (Z < 0) Z *= 0.05; // flush against the wall
    p.setXYZ(i, X, Y, Z);
  }
  g.computeVertexNormals();
  geoCache.set(key, g);
  return g;
}

const _q = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _m = new THREE.Matrix4();
const _n = new THREE.Vector3();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();
const _z = new THREE.Vector3(0, 0, 1);
const _c = new THREE.Color();
const _chalk = new THREE.Color('#f2efe9');
const _nv = new THREE.Vector3();
const _up = new THREE.Vector3();

export function holdMatrix(h, out = _m) {
  _n.set(h.n.x, h.n.y, h.n.z).normalize();
  _q.setFromUnitVectors(_z, _n);
  _q2.setFromAxisAngle(_z, h.rot || 0);
  _q.multiply(_q2);
  const s = h.size * 0.5;
  _s.set(s, s, s);
  _p.set(h.x, h.y, h.z);
  return out.compose(_p, _q, _s);
}

// colorOf(hold) -> hex; chalk 0..1
export function buildHoldsMesh(holds, { colorOf, chalk = 0.6, rock = false, seed = 1 }) {
  const rnd = mulberry32(seed);
  const pos = [], nor = [], col = [], idx = [];
  let base = 0;
  for (const h of holds) {
    const g = baseGeometry(h.type, (h.v || 0) % 4);
    holdMatrix(h, _m);
    const nm = new THREE.Matrix3().getNormalMatrix(_m);
    const P = g.attributes.position, N = g.attributes.normal;
    const hc = new THREE.Color(colorOf(h));
    const jitter = 0.94 + rnd() * 0.1;
    const chalkAmt = (h.chalk != null ? h.chalk : chalk) * (0.7 + rnd() * 0.5);
    for (let i = 0; i < P.count; i++) {
      _p.set(P.getX(i), P.getY(i), P.getZ(i)).applyMatrix4(_m);
      _nv.set(N.getX(i), N.getY(i), N.getZ(i)).applyMatrix3(nm).normalize();
      pos.push(_p.x, _p.y, _p.z);
      nor.push(_nv.x, _nv.y, _nv.z);
      // chalk collects on the upward-facing, outer surfaces
      const topness = Math.max(0, _nv.y - 0.15) * 1.3;
      const lz = P.getZ(i);
      let k = Math.min(1, topness * chalkAmt * (0.6 + lz * 0.6));
      if (rock) {
        const n = Math.sin(_p.x * 37 + _p.y * 23) * 0.5 + 0.5;
        _c.copy(hc).multiplyScalar(0.92 + n * 0.12);
      } else {
        _c.copy(hc).multiplyScalar(jitter);
      }
      if (lz < 0.08) _c.multiplyScalar(0.8); // contact shadow at the wall
      _c.lerp(_chalk, k * 0.85);
      col.push(_c.r, _c.g, _c.b);
    }
    const I = g.index;
    if (I) for (let i = 0; i < I.count; i++) idx.push(base + I.getX(i));
    else for (let i = 0; i < P.count; i++) idx.push(base + i);
    base += P.count;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rock ? 0.95 : 0.88, metalness: 0 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export const holdColor = (name) => PALETTE[name] || name;

// Little strips of tape beside start and finish holds, the way gyms mark them.
export function buildTape(holds, color) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 });
  const geo = new THREE.PlaneGeometry(0.075, 0.018);
  for (const h of holds) {
    if (!h.start && !h.finish) continue;
    const n = _nv.set(h.n.x, h.n.y, h.n.z).normalize();
    for (const side of h.finish ? [-1, 1] : [1]) {
      const m = new THREE.Mesh(geo, mat);
      const off = h.size * 0.5 + 0.05;
      m.position.set(h.x + side * off, h.y - h.size * 0.35, h.z).addScaledVector(n, 0.006);
      m.quaternion.setFromUnitVectors(_z, n);
      m.rotateZ(side * 0.18);
      m.receiveShadow = true;
      group.add(m);
    }
  }
  return group;
}

// Thin chalk tick marks above outdoor route holds.
export function buildTicks(holds) {
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: '#f1eee8', transparent: true, opacity: 0.72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const geo = new THREE.PlaneGeometry(0.06, 0.012);
  for (const h of holds) {
    if (h.type === 'foot' && !h.startFoot) continue;
    const n = _nv.set(h.n.x, h.n.y, h.n.z).normalize();
    const m = new THREE.Mesh(geo, mat);
    _up.set(0, 1, 0).addScaledVector(n, -n.y).normalize();
    m.position.set(h.x, h.y, h.z).addScaledVector(_up, h.size * 0.45 + 0.04).addScaledVector(n, 0.03);
    m.quaternion.setFromUnitVectors(_z, n);
    m.rotateZ((h.rot || 0) * 0.3);
    group.add(m);
  }
  return group;
}
