// DOM side: HUD (route, timer, route line, limb figure, chalk + grip ring),
// menus, toasts. Thin typography, quiet surfaces, no flashing.
import { ROUTES, LOCATIONS, PALETTE, gradeLevel } from '../climb/routes-def.js';
import { formatTime } from '../core/util.js';
import { Vista } from './vista.js';

const $ = (id) => document.getElementById(id);
const SVGNS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(SVGNS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
};

export class UI {
  constructor(handlers) {
    this.h = handlers;
    this.screens = ['title', 'menu', 'pause', 'done'];
    this.toastTimer = 0;
    this.lastTimer = '';
    this.lastGrip = -1;
    this.buildFigure();
    this.buildRouteLine();
    this.buildGrip();
    this.vista = new Vista($('title'));
    $('beginBtn').addEventListener('click', () => handlers.begin());
    $('pauseBtn').addEventListener('click', () => handlers.pause());
    $('routePill').addEventListener('click', () => handlers.routes());
    $('podsBtn').addEventListener('click', () => handlers.pods());
    $('npPrev').addEventListener('click', () => handlers.song(-1));
    $('npNext').addEventListener('click', () => handlers.song(1));
    $('npPlay').addEventListener('click', () => handlers.song(0));
    $('resumeBtn').addEventListener('click', () => handlers.resume());
    $('restartBtn').addEventListener('click', () => handlers.restart());
    $('homeBtn').addEventListener('click', () => handlers.home());
    $('routesBtn').addEventListener('click', () => handlers.routes());
    $('nextBtn').addEventListener('click', () => handlers.next());
    $('againBtn').addEventListener('click', () => handlers.restart());
    $('doneRoutesBtn').addEventListener('click', () => handlers.routes());
    $('chalkBtn').addEventListener('click', () => handlers.chalk());
    for (const b of document.querySelectorAll('#lookSeg button')) {
      b.addEventListener('click', () => handlers.look(b.dataset.look));
    }
    for (const i of document.querySelectorAll('input[data-opt]')) {
      i.addEventListener('change', () => handlers.setting(i.dataset.opt, i.checked));
    }
    // cards over a screen: how to climb, settings, about
    this.sheet = null;
    $('howBtn').addEventListener('click', () => this.openSheet('how'));
    $('pauseHowBtn').addEventListener('click', () => this.openSheet('how'));
    $('setBtn').addEventListener('click', () => this.openSheet('set'));
    $('pauseSetBtn').addEventListener('click', () => this.openSheet('set'));
    $('tipsAgainBtn').addEventListener('click', () => { handlers.tipsAgain(); this.showTips(); });
    $('aboutBtn').addEventListener('click', () => this.openSheet('about'));
    for (const b of document.querySelectorAll('[data-about]')) b.addEventListener('click', () => this.openSheet('about'));
    for (const sh of document.querySelectorAll('.sheet')) {
      sh.addEventListener('click', (e) => { if (e.target === sh || e.target.closest('[data-close]')) this.closeSheet(); });
    }
    // the route list fades out at the bottom while there's more below
    $('routeList').addEventListener('scroll', () => this.listFade(), { passive: true });
    window.addEventListener('resize', () => { this.listFade(); this.fitTitle(); });
    document.fonts?.ready.then(() => this.fitTitle());
  }

  setSettings(s) {
    this.s = s;
    for (const i of document.querySelectorAll('input[data-opt]')) i.checked = !!s[i.dataset.opt];
    for (const b of document.querySelectorAll('#lookSeg button')) {
      const on = b.dataset.look === s.look;
      b.classList.toggle('on', on);
      b.setAttribute('aria-checked', on);
    }
  }

