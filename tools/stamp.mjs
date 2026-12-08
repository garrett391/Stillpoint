// Stamps index.html's links to style.css and game.js with a short hash of
// each file's contents (style.css?v=1a2b3c4d), so a browser can never pair a
// fresh page with a stale stylesheet or script from its cache. Run by
// `npm run build` after bundling.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../', import.meta.url);
const hash = (file) => createHash('sha256').update(readFileSync(new URL(file, root))).digest('hex').slice(0, 8);

const page = new URL('index.html', root);
let html = readFileSync(page, 'utf8');
for (const file of ['style.css', 'game.js']) {
  const ref = new RegExp(`(["'])${file.replace('.', '\\.')}(\\?v=[0-9a-f]*)?\\1`, 'g');
  const n = html.match(ref)?.length ?? 0;
  if (n !== 1) throw new Error(`stamp: expected one link to ${file} in index.html, found ${n}`);
  html = html.replace(ref, `$1${file}?v=${hash(file)}$1`);
}
writeFileSync(page, html);
