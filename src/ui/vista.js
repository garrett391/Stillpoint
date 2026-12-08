// The start page: a quiet landscape, painted once (dawn over a lake, ridges
// going back into haze, pines on the near shore), with a little drifting
// mist, a glint on the water and a few birds on top. It's drawn in 2D from
// seeded noise, so nothing is loaded, it fits any screen, and the 3D scene
// can rest while it's up.
import { makeNoise2D, fbm, mulberry32, clamp, smooth } from '../core/util.js';

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const rgba = (c, a = 1) => `rgba(${c.map(Math.round).join(',')},${a})`;

const SKY_TOP = hex('#b2c1cb'), SKY_MID = hex('#dcdad2'), SKY_LOW = hex('#f2d8bd');
const GLOW = hex('#fde6c8'), HAZE = hex('#ebdfcf'), CLOUD = hex('#fff6ea');
const WATER_DEEP = hex('#7d909a');
const PINE = hex('#344038'), ROCK = hex('#4b4d4a'), ROCK_LIT = hex('#8a857c');
const SVGNS = 'http://www.w3.org/2000/svg';

export class Vista {
  constructor(host) {
    const root = (this.root = document.createElement('div'));
    root.className = 'vista';
    root.setAttribute('aria-hidden', 'true');
    this.base = document.createElement('canvas');
    this.glints = [0, 1].map((i) => {
      const c = document.createElement('canvas');
      c.className = `glint g${i}`;
      return c;
    });
    this.mists = [0, 1].map((i) => {
      const m = document.createElement('i');
      m.className = `mist m${i}`;
      return m;
    });
    const birds = document.createElementNS(SVGNS, 'svg');
    birds.setAttribute('class', 'birds');
    birds.setAttribute('viewBox', '0 0 120 40');
    for (const [x, y, s] of [[10, 18, 1], [34, 10, 0.8], [52, 24, 0.7]]) {
      const g = document.createElementNS(SVGNS, 'g');
      g.setAttribute('transform', `translate(${x} ${y}) scale(${s})`);
      const p = document.createElementNS(SVGNS, 'path');
      p.setAttribute('d', 'M-8 0 Q-4 -4.5 0 0 Q4 -4.5 8 0');
      p.style.animationDelay = `${-x / 40}s`;
      g.appendChild(p);
      birds.appendChild(g);
    }
    root.append(this.base, ...this.glints, ...this.mists, birds);
    host.prepend(root);
    this.host = host;
    this.key = '';
    addEventListener('resize', () => {
      clearTimeout(this.rt);
      this.rt = setTimeout(() => { if (!host.classList.contains('hidden')) this.paint(); }, 180);
    });
  }

