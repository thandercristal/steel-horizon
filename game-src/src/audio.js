// All sounds are synthesized with WebAudio — no sound files needed.
export class Audio {
  constructor() { this.ctx = null; this.vol = 0.8; this.tones = {}; }
  start() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const ctx = this.ctx = new C();
    this.master = ctx.createGain(); this.master.gain.value = this.vol;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    this.master.connect(comp); comp.connect(ctx.destination);
    // shared noise buffer
    const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noise = buf;
  }
  setVolume(v) { this.vol = v; if (this.master) this.master.gain.value = v; }
  _noise(loop = false) { const s = this.ctx.createBufferSource(); s.buffer = this.noise; s.loop = loop; return s; }

  // ---- continuous jet engine
  engineOn() {
    if (!this.ctx || this.eng) return;
    const c = this.ctx, n = this._noise(true), f = c.createBiquadFilter(), g = c.createGain();
    f.type = 'bandpass'; f.Q.value = 0.7; f.frequency.value = 500;
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 90;
    const og = c.createGain(); og.gain.value = 0.05;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1200;
    n.connect(f); f.connect(g); o.connect(og); og.connect(lp); lp.connect(g);
    g.gain.value = 0; g.connect(this.master); n.start(); o.start();
    this.eng = { n, f, g, o, lp };
  }
  engine(throttle, ab, speed) {
    if (!this.eng) return;
    const t = this.ctx.currentTime, e = this.eng;
    e.g.gain.setTargetAtTime(0.12 + throttle * 0.22 + (ab ? 0.18 : 0), t, 0.15);
    e.f.frequency.setTargetAtTime(300 + throttle * 900 + (ab ? 500 : 0) + speed * 0.4, t, 0.2);
    e.o.frequency.setTargetAtTime(70 + throttle * 120, t, 0.2);
  }
  engineOff() { if (!this.eng) return; try { this.eng.n.stop(); this.eng.o.stop(); } catch (e) { } this.eng.g.disconnect(); this.eng = null; }

  // ---- one-shots
  burst({ dur = 0.08, freq = 1500, q = 1, gain = 0.4, type = 'bandpass', decay = 0.06, pan = 0 }) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime, s = this._noise(), f = c.createBiquadFilter(), g = c.createGain();
    f.type = type; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur + decay);
    let out = g;
    if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); out = p; }
    s.connect(f); f.connect(g); out.connect(this.master);
    s.start(t, Math.random()); s.stop(t + dur + decay + 0.05);
  }
  thump(freq = 60, gain = 0.6, dur = 0.25) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(freq * 2, t); o.frequency.exponentialRampToValueAtTime(freq * 0.5, t + dur);
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  }
  cannon() { this.burst({ dur: 0.03, freq: 900, q: 0.6, gain: 0.35, decay: 0.05 }); }
  rifle(dist = 0) {
    const g = Math.max(0.05, 0.55 / (1 + dist / 25));
    this.burst({ dur: 0.02, freq: dist > 60 ? 700 : 2200, q: 0.5, gain: g, decay: 0.12 + Math.min(0.3, dist / 300) });
    if (dist < 40) this.thump(90, g * 0.8, 0.12);
  }
  boom(dist = 0, big = 1) {
    const g = Math.min(1, big * 1.2 / (1 + dist / 400));
    this.burst({ dur: 0.15, freq: 220, q: 0.4, gain: g, type: 'lowpass', decay: 0.9 * big });
    this.thump(45, g, 0.6 * big);
  }
  launch() { this.burst({ dur: 0.6, freq: 1800, q: 0.3, gain: 0.35, type: 'highpass', decay: 0.6 }); }
  flare() { this.burst({ dur: 0.05, freq: 3000, q: 1, gain: 0.25, decay: 0.08 }); }
  hit() { this.beep(1800, 0.04, 0.12, 'square'); }
  click() { this.beep(600, 0.03, 0.1, 'square'); }
  beep(freq, dur, gain = 0.15, type = 'sine') {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(gain, t); g.gain.setValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02);
  }
  // looping tone by name: 'seek' growl, 'lock' solid tone, 'warn' missile warning
  tone(name, on) {
    if (!this.ctx) return;
    const cur = this.tones[name];
    if (on && !cur) {
      const c = this.ctx, o = c.createOscillator(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
      const spec = { seek: [420, 'triangle', 0.05, 9], lock: [1050, 'sine', 0.07, 0], warn: [880, 'square', 0.05, 7] }[name];
      o.type = spec[1]; o.frequency.value = spec[0]; g.gain.value = spec[2];
      if (spec[3]) { lfo.frequency.value = spec[3]; lg.gain.value = spec[2]; lfo.connect(lg); lg.connect(g.gain); lfo.start(); }
      o.connect(g); g.connect(this.master); o.start();
      this.tones[name] = { o, g, lfo };
    } else if (!on && cur) {
      try { cur.o.stop(); cur.lfo.stop(); } catch (e) { }
      cur.g.disconnect(); delete this.tones[name];
    }
  }
  silence() { for (const k in this.tones) this.tone(k, false); this.engineOff(); }
}
