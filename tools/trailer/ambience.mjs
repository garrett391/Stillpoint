// The game's own sound for the intro, recorded live: wind, breath, the earbud
// click and the world going quiet. The song is muted here (it's mixed in after).
// Usage: node ambience.mjs [out.webm] [moves]
// PLAN (env, JSON) lists the picture's actions in seconds of trailer time:
// [["move", t], ["pods", t], ..., ["end", t]]. The default matches compose.mjs.
import puppeteer from 'puppeteer-core';
import { writeFileSync } from 'node:fs';
import { BASE, BROWSER } from './common.mjs';
const [out = 'amb.webm', moves = 2] = process.argv.slice(2);
const browser = await puppeteer.launch({
  executablePath: BROWSER,
  headless: true,
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--window-size=1280,720', '--autoplay-policy=no-user-gesture-required'],
  defaultViewport: { width: 1280, height: 720 },
});
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message));
await page.evaluateOnNewDocument(() => {
  localStorage.setItem('stillpoint.v2', JSON.stringify({ tut: 9, hints: false }));
  // whatever reaches the speakers also goes to a recorder
  const orig = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function (dest, ...a) {
    const r = orig.call(this, dest, ...a);
    if (dest instanceof AudioDestinationNode) {
      const ctx = this.context;
      if (!ctx.__tap) ctx.__tap = ctx.createMediaStreamDestination();
      orig.call(this, ctx.__tap);
      window.__ctx = ctx;
    }
    return r;
  };
});
await page.goto(`${BASE}?q=high&route=2-1&skip=1`, { waitUntil: 'load' });
await new Promise((r) => setTimeout(r, 3000));
// a tap starts the sound, as it would for a player
await page.mouse.click(5, 700);
// climb to the same place as the picture
for (let i = 0; i < 400; i++) {
  const s = await page.evaluate(() => ({ m: window.stillpoint.C.moves, busy: window.stillpoint.C.isBusy() }));
  if (s.m >= +moves && !s.busy) break;
  if (!s.busy) await page.evaluate(() => window.stillpoint.autoStep());
  await new Promise((r) => setTimeout(r, 150));
}
await page.evaluate(() => { const p = window.stillpoint.player; p.el.muted = true; p.el.volume = 0; });
await new Promise((r) => setTimeout(r, 4000)); // settle, as in the picture
await page.evaluate(() => {
  const rec = new MediaRecorder(window.__ctx.__tap.stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 256000 });
  window.__chunks = [];
  rec.ondataavailable = (e) => window.__chunks.push(e.data);
  rec.start();
  window.__rec = rec;
  window.__t0 = performance.now();
});
// replay the picture's actions at the same moments (seconds from the recording's start)
const plan = JSON.parse(process.env.PLAN || '[["move",7.55],["move",8.95],["pods",10.983],["move",12.15],["end",14.8]]');
const now = () => page.evaluate(() => (performance.now() - window.__t0) / 1000);
let tapAt = null, seated = null;
for (const [kind, t] of plan) {
  while ((await now()) < t) await new Promise((r) => setTimeout(r, 5));
  if (kind === 'pods') tapAt = await page.evaluate(() => { document.getElementById('podsBtn').click(); return (performance.now() - window.__t0) / 1000; });
  else if (kind === 'move') { for (let k = 0; k < 200; k++) { const r = await page.evaluate(() => window.stillpoint.autoStep()); if (r && r.ok) break; await new Promise((r) => setTimeout(r, 10)); } }
  else if (kind === 'end') break;
  if (kind === 'pods') { while (await page.evaluate(() => window.stillpoint.G.podsPending)) await new Promise((r) => setTimeout(r, 5)); seated = await now(); }
}
const b64 = await page.evaluate(() => new Promise((res) => {
  window.__rec.onstop = async () => {
    const buf = await new Blob(window.__chunks, { type: 'audio/webm' }).arrayBuffer();
    let s = ''; const u = new Uint8Array(buf);
    for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000));
    res(btoa(s));
  };
  window.__rec.stop();
}));
writeFileSync(out, Buffer.from(b64, 'base64'));
console.log(`tap at ${tapAt.toFixed(2)} s, seated at ${seated && seated.toFixed(2)} s, ${out}`);
await browser.close();
