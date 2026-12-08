// Geometry helpers for the climber: lofted shells for the rigid parts (torso,
// pelvis, head) and a tube that re-bends every frame for arms, legs and the
// ponytail, so joints flex as one continuous surface instead of hinged parts.
import * as THREE from 'three';

const tmpC = new THREE.Color();
const spow = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);

// stations: [{ y, rx, rz, cx?, cz?, e? }] along local +Y.
// `e` is a superellipse exponent: 2 is an ellipse, higher is boxier.
// color: hex | (x, y, z, u, phi) => hex.  shape: (x, y, z, u, phi, s) => [x, y, z]
export function loft(stations, { segs = 20, color = 0xffffff, capTop = true, capBottom = true, shape, exponent = 2 } = {}) {
  const ring = segs + 1;
  const pos = [], col = [], uv = [], idx = [];
  const colorAt = typeof color === 'function' ? color : () => color;
  for (let i = 0; i < stations.length; i++) {
    const s = stations[i];
    const u = i / (stations.length - 1);
    const e = 2 / (s.e || exponent);
    for (let j = 0; j < ring; j++) {
      const phi = (j / segs) * Math.PI * 2;
      // phi = 0 points to +X, PI/2 to +Z (back), 3PI/2 to -Z (front)
      let x = (s.cx || 0) + spow(Math.cos(phi), e) * s.rx;
      let z = (s.cz || 0) + spow(Math.sin(phi), e) * s.rz;
      let y = s.y;
      if (shape) [x, y, z] = shape(x, y, z, u, phi, s);
      pos.push(x, y, z);
      uv.push((j / segs) * 12, y / 0.05);
      tmpC.set(colorAt(x, y, z, u, phi));
      col.push(tmpC.r, tmpC.g, tmpC.b);
    }
  }
  for (let i = 0; i < stations.length - 1; i++) {
    for (let j = 0; j < segs; j++) {
      const a = i * ring + j, b = a + 1, c = a + ring, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const addCap = (iStation, top) => {
    const s = stations[iStation];
    const center = pos.length / 3;
    let cx = s.cx || 0, cy = s.y + (top ? 0.002 : -0.002), cz = s.cz || 0;
    if (shape) [cx, cy, cz] = shape(cx, cy, cz, top ? 1 : 0, 0, s);
    pos.push(cx, cy, cz);
    uv.push(0, cy / 0.05);
    tmpC.set(colorAt(cx, cy, cz, top ? 1 : 0, 0));
    col.push(tmpC.r, tmpC.g, tmpC.b);
    for (let j = 0; j < segs; j++) {
      const a = iStation * ring + j, b = a + 1;
      if (top) idx.push(a, center, b); else idx.push(a, b, center);
    }
  };
  if (capTop) addCap(stations.length - 1, true);
  if (capBottom) addCap(0, false);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  weldSeam(g, stations.length, ring);
  return g;
}

// Average normals across the duplicated seam column so lofts look continuous.
export function weldSeam(g, rows, ring) {
  const n = g.attributes.normal;
  for (let i = 0; i < rows; i++) {
    const a = i * ring, b = i * ring + ring - 1;
    const x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b);
    const l = Math.hypot(x, y, z) || 1;
    n.setXYZ(a, x / l, y / l, z / l);
    n.setXYZ(b, x / l, y / l, z / l);
  }
}

// Smooth interpolation of station keys onto n evenly spaced rows.
export function resample(keys, n) {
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

export const scaleStations = (st, s) => st.map((o) => ({ ...o, y: o.y * s, rx: o.rx * s, rz: o.rz * s, cx: (o.cx || 0) * s, cz: (o.cz || 0) * s }));

// A tube through three points (root, joint, end) with a rounded joint.
// profile(u, seg, lt) -> radius: u is 0..1 along the whole length, seg is the
// bone (0/1) and lt its local 0..1. flat(u) squashes the section across the
// bend axis. Each vertex carries `aGarment` = (u, around) for shader hems.
export class BendTube {
  constructor({ radial = 12, rows = 30, profile, color, flat = 1, round = 0.06 }) {
    this.radial = radial;
    this.rows = rows;
    this.profile = profile;
    this.flat = typeof flat === 'function' ? flat : () => flat;
    this.round = round;
    const ring = radial + 1;
    const count = rows * ring;
    this.pos = new Float32Array(count * 3);
    this.nor = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const gar = new Float32Array(count * 2);
    const uv = new Float32Array(count * 2);
    const idx = [];
    for (let i = 0; i < rows; i++) {
      const u = i / (rows - 1);
      tmpC.set(color ? color(u) : 0xffffff);
      for (let j = 0; j < ring; j++) {
        const k = i * ring + j;
        col[k * 3] = tmpC.r; col[k * 3 + 1] = tmpC.g; col[k * 3 + 2] = tmpC.b;
        gar[k * 2] = u; gar[k * 2 + 1] = j / radial;
        uv[k * 2] = (j / radial) * 6; uv[k * 2 + 1] = u * 16;
      }
    }
    for (let i = 0; i < rows - 1; i++) {
      for (let j = 0; j < radial; j++) {
        const a = i * ring + j, b = a + 1, c = a + ring, d = c + 1;
        idx.push(a, b, c, b, d, c);
      }
    }
    const g = new THREE.BufferGeometry();
    this.posAttr = new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage);
    this.norAttr = new THREE.BufferAttribute(this.nor, 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.posAttr);
    g.setAttribute('normal', this.norAttr);
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setAttribute('aGarment', new THREE.BufferAttribute(gar, 2));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);
    this.geometry = g;
    this._c = new THREE.Vector3();
    this._t = new THREE.Vector3();
    this._b = new THREE.Vector3();
    this._n = new THREE.Vector3();
    this._d1 = new THREE.Vector3();
    this._d2 = new THREE.Vector3();
    this._q0 = new THREE.Vector3();
    this._q2 = new THREE.Vector3();
    this._h = new THREE.Vector3(0, 0, 1);
  }

  // hint: preferred bend axis side when the limb is perfectly straight
  update(p0, p1, p2, hint) {
    const d1 = this._d1.subVectors(p1, p0);
    const d2 = this._d2.subVectors(p2, p1);
    const l1 = d1.length(), l2 = d2.length();
    const total = l1 + l2 || 1;
    d1.divideScalar(l1 || 1); d2.divideScalar(l2 || 1);
    const b = this._b.crossVectors(d1, d2);
    if (b.lengthSq() < 1e-6) {
      b.crossVectors(d1, hint || this._h);
      if (b.lengthSq() < 1e-6) b.set(1, 0, 0);
    }
    b.normalize();
    const r = Math.min(this.round, l1 * 0.3, l2 * 0.3);
    const q0 = this._q0.copy(p1).addScaledVector(d1, -r);
    const q2 = this._q2.copy(p1).addScaledVector(d2, r);
    const uA = (l1 - r) / total, uB = (l1 + r) / total;
    const ring = this.radial + 1;
    const c = this._c, t = this._t, n = this._n;
    for (let i = 0; i < this.rows; i++) {
      const u = i / (this.rows - 1);
      const s = u * total;
      if (u <= uA) {
        c.copy(p0).addScaledVector(d1, s);
        t.copy(d1);
      } else if (u >= uB) {
        c.copy(p1).addScaledVector(d2, s - l1);
        t.copy(d2);
      } else {
        const k = (u - uA) / (uB - uA);
        const k1 = 1 - k;
        c.set(0, 0, 0).addScaledVector(q0, k1 * k1).addScaledVector(p1, 2 * k1 * k).addScaledVector(q2, k * k);
        t.copy(d1).multiplyScalar(k1).addScaledVector(d2, k).normalize();
      }
      n.crossVectors(b, t).normalize(); // in the bend plane, pointing to the outside of the bend
      const seg = s < l1 ? 0 : 1;
      const lt = seg === 0 ? s / (l1 || 1) : (s - l1) / (l2 || 1);
      const rad = this.profile(u, seg, lt);
      const fl = this.flat(u);
      for (let j = 0; j < ring; j++) {
        const phi = (j / this.radial) * Math.PI * 2;
        const cs = Math.cos(phi), sn = Math.sin(phi);
        const k3 = (i * ring + j) * 3;
        const ra = rad * cs, rb = rad * fl * sn;
        this.pos[k3] = c.x + n.x * ra + b.x * rb;
        this.pos[k3 + 1] = c.y + n.y * ra + b.y * rb;
        this.pos[k3 + 2] = c.z + n.z * ra + b.z * rb;
        // ellipse normal
        const na = cs * fl, nb = sn;
        const nl = Math.hypot(na, nb) || 1;
        this.nor[k3] = (n.x * na + b.x * nb) / nl;
        this.nor[k3 + 1] = (n.y * na + b.y * nb) / nl;
        this.nor[k3 + 2] = (n.z * na + b.z * nb) / nl;
      }
    }
    this.posAttr.needsUpdate = true;
    this.norAttr.needsUpdate = true;
  }
}

