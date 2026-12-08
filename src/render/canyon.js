// Outdoor, evening: a sandstone wall on the rim of a desert canyon, lit low
// from the side by the setting sun. Junipers and sage on the ledge, mesas
// standing out of the haze below, and the rose band of the evening sky
// opposite the sun. Everything is generated; nothing is loaded.
import * as THREE from 'three';
import { makeNoise2D, fbm, mulberry32, clamp } from '../core/util.js';
import { canvasTexture, gritNormal } from './textures.js';

const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const coarse = () => matchMedia('(pointer: coarse)').matches;

// the sandstone's beds, from pale cream to deep rust
const SAND = ['#c39a7d', '#cda888', '#b88a6f', '#d3b597', '#bf9377', '#ad7c64', '#c9a183'].map((h) => new THREE.Color(h));
const SUN_DIR = new THREE.Vector3(-0.8, 0.33, 0.5).normalize();

export function buildCanyon(wall) {
  const group = new THREE.Group();
  group.name = 'canyon';
  const nA = makeNoise2D(111), nB = makeNoise2D(222), nC = makeNoise2D(333);
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0, ...o });
  const c = new THREE.Color(), c2 = new THREE.Color();
  const varnish = new THREE.Color('#5b3f33');

  // ------------------------------------------------ the climbing face
  // Each bed has its own tone; the texture adds the seams, the dark desert
  // varnish running down from the rim, faint cross-bedding and grain.
  const tone = (x, y, out) => {
    const b = wall.bedAt(x, y);
    const i = Math.floor(b.b.tone * SAND.length);
    out.copy(SAND[i]);
    // beds blend a little into their neighbours
    const j = clamp(i + (b.up ? 1 : -1), 0, SAND.length - 1);
    out.lerp(SAND[j], 0.25 * (1 - smoothstep(0, 0.25, b.d)));
    const n1 = fbm(nA, x / 3.2, y / 2.4, 3);
    out.multiplyScalar(1 + 0.07 * n1);
    // the foot of the wall is dusty and paler, the rim bleached
    out.lerp(c2.set('#d9b996'), smoothstep(1.2, 0, y) * 0.35);
    return out;
  };
  const rockGrit = gritNormal(4, 2.6);
  const M = wall.mesh;
  {
    const nx = coarse() ? 240 : 300, ny = coarse() ? 150 : 180;
    const g = new THREE.PlaneGeometry(M.x1 - M.x0, M.y1 - M.y0, nx, ny);
    g.translate((M.x0 + M.x1) / 2, (M.y0 + M.y1) / 2, 0);
    const p = g.attributes.position;
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      const z = wall.z(x, y);
      p.setZ(i, z);
      tone(x, y, c);
      const zs = (wall.z(x + 0.35, y) + wall.z(x - 0.35, y) + wall.z(x, y + 0.35) + wall.z(x, y - 0.35)) / 4;
      const cav = clamp((z - zs) * 7, -1, 1);
      c.multiplyScalar(1 + cav * 0.12);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    const W = coarse() ? 1280 : 1792, H = Math.round(W * (M.y1 - M.y0) / (M.x1 - M.x0));
    const detail = canvasTexture(W, H, (ctx) => {
      const img = ctx.createImageData(W, H);
      const rnd = mulberry32(29);
      const sx = (M.x1 - M.x0) / W, sy = (M.y1 - M.y0) / H;
      for (let py = 0; py < H; py++) {
        const y = M.y1 - (py + 0.5) * sy;
        for (let px = 0; px < W; px++) {
          const x = M.x0 + (px + 0.5) * sx;
          const b = wall.bedAt(x, y);
          let v = 1, dark = 0;
          // seams: a shadowed line, with a paler weathered lip above it
          // (some seams are sharp, others weathered nearly away)
          const seamK = 0.1 + 0.18 * (nA(x / 1.6, b.k * 3.1) * 0.5 + 0.5);
          v *= 1 - seamK * (1 - smoothstep(0, 0.06, b.d));
          if (!b.up) v *= 1 + 0.06 * (1 - smoothstep(0.05, 0.14, b.d)) * smoothstep(0.02, 0.05, b.d);
          // desert varnish: dark streaks running down from the rim and from some seams
          // (in patches, where water runs off the rim, not all along it)
          const patch = smoothstep(0.05, 0.45, nA(x / 4.5, 7.7) * 0.5 + 0.5 - 0.25);
          const st = smoothstep(0.5, 0.88, nB(x * 1.25, y * 0.1) * 0.5 + 0.5) * (0.25 + 0.75 * smoothstep(3, 12, y)) * patch;
          dark = st * 0.55;
          // cross-bedding: faint slanting laminae inside each bed
          const lam = Math.sin((x * 0.7 + b.t * (b.k % 2 ? 5 : -5) + b.k * 1.9) * 5.5);
          v *= 1 - 0.035 * smoothstep(0.86, 1, lam) * smoothstep(0.1, 0.3, b.d);
          // slow mottling, then grain
          v *= 1 + 0.06 * nC(x / 0.7, y / 0.6);
          const sp = rnd();
          if (sp < 0.06) v *= 0.86; else if (sp > 0.95) v *= 1.08;
          const k = (py * W + px) * 4;
          // varnish pulls toward a dark brown, not just darker
          img.data[k] = 255 * clamp(v * (1 - dark) + dark * 0.36 * v, 0, 1);
          img.data[k + 1] = 255 * clamp(v * (1 - dark) + dark * 0.27 * v, 0, 1);
          img.data[k + 2] = 255 * clamp(v * (1 - dark) + dark * 0.24 * v, 0, 1);
          img.data[k + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    });
    const uv = g.attributes.uv;
    const uv1 = new Float32Array(uv.count * 2);
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, (p.getX(i) - M.x0) / (M.x1 - M.x0), (p.getY(i) - M.y0) / (M.y1 - M.y0));
      uv1[i * 2] = p.getX(i) / 0.8; uv1[i * 2 + 1] = p.getY(i) / 0.8;
    }
    g.setAttribute('uv1', new THREE.BufferAttribute(uv1, 2));
    rockGrit.channel = 1;
    const face = new THREE.Mesh(g, std({ vertexColors: true, map: detail, normalMap: rockGrit, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.96 }));
    // front side only: where the face rolls away round the arete and over
    // the rim, a camera off to the side would otherwise see its underside
    face.receiveShadow = true;
    face.castShadow = true;
    group.add(face);
  }
  const holdGrit = gritNormal(4, 2.6).clone();
  holdGrit.channel = 0; holdGrit.repeat.set(3, 3); holdGrit.needsUpdate = true;
  const rockMaterial = std({ vertexColors: true, normalMap: holdGrit, normalScale: new THREE.Vector2(0.6, 0.6), roughness: 0.95 });
  const _rc = new THREE.Color();
  const rockColor = (h, pos) => tone(pos.x, pos.y, _rc).multiplyScalar(1.02);

  // ------------------------------------------------ rock masses, banded like the face
  const strata = (y, seed, out) => {
    const k = Math.floor((y + 0.6 * nA(y * 0.3, seed)) / 1.15);
    return out.copy(SAND[((k % SAND.length) + SAND.length) % SAND.length]);
  };
  const rockMat = std({ vertexColors: true, flatShading: true });
  const rockBlob = (cx, cy, cz, sx, sy, sz, seed, detail = 3, flatTop = 0) => {
    const g = new THREE.IcosahedronGeometry(1, detail);
    const p = g.attributes.position;
    const n = makeNoise2D(seed);
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      // sandstone weathers into blocks: square the shape off a little
      const k = 1 + 0.14 * n(x * 1.6 + z, y * 1.6) + 0.05 * n(x * 5, y * 5 + z * 3);
      if (flatTop && y > 1 - flatTop) y = 1 - flatTop + (y - 1 + flatTop) * 0.15;
      x *= k * sx; y *= k * sy; z *= k * sz;
      p.setXYZ(i, x + cx, y + cy, z + cz);
      strata(y + cy, seed, c);
      c.multiplyScalar(0.92 + 0.1 * n(x * 0.3, z * 0.3));
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, rockMat);
    m.castShadow = true; m.receiveShadow = true;
    group.add(m);
    return m;
  };
  // the mass the face belongs to: it has to stand taller than the face and
  // reach past its left edge, so the face's rolled-back rims stay hidden
  rockBlob(8, -14, -12, 18.5, 28.5, 11.5, 5, 4);
  rockBlob(-4, -11, -15, 10, 25, 10, 9);
  rockBlob(-5.8, -8, -9, 4.6, 21, 7.5, 10, 4); // the corner beyond the arete
  rockBlob(-7, -24, -15, 9, 25, 10, 6);
  rockBlob(26, -9, -7, 11, 21, 10, 7, 3, 0.2);
  rockBlob(31, -10, 9, 8, 19, 11, 8);
  // blocks fallen from the wall, half-buried in sand
  const brnd = mulberry32(48);
  for (let i = 0; i < 8; i++) {
    const x = -3 + brnd() * 23, z = 2.6 + brnd() * 6, s = 0.3 + brnd() * 0.75;
    rockBlob(x, s * 0.25, z, s * 1.4, s * 0.7, s * 1.1, 60 + i, 3, 0.3);
  }

  // ------------------------------------------------ the ledge we stand on
  const groundH = (x, z) => {
    let y = 0.1 * nA(x / 3, z / 3) + 0.04 * nB(x, z);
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
    const sand = new THREE.Color('#d9b48b'), red = new THREE.Color('#c98d63'), pale = new THREE.Color('#e2c39e'), slick = new THREE.Color('#c18560');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const y = groundH(x, z);
      p.setY(i, y);
      const t = nC(x / 2.2, z / 2.2) * 0.5 + 0.5;
      c.copy(sand).lerp(red, smoothstep(0.45, 0.8, t) * 0.7).lerp(pale, smoothstep(0.3, 0.1, t) * 0.6);
      if (y < -0.5) c.lerp(slick, 0.5); // bare rock where the ledge rolls over
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, std({ vertexColors: true }));
    m.receiveShadow = true;
    group.add(m);
  }

  // ------------------------------------------------ the desert below
  const BC = { x: -380, z: -420 };
  const valleyH = (x, z) => {
    const d = Math.hypot((x - BC.x) * 0.9, z - BC.z);
    // a broad floor, rising gently to the far plateaus (and never steeply:
    // the far edges of this ground must stay below the skyline)
    let h = -110 + Math.min(110, Math.max(0, d - 260) * 0.14) + 14 * fbm(nB, x / 140, z / 140, 3);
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
    const floor = new THREE.Color('#d0a57c'), scrub = new THREE.Color('#a79a72'), rust = new THREE.Color('#b9744e'), wash = new THREE.Color('#e0c5a2');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const y = valleyH(x, z);
      p.setY(i, y);
      const t = nA(x / 80, z / 80) * 0.5 + 0.5;
      c.copy(floor).lerp(scrub, smoothstep(0.55, 0.8, t) * 0.6).lerp(rust, smoothstep(0.35, 0.15, t) * 0.5);
      // a dry wash winding across the floor
      const w = Math.abs(nC(x / 260, z / 260) + 0.1);
      c.lerp(wash, smoothstep(0.06, 0.0, w) * 0.7);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    group.add(new THREE.Mesh(g, std({ vertexColors: true })));
  }
  // mesas and buttes standing out of the basin: steep banded sides, flat tops
  {
    const mrnd = mulberry32(91);
    const geos = [];
    const spots = [];
    for (let k = 0; k < 200 && spots.length < 14; k++) {
      const a = -2.9 + mrnd() * 2.5, d = 320 + mrnd() * 1100;
      const x = Math.cos(a) * d, z = Math.sin(a) * d;
      if (spots.some((s) => Math.hypot(s.x - x, s.z - z) < 160)) continue;
      spots.push({ x, z, r: 40 + mrnd() * (d > 800 ? 220 : 120), h: 50 + mrnd() * 130 });
    }
    for (const [i, s] of spots.entries()) {
      const n = makeNoise2D(300 + i);
      const g = new THREE.CylinderGeometry(1, 1, 1, 72, 10, false);
      const p = g.attributes.position;
      const col = new Float32Array(p.count * 3);
      const butte = s.r < 90;
      for (let j = 0; j < p.count; j++) {
        const x = p.getX(j), y = p.getY(j) + 0.5, z = p.getZ(j);
        const ang = Math.atan2(z, x);
        // a talus skirt at the foot, a sheer band above it, the cap on top
        const flare = 1 + 0.55 * smoothstep(0.35, 0, y) + (butte ? 0.2 * smoothstep(0.6, 0.3, y) : 0);
        const rr = (1 + 0.22 * n(Math.cos(ang) * 2, Math.sin(ang) * 2) + 0.1 * n(Math.cos(ang) * 9, Math.sin(ang) * 9 + y * 0.5) + 0.04 * n(Math.cos(ang) * 25, y * 6)) * flare;
        const r = Math.hypot(x, z) * rr * s.r; // 0 at the middle of the cap
        p.setXYZ(j, Math.cos(ang) * r + s.x, valleyH(s.x, s.z) - 6 + y * s.h, Math.sin(ang) * r + s.z);
        strata(y * s.h * 0.08, i, c);
        if (y > 0.97) c.lerp(c2.set('#a89a74'), 0.5);
        col[j * 3] = c.r; col[j * 3 + 1] = c.g; col[j * 3 + 2] = c.b;
      }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      g.computeVertexNormals();
      geos.push(g);
    }
    const mat = std({ vertexColors: true });
    for (const g of geos) group.add(new THREE.Mesh(g, mat));
  }

  // ------------------------------------------------ junipers and sage
  const blobGeo = (parts, seed) => {
    const r = mulberry32(seed);
    const pos = [], colA = [];
    const cc = new THREE.Color();
    for (const [gg, hex] of parts) {
      const ng = gg.index ? gg.toNonIndexed() : gg;
      const pp = ng.attributes.position;
      cc.set(hex);
      for (let i = 0; i < pp.count; i++) {
        pos.push(pp.getX(i), pp.getY(i), pp.getZ(i));
        const shade = 0.85 + 0.2 * r();
        colA.push(cc.r * shade, cc.g * shade, cc.b * shade);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colA, 3));
    g.computeVertexNormals();
    return g;
  };
  const juniperGeo = (() => {
    const parts = [];
    const trunk = new THREE.CylinderGeometry(0.035, 0.08, 0.55, 5);
    trunk.rotateZ(0.25); trunk.translate(0.05, 0.27, 0);
    parts.push([trunk, '#6b5440']);
    const r = mulberry32(5);
    for (let i = 0; i < 6; i++) {
      const b = new THREE.IcosahedronGeometry(0.2 + r() * 0.16, 0);
      b.scale(1, 0.8, 1);
      b.translate((r() - 0.5) * 0.5, 0.45 + r() * 0.45, (r() - 0.5) * 0.4);
      parts.push([b, '#ffffff']);
    }
    return blobGeo(parts, 3);
  })();
  const sageGeo = (() => {
    const b = new THREE.IcosahedronGeometry(0.5, 1);
    b.scale(1, 0.62, 1); b.translate(0, 0.18, 0);
    return blobGeo([[b, '#ffffff']], 4);
  })();
  const plantMat = std({ vertexColors: true, flatShading: true, roughness: 0.92 });
  const place = (geo, list, tints, cast) => {
    const im = new THREE.InstancedMesh(geo, plantMat, list.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    list.forEach((t, i) => {
      q.setFromAxisAngle(up, t.r);
      s.set(t.s * (t.w || 1), t.s, t.s * (t.w || 1));
      m4.compose(v.set(t.x, t.y, t.z), q, s);
      im.setMatrixAt(i, m4);
      im.setColorAt(i, tints[i % tints.length]);
    });
    im.castShadow = cast;
    im.receiveShadow = true;
    group.add(im);
  };
  const greens = ['#56603f', '#4c5638', '#5f6a45', '#515b3b'].map((h) => new THREE.Color(h));
  const sages = ['#959a78', '#8a9070', '#a1a382', '#878c6c'].map((h) => new THREE.Color(h));
  const prnd = mulberry32(73);
  const junipers = [];
  for (const [x, z] of [[-7.6, 4.2], [-9.4, 1.5], [-8.4, 8.6], [20.8, 4.6], [22.6, 1.2], [19.6, 9.8], [-1.5, 12.8], [13.4, 13]]) {
    junipers.push({ x, y: groundH(x, z) - 0.1, z, s: 2.4 + prnd() * 1.6, r: prnd() * 6 });
  }
  for (let i = 0; i < 8; i++) {
    const x = -2 + prnd() * 22, z = -6 - prnd() * 7;
    junipers.push({ x, y: 13.2 + prnd() * 0.4, z, s: 2.2 + prnd() * 1.8, r: prnd() * 6 });
  }
  for (let i = 0; i < 26; i++) {
    const x = -14 - prnd() * 60, z = -20 + prnd() * 50;
    junipers.push({ x, y: Math.min(valleyH(x, z), groundH(x, z)) - 0.2, z, s: 2.5 + prnd() * 2.5, r: prnd() * 6 });
  }
  place(juniperGeo, junipers, greens, true);
  const sage = [];
  for (let k = 0; k < 400 && sage.length < 70; k++) {
    const x = -6 + prnd() * 28, z = 2.2 + prnd() * 7.5;
    if (Math.abs(x - 6) < 9 && z < 5) continue; // keep the foot of the climbs clear
    const y = groundH(x, z);
    if (y < -0.4) continue;
    sage.push({ x, y: y - 0.05, z, s: 0.35 + prnd() * 0.5, w: 1 + prnd() * 0.4, r: prnd() * 6 });
  }
  place(sageGeo, sage, sages, true);
  // scrub on the basin floor, too far away to be more than dots
  const far = [];
  for (let k = 0; k < 5000 && far.length < (coarse() ? 600 : 1000); k++) {
    const x = -1100 + prnd() * 1500, z = -1150 + prnd() * 1250;
    if (Math.hypot(x - 6, z + 2) < 70) continue;
    const y = valleyH(x, z);
    if (y > 40) continue;
    if (nA(x / 60, z / 60) > 0.2) continue;
    far.push({ x, y: y - 0.5, z, s: 5 + prnd() * 6, w: 1.3, r: prnd() * 6 });
  }
  place(sageGeo, far, greens, false);

  // ------------------------------------------------ far plateaus
  // silhouettes in the haze: flat rims, sheer sides
  const plateau = (radius, base, amp, color, seed, a0 = -3.0, a1 = -0.05) => {
    const n = makeNoise2D(seed);
    const segs = 260;
    const pos = [], idx = [];
    for (let i = 0; i <= segs; i++) {
      const a = a0 + (a1 - a0) * (i / segs);
      const x = Math.cos(a) * radius, z = Math.sin(a) * radius;
      const f = fbm(n, i / 30, 0.5, 3);
      const h = base + amp * (smoothstep(-0.12, 0.05, f) * 0.8 + 0.2 * smoothstep(0.2, 0.32, f) + 0.06 * n(i / 3, 2));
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
  plateau(3300, 120, 380, '#c4a79c', 19);
  plateau(2400, 60, 300, '#b69488', 18);
  plateau(1500, -20, 200, '#a9857a', 17);

  // ------------------------------------------------ sky
  // Gold toward the sun; opposite it, the earth's shadow on the horizon with
  // a rose band above it, as an evening sky has.
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(4500, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        zenith: { value: new THREE.Color('#87a2c2') }, horizon: { value: new THREE.Color('#efcca5') },
        glow: { value: new THREE.Color('#ffb066') }, belt: { value: new THREE.Color('#e7b3a6') }, shade: { value: new THREE.Color('#a6a7bd') },
        sunDir: { value: SUN_DIR.clone() },
      },
      vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform vec3 zenith; uniform vec3 horizon; uniform vec3 glow; uniform vec3 belt; uniform vec3 shade; uniform vec3 sunDir; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir); float h = d.y;
          float s = dot(d, sunDir);
          vec3 c = mix(horizon, zenith, smoothstep(0.0, 0.6, h));
          float anti = smoothstep(0.1, -0.7, s);
          c = mix(c, belt, anti * smoothstep(0.02, 0.09, h) * (1.0 - smoothstep(0.12, 0.34, h)) * 0.75);
          c = mix(c, shade, anti * (1.0 - smoothstep(-0.01, 0.06, h)) * 0.6);
          float g = max(s, 0.0);
          c += glow * (pow(g, 5.0) * 0.32 + pow(g, 48.0) * 0.5) * (1.0 - 0.6 * smoothstep(0.0, 0.5, h));
          c = mix(c, vec3(1.0, 0.95, 0.82), smoothstep(0.99955, 0.9998, s));
          gl_FragColor = vec4(c, 1.0); }`,
    }),
  );
  sky.frustumCulled = false;
  // the AO pass draws everything into its own depth buffer, sky included,
  // which would shade the sky: far things and sky stay out of it
  sky.userData.noAO = true;
  group.add(sky);
  const cloudTex = canvasTexture(256, 128, (ctx, w, h) => {
    const rnd = mulberry32(8);
    for (let i = 0; i < 22; i++) {
      const x = w * (0.15 + rnd() * 0.7), y = h * (0.45 + rnd() * 0.15), r = 14 + rnd() * 30;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,236,220,0.4)'); g.addColorStop(1, 'rgba(255,236,220,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
  });
  const clouds = [];
  const crnd = mulberry32(23);
  for (let i = 0; i < 6; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.5, depthWrite: false, fog: false, color: i % 2 ? '#f6d3c4' : '#f9e0c8' }));
    const a = -2.8 + crnd() * 2.6;
    s.position.set(Math.cos(a) * 2600, 420 + crnd() * 480, Math.sin(a) * 2600);
    s.scale.set(1500 + crnd() * 900, 420, 1);
    s.userData.noAO = true;
    group.add(s);
    clouds.push({ s, a, sp: 0.002 + crnd() * 0.003 });
  }

  // two ravens, wheeling on the evening air
  const birds = [];
  const birdGeo = new THREE.BufferGeometry();
  birdGeo.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0.1, 0, 0, 0, 0.06, 0, 0, -0.06, 0.5, 0.1, 0, 0, 0, -0.06, 0, 0, 0.06], 3));
  const birdMat = new THREE.MeshBasicMaterial({ color: '#2d2a28', side: THREE.DoubleSide });
  for (let i = 0; i < 2; i++) {
    const b = new THREE.Mesh(birdGeo, birdMat);
    b.scale.setScalar(1.4);
    b.userData.noAO = true;
    group.add(b);
    birds.push({ b, r: 22 + i * 7, h: 26 + i * 5, sp: 0.06 + i * 0.012, ph: i * 2.4, c: new THREE.Vector3(-60 - i * 14, 0, -40 - i * 8) });
  }

  function update(dt, t) {
    for (const cl of clouds) {
      cl.a += cl.sp * dt * 0.02;
      cl.s.position.x = Math.cos(cl.a) * 2600;
      cl.s.position.z = Math.sin(cl.a) * 2600;
    }
    for (const bd of birds) {
      const a = t * bd.sp + bd.ph;
      bd.b.position.set(bd.c.x + Math.cos(a) * bd.r, bd.h + Math.sin(a * 0.6) * 4, bd.c.z + Math.sin(a) * bd.r);
      bd.b.rotation.y = -a;
      // ravens mostly glide: a few slow beats now and then
      const flap = Math.sin(t * 4 + bd.ph) > 0.85 && Math.sin(t * 0.4 + bd.ph) > 0 ? 1 : 0.45;
      bd.b.scale.y = 0.8 + flap * 0.6;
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
      background: '#e6cdb2',
      fogExp: { color: '#e5c7a8', density: 0.00058 },
      hemi: { sky: '#c4cfdc', ground: '#b9845a', intensity: 0.3 },
      sun: { color: '#ffd9ae', intensity: 2.8, dir: SUN_DIR.clone(), radius: 4 },
      envIntensity: 0.8,
      exposure: 0.98,
    },
  };
}
