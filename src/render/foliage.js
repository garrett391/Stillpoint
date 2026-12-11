// Plants seen up close: an indoor tree's leaves and bark, a conifer's layered
// boughs, grass and stones underfoot. Like everything else, drawn from noise at
// start-up; nothing is loaded.
import * as THREE from 'three';
import { makeNoise2D, mulberry32, fbm } from '../core/util.js';
import { normalFromHeight, canvasTexture } from './textures.js';

const cache = new Map();
const memo = (key, make) => {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key);
};

// ------------------------------------------------------------------ textures
// A single leaf, pale so each one's own colour can tint it: an oval with a
// drip tip, a midrib and faint side veins, lighter toward the edge.
export const leafTexture = () => memo('leaf', () => canvasTexture(128, 256, (ctx, w, h) => {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2;
  const outline = () => {
    ctx.beginPath();
    ctx.moveTo(cx, h * 0.98);
    ctx.bezierCurveTo(w * 0.02, h * 0.78, w * 0.0, h * 0.3, cx, h * 0.02);
    ctx.bezierCurveTo(w * 1.0, h * 0.3, w * 0.98, h * 0.78, cx, h * 0.98);
    ctx.closePath();
  };
  outline();
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, '#c9c9c9'); g.addColorStop(0.5, '#f4f4f4'); g.addColorStop(1, '#d2d2d2');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.save();
  outline();
  ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx, h * 0.97); ctx.quadraticCurveTo(cx + 2, h * 0.5, cx, h * 0.04); ctx.stroke();
  ctx.lineWidth = 1.3;
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  for (let i = 1; i < 9; i++) {
    const y = h * (0.9 - i * 0.095);
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(cx, y); ctx.quadraticCurveTo(cx + s * w * 0.22, y - h * 0.03, cx + s * w * 0.42, y - h * 0.09); ctx.stroke();
    }
  }
  ctx.restore();
}, { repeat: false }));

// Bark: fine vertical fissures, broken now and then.
export const barkNormal = (seed = 5) => memo(`bark${seed}`, () => {
  const n = makeNoise2D(seed);
  return normalFromHeight(128, (u, v) => {
    const x = u * 12;
    return Math.abs(n(x, v * 1.5)) * 1.4 + n(x * 3, v * 14) * 0.25;
  }, 3.2);
});

// A conifer's bough: needles in short diagonal strokes.
export const needleNormal = () => memo('needle', () => {
  const n = makeNoise2D(17);
  return normalFromHeight(128, (u, v) => {
    const a = (u * 48 + v * 22) % 1, b = (u * 48 - v * 22 + 0.5) % 1;
    const s = Math.min(Math.abs(a - 0.5), Math.abs(b - 0.5) + 0.08);
    return (0.5 - s) * 1.2 + n(u * 40, v * 40) * 0.3;
  }, 2.6);
});