  openSheet(name) {
    this.closeSheet(true);
    const sh = $(`${name}Sheet`);
    this.sheet = sh;
    this.sheetFrom = document.activeElement;
    if (name === 'how') this.showTips();
    sh.classList.remove('hidden');
    sh.querySelector('.sheet-body').scrollTop = 0;
    sh.querySelector('.sheet-panel').focus({ preventScroll: true });
    this.h.tap();
  }
  closeSheet(quiet) {
    if (!this.sheet) return;
    this.sheet.classList.add('hidden');
    this.sheet = null;
    if (this.sheetFrom && document.contains(this.sheetFrom)) this.sheetFrom.focus?.({ preventScroll: true });
    this.sheetFrom = null;
    if (!quiet) this.h.tap();
  }
  get sheetOpen() { return !!this.sheet; }
  // the first-climb tips: offer to show them again, unless they're already due
  showTips() {
    const b = $('tipsAgainBtn');
    const due = !!this.s && this.s.tut === 0;
    b.disabled = due;
    b.textContent = due ? 'Tips are on for your next climb' : 'Show me the tips again';
  }
  listFade() {
    const l = $('routeList');
    l.classList.toggle('more', l.scrollTop + l.clientHeight < l.scrollHeight - 4);
  }
  // A song title too long for the earbuds pill drifts across to its end and
  // back (the drift itself is in the CSS). It starts over for each new song.
  fitTitle() {
    const span = $('npTitle'), box = span.parentElement;
    const room = box.getBoundingClientRect().width - 12; // less the fade at each side
    const over = room > 0 ? Math.ceil(span.getBoundingClientRect().width - room) : 0;
    const key = over > 3 ? `${span.textContent}|${over}` : '';
    if (key === this.panKey) return;
    this.panKey = key;
    box.classList.remove('pan');
    if (!key) return;
    box.style.setProperty('--pan-x', `${-over}px`);
    // about 24px a second while it moves, which is 64% of each pass
    box.style.setProperty('--pan-t', `${Math.max(3, over / 24 / 0.64).toFixed(2)}s`);
    void box.offsetWidth;
    box.classList.add('pan');
  }

