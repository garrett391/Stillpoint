// Climbing surfaces as pure functions: z(x, y) gives the wall surface depth
// (wall-local: x right, y up, +z out of the wall toward the climber/camera).
// The renderer builds meshes from the same functions so holds and bodies line up.

import { mulberry32, makeNoise2D, fbm, clamp } from '../core/util.js';

// ---------------------------------------------------------------- Gym wall
// A faceted plywood wall: a jittered grid split into flat triangles, vertical
// to ~4.6 m then leaning out at ~9 degrees.
export function makeGymWall(seed = 7) {
  const rnd = mulberry32(seed);
  const X0 = -11, X1 = 11, NX = 10;
  const ys = [0, 1.45, 2.95, 4.6, 6.05, 7.6, 9.4];
  const NY = ys.length - 1;
  const dx = (X1 - X0) / NX;
  const V = [];
  for (let j = 0; j <= NY; j++) {
    const row = [];
    for (let i = 0; i <= NX; i++) {
      let x = X0 + i * dx;
      let y = ys[j];
      const edgeX = i === 0 || i === NX;
      const edgeY = j === 0 || j === NY;
      if (!edgeX) x += (rnd() - 0.5) * 0.9;
      if (!edgeY && j !== 3) y += (rnd() - 0.5) * 0.5;
      let z = j === 0 ? 0 : rnd() < 0.3 ? 0.02 : rnd() * 0.3;
      if (j === 1) z *= 0.5;
      z += Math.max(0, y - 4.6) * 0.16;
      row.push({ x, y, z });
    }
    V.push(row);
  }
  const tris = [];
  const tones = [0, 0, 0, 1, 1, 2, 3];
  for (let j = 0; j < NY; j++) {
    for (let i = 0; i < NX; i++) {
      const a = V[j][i], b = V[j][i + 1], c = V[j + 1][i], d = V[j + 1][i + 1];
      const pair = (i + j) % 2 === 0 ? [[a, b, d], [a, d, c]] : [[a, b, c], [b, d, c]];
      for (const t of pair) {
        const [p, q, r] = t;
        const ux = q.x - p.x, uy = q.y - p.y, uz = q.z - p.z;
        const vx = r.x - p.x, vy = r.y - p.y, vz = r.z - p.z;
        let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const l = Math.hypot(nx, ny, nz) || 1;
        nx /= l; ny /= l; nz /= l;
        if (nz < 0) { nx = -nx; ny = -ny; nz = -nz; }
        tris.push({ p, q, r, n: { x: nx, y: ny, z: nz }, d: nx * p.x + ny * p.y + nz * p.z, tone: tones[Math.floor(rnd() * tones.length)], i, j });
      }
    }
  }
  const cellIndex = (x, y) => {
    const i = clamp(Math.floor((x - X0) / dx), 0, NX - 1);
    let j = 0;
    while (j < NY - 1 && y > ys[j + 1]) j++;
    return [i, j];
  };
  const inTri = (t, x, y) => {
    const { p, q, r } = t;
    const d1 = (x - q.x) * (p.y - q.y) - (p.x - q.x) * (y - q.y);
    const d2 = (x - r.x) * (q.y - r.y) - (q.x - r.x) * (y - r.y);
    const d3 = (x - p.x) * (r.y - p.y) - (r.x - p.x) * (y - p.y);
    const neg = d1 < -1e-9 || d2 < -1e-9 || d3 < -1e-9;
    const pos = d1 > 1e-9 || d2 > 1e-9 || d3 > 1e-9;
    return !(neg && pos);
  };
  const byCell = new Map();
  for (const t of tris) {
    const k = t.j * 100 + t.i;
    if (!byCell.has(k)) byCell.set(k, []);
    byCell.get(k).push(t);
  }
  function triAt(x, y) {
    x = clamp(x, X0 + 1e-4, X1 - 1e-4);
    y = clamp(y, 1e-4, ys[NY] - 1e-4);
    const [ci, cj] = cellIndex(x, y);
    for (let dj = 0; dj <= 1; dj++) {
      for (const sj of dj === 0 ? [0] : [-1, 1]) {
        for (const si of [0, -1, 1]) {
          const list = byCell.get((cj + sj) * 100 + (ci + si));
          if (!list) continue;
          for (const t of list) if (inTri(t, x, y)) return t;
        }
      }
    }
    return byCell.get(cj * 100 + ci)[0];
  }
  const tiltTop = ys[NY];
  function z(x, y) {
    if (y > tiltTop) return (tiltTop - 4.6) * 0.16;
    const t = triAt(x, y);
    return (t.d - t.n.x * x - t.n.y * y) / t.n.z;
  }
  function normal(x, y) {
    return triAt(x, y).n;
  }
  return { kind: 'gym', z, normal, tris, bounds: { x0: X0, x1: X1, y0: 0, y1: ys[NY] }, top: ys[NY] };
}

