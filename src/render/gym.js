// The indoor gym, built the way an architect would draw it: a tall timber
// hall, a glazed roof slope washing daylight down the climbing wall, a window
// wall onto trees, polished concrete, a few plants and benches. No signage.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTexture, gritNormal, softNormal, weaveNormal, wood as woodTex, concrete } from './textures.js';
import { mulberry32 } from '../core/util.js';

// Wall panel tones: a quiet canvas for the holds.
const TONES = ['#d8d2c8', '#cbc3b6', '#a7abaa', '#b9b2a8'];

export const ROOM = { x0: -11, x1: 11, z0: -1.05, z1: 18.5, eave: 10.25, ridge: 13.6, ridgeZ: 6.4 };

// Box with UVs laid out in metres, wood grain running along its longest side.
function box(w, h, d, scale = 1.2) {
  const g = new THREE.BoxGeometry(w, h, d);
  const p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv;
  const dims = [w, h, d];
  const long = dims.indexOf(Math.max(w, h, d));
  for (let i = 0; i < p.count; i++) {
    const c = [p.getX(i), p.getY(i), p.getZ(i)];
    const nn = [Math.abs(n.getX(i)), Math.abs(n.getY(i)), Math.abs(n.getZ(i))];
    const face = nn.indexOf(Math.max(...nn));
    const axes = [0, 1, 2].filter((a) => a !== face);
    const along = axes.includes(long) ? long : axes[1];
    const across = axes.find((a) => a !== along);
    uv.setXY(i, c[across] / scale + face * 0.37, c[along] / scale);
  }
  return g;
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
  const R = ROOM;
  const W = R.x1 - R.x0, D = R.z1 - R.z0, cx = 0, cz = (R.z0 + R.z1) / 2;

  // ------------------------------------------------ materials
  const ash = woodTex('ash'), oak = woodTex('oak');
  const timber = std({ map: ash.map, normalMap: ash.normalMap, normalScale: new THREE.Vector2(0.35, 0.35), roughness: 0.72 });
  const timberDark = std({ map: oak.map, normalMap: oak.normalMap, normalScale: new THREE.Vector2(0.35, 0.35), roughness: 0.75 });
  const plasterN = softNormal(3, 0.5);
  plasterN.repeat.set(0.5, 0.5);
  const plaster = std({ color: '#e9e3d9', roughness: 0.96, normalMap: plasterN, normalScale: new THREE.Vector2(0.25, 0.25) });
  const steel = std({ color: '#4d4b48', roughness: 0.62, metalness: 0.25 });
  const charcoal = std({ color: '#3b3a39', roughness: 0.8 });

  // ------------------------------------------------ climbing wall
  // textured paint over plywood, a faint t-nut grid, a little wear
  const wallTex = canvasTexture(512, 512, (ctx, w, h) => {
    const rnd = mulberry32(3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 16000; i++) {
      const v = rnd() < 0.5 ? 0 : 255;
      ctx.fillStyle = `rgba(${v},${v},${v},${rnd() * 0.035})`;
      const s = 1 + rnd() * 1.6;
      ctx.fillRect(rnd() * w, rnd() * h, s, s);
    }
    for (let j = 0; j < 8; j++) {
      for (let i = 0; i < 8; i++) {
        const x = (i + (j % 2) * 0.5 + 0.25) * (w / 8), y = (j + 0.5) * (h / 8);
        ctx.fillStyle = 'rgba(82,76,69,0.5)';
        ctx.beginPath(); ctx.arc(x, y, 1.55, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.beginPath(); ctx.arc(x + 0.5, y + 0.9, 0.9, 0, Math.PI * 2); ctx.fill();
      }
    }
  }, { repeat: true });
  const wallGrit = gritNormal(1, 1.4);
  {
    const pos = [], nor = [], col = [], uv = [], edges = [];
    const c = new THREE.Color();
    for (const t of wall.tris) {
      let { p, q, r } = t;
      const winding = (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
      if (winding < 0) [q, r] = [r, q];
      c.set(TONES[t.tone]);
      for (const v of [p, q, r]) {
        pos.push(v.x, v.y, v.z);
        nor.push(t.n.x, t.n.y, t.n.z);
        // the wall brightens gently toward the skylight
        const k = 0.94 + 0.08 * (v.y / wall.top);
        col.push(c.r * k, c.g * k, c.b * k);
        uv.push(v.x / 1.6, v.y / 1.6);
      }
      for (const [a, b] of [[p, q], [q, r], [r, p]]) edges.push(a.x, a.y, a.z + 0.002, b.x, b.y, b.z + 0.002);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    const wallMat = std({ vertexColors: true, map: wallTex, normalMap: wallGrit, normalScale: new THREE.Vector2(0.14, 0.14), roughness: 0.94 });
    wallGrit.repeat.set(2.5, 2.5);
    const wm = add(g, wallMat);
    wm.name = 'wall';
    // panel seams
    const eg = new THREE.BufferGeometry();
    eg.setAttribute('position', new THREE.Float32BufferAttribute(edges, 3));
    const seams = new THREE.LineSegments(eg, new THREE.LineBasicMaterial({ color: '#7d766b', transparent: true, opacity: 0.38 }));
    group.add(seams);
    // timber cap along the top edge, plaster above it up to the eave
    const topZ = wall.z(0, wall.top - 0.01);
    add(box(W + 0.4, 0.14, topZ + 1.25), timber, 0, wall.top + 0.07, (topZ - 1.2) / 2 + 0.02);
    add(new THREE.PlaneGeometry(W + 0.4, R.eave - wall.top + 0.4), plaster, 0, (R.eave + wall.top) / 2 + 0.2, R.z0 + 0.03);
  }

  // ------------------------------------------------ floor & mats
  const floorTex = concrete(11, [203, 197, 188]);
  const floorMat = std({ map: floorTex, roughness: 0.55, normalMap: softNormal(8, 0.35), normalScale: new THREE.Vector2(0.12, 0.12), envMapIntensity: 0.7 });
  floorTex.repeat.set(7, 6);
  floorMat.normalMap.repeat.set(5, 4);
  const floor = add(new THREE.PlaneGeometry(W + 4, D + 4), floorMat, cx, 0, cz);
  floor.rotation.x = -Math.PI / 2;
  // saw-cut joints in the slab
  {
    const pts = [];
    for (let x = R.x0 + 3.66; x < R.x1; x += 3.66) pts.push(x, 0.002, 2.6, x, 0.002, R.z1);
    for (let z = 6.6; z < R.z1; z += 4) pts.push(R.x0, 0.002, z, R.x1, 0.002, z);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    group.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#8e877c', transparent: true, opacity: 0.45 })));
  }
  // crash matting: thick vinyl pads on a low timber plinth
  const matN = softNormal(5, 0.9);
  const matMat = std({ color: '#5b6166', roughness: 0.86, normalMap: matN, normalScale: new THREE.Vector2(0.35, 0.35) });
  const matMat2 = std({ color: '#62686c', roughness: 0.86, normalMap: matN, normalScale: new THREE.Vector2(0.35, 0.35) });
  const padW = W / 6;
  for (let i = 0; i < 6; i++) {
    const x = R.x0 + padW / 2 + i * padW;
    add(new RoundedBoxGeometry(padW - 0.025, 0.32, 2.5, 4, 0.045), i % 2 ? matMat2 : matMat, x, 0.17, 1.27, { cast: true });
  }
  add(box(W, 0.14, 0.06), timber, 0, 0.07, 2.56);

  // ------------------------------------------------ left: window wall onto trees
  const viewTex = canvasTexture(1024, 512, (ctx, w, h) => {
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#dfe7ea'); sky.addColorStop(0.55, '#f0efe8'); sky.addColorStop(1, '#e4e3d6');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    const rnd = mulberry32(9);
    // out-of-focus foliage: many soft discs, further rows paler
    for (let layer = 0; layer < 3; layer++) {
      const n = 90 + layer * 50;
      for (let i = 0; i < n; i++) {
        const x = rnd() * w, base = h * (0.42 + layer * 0.16), y = base + rnd() * h * 0.5 - Math.sin(x * 0.012 + layer) * h * 0.08;
        const r = 26 + rnd() * 46;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        const tone = [[178, 184, 170], [156, 166, 146], [134, 146, 124]][layer];
        const a = 0.22 + rnd() * 0.18;
        g.addColorStop(0, `rgba(${tone[0] + rnd() * 14},${tone[1] + rnd() * 14},${tone[2]},${a})`);
        g.addColorStop(1, `rgba(${tone[0]},${tone[1]},${tone[2]},0)`);
        ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
    }
  });
  const daylight = (map, gain) => {
    const m = new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide });
    m.color.setScalar(gain);
    return m;
  };
  const glazingL = add(new THREE.PlaneGeometry(D, R.eave - 0.9), daylight(viewTex, 1.9), R.x0 - 0.08, 0.9 + (R.eave - 0.9) / 2, cz, { receive: false });
  glazingL.rotation.y = Math.PI / 2;
  add(box(0.5, 0.9, D), plaster, R.x0 - 0.2, 0.45, cz);
  add(box(0.42, 0.05, D), timber, R.x0 - 0.02, 0.925, cz);
  // glulam posts carry the roof; slim steel transoms between them
  const bay = 2.2;
  for (let z = R.z0 + 0.25; z <= R.z1 + 0.01; z += bay * 2) add(box(0.22, R.eave, 0.34), timber, R.x0 + 0.1, R.eave / 2, z, { cast: false });
  for (let z = R.z0 + 0.25 + bay; z <= R.z1; z += bay * 2) add(box(0.05, R.eave - 0.9, 0.06), steel, R.x0 + 0.02, 0.9 + (R.eave - 0.9) / 2, z);
  for (const y of [3.9, 6.9]) add(box(0.05, 0.06, D), steel, R.x0 + 0.02, y, cz);

  // ------------------------------------------------ right: plaster with a slatted oak panel
  const rightWall = add(new THREE.PlaneGeometry(D, R.eave), plaster, R.x1, R.eave / 2, cz);
  rightWall.rotation.y = -Math.PI / 2;
  add(box(0.04, 3.2, 12.4), charcoal, R.x1 - 0.02, 2.1, 9.2);
  for (let z = 3.05; z <= 15.36; z += 0.11) add(box(0.045, 3.2, 0.06), timberDark, R.x1 - 0.06, 2.1, z);
  add(box(0.09, 0.06, 12.5), timberDark, R.x1 - 0.05, 3.73, 9.2);
  // ------------------------------------------------ back: plaster with clerestory glazing
  const back = add(new THREE.PlaneGeometry(W, R.eave), plaster, 0, R.eave / 2, R.z1);
  back.rotation.y = Math.PI;
  const clere = add(new THREE.PlaneGeometry(W - 3, 3.6), daylight(viewTex, 1.7), 0, 7.2, R.z1 - 0.05, { receive: false });
  clere.rotation.y = Math.PI;
  for (let x = R.x0 + 1.5; x <= R.x1 - 1.4; x += 3.8) add(box(0.06, 3.6, 0.06), steel, x, 7.2, R.z1 - 0.08);

  // ------------------------------------------------ roof
  // The slope over the climbing wall is glazed; the long slope behind is a
  // timber ceiling that sends warm light back into the room.
  const skyMat = new THREE.MeshBasicMaterial({ color: '#f3f5f4', side: THREE.DoubleSide });
  skyMat.color.multiplyScalar(2.6);
  const ceilingMat = std({ map: ash.map, color: '#f1e6d6', roughness: 0.8, side: THREE.DoubleSide });
  const slope = (za, zb, mat) => {
    const len = Math.hypot(zb - za, R.ridge - R.eave);
    const ang = Math.atan2(R.ridge - R.eave, zb - za);
    const g = new THREE.PlaneGeometry(W + 0.4, len);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i) * len / 1.2, uv.getX(i) * W / 1.2);
    const m = add(g, mat, 0, (R.eave + R.ridge) / 2, (za + zb) / 2, { receive: false });
    m.rotation.x = Math.PI / 2 - ang;
    return { len, ang };
  };
  const s1 = slope(R.z0, R.ridgeZ, skyMat);
  const s2 = slope(R.z1, R.ridgeZ, ceilingMat);
  for (let x = R.x0; x <= R.x1 + 0.01; x += bay) {
    for (const [za, s] of [[R.z0, s1], [R.z1, s2]]) {
      const m = add(box(0.16, 0.46, s.len), timber, x, (R.eave + R.ridge) / 2 - 0.24, (za + R.ridgeZ) / 2);
      m.rotation.x = -s.ang;
    }
  }
  // tie beams at every other frame, steel rods between
  for (let x = R.x0 + bay; x < R.x1; x += bay * 2) add(box(0.14, 0.32, D - 0.2), timber, x, R.eave - 0.05, cz);
  // glazing bars on the skylight slope, purlins under the ceiling
  for (let k = 1; k < 5; k++) {
    const f = k / 5;
    add(box(W, 0.05, 0.06), steel, 0, R.eave + (R.ridge - R.eave) * f - 0.03, R.z0 + (R.ridgeZ - R.z0) * f);
  }
  for (let k = 1; k < 6; k++) {
    const f = k / 6;
    add(box(W, 0.12, 0.14), timber, 0, R.eave + (R.ridge - R.eave) * f - 0.12, R.z1 + (R.ridgeZ - R.z1) * f);
  }
  add(box(W, 0.4, 0.22), timber, 0, R.ridge - 0.34, R.ridgeZ);
  add(box(W, 0.3, 0.2), timber, 0, R.eave - 0.02, R.z0 + 0.12);
  // gables: glazed on the window side, plaster on the other
  const gable = new THREE.Shape();
  gable.moveTo(R.z0, R.eave); gable.lineTo(R.ridgeZ, R.ridge); gable.lineTo(R.z1, R.eave); gable.lineTo(R.z0, R.eave);
  const gGeo = new THREE.ShapeGeometry(gable);
  const gL = add(gGeo, skyMat, R.x0 - 0.06, 0, 0, { receive: false }); gL.rotation.y = -Math.PI / 2;
  const gR = add(gGeo, std({ color: '#e9e3d9', roughness: 0.96, side: THREE.DoubleSide }), R.x1 + 0.02, 0, 0); gR.rotation.y = -Math.PI / 2;

  // ------------------------------------------------ furniture, plants, quiet details
  const cushion = std({ color: '#565a5c', roughness: 0.95, normalMap: weaveNormal(1), normalScale: new THREE.Vector2(0.4, 0.4) });
  cushion.normalMap.repeat.set(6, 3);
  const bench = (x, z, len = 2.4, rot = 0) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z); g.rotation.y = rot;
    group.add(g);
    const put = (geo, mat, px, py, pz, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(px, py, pz); m.castShadow = cast; m.receiveShadow = true; g.add(m); };
    put(box(len, 0.36, 0.6), timber, 0, 0.18, 0);
    put(new RoundedBoxGeometry(len - 0.06, 0.09, 0.54, 3, 0.03), cushion, 0, 0.405, 0);
    g.updateMatrixWorld(true);
    for (const m of [...g.children]) { m.applyMatrix4(g.matrix); group.add(m); }
    group.remove(g);
  };
  bench(-7.6, 6.6, 3.0);
  bench(7.4, 6.2, 2.4);
  bench(-9.6, 12.5, 2.4, Math.PI / 2);

  // planters with slender indoor trees
  const leafMats = ['#7d8a66', '#6c7a58', '#8b9773'].map((c) => std({ color: c, roughness: 0.85 }));
  const soil = std({ color: '#4f463a', roughness: 1 });
  const bark = std({ color: '#75634f', roughness: 0.95 });
  const planter = (x, z, s = 1, seed = 1) => {
    add(box(1.0 * s, 0.6, 1.0 * s), timber, x, 0.3, z, { cast: true });
    add(new THREE.BoxGeometry(0.9 * s, 0.03, 0.9 * s), soil, x, 0.595, z);
    const rnd = mulberry32(seed * 977);
    const H = 3.1 + rnd() * 1.2;
    const lean = (rnd() - 0.5) * 0.12;
    const trunk = add(new THREE.CylinderGeometry(0.025, 0.05, H, 7), bark, x + lean * H * 0.5, 0.6 + H / 2, z, { cast: true });
    trunk.rotation.z = -lean;
    for (let i = 0; i < 70; i++) {
      const t = 0.45 + rnd() * 0.6;
      const spread = 0.2 + (1 - Math.abs(t - 0.75) * 1.6) * 0.7;
      const a = rnd() * Math.PI * 2, r = spread * Math.sqrt(rnd());
      const m = add(new THREE.IcosahedronGeometry(0.07 + rnd() * 0.1, 1), leafMats[i % 3], x + lean * H * t + Math.cos(a) * r, 0.6 + H * t, z + Math.sin(a) * r, { cast: true });
      m.scale.set(1, 0.55 + rnd() * 0.25, 1);
      m.rotation.set(rnd(), rnd() * 3, rnd());
    }
  };
  planter(-9.9, 4.3, 1, 1);
  planter(-9.9, 9.2, 1.1, 2);
  planter(9.9, 16.4, 1, 3);
  planter(-9.9, 16.6, 1, 4);

  // open shelving for shoes and bags along the right wall
  {
    const x = R.x1 - 0.25, z = 1.9, w = 1.8, h = 1.5;
    add(box(0.4, 0.04, w), timber, x, h, z, { cast: true });
    add(box(0.4, 0.04, w), timber, x, 0.04, z);
    for (const y of [0.52, 1.0]) add(box(0.4, 0.03, w), timber, x, y, z);
    for (const dz of [-w / 2, 0, w / 2]) add(box(0.4, h, 0.04), timber, x, h / 2, z + dz, { cast: true });
    const rnd = mulberry32(31);
    const cloth = ['#8b8f7a', '#a79b88', '#6c7278', '#b9a58a', '#7d6f62'].map((c) => std({ color: c, roughness: 1 }));
    for (let i = 0; i < 7; i++) {
      const row = i % 3, col = i % 2;
      add(new RoundedBoxGeometry(0.26, 0.2 + rnd() * 0.16, 0.3 + rnd() * 0.3, 2, 0.05), cloth[i % 5], x, [0.17, 0.66, 1.14][row], z + (col ? 0.45 : -0.45) + (rnd() - 0.5) * 0.2, { cast: true });
    }
  }
  // a framed print: the only image in the room
  const printTex = canvasTexture(256, 320, (ctx, w, h) => {
    ctx.fillStyle = '#ece6db'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#6b6660'; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(74, 186); ctx.lineTo(118, 128); ctx.lineTo(140, 156); ctx.lineTo(158, 136); ctx.lineTo(186, 186); ctx.stroke();
  });
  add(box(0.04, 1.5, 1.2), timberDark, R.x1 - 0.03, 6.0, 9.2);
  const print = add(new THREE.PlaneGeometry(1.1, 1.4), std({ map: printTex, roughness: 0.95 }), R.x1 - 0.055, 6.0, 9.2);
  print.rotation.y = -Math.PI / 2;
  // pendant lamps: unlit by day, they just hang there
  const shade = std({ color: '#34332f', roughness: 0.7, side: THREE.DoubleSide });
  for (const [x, z] of [[-5.5, 11], [0, 12.5], [5.5, 11]]) {
    add(new THREE.CylinderGeometry(0.005, 0.005, 3.2, 4), steel, x, R.eave - 1.6, z);
    add(new THREE.CylinderGeometry(0.05, 0.24, 0.2, 20, 1, true), shade, x, R.eave - 3.3, z, { cast: false });
  }

  // ------------------------------------------------ dust in the light
  const N = 160;
  const dpos = new Float32Array(N * 3);
  const rnd = mulberry32(77);
  for (let i = 0; i < N; i++) { dpos[i * 3] = -10 + rnd() * 20; dpos[i * 3 + 1] = rnd() * 9; dpos[i * 3 + 2] = 0.6 + rnd() * 5; }
  const dgeo = new THREE.BufferGeometry();
  dgeo.setAttribute('position', new THREE.BufferAttribute(dpos, 3));
  const dust = new THREE.Points(dgeo, new THREE.PointsMaterial({ color: '#fffaf0', size: 0.014, transparent: true, opacity: 0.32, depthWrite: false }));
  dust.userData.noAO = true;
  dust.frustumCulled = false;

  mergeStatic(group);
  group.add(dust);

  function update(dt, t) {
    for (let i = 0; i < N; i++) {
      dpos[i * 3] += Math.sin(t * 0.13 + i) * 0.01 * dt;
      dpos[i * 3 + 1] += (Math.sin(t * 0.07 + i * 1.7) * 0.016 - 0.005) * dt;
      if (dpos[i * 3 + 1] < 0.4) dpos[i * 3 + 1] = 9;
    }
    dgeo.attributes.position.needsUpdate = true;
  }

  return {
    group,
    update,
    probe: new THREE.Vector3(0, 3.6, 5.2),
    env: {
      background: '#e9e5dd',
      fog: { color: '#e9e5dd', near: 30, far: 90 },
      hemi: { sky: '#f6f3ec', ground: '#cdbfa9', intensity: 0.2 },
      sun: { color: '#fff6ea', intensity: 2.3, dir: new THREE.Vector3(-0.36, 0.84, 0.42).normalize(), radius: 5 },
      envIntensity: 0.72,
      exposure: 1.0,
    },
  };
}

