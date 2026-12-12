// Title, hook, captions and end card as 1920x1080 PNGs, in the game's own type.
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';
import { BASE, BROWSER } from './common.mjs';
mkdirSync('cards', { recursive: true });
const browser = await puppeteer.launch({
  executablePath: BROWSER,
  headless: true,
  args: ['--window-size=1920,1080', '--hide-scrollbars'],
  defaultViewport: { width: 1920, height: 1080, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
await page.goto(`${BASE}fonts/OFL-LICENSE.txt`); // same origin as the fonts
const CSS = `
@font-face { font-family: 'Inter'; font-weight: 300; src: url('/fonts/inter-latin-300-normal.woff2') format('woff2'); }
@font-face { font-family: 'Inter'; font-weight: 400; src: url('/fonts/inter-latin-400-normal.woff2') format('woff2'); }
@font-face { font-family: 'Inter'; font-weight: 500; src: url('/fonts/inter-latin-500-normal.woff2') format('woff2'); }
html, body { margin: 0; width: 1920px; height: 1080px; font-family: 'Inter', sans-serif; -webkit-font-smoothing: antialiased; color: #3a3733; }
body.paper { background: #e8e3db; }
body.clear { background: transparent; }
.c { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.mark path { fill: none; stroke: #3a3733; stroke-width: 1.6; stroke-linejoin: round; stroke-linecap: round; }
.hook { font-weight: 300; font-size: 60px; letter-spacing: 0.01em; line-height: 1.45; }
.hook .b { color: #3a3733; }
.hook .dim { opacity: 0; }
h1 { font-weight: 300; font-size: 112px; letter-spacing: 0.32em; margin: 0 0 18px 0.32em; }
.sub { letter-spacing: 0.22em; text-transform: uppercase; font-size: 22px; color: #77716a; margin: 0; }
.cap { position: absolute; left: 0; right: 0; top: 92px; text-align: center; } .cap.low { top: auto; bottom: 22px; }
.cap span { display: inline-block; font-weight: 400; font-size: 44px; letter-spacing: 0.01em; color: #fff;
  padding: 16px 34px; border-radius: 999px; background: rgba(40, 37, 33, 0.46);
  box-shadow: 0 6px 30px rgba(0, 0, 0, 0.12); }
.play { font-weight: 300; font-size: 64px; margin: 0 0 22px; }
.url { font-weight: 400; font-size: 34px; letter-spacing: 0.02em; color: #3a3733; padding: 14px 34px; border: 1.5px solid rgba(58,55,51,.45); border-radius: 999px; }
.fine { font-size: 22px; color: #77716a; letter-spacing: 0.04em; margin: 0; line-height: 1.9; }
.word { font-weight: 300; font-size: 30px; letter-spacing: 0.32em; margin: 0 0 0 0.32em; }
`;
const MARK = (w) => `<svg class="mark" width="${w}" height="${w * 0.7}" viewBox="0 0 40 28"><path d="M3 24 L15 8 L21 15.5 L25.5 10.5 L37 24"/></svg>`;
const cards = {
  'hook-1': ['paper', `<div class="c hook"><div>Climbing isn't about the top.</div><div class="dim">It's about the next hold.</div></div>`],
  'hook-2': ['paper', `<div class="c hook"><div>Climbing isn't about the top.</div><div>It's about the next hold.</div></div>`],
  title: ['paper', `<div class="c">${MARK(100)}<div style="height:30px"></div><h1>STILLPOINT</h1><p class="sub">a climbing game about presence</p></div>`],
  end: ['paper', `<div class="c">${MARK(64)}<div style="height:18px"></div><p class="word">STILLPOINT</p><div style="height:70px"></div>
     <p class="play">Play free in your browser</p><div class="url">garrett391.github.io/Stillpoint</div><div style="height:74px"></div>
     <p class="fine">Made by Garrett Michael</p><p class="fine">Built with Claude &nbsp;·&nbsp; Music made with Gemini</p></div>`],
};
const caps = {
  tap: 'Tap a hold. Feel the weight settle.',
  limb: 'Choose the hand or foot yourself.',
  chalk: 'Grip fades. Chalk up to recover.',
  fall: 'Fall, and the rope catches you.',
  places: '3 places · 11 routes',
  music: 'Earbuds in. The world goes quiet.',
  phone: 'Phone or desktop. No download.',
};
for (const [k, t] of Object.entries(caps)) cards[`cap-${k}`] = ['clear', `<div class="cap${k === 'places' ? ' low' : ''}"><span>${t}</span></div>`];
// the phone-and-desktop frame: paper with two windows cut out
const DESK = { x: 115, y: 251, w: 1240, h: 698, r: 14 }, PHONE = { x: 1445, y: 210, w: 360, h: 779, r: 46 };
const hole = (b) => `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${b.r}"/>`;
cards['frame-devices'] = ['clear', `<svg width="1920" height="1080" style="position:absolute;inset:0">
  <defs><mask id="m"><rect width="1920" height="1080" fill="#fff"/><g fill="#000">${hole(DESK)}${hole(PHONE)}</g></mask>
  <filter id="sh" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="10" stdDeviation="18" flood-color="#000" flood-opacity="0.14"/></filter></defs>
  <g filter="url(#sh)"><rect width="1920" height="1080" fill="#e8e3db" mask="url(#m)"/></g>
  <g fill="none" stroke="rgba(58,55,51,0.28)" stroke-width="2">${hole(DESK)}${hole(PHONE)}</g>
  <text x="${DESK.x + DESK.w / 2}" y="${DESK.y + DESK.h + 52}" text-anchor="middle" font-family="Inter" font-size="20" letter-spacing="4" fill="#77716a">DESKTOP</text>
  <text x="${PHONE.x + PHONE.w / 2}" y="${PHONE.y + PHONE.h + 52}" text-anchor="middle" font-family="Inter" font-size="20" letter-spacing="4" fill="#77716a">PHONE</text>
</svg>`];
console.log(JSON.stringify({ DESK, PHONE }));
for (const [name, [cls, html]] of Object.entries(cards)) {
  await page.setContent(`<!DOCTYPE html><html><head><style>${CSS}</style></head><body class="${cls}">${html}</body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all([...document.fonts].map((f) => f.load())));
  await page.screenshot({ path: `cards/${name}.png`, omitBackground: cls === 'clear' });
}
console.log('cards:', Object.keys(cards).join(' '));
await browser.close();

