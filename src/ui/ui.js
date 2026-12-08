// DOM side: HUD (route, timer, route line, limb figure, chalk + grip ring),
// menus, toasts. Thin typography, quiet surfaces, no flashing.
import { ROUTES, LOCATIONS, PALETTE } from '../climb/routes-def.js';
import { formatTime } from '../core/util.js';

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
    $('beginBtn').addEventListener('click', () => handlers.begin());
    $('pauseBtn').addEventListener('click', () => handlers.pause());
    $('resumeBtn').addEventListener('click', () => handlers.resume());
    $('restartBtn').addEventListener('click', () => handlers.restart());
    $('routesBtn').addEventListener('click', () => handlers.routes());
    $('nextBtn').addEventListener('click', () => handlers.next());
    $('againBtn').addEventListener('click', () => handlers.restart());
    $('doneRoutesBtn').addEventListener('click', () => handlers.routes());
    $('chalkBtn').addEventListener('click', () => handlers.chalk());
    for (const b of document.querySelectorAll('#lookSeg button')) {
      b.addEventListener('click', () => handlers.look(b.dataset.look));
    }
    const pairs = [['optSound', 'optSound2', 'sound'], ['optMusic', 'optMusic2', 'music'], ['optHints', 'optHints2', 'hints']];
    for (const [a, b, key] of pairs) {
      for (const id of [a, b]) {
        $(id).addEventListener('change', (e) => {
          $(a).checked = $(b).checked = e.target.checked;
          handlers.setting(key, e.target.checked);
        });
      }
    }
  }

  setSettings(s) {
    $('optSound').checked = $('optSound2').checked = s.sound;
    $('optMusic').checked = $('optMusic2').checked = s.music;
    $('optHints').checked = $('optHints2').checked = s.hints;
    for (const b of document.querySelectorAll('#lookSeg button')) {
      const on = b.dataset.look === s.look;
      b.classList.toggle('on', on);
      b.setAttribute('aria-checked', on);
    }
  }

  show(name) {
    for (const s of this.screens) $(s).classList.toggle('hidden', s !== name);
  }
  hud(on) { $('hud').classList.toggle('hidden', !on); }
  loaded() { $('loading').classList.add('gone'); }
  fatal(msg) { const l = $('loading'); l.classList.add('error'); l.innerHTML = `<span>${msg}</span>`; }

  buildRouteList(best) {
    const list = $('routeList');
    list.innerHTML = '';
    for (const loc of LOCATIONS) {
      const head = document.createElement('div');
      head.className = 'loc';
      head.innerHTML = `<h3>${loc.name}</h3><span>${loc.sub}</span>`;
      list.appendChild(head);
      for (const r of ROUTES.filter((x) => x.loc === loc.id)) {
        const b = document.createElement('button');
        b.className = 'route';
        const color = r.loc === 'crag' ? '#b8ab93' : PALETTE[r.color];
        const t = best[r.id];
        b.innerHTML = `<i class="dot" style="background:${color}"></i><span class="id">${r.id}</span><span>${r.name}</span><span class="grade">${r.grade}</span><span class="best ${t ? 'done' : ''}">${t ? formatTime(t) : ''}</span>`;
        b.addEventListener('click', () => this.h.pick(r.id));
        list.appendChild(b);
      }
    }
  }

  setRoute(def) {
    $('hudRoute').textContent = `Route ${def.id}`;
    this.lastTimer = '';
  }

  // ----------------------------------------------------------- limb figure
  buildFigure() {
    const g = $('figBody');
    this.fig = {
      spine: el('line', {}, g), shoulders: el('line', {}, g), hips: el('line', {}, g),
      head: el('circle', { r: 5.5, class: 'head' }, g),
      limbs: {},
    };
    for (const l of ['LH', 'RH', 'LF', 'RF']) {
      const line = el('line', {}, g);
      const dot = el('circle', { r: 3.6, class: 'dot' }, g);
      const end = el('circle', { r: 13, class: 'end' }, g);
      end.style.cursor = 'pointer';
      end.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this.h.selectLimb(l); });
      this.fig.limbs[l] = { line, dot, end };
    }
  }

  // data: { pelvis:{x,y}, th, ends:{LH:{x,y,attached}}, selected, dims }
  updateFigure(d) {
    const S = 37, cx = 60, cy = 72;
    const px = (x) => cx + (x - d.pelvis.x) * S;
    const py = (y) => cy - (y - d.pelvis.y) * S;
    const c = Math.cos(d.th), s = Math.sin(d.th);
    const sm = { x: d.pelvis.x - s * d.dims.ps, y: d.pelvis.y + c * d.dims.ps };
    const sh = (side) => ({ x: sm.x + c * side * d.dims.sh, y: sm.y + s * side * d.dims.sh });
    const hp = (side) => ({ x: d.pelvis.x + c * side * d.dims.hh, y: d.pelvis.y + s * side * d.dims.hh - 0.05 });
    const F = this.fig;
    const set = (e, a) => { for (const k in a) e.setAttribute(k, a[k].toFixed ? a[k].toFixed(1) : a[k]); };
    const L = sh(-1), R = sh(1), HL = hp(-1), HR = hp(1);
    set(F.spine, { x1: px(d.pelvis.x), y1: py(d.pelvis.y), x2: px(sm.x), y2: py(sm.y) });
    set(F.shoulders, { x1: px(L.x), y1: py(L.y), x2: px(R.x), y2: py(R.y) });
    set(F.hips, { x1: px(HL.x), y1: py(HL.y), x2: px(HR.x), y2: py(HR.y) });
    set(F.head, { cx: px(sm.x - s * 0.2), cy: py(sm.y + c * 0.2) });
    const roots = { LH: L, RH: R, LF: HL, RF: HR };
    for (const l in F.limbs) {
      const e = d.ends[l], r = roots[l], f = F.limbs[l];
      let ex = px(e.x), ey = py(e.y);
      const dx = ex - 60, dy = ey - 60, dl = Math.hypot(dx, dy);
      if (dl > 50) { ex = 60 + (dx / dl) * 50; ey = 60 + (dy / dl) * 50; }
      set(f.line, { x1: px(r.x), y1: py(r.y), x2: ex, y2: ey });
      set(f.dot, { cx: ex, cy: ey });
      set(f.end, { cx: ex, cy: ey });
      const sel = d.selected === l;
      f.dot.setAttribute('class', 'dot' + (sel ? ' sel' : e.attached ? '' : ' free'));
      f.end.setAttribute('class', 'end' + (sel ? ' sel' : ''));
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

  showDone({ def, time, moves, best }) {
    $('doneRoute').textContent = `Route ${def.id} · ${def.name}`;
    $('doneTime').textContent = formatTime(time);
    $('doneMoves').textContent = moves;
    $('doneBest').textContent = best ? formatTime(best) : '—';
    this.show('done');
  }
}
