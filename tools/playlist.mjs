// Lists the songs in music/ for the in-game player: writes music/playlist.json.
// Run: node tools/playlist.mjs (npm run build runs it too).
//
// Songs play in file-name order, so number them to choose it (01 …, 02 …).
// Each song's title comes from its ID3 title tag when it has one, otherwise
// from its file name.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';

const DIR = new URL('../music/', import.meta.url);
const TYPES = /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac)$/i;

// The title frame (TIT2) of an ID3v2 tag at the start of the file, if any.
function id3Title(buf) {
  if (buf.length < 10 || buf.toString('latin1', 0, 3) !== 'ID3') return '';
  const ver = buf[3];
  const syncsafe = (o) => (buf[o] << 21) | (buf[o + 1] << 14) | (buf[o + 2] << 7) | buf[o + 3];
  const end = Math.min(buf.length, 10 + syncsafe(6));
  let o = 10;
  if (buf[5] & 0x40) o += ver === 4 ? syncsafe(10) : buf.readUInt32BE(10) + 4; // extended header
  while (o + 10 <= end) {
    const id = buf.toString('latin1', o, o + 4);
    if (!/^[A-Z0-9]{4}$/.test(id)) break;
    const size = ver === 4 ? syncsafe(o + 4) : buf.readUInt32BE(o + 4);
    const body = buf.subarray(o + 10, o + 10 + size);
    if (id === 'TIT2' && body.length > 1) {
      const enc = body[0], text = body.subarray(1);
      let s;
      if (enc === 0) s = text.toString('latin1');
      else if (enc === 3) s = text.toString('utf8');
      else if (enc === 1) {
        const le = text[0] === 0xff && text[1] === 0xfe;
        const raw = text.subarray(text[0] === 0xff || text[0] === 0xfe ? 2 : 0);
        s = le ? raw.toString('utf16le') : Buffer.from(raw).swap16().toString('utf16le');
      } else s = Buffer.from(text.subarray(0, text.length - (text.length % 2))).swap16().toString('utf16le');
      return s.replace(/\0+$/, '').trim();
    }
    o += 10 + size;
  }
  return '';
}

// "03_morning-climb (final).mp3" → "Morning climb (final)"
function fromName(name) {
  const s = name.replace(TYPES, '').replace(/^\d+[\s._-]*/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  return s ? s[0].toUpperCase() + s.slice(1) : name;
}

if (!existsSync(DIR)) mkdirSync(DIR);
const files = readdirSync(DIR).filter((f) => TYPES.test(f)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
const tracks = files.map((f) => {
  let title = '';
  try { title = id3Title(readFileSync(new URL(f, DIR))); } catch (e) { /* unreadable: use the name */ }
  return { file: `music/${encodeURIComponent(f)}`, title: title || fromName(f) };
});
writeFileSync(new URL('playlist.json', DIR), `${JSON.stringify({ tracks }, null, 2)}\n`);
console.log(`music/playlist.json: ${tracks.length} song${tracks.length === 1 ? '' : 's'}`);
for (const t of tracks) console.log(`  ${t.title}  (${decodeURIComponent(t.file)})`);
