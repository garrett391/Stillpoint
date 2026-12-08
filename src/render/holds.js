// Climbing holds. Each one is a moulded shape with a flat back: a footprint
// outline and a height profile per type, so a jug reads as a bucket, an edge
// as a ledge, a sloper as a dome. Chalk settles into vertex colour where hands
// go; a soft contact shadow and a chalk haze on the wall seat each hold.
// All holds of a route merge into one mesh.
import * as THREE from 'three';
import { mulberry32, clamp } from '../core/util.js';
import { PALETTE } from '../climb/routes-def.js';
import { gritNormal, softDisc } from './textures.js';

const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const pw = (v, p) => Math.pow(Math.max(0, v), p);
const bump = (x, y, cx, cy, rx, ry) => Math.exp(-(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2));

// Local units: 1 = half the hold's nominal size. +y is up the wall, +z out.
// foot(θ) -> outline radius; height(x, y, e) -> z, e = 0 at centre, 1 at rim.
const TYPES = {
  jug: {
    rx: 1.0, ry: 0.74, depth: 0.86, bolt: [0, -0.2],
    height(x, y, e) {
      const dome = pw(1 - e * e, 0.42);
      // a deep scoop behind a rounded lip: the bucket
      const scoop = bump(x, y, 0, 0.36, 0.62, 0.2) * 0.5;
      const lip = bump(x, y, 0, 0.1, 0.9, 0.2) * 0.14;
      return dome * (0.86 - scoop + lip) * (0.82 + 0.18 * ss(-0.74, 0.1, y));
    },
  },
  top: {
    rx: 1.0, ry: 0.7, depth: 0.82, bolt: [0, -0.22],
    height(x, y, e) {
      const dome = pw(1 - e * e, 0.4);
      const scoop = bump(x, y, 0, 0.34, 0.72, 0.2) * 0.48;
      return dome * (0.82 - scoop) * (0.84 + 0.16 * ss(-0.7, 0.1, y));
    },
  },
  edge: {
    rx: 1.0, ry: 0.4, depth: 0.5, bolt: [0, -0.06],
    height(x, y, e) {
      // a ledge: flat on top, falling away underneath
      const along = pw(1 - Math.pow(Math.abs(x), 2.6), 0.5);
      const prof = ss(-0.4, 0.22, y) * (1 - ss(0.3, 0.4, y) * 0.9);
      return along * prof * 0.5 * pw(1 - e ** 6, 0.5);
    },
  },
  crimp: {
    rx: 1.0, ry: 0.3, depth: 0.32, bolt: [0, -0.04],
    height(x, y, e) {
      const along = pw(1 - Math.pow(Math.abs(x), 2.4), 0.5);
      const prof = ss(-0.3, 0.16, y) * (1 - ss(0.22, 0.3, y) * 0.92);
      return along * prof * 0.32 * pw(1 - e ** 6, 0.5);
    },
  },
  sloper: {
    rx: 1.0, ry: 0.78, depth: 0.42, bolt: [0.1, -0.1],
    height(x, y, e) { return pw(1 - e * e, 0.75) * 0.42 * (0.9 + 0.1 * ss(-0.5, 0.5, y)); },
  },
  pinch: {
    rx: 0.36, ry: 1.0, depth: 0.6, bolt: [0, 0],
    height(x, y, e) {
      const side = pw(1 - Math.pow(Math.abs(x) / 0.36, 3), 0.5);
      return side * pw(1 - Math.abs(y) ** 3.2, 0.5) * 0.6 * (1 - 0.18 * bump(x, y, 0, 0, 1, 0.3));
    },
  },
  pocket: {
    rx: 0.95, ry: 0.82, depth: 0.52, bolt: [0, -0.42],
    height(x, y, e) {
      const dome = pw(1 - e * e, 0.5) * 0.52;
      return dome * (1 - 0.82 * bump(x, y, 0, 0.08, 0.34, 0.24));
    },
  },
  foot: {
    rx: 1.0, ry: 0.8, depth: 0.62, bolt: [0, -0.05],
    height(x, y, e) { return pw(1 - e * e, 0.5) * 0.62 * (0.8 + 0.2 * ss(-0.5, 0.3, y)); },
  },
};

const RINGS = 9, SEGS = 26;
const geoCache = new Map();

