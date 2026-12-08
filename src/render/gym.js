// The indoor gym: faceted plywood wall, tall daylight, glulam beams, a glass
// roof, mats, a few plants. Calm, believable, no signage.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTexture } from './geom.js';
import { mulberry32 } from '../core/util.js';

const WOOD = '#b48a62';
const WOOD_DARK = '#8f6c4b';
const TONES = ['#d2c5b0', '#dbd0bd', '#a9b0ae', '#beb5a8'];

function noiseFill(ctx, w, h, base, amp, n = 9000, seed = 1) {
  const rnd = mulberry32(seed);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) {
    const v = rnd() < 0.5 ? 0 : 255;
    ctx.fillStyle = `rgba(${v},${v},${v},${rnd() * amp})`;
    const s = 1 + rnd() * 2;
    ctx.fillRect(rnd() * w, rnd() * h, s, s);
  }
}

export function buildGym(wall) {
  const group = new THREE.Group();
  group.name = 'gym';
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...o });
  const add = (geo, mat, x = 0, y = 0, z = 0, { cast = false, receive = true } = {}) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = receive;
    group.add(m);
    return m;
  };

  // ------------------------------------------------ climbing wall
  const wallTex = canvasTexture(512, 512, (ctx, w, h) => {
    noiseFill(ctx, w, h, '#ffffff', 0.05, 14000, 3);
    // t-nut grid, staggered, every ~20cm
    for (let j = 0; j < 8; j++) {
      for (let i = 0; i < 8; i++) {
        const x = (i + (j % 2) * 0.5 + 0.25) * (w / 8), y = (j + 0.5) * (h / 8);
        ctx.fillStyle = 'rgba(95,88,80,0.55)';
        ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.25)';
        ctx.beginPath(); ctx.arc(x + 0.8, y + 1, 1.2, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.fillStyle = 'rgba(70,60,50,0.12)';
    ctx.fillRect(0, 0, w, 1.5);
    ctx.fillRect(0, 0, 1.5, h);
  }, { repeat: true });
  {
    const pos = [], nor = [], col = [], uv = [];
    const c = new THREE.Color();
    for (const t of wall.tris) {
      let { p, q, r } = t;
      const cz = (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
      if (cz < 0) [q, r] = [r, q];
      c.set(TONES[t.tone]);
      for (const v of [p, q, r]) {
        pos.push(v.x, v.y, v.z);
        nor.push(t.n.x, t.n.y, t.n.z);
        col.push(c.r, c.g, c.b);
        uv.push(v.x / 1.6, v.y / 1.6);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    add(g, std({ vertexColors: true, map: wallTex, roughness: 0.93 }));
    // cap board along the top edge
    const topZ = wall.z(0, wall.top - 0.01);
    add(new THREE.BoxGeometry(22.4, 0.12, topZ + 1.2), std({ color: WOOD }), 0, wall.top + 0.06, (topZ - 1.2) / 2 + 0.02);
    // wall above the climbing surface up to the roof
    add(new THREE.PlaneGeometry(22.4, 4.4), std({ color: '#e5ded3' }), 0, wall.top + 2.2, -1.0);
  }

  // ------------------------------------------------ floor & mats
  const floorTex = canvasTexture(1024, 1024, (ctx, w, h) => {
    const rnd = mulberry32(5);
    ctx.fillStyle = '#cbc3b8';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) {
      const x = rnd() * w, y = rnd() * h, r = 60 + rnd() * 200;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      const v = rnd() < 0.5 ? '150,140,128' : '230,225,218';
      g.addColorStop(0, `rgba(${v},0.10)`);
      g.addColorStop(1, `rgba(${v},0)`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
    for (let i = 0; i < 20000; i++) {
      const v = rnd() < 0.5 ? 90 : 245;
      ctx.fillStyle = `rgba(${v},${v - 4},${v - 8},${rnd() * 0.12})`;
      ctx.fillRect(rnd() * w, rnd() * h, 1.5, 1.5);
    }
    ctx.strokeStyle = 'rgba(80,70,60,0.18)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, w, h);
  }, { repeat: true });
  floorTex.repeat.set(6, 5);
  const floor = add(new THREE.PlaneGeometry(26, 22), std({ map: floorTex, roughness: 0.88 }), 0, 0, 9);
  floor.rotation.x = -Math.PI / 2;

  const matMat = std({ color: '#4e5863', roughness: 0.97 });
  const matTop = std({ color: '#535e69', roughness: 0.97 });
  for (let i = 0; i < 6; i++) {
    const w = 3.64;
    const x = -10.9 + w / 2 + i * w + 0.01;
    const m = add(new RoundedBoxGeometry(w - 0.04, 0.3, 2.3, 3, 0.06), i % 2 ? matTop : matMat, x, 0.15, 1.2, { receive: true });
    m.receiveShadow = true;
  }

  // ------------------------------------------------ side walls
  const plaster = std({ color: '#e6dfd4', roughness: 0.95 });
  // left: tall windows
  const glassTex = canvasTexture(512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, h, 0, 0);
    g.addColorStop(0, '#e8ebe4'); g.addColorStop(0.35, '#f1f2ee'); g.addColorStop(1, '#e3eaee');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // soft tree silhouettes outside
    const rnd = mulberry32(9);
    for (let i = 0; i < 26; i++) {
      const x = rnd() * w, hh = h * (0.18 + rnd() * 0.3), ww = 20 + rnd() * 40;
      ctx.fillStyle = `rgba(${140 + rnd() * 20},${150 + rnd() * 20},${130 + rnd() * 10},0.35)`;
      ctx.beginPath(); ctx.moveTo(x, h - hh); ctx.lineTo(x - ww, h); ctx.lineTo(x + ww, h); ctx.fill();
    }
  });
  const glass = new THREE.MeshBasicMaterial({ map: glassTex });
  const leftGlass = add(new THREE.PlaneGeometry(18, 9.2), glass, -11.05, 1.1 + 4.6, 8);
  leftGlass.rotation.y = Math.PI / 2;
  add(new THREE.BoxGeometry(0.4, 1.1, 18.4), plaster, -11.2, 0.55, 8);
  const steel = std({ color: '#55534f', roughness: 0.7, metalness: 0.1 });
  for (let z = -1; z <= 17.01; z += 2.25) add(new THREE.BoxGeometry(0.08, 9.2, 0.07), steel, -10.98, 5.7, z);
  for (const y of [1.12, 4.2, 7.25, 10.25]) add(new THREE.BoxGeometry(0.08, 0.07, 18.2), steel, -10.98, y, 8);
  // right: vertical wood slats
  const slatTex = canvasTexture(512, 128, (ctx, w, h) => {
    const rnd = mulberry32(12);
    for (let i = 0; i < 32; i++) {
      const v = 0.88 + rnd() * 0.18;
      ctx.fillStyle = `rgb(${180 * v},${140 * v},${100 * v})`;
      ctx.fillRect(i * 16, 0, 14, h);
      ctx.fillStyle = 'rgba(40,30,20,0.55)';
      ctx.fillRect(i * 16 + 14, 0, 2, h);
    }
  }, { repeat: true });
  slatTex.repeat.set(5, 1);
  const right = add(new THREE.PlaneGeometry(18, 10.2), std({ map: slatTex, roughness: 0.85 }), 11.0, 5.1, 8);
  right.rotation.y = -Math.PI / 2;
  // back wall (behind the camera)
  const back = add(new THREE.PlaneGeometry(22.4, 10.2), plaster, 0, 5.1, 18.5);
  back.rotation.y = Math.PI;

  // ------------------------------------------------ roof: glass between glulam rafters
  const eaveY = 10.25, ridgeY = 13.6, z0 = -1.05, z1 = 18.5, zr = 8.7;
  const sky = new THREE.MeshBasicMaterial({ color: '#f2f3ef', side: THREE.DoubleSide });
  const slope = (za, zb, ya, yb) => {
    const len = Math.hypot(zb - za, yb - ya);
    const g = new THREE.PlaneGeometry(22.4, len);
    const m = add(g, sky, 0, (ya + yb) / 2, (za + zb) / 2);
    m.rotation.x = Math.PI / 2 - Math.atan2(yb - ya, zb - za);
    m.receiveShadow = false;
    return { len, ang: Math.atan2(yb - ya, zb - za) };
  };
  const s1 = slope(z0, zr, eaveY, ridgeY);
  const s2 = slope(z1, zr, eaveY, ridgeY);
  const wood = std({ color: WOOD, roughness: 0.78 });
  const woodDark = std({ color: WOOD_DARK, roughness: 0.8 });
  for (let x = -11; x <= 11.01; x += 2.2) {
    for (const [za, ang, len] of [[z0, s1.ang, s1.len], [z1, s2.ang, s2.len]]) {
      const zb = zr;
      const m = add(new THREE.BoxGeometry(0.18, 0.42, len), wood, x, (eaveY + ridgeY) / 2 - 0.22, (za + zb) / 2);
      m.rotation.x = -ang;
    }
    // collar tie
    add(new THREE.BoxGeometry(0.16, 0.3, z1 - z0 - 0.4), woodDark, x, eaveY - 0.1, (z0 + z1) / 2);
  }
  for (let k = 1; k < 5; k++) {
    const f = k / 5;
    for (const [za, ya] of [[z0, eaveY], [z1, eaveY]]) {
      add(new THREE.BoxGeometry(22.4, 0.12, 0.14), wood, 0, ya + (ridgeY - ya) * f - 0.12, za + (zr - za) * f);
    }
  }
  add(new THREE.BoxGeometry(22.4, 0.36, 0.26), wood, 0, ridgeY - 0.35, zr);
  // gables
  const gableShape = new THREE.Shape();
  gableShape.moveTo(z0, eaveY); gableShape.lineTo(zr, ridgeY); gableShape.lineTo(z1, eaveY); gableShape.lineTo(z0, eaveY);
  const gGeo = new THREE.ShapeGeometry(gableShape);
  const gL = add(gGeo, new THREE.MeshBasicMaterial({ color: '#eef0ec', side: THREE.DoubleSide }), -11.05, 0, 0); gL.rotation.y = -Math.PI / 2;
  const gR = add(gGeo, std({ color: '#e6dfd4', roughness: 0.95, side: THREE.DoubleSide }), 11.05, 0, 0); gR.rotation.y = -Math.PI / 2;

  // ------------------------------------------------ furniture, plants, quiet details
  const planter = (x, z, s = 1) => {
    add(new RoundedBoxGeometry(1.0 * s, 0.55, 1.0 * s, 2, 0.03), wood, x, 0.275, z, { cast: true });
    add(new THREE.BoxGeometry(0.92 * s, 0.04, 0.92 * s), std({ color: '#5e5446' }), x, 0.54, z);
    add(new THREE.CylinderGeometry(0.04, 0.06, 1.9, 7), std({ color: '#6d5a45' }), x, 1.45, z, { cast: true });
    const rnd = mulberry32(Math.floor(x * 100 + z));
    const leaf = [std({ color: '#7f8f61', flatShading: true }), std({ color: '#6c7b52', flatShading: true }), std({ color: '#91a073', flatShading: true })];
    for (let i = 0; i < 7; i++) {
      const r = 0.35 + rnd() * 0.3;
      const m = add(new THREE.IcosahedronGeometry(r, 1), leaf[i % 3], x + (rnd() - 0.5) * 0.9, 2.1 + rnd() * 1.3, z + (rnd() - 0.5) * 0.9, { cast: true });
      m.scale.y = 0.85;
    }
  };
  planter(-10.1, 4.2);
  planter(-10.1, 9.5, 1.1);
  planter(10.1, 3.4);
  const bench = (x, z, rot = 0) => {
    const b = add(new RoundedBoxGeometry(2.2, 0.12, 0.55, 2, 0.03), wood, x, 0.45, z, { cast: true });
    b.rotation.y = rot;
    for (const dx of [-0.9, 0.9]) {
      const l = add(new THREE.BoxGeometry(0.08, 0.4, 0.45), woodDark, x + Math.cos(rot) * dx, 0.2, z - Math.sin(rot) * dx);
      l.rotation.y = rot;
    }
  };
  bench(8.4, 5.2);
  bench(-7.8, 7.4);
  // framed print with the mountain mark
  const printTex = canvasTexture(256, 320, (ctx, w, h) => {
    ctx.fillStyle = '#ece6db'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#5b5752'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(70, 190); ctx.lineTo(118, 128); ctx.lineTo(140, 156); ctx.lineTo(158, 134); ctx.lineTo(190, 190); ctx.stroke();
  });
  const frame = add(new THREE.BoxGeometry(0.06, 1.7, 1.35), std({ color: '#3d3833' }), 10.95, 3.4, 7.2);
  const print = add(new THREE.PlaneGeometry(1.2, 1.55), std({ map: printTex, roughness: 0.9 }), 10.91, 3.4, 7.2);
  print.rotation.y = -Math.PI / 2;
  frame.receiveShadow = true;
  // pendant lamps
  for (const [x, z] of [[-6, 6], [0, 7], [6, 6]]) {
    add(new THREE.CylinderGeometry(0.006, 0.006, 1.8, 4), steel, x, eaveY - 1.1, z);
    add(new THREE.CylinderGeometry(0.12, 0.2, 0.22, 16, 1, true), std({ color: '#2f2f30', side: THREE.DoubleSide }), x, eaveY - 2.0, z);
  }

  // ------------------------------------------------ dust motes drifting in the light
  const N = 220;
  const dpos = new Float32Array(N * 3);
  const rnd = mulberry32(77);
  for (let i = 0; i < N; i++) { dpos[i * 3] = -10 + rnd() * 20; dpos[i * 3 + 1] = rnd() * 9; dpos[i * 3 + 2] = 0.5 + rnd() * 6; }
  const dgeo = new THREE.BufferGeometry();
  dgeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
  const dust = new THREE.Points(dgeo, new THREE.PointsMaterial({ color: '#fffaf0', size: 0.018, transparent: true, opacity: 0.45, depthWrite: false }));
  group.add(dust);

  mergeStatic(group);

  function update(dt, t) {
    for (let i = 0; i < N; i++) {
      dpos[i * 3] += Math.sin(t * 0.13 + i) * 0.012 * dt;
      dpos[i * 3 + 1] += (Math.sin(t * 0.07 + i * 1.7) * 0.02 - 0.006) * dt;
      if (dpos[i * 3 + 1] < 0.2) dpos[i * 3 + 1] = 9;
    }
    dgeo.attributes.position.needsUpdate = true;
  }

  return {
    group,
    update,
    env: {
      background: '#e8e3db',
      fog: { color: '#e7e2da', near: 20, far: 70 },
      hemi: { sky: '#f4f1ea', ground: '#b9a78e', intensity: 0.95 },
      sun: { color: '#fff2de', intensity: 2.3, dir: new THREE.Vector3(-0.42, 0.78, 0.48).normalize() },
      envIntensity: 0.38,
      exposure: 1.0,
    },
  };
}

// Fewer draw calls: merge static meshes that share a material and shadow flags.
function mergeStatic(group) {
  const buckets = new Map();
  for (const m of [...group.children]) {
    if (!m.isMesh || m.isInstancedMesh) continue;
    const key = m.material.uuid + (m.castShadow ? 'c' : '') + (m.receiveShadow ? 'r' : '');
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(m);
  }
  for (const list of buckets.values()) {
    if (list.length < 2) continue;
    const geos = list.map((m) => {
      m.updateMatrix();
      let g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      g.applyMatrix4(m.matrix);
      for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
      return g;
    });
    const names = Object.keys(geos[0].attributes).sort().join();
    if (!geos.every((g) => Object.keys(g.attributes).sort().join() === names)) continue;
    const merged = mergeGeometries(geos, false);
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, list[0].material);
    mesh.castShadow = list[0].castShadow;
    mesh.receiveShadow = list[0].receiveShadow;
    for (const m of list) group.remove(m);
    group.add(mesh);
  }
}

// Auto-belay unit at the top of a route.
export function buildAutoBelay(x, y, z) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.42, 0.22, 2, 0.04), new THREE.MeshStandardMaterial({ color: '#4c4d4f', roughness: 0.6 }));
  body.castShadow = true;
  g.add(body);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 0.02), new THREE.MeshStandardMaterial({ color: '#77797a', roughness: 0.6 }));
  plate.position.z = -0.12;
  g.add(plate);
  g.position.set(x, y, z + 0.13);
  return g;
}
