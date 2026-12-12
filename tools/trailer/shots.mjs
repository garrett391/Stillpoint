// Trailer shots, recorded frame by frame on a virtual clock (see record.mjs).
// Usage: node shots.mjs <shot> [outDir]   (shots: see the list at the bottom)
import puppeteer from 'puppeteer-core';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { BASE, BROWSER } from './common.mjs';

const SHOT = process.argv[2];
const OUT = process.argv[3] || `tr-${SHOT}`;
const FPS = 30, DT = 1000 / FPS;
const PACE = 260;
const PHONE = SHOT.startsWith('phone');

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

let seed = 777;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

const CLOCK = `(() => {
  let now = 0; const t0 = Date.now();
  const rafQ = []; let rafId = 0;
  const timers = new Map(); let tid = 1;
  performance.now = () => now;
  Date.now = () => t0 + now;
  window.requestAnimationFrame = (cb) => { const id = ++rafId; rafQ.push([id, cb]); return id; };
  window.cancelAnimationFrame = (id) => { const i = rafQ.findIndex((e) => e[0] === id); if (i >= 0) rafQ.splice(i, 1); };
  window.setTimeout = (cb, ms = 0, ...a) => { const id = tid++; timers.set(id, { at: now + Math.max(0, +ms || 0), cb, a }); return id; };
  window.clearTimeout = (id) => { timers.delete(id); };
  window.setInterval = (cb, ms = 0, ...a) => { const id = tid++; timers.set(id, { at: now + Math.max(1, +ms || 1), cb, a, every: Math.max(1, +ms || 1) }); return id; };
  window.clearInterval = window.clearTimeout;
  window.__step = (ms) => {
    const end = now + ms;
    for (;;) {
      let next = null;
      for (const e of timers) if (e[1].at <= end && (!next || e[1].at < next[1].at)) next = e;
      if (!next) break;
      const [id, t] = next;
      now = Math.max(now, t.at);
      if (t.every) t.at += t.every; else timers.delete(id);
      try { if (typeof t.cb === 'function') t.cb(...t.a); } catch (e) { console.error(e); }
    }
    now = end;
    const q = rafQ.splice(0);
    for (const [, cb] of q) { try { cb(now); } catch (e) { console.error(e); } }
  };
})();`;

// a touch marker, like a screen recording's: a soft dot that rings out
const TOUCH = `(() => {
  const st = document.createElement('style');
  st.textContent = '.__touch{position:fixed;z-index:99999;pointer-events:none;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;border:2px solid rgba(255,255,255,.95);background:rgba(255,255,255,.28);box-shadow:0 0 12px rgba(0,0,0,.25);animation:__t .7s ease-out forwards}@keyframes __t{0%{transform:scale(.45);opacity:1}60%{opacity:.85}100%{transform:scale(1.35);opacity:0}}';
  document.addEventListener('DOMContentLoaded', () => document.head.appendChild(st));
  window.__touch = (x, y) => { const d = document.createElement('div'); d.className = '__touch'; d.style.left = x + 'px'; d.style.top = y + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 900); };
})();`;

const browser = await puppeteer.launch({
  executablePath: BROWSER,
  headless: true,
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--window-size=1920,1080', '--hide-scrollbars', '--mute-audio'],
  defaultViewport: PHONE
    ? { width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
    : { width: 1920, height: 1080, deviceScaleFactor: 1 },
});
const ctx = await browser.createBrowserContext();
const page = await ctx.newPage();
if (PHONE) await page.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1');
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message));
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warn') console.log('CONSOLE', m.type(), m.text().slice(0, 200)); });
await page.evaluateOnNewDocument(CLOCK);
await page.evaluateOnNewDocument(TOUCH);
await page.evaluateOnNewDocument((h) => { const m = location.search.match(/last=([\d-]+)/); localStorage.setItem('stillpoint.v2', JSON.stringify({ tut: 9, hints: h, last: m ? m[1] : '1-1' })); }, !/^intro/.test(SHOT));
const cdp = await page.createCDPSession();
await cdp.send('Animation.enable');

