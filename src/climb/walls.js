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
// Weathered granite-ish slab leaning back slightly. Smooth noise at several
// scales; hold geometry sits on top of it.
export function makeCragWall(seed = 31) {
  const n1 = makeNoise2D(seed);
  const n2 = makeNoise2D(seed + 11);
  const n3 = makeNoise2D(seed + 23);
  const bounds = { x0: -3.2, x1: 15, y0: 0, y1: 13.5 };
  const mesh = { x0: -7.5, x1: 23, y0: -1.2, y1: 15.5 };
  function z(x, y) {
    // the face rolls away at the left arete and over the top
    let roll = 0;
    if (x < -3.0) roll -= (-3.0 - x) ** 2 * 0.9 + (-3.0 - x) * 0.3;
    if (y > 13.2) roll -= (y - 13.2) ** 2 * 1.4;
    const big = 0.6 * fbm(n1, x / 6.0, y / 6.0, 3);
    const mid = 0.2 * n2(x / 1.5, y / 1.7);
    const r = 1 - Math.abs(n3(x / 2.4 + 9, y / 0.95));
    const flake = 0.07 * r * r * r;
    const fine = 0.03 * n3(x / 0.38, y / 0.42);
    // gentle horizontal bands, like weathered bedding planes
    const band = 0.05 * Math.sin(y * 1.9 + 0.8 * n1(x / 3, y / 9));
    const lean = -0.085 * y; // slab: top leans away from the climber
    return big + mid + flake + fine + band + lean + roll;
  }
  function normal(x, y) {
    const e = 0.03;
    const dzdx = (z(x + e, y) - z(x - e, y)) / (2 * e);
    const dzdy = (z(x, y + e) - z(x, y - e)) / (2 * e);
    const l = Math.hypot(dzdx, dzdy, 1);
    return { x: -dzdx / l, y: -dzdy / l, z: 1 / l };
  }
  return { kind: 'crag', z, normal, bounds, mesh, top: bounds.y1 };
}