// Short grass and soil, seen from standing height: speckle in colour, and a
// soft rough surface. The broad colour comes from the ground's own vertex colours.
export const grassDetail = () => memo('grassDetail', () => {
  const n = makeNoise2D(23), rnd = mulberry32(23);
  const map = canvasTexture(256, 256, (ctx, w, h) => {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const k = (y * w + x) * 4;
      const t = fbm(n, x / 18, y / 18, 3) * 0.5 + 0.5;
      const v = 205 + t * 40 + (rnd() - 0.5) * 40;
      img.data[k] = v; img.data[k + 1] = v + 4; img.data[k + 2] = v - 8; img.data[k + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    // a scatter of darker blades and lighter dry stems
    for (let i = 0; i < 1400; i++) {
      const x = rnd() * w, y = rnd() * h, l = 3 + rnd() * 6, a = -Math.PI / 2 + (rnd() - 0.5) * 1.2;
      ctx.strokeStyle = rnd() < 0.6 ? `rgba(70,80,45,${0.25 + rnd() * 0.3})` : `rgba(255,248,220,${0.2 + rnd() * 0.25})`;
      ctx.lineWidth = 0.8 + rnd() * 0.8;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke();
    }
  }, { repeat: true });
  const normal = normalFromHeight(128, (u, v) => n(u * 30, v * 30) * 0.5 + n(u * 90, v * 90) * 0.25, 2);
  return { map, normal };
});

// Meadow seen from a distance: lighter and darker patches of grass, and dark
// dots of shrubs. Tiled every few tens of metres over the valley slopes.
export const meadowDetail = () => memo('meadow', () => {
  const n = makeNoise2D(41), rnd = mulberry32(41);
  const map = canvasTexture(256, 256, (ctx, w, h) => {
    const img = ctx.createImageData(w, h);
    const P = 4; // noise periods across the tile, so it wraps
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const u = x / w, v = y / h;
      // tileable: blend the four wrapped samples
      const s = (a, b) => fbm(n, a * P, b * P, 4);
      const t = (s(u, v) * (1 - u) + s(u - 1, v) * u) * (1 - v) + (s(u, v - 1) * (1 - u) + s(u - 1, v - 1) * u) * v;
      const k = (y * w + x) * 4, b = 196 + t * 75 + (rnd() - 0.5) * 16;
      img.data[k] = b * 1.02; img.data[k + 1] = b; img.data[k + 2] = b * 0.9; img.data[k + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    for (let i = 0; i < 140; i++) {
      const x = rnd() * w, y = rnd() * h, r = 1 + rnd() * 1.8, al = 0.12 + rnd() * 0.18;
      for (const [dx, dy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) {
        const g = ctx.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r * 1.6);
        g.addColorStop(0, `rgba(60,68,44,${al})`); g.addColorStop(1, 'rgba(60,68,44,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x + dx, y + dy, r * 1.6, 0, Math.PI * 2); ctx.fill();
      }
    }
  }, { repeat: true });
  return map;
});

// A clump of grass blades on a transparent ground, pale for tinting.
export const tuftTexture = () => memo('tuft', () => canvasTexture(128, 128, (ctx, w, h) => {
  ctx.clearRect(0, 0, w, h);
  const rnd = mulberry32(31);
  for (let i = 0; i < 26; i++) {
    const x0 = w * (0.2 + rnd() * 0.6), lean = (rnd() - 0.5) * w * 0.5, top = h * (0.05 + rnd() * 0.45), bw = 2 + rnd() * 3;
    const v = 170 + rnd() * 80;
    ctx.fillStyle = `rgb(${v},${v},${v * 0.92})`;
    ctx.beginPath();
    ctx.moveTo(x0 - bw, h);
    ctx.quadraticCurveTo(x0 + lean * 0.3, h * 0.6, x0 + lean, top);
    ctx.quadraticCurveTo(x0 + lean * 0.3 + bw * 0.5, h * 0.6, x0 + bw, h);
    ctx.closePath();
    ctx.fill();
  }
}, { repeat: false }));

// ------------------------------------------------------------------ geometry
// A tapered tube along a curve, radius r(t) from base (t = 0) to tip (t = 1).
function taperedTube(curve, segs, radial, radius) {
  const frames = curve.computeFrenetFrames(segs, false);
  const pos = [], nor = [], uv = [], idx = [];
  const p = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    curve.getPointAt(t, p);
    const N = frames.normals[i], B = frames.binormals[i], r = radius(t);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      v.copy(N).multiplyScalar(Math.cos(a)).addScaledVector(B, Math.sin(a));
      pos.push(p.x + v.x * r, p.y + v.y * r, p.z + v.z * r);
      nor.push(v.x, v.y, v.z);
      uv.push(j / radial, t * curve.getLength() * 2);
    }
  }
  for (let i = 0; i < segs; i++) for (let j = 0; j < radial; j++) {
    const a = i * (radial + 1) + j, b = a + radial + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

// A leaf: a short strip bent along its length and a little across, stem at the origin, pointing +y.
function leafGeometry() {
  const g = new THREE.PlaneGeometry(1, 1, 2, 4);
  g.translate(0, 0.5, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i);
    p.setZ(i, -0.18 * y * y + 0.12 * x * x);
  }
  g.computeVertexNormals();
  return g;
}

// An indoor tree (a weeping fig, more or less) standing on a planter's soil at
// (x, y0, z): a gently curving trunk, a few branches, and leaves in clusters
// along them. Returns { group, leaves } so the caller can add it to the scene.
export function indoorTree({ x, y0, z, height = 3.4, seed = 1, barkMat, leafTints }) {
  const rnd = mulberry32(seed * 7919);
  const group = new THREE.Group();
  const lean = new THREE.Vector2((rnd() - 0.5) * 0.25, (rnd() - 0.5) * 0.25);
  const trunkPts = [];
  for (let i = 0; i <= 5; i++) {
    const t = i / 5;
    const wob = Math.sin(t * 3.1 + seed) * 0.06;
    trunkPts.push(new THREE.Vector3(x + lean.x * t * height + wob, y0 + t * height, z + lean.y * t * height + wob * 0.6));
  }
  const trunkCurve = new THREE.CatmullRomCurve3(trunkPts);
  const trunk = new THREE.Mesh(taperedTube(trunkCurve, 24, 9, (t) => 0.055 * (1 - t * 0.75)), barkMat);
  trunk.castShadow = true; trunk.receiveShadow = true;
  group.add(trunk);

  // branches: from the upper trunk, out and up, then drooping a little at the end
  const branches = [];
  const nB = 6 + Math.floor(rnd() * 3);
  for (let i = 0; i < nB; i++) {
    const t0 = 0.42 + (i / nB) * 0.5 + rnd() * 0.04;
    const base = trunkCurve.getPointAt(t0);
    const a = i * 2.4 + rnd() * 0.8, len = (0.55 + rnd() * 0.5) * (1.1 - t0 * 0.5);
    const dir = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
    const pts = [
      base,
      base.clone().addScaledVector(dir, len * 0.35).add(new THREE.Vector3(0, len * 0.35, 0)),
      base.clone().addScaledVector(dir, len * 0.75).add(new THREE.Vector3(0, len * 0.5, 0)),
      base.clone().addScaledVector(dir, len).add(new THREE.Vector3(0, len * 0.38, 0)),
    ];
    const curve = new THREE.CatmullRomCurve3(pts);
    const m = new THREE.Mesh(taperedTube(curve, 10, 6, (t) => 0.022 * (1 - t * 0.7)), barkMat);
    m.castShadow = true;
    group.add(m);
    branches.push(curve);
  }
  branches.push(new THREE.CatmullRomCurve3(trunkPts.slice(2))); // the leader carries leaves too

  // leaves along the outer part of each branch
  const spots = [];
  for (const curve of branches) {
    const n = 230 + Math.floor(rnd() * 60);
    for (let k = 0; k < n; k++) {
      const t = 0.25 + Math.pow(rnd(), 0.7) * 0.75;
      const p = curve.getPointAt(Math.min(1, t));
      const spread = 0.12 + t * 0.24;
      spots.push(p.add(new THREE.Vector3((rnd() - 0.5) * 2 * spread, (rnd() - 0.6) * spread * 1.4, (rnd() - 0.5) * 2 * spread)));
    }
  }
  const leafMat = new THREE.MeshStandardMaterial({
    map: leafTexture(), alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.62, metalness: 0,
  });
  const leaves = new THREE.InstancedMesh(leafGeometry(), leafMat, spots.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), col = new THREE.Color();
  spots.forEach((p, i) => {
    // pointing outward from the trunk and drooping
    const out = Math.atan2(p.x - x, p.z - z);
    e.set(-0.6 - rnd() * 1.6, out + (rnd() - 0.5) * 1.6, (rnd() - 0.5) * 0.8, 'YXZ');
    q.setFromEuler(e);
    const L = 0.1 + rnd() * 0.06;
    s.set(L * 0.5, L, L);
    m4.compose(p, q, s);
    leaves.setMatrixAt(i, m4);
    col.copy(leafTints[Math.floor(rnd() * leafTints.length)]).multiplyScalar(0.85 + rnd() * 0.3);
    leaves.setColorAt(i, col);
  });
  leaves.castShadow = true;
  leaves.receiveShadow = true;
  leaves.userData.noAO = true; // the AO pass would see whole squares, not leaf shapes
  group.add(leaves);
  return group;
}

// A conifer for the near ground: a slim trunk and many tiers of ragged,
// drooping boughs, darker toward the trunk. Height 1, base at the origin;
// coloured white-to-grey so each tree's tint shows through.
export function conifer({ tiers = 10, radial = 20, seed = 3 } = {}) {
  const rnd = mulberry32(seed);
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.018, 0.05, 1.0, 8, 1);
  trunk.translate(0, 0.5, 0);
  parts.push({ g: trunk, kind: 'trunk' });
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1);
    const y = 0.16 + t * 0.8;
    const r = 0.44 * Math.pow(1 - t, 0.85) + 0.05;
    const h = 0.2 + (1 - t) * 0.12;
    const g = new THREE.ConeGeometry(r, h, radial, 3, true);
    g.translate(0, y, 0);
    const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const vx = p.getX(k), vy = p.getY(k), vz = p.getZ(k);
      const rr = Math.hypot(vx, vz);
      if (rr < 1e-4) continue;
      const edge = (rr / r);
      // ragged bough tips: alternate long and short, with jitter; the tips droop
      const a = Math.atan2(vz, vx);
      const rag = 1 + (0.22 * Math.sin(a * radial * 0.5 + i * 1.7) + (rnd() - 0.5) * 0.3) * edge;
      p.setXYZ(k, vx * rag, vy - edge * edge * 0.05 * (1 + rnd()), vz * rag);
    }
    parts.push({ g, kind: 'bough', y, h });
  }
  const pos = [], nor = [], uv = [], colA = [];
  for (const { g, kind, y, h } of parts) {
    const ng = g.toNonIndexed();
    ng.computeVertexNormals();
    const pp = ng.attributes.position, nn = ng.attributes.normal, uu = ng.attributes.uv;
    for (let k = 0; k < pp.count; k++) {
      pos.push(pp.getX(k), pp.getY(k), pp.getZ(k));
      // boughs: lean the normals outward and up, so the tree reads soft, not faceted
      const ox = pp.getX(k), oz = pp.getZ(k), rl = Math.hypot(ox, oz) || 1;
      if (kind === 'bough') {
        const nx = nn.getX(k) * 0.5 + (ox / rl) * 0.5, ny = nn.getY(k) * 0.5 + 0.5, nz = nn.getZ(k) * 0.5 + (oz / rl) * 0.5;
        const l = Math.hypot(nx, ny, nz);
        nor.push(nx / l, ny / l, nz / l);
      } else nor.push(nn.getX(k), nn.getY(k), nn.getZ(k));
      uv.push(uu.getX(k) * 4, uu.getY(k) * 2);
      if (kind === 'trunk') colA.push(0.42, 0.34, 0.27);
      else {
        // darker in the tier's underside and toward the trunk, lighter at the tips
        const under = Math.min(1, Math.max(0, (y + h / 2 - pp.getY(k)) / h));
        const v = 0.62 + 0.38 * Math.min(1, rl / 0.3) - under * 0.18;
        colA.push(v, v, v);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colA, 3));
  return g;
}

