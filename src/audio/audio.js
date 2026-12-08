// All sound is synthesised: no files to load. Physical, close, quiet.
// Ambient room tone / wind, sparse generative music, and small body sounds.

// ------------------------------------------------------------------ voice data
// Two voices, apart in pitch and in the size of the vocal tract.
const VOICES = {
  f: { f0: 205, fs: 1.17 },
  m: { f0: 112, fs: 1.0 },
};
// Formants F1–F4 (Hz) of an adult male tract; the other voice scales them up.
const VOWELS = {
  a: [730, 1090, 2440, 3400], // "ah"
  u: [640, 1190, 2390, 3300], // "uh"
  e: [500, 1400, 2450, 3400], // neutral, mouth half shut
  g: [340, 1700, 2350, 3300], // tongue up at the back: the end of "ugh"
};
const BANDWIDTHS = [80, 100, 140, 250];
// What comes out on a fall. Times are seconds from the slip; pitch is a
// multiple of the voice's own; vowels glide between the keys.
const CRIES = {
  // startled as the hold goes, cut short when the rope takes the weight
  ah: { at: 0.03, dur: 0.29, onset: 0.008, release: 0.05, vol: 1, press: 0.4, breath: 0.1,
    pitch: [[0, 1.4], [0.05, 1.75], [0.17, 1.55], [0.29, 1.2]], vowel: [[0, 'a'], [0.2, 'a'], [0.29, 'u']] },
  // the harness bites: short, pressed, dropping into creak
  grunt: { at: 0.26, dur: 0.24, onset: 0.012, release: 0.07, vol: 1, press: 1, breath: 0.08, creak: 1,
    pitch: [[0, 1.15], [0.05, 1.2], [0.15, 0.85], [0.24, 0.55]], vowel: [[0, 'e'], [0.24, 'u']] },
  // once the swing settles: a breathy, falling, fed-up "ugh"
  ugh: { at: 0.62, dur: 0.6, onset: 0.06, release: 0.22, vol: 0.85, press: 0, breath: 0.35, h: 0.08,
    pitch: [[0, 1.2], [0.1, 1.3], [0.4, 0.95], [0.6, 0.78]], vowel: [[0, 'u'], [0.35, 'u'], [0.6, 'g']] },
};

