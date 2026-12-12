# Stillpoint

A quiet climbing game about presence. Tap a hold, feel the weight settle, solve the route one hold at a time.

**▶ Play free in your browser:** https://garrett391.github.io/Stillpoint/

**Trailer** (Chroma Awards Season 2 submission video, Game Division): https://youtu.be/PBInoi762sw

Built with three.js. Almost everything you see and hear is generated in code: the climbers, the gym, the granite slab above the lake, the sandstone canyon, the painted landscape on the start page, the holds, the chalk, the room tone and the background music. The exceptions are the climber's voice, a handful of short recorded clips in `audio/` (a sound when they fall, and now and then a small effort sound on a hard move), and any songs you add to `music/` for the earbuds.

## Put it on GitHub Pages

The repo is ready to serve as is, with no build step on GitHub's side.

1. Create a new repository on GitHub and upload everything in this folder (or `git push` it).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then click **Save**.

After a minute the game is live at `https://<your-username>.github.io/<repo-name>/`. Open that link on your phone or desktop.

On iPhone, **Share → Add to Home Screen** runs it full screen.

## How to climb

- **Tap a hold** to reach for it. The game picks the most natural hand or foot.
- **Choose the limb yourself:** tap one of your hands or feet first (or the little figure, bottom left), then tap a hold. Keys: `Q` and `E` for hands, `A` and `D` for feet.
- **Grip** is the ring around the Chalk button, bottom right. Big holds and good footing let it recover. Small holds, bent arms and dangling feet drain it.
- **Chalk** (tap that button, or `Space`) tops the ring back up. It takes a hand off the wall for a moment, so do it from a good hold.
- If your grip runs out, the rope catches you and you go back a couple of moves. Nothing is counted against you.
- **Finish** by matching both hands on the taped top hold. Tapping the top hold when one hand is already on it matches.
- **Drag** to look around. **Pinch** or **scroll** to zoom. `Esc` pauses, `R` restarts and `M` puts the earbuds in or out.
- **Tap the route name** (top left), or Routes in the pause menu, to see the other routes. They open over your climb, which waits just as you left it: back (or that same route) returns you to it, and another route starts that one.
- Pause (top right) to start again. After you finish a climb, Routes takes you to the routes page, which has a way back to the start. Your phone's back gesture (or `Esc`) steps back out the same way: routes over the climb, climb, routes, start.