  paint() {
    const W = innerWidth, H = innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const key = `${W}x${H}@${dpr}`;
    if (key === this.key) return;
    this.key = key;
    const portrait = W / H < 0.85;
    const L = H * (portrait ? 0.64 : 0.65); // where the water starts
    const sun = { x: W * (portrait ? 0.56 : 0.62), y: L - H * 0.268 };
    const setup = (c) => {
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      const ctx = c.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return ctx;
    };
    const ctx = setup(this.base);
    const rnd = mulberry32(7);

    // ---------------------------------------------- sky
    let g = ctx.createLinearGradient(0, 0, 0, L);
    g.addColorStop(0, rgba(SKY_TOP));
    g.addColorStop(0.5, rgba(SKY_MID));
    g.addColorStop(1, rgba(SKY_LOW));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, L + 1);
    const glow = (r, a) => {
      const gg = ctx.createRadialGradient(sun.x, sun.y, 0, sun.x, sun.y, r);
      gg.addColorStop(0, rgba(GLOW, a));
      gg.addColorStop(1, rgba(GLOW, 0));
      ctx.fillStyle = gg;
      ctx.fillRect(0, 0, W, L);
    };
    glow(H * 0.62, 0.55);
    glow(H * 0.16, 0.5);
    // long thin clouds, lit from below by the sun
    for (let i = 0; i < 6; i++) {
      const y = sun.y - H * (0.06 + rnd() * 0.3), x0 = rnd() * W, len = W * (0.12 + rnd() * 0.2) + H * 0.08;
      const near = clamp(1 - Math.hypot(x0 - sun.x, (y - sun.y) * 2) / (H * 0.9), 0, 1);
      for (let j = 0; j < 4; j++) {
        const th = H * (0.008 + rnd() * 0.014), x = x0 + (rnd() - 0.5) * len, yy = y + (rnd() - 0.5) * th * 1.4;
        const l = len * (0.35 + rnd() * 0.5);
        ctx.save();
        ctx.translate(x, yy);
        ctx.scale(l / th, 1);
        const cg = ctx.createRadialGradient(0, 0, 0, 0, 0, th);
        cg.addColorStop(0, rgba(CLOUD, 0.12 + near * 0.2));
        cg.addColorStop(1, rgba(CLOUD, 0));
        ctx.fillStyle = cg;
        ctx.fillRect(-th, -th, th * 2, th * 2);
        ctx.restore();
      }
    }
    // the sun, low and soft
    {
      const r = H * 0.02;
      let sg = ctx.createRadialGradient(sun.x, sun.y, r, sun.x, sun.y, r * 5);
      sg.addColorStop(0, 'rgba(250,222,180,0.55)');
      sg.addColorStop(1, 'rgba(250,222,180,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(sun.x - r * 5, sun.y - r * 5, r * 10, r * 10);
      sg = ctx.createRadialGradient(sun.x, sun.y, r * 0.75, sun.x, sun.y, r * 1.15);
      sg.addColorStop(0, 'rgba(255,248,234,1)');
      sg.addColorStop(1, 'rgba(255,244,226,0)');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(sun.x, sun.y, r * 1.15, 0, Math.PI * 2); ctx.fill();
    }

    // ---------------------------------------------- ridges, far to near
    // Each is a little lower, darker and greener; mist pools in the valley
    // between one and the next. Pines stand along the nearer crests.
    const ridges = [
      { base: 0.235, amp: 0.13, period: 0.5, col: '#aeb7bc', peaky: 0.75, seed: 3 },
      { base: 0.165, amp: 0.095, period: 0.38, col: '#9ca7aa', peaky: 0.6, seed: 4 },
      { base: 0.105, amp: 0.07, period: 0.3, col: '#89958f', peaky: 0.45, seed: 5, trees: 0.008 },
      { base: 0.055, amp: 0.045, period: 0.24, col: '#6f7d72', peaky: 0.3, seed: 6, trees: 0.013 },
      { base: 0.014, amp: 0.026, period: 0.18, col: '#55625a', peaky: 0.15, seed: 8, trees: 0.022 },
    ];
    const lines = [];
    ridges.forEach((R, ri) => {
      const n = makeNoise2D(R.seed);
      const base = L - R.base * H, amp = R.amp * H, per = R.period * H;
      const col = hex(R.col);
      // the left side sits lower on wide screens, so the title has clear sky
      const env = (x) => (portrait ? 1 : 0.6 + 0.5 * smooth(clamp(x / W, 0, 1)));
      const y = (x) => {
        // ridged noise for crests with shoulders and sub-peaks, over a
        // rolling base, and a slow swell so no two peaks stand the same height
        let p = 0, a = 1, f = 1 / per, tot = 0;
        for (let o = 0; o < 4; o++) {
          p += a * Math.pow(1 - Math.abs(n(x * f, 0.37 + o * 7.1)), 2);
          tot += a; a *= 0.42; f *= 2.2;
        }
        p /= tot;
        const roll = fbm(n, x / (per * 0.55), 4.1, 3) * 0.5 + 0.5;
        const swell = 0.55 + 0.45 * (n(x / (per * 2.6), 2.2) * 0.5 + 0.5);
        return base - amp * env(x) * swell * (R.peaky * p + (1 - R.peaky) * roll);
      };
      const step = 2;
      const pts = [];
      for (let x = -step; x <= W + step; x += step) pts.push([x, y(x)]);
      lines.push({ pts, y });
      ctx.beginPath();
      ctx.moveTo(-step, L + 2);
      for (const [x, yy] of pts) ctx.lineTo(x, yy);
      ctx.lineTo(W + step, L + 2);
      ctx.closePath();
      const top = base - amp;
      const rg = ctx.createLinearGradient(0, top, 0, base + H * 0.02);
      rg.addColorStop(0, rgba(col));
      rg.addColorStop(1, rgba(mix(col, HAZE, 0.42)));
      ctx.fillStyle = rg;
      ctx.fill();
      if (R.trees) {
        // pines along the crest, thinned out in clearings
        const tr = mulberry32(R.seed * 31);
        ctx.fillStyle = rgba(col);
        for (let x = -4; x < W + 4; x += 1.6 + tr() * 3.2) {
          if (n(x / (per * 0.6), 9.3) > 0.25) continue;
          const h = R.trees * H * (0.6 + tr() * 0.7), w = h * 0.32;
          const b = y(x) + h * 0.25;
          ctx.beginPath();
          ctx.moveTo(x - w, b); ctx.lineTo(x, b - h); ctx.lineTo(x + w, b);
          ctx.fill();
        }
      }
      // mist lying in front of this ridge's foot
      if (ri < ridges.length - 1) {
        const mh = H * (0.03 + 0.012 * (ridges.length - ri));
        const mg = ctx.createLinearGradient(0, base - mh, 0, base + mh * 0.3);
        mg.addColorStop(0, rgba(HAZE, 0));
        mg.addColorStop(1, rgba(HAZE, 0.6));
        ctx.fillStyle = mg;
        ctx.fillRect(0, base - mh, W, L - base + mh + 1);
      }
    });

    // ---------------------------------------------- the lake
    // The scene above, mirrored and softened, over water that darkens toward us.
    const band = Math.min(L, H - L); // the reflection reaches the bottom edge
    {
      const k = 5;
      const small = document.createElement('canvas');
      small.width = Math.max(1, Math.round(W / k)); small.height = Math.max(1, Math.round(band / k));
      const sc = small.getContext('2d');
      sc.drawImage(this.base, 0, (L - band) * dpr, W * dpr, band * dpr, 0, 0, small.width, small.height);
      g = ctx.createLinearGradient(0, L, 0, H);
      g.addColorStop(0, rgba(mix(SKY_LOW, SKY_MID, 0.5)));
      g.addColorStop(0.45, rgba(mix(SKY_MID, SKY_TOP, 0.6)));
      g.addColorStop(1, rgba(mix(SKY_TOP, WATER_DEEP, 0.55)));
      ctx.fillStyle = g;
      ctx.fillRect(0, L, W, H - L);
      ctx.save();
      ctx.beginPath(); ctx.rect(0, L, W, H - L); ctx.clip();
      ctx.translate(0, 2 * L);
      ctx.scale(1, -1);
      ctx.globalAlpha = 0.62;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(small, 0, L - band, W, band);
      ctx.restore();
      // fade the reflection out with distance
      g = ctx.createLinearGradient(0, L, 0, H);
      g.addColorStop(0, rgba(mix(SKY_MID, SKY_TOP, 0.5), 0));
      g.addColorStop(clamp(band * 0.95 / (H - L), 0.2, 0.95), rgba(mix(SKY_MID, SKY_TOP, 0.65), 0.82));
      g.addColorStop(1, rgba(mix(SKY_TOP, WATER_DEEP, 0.45), 0.85));
      ctx.fillStyle = g;
      ctx.fillRect(0, L, W, H - L);
    }
    // ripples: short level strokes, wider apart as the water comes closer
    for (let y = L + 1.5; y < H; ) {
      const d = (y - L) / (H - L);
      const count = 2 + Math.floor(rnd() * 3);
      for (let i = 0; i < count; i++) {
        const x = rnd() * W, len = (8 + rnd() * 60) * (1 + d * 3);
        const light = rnd() < 0.62;
        ctx.strokeStyle = light ? `rgba(255,250,242,${0.1 + rnd() * 0.16})` : `rgba(58,68,72,${0.04 + rnd() * 0.05})`;
        ctx.lineWidth = 0.6 + d * 1.1;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
      }
      y += 1.2 + d * d * 16 + rnd() * 2;
    }
    // the water's edge catches the light
    ctx.fillStyle = 'rgba(255,250,240,0.55)';
    for (let x = 0; x < W; x += 3 + rnd() * 20) ctx.fillRect(x, L - 0.4, 2 + rnd() * 26, 0.9);

    // ---------------------------------------------- foreground
    // A granite shoulder in the near corner with two pines on it, and
    // someone sitting at the top of it, looking out.
    {
      const s = Math.min(H * 0.9, W * 1.25);
      const ox = W, oy = H;
      const nr = makeNoise2D(21);
      const x0 = ox - s * 0.64, xt = ox - s * 0.27;
      // the rock's skyline: a rounded dome rising out of the water, a little
      // lumpy, as granite weathers
      const edge = (x) => {
        const t = clamp((x - x0) / (xt - x0), 0, 1);
        let y = oy + 2 - s * 0.215 * Math.pow(smooth(t), 0.7);
        if (x > xt) y -= (x - xt) / (ox - xt) * s * 0.035;
        return y + s * (0.005 * nr(x / (s * 0.05), 1.5) + 0.002 * nr(x / (s * 0.012), 4.5)) * clamp(t * 3, 0, 1);
      };
      const pts = [];
      for (let x = x0; x <= ox + 2; x += 2) pts.push([x, edge(x)]);
      ctx.beginPath();
      ctx.moveTo(x0, oy + 2);
      for (const [x, y] of pts) ctx.lineTo(x, y);
      ctx.lineTo(ox + 2, oy + 2);
      ctx.closePath();
      g = ctx.createLinearGradient(x0, oy - s * 0.22, ox - s * 0.25, oy);
      g.addColorStop(0, rgba(mix(ROCK, ROCK_LIT, 0.5)));
      g.addColorStop(0.4, rgba(ROCK));
      g.addColorStop(1, rgba(mix(ROCK, PINE, 0.55)));
      ctx.fillStyle = g;
      ctx.fill();
      ctx.save();
      ctx.clip();
      // the sunlit rim along its top, and a few joints running down the face
      ctx.lineCap = 'round';
      ctx.strokeStyle = rgba(ROCK_LIT, 0.6);
      ctx.lineWidth = Math.max(1, s * 0.0045);
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y + 0.6) : ctx.moveTo(x, y + 0.6)));
      ctx.stroke();
      const cr = mulberry32(12);
      ctx.strokeStyle = rgba(mix(ROCK, PINE, 0.7), 0.55);
      ctx.lineWidth = Math.max(0.8, s * 0.0022);
      for (let i = 0; i < 5; i++) {
        const x = x0 + s * (0.12 + i * 0.1 + cr() * 0.05);
        let y = edge(x) + s * 0.01, xx = x;
        ctx.beginPath(); ctx.moveTo(xx, y);
        for (let k = 0; k < 5; k++) { xx += s * (0.004 + cr() * 0.012); y += s * (0.02 + cr() * 0.025); ctx.lineTo(xx, y); }
        ctx.stroke();
      }
      ctx.restore();
      // pines
      const pine = (x, y, h, seed) => {
        const r = mulberry32(seed);
        ctx.fillStyle = rgba(PINE);
        ctx.fillRect(x - h * 0.012, y - h * 0.2, h * 0.024, h * 0.22);
        const tiers = 11;
        ctx.beginPath();
        ctx.moveTo(x, y - h);
        for (let i = 1; i <= tiers; i++) {
          const t = i / tiers, w = h * 0.2 * Math.pow(t, 0.85) * (0.75 + r() * 0.5);
          ctx.lineTo(x + w, y - h + t * h * 0.84);
          ctx.lineTo(x + w * 0.35, y - h + t * h * 0.84 - h * 0.012);
        }
        for (let i = tiers; i >= 1; i--) {
          const t = i / tiers, w = h * 0.2 * Math.pow(t, 0.85) * (0.75 + r() * 0.5);
          ctx.lineTo(x - w * 0.35, y - h + t * h * 0.84 - h * 0.012);
          ctx.lineTo(x - w, y - h + t * h * 0.84);
        }
        ctx.closePath();
        ctx.fill();
      };
      pine(ox - s * 0.07, edge(ox - s * 0.07) + s * 0.004, s * 0.42, 5);
      pine(ox - s * 0.15, edge(ox - s * 0.15) + s * 0.004, s * 0.27, 9);
      // the climber: sitting on the top of the rock, knees up, facing the water
      const u = s * 0.0115;
      const fx = xt - s * 0.03, fy = edge(xt - s * 0.03) + s * 0.003;
      ctx.fillStyle = rgba(mix(PINE, ROCK, 0.3));
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = u * 0.9;
      ctx.beginPath(); // back, from hip to shoulder, leaning forward a little
      ctx.moveTo(fx, fy - u * 0.4); ctx.lineTo(fx - u * 0.55, fy - u * 2.6); ctx.stroke();
      ctx.lineWidth = u * 0.75;
      ctx.beginPath(); // thigh up to the knee, shin down to the rock
      ctx.moveTo(fx, fy - u * 0.4); ctx.lineTo(fx - u * 1.6, fy - u * 1.5); ctx.lineTo(fx - u * 2.1, fy); ctx.stroke();
      ctx.lineWidth = u * 0.5;
      ctx.beginPath(); // arm wrapped round the knee
      ctx.moveTo(fx - u * 0.5, fy - u * 2.3); ctx.lineTo(fx - u * 1.3, fy - u * 1.3); ctx.lineTo(fx - u * 1.75, fy - u * 1.25); ctx.stroke();
      ctx.beginPath();
      ctx.arc(fx - u * 0.75, fy - u * 3.35, u * 0.62, 0, Math.PI * 2);
      ctx.fill();
    }

    // ---------------------------------------------- grain, like paper
    {
      const t = document.createElement('canvas');
      t.width = t.height = 128;
      const tc = t.getContext('2d');
      const img = tc.createImageData(128, 128);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = rnd() < 0.5 ? 0 : 255;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = rnd() * 16;
      }
      tc.putImageData(img, 0, 0);
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = ctx.createPattern(t, 'repeat');
      ctx.fillRect(0, 0, this.base.width, this.base.height);
      ctx.restore();
    }

    // ---------------------------------------------- the moving parts
    // Two sets of glints under the sun that take turns, so the water twinkles.
    this.glints.forEach((c, i) => {
      const gc = setup(c);
      const r = mulberry32(40 + i);
      for (let y = L + 2; y < L + H * 0.3; y += 1.5 + r() * 3) {
        const d = (y - L) / (H * 0.3);
        if (r() > 0.75 - d * 0.4) continue;
        const spread = H * (0.012 + d * 0.06);
        const x = sun.x + (r() + r() - 1) * spread;
        gc.fillStyle = `rgba(255,251,240,${(0.75 - d * 0.6) * (0.5 + r() * 0.5)})`;
        gc.fillRect(x, y, 2 + r() * (6 + d * 18), 0.6 + d * 1.4);
      }
    });
    // mist banks drifting in front of the middle ridges
    [ridges[1], ridges[3]].forEach((R, i) => {
      const m = this.mists[i];
      const h = H * (0.07 - i * 0.02);
      m.style.top = `${L - R.base * H - h * 0.62}px`;
      m.style.height = `${h}px`;
    });
    const birds = this.root.querySelector('.birds');
    birds.style.top = `${L * (portrait ? 0.42 : 0.3)}px`;
  }
}