// ---------------------------------------------------------------- Crag wall
// A granite slab leaning gently back. Granite breaks into blocks along joints,
// so the surface is a set of large, nearly flat facets (each with its own
// slight tilt) meeting at rounded corners and cracks, over a slow undulation.
export function makeCragWall(seed = 31) {
  const n1 = makeNoise2D(seed);
  const n2 = makeNoise2D(seed + 11);
  const n3 = makeNoise2D(seed + 23);
  const bounds = { x0: -3.2, x1: 15, y0: 0, y1: 13.5 };
  const mesh = { x0: -7.5, x1: 23, y0: -1.2, y1: 15.5 };
  // jointing: jittered cells, taller than wide, each a tilted plane
  const CW = 2.3, CH = 3.1;
  const cellCache = new Map();
  const cell = (i, j) => {
    const key = i * 4099 + j;
    let c = cellCache.get(key);
    if (!c) {
      const r = mulberry32(((i * 73856093) ^ (j * 19349663) ^ (seed * 83492791)) >>> 0);
      r();
      c = { x: (i + 0.2 + 0.6 * r()) * CW, y: (j + 0.2 + 0.6 * r()) * CH, a: (r() - 0.5) * 0.2, bx: (r() - 0.5) * 0.1, by: (r() - 0.5) * 0.07 };
      cellCache.set(key, c);
    }
    return c;
  };
  // returns { h: blended block height, edge: 0 at a joint → 1 inside a block }
  function blocks(x, y) {
    // warp the lookup a little so joints wander instead of running dead straight
    const wx = x + 0.28 * n2(x / 2.1, y / 2.6), wy = y + 0.3 * n2(x / 2.4 + 7, y / 2.2);
    const ci = Math.floor(wx / CW), cj = Math.floor(wy / CH);
    let d1 = 1e9, d2 = 1e9, c1 = null, c2 = null;
    for (let j = cj - 1; j <= cj + 1; j++) {
      for (let i = ci - 1; i <= ci + 1; i++) {
        const c = cell(i, j);
        const d = Math.hypot((wx - c.x) * 1.25, wy - c.y);
        if (d < d1) { d2 = d1; c2 = c1; d1 = d; c1 = c; } else if (d < d2) { d2 = d; c2 = c; }
      }
    }
    const plane = (c) => c.a + c.bx * (x - c.x) + c.by * (y - c.y);
    const gap = d2 - d1;
    const t = clamp(gap / 0.22, 0, 1);
    const w = 0.5 + 0.5 * t * t * (3 - 2 * t);
    return { h: plane(c1) * w + plane(c2) * (1 - w), edge: clamp(gap / 0.09, 0, 1) };
  }
  function z(x, y) {
    // the face rolls away at the left arete and over the top
    let roll = 0;
    if (x < -3.0) roll -= (-3.0 - x) ** 2 * 0.9 + (-3.0 - x) * 0.3;
    if (y > 13.2) roll -= (y - 13.2) ** 2 * 1.4;
    const big = 0.42 * fbm(n1, x / 7.0, y / 7.0, 3);
    const b = blocks(x, y);
    const joint = -0.022 * (1 - b.edge) ** 2; // joints are slightly recessed
    const fine = 0.018 * n3(x / 0.5, y / 0.55) + 0.008 * n3(x / 0.17, y / 0.19);
    const lean = -0.085 * y; // slab: the top leans away from the climber
    return big + b.h + joint + fine + lean + roll;
  }
  function normal(x, y) {
    const e = 0.04;
    const dzdx = (z(x + e, y) - z(x - e, y)) / (2 * e);
    const dzdy = (z(x, y + e) - z(x, y - e)) / (2 * e);
    const l = Math.hypot(dzdx, dzdy, 1);
    return { x: -dzdx / l, y: -dzdy / l, z: 1 / l };
  }
  return { kind: 'crag', z, normal, bounds, mesh, top: bounds.y1, joint: (x, y) => blocks(x, y).edge };
}

