// The climber's own music, for when the earbuds go in: a plain playlist of
// the files in music/, listed in music/playlist.json by the build. Songs
// stream from an <audio> element routed through the sound engine, so they
// can fade in and out like everything else.
export class MusicPlayer {
  // sound: the SoundScape; onChange(): the player's state changed
  constructor(sound, onChange = () => {}) {
    this.sound = sound;
    this.onChange = onChange;
    this.tracks = [];
    this.i = 0;
    this.playing = false; // what the player is doing now
    this.wanted = true; // what the listener chose with play/pause
    this.el = new Audio();
    this.el.preload = 'none';
    this.el.addEventListener('ended', () => this.step(1));
    this.el.addEventListener('error', () => { if (this.playing && this.tracks.length > 1) this.step(1); });
    this.token = 0;
    this.media();
  }

  async load() {
    try {
      const r = await fetch('music/playlist.json', { cache: 'no-cache' });
      const j = r.ok ? await r.json() : {};
      this.tracks = (j.tracks || []).filter((t) => t && t.file);
    } catch (e) { this.tracks = []; }
    this.onChange();
    return this.tracks.length;
  }

  get available() { return this.tracks.length > 0; }
  get title() { return this.tracks[this.i]?.title || ''; }

  // Route the element through the sound engine (once, and only after the
  // engine exists). Until then, or if it can't be done, the element plays on
  // its own at its own volume.
  wire() {
    const ctx = this.sound.ctx;
    if (this.gain || !ctx) return;
    try {
      const src = ctx.createMediaElementSource(this.el);
      this.gain = ctx.createGain();
      this.gain.gain.value = 0;
      src.connect(this.gain);
      this.gain.connect(this.sound.master);
    } catch (e) { this.gain = null; }
  }
  level(v, tau = 0.35) {
    if (this.gain) this.gain.gain.setTargetAtTime(v * 0.85, this.sound.ctx.currentTime, tau);
    else this.el.volume = v;
  }

  select(i) {
    const n = this.tracks.length;
    if (!n) return;
    this.i = ((i % n) + n) % n;
    this.el.src = this.tracks[this.i].file;
    this.media();
  }

  // Start (or carry on). `silent` starts it at zero volume: playback has to
  // begin inside the tap that asked for it, before the earbuds are in.
  play({ silent = false } = {}) {
    if (!this.available) return;
    this.wire();
    if (!this.el.src) this.select(this.i);
    this.token++;
    this.level(silent ? 0 : 1, silent ? 0.01 : 0.35);
    const p = this.el.play();
    if (p && p.catch) p.catch(() => { this.playing = false; this.onChange(); });
    this.playing = true;
    this.onChange();
  }
  fadeIn() { if (this.playing) this.level(1, 0.5); }
  // Fade out, then stop the element where it is.
  pause() {
    if (!this.playing) return;
    this.playing = false;
    const t = ++this.token;
    this.level(0, 0.12);
    setTimeout(() => { if (t === this.token) this.el.pause(); }, 450);
    this.onChange();
  }
  // the listener's own play/pause
  toggle() {
    this.wanted = !this.playing;
    if (this.playing) this.pause(); else this.play();
  }
  step(d) {
    if (!this.available) return;
    // back: to the start of this song, unless it has only just begun
    if (d < 0 && this.el.currentTime > 3) { this.el.currentTime = 0; return; }
    const was = this.playing;
    this.select(this.i + d);
    if (was) { this.token++; this.el.play().catch(() => {}); }
    this.onChange();
  }

  // the lock screen and real earbuds' own buttons
  media() {
    const ms = navigator.mediaSession;
    if (!ms) return;
    try {
      const t = this.tracks[this.i];
      if (t && window.MediaMetadata) {
        const art = t.art ? [{ src: new URL(t.art, location.href).href, type: /\.png$/i.test(t.art) ? 'image/png' : 'image/jpeg' }] : [];
        ms.metadata = new MediaMetadata({ title: t.title || '', artist: 'Stillpoint', artwork: art });
      }
      if (!this._handlers) {
        this._handlers = true;
        ms.setActionHandler('play', () => { this.wanted = true; this.play(); });
        ms.setActionHandler('pause', () => { this.wanted = false; this.pause(); });
        ms.setActionHandler('nexttrack', () => this.step(1));
        ms.setActionHandler('previoustrack', () => this.step(-1));
      }
    } catch (e) { /* not supported here */ }
  }
}
