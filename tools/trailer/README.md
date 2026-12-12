# Trailer

The scripts that make the Stillpoint trailer from the game itself. Every shot
is real play, driven through the game's own controls (taps, the earbuds and
chalk buttons, wheel zoom and drag) and filmed with the game's own camera. The
only addition is a white circle where each tap lands, as in a screen recording.

Shots are recorded frame by frame on a virtual clock, so the video is smooth
however long each frame takes to save. The intro's sound (wind, breath, the
earbud click) is recorded live from the game, and the song is mixed in after.

Everything is written to `tools/trailer/out/`, which git ignores.

## Needs

- Node 20+, with `npm install` run at the repo root (for `puppeteer-core`)
- ffmpeg on the PATH
- A Chromium browser with a GPU. Edge on Windows is the default; point
  `STILLPOINT_BROWSER` at another one if needed.
- The game served locally: `npm run build`, then `npm run serve` (or any static
  server on port 8080; `STILLPOINT_URL` changes the address)

## Making it

From the repo root:

```sh
# 1. the shots (each takes a few minutes; frames go to out/tr-<shot>/)
for s in intro tap limb chalk fall places music phone desk topout; do node tools/trailer/shots.mjs $s; done

# 2. the intro's sound, live, replaying the intro's moves at the same moments
node tools/trailer/ambience.mjs

# 3. the hook, title, captions, end card and the phone/desktop frame
node tools/trailer/cards.mjs

# 4. the cut: on the song's beat, captions over, sound mixed
node tools/trailer/compose.mjs trailer.mp4
```

The finished file is `tools/trailer/out/trailer.mp4` (1080p, about 45 s).

## Changing it

- **Timing.** `compose.mjs` holds the edit: where the song starts, where its
  hit lands (the first montage cut), and each shot's in-point and length in
  beats. `node tools/trailer/beats.mjs` prints the song's tempo and beat grid.
- **The intro.** `shots.mjs intro` logs when each move, the earbud tap and the
  seating happen. If they change, update `INTRO_AT`/`CLICK` in `compose.mjs` and
  the `PLAN` in `ambience.mjs` (trailer time = `INTRO_AT` + the logged time).
- **Words.** The hook, captions and end card are in `cards.mjs`.
- **Framing.** `shots.mjs introprobe` saves stills from a few zoom/drag
  settings; `sheet.mjs` tiles frames into a contact sheet to compare them.

Now and then a shot comes out as nothing but the beige loading screen. Run
that shot again.