// ---------------------------------------------------------------- Canyon wall
// Desert sandstone, laid down in beds. Each bed is a band of rock a metre or
// so tall with a softly rounded face; the seams between beds weather back
// into horizontal breaks, and the harder beds stand a little proud. The wall
// is near vertical, leaning back a couple of degrees.
export function makeCanyonWall(seed = 53) {
  const n1 = makeNoise2D(seed), n2 = makeNoise2D(seed + 7), n3 = makeNoise2D(seed + 19);
  const bounds = { x0: -2.6, x1: 15.6, y0: 0, y1: 12.6 };
  const mesh = { x0: -7.5, x1: 22.5, y0: -1.2, y1: 15.2 };
  const rnd = mulberry32(seed * 7 + 1);
  const beds = [];
  for (let y = -2; y < 18; ) {
    const h = 0.55 + rnd() * 1.05;
    beds.push({ y0: y, y1: y + h, p: (rnd() - 0.5) * 0.15, round: 0.025 + rnd() * 0.045, tone: rnd() });
    y += h;
  }
  // beds aren't quite level: the boundaries wander gently along the wall
  const warp = (x) => 0.16 * n2(x / 7, 0.5) + 0.04 * n2(x / 1.8, 3.3);
  // which bed (x, y) is in, how far through it (0..1) and how far (m) to its nearer seam
  // a lookup from height to bed, so the many calls per frame of mesh stay cheap
  const LO = beds[0].y0, STEP = 0.01, idx = new Uint8Array(Math.ceil((beds[beds.length - 1].y1 - LO) / STEP) + 1);
  for (let i = 0, k = 0; i < idx.length; i++) {
    while (k < beds.length - 1 && LO + i * STEP >= beds[k].y1) k++;
    idx[i] = k;
  }
  function bedAt(x, y) {
    const wy = y - warp(x);
    let k = idx[clamp(Math.floor((wy - LO) / STEP), 0, idx.length - 1)];
    while (k < beds.length - 1 && wy >= beds[k].y1) k++;
    while (k > 0 && wy < beds[k].y0) k--;
    const b = beds[k], h = b.y1 - b.y0;
    const t = clamp((wy - b.y0) / h, 0, 1);
    return { k, b, t, d: Math.min(t, 1 - t) * h, up: t > 0.5 };
  }
  // how far each bed stands out, varying slowly along it
  const proud = (k, x) => beds[k].p + 0.045 * n3(x / 2.6, k * 1.7);
  function z(x, y) {
    const { k, b, t, d, up } = bedAt(x, y);
    // blend half-way to the neighbouring bed at the seam so the face stays continuous
    const nb = clamp(k + (up ? 1 : -1), 0, beds.length - 1);
    const s = clamp(d / 0.16, 0, 1);
    const p = proud(k, x) + (proud(nb, x) - proud(k, x)) * 0.5 * (1 - s * s * (3 - 2 * s));
    const bulge = b.round * Math.sin(Math.PI * t);
    const g = clamp(d / 0.07, 0, 1);
    const seam = -0.032 * (1 - g * g * (3 - 2 * g));
    const big = 0.38 * fbm(n1, x / 6.5, y / 8, 3);
    const fine = 0.012 * n3(x / 0.45, y / 0.5) + 0.005 * n3(x / 0.15, y / 0.17);
    let roll = 0;
    if (x < -2.3) roll -= (-2.3 - x) ** 2 * 0.95 + (-2.3 - x) * 0.3;
    if (y > 12.3) roll -= (y - 12.3) ** 2 * 1.3;
    return big + p + bulge + seam + fine - 0.035 * y + roll;
  }
  function normal(x, y) {
    const e = 0.04;
    const dzdx = (z(x + e, y) - z(x - e, y)) / (2 * e);
    const dzdy = (z(x, y + e) - z(x, y - e)) / (2 * e);
    const l = Math.hypot(dzdx, dzdy, 1);
    return { x: -dzdx / l, y: -dzdy / l, z: 1 / l };
  }
  return { kind: 'canyon', z, normal, bounds, mesh, top: bounds.y1, bedAt };
}