let frame = 0, recording = true, t0 = 0;
const vt = () => frame * DT / 1000;
const S = (fn, ...a) => page.evaluate(fn, ...a);
let perFrame = null; // something to do before each step (camera holds)
async function step({ capture = recording } = {}) {
  if (perFrame) await perFrame();
  await S((ms) => window.__step(ms), DT);
  if (!capture) return;
  const buf = await page.screenshot({ type: 'jpeg', quality: 93, optimizeForSpeed: true });
  writeFileSync(`${OUT}/${String(frame).padStart(5, '0')}.jpg`, buf);
  frame++;
  const due = t0 + frame * PACE, late = Date.now() - due;
  if (late <= 0) await new Promise((r) => setTimeout(r, -late));
}
async function hold(seconds, each) {
  const n = Math.round(seconds * FPS);
  for (let i = 0; i < n; i++) { if (each) await each(i); await step(); }
}
async function skip(seconds, each) {
  const was = recording; recording = false;
  const n = Math.round(seconds * FPS);
  for (let i = 0; i < n; i++) { if (each && (await each(i)) === 'stop') break; await step(); }
  recording = was;
  // let CSS (which runs on real time, slowed) catch up with the virtual clock
  await cdp.send('Animation.setPlaybackRate', { playbackRate: 1 });
  await new Promise((r) => setTimeout(r, 2500));
  await cdp.send('Animation.setPlaybackRate', { playbackRate: DT / PACE });
  t0 = Date.now() - frame * PACE;
}
const click = (sel) => S((s) => document.querySelector(s)?.click(), sel);
async function tapEl(sel) {
  const r = await S((s) => { const b = document.querySelector(s).getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; }, sel);
  await tap(r.x, r.y);
}
async function tap(x, y) {
  await S((p) => window.__touch(p.x, p.y), { x, y });
  if (PHONE) await page.touchscreen.tap(x, y);
  else { await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.up(); }
}
// where a hold is on screen
const holdXY = (id) => S((id) => { const P = window.stillpoint, h = P.G.data.holds[id]; return P.toScreen(h.x + h.n.x * 0.04, h.y, h.z + h.n.z * 0.04); }, id);
const status = () => S(() => {
  const P = window.stillpoint, C = P.C;
  return { state: P.state, busy: !C || C.isBusy(), mode: C && C.mode, grip: C ? C.grip : 1, i: P.G._ai || 0, n: P.G.data ? P.G.data.beta.length : 0, moves: C ? C.moves : 0 };
});
const auto = () => S(() => window.stillpoint.autoStep());
// play the route's moves quickly, unrecorded, until `until(status)` says stop
async function climbTo(until, { chalk = true } = {}) {
  let wait = 0;
  await skip(240, async () => {
    const s = await status();
    if (until(s)) return 'stop';
    if (s.state !== 'climb' || s.busy) return;
    if ((wait -= DT / 1000) > 0) return;
    if (chalk && s.grip < 0.5) { await click('#chalkBtn'); wait = 0.4; return; }
    const r = await auto(); wait = r && r.ok ? 0.12 : 0.1;
  });
}
// the camera as a player leaves it: zoomed with the wheel, dragged with a finger
async function camHold({ zoom, offX = 0, offY = 0 }) {
  perFrame = () => S((o) => { const c = window.stillpoint.camState; if (o.zoom) c.zoom = o.zoom; c.off.set(o.offX, o.offY); c.offHold = 2; }, { zoom, offX, offY });
}
const hud = (on) => S((v) => { document.getElementById('hud').style.visibility = v ? '' : 'hidden'; }, on);

async function boot(route, { skipPreview = true, lead = 0.5 } = {}) {
  await page.goto(`${BASE}?q=high&route=${route}${skipPreview ? '&skip=1' : ''}`, { waitUntil: 'load' });
  await S(() => document.fonts.ready);
  await cdp.send('Animation.setPlaybackRate', { playbackRate: DT / PACE });
  recording = false;
  for (let i = 0; i < 600 && !(await S(() => document.getElementById('loading').classList.contains('gone'))); i++) await step();
  recording = true;
  await skip(lead);
}