export class SoundScape {
  constructor() {
    this.ctx = null;
    this.sound = true;
    this.music = true;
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
    this.sfx = ctx.createGain();
    this.sfx.connect(this.master);
    this.amb = ctx.createGain();
    this.amb.connect(this.master);
    this.mus = ctx.createGain();
    this.mus.gain.value = this.music ? 0.32 : 0;
    this.mus.connect(this.master);
    // reverb from a generated impulse
    this.verb = ctx.createConvolver();
    this.verb.buffer = this.impulse(3.2, 2.6);
    this.verbGain = ctx.createGain();
    this.verbGain.gain.value = 0.5;
    this.verb.connect(this.verbGain);
    this.verbGain.connect(this.master);
    this.noise = this.noiseBuffer(2, 'white');
    this.brown = this.noiseBuffer(4, 'brown');
    this.wobble = this.wobbleBuffer(3, 30);
    this.setSound(this.sound);
    this.startAmbience();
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
  // smooth random wander in [-1, 1], `rate` new values a second
  wobbleBuffer(sec, rate) {
    const ctx = this.ctx;
    const b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate);
    const d = b.getChannelData(0);
    const step = ctx.sampleRate / rate;
    let a = Math.random() * 2 - 1, z = Math.random() * 2 - 1;
    for (let i = 0; i < d.length; i++) {
      const u = (i % step) / step;
      if (i > 0 && u * step < 1) { a = z; z = Math.random() * 2 - 1; }
      d[i] = a + (z - a) * (0.5 - 0.5 * Math.cos(Math.PI * u));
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
    this.mus.gain.setTargetAtTime(on ? 0.32 : 0, this.ctx.currentTime, 0.8);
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
      } else {
        this.bird();
        this.nextAmb = t + 3 + Math.random() * 8;
      }
    }
    if (this.music) this.updateMusic(t);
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
    this.tone({ at: 0.26, f0: 90, f1: 60, dur: 0.3, vol: 0.12 });
    this.tone({ at: 0.26, f0: 95, f1: 80, dur: 0.4, vol: 0.02, type: 'sawtooth' });
    if (!kind) {
      const kinds = Object.keys(CRIES).filter((k) => k !== this.lastCry);
      kind = kinds[Math.floor(Math.random() * kinds.length)];
    }
    this.lastCry = kind;
    this.cry(kind, voice);
    if (kind !== 'ugh') this.breath(true, 0.05, 0.7);
  }

  // A human sound by formant synthesis: a jittery glottal buzz and breath
  // noise, through a cascade of resonators standing in for the vocal tract.
  cry(kind, voice = 'f') {
    if (!this.ctx || !this.sound) return;
    const ctx = this.ctx, c = CRIES[kind], v = VOICES[voice] || VOICES.f;
    const t0 = ctx.currentTime + c.at, t1 = t0 + c.dur, h = c.h || 0;
    const f0 = v.f0 * (0.94 + Math.random() * 0.12); // never quite the same twice
    const stop = t1 + 0.4;
    const wob = (amount, param) => {
      const s = ctx.createBufferSource();
      s.buffer = this.wobble;
      const g = ctx.createGain(); g.gain.value = amount;
      s.connect(g); g.connect(param);
      s.start(t0, Math.random() * (this.wobble.duration - c.dur - 0.5)); s.stop(stop);
      return g;
    };

    // the buzz: pitch contour, jitter, a little shimmer; pressed voices are brighter
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(c.pitch[0][1] * f0, t0);
    for (const [t, m] of c.pitch) osc.frequency.exponentialRampToValueAtTime(m * f0, t0 + t + 1e-3);
    const jit = wob(18, osc.detune);
    if (c.creak) { // the voice breaks up as it bottoms out
      jit.gain.setValueAtTime(18, t1 - 0.1);
      jit.gain.linearRampToValueAtTime(140, t1);
    }
    const tilt = ctx.createBiquadFilter();
    tilt.type = 'highshelf'; tilt.frequency.value = 1100;
    tilt.gain.value = (c.press || 0) * 8 - (c.breath || 0) * 14;
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0, t0);
    amp.gain.setValueAtTime(0, t0 + h);
    amp.gain.linearRampToValueAtTime(1, t0 + h + c.onset);
    amp.gain.setTargetAtTime(0.75, t0 + h + c.onset, c.dur * 0.6);
    amp.gain.setTargetAtTime(0, t1 - c.release, c.release / 3);
    const shimmer = ctx.createGain();
    wob(0.12, shimmer.gain);
    osc.connect(tilt); tilt.connect(shimmer); shimmer.connect(amp);

    // breath: an "h" lead-in, a share of the voice, and what is left after it
    const nz = ctx.createBufferSource();
    nz.buffer = this.noise;
    const nzg = ctx.createGain();
    const b = c.breath || 0;
    nzg.gain.setValueAtTime(0, t0);
    nzg.gain.linearRampToValueAtTime(h ? 0.5 : b, t0 + (h || c.onset));
    nzg.gain.linearRampToValueAtTime(b, t0 + h + c.onset + 0.03);
    nzg.gain.setTargetAtTime(0, t1 - c.release * 0.3, c.release * 0.6);
    nz.connect(nzg);

    // the tract: four resonant lowpasses in series, each flat below its peak
    const amt = ctx.createGain();
    let node = amt;
    BANDWIDTHS.forEach((bw, i) => {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      c.vowel.forEach(([t, vw], j) => {
        const hz = VOWELS[vw][i] * v.fs;
        const q = 20 * Math.log10(hz / (bw * v.fs));
        if (j === 0) { f.frequency.setValueAtTime(hz, t0); f.Q.setValueAtTime(q, t0); }
        else { f.frequency.linearRampToValueAtTime(hz, t0 + t); f.Q.linearRampToValueAtTime(q, t0 + t); }
      });
      node.connect(f);
      node = f;
    });
    amp.connect(amt); nzg.connect(amt);

    const out = ctx.createGain();
    out.gain.value = 0.016 * c.vol;
    node.connect(out);
    out.connect(this.sfx);
    const send = ctx.createGain(); send.gain.value = 0.12;
    out.connect(send); send.connect(this.verb);
    osc.start(t0); osc.stop(stop);
    nz.start(t0, Math.random() * 0.5); nz.stop(stop);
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
