// Cuts the trailer together. Usage: node compose.mjs <out.mp4>
import { execFileSync } from 'node:child_process';
import { ROOT } from './common.mjs';
const OUT = process.argv[2] || 'trailer.mp4';
const SONG = `${ROOT}/music/01 Golden Hour Ascent.m4a`;
const FPS = 30, BEAT = 0.663;
const SONG_IN = 9.05; // where the song starts: the swell, just before the hit
const HIT = 10.75; // the hit, in the song
const INTRO_AT = 6.95; // trailer time of the intro's first frame (moves at +0.6, +2.0; tap +4.03, seated +4.6, move +5.2)
const CLICK = INTRO_AT + 4.6; // the earbuds seat (trailer time); the song starts here
const D = CLICK + (HIT - SONG_IN); // the first cut lands on the hit

const inputs = [], filters = [];
const input = (args) => { inputs.push(...args); return inputs.filter((a) => a === '-i').length - 1; };
const still = (file, t) => input(['-loop', '1', '-framerate', String(FPS), '-t', t.toFixed(3), '-i', file]);
const seq = (dir) => input(['-framerate', String(FPS), '-i', `${dir}/%05d.jpg`]);
const norm = 'fps=30,scale=1920:1080,setsar=1,format=yuv420p,settb=AVTB,setpts=PTS-STARTPTS';
let n = 0; const L = () => `v${n++}`;

// ---------------------------------------------------------------- opening
const h1 = still('cards/hook-1.png', 2.9), h2 = still('cards/hook-2.png', 3.0), ti = still('cards/title.png', 2.75);
const intro = seq('tr-intro');
const introFrames = Math.round((D - INTRO_AT) * FPS);
filters.push(
  `[${h1}]${norm},fade=t=in:st=0:d=1.0:color=0xe8e3db[a1]`,
  `[${h2}]${norm}[a2]`,
  `[a1][a2]xfade=transition=fade:duration=0.7:offset=2.2[a3]`,
  `[${ti}]${norm}[a4]`,
  `[a3][a4]xfade=transition=fade:duration=0.5:offset=4.7[a5]`,
  `[${intro}]trim=start_frame=0:end_frame=${introFrames},${norm}[a6]`,
  `[a5][a6]xfade=transition=fade:duration=0.5:offset=${INTRO_AT.toFixed(3)}[open]`,
);

// ---------------------------------------------------------------- montage, on the beat
const shots = [
  { src: 'tr-tap', at: 0.6, beats: 4, cap: 'tap' },
  { src: 'tr-limb', at: 0.4, beats: 4, cap: 'limb' },
  { src: 'tr-chalk', at: 0.3, beats: 4, cap: 'chalk' },
  { src: 'tr-fall', at: 6.6, beats: 4, cap: 'fall' },
  { src: 'tr-places', at: 0.6, beats: 2, cap: 'places', capOut: false },
  { src: 'tr-places', at: 78 / 30 + 0.6, beats: 2, cap: 'places', capIn: false, capOut: false },
  { src: 'tr-places', at: 156 / 30 + 0.6, beats: 2, cap: 'places', capIn: false },
  { src: 'tr-music', at: 0.6, beats: 4, cap: 'music' },
  { devices: true, at: 1.0, beats: 4, cap: 'phone' },
];
const seqs = {};
const src = (dir) => seq(dir); // each use its own input: a stream feeds one chain
const labels = ['open'];
let beats = 0, fStart = Math.round(D * FPS);
for (const s of shots) {
  beats += s.beats;
  const fEnd = Math.round((D + beats * BEAT) * FPS), N = fEnd - fStart, dur = N / FPS;
  const a = Math.round(s.at * FPS);
  const out = L();
  let base;
  if (s.devices) {
    const desk = src('tr-desk'), phone = src('tr-phone'), frame = still('cards/frame-devices.png', dur);
    base = L();
    filters.push(
      `color=c=0xe8e3db:s=1920x1080:r=30:d=${dur.toFixed(3)},setsar=1,format=yuv420p,settb=AVTB[${base}bg]`,
      `[${desk}]trim=start_frame=${a}:end_frame=${a + N},setpts=PTS-STARTPTS,scale=1240:698[${base}d]`,
      `[${phone}]trim=start_frame=${a}:end_frame=${a + N},setpts=PTS-STARTPTS,scale=360:779[${base}p]`,
      `[${frame}]fps=30,format=rgba,setpts=PTS-STARTPTS[${base}f]`,
      `[${base}bg][${base}d]overlay=115:251[${base}1]`,
      `[${base}1][${base}p]overlay=1445:210[${base}2]`,
      `[${base}2][${base}f]overlay=0:0,${norm}[${base}]`,
    );
  } else {
    base = L();
    filters.push(`[${src(s.src)}]trim=start_frame=${a}:end_frame=${a + N},${norm}[${base}]`);
  }
  const c = still(`cards/cap-${s.cap}.png`, dur);
  const fades = [s.capIn !== false ? `fade=t=in:st=0:d=0.2:alpha=1` : null, s.capOut !== false ? `fade=t=out:st=${(dur - 0.22).toFixed(3)}:d=0.2:alpha=1` : null].filter(Boolean).join(',');
  filters.push(`[${c}]fps=30,format=rgba,setpts=PTS-STARTPTS${fades ? ',' + fades : ''}[${out}c]`, `[${base}][${out}c]overlay=0:0:shortest=1,${norm}[${out}]`);
  labels.push(out);
  fStart = fEnd;
}
const montageEnd = fStart / FPS;

