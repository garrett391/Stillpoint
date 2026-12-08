// Procedural surface textures. Nothing is loaded: every map is drawn once at
// start-up from seeded noise, so materials stay tactile (grit, weave, grain)
// without shipping image files.
import * as THREE from 'three';
import { makeNoise2D, mulberry32 } from '../core/util.js';

const cache = new Map();
const memo = (key, make) => {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key);
};

function finish(tex, { srgb = false, repeat = true, aniso = 8 } = {}) {
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = aniso;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.needsUpdate = true;
  return tex;
}

// Tileable height field sampled from simplex noise on a torus-free trick:
// blend four offset samples so the texture wraps without seams.
function tileable(noise, x, y, period) {
  const u = x / period, v = y / period;
  const a = noise(x, y), b = noise(x - period, y), c = noise(x, y - period), d = noise(x - period, y - period);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

// height(u, v) in arbitrary units, u/v in 0..1 → tangent-space normal map
export function normalFromHeight(size, heightFn, strength = 1) {
  const h = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) h[y * size + x] = heightFn(x / size, y / size);
  const data = new Uint8Array(size * size * 4);
  const at = (x, y) => h[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      const l = Math.hypot(dx, dy, 1);
      const k = (y * size + x) * 4;
      data[k] = (-dx / l * 0.5 + 0.5) * 255;
      data[k + 1] = (-dy / l * 0.5 + 0.5) * 255;
      data[k + 2] = (1 / l * 0.5 + 0.5) * 255;
      data[k + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.flipY = false;
  return finish(tex);
}

export function canvasTexture(w, h, draw, opts = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  return finish(new THREE.CanvasTexture(c), { srgb: true, repeat: false, ...opts });
}

// Fine sandy grit: textured wall paint, polyurethane holds, weathered rock.
export const gritNormal = (seed = 1, strength = 1.6) => memo(`grit${seed}:${strength}`, () => {
  const n1 = makeNoise2D(seed), n2 = makeNoise2D(seed + 7);
  const S = 256;
  return normalFromHeight(S, (u, v) => {
    const x = u * S, y = v * S;
    return 0.55 * tileable(n1, x / 2.2, y / 2.2, S / 2.2) + 0.45 * tileable(n2, x / 5.5, y / 5.5, S / 5.5);
  }, strength);
});

// Woven cloth: two sets of threads.
export const weaveNormal = (strength = 1.2) => memo(`weave${strength}`, () => {
  const S = 128, n = makeNoise2D(5);
  return normalFromHeight(S, (u, v) => {
    const a = Math.sin(u * Math.PI * 2 * 32), b = Math.sin(v * Math.PI * 2 * 32);
    return 0.5 * a * b + 0.5 * Math.max(a, b) + 0.15 * tileable(n, u * S / 3, v * S / 3, S / 3);
  }, strength);
});

// Soft, broad undulation: vinyl mats, painted plaster, poured concrete.
export const softNormal = (seed = 3, strength = 0.8) => memo(`soft${seed}:${strength}`, () => {
  const n1 = makeNoise2D(seed), n2 = makeNoise2D(seed + 3);
  const S = 256;
  return normalFromHeight(S, (u, v) => {
    const x = u * S, y = v * S;
    return tileable(n1, x / 28, y / 28, S / 28) + 0.25 * tileable(n2, x / 3, y / 3, S / 3);
  }, strength);
});

// Wood: long grain lines with gentle waviness. Returns { map, normalMap }.
export const wood = (tone = 'ash') => memo(`wood${tone}`, () => {
  const W = 512, H = 512;
  const base = { ash: [205, 176, 138], oak: [176, 138, 98], dark: [128, 98, 70] }[tone] || [205, 176, 138];
  const n = makeNoise2D(tone.length * 13 + 2), n2 = makeNoise2D(41);
  const grainAt = (u, v) => {
    const wob = tileable(n, u * 6, v * 1.5, 6) * 0.06 + tileable(n2, u * 2, v * 0.6, 2) * 0.1;
    const g = Math.sin((u + wob) * Math.PI * 2 * 34);
    const g2 = Math.sin((u + wob * 1.7) * Math.PI * 2 * 91 + 1.3);
    return 0.6 * g + 0.4 * g2;
  };
  const map = canvasTexture(W, H, (ctx) => {
    const img = ctx.createImageData(W, H);
    const rnd = mulberry32(9);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const g = grainAt(x / W, y / H);
        const broad = tileable(n2, x / 90, y / 300, W / 90) * 0.06;
        const k = 1 + g * 0.045 + broad + (rnd() - 0.5) * 0.02;
        const i = (y * W + x) * 4;
        img.data[i] = base[0] * k; img.data[i + 1] = base[1] * k; img.data[i + 2] = base[2] * k; img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, { repeat: true });
  const normalMap = normalFromHeight(256, (u, v) => grainAt(u, v) * 0.5, 0.9);
  return { map, normalMap };
});

// Board-formed / polished concrete: cloudy tone variation and pinholes.
export const concrete = (seed = 11, base = [198, 192, 184]) => memo(`conc${seed}${base}`, () => {
  const S = 512;
  const n1 = makeNoise2D(seed), n2 = makeNoise2D(seed + 5);
  return canvasTexture(S, S, (ctx) => {
    const img = ctx.createImageData(S, S);
    const rnd = mulberry32(seed);
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const cloud = tileable(n1, x / 110, y / 110, S / 110) * 0.05 + tileable(n2, x / 34, y / 34, S / 34) * 0.03;
        const k = 1 + cloud + (rnd() - 0.5) * 0.025;
        const i = (y * S + x) * 4;
        img.data[i] = base[0] * k; img.data[i + 1] = base[1] * k; img.data[i + 2] = base[2] * k; img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(90,84,76,${0.08 + rnd() * 0.14})`;
      ctx.beginPath(); ctx.arc(rnd() * S, rnd() * S, 0.5 + rnd() * 1.1, 0, Math.PI * 2); ctx.fill();
    }
  }, { repeat: true });
});

// Round soft-edged sprite (chalk dust, contact shadows).
export const softDisc = (inner = 0, color = '255,255,255') => memo(`disc${inner}${color}`, () =>
  canvasTexture(64, 64, (ctx, w) => {
    const g = ctx.createRadialGradient(w / 2, w / 2, w * inner, w / 2, w / 2, w / 2);
    g.addColorStop(0, `rgba(${color},1)`);
    g.addColorStop(0.5, `rgba(${color},0.45)`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, w);
  }));