// Fewer draw calls: merge static meshes that share a material and shadow flags.
export function mergeStatic(group) {
  const buckets = new Map();
  for (const m of [...group.children]) {
    if (!m.isMesh || m.isInstancedMesh || m.name) continue;
    const key = m.material.uuid + (m.castShadow ? 'c' : '') + (m.receiveShadow ? 'r' : '');
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(m);
  }
  for (const list of buckets.values()) {
    if (list.length < 2) continue;
    const geos = list.map((m) => {
      m.updateMatrix();
      const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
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

// Auto-belay at the top of a route: a powder-coated steel housing on a plate.
export function buildAutoBelay(x, y, z) {
  const g = new THREE.Group();
  const coat = new THREE.MeshStandardMaterial({ color: '#56595a', roughness: 0.55, metalness: 0.15 });
  const body = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.4, 0.2, 3, 0.05), coat);
  body.castShadow = true;
  g.add(body);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.56, 0.016), new THREE.MeshStandardMaterial({ color: '#7d7f7f', roughness: 0.5, metalness: 0.3 }));
  plate.position.z = -0.11;
  plate.receiveShadow = true;
  g.add(plate);
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.06, 12), coat);
  nozzle.position.set(0, -0.22, 0);
  g.add(nozzle);
  g.position.set(x, y, z + 0.13);
  return g;
}