// ---------------------------------------------------------------- top-out, then the end card
const TOP = 6.0, TOP_IN = 3.6, END = 6.2, XF = 0.8;
const top = seq('tr-topout'), end = still('cards/end.png', END);
filters.push(
  `[${top}]trim=start_frame=${Math.round(TOP_IN * FPS)}:end_frame=${Math.round((TOP_IN + TOP) * FPS)},${norm}[t1]`,
  `[${end}]${norm}[t2]`,
  `[t1][t2]xfade=transition=fade:duration=${XF}:offset=${(TOP - XF).toFixed(3)}[close]`,
);
labels.push('close');
filters.push(`${labels.map((l) => `[${l}]`).join('')}concat=n=${labels.length}:v=1:a=0[v]`);
const total = montageEnd + TOP - XF + END;

// ---------------------------------------------------------------- sound
const amb = input(['-i', 'amb.webm']);
const song = input(['-ss', String(SONG_IN), '-i', SONG]);
const AMB_CLICK = 11.56; // the earbuds seat, in the ambience recording
const ambShift = AMB_CLICK - CLICK;
filters.push(
  `[${amb}]atrim=start=${ambShift.toFixed(3)},asetpts=PTS-STARTPTS,volume=15dB,afade=t=in:st=0:d=1.4,afade=t=out:st=${(D - 0.4).toFixed(3)}:d=1.6,apad[am]`,
  `[${song}]afade=t=in:st=0:d=0.1,adelay=${Math.round(CLICK * 1000)}:all=1,volume=-1.5dB,afade=t=out:st=${(total - 3.2).toFixed(3)}:d=3.2,apad[sg]`,
  `[am][sg]amix=inputs=2:normalize=0:duration=longest,atrim=end=${total.toFixed(3)},alimiter=limit=0.95[a]`,
);

console.log(`hit/first cut at ${D.toFixed(2)} s, montage ends ${montageEnd.toFixed(2)} s, total ${total.toFixed(2)} s`);
const args = ['-y', '-v', 'error', '-stats', ...inputs, '-filter_complex', filters.join(';\n'), '-map', '[v]', '-map', '[a]',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '19', '-maxrate', '16M', '-bufsize', '32M', '-pix_fmt', 'yuv420p', '-r', '30',
  '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '-t', total.toFixed(3), OUT];
execFileSync('ffmpeg', args, { stdio: 'inherit' });


