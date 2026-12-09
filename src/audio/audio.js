// Sound is synthesised, apart from the climber's voice: a few short recorded
// clips (CC0, credited in the README). Physical, close, quiet.
// Ambient room tone / wind, sparse generative music, and small body sounds.

// What comes out on a fall, one per slip, in the climber's voice. `at` is
// seconds after the slip; files are audio/<voice>-<kind>-<n>.mp3.
const CRIES = {
  ah: { at: 0.02, vol: 0.16, n: { f: 1, m: 2 } }, // startled, as the hold goes
  grunt: { at: 0.24, vol: 0.16, n: { f: 3, m: 3 } }, // the rope takes the weight
  ugh: { at: 0.62, vol: 0.14, n: { f: 2, m: 1 } }, // fed up, once the swing settles
};
// A small effort sound as a hand latches a hard hold: softer clips than the
// fall's, and quieter than the hand landing, so it's half-noticed.
const EFFORT = { at: 0, vol: 0.07, n: { f: 4, m: 4 } };

export class SoundScape {
  constructor() {
    this.ctx = null;
    this.sound = true;
    this.music = true;
    this.podsIn = false; // earbuds in: the world goes quiet and muffled, the score fades
    this.env = 'gym';
    this.nextAmb = 0;
    this.nextNote = 0;
    this.nextChord = 0;
    this.chordIdx = 0;
  }

