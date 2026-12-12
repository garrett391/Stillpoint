// Tiles images into a contact sheet. Usage: node sheet.mjs out.jpg cols width img...
import { execFileSync } from 'node:child_process';
import './common.mjs';
const [out, cols, width, ...imgs] = process.argv.slice(2);
const c = +cols, w = +width, rows = Math.ceil(imgs.length / c);
const inputs = imgs.flatMap((f) => ['-i', f]);
const scaled = imgs.map((_, i) => `[${i}]scale=${w}:-2[s${i}]`).join(';');
const layout = imgs.map((_, i) => `${(i % c) * w}_${Math.floor(i / c)}*H`).join('|');
// heights are equal (same source size), so use the first one's height via a fixed expression
const h = `h0`;
const lay = imgs.map((_, i) => `${(i % c) === 0 ? '0' : Array.from({ length: i % c }, () => 'w0').join('+')}_${Math.floor(i / c) === 0 ? '0' : Array.from({ length: Math.floor(i / c) }, () => h).join('+')}`).join('|');
const filter = `${scaled};${imgs.map((_, i) => `[s${i}]`).join('')}xstack=inputs=${imgs.length}:layout=${lay}:fill=gray`;
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', imgs.length > 1 ? filter : `[0]scale=${w}:-2`, out], { stdio: 'inherit' });
console.log(out, rows, 'rows');