// Returns { pos, nor, idx, chalk } for a unit hold of this type + variant.
function unitHold(type, variant, rock) {
  const key = `${type}:${variant}:${rock ? 1 : 0}`;
  if (geoCache.has(key)) return geoCache.get(key);
  const T = TYPES[type] || TYPES.jug;
  const rnd = mulberry32(variant * 977 + type.length * 131 + (rock ? 7 : 0));
  const ph = Array.from({ length: 8 }, () => rnd() * Math.PI * 2);
  const wob = rock ? 0.16 : 0.07;
  const outline = (th) => 1 + wob * (Math.sin(th * 2 + ph[0]) * 0.5 + Math.sin(th * 3 + ph[1]) * 0.35 + Math.sin(th * 5 + ph[2]) * 0.15);
  const lump = (x, y) => 1 + (rock ? 0.2 : 0.06) * (Math.sin(x * 3.3 + ph[3]) * Math.sin(y * 2.9 + ph[4]) + 0.5 * Math.sin(x * 6.1 + y * 4.3 + ph[5]));
  const skirt = rock ? 0 : 0.045;
  const ring = SEGS + 1;
  const pos = [], idx = [], chalk = [];
  const P = (e, j) => {
    const th = (j / SEGS) * Math.PI * 2;
    const r = e * outline(th);
    const x = Math.cos(th) * r * T.rx, y = Math.sin(th) * r * T.ry;
    return [x, y];
  };
  for (let i = 0; i <= RINGS; i++) {
    // more rows near the rim, where the profile turns fastest
    const e = 1 - Math.pow(1 - i / RINGS, 1.45);
    for (let j = 0; j < ring; j++) {
      const [x, y] = P(e, j);
      const z = Math.max(0, T.height(x, y, e)) * lump(x, y) + skirt * (rock ? 0 : 1);
      pos.push(x, y, z);
      chalk.push(z);
    }
  }
  // skirt: a short vertical edge down to the wall, like a moulded hold
  for (let j = 0; j < ring; j++) {
    const [x, y] = P(1, j);
    pos.push(x * 1.012, y * 1.012, rock ? -0.03 : 0);
    chalk.push(0);
  }
  for (let i = 0; i < RINGS + 1; i++) {
    for (let j = 0; j < SEGS; j++) {
      const a = i * ring + j, b = a + 1, c = a + ring, d = c + 1;
      if (i === 0) idx.push(a, c, d); // centre fan (ring 0 is a single point)
      else idx.push(a, c, b, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  // weld the seam column's normals
  const n = g.attributes.normal;
  for (let i = 0; i <= RINGS + 1; i++) {
    const a = i * ring, b = a + SEGS;
    const x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b);
    const l = Math.hypot(x, y, z) || 1;
    n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l);
  }
  // the centre ring is a single point: give it one normal
  for (let j = 0; j < ring; j++) n.setXYZ(j, 0, 0, 1);
  const out = { pos: g.attributes.position.array, nor: n.array, idx, depth: T.depth, bolt: T.bolt, T };
  geoCache.set(key, out);
  return out;
}

const _q = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _m = new THREE.Matrix4();
const _nm = new THREE.Matrix3();
const _n = new THREE.Vector3();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();
const _z = new THREE.Vector3(0, 0, 1);
const _c = new THREE.Color();
const _chalk = new THREE.Color('#f1eee7');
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

// colorOf(hold, worldPos) -> colour; chalk 0..1; rock: weathered stone features
export function buildHoldsMesh(holds, { colorOf, chalk = 0.6, rock = false, seed = 1, material } = {}) {
  const rnd = mulberry32(seed);
  const pos = [], nor = [], col = [], uv = [], idx = [];
  const bolts = [];
  let base = 0;
  for (const h of holds) {
    const g = unitHold(h.type, (h.v || 0) % 5, rock);
    holdMatrix(h, _m);
    _nm.getNormalMatrix(_m);
    const tint = 0.95 + rnd() * 0.09;
    const chalkAmt = (h.chalk != null ? h.chalk : chalk) * (0.65 + rnd() * 0.55) * (h.type === 'foot' ? 0.35 : 1);
    const count = g.pos.length / 3;
    for (let i = 0; i < count; i++) {
      const lx = g.pos[i * 3], ly = g.pos[i * 3 + 1], lz = g.pos[i * 3 + 2];
      _p.set(lx, ly, lz).applyMatrix4(_m);
      _nv.set(g.nor[i * 3], g.nor[i * 3 + 1], g.nor[i * 3 + 2]).applyMatrix3(_nm).normalize();
      pos.push(_p.x, _p.y, _p.z);
      nor.push(_nv.x, _nv.y, _nv.z);
      uv.push(lx * h.size * 4, ly * h.size * 4);
      _c.set(colorOf(h, _p)).multiplyScalar(tint);
      // chalk gathers on the outer, upward-facing surfaces: where skin goes
      const topness = clamp(_nv.y * 1.2 + 0.25, 0, 1);
      const outer = clamp(lz / g.depth, 0, 1);
      const k = clamp(chalkAmt * (0.25 + topness * 0.9) * (0.35 + outer * 0.9), 0, 1);
      // a little wear darkens the base where hands never reach
      _c.multiplyScalar(0.9 + 0.1 * outer);
      _c.lerp(_chalk, k * 0.5);
      col.push(_c.r, _c.g, _c.b);
    }
    for (const i of g.idx) idx.push(base + i);
    base += count;
    if (!rock && h.type !== 'foot') bolts.push(h, g);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  const mat = material || new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.84, metalness: 0,
    normalMap: gritNormal(2, 1.2), normalScale: new THREE.Vector2(0.45, 0.45),
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  const group = new THREE.Group();
  group.add(mesh);
  // bolt heads: a dark steel cap screw seated in each hold
  if (bolts.length) {
    const bg = new THREE.CylinderGeometry(0.0085, 0.0085, 0.006, 10);
    bg.rotateX(Math.PI / 2);
    const im = new THREE.InstancedMesh(bg, new THREE.MeshStandardMaterial({ color: '#3c3b39', roughness: 0.45, metalness: 0.6 }), bolts.length / 2);
    for (let i = 0; i < bolts.length; i += 2) {
      const h = bolts[i], g = bolts[i + 1];
      holdMatrix(h, _m);
      const [bx, by] = g.bolt;
      const bz = Math.max(0.05, g.T.height(bx, by, Math.hypot(bx / g.T.rx, by / g.T.ry)) + 0.03);
      _p.set(bx, by, bz).applyMatrix4(_m);
      _n.set(h.n.x, h.n.y, h.n.z).normalize();
      _q.setFromUnitVectors(_z, _n);
      im.setMatrixAt(i / 2, new THREE.Matrix4().compose(_p, _q, _s.set(1, 1, 1)));
    }
    im.receiveShadow = true;
    group.add(im);
  }
  return group;
}

// Soft shadow under each hold and a chalk haze around the ones hands use.
// lightDir: world direction toward the light (to drop the shadow the right way)
export function buildHoldDecals(holds, { lightDir, chalk = 0.5, shadow = 0.34, seed = 3 } = {}) {
  const rnd = mulberry32(seed);
  const group = new THREE.Group();
  group.userData.noAO = true;
  const quads = (list, tex, color, opacity, blending) => {
    if (!list.length) return;
    const pos = [], uvs = [], col = [], idx = [];
    list.forEach((d, k) => {
      const n = _nv.set(d.h.n.x, d.h.n.y, d.h.n.z).normalize();
      _up.set(0, 1, 0).addScaledVector(n, -n.y).normalize();
      const right = _n.crossVectors(_up, n).normalize();
      const c = _p.set(d.h.x, d.h.y, d.h.z).addScaledVector(n, d.lift).addScaledVector(right, d.ox).addScaledVector(_up, d.oy);
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      for (const [a, b] of corners) {
        pos.push(c.x + right.x * a * d.rx + _up.x * b * d.ry, c.y + right.y * a * d.rx + _up.y * b * d.ry, c.z + right.z * a * d.rx + _up.z * b * d.ry);
        uvs.push(a * 0.5 + 0.5, b * 0.5 + 0.5);
        col.push(d.a, d.a, d.a);
      }
      idx.push(k * 4, k * 4 + 1, k * 4 + 2, k * 4, k * 4 + 2, k * 4 + 3);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({
      map: tex, color, transparent: true, opacity, depthWrite: false, blending,
      vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, toneMapped: true,
    }));
    m.renderOrder = 1;
    group.add(m);
  };
  const shadows = [], hazes = [];
  for (const h of holds) {
    const s = h.size * 0.5;
    if (shadow > 0) {
      const dx = lightDir ? -lightDir.x : 0.3, dy = lightDir ? -lightDir.y : -0.8;
      const l = Math.hypot(dx, dy) || 1;
      const depth = (TYPES[h.type] || TYPES.jug).depth * s;
      shadows.push({ h, lift: 0.0015, ox: (dx / l) * depth * 0.5, oy: (dy / l) * depth * 0.75, rx: s * 1.5, ry: s * 1.45, a: 0.65 + rnd() * 0.3 });
    }
    if (chalk > 0 && h.type !== 'foot' && !h.extra) {
      hazes.push({ h, lift: 0.002, ox: (rnd() - 0.5) * s * 0.5, oy: s * (0.35 + rnd() * 0.4), rx: s * (1.7 + rnd() * 0.8), ry: s * (1.3 + rnd() * 0.6), a: 0.5 + rnd() * 0.5 });
    }
  }
  // darken the wall under holds; add a pale veil where chalk drifts
  quads(shadows, softDisc(0.0, '40,34,28'), '#ffffff', shadow, THREE.NormalBlending);
  quads(hazes, softDisc(0.0, '255,253,248'), '#ffffff', chalk * 0.34, THREE.NormalBlending);
  return group;
}

export const holdColor = (name) => PALETTE[name] || name;

// Little strips of tape beside start and finish holds, the way gyms mark them.
export function buildTape(holds, color) {
  const group = new THREE.Group();
  group.userData.noAO = true;
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  const geo = new THREE.PlaneGeometry(0.085, 0.019);
  for (const h of holds) {
    if (!h.start && !h.finish) continue;
    const n = _nv.set(h.n.x, h.n.y, h.n.z).normalize();
    for (const side of h.finish ? [-1, 1] : [1]) {
      const m = new THREE.Mesh(geo, mat);
      const off = h.size * 0.5 + 0.055;
      m.position.set(h.x + side * off, h.y - h.size * 0.32, h.z).addScaledVector(n, 0.004);
      m.quaternion.setFromUnitVectors(_z, n);
      m.rotateZ(side * 0.2);
      m.receiveShadow = true;
      group.add(m);
    }
  }
  return group;
}