  init() {
    if (this.ctx) { this.ctx.resume?.(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = (this.ctx = new AC());
    this.master = ctx.createGain();
    this.master.gain.value = 0.9;
    this.master.connect(ctx.destination);
    // everything heard from the world (body, room, reverb) passes through
    // one filter, so earbuds can muffle it
    this.world = ctx.createBiquadFilter();
    this.world.type = 'lowpass';
    this.world.frequency.value = 20000;
    this.worldGain = ctx.createGain();
    this.world.connect(this.worldGain);
    this.worldGain.connect(this.master);
    this.sfx = ctx.createGain();
    this.sfx.connect(this.world);
    this.amb = ctx.createGain();
    this.amb.connect(this.world);
    this.mus = ctx.createGain();
    this.mus.gain.value = this.music && !this.podsIn ? 0.32 : 0;
    this.mus.connect(this.master);
    // reverb from a generated impulse
    this.verb = ctx.createConvolver();
    this.verb.buffer = this.impulse(3.2, 2.6);
    this.verbGain = ctx.createGain();
    this.verbGain.gain.value = 0.5;
    this.verb.connect(this.verbGain);
    this.verbGain.connect(this.world);
    this.noise = this.noiseBuffer(2, 'white');
    this.brown = this.noiseBuffer(4, 'brown');
    this.loadCries();
    this.setSound(this.sound);
    this.startAmbience();
  }

  // Fetch and decode the voice clips in the background. A clip that fails to
  // load is simply never played.
  loadCries() {
    this.cries = { f: {}, m: {} };
    for (const voice of ['f', 'm']) {
      for (const [kind, c] of Object.entries({ ...CRIES, effort: EFFORT })) {
        const list = (this.cries[voice][kind] = []);
        for (let i = 1; i <= c.n[voice]; i++) {
          fetch(`audio/${voice}-${kind}-${i}.mp3`)
            .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))))
            .then((data) => new Promise((ok, fail) => this.ctx.decodeAudioData(data, ok, fail)))
            .then((buf) => list.push(buf))
            .catch(() => {});
        }
      }
    }
  }

  noiseBuffer(sec, kind) {
    const ctx = this.ctx;
    const b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate);
    const d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w;
    }
    return b;
  }
  impulse(sec, decay) {
    const ctx = this.ctx;
    const len = ctx.sampleRate * sec;
    const b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return b;
  }

  setSound(on) {
    this.sound = on;
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.sfx.gain.setTargetAtTime(on ? 1 : 0, t, 0.05);
    this.amb.gain.setTargetAtTime(on ? 1 : 0, t, 0.3);
  }
  setMusic(on) {
    this.music = on;
    if (!this.ctx) return;
    this.mus.gain.setTargetAtTime(on && !this.podsIn ? 0.32 : 0, this.ctx.currentTime, 0.8);
  }
  // Earbuds in: the world muffled and quieter, the generative score faded out.
  setPods(on) {
    this.podsIn = on;
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.world.frequency.setTargetAtTime(on ? 1300 : 20000, t, on ? 0.2 : 0.35);
    this.worldGain.gain.setTargetAtTime(on ? 0.55 : 1, t, 0.3);
    this.mus.gain.setTargetAtTime(this.music && !on ? 0.32 : 0, t, on ? 0.4 : 1.2);
  }
  // the soft tock of an earbud seating (or coming out), and a small two-note sign
  podClick(on) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.burst({ dur: 0.05, vol: 0.05, freq: 1700, q: 1.4, dest: this.master, verb: 0 });
    const notes = on ? [880, 1318.5] : [1318.5, 880];
    notes.forEach((f, i) => {
      const o = this.ctx.createOscillator();
      o.frequency.value = f;
      const g = this.ctx.createGain();
      const at = t + 0.12 + i * 0.13;
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(0.018, at + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 0.5);
      o.connect(g); g.connect(this.master);
      o.start(at); o.stop(at + 0.55);
    });
  }
  setEnv(env) {
    if (env === this.env && this.ambNodes) return;
    this.env = env;
    if (this.ctx) this.startAmbience();
  }
  suspend() { this.ctx?.suspend?.(); }
  resume() { this.ctx?.resume?.(); }

  // ------------------------------------------------------------------ ambience
  startAmbience() {
    const ctx = this.ctx;
    if (this.ambNodes) {
      const old = this.ambNodes;
      old.g.gain.setTargetAtTime(0, ctx.currentTime, 0.5);
      setTimeout(() => old.src.forEach((s) => { try { s.stop(); } catch (e) { /* ignore */ } }), 2500);
    }
    const g = ctx.createGain();
    g.gain.value = 0;
    g.connect(this.amb);
    const srcs = [];
    if (this.env === 'gym') {
      const s = ctx.createBufferSource();
      s.buffer = this.brown; s.loop = true;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 380;
      s.connect(f); f.connect(g);
      s.start();
      srcs.push(s);
      g.gain.setTargetAtTime(0.09, ctx.currentTime, 1.5);
    } else if (this.env === 'canyon') {
      // an evening breeze, lower and slower than the lake's
      const s = ctx.createBufferSource();
      s.buffer = this.noise; s.loop = true;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 300; f.Q.value = 0.6;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.05;
      const lg = ctx.createGain(); lg.gain.value = 120;
      lfo.connect(lg); lg.connect(f.frequency);
      const wg = ctx.createGain(); wg.gain.value = 0.035;
      const lfo2 = ctx.createOscillator(); lfo2.frequency.value = 0.033;
      const lg2 = ctx.createGain(); lg2.gain.value = 0.02;
      lfo2.connect(lg2); lg2.connect(wg.gain);
      s.connect(f); f.connect(wg); wg.connect(g);
      s.start(); lfo.start(); lfo2.start();
      srcs.push(s, lfo, lfo2);
      // crickets: a high tone, pulsed fast, in slow bursts; two of them, either side
      for (const [freq, pulse, burst, pan] of [[4350, 26, 0.9, -0.5], [4780, 31, 0.71, 0.45]]) {
        const o = ctx.createOscillator(); o.frequency.value = freq;
        const a = ctx.createGain(); a.gain.value = 0.5;
        const fast = ctx.createOscillator(); fast.type = 'square'; fast.frequency.value = pulse;
        const fg = ctx.createGain(); fg.gain.value = 0.5;
        fast.connect(fg); fg.connect(a.gain);
        const b = ctx.createGain(); b.gain.value = 0.5;
        const slow = ctx.createOscillator(); slow.type = 'square'; slow.frequency.value = burst;
        const sg = ctx.createGain(); sg.gain.value = 0.5;
        slow.connect(sg); sg.connect(b.gain);
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = 4;
        const lvl = ctx.createGain(); lvl.gain.value = 0.0035;
        o.connect(a); a.connect(b); b.connect(bp); bp.connect(lvl);
        let node = lvl;
        if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; lvl.connect(p); node = p; }
        node.connect(g);
        o.start(); fast.start(); slow.start();
        srcs.push(o, fast, slow);
      }
      g.gain.setTargetAtTime(1.0, ctx.currentTime, 1.5);
    } else {
      const s = ctx.createBufferSource();
      s.buffer = this.noise; s.loop = true;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 0.5;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
      const lg = ctx.createGain(); lg.gain.value = 180;
      lfo.connect(lg); lg.connect(f.frequency);
      const wg = ctx.createGain(); wg.gain.value = 0.05;
      const lfo2 = ctx.createOscillator(); lfo2.frequency.value = 0.045;
      const lg2 = ctx.createGain(); lg2.gain.value = 0.025;
      lfo2.connect(lg2); lg2.connect(wg.gain);
      s.connect(f); f.connect(wg); wg.connect(g);
      s.start(); lfo.start(); lfo2.start();
      srcs.push(s, lfo, lfo2);
      // distant water hush
      const w = ctx.createBufferSource(); w.buffer = this.brown; w.loop = true;
      const wf = ctx.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 900;
      const wgain = ctx.createGain(); wgain.gain.value = 0.05;
      w.connect(wf); wf.connect(wgain); wgain.connect(g);
      w.start(); srcs.push(w);
      g.gain.setTargetAtTime(1.0, ctx.currentTime, 1.5);
    }
    this.ambNodes = { g, src: srcs };
  }

  update(dt) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    if (t > this.nextAmb) {
      if (this.env === 'gym') {
        if (Math.random() < 0.6) this.thud(0.02 + Math.random() * 0.02, 70);
        else this.click(0.008);
        this.nextAmb = t + 6 + Math.random() * 12;
      } else if (this.env === 'canyon') {
        this.wren();
        this.nextAmb = t + 14 + Math.random() * 18;
      } else {
        this.bird();
        this.nextAmb = t + 3 + Math.random() * 8;
      }
    }
    if (this.music && !this.podsIn) this.updateMusic(t);
  }

  // ------------------------------------------------------------------ music
  updateMusic(t) {
    const chords = [
      [146.83, 220.0, 329.63, 369.99],
      [123.47, 185.0, 293.66, 440.0],
      [98.0, 146.83, 246.94, 369.99],
      [110.0, 164.81, 277.18, 329.63],
    ];
    if (t > this.nextChord) {
      const ch = chords[this.chordIdx++ % chords.length];
      for (const f of ch) this.pad(f, t, 15);
      this.nextChord = t + 13;
    }
    if (t > this.nextNote) {
      const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25];
      const n = scale[Math.floor(Math.random() * scale.length)];
      this.piano(n, t + 0.05, 0.045);
      if (Math.random() < 0.3) this.piano(scale[Math.floor(Math.random() * scale.length)], t + 0.7, 0.03);
      this.nextNote = t + 4 + Math.random() * 6;
    }
  }
  pad(f, t, dur) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.03, t + 4.5);
    g.gain.setValueAtTime(0.03, t + dur - 5);
    g.gain.linearRampToValueAtTime(0, t + dur);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100;
    for (const [type, det] of [['sine', 0], ['triangle', 4]]) {
      const o = ctx.createOscillator();
      o.type = type; o.frequency.value = f; o.detune.value = det;
      o.connect(lp);
      o.start(t); o.stop(t + dur + 0.1);
    }
    lp.connect(g);
    g.connect(this.mus);
    const send = ctx.createGain(); send.gain.value = 0.6;
    g.connect(send); send.connect(this.verb);
  }
  piano(f, t, vol, dest) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.8);
    for (const [m, a] of [[1, 1], [2, 0.28], [3, 0.08]]) {
      const o = ctx.createOscillator();
      o.type = 'sine'; o.frequency.value = f * m;
      const og = ctx.createGain(); og.gain.value = a;
      o.connect(og); og.connect(g);
      o.start(t); o.stop(t + 4);
    }
    g.connect(dest || this.mus);
    const send = ctx.createGain(); send.gain.value = 0.9;
    g.connect(send); send.connect(this.verb);
  }

  // ------------------------------------------------------------------ sfx helpers
  // `at`: seconds from now, so a sequence of sounds lands on the audio clock
  burst({ at = 0, dur = 0.1, vol = 0.1, type = 'bandpass', freq = 1000, q = 1, attack = 0.004, freqEnd, dest, verb = 0.1, pan = 0 }) {
    if (!this.ctx || !this.sound) return;
    const ctx = this.ctx, t = ctx.currentTime + at;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = g;
    if (ctx.createStereoPanner && pan) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); node = p; }
    s.connect(f); f.connect(g);
    node.connect(dest || this.sfx);
    if (verb) { const v = ctx.createGain(); v.gain.value = verb; node.connect(v); v.connect(this.verb); }
    s.start(t, Math.random() * 1.5);
    s.stop(t + dur + 0.05);
  }
  tone({ at = 0, f0 = 120, f1 = 70, dur = 0.1, vol = 0.1, type = 'sine', dest, verb = 0 }) {
    if (!this.ctx || !this.sound) return;
    const ctx = this.ctx, t = ctx.currentTime + at;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || this.sfx);
    if (verb) { const v = ctx.createGain(); v.gain.value = verb; g.connect(v); v.connect(this.verb); }
    o.start(t); o.stop(t + dur + 0.05);
  }
  thud(vol, f) { this.tone({ f0: f, f1: f * 0.55, dur: 0.35, vol, dest: this.amb, verb: 0.5 }); }
  click(vol) { this.burst({ dur: 0.05, vol, freq: 2400, q: 3, dest: this.amb, verb: 0.6, pan: Math.random() - 0.5 }); }
  bird() {
    if (!this.ctx || !this.sound) return;
    const ctx = this.ctx;
    const n = 2 + Math.floor(Math.random() * 3);
    const base = 2600 + Math.random() * 1400;
    const pan = Math.random() * 1.6 - 0.8;
    for (let i = 0; i < n; i++) {
      const t = ctx.currentTime + i * (0.13 + Math.random() * 0.06);
      const o = ctx.createOscillator();
      o.frequency.setValueAtTime(base, t);
      o.frequency.linearRampToValueAtTime(base * (1.15 + Math.random() * 0.2), t + 0.05);
      o.frequency.linearRampToValueAtTime(base * 0.95, t + 0.1);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.012, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      let node = g;
      if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); node = p; }
      o.connect(g); node.connect(this.amb);
      const v = ctx.createGain(); v.gain.value = 0.4; node.connect(v); v.connect(this.verb);
      o.start(t); o.stop(t + 0.13);
    }
  }

  // A canyon wren's song: clear whistled notes tumbling down the scale,
  // quickening, then slowing at the bottom.
  wren() {
    if (!this.ctx || !this.sound) return;
    const ctx = this.ctx;
    const n = 8 + Math.floor(Math.random() * 4);
    const pan = Math.random() * 1.4 - 0.7;
    let t = ctx.currentTime + 0.05, f = 3600 + Math.random() * 400;
    for (let i = 0; i < n; i++) {
      const k = i / (n - 1);
      const o = ctx.createOscillator();
      o.frequency.setValueAtTime(f * 1.04, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.94, t + 0.085);
      const g = ctx.createGain();
      const vol = 0.011 * (1 - 0.35 * k);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
      let node = g;
      if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); node = p; }
      o.connect(g); node.connect(this.amb);
      const v = ctx.createGain(); v.gain.value = 0.6; node.connect(v); v.connect(this.verb);
      o.start(t); o.stop(t + 0.12);
      t += 0.13 - 0.03 * Math.sin(Math.PI * k) + (k > 0.8 ? 0.06 : 0);
      f *= 0.915;
    }
  }

  // ------------------------------------------------------------------ body sounds
  handPlace(quality = 0.5) {
    this.tone({ f0: 130, f1: 70, dur: 0.09, vol: 0.09 });
    this.burst({ dur: 0.08, vol: 0.12 + quality * 0.04, freq: 900 + quality * 400, q: 1.1, verb: 0.08 });
  }
  footPlace() {
    this.burst({ dur: 0.13, vol: 0.12, freq: 520, q: 1.8, freqEnd: 380, verb: 0.05 });
    this.tone({ f0: 1350, f1: 1150, dur: 0.05, vol: 0.006, type: 'triangle' });
  }
  lift() { this.burst({ dur: 0.2, vol: 0.035, type: 'bandpass', freq: 2800, q: 0.7, attack: 0.05, freqEnd: 1800, verb: 0 }); }
  chalk() {
    for (let i = 0; i < 3; i++) setTimeout(() => this.burst({ dur: 0.14, vol: 0.055, freq: 2600, q: 0.8, attack: 0.03, verb: 0.05 }), i * 120);
  }
  breath(out = true, vol = 0.03, at = 0) {
    this.burst({ at, dur: out ? 1.1 : 0.85, vol, freq: out ? 950 : 700, freqEnd: out ? 600 : 1000, q: 0.6, attack: out ? 0.15 : 0.3, verb: 0.05 });
  }
  slip(voice = 'f', kind) {
    this.burst({ dur: 0.25, vol: 0.12, freq: 700, q: 0.8, freqEnd: 300 });
    // the rope runs a moment, then comes tight: a muffled thump, no pitch
    this.burst({ at: 0.1, dur: 0.18, vol: 0.03, freq: 1400, q: 0.7, attack: 0.06, freqEnd: 700, verb: 0.05 });
    this.burst({ at: 0.26, dur: 0.3, vol: 0.15, freq: 380, q: 1, attack: 0.01, freqEnd: 180, verb: 0.12 });
    if (!kind) { // never the same kind twice running
      const kinds = Object.keys(CRIES).filter((k) => k !== this.lastCry);
      kind = kinds[Math.floor(Math.random() * kinds.length)];
    }
    this.lastCry = kind;
    const played = this.cry(voice, kind);
    if (!played || kind !== 'ugh') this.breath(true, 0.05, 0.7);
  }
  effort(voice = 'f') { return this.cry(voice, 'effort'); }
  cry(voice, kind) {
    if (!this.ctx || !this.sound) return false;
    const list = this.cries?.[voice]?.[kind];
    if (!list?.length) return false;
    let buf = list[Math.floor(Math.random() * list.length)];
    if (buf === this.lastClip && list.length > 1) buf = list[(list.indexOf(buf) + 1) % list.length];
    this.lastClip = buf;
    const ctx = this.ctx, c = CRIES[kind] || EFFORT, t = ctx.currentTime + c.at;
    const s = ctx.createBufferSource();
    s.buffer = buf;
    s.playbackRate.value = 0.97 + Math.random() * 0.06; // never quite the same twice
    const g = ctx.createGain();
    g.gain.value = c.vol;
    s.connect(g); g.connect(this.sfx);
    const v = ctx.createGain(); v.gain.value = 0.1;
    g.connect(v); v.connect(this.verb);
    s.start(t);
    return true;
  }
  reject() { this.burst({ dur: 0.18, vol: 0.03, freq: 1800, q: 0.7, attack: 0.04 }); }
  top() {
    this.breath(true, 0.05);
    if (!this.ctx) return;
    const t = this.ctx.currentTime + 0.4;
    if (this.sound) {
      this.piano(293.66, t, 0.03, this.sfx); // one low note, a nod rather than a fanfare
    }
  }
  ui() { this.tone({ f0: 1250, f1: 1200, dur: 0.035, vol: 0.012 }); }
}