// Piecewise smooth profile helper: pts = [[t, r], ...]
export function curve(pts) {
  return (t) => {
    if (t <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      if (t <= pts[i][0]) {
        const [t0, r0] = pts[i - 1], [t1, r1] = pts[i];
        const k = (t - t0) / (t1 - t0);
        const s = k * k * (3 - 2 * k);
        return r0 + (r1 - r0) * s;
      }
    }
    return pts[pts.length - 1][1];
  };
}

// A tube along a polyline with per-point radius: fingers, straps.
// Returns flat arrays; the same topology for any pose, so two poses can be
// used as morph targets of one another.
export function chainTube(points, radii, { radial = 7, up = new THREE.Vector3(1, 0, 0), flat = 1, capEnd = true } = {}) {
  const pos = [], idx = [];
  const t = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3();
  const N = points.length;
  for (let i = 0; i < N; i++) {
    if (i === 0) t.subVectors(points[1], points[0]);
    else if (i === N - 1) t.subVectors(points[N - 1], points[N - 2]);
    else t.subVectors(points[i + 1], points[i - 1]);
    t.normalize();
    a.copy(up).addScaledVector(t, -up.dot(t)).normalize(); // across
    b.crossVectors(t, a).normalize(); // thickness direction
    for (let j = 0; j < radial; j++) {
      const phi = (j / radial) * Math.PI * 2;
      n.set(0, 0, 0).addScaledVector(a, Math.cos(phi) * radii[i]).addScaledVector(b, Math.sin(phi) * radii[i] * flat);
      pos.push(points[i].x + n.x, points[i].y + n.y, points[i].z + n.z);
    }
  }
  for (let i = 0; i < N - 1; i++) {
    for (let j = 0; j < radial; j++) {
      const j2 = (j + 1) % radial;
      const p = i * radial + j, q = i * radial + j2, r = p + radial, s = q + radial;
      idx.push(p, q, r, q, s, r);
    }
  }
  if (capEnd) {
    const tip = pos.length / 3;
    const last = points[N - 1];
    t.subVectors(points[N - 1], points[N - 2]).normalize();
    pos.push(last.x + t.x * radii[N - 1] * 0.7, last.y + t.y * radii[N - 1] * 0.7, last.z + t.z * radii[N - 1] * 0.7);
    for (let j = 0; j < radial; j++) idx.push((N - 1) * radial + j, (N - 1) * radial + ((j + 1) % radial), tip);
  }
  return { pos, idx };
}

// Merge { pos, idx } parts into one indexed geometry.
export function mergeParts(parts) {
  const pos = [], idx = [];
  let base = 0;
  for (const p of parts) {
    for (const v of p.pos) pos.push(v);
    for (const i of p.idx) idx.push(base + i);
    base += p.pos.length / 3;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
