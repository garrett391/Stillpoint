// Shared settings for the trailer scripts. Everything they write goes in out/.
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const ROOT = resolve(here, '../..');
export const OUT = resolve(here, 'out');
// the game, served locally (npm run serve)
export const BASE = process.env.STILLPOINT_URL || 'http://127.0.0.1:8080/';
// a Chromium browser; Edge on Windows by default
export const BROWSER = process.env.STILLPOINT_BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';

mkdirSync(OUT, { recursive: true });
process.chdir(OUT);