// ------------------------------------------------------------------ shots
const shots = {
  // stills to choose the intro framing
  async introprobe() {
    await boot('2-1');
    await climbTo((s) => s.moves >= Number(process.argv[4] || 10));
    await hud(false);
    const combos = [[0.7, -1.6, -0.2], [0.8, -1.9, -0.5], [0.6, -1.2, 0], [0.9, -2.2, -0.6], [0.7, 1.6, -0.2], [0.6, -0.6, 0.3]];
    for (const [zoom, offX, offY] of combos) {
      await camHold({ zoom, offX, offY });
      await skip(2.5);
      await step();
    }
  },
  // two moves, a pause, earbuds in, then on again
  async intro() {
    await boot('2-1');
    await climbTo((s) => s.moves >= 2 && !s.busy);
    await hud(false);
    await camHold({ zoom: 1.0, offX: -1.7, offY: -0.6 });
    await skip(3);
    const log = [];
    // a move, then wait (recorded) until she's settled
    const move = async () => {
      const r = await auto(); log.push(['move', vt()]);
      let still = 0;
      while (still < 3) { await step(); const s = await status(); still = s.busy ? 0 : still + 1; }
    };
    await hold(0.6);
    await move();
    await hold(0.35);
    await move();
    await hold(0.7);
    await click('#podsBtn'); log.push(['pods', vt()]);
    while (await S(() => window.stillpoint.G.podsPending)) await step();
    log.push(['seated', vt()]);
    await hold(0.6);
    await move();
    await hold(1.5);
    console.log('LOG ' + JSON.stringify(log.map(([k, t]) => [k, +t.toFixed(3)])));
  },
  // tap a hold; the climber picks the limb and settles onto it
  async tap() {
    await boot('1-1');
    await climbTo((s) => s.moves >= 5 && !s.busy);
    await camHold({ zoom: 0.8 });
    await skip(2.5);
    const h = await S(() => window.stillpoint.G.data.beta[window.stillpoint.G._ai][1]);
    await hold(0.7);
    const p = await holdXY(h);
    await page.mouse.move(p.x - 60, p.y + 40);
    await hold(0.25);
    await page.mouse.move(p.x, p.y);
    await hold(0.2);
    await tap(p.x, p.y);
    await hold(2.6);
  },
  // tap a foot to choose it, then the hold for it
  async limb() {
    await boot('1-2');
    await climbTo((s) => s.moves >= 4 && !s.busy && s.i < s.n);
    // on to a foot move whose foot sits alone on its hold
    for (let k = 0; k < 30; k++) {
      const ok = await S(() => {
        const P = window.stillpoint, C = P.C, [l] = P.G.data.beta[P.G._ai];
        return (l === 'LF' || l === 'RF') && Object.values(C.assign).filter((h) => h === C.assign[l]).length === 1;
      });
      if (ok) break;
      await climbTo((s) => !s.busy && s.state === 'climb', { chalk: false });
      await S(() => window.stillpoint.autoStep());
      await skip(1.2);
    }
    await camHold({ zoom: 0.85, offY: -0.5 });
    await skip(2.5);
    const [l, h, from] = await S(() => { const P = window.stillpoint, [l, h] = P.G.data.beta[P.G._ai]; return [l, h, P.C.assign[l]]; });
    console.log('limb', l, 'from', from, 'to', h);
    await hold(0.5);
    let p = await holdXY(from);
    await page.mouse.move(p.x, p.y);
    await hold(0.15);
    await tap(p.x, p.y);
    console.log('selected', await S(() => window.stillpoint.G.selected));
    await hold(0.9);
    p = await holdXY(h);
    await page.mouse.move(p.x, p.y);
    await hold(0.15);
    await tap(p.x, p.y);
    await hold(2.2);
  },
  // grip runs low; chalk up
  async chalk() {
    await boot('3-3');
    await climbTo((s) => s.moves >= 6 && s.grip < 0.42 && !s.busy, { chalk: false });
    await camHold({ zoom: 0.75 });
    await skip(1.5);
    console.log('grip', (await status()).grip.toFixed(2));
    await hold(0.8);
    await tapEl('#chalkBtn');
    await hold(3);
  },
  // the grip goes; the rope catches
  async fall() {
    await boot('2-3');
    await climbTo((s) => s.moves >= 6 && s.grip < 0.2 && !s.busy, { chalk: false });
    await camHold({ zoom: 1.1 });
    await skip(1);
    let wait = 0.4, slipAt = null;
    await hold(12, async () => {
      if (slipAt != null) return;
      const s = await status();
      if (s.mode === 'fall') { slipAt = vt(); console.log(`slip at ${slipAt.toFixed(2)} s`); return; }
      if (s.state !== 'climb' || s.busy || (wait -= DT / 1000) > 0) return;
      const r = await auto(); wait = r && r.ok ? 0.5 : 0.15;
    });
  },
  // the routes page at each place: the wide view behind the list
  async places() {
    for (const r of ['1-2', '2-1', '3-1']) {
      await page.goto(`${BASE}?q=high&last=${r}`, { waitUntil: 'load' });
      await S(() => document.fonts.ready);
      await cdp.send('Animation.setPlaybackRate', { playbackRate: DT / PACE });
      recording = false;
      for (let i = 0; i < 600 && !(await S(() => document.getElementById('loading').classList.contains('gone'))); i++) await step();
      recording = true;
      await skip(1);
      await click('#beginBtn');
      await skip(4);
      const start = frame;
      await hold(2.6);
      console.log(`${r}: frames ${start}-${frame - 1}`);
    }
  },
  // earbuds in, songs on: the now-playing pill, and the next song
  async music() {
    await boot('3-2');
    await climbTo((s) => s.moves >= 3 && !s.busy);
    await click('#podsBtn');
    await climbTo((s) => s.moves >= 7 && !s.busy);
    await camHold({ zoom: 0.9 });
    await skip(2);
    let wait = 0.3;
    const go = async () => { const s = await status(); if (s.state !== 'climb' || s.busy || (wait -= DT / 1000) > 0) return; const r = await auto(); wait = r && r.ok ? 0.7 : 0.15; };
    await hold(1.2, go);
    await tapEl('#npNext');
    await hold(2.4, go);
  },
  // the same game on a phone
  async phone() {
    await boot('1-3');
    await climbTo((s) => s.moves >= 4 && !s.busy);
    await skip(2);
    let wait = 0.5;
    await hold(4.5, async () => {
      const s = await status();
      if (s.state !== 'climb' || s.busy || (wait -= DT / 1000) > 0) return;
      const h = await S(() => window.stillpoint.G.data.beta[window.stillpoint.G._ai][1]);
      const p = await holdXY(h);
      await tap(p.x, p.y);
      wait = 0.9;
    });
  },
  // a desktop counterpart for the phone, same route
  async desk() {
    await boot('1-3');
    await climbTo((s) => s.moves >= 4 && !s.busy);
    await skip(2);
    let wait = 0.5;
    await hold(4.5, async () => {
      const s = await status();
      if (s.state !== 'climb' || s.busy || (wait -= DT / 1000) > 0) return;
      const r = await auto(); wait = r && r.ok ? 0.9 : 0.15;
    });
  },
  // the last moves, the top, and the panel
  async topout() {
    await boot('3-1');
    await climbTo((s) => s.n - s.i <= 3 && !s.busy);
    await skip(1);
    let wait = 0.3, doneAt = null;
    await hold(14, async () => {
      const s = await status();
      if (s.state === 'done' && doneAt == null) doneAt = vt();
      if (doneAt != null && vt() - doneAt > 3.5) return;
      if (s.state !== 'climb' || s.busy || (wait -= DT / 1000) > 0) return;
      const r = await auto(); wait = r && r.ok ? 0.55 : 0.15;
    });
    console.log('done at', doneAt);
  },
};

await shots[SHOT]();
console.log(`${SHOT}: ${frame} frames (${(frame / FPS).toFixed(1)} s)`);
await browser.close();





