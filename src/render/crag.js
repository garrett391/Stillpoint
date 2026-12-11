// Outdoor: a granite slab above a lake, conifers, layered ridges fading into
// morning haze. Everything is generated; nothing is loaded.
import * as THREE from 'three';
import { makeNoise2D, fbm, mulberry32, clamp, isTouchDevice } from '../core/util.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTexture, gritNormal } from './textures.js';
import { conifer, needleNormal, grassDetail, meadowDetail, tuftTexture, tuftGeometry, addSway, windTime } from './foliage.js';

const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

export function buildCrag(wall) {
  const group = new THREE.Group();
  group.name = 'crag';
  const nA = makeNoise2D(101), nB = makeNoise2D(202), nC = makeNoise2D(303);
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0, ...o });
  const c = new THREE.Color();
  const cols = {
    gray: new THREE.Color('#b3ada3'), warm: new THREE.Color('#c2b5a1'), cool: new THREE.Color('#9d9a95'),
    streak: new THREE.Color('#77736d'), lichen: new THREE.Color('#8f977a'), olive: new THREE.Color('#7c8462'),
    light: new THREE.Color('#bdb7ab'),
  };

  // ------------------------------------------------ the climbing face
  // Broad tone comes from vertex colour; joints, water streaks, mineral
  // speckle and a little lichen are baked once into a single large map.
  const tone = (x, y, out) => {
    const n1 = fbm(nA, x / 3.5, y / 3.5, 3) * 0.5 + 0.5;
    out.copy(cols.gray).lerp(cols.warm, smoothstep(0.42, 0.75, n1)).lerp(cols.cool, smoothstep(0.5, 0.2, n1) * 0.6);
    return out;
  };
  const rockGrit = gritNormal(4, 2.2);
  const M = wall.mesh;
  {
    const nx = 300, ny = 168;
    const g = new THREE.PlaneGeometry(M.x1 - M.x0, M.y1 - M.y0, nx, ny);
    g.translate((M.x0 + M.x1) / 2, (M.y0 + M.y1) / 2, 0);
    const p = g.attributes.position;
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      const z = wall.z(x, y);
      p.setZ(i, z);
      tone(x, y, c);
      // hollows a touch darker, proud rock a touch lighter
      const zs = (wall.z(x + 0.4, y) + wall.z(x - 0.4, y) + wall.z(x, y + 0.4) + wall.z(x, y - 0.4)) / 4;
      const cav = clamp((z - zs) * 7, -1, 1);
      c.multiplyScalar(1 + cav * 0.1);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    const W = 2048, H = 1152;
    const detail = canvasTexture(W, H, (ctx) => {
      const img = ctx.createImageData(W, H);
      const rnd = mulberry32(17);
      const sx = (M.x1 - M.x0) / W, sy = (M.y1 - M.y0) / H;
      for (let py = 0; py < H; py++) {
        const y = M.y1 - (py + 0.5) * sy;
        for (let px = 0; px < W; px++) {
          const x = M.x0 + (px + 0.5) * sx;
          let v = 1, warm = 0, green = 0;
          // joints: a dark hairline with a paler weathered margin
          const e = wall.joint(x, y);
          v *= 0.7 + 0.3 * smoothstep(0.0, 0.3, e);
          v *= 1 + 0.05 * smoothstep(0.5, 1, e) * (1 - smoothstep(1, 1.0001, e));
          // water streaks run down from joints and the top
          const st = smoothstep(0.3, 0.8, nB(x * 1.9, y * 0.14) * 0.5 + 0.5) * smoothstep(14, 5, y);
          v *= 1 - 0.16 * st;
          // slow mottling, then crystal speckle
          v *= 1 + 0.05 * nC(x / 0.6, y / 0.6);
          const sp = rnd();
          if (sp < 0.05) v *= 0.8; else if (sp > 0.94) v *= 1.1;
          warm = 0.04 * (nA(x / 1.3, y / 1.3) * 0.5 + 0.5);
          green = smoothstep(0.66, 0.85, nC(x / 1.7 + 4, y / 1.7) * 0.5 + 0.5) * 0.07 * (rnd() < 0.6 ? 1 : 0.3);
          const k = (py * W + px) * 4;
          img.data[k] = 255 * clamp(v * (1 + warm) * (1 - green * 0.35), 0, 1);
          img.data[k + 1] = 255 * clamp(v * (1 - green * 0.1), 0, 1);
          img.data[k + 2] = 255 * clamp(v * (1 - warm) * (1 - green * 0.6), 0, 1);
          img.data[k + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    });
    const uv = g.attributes.uv;
    const uv1 = new Float32Array(uv.count * 2);
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, (p.getX(i) - M.x0) / (M.x1 - M.x0), (p.getY(i) - M.y0) / (M.y1 - M.y0));
      uv1[i * 2] = p.getX(i) / 0.7; uv1[i * 2 + 1] = p.getY(i) / 0.7;
    }
    g.setAttribute('uv1', new THREE.BufferAttribute(uv1, 2));
    rockGrit.channel = 1;
    const face = new THREE.Mesh(g, std({ vertexColors: true, map: detail, normalMap: rockGrit, normalScale: new THREE.Vector2(0.55, 0.55), side: THREE.DoubleSide, roughness: 0.93 }));
    face.receiveShadow = true;
    face.castShadow = true;
    group.add(face);
  }
  // features on the face (knobs, edges, pockets) share the rock's tone
  const holdGrit = gritNormal(4, 2.2).clone();
  holdGrit.channel = 0; holdGrit.repeat.set(3, 3); holdGrit.needsUpdate = true;
  const rockMaterial = std({ vertexColors: true, normalMap: holdGrit, normalScale: new THREE.Vector2(0.55, 0.55), roughness: 0.93 });
  const _rc = new THREE.Color();
  const rockColor = (h, pos) => tone(pos.x, pos.y, _rc).multiplyScalar(1.03);

  // rock mass behind the face (the tower the face belongs to)
  const rockMat = std({ vertexColors: true, flatShading: true });
  const rockBlob = (cx, cy, cz, sx, sy, sz, seed, detail = 3, mat = rockMat) => {
    let g = new THREE.IcosahedronGeometry(1, detail);
    g.deleteAttribute('normal'); g.deleteAttribute('uv');
    g = mergeVertices(g); // shared corners, so smooth-shaded materials shade smoothly
    const p = g.attributes.position;
    const n = makeNoise2D(seed);
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const k = 1 + 0.18 * n(x * 1.7 + z, y * 1.7) + 0.07 * n(x * 5, y * 5 + z * 3);
      p.setXYZ(i, x * k * sx + cx, y * k * sy + cy, z * k * sz + cz);
      const t = n(x * 3, z * 3) * 0.5 + 0.5;
      c.copy(cols.gray).lerp(cols.cool, t * 0.6);
      if (y > 0.5) c.lerp(cols.olive, smoothstep(0.5, 0.95, y) * 0.5);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const uvA = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) { uvA[i * 2] = (p.getX(i) + p.getZ(i)) / 1.5; uvA[i * 2 + 1] = p.getY(i) / 1.5; }
    g.setAttribute('uv', new THREE.BufferAttribute(uvA, 2));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat);
    m.castShadow = true; m.receiveShadow = true;
    group.add(m);
    return m;
  };
  rockBlob(9, -14, -12, 17, 27, 11, 5, 4);
  rockBlob(-6, -24, -14, 9, 24, 10, 6);
  rockBlob(25, -10, -8, 10, 20, 9, 7);
  // boulders at the base: close to the camera, so rounder, with the face's grain
  const boulderGrit = gritNormal(4, 2.2).clone();
  boulderGrit.repeat.set(1, 1); boulderGrit.needsUpdate = true;
  const boulderMat = std({ vertexColors: true, normalMap: boulderGrit, normalScale: new THREE.Vector2(0.8, 0.8), roughness: 0.93 });
  const brnd = mulberry32(44);
  for (let i = 0; i < 9; i++) {
    const x = -4 + brnd() * 24, z = 2.5 + brnd() * 6, s = 0.3 + brnd() * 0.8;
    rockBlob(x, s * 0.3, z, s * 1.3, s * 0.8, s, 50 + i, 8, boulderMat);
  }

  // ------------------------------------------------ the ledge we stand on
  const groundH = (x, z) => {
    let y = 0.12 * nA(x / 3, z / 3) + 0.05 * nB(x, z);
    y -= Math.max(0, z - 8.5) ** 2 * 0.9;
    y -= Math.max(0, -4.6 - x) ** 2 * 0.7;
    y -= Math.max(0, x - 21) ** 2 * 0.5;
    return y;
  };
  {
    const g = new THREE.PlaneGeometry(42, 24, 120, 70);
    g.rotateX(-Math.PI / 2);
    g.translate(5, 0, 9.5);
    const p = g.attributes.position;
    const col = new Float32Array(p.count * 3);
    const grass = new THREE.Color('#858a63'), dry = new THREE.Color('#a79d7e'), dirt = new THREE.Color('#93846c'), moss = new THREE.Color('#6f7850');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const y = groundH(x, z);
      p.setY(i, y);
      const t = nC(x / 2.5, z / 2.5) * 0.5 + 0.5;
      c.copy(grass).lerp(dry, smoothstep(0.4, 0.8, t)).lerp(moss, smoothstep(0.35, 0.1, t) * 0.6);
      if (z < 1.6) c.lerp(dirt, smoothstep(1.6, 0.2, z) * 0.7);
      if (y < -0.6) c.lerp(dirt, 0.4);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    const gd = grassDetail();
    const map = gd.map.clone(), nrm = gd.normal.clone();
    map.repeat.set(42 / 1.4, 24 / 1.4); nrm.repeat.copy(map.repeat);
    map.needsUpdate = nrm.needsUpdate = true;
    const m = new THREE.Mesh(g, std({ vertexColors: true, map, normalMap: nrm, normalScale: new THREE.Vector2(0.6, 0.6) }));
    m.receiveShadow = true;
    group.add(m);
  }
  // grass clumps and small stones on the ledge, thickest away from the foot of the wall
  {
    const rnd = mulberry32(88);
    const count = isTouchDevice() ? 1400 : 2800;
    const tufts = new THREE.InstancedMesh(tuftGeometry(), addSway(std({ map: tuftTexture(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 1 }), { amp: 0.22, freq: 1.9, bend: 1.6 }), count);
    const tuftCols = ['#a1a573', '#929b66', '#b1ab82', '#bdb38e', '#878f5c'].map((h) => new THREE.Color(h));
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), v = new THREE.Vector3(), cc = new THREE.Color();
    let n = 0;
    for (let k = 0; k < count * 4 && n < count; k++) {
      const x = -9 + rnd() * 31, z = 0.9 + Math.pow(rnd(), 0.8) * 12;
      const y = groundH(x, z);
      if (y < -0.7) continue;
      if (z < 2 && rnd() < 0.7) continue; // the trodden strip at the foot of the wall
      if (nC(x / 2.5, z / 2.5) > 0.55 && rnd() < 0.6) continue; // bare patches
      const hgt = 0.09 + rnd() * 0.17;
      q.setFromAxisAngle(v.set(0, 1, 0), rnd() * 6.28);
      m4.compose(v.set(x, y - 0.02, z), q, sc.set(hgt * (0.9 + rnd() * 0.6), hgt, hgt * (0.9 + rnd() * 0.6)));
      tufts.setMatrixAt(n, m4);
      tufts.setColorAt(n, cc.copy(tuftCols[Math.floor(rnd() * tuftCols.length)]).multiplyScalar(0.85 + rnd() * 0.25));
      n++;
    }
    tufts.count = n;
    tufts.receiveShadow = true;
    tufts.userData.noAO = true;
    group.add(tufts);

    const stoneCount = 260;
    const stoneGeo = new THREE.IcosahedronGeometry(1, 1);
    const stones = new THREE.InstancedMesh(stoneGeo, std({ normalMap: boulderGrit, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.95 }), stoneCount);
    const stoneCols = ['#a39f97', '#8f8b84', '#b3ada3', '#7f7b74'].map((h) => new THREE.Color(h));
    for (let i = 0; i < stoneCount; i++) {
      const x = -8 + rnd() * 29, z = 0.8 + rnd() * 11, r = 0.02 + Math.pow(rnd(), 2.2) * 0.12;
      q.setFromEuler(new THREE.Euler(rnd() * 3, rnd() * 3, rnd() * 3));
      m4.compose(v.set(x, groundH(x, z) + r * 0.2, z), q, sc.set(r * (1 + rnd() * 0.6), r * 0.6, r));
      stones.setMatrixAt(i, m4);
      stones.setColorAt(i, cc.copy(stoneCols[i % stoneCols.length]));
    }
    stones.castShadow = true;
    stones.receiveShadow = true;
    group.add(stones);
  }

  // ------------------------------------------------ the valley
  const LC = { x: -390, z: -430 };
  const valleyH = (x, z) => {
    const d = Math.hypot((x - LC.x) * 0.9, z - LC.z);
    let h = -95 + Math.max(0, d - 200) * 0.27 + 22 * fbm(nB, x / 160, z / 160, 3) * smoothstep(195, 320, d);
    h += Math.max(0, d - 640) * 0.55;
    const r = Math.hypot(x - 6, z + 2);
    h -= 30 * smoothstep(140, 25, r);
    return h;
  };
  {
    const size = 1800, seg = 150;
    const g = new THREE.PlaneGeometry(size, size, seg, seg);
    g.rotateX(-Math.PI / 2);
    g.translate(-350, 0, -380);
    const p = g.attributes.position;
    const col = new Float32Array(p.count * 3);
    const forest = new THREE.Color('#5f6a49'), meadow = new THREE.Color('#87895f'), shore = new THREE.Color('#9b927a'), rock = new THREE.Color('#8e8b84');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const y = valleyH(x, z);
      p.setY(i, y);
      const t = nA(x / 90, z / 90) * 0.5 + 0.5;
      c.copy(forest).lerp(meadow, smoothstep(0.62, 0.85, t) * 0.6);
      c.lerp(shore, smoothstep(-84, -92, y));
      c.lerp(rock, smoothstep(90, 170, y) * 0.7);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    const map = meadowDetail().clone();
    map.repeat.set(size / 40, size / 40);
    map.needsUpdate = true;
    group.add(new THREE.Mesh(g, std({ vertexColors: true, map })));
  }
  // lake
  {
    const g = new THREE.CircleGeometry(330, 64);
    g.rotateX(-Math.PI / 2);
    const lake = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#7f98a1', roughness: 0.32, metalness: 0, envMapIntensity: 0.35 }));
    lake.position.set(LC.x, -92, LC.z);
    lake.scale.set(1.15, 1, 1);
    group.add(lake);
  }

  // ------------------------------------------------ conifers
  const treeGeo = (() => {
    const parts = [];
    const trunk = new THREE.CylinderGeometry(0.04, 0.07, 0.5, 5);
    trunk.translate(0, 0.25, 0);
    parts.push([trunk, '#5a4a3a']);
    const tiers = [[0.42, 0.62, 0.36], [0.31, 0.52, 0.68], [0.17, 0.42, 0.98]];
    for (const [r, h, y] of tiers) {
      const cone = new THREE.ConeGeometry(r, h, 6, 1, true);
      cone.translate(0, y, 0);
      parts.push([cone, '#ffffff']);
    }
    const pos = [], colA = [];
    const cc = new THREE.Color();
    for (const [gg, hex] of parts) {
      const ng = gg.toNonIndexed();
      const pp = ng.attributes.position;
      cc.set(hex);
      for (let i = 0; i < pp.count; i++) {
        pos.push(pp.getX(i), pp.getY(i), pp.getZ(i));
        const shade = hex === '#ffffff' ? 0.85 + 0.15 * (pp.getY(i) % 0.3) / 0.3 : 1;
        colA.push(cc.r * shade, cc.g * shade, cc.b * shade);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colA, 3));
    g.computeVertexNormals();
    return g;
  })();
  const treeMat = std({ vertexColors: true, flatShading: true, roughness: 0.9 });
  const tints = ['#5b6745', '#66724c', '#4f5b3e', '#707b52', '#58653f'].map((h) => new THREE.Color(h));
  const _tc = new THREE.Color();
  // the trees near the ledge are seen up close: layered, ragged boughs with needles
  const nearGeo = conifer({ tiers: 11, radial: 22, seed: 5 });
  const needles = needleNormal().clone();
  needles.repeat.set(3, 2); needles.needsUpdate = true;
  const nearMat = addSway(std({ vertexColors: true, normalMap: needles, normalScale: new THREE.Vector2(0.9, 0.9), roughness: 0.92, side: THREE.DoubleSide }), { amp: 0.022, freq: 0.9, bend: 2.2 });
  const placeTrees = (list, cast, geo = treeGeo, mat = treeMat, bright = 1) => {
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3();
    list.forEach((t, i) => {
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), t.r);
      s.set(t.s * 0.9, t.s, t.s * 0.9);
      m4.compose(v.set(t.x, t.y, t.z), q, s);
      im.setMatrixAt(i, m4);
      im.setColorAt(i, _tc.copy(tints[i % tints.length]).multiplyScalar(bright));
    });
    im.castShadow = cast;
    im.receiveShadow = true;
    group.add(im);
    return im;
  };
  const trnd = mulberry32(71);
  const far = [];
  const farCount = isTouchDevice() ? 900 : 1400;
  for (let k = 0; k < 6000 && far.length < farCount; k++) {
    const x = -1100 + trnd() * 1500, z = -1150 + trnd() * 1250;
    if (Math.hypot(x - 6, z + 2) < 60) continue;
    const y = valleyH(x, z);
    if (y < -86 || y > 140) continue;
    if (nA(x / 70, z / 70) > 0.45) continue; // clearings
    far.push({ x, y: y - 0.5, z, s: 9 + trnd() * 9, r: trnd() * 6 });
  }
  const near = [];
  const nearSpots = [
    [-7.5, 4], [-9, 7], [-10.5, 2], [-8.2, -2], [-12, -5], [-6.8, 9.5], [21.5, 5], [23, 1.5], [24, 8], [19.5, 10.5],
    [-2, 13.5], [4, 12.8], [12, 13.2], [16, 12.4],
  ];
  for (const [x, z] of nearSpots) near.push({ x, y: groundH(x, z) - 0.2, z, s: 5 + trnd() * 4.5, r: trnd() * 6 });
  // on top of the tower
  for (let i = 0; i < 9; i++) {
    const x = -2 + trnd() * 22, z = -6 - trnd() * 8;
    near.push({ x, y: 12.2 + trnd() * 0.5, z, s: 4 + trnd() * 4, r: trnd() * 6 });
  }
  // down the slope to the left, framing the view
  for (let i = 0; i < 40; i++) {
    const x = -14 - trnd() * 60, z = -20 + trnd() * 50;
    const y = Math.min(valleyH(x, z), groundH(x, z));
    near.push({ x, y: y - 0.3, z, s: 6 + trnd() * 6, r: trnd() * 6 });
  }
  placeTrees(near, true, nearGeo, nearMat, 1.25);
  // the forest: the nearer stretch of it in the same detail, the rest simple
  const closeBy = (t) => Math.hypot(t.x - 6, t.z + 2) < 260;
  placeTrees(far.filter(closeBy), false, nearGeo, nearMat, 1.2);
  placeTrees(far.filter((t) => !closeBy(t)), false);

  // ------------------------------------------------ far ridges
  const ridge = (radius, base, amp, color, seed, a0 = -3.0, a1 = -0.05) => {
    const n = makeNoise2D(seed);
    const segs = 220;
    const pos = [], idx = [];
    for (let i = 0; i <= segs; i++) {
      const a = a0 + (a1 - a0) * (i / segs);
      const x = Math.cos(a) * radius, z = Math.sin(a) * radius;
      const h = base + amp * (fbm(n, i / 26, 0.5, 4) * 0.6 + 0.55 + 0.35 * Math.abs(n(i / 9, 3.1)));
      pos.push(x, -160, z, x, h, z);
      if (i < segs) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, fog: true }));
    m.userData.noAO = true;
    group.add(m);
  };
  ridge(3200, 260, 520, '#a3aeb3', 9);
  ridge(2300, 150, 420, '#8e9a9f', 8);
  ridge(1450, 60, 300, '#76837f', 7);

  // ------------------------------------------------ sky + clouds
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(4500, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        top: { value: new THREE.Color('#9db2c2') }, mid: { value: new THREE.Color('#d6dcdc') },
        bottom: { value: new THREE.Color('#e7e3d9') }, sunDir: { value: new THREE.Vector3(-0.55, 0.45, -0.7).normalize() },
      },
      vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform vec3 top; uniform vec3 mid; uniform vec3 bottom; uniform vec3 sunDir; varying vec3 vDir;
        void main(){ float h = vDir.y; vec3 c = mix(bottom, mid, smoothstep(-0.02, 0.12, h)); c = mix(c, top, smoothstep(0.1, 0.65, h));
        float s = max(dot(normalize(vDir), sunDir), 0.0); c += vec3(1.0,0.96,0.88) * pow(s, 24.0) * 0.18;
        gl_FragColor = vec4(c, 1.0); }`,
    }),
  );
  sky.frustumCulled = false;
  sky.userData.noAO = true; // the AO pass would otherwise shade the sky itself
  group.add(sky);
  const cloudTex = canvasTexture(256, 128, (ctx, w, h) => {
    const rnd = mulberry32(3);
    for (let i = 0; i < 24; i++) {
      const x = w * (0.2 + rnd() * 0.6), y = h * (0.45 + rnd() * 0.2), r = 18 + rnd() * 34;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
  });
  const clouds = [];
  const crnd = mulberry32(19);
  for (let i = 0; i < 7; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.55, depthWrite: false, fog: false }));
    const a = -2.8 + crnd() * 2.6;
    s.position.set(Math.cos(a) * 2600, 380 + crnd() * 420, Math.sin(a) * 2600);
    s.scale.set(1400 + crnd() * 900, 500, 1);
    s.userData.noAO = true;
    group.add(s);
    clouds.push({ s, a, sp: 0.002 + crnd() * 0.003 });
  }

  // birds, far away, barely there
  const birds = [];
  const birdGeo = new THREE.BufferGeometry();
  birdGeo.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0.1, 0, 0, 0, 0.05, 0, 0, -0.05, 0.5, 0.1, 0, 0, 0, -0.05, 0, 0, 0.05], 3));
  const birdMat = new THREE.MeshBasicMaterial({ color: '#4a4844', side: THREE.DoubleSide });
  for (let i = 0; i < 4; i++) {
    const b = new THREE.Mesh(birdGeo, birdMat);
    b.scale.setScalar(0.9);
    b.userData.noAO = true;
    group.add(b);
    birds.push({ b, r: 26 + i * 9, h: 22 + i * 4, sp: 0.07 + i * 0.015, ph: i * 1.7, c: new THREE.Vector3(-70 - i * 10, 0, -50 - i * 6) });
  }

  function update(dt, t) {
    windTime.value = t;
    for (const cl of clouds) {
      cl.a += cl.sp * dt * 0.02;
      cl.s.position.x = Math.cos(cl.a) * 2600;
      cl.s.position.z = Math.sin(cl.a) * 2600;
    }
    for (const bd of birds) {
      const a = t * bd.sp + bd.ph;
      bd.b.position.set(bd.c.x + Math.cos(a) * bd.r, bd.h + Math.sin(a * 0.7) * 3, bd.c.z + Math.sin(a) * bd.r);
      bd.b.rotation.y = -a;
      const flap = Math.sin(t * 7 + bd.ph) > 0.6 ? 1 : 0.35;
      bd.b.scale.y = 0.6 + flap * 0.6;
    }
  }

  return {
    group,
    update,
    groundH,
    rockColor,
    rockMaterial,
    probe: new THREE.Vector3(4, 5, 7),
    env: {
      background: '#dfe2df',
      fogExp: { color: '#dfe1dc', density: 0.00062 },
      hemi: { sky: '#d5dde2', ground: '#8e8b6f', intensity: 0.25 },
      sun: { color: '#fff1dc', intensity: 2.7, dir: new THREE.Vector3(-0.52, 0.7, 0.5).normalize(), radius: 4 },
      envIntensity: 0.85,
      exposure: 1.0,
    },
  };
}