// A clump of grass: three crossed cards, base at the origin, 1 unit tall.
// Normals point up, so clumps take the light like the ground they stand on.
export function tuftGeometry() {
  const parts = [0, Math.PI / 3, (2 * Math.PI) / 3].map((a) => {
    const g = new THREE.PlaneGeometry(1.1, 1);
    g.translate(0, 0.5, 0);
    g.rotateY(a);
    return g;
  });
  const pos = [], uv = [], idx = [];
  let off = 0;
  for (const g of parts) {
    pos.push(...g.attributes.position.array);
    uv.push(...g.attributes.uv.array);
    idx.push(...g.index.array.map((i) => i + off));
    off += g.attributes.position.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(new Array(off).fill(0).flatMap(() => [0, 1, 0]), 3));
  g.setIndex(idx);
  return g;
}

// ------------------------------------------------------------------ desert plants
// A juniper sprig: a short stem with scaly side shoots, pale for tinting.
export const sprigTexture = () => memo('sprig', () => canvasTexture(128, 256, (ctx, w, h) => {
  ctx.clearRect(0, 0, w, h);
  const rnd = mulberry32(53);
  const shoot = (x0, y0, x1, y1, width) => {
    const n = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / 7));
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      const r = width * (1 - t * 0.55);
      const v = 185 + rnd() * 70;
      ctx.fillStyle = `rgb(${v},${v},${v * 0.95})`;
      ctx.beginPath(); ctx.ellipse(x, y, r, r * 1.5, Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2, 0, Math.PI * 2); ctx.fill();
    }
  };
  const cx = w / 2;
  shoot(cx, h * 0.98, cx + 4, h * 0.04, 9);
  for (let i = 0; i < 9; i++) {
    const y = h * (0.85 - i * 0.085), s = i % 2 ? 1 : -1, len = w * (0.32 - i * 0.018);
    shoot(cx + 2, y, cx + s * len, y - h * 0.08, 6.5);
  }
}, { repeat: false }));