At the bottom of the routes page, **How to climb** has these tips and **Settings** has the switches: your climber, Sound, Game music (the game's own background music; the earbuds songs play either way) and Hints (the thin rings around the holds you can reach). How to climb and Settings are in the pause menu too, and How to climb's **Show me the tips again** button brings back the tips from your first climb.

### Earbuds and your own music

If there are songs in `music/`, an earbuds button appears at the top of a climb (or press `M`). The climber reaches up and puts the earbuds in; the world goes quiet and muffled and your songs play. A small player below the buttons skips back, pauses and skips ahead, and your phone's lock screen and earbud buttons work too. Tap the earbuds button again to take them out. The songs keep playing while you're paused or looking at the routes mid-climb. They pause once you leave the climb and pick up where they left off on the next one.

To add songs:

1. Put the files in `music/` (mp3 works everywhere; m4a, ogg and wav also work). Start each name with a number to set the order, like `01 Morning light.mp3`.
2. Run `npm run build` (or `npm run music` for just the playlist). This writes `music/playlist.json`, which the game reads.
3. Commit the songs and `music/playlist.json`.

The title shown is the song's mp3 title tag if it has one, otherwise the file name without the number. A picture with the same name (`01 Morning light.jpg`) becomes the song's cover on the lock screen. With no songs in `music/`, the button stays hidden.

## Routes

| | Route | Grade | |
|---|---|---|---|
| The Gym | 1-1 First Light | Easy 5.6 | big holds, a warm-up |
| | 1-2 Settle | Medium 5.8 | |
| | 1-3 Quiet Hands | Medium 5.9 | edges, slopers, pinches |
| | 1-4 Small Hours | Hard 5.10a | crimps; chalk matters |
| Lakeside | 2-1 Lakeside | Medium 5.8 | granite slab, morning |
| | 2-2 Long Shadow | Medium 5.9 | |
| | 2-3 Stillwater | Hard 5.10b | |
| Red Canyon | 3-1 Warm Stone | Easy 5.7 | sandstone at sunset |
| | 3-2 Ember | Medium 5.9 | pockets and breaks |
| | 3-3 Afterglow | Hard 5.10a | |
| | 3-4 Last Light | Very hard 5.10c | the longest climb; chalk often |

The numbers are the Yosemite grades climbers use: the bigger the number after the dot, the harder (5.9, then 5.10a, 5.10b…). The word beside each one says the same thing in plain terms.

Every route is generated at build time by walking a virtual climber up the wall. A hold is only placed where both climbers can actually reach it, so every route is known to be climbable.

## Handy URL options

- `?route=2-1` jumps straight into a route. Add `&skip=1` to skip the route preview.
- `?look=b` picks the second climber.
- `?q=low` turns off ambient occlusion and soft-shadow extras for slow devices; `?q=high` forces them on. Phones default to low, and the game steps down on its own if frames get slow.

## Changing things

You need Node 18 or newer.

```bash
npm install
npm run build      # bundles src/ into game.js, then stamps index.html's links
npm run stamp      # re-stamps only, after a change to style.css alone
npm run watch      # rebuilds on save (with a sourcemap)
npm run serve      # serves the folder at http://localhost:8080
npm run routes     # regenerates and validates the routes after editing routes-def.js
npm run music      # rebuilds music/playlist.json after adding or removing songs
npm run preview    # bundles the character turnaround (open tools/preview/turnaround.html, ?look=a..d, ?pose=climb)
npm run check      # replays every route's known sequence for both climbers; fails if any move is refused
                   # (tools/preview/motion.html replays climbs and measures knee and elbow swing)
```

Commit the rebuilt `game.js` and `index.html` along with your changes. GitHub Pages serves them directly. The build tags the links to `style.css` and `game.js` with a hash of their contents (`style.css?v=…`). Without the tag, a phone can pair a new page with an old cached stylesheet and draw the HUD wrong.

```
index.html, style.css, game.js, fonts/, audio/, music/   the deployed game
og.jpg, apple-touch-icon.png   link-preview picture and home-screen icon
src/main.js            renderer, state, input, camera
src/climb/body.js      the body model: reach, settling pose, grip
src/climb/controller.js  limb motion, chalk, slips, reach hints
src/climb/generate.js  build-time route generator and validator
src/climb/routes-def.js  route names, grades, colours, difficulty
src/climb/walls.js     gym, crag and canyon wall surfaces
src/render/pipeline.js   frame pipeline: ambient occlusion, tone mapping, light captured from the scene
src/render/textures.js   generated surfaces: wood, concrete, grit, weave
src/render/            climber, holds, gym, crag, canyon, chalk and rope
src/audio/audio.js     synthesised sound and music; plays the voice clips
src/audio/player.js    the earbuds music player for songs in music/
src/ui/ui.js           HUD and menus
src/ui/vista.js        the painted landscape behind the start page
tools/                 route generator, playlist builder and a character turnaround preview
```

## Credits

- [three.js](https://threejs.org) (MIT licence), bundled into `game.js`.
- [Inter](https://rsms.me/inter/) by Rasmus Andersson (SIL Open Font License 1.1). The licence is in `fonts/`.
- The songs in `music/` were made with Google Gemini for this game.
- Voice clips in `audio/`, from [Freesound](https://freesound.org), all CC0 (public domain). Trimmed and levelled; no credit required, given with thanks:
  - `f-*`: [Reitanna](https://freesound.org/people/Reitanna/): sounds [242659](https://freesound.org/s/242659/), [344004](https://freesound.org/s/344004/), [242623](https://freesound.org/s/242623/), [252235](https://freesound.org/s/252235/), [241559](https://freesound.org/s/241559/), [252224](https://freesound.org/s/252224/); effort sounds [242651](https://freesound.org/s/242651/), [252232](https://freesound.org/s/252232/), [252236](https://freesound.org/s/252236/), [252231](https://freesound.org/s/252231/).
  - `m-*`: [Sadiquecat](https://freesound.org/people/Sadiquecat/), from the pack *U67 Voice Acting – Generic NPC sounds and words*: sounds [801210](https://freesound.org/s/801210/), [800978](https://freesound.org/s/800978/), [800984](https://freesound.org/s/800984/), [800981](https://freesound.org/s/800981/), [800983](https://freesound.org/s/800983/), [800980](https://freesound.org/s/800980/).
  - `m-effort-*`: [salemaudio](https://freesound.org/people/salemaudio/): four takes from sound [803168](https://freesound.org/s/803168/), *Soft Male Vocal, Short Pained/Exertion Groans*.
