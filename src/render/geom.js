// Geometry helpers: elliptical lofts for static body parts, and a tube that
// re-bends every frame for arms, legs and the ponytail (cheap "skinning").
import * as THREE from 'three';

const tmpC = new THREE.Color();

// stations: [{ y, rx, rz, cx?, cz? }] along local +Y (or along `axis` if given)
// color: (x, y, z, u, phi) => THREE.Color | hex
export function loft(stations, { segs = 20, color = 0xffffff, capTop = true, capBottom = true, shape } = {}) {
  const ring = segs + 1;
  const pos = [], col = [], idx = [];
  const colorAt = typeof color === 'function' ? color : () => color;
  for (let i = 0; i < stations.length; i++) {
    const s = stations[i];
    const u = i / (stations.length - 1);
    for (let j = 0; j < ring; j++) {
      const phi = (j / segs) * Math.PI * 2;
      // phi = 0 points to +X, PI/2 to +Z (back), 3PI/2 to -Z (front)
      let x = (s.cx || 0) + Math.cos(phi) * s.rx;
      let z = (s.cz || 0) + Math.sin(phi) * s.rz;
      let y = s.y;
      if (shape) [x, y, z] = shape(x, y, z, u, phi, s);
      pos.push(x, y, z);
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
  g.setIndex(idx);
  g.computeVertexNormals();
  fixSeam(g, stations.length, ring);
  return g;
}

// Average normals across the duplicated seam column so lofts look smooth.
function fixSeam(g, rows, ring) {
  const n = g.attributes.normal;
  for (let i = 0; i < rows; i++) {
    const a = i * ring, b = i * ring + ring - 1;
    const x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b);
    const l = Math.hypot(x, y, z) || 1;
    n.setXYZ(a, x / l, y / l, z / l);
    n.setXYZ(b, x / l, y / l, z / l);
  }
}

// A tube through three points (root, joint, end) with a rounded joint.
// profile(u, seg) -> radius, where u is 0..1 along the whole length and seg
// tells which bone (0/1) with t local 0..1. color(u) -> hex.
export class BendTube {
  constructor({ radial = 12, rows = 30, profile, color, flat = 1 }) {
    this.radial = radial;
    this.rows = rows;
    this.profile = profile;
    this.flat = flat;
    const ring = radial + 1;
    const count = rows * ring;
    this.pos = new Float32Array(count * 3);
    this.nor = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const idx = [];
    for (let i = 0; i < rows; i++) {
      const u = i / (rows - 1);
      tmpC.set(color(u));
      for (let j = 0; j < ring; j++) {
        const k = (i * ring + j) * 3;
        col[k] = tmpC.r; col[k + 1] = tmpC.g; col[k + 2] = tmpC.b;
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
    this.center = new THREE.Vector3();
  }

  // side: preferred direction for the flattened axis when the limb is straight
  update(p0, p1, p2, hint) {
    const d1 = this._d1.subVectors(p1, p0);
    const d2 = this._d2.subVectors(p2, p1);
    const l1 = d1.length(), l2 = d2.length();
    const total = l1 + l2 || 1;
    d1.divideScalar(l1 || 1); d2.divideScalar(l2 || 1);
    // bend axis
    const b = this._b.crossVectors(d1, d2);
    if (b.lengthSq() < 1e-6) {
      b.crossVectors(d1, hint || new THREE.Vector3(0, 0, 1));
      if (b.lengthSq() < 1e-6) b.set(1, 0, 0);
    }
    b.normalize();
    // rounding at the joint
    const r = Math.min(0.06, l1 * 0.3, l2 * 0.3);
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
        c.set(0, 0, 0)
          .addScaledVector(q0, k1 * k1)
          .addScaledVector(p1, 2 * k1 * k)
          .addScaledVector(q2, k * k);
        t.copy(d1).multiplyScalar(k1).addScaledVector(d2, k).normalize();
      }
      n.crossVectors(b, t).normalize(); // in bend plane, perpendicular to tangent
      const seg = u * total < l1 ? 0 : 1;
      const lt = seg === 0 ? s / (l1 || 1) : (s - l1) / (l2 || 1);
      const rad = this.profile(u, seg, lt);
      for (let j = 0; j < ring; j++) {
        const phi = (j / this.radial) * Math.PI * 2;
        const cs = Math.cos(phi), sn = Math.sin(phi);
        const nx = n.x * cs + b.x * sn, ny = n.y * cs + b.y * sn, nz = n.z * cs + b.z * sn;
        const k3 = (i * ring + j) * 3;
        const rr = rad * (1 + (this.flat - 1) * sn * sn);
        this.pos[k3] = c.x + nx * rr;
        this.pos[k3 + 1] = c.y + ny * rr;
        this.pos[k3 + 2] = c.z + nz * rr;
        this.nor[k3] = nx; this.nor[k3 + 1] = ny; this.nor[k3 + 2] = nz;
      }
    }
    this.center.copy(p1);
    this.posAttr.needsUpdate = true;
    this.norAttr.needsUpdate = true;
  }
}

// Piecewise-linear profile helper: pts = [[t, r], ...]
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

// Canvas texture helper
export function canvasTexture(w, h, draw, { repeat = false, srgb = true } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = 4;
  return t;
}

export function softDiscTexture(size = 64, inner = 0.0, color = '255,255,255') {
  return canvasTexture(size, size, (ctx, w) => {
    const g = ctx.createRadialGradient(w / 2, w / 2, w * inner, w / 2, w / 2, w / 2);
    g.addColorStop(0, `rgba(${color},1)`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, w);
  });
}
