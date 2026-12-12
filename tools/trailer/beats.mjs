// Tempo and beat grid of a song, from an onset envelope.
// Usage: node beats.mjs [audio, relative to the repo]
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { ROOT } from './common.mjs';
const SR = 11025, HOP = 128;
const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', resolve(ROOT, process.argv[2] || 'music/01 Golden Hour Ascent.m4a'), '-t', '60', '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
const x = new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4);
// energy per hop, log, positive difference = onset strength
const n = Math.floor(x.length / HOP), e = new Float32Array(n), on = new Float32Array(n);
for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < HOP; j++) { const v = x[i * HOP + j]; s += v * v; } e[i] = Math.log(1e-6 + s); }
for (let i = 1; i < n; i++) on[i] = Math.max(0, e[i] - e[i - 1]);
const fps = SR / HOP;
// loudness per second
const rms = [];
for (let s = 0; s < 60; s++) { let a = 0, c = 0; for (let i = Math.floor(s * fps); i < Math.min(n, (s + 1) * fps); i++) { a += Math.exp(e[i]); c++; } rms.push((10 * Math.log10(a / c / HOP + 1e-9)).toFixed(0)); }
console.log('dB per second:', rms.join(' '));
// tempo by autocorrelation over 70..180 bpm, from 5 s on
const a0 = Math.floor(5 * fps);
let best = 0, bestLag = 0;
for (let bpm = 70; bpm <= 180; bpm += 0.25) {
  const lag = (60 / bpm) * fps;
  let s = 0;
  for (let i = a0; i < n - lag - 1; i++) { const l = Math.floor(i + lag), f = i + lag - l; s += on[i] * (on[l] * (1 - f) + on[l + 1] * f); }
  if (s > best) { best = s; bestLag = bpm; }
}
const period = (60 / bestLag) * fps;
// phase: the offset that best lines up with onsets
let bp = 0, bpv = 0;
for (let p = 0; p < period; p += 0.25) { let s = 0; for (let t = a0 + p; t < n; t += period) s += on[Math.round(t)] || 0; if (s > bpv) { bpv = s; bp = p; } }
const first = ((a0 + bp) / fps) % (60 / bestLag);
console.log(`tempo ${bestLag} bpm, beat ${(60 / bestLag).toFixed(4)} s, first beat at ${first.toFixed(3)} s`);
const beats = []; for (let t = first; t < 60; t += 60 / bestLag) beats.push(t.toFixed(2));
console.log('beats:', beats.slice(0, 80).join(' '));