// Sagebrush: a fan of narrow silvery leaves.
export const sageTexture = () => memo('sage', () => canvasTexture(128, 128, (ctx, w, h) => {
  ctx.clearRect(0, 0, w, h);
  const rnd = mulberry32(61);
  for (let i = 0; i < 34; i++) {
    const a = -Math.PI / 2 + (rnd() - 0.5) * 2.2, l = h * (0.35 + rnd() * 0.55);
    const x0 = w / 2 + (rnd() - 0.5) * 10, y0 = h;
    const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l;
    const v = 190 + rnd() * 65;
    ctx.strokeStyle = `rgb(${v},${v},${v * 0.93})`;
    ctx.lineWidth = 2.2 + rnd() * 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + (rnd() - 0.5) * 12, (y0 + y1) / 2, x1, y1); ctx.stroke();
  }
}, { repeat: false }));

// Sand on the ledge: fine grain, a few darker grits, faint wind ripples.
export const sandDetail = () => memo('sandDetail', () => {
  const n = makeNoise2D(29), rnd = mulberry32(29);
  const map = canvasTexture(256, 256, (ctx, w, h) => {
    const img = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const k = (y * w + x) * 4;
      const t = fbm(n, x / 22, y / 22, 3) * 0.5 + 0.5;
      const v = 218 + t * 28 + (rnd() - 0.5) * 14;
      img.data[k] = v; img.data[k + 1] = v - 3; img.data[k + 2] = v - 9; img.data[k + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    for (let i = 0; i < 900; i++) {
      const x = rnd() * w, y = rnd() * h, r = 0.6 + rnd() * 1.4;
      ctx.fillStyle = rnd() < 0.7 ? `rgba(120,70,45,${0.2 + rnd() * 0.3})` : `rgba(255,245,230,${0.3 + rnd() * 0.3})`;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
  }, { repeat: true });
  // ripples run across the wind: a gentle sine broken up by noise
  const normal = normalFromHeight(128, (u, v) => 0.3 * Math.sin((v * 6 + 0.5 * n(u * 3, v * 3)) * Math.PI * 2) + 0.12 * n(u * 40, v * 40), 1.2);
  return { map, normal };
});

// A gnarled desert juniper, 1 unit tall at the origin: a twisting trunk that
// forks low, and sprig positions clustered at the branch ends (for the caller
// to fill with sprig cards). Returns { wood: BufferGeometry, sprigs: [{ p, out, size }] }.
export function juniper(seed = 1) {
  const rnd = mulberry32(seed * 4049);
  const tubes = [], sprigs = [];
  const v = (x, y, z) => new THREE.Vector3(x, y, z);
  const limb = (from, dir, len, r0, depth) => {
    const pts = [from.clone()];
    const d = dir.clone().normalize();
    let p = from.clone();
    for (let i = 1; i <= 4; i++) {
      d.x += (rnd() - 0.5) * 0.7; d.z += (rnd() - 0.5) * 0.7; d.y += 0.15; d.normalize();
      p = p.clone().addScaledVector(d, len / 4);
      pts.push(p);
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    tubes.push(taperedTube(curve, 10, 6, (t) => r0 * (1 - t * 0.65)));
    if (depth < 2) {
      const forks = depth === 0 ? 3 : 2;
      for (let f = 0; f < forks; f++) {
        const t = 0.45 + rnd() * 0.5, at = curve.getPointAt(t);
        const a = rnd() * Math.PI * 2;
        limb(at, v(Math.cos(a), 0.6 + rnd() * 0.6, Math.sin(a)), len * (0.55 + rnd() * 0.2), r0 * 0.6, depth + 1);
      }
    }
    // foliage: dense clumps along the outer part of each limb
    if (depth >= 1) {
      const n = depth === 1 ? 50 : 85;
      for (let k = 0; k < n; k++) {
        const t = 0.35 + rnd() * 0.65, at = curve.getPointAt(t);
        const off = v((rnd() - 0.5), (rnd() - 0.3) * 0.8, (rnd() - 0.5)).multiplyScalar(0.2);
        const p = at.add(off);
        sprigs.push({ p, out: v(p.x + (rnd() - 0.5) * 0.4, Math.max(0.1, p.y - 0.3) + (rnd() - 0.3) * 0.6, p.z + (rnd() - 0.5) * 0.4).normalize(), size: 0.1 + rnd() * 0.08, w: 0.75 });
      }
    }
  };
  limb(v(0, 0, 0), v((rnd() - 0.5) * 0.5, 1, (rnd() - 0.5) * 0.5), 0.55, 0.06, 0);
  const merged = tubes.length > 1 ? mergeTubes(tubes) : tubes[0];
  return { wood: merged, sprigs };
}

function mergeTubes(list) {
  const pos = [], nor = [], uv = [], idx = [];
  let off = 0;
  for (const g of list) {
    pos.push(...g.attributes.position.array);
    nor.push(...g.attributes.normal.array);
    uv.push(...g.attributes.uv.array);
    for (const i of g.index.array) idx.push(i + off);
    off += g.attributes.position.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

// Many foliage cards (sprigs, sage leaves) in one draw: each { p, out, size, color },
// the card's base at p, leaning along `out`.
export function foliageCards(texture, list, { roughness = 0.85, sway = null } = {}) {
  const mat = new THREE.MeshStandardMaterial({ map: texture, alphaTest: 0.45, side: THREE.DoubleSide, roughness, metalness: 0 });
  if (sway) addSway(mat, sway);
  const im = new THREE.InstancedMesh(leafGeometry(), mat, list.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), s = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0), axis = new THREE.Vector3();
  const rnd = mulberry32(list.length);
  list.forEach((c, i) => {
    q.setFromUnitVectors(up, c.out);
    q2.setFromAxisAngle(axis.set(0, 1, 0), rnd() * 6.28);
    q.multiply(q2);
    s.set(c.size * (c.w || 0.6), c.size, c.size);
    m4.compose(c.p, q, s);
    im.setMatrixAt(i, m4);
    im.setColorAt(i, c.color);
  });
  im.castShadow = true;
  im.receiveShadow = true;
  im.userData.noAO = true;
  return im;
}

// ------------------------------------------------------------------ wind
// One clock for every outdoor plant; the place's update() sets it each frame.
export const windTime = { value: 0 };

// Bends a material's geometry in the wind: nothing at its base (local y = 0),
// more toward the top. Neighbouring plants move nearly together, and slow gusts
// roll across the place. `amp` is in the geometry's own units.
export function addSway(material, { amp = 0.1, freq = 1.3, bend = 2 } = {}) {
  const f = (x) => x.toFixed(3);
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWindT = windTime;
    shader.vertexShader = 'uniform float uWindT;\n' + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      {
        vec3 root = vec3(0.0);
        #ifdef USE_INSTANCING
          root = instanceMatrix[3].xyz;
        #endif
        root = (modelMatrix * vec4(root, 1.0)).xyz;
        float w = pow(clamp(position.y, 0.0, 1.5), ${f(bend)});
        float ph = root.x * 0.35 + root.z * 0.27;
        float gust = 0.55 + 0.45 * sin(uWindT * 0.31 - root.x * 0.045 + root.z * 0.02);
        float s = sin(uWindT * ${f(freq)} + ph) * 0.7 + sin(uWindT * ${f(freq * 2.3)} + ph * 1.7) * 0.3;
        transformed.x += s * gust * w * ${f(amp)};
        transformed.z += cos(uWindT * ${f(freq * 0.8)} + ph) * gust * w * ${f(amp * 0.45)};
      }`);
  };
  material.customProgramCacheKey = () => `sway:${amp}:${freq}:${bend}`;
  return material;
}
