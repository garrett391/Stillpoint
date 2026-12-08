// Outdoor: a granite slab above a lake, conifers, layered ridges fading into
// morning haze. Everything is generated; nothing is loaded.
import * as THREE from 'three';
import { makeNoise2D, fbm, mulberry32, clamp } from '../core/util.js';
import { canvasTexture } from './geom.js';

const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

export function buildCrag(wall) {
  const group = new THREE.Group();
  group.name = 'crag';
  const nA = makeNoise2D(101), nB = makeNoise2D(202), nC = makeNoise2D(303);
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.95, metalness: 0, ...o });
  const c = new THREE.Color();
  const cols = {
    gray: new THREE.Color('#a39e95'), warm: new THREE.Color('#b1a593'), cool: new THREE.Color('#8f8c87'),
    streak: new THREE.Color('#77736d'), lichen: new THREE.Color('#8f977a'), olive: new THREE.Color('#7c8462'),
    light: new THREE.Color('#bdb7ab'),
  };

  // ------------------------------------------------ the climbing face
  {
    const M = wall.mesh;
    const nx = 210, ny = 124;
    const g = new THREE.PlaneGeometry(M.x1 - M.x0, M.y1 - M.y0, nx, ny);
    g.translate((M.x0 + M.x1) / 2, (M.y0 + M.y1) / 2, 0);
    const p = g.attributes.position;
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      const z = wall.z(x, y);
      p.setZ(i, z);
      const n1 = fbm(nA, x / 3.5, y / 3.5, 3) * 0.5 + 0.5;
      c.copy(cols.gray).lerp(cols.warm, smoothstep(0.45, 0.75, n1)).lerp(cols.cool, smoothstep(0.5, 0.2, n1) * 0.7);
      const streak = smoothstep(0.35, 0.75, nB(x * 2.2, y * 0.18) * 0.5 + 0.5) * smoothstep(13, 6, y);
      c.lerp(cols.streak, streak * 0.45);
      const lich = smoothstep(0.62, 0.8, nC(x / 1.2, y / 1.2) * 0.5 + 0.5);
      c.lerp(nC(x * 3, y * 3) > 0 ? cols.lichen : cols.olive, lich * 0.55);
      // recesses darker, edges lighter
      const zs = (wall.z(x + 0.35, y) + wall.z(x - 0.35, y) + wall.z(x, y + 0.35) + wall.z(x, y - 0.35)) / 4;
      const cav = clamp((z - zs) * 6, -1, 1);
      c.multiplyScalar(1 + cav * 0.12);
      if (cav > 0.3) c.lerp(cols.light, (cav - 0.3) * 0.3);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.computeVertexNormals();
    const grain = canvasTexture(256, 256, (ctx, w, h) => {
      const rnd = mulberry32(8);
      ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 14000; i++) {
        const v = rnd() < 0.5 ? 40 + rnd() * 50 : 170 + rnd() * 80;
        ctx.fillStyle = `rgba(${v},${v},${v},${0.25 + rnd() * 0.5})`;
        const r = 0.6 + rnd() * 1.8;
        ctx.beginPath(); ctx.arc(rnd() * w, rnd() * h, r, 0, Math.PI * 2); ctx.fill();
      }
    }, { repeat: true, srgb: false });
    grain.channel = 1;
    // large, non-repeating detail: cracks, fractures, lichen specks, quartz
    const W = 2048, H = 1152;
    const detail = canvasTexture(W, H, (ctx) => {
      const rnd = mulberry32(17);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
      const pxm = W / (M.x1 - M.x0);
      const crack = (x0, y0, len, dir, wob, width) => {
        let x = x0, y = y0;
        const pts = [[x, y]];
        for (let i = 0; i < len; i++) {
          x += Math.sin(dir) * 6 + (rnd() - 0.5) * wob;
          y += Math.cos(dir) * 6 + (rnd() - 0.5) * wob * 0.4;
          dir += (rnd() - 0.5) * 0.25;
          pts.push([x, y]);
        }
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = width + 1.0;
        ctx.beginPath(); pts.forEach(([a, b], i) => (i ? ctx.lineTo(a + 1.2, b + 1) : ctx.moveTo(a + 1.2, b + 1))); ctx.stroke();
        ctx.strokeStyle = 'rgba(70,64,58,0.36)'; ctx.lineWidth = width;
        ctx.beginPath(); pts.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.stroke();
      };
      for (let i = 0; i < 12; i++) crack(rnd() * W, rnd() * H * 0.3, 40 + rnd() * 120, (rnd() - 0.5) * 0.5, 5, 0.9 + rnd() * 1.1);
      for (let i = 0; i < 22; i++) crack(rnd() * W, rnd() * H, 6 + rnd() * 22, Math.PI / 2 + (rnd() - 0.5) * 0.8, 3, 0.6 + rnd() * 0.7);
      for (let i = 0; i < 5200; i++) {
        const x = rnd() * W, y = rnd() * H, r = 0.5 + rnd() * 1.3;
        const k = rnd();
        ctx.fillStyle = k < 0.4 ? `rgba(120,130,95,${0.12 + rnd() * 0.2})` : k < 0.75 ? `rgba(255,255,250,${0.2 + rnd() * 0.25})` : `rgba(70,66,60,${0.1 + rnd() * 0.15})`;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
      void pxm;
    });
    const uv = g.attributes.uv;
    const uv1 = new Float32Array(uv.count * 2);
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, (p.getX(i) - M.x0) / (M.x1 - M.x0), (p.getY(i) - M.y0) / (M.y1 - M.y0));
      uv1[i * 2] = p.getX(i) / 0.9; uv1[i * 2 + 1] = p.getY(i) / 0.9;
    }
    g.setAttribute('uv1', new THREE.BufferAttribute(uv1, 2));
    const face = new THREE.Mesh(g, std({ vertexColors: true, map: detail, bumpMap: grain, bumpScale: 1.6, side: THREE.DoubleSide }));
    face.receiveShadow = true;
    face.castShadow = true;
    group.add(face);
  }

  // rock mass behind the face (the tower the face belongs to)
  const rockMat = std({ vertexColors: true, flatShading: true });
  const rockBlob = (cx, cy, cz, sx, sy, sz, seed, detail = 3) => {
    const g = new THREE.IcosahedronGeometry(1, detail);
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
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, rockMat);
    m.castShadow = true; m.receiveShadow = true;
    group.add(m);
    return m;
  };
  rockBlob(9, -14, -12, 17, 27, 11, 5, 4);
  rockBlob(-6, -24, -14, 9, 24, 10, 6);
  rockBlob(25, -10, -8, 10, 20, 9, 7);
  // boulders at the base
  const brnd = mulberry32(44);
  for (let i = 0; i < 9; i++) {
    const x = -4 + brnd() * 24, z = 2.5 + brnd() * 6, s = 0.3 + brnd() * 0.8;
    rockBlob(x, s * 0.3, z, s * 1.3, s * 0.8, s, 50 + i, 2);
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
    const grass = new THREE.Color('#7f8458'), dry = new THREE.Color('#a29773'), dirt = new THREE.Color('#8c7c63'), moss = new THREE.Color('#6a7449');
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
    const m = new THREE.Mesh(g, std({ vertexColors: true }));
    m.receiveShadow = true;
    group.add(m);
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
    group.add(new THREE.Mesh(g, std({ vertexColors: true })));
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
  const placeTrees = (list, cast) => {
    const im = new THREE.InstancedMesh(treeGeo, treeMat, list.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3();
    list.forEach((t, i) => {
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), t.r);
      s.set(t.s * 0.9, t.s, t.s * 0.9);
      m4.compose(v.set(t.x, t.y, t.z), q, s);
      im.setMatrixAt(i, m4);
      im.setColorAt(i, tints[i % tints.length]);
    });
    im.castShadow = cast;
    im.receiveShadow = true;
    group.add(im);
    return im;
  };
  const trnd = mulberry32(71);
  const far = [];
  const farCount = matchMedia('(pointer: coarse)').matches ? 900 : 1400;
  for (let k = 0; k < 6000 && far.length < farCount; k++) {
    const x = -1100 + trnd() * 1500, z = -1150 + trnd() * 1250;
    if (Math.hypot(x - 6, z + 2) < 60) continue;
    const y = valleyH(x, z);
    if (y < -86 || y > 140) continue;
    if (nA(x / 70, z / 70) > 0.45) continue; // clearings
    far.push({ x, y: y - 0.5, z, s: 9 + trnd() * 9, r: trnd() * 6 });
  }
  placeTrees(far, false);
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
  placeTrees(near, true);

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
    group.add(b);
    birds.push({ b, r: 26 + i * 9, h: 22 + i * 4, sp: 0.07 + i * 0.015, ph: i * 1.7, c: new THREE.Vector3(-70 - i * 10, 0, -50 - i * 6) });
  }

  function update(dt, t) {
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
    env: {
      background: '#dfe2df',
      fogExp: { color: '#dde0dc', density: 0.00068 },
      hemi: { sky: '#d5dde2', ground: '#8e8b6f', intensity: 1.0 },
      sun: { color: '#fff0d8', intensity: 2.6, dir: new THREE.Vector3(-0.5, 0.72, 0.48).normalize() },
      envIntensity: 0.28,
      exposure: 1.0,
    },
  };
}