  // over: the routes are open over a climb that's still going, so back
  // returns to it, and the route you're on is marked and in view
  show(name, { over = false } = {}) {
    this.closeSheet(true);
    if (name === 'menu') {
      $('homeBtn').setAttribute('aria-label', over ? 'Back to your climb' : 'Back to the start');
      const l = $('routeList'), now = over && l.querySelector('.route.now');
      requestAnimationFrame(() => {
        if (now) {
          const r = now.getBoundingClientRect(), b = l.getBoundingClientRect();
          l.scrollTop += r.top - b.top - (l.clientHeight - r.height) / 2;
        }
        this.listFade();
      });
    }
    for (const s of this.screens) if (s !== 'title') $(s).classList.toggle('hidden', s !== name);
    const t = $('title');
    if (name === 'title') {
      clearTimeout(this.leaveT);
      t.classList.remove('leaving', 'hidden');
      this.vista.paint();
    } else if (!t.classList.contains('hidden') && !t.classList.contains('leaving')) {
      // the painting fades away, uncovering the 3D scene behind it
      t.classList.add('leaving');
      this.leaveT = setTimeout(() => t.classList.add('hidden'), 900);
    }
  }
  hud(on) {
    const h = $('hud');
    // a button keeping focus inside a hidden HUD would be lost to screen readers
    if (!on && h.contains(document.activeElement)) document.activeElement.blur();
    h.classList.toggle('hidden', !on);
    // hidden from screen readers only while it's hidden on screen
    h.setAttribute('aria-hidden', String(!on));
    this.fitTitle();
  }
  // earbuds: available (there are songs), in, and what's playing
  setPods({ available, on, playing, title }) {
    const b = $('podsBtn');
    b.classList.toggle('hidden', !available);
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on);
    b.setAttribute('aria-label', on ? 'Take the earbuds out' : 'Put the earbuds in');
    $('nowPlaying').classList.toggle('hidden', !available || !on);
    $('podsTip').classList.toggle('hidden', !available);
    $('npTitle').textContent = title;
    this.fitTitle();
    $('npPlay').classList.toggle('paused', !playing);
    $('npPlay').setAttribute('aria-label', playing ? 'Pause the music' : 'Play the music');
  }
  // lift the loading cover, once the type has arrived (or soon, if it's slow)
  // so the start page doesn't change its lettering as it appears
  loaded() {
    const l = $('loading'), go = () => { if (!l.classList.contains('error')) l.classList.add('gone'); };
    const f = document.fonts;
    if (!f || f.status === 'loaded') go();
    else Promise.race([f.ready, new Promise((r) => setTimeout(r, 800))]).then(go);
  }
  fatal(msg) { const l = $('loading'); l.classList.add('error'); l.innerHTML = `<span>${msg}</span>`; }
  // the graphics were taken back by the system: a tap starts again
  lost(onTap) {
    const l = $('loading');
    l.classList.remove('gone');
    l.classList.add('error');
    l.innerHTML = '<span>Your device needed its graphics memory back.<br>Tap to carry on.</span>';
    l.addEventListener('click', onTap, { once: true });
  }

  buildRouteList(best, current = null) {
    const list = $('routeList');
    list.innerHTML = '';
    for (const loc of LOCATIONS) {
      const head = document.createElement('div');
      head.className = 'loc';
      head.innerHTML = `<h3>${loc.name}</h3><span>${loc.sub}</span>`;
      list.appendChild(head);
      for (const r of ROUTES.filter((x) => x.loc === loc.id)) {
        const b = document.createElement('button');
        b.className = r.id === current ? 'route now' : 'route';
        if (r.id === current) b.setAttribute('aria-current', 'true');
        const color = loc.dot || PALETTE[r.color];
        const t = best[r.id];
        b.innerHTML = `<i class="dot" style="background:${color}"></i><span class="id">${r.id}</span><span>${r.name}</span><span class="grade"><span class="lvl">${gradeLevel(r.grade)}</span><span class="yds">${r.grade}</span></span><span class="best ${t ? 'done' : ''}">${t ? formatTime(t) : ''}</span>`;
        b.addEventListener('click', () => this.h.pick(r.id));
        list.appendChild(b);
      }
    }
  }

  setRoute(def) {
    $('hudRoute').textContent = `Route ${def.id}`;
    $('pauseRoute').textContent = `Route ${def.id} · ${def.name}`;
    this.lastTimer = '';
  }

  // ----------------------------------------------------------- limb figure
  // A small pictogram of the climber, posed from the 3D climber's own joints.
  // Parts that overlap are cut apart with a thin gap: the torso out of the
  // limbs behind it, and each hand out of the head and torso, so an arm across
  // the body or a hand by the face still reads.
  // Hands are dots and feet short pills, filled on a hold and hollow off one.
  // Each hand and foot is also a tap target for choosing that limb.
  buildFigure() {
    const g = $('figBody');
    const cut = el('mask', { id: 'figCut', maskUnits: 'userSpaceOnUse', x: -20, y: -20, width: 160, height: 160 }, g);
    el('rect', { x: -20, y: -20, width: 160, height: 160, fill: '#fff' }, cut);
    const limbs = el('g', { mask: 'url(#figCut)' }, g);
    this.fig = {
      cut: el('path', { class: 'cut' }, cut),
      torso: el('path', { class: 'torso' }), neck: el('line', { class: 'neck' }), head: el('circle', { class: 'head' }),
      limbs: {},
    };
    for (const l of ['LH', 'RH', 'LF', 'RF']) {
      const foot = l[1] === 'F';
      this.fig.limbs[l] = { line: el('polyline', { class: foot ? 'leg' : 'arm' }, limbs) };
    }
    const free = el('mask', { id: 'figHands', maskUnits: 'userSpaceOnUse', x: -20, y: -20, width: 160, height: 160 }, g);
    el('rect', { x: -20, y: -20, width: 160, height: 160, fill: '#fff' }, free);
    this.fig.handCuts = [el('circle', { class: 'cut', r: 3.8 }, free), el('circle', { class: 'cut', r: 3.8 }, free)];
    const body = el('g', { mask: 'url(#figHands)' }, g);
    body.append(this.fig.torso, this.fig.neck, this.fig.head);
    for (const l of ['LH', 'RH', 'LF', 'RF']) {
      const f = this.fig.limbs[l];
      if (l[1] === 'F') {
        // a pill: a wide ink line, with a paper core that shows when it's off a hold
        const m = el('g', { class: 'foot' }, g);
        f.mark = m;
        f.pill = [el('line', {}, m), el('line', { class: 'core' }, m)];
      } else f.mark = el('circle', { class: 'hand', r: 2.3 }, g);
    }
    for (const l of ['LH', 'RH', 'LF', 'RF']) {
      const end = el('circle', { r: 13, class: 'end' }, g);
      end.style.cursor = 'pointer';
      end.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this.h.selectLimb(l); });
      this.fig.limbs[l].end = end;
    }
  }

  // data: { pelvis:{x,y}, rig: ClimberModel.figurePose(), attached:{LH:bool..}, selected }
  updateFigure(d) {
    const S = 41, cx = 60, cy = 69, R = d.rig;
    const pt = (v) => [cx + (v.x - d.pelvis.x) * S, cy - (v.y - d.pelvis.y) * S];
    const side = [-1, 1];
    const sh = R.shoulders.map(pt), hip = R.hips.map(pt);
    const arm = [0, 1].map((i) => [sh[i], pt(R.elbows[i]), pt(R.hands[i])]);
    const leg = [0, 1].map((i) => {
      const a = pt(R.ankles[i]);
      // feet mostly point into the wall, so give the pill a length of its own
      const F = R.feet[i], fl = Math.hypot(F.x, F.y);
      const ux = fl > 0.15 ? F.x / fl : side[i] * 0.35, uy = fl > 0.15 ? -F.y / fl : 0.94;
      const len = 2.6 + 3.2 * Math.min(1, fl);
      return [hip[i], pt(R.knees[i]), a, [a[0] + ux * len, a[1] + uy * len]];
    });
    const neck = pt(R.neck), head = pt(R.head);
    // keep the whole figure inside the disc
    let far = 0;
    for (const p of [head, ...arm.flat(), ...leg.flat()]) far = Math.max(far, Math.hypot(p[0] - 60, p[1] - 60));
    const k = far > 50 ? 50 / far : 1;
    const f = (p) => `${(60 + (p[0] - 60) * k).toFixed(1)},${(60 + (p[1] - 60) * k).toFixed(1)}`;
    const F = this.fig;
    // a slim V: drawn narrower than the real shoulders and hips, so it doesn't
    // turn into a block at this size; the limbs still hang from the real joints
    const mid = (a, b, w) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, w];
    const pinch = ([x, y], [mx, my, w]) => [mx + (x - mx) * w, my + (y - my) * w];
    const ms = mid(sh[0], sh[1], 0.8), mh = mid(hip[0], hip[1], 0.62);
    const torso = `M${f(pinch(sh[0], ms))}L${f(pinch(sh[1], ms))}L${f(pinch(hip[1], mh))}L${f(pinch(hip[0], mh))}Z`;
    const [nx, ny] = f(neck).split(','), [hx, hy] = f(head).split(',');
    const [sx, sy] = f(ms).split(',');
    F.torso.setAttribute('d', torso);
    F.cut.setAttribute('d', torso);
    F.neck.setAttribute('x1', sx); F.neck.setAttribute('y1', sy); F.neck.setAttribute('x2', nx); F.neck.setAttribute('y2', ny);
    F.head.setAttribute('cx', hx); F.head.setAttribute('cy', hy);
    F.head.setAttribute('r', (4.6 * k).toFixed(2));
    const pts = { LH: arm[0], RH: arm[1], LF: leg[0], RF: leg[1] };
    for (const l in F.limbs) {
      const L = F.limbs[l], p = pts[l], foot = l[1] === 'F';
      const sel = d.selected === l, free = !d.attached[l];
      L.line.setAttribute('points', (foot ? p.slice(0, 3) : p).map(f).join(' '));
      L.line.classList.toggle('sel', sel);
      const [ex, ey] = f(p[p.length - 1]).split(',');
      if (foot) {
        const [ax, ay] = f(p[2]).split(',');
        for (const ln of L.pill) { ln.setAttribute('x1', ax); ln.setAttribute('y1', ay); ln.setAttribute('x2', ex); ln.setAttribute('y2', ey); }
      } else {
        L.mark.setAttribute('cx', ex); L.mark.setAttribute('cy', ey);
        const c = F.handCuts[l === 'LH' ? 0 : 1];
        c.setAttribute('cx', ex); c.setAttribute('cy', ey);
      }
      L.mark.classList.toggle('sel', sel);
      L.mark.classList.toggle('free', free);
      L.end.setAttribute('cx', ex); L.end.setAttribute('cy', ey);
      L.end.classList.toggle('sel', sel);
    }
  }

  // ----------------------------------------------------------- route line
  buildRouteLine() {
    const svg = $('routeLine');
    el('line', { x1: 12, y1: 26, x2: 12, y2: 288 }, svg);
    this.nodes = [];
    for (let i = 0; i <= 5; i++) {
      const y = 288 - (i / 5) * 262;
      this.nodes.push({ c: el('circle', { cx: 12, cy: y, r: i === 0 ? 4.5 : 3.6 }, svg), f: i / 5 });
    }
    el('path', { d: 'M12 24 V6 L21 9.5 L12 13', class: 'flag' }, svg);
    this.me = el('circle', { cx: 12, cy: 288, r: 5, class: 'me' }, svg);
  }
  updateProgress(p, timer) {
    $('hudProg').style.width = `${(p * 100).toFixed(1)}%`;
    this.me.setAttribute('cy', (288 - p * 262).toFixed(1));
    for (const n of this.nodes) n.c.classList.toggle('on', p >= n.f - 0.001);
    const t = formatTime(timer);
    if (t !== this.lastTimer) { $('hudTimer').textContent = t; this.lastTimer = t; }
  }
  // ----------------------------------------------------------- chalk + grip
  // The grip ring is the rim of the chalk button: the countdown sits on the
  // thing that tops it up.
  buildGrip() {
    this.gripRing = $('gripRing');
    this.gripLen = 2 * Math.PI * Number(this.gripRing.getAttribute('r'));
    this.gripRing.setAttribute('stroke-dasharray', `${this.gripLen} ${this.gripLen}`);
  }
  chalkState({ grip, nudge, dim }) {
    const b = $('chalkBtn');
    b.classList.toggle('nudge', nudge);
    b.classList.toggle('dim', dim);
    const g = Math.round(grip * 200) / 200;
    if (g !== this.lastGrip) {
      this.lastGrip = g;
      this.gripRing.setAttribute('stroke-dashoffset', (this.gripLen * (1 - g)).toFixed(1));
      this.gripRing.classList.toggle('low', g < 0.3);
    }
  }

  toast(msg, ms = 2600) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => t.classList.remove('show'), ms);
  }
  clearToast() { clearTimeout(this.toastTimer); $('toast').classList.remove('show'); }

  // next: the route after this one, or null after the last
  showDone({ def, time, moves, best, next }) {
    $('doneRoute').textContent = `Route ${def.id} · ${def.name}`;
    $('doneTime').textContent = formatTime(time);
    $('doneMoves').textContent = moves;
    $('doneBest').textContent = best ? formatTime(best) : '—';
    $('nextBtn').classList.toggle('hidden', !next);
    $('againBtn').classList.toggle('ghost', !!next);
    this.show('done');
  }
}
