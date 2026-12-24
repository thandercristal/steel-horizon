// All sounds are synthesized with WebAudio — no sound files needed.
// 3D: distance delay (speed of sound), distance muffling, stereo direction, outdoor echo/reverb bus.
import { JetSound } from './jetsound.js';
import { Bank } from './soundbank.js';
import { VOICE_AT, VOICE_DATA } from './voicedata.js';
const SOUND_SPEED = 343, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

export class Audio {
  constructor() { this.ctx = null; this.vol = 0.8; this.tones = {}; this.lx = 0; this.ly = 0; this.lz = 0; this.fx = 0; this.fz = -1; this.ring = 0; this.jet = new JetSound(this); this.duck = 1; this.soft = true; this.loud(this, { explosion: 0.5, vehicleBlast: 0.45, heavyGun: 0.55, launchAt: 0.55, launch: 0.6, bomb: 0.5, cannon: 0.6 }); }
  // sounds that come suddenly are made quieter if you want that, so that nobody around you jumps
  loud(o, L) { for (const k in L) { const f = o[k]; o[k] = function (...a) { const d = this.duck; this.duck = this.soft ? Math.min(d, L[k]) : d; try { return f.apply(this, a); } finally { this.duck = d; } }; } }
  setSoft(on) { this.soft = on; const c = this.comp; if (!c) return; c.threshold.value = on ? -26 : -16; c.knee.value = on ? 14 : 8; c.ratio.value = on ? 8 : 5; }
  helis(list) { if (this.ctx) this.jet.helis(list); }
  start() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const ctx = this.ctx = new C({ latencyHint: 'balanced' });
    // master → "ears" lowpass (muffles after blasts) → compressor → out
    this.master = ctx.createGain(); this.master.gain.value = this.vol;
    this.ears = ctx.createBiquadFilter(); this.ears.type = 'lowpass'; this.ears.frequency.value = 20000; this.ears.Q.value = 0.5;
    const comp = this.comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.knee.value = 8; comp.ratio.value = 5; comp.attack.value = 0.002; comp.release.value = 0.2;
    this.dry = ctx.createGain(); this.dry.connect(this.ears);
    this.master.connect(this.dry);
    this.ears.connect(comp); this.end = ctx.createGain(); this.end.channelInterpretation = 'speakers'; this.lim(ctx, comp, this.end); this.end.connect(ctx.destination); this.setMono(this.mono); this.setSoft(this.soft);
    // shared noise
    const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noise = buf; this.bank = new Bank(ctx); this.bank.warm(); this.live = 0; this.talk = [];
    try { const b = atob(VOICE_DATA), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); ctx.decodeAudioData(u.buffer, v => { this.voices = v; }, () => { }); } catch (e) { }
    // open country: no walls, so no hall around every sound. Only a very short scatter from the ground, then a faint, dull echo rolling back from far hills and tree lines
    const rl = Math.floor(ctx.sampleRate * 1.5), ir = ctx.createBuffer(2, rl, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const o = ir.getChannelData(ch); let lp = 0, e = 0;
      for (let i = 0; i < rl; i++) {
        const t = i / ctx.sampleRate, n = Math.random() * 2 - 1; lp += (n - lp) * 0.08; let far = 0;
        for (const [at, w, g] of [[0.36 + ch * 0.05, 0.05, 0.5], [0.7 - ch * 0.06, 0.09, 0.34], [1.08 + ch * 0.04, 0.12, 0.2]]) far += g * Math.exp(-(((t - at) / w) ** 2));
        o[i] = n * Math.exp(-t / 0.022) * 0.5 + lp * far; e += o[i] * o[i];
      }
      const k = 0.042 / Math.sqrt(e); for (let i = 0; i < rl; i++) o[i] *= k;
    }
    this.verb = ctx.createConvolver(); this.verb.normalize = false; this.verb.buffer = ir;
    const vlp = ctx.createBiquadFilter(); vlp.type = 'lowpass'; vlp.frequency.value = 2800;
    this.verbIn = ctx.createGain(); this.verbIn.gain.value = 0.9;
    this.verbIn.connect(vlp); vlp.connect(this.verb); this.verb.connect(this.master); // through the volume control, like everything else
    // tinnitus tone (silent until a blast)
    this.tin = ctx.createOscillator(); this.tin.frequency.value = 3900; this.tinG = ctx.createGain(); this.tinG.gain.value = 0;
    this.tin.connect(this.tinG); this.tinG.connect(comp); this.tin.start();
  }
  // the last thing before the speaker: whatever is too loud is rounded off instead of cut off, which would crackle. Below 0.7 nothing changes
  lim(ctx, from, to) { const a = ctx.createGain(), w = ctx.createWaveShaper(), n = 4097, c = new Float32Array(n); a.gain.value = 0.25; for (let i = 0; i < n; i++) { const x = (i / (n - 1) * 2 - 1) * 4, y = Math.abs(x); c[i] = Math.sign(x) * (y < 0.7 ? y : 0.7 + 0.27 * Math.tanh((y - 0.7) / 0.27)); } w.curve = c; this.hp = ctx.createBiquadFilter(); this.hp.type = 'highpass'; this.hp.frequency.value = 20; this.hp.Q.value = 0.6; from.connect(this.hp); this.hp.connect(a); a.connect(w); w.connect(to); }
  // everything from both speakers alike, for a phone with one broken speaker or an ear that hears less
  setMono(on) { this.mono = !!on; if (this.end) { this.end.channelCount = on ? 1 : 2; this.end.channelCountMode = on ? 'explicit' : 'max'; } }
  setVolume(v) { this.vol = v; if (this.master) this.master.gain.value = v; }
  _noise(loop = false) { const s = this.ctx.createBufferSource(); s.buffer = this.noise; s.loop = loop; return s; }
  get t() { return this.ctx.currentTime; }

  setListener(pos, fwd) {
    this.lx = pos.x; this.ly = pos.y; this.lz = pos.z;
    const l = Math.hypot(fwd.x, fwd.z) || 1; this.fx = fwd.x / l; this.fz = fwd.z / l;
  }
  // spatial parameters for a world position
  where(p) {
    const dx = p.x - this.lx, dy = p.y - this.ly, dz = p.z - this.lz, dist = Math.hypot(dx, dy, dz);
    const h = Math.hypot(dx, dz) || 1;
    // right vector = (-fz, fx)
    const side = (dx * -this.fz + dz * this.fx) / h;
    return { dist, delay: dist / SOUND_SPEED, pan: Math.max(-0.85, Math.min(0.85, side * 0.85)) };
  }
  // routing: source → gain → (pan) → dry + reverb send
  out(gain, pan, wet, at) {
    const c = this.ctx, g = c.createGain(); g.gain.value = gain * this.duck;
    let tail = g;
    if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); tail = p; }
    tail.connect(this.master);
    if (wet > 0) { const w = c.createGain(); w.gain.value = wet; tail.connect(w); w.connect(this.verbIn); }
    return g;
  }
  nburst(dest, at, { dur = 0.05, freq = 1500, q = 0.7, type = 'bandpass', gain = 1, attack = 0.001, decay = 0.08, sweepTo = 0 }) {
    const c = this.ctx, s = this._noise(), f = c.createBiquadFilter(), g = c.createGain();
    f.type = type; f.frequency.setValueAtTime(freq, at); f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, at + dur + decay);
    g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(gain, at + attack);
    g.gain.setValueAtTime(gain, at + attack + dur); g.gain.exponentialRampToValueAtTime(0.0001, at + attack + dur + decay);
    s.connect(f); f.connect(g); g.connect(dest);
    s.start(at, Math.random() * 1.5); s.stop(at + attack + dur + decay + 0.05);
  }
  osc(dest, at, { f0 = 120, f1 = 50, dur = 0.12, gain = 0.6, type = 'sine' }) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(Math.max(f1, 1), at + dur);
    g.gain.setValueAtTime(gain, at); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g); g.connect(dest); o.start(at); o.stop(at + dur + 0.05);
  }

  // ---------- weapons ----------
  // play a finished sound. o: gain, pan, wet (how much of the landscape answers), at, rate, lp (muffled above this frequency)
  play(buf, { gain = 1, pan = 0, wet = 0, at = this.t, rate = 1, lp = 0, off = 0, len = 0 }) {
    if (gain < 0.004 || this.live > 46) return null; const c = this.ctx, s = c.createBufferSource(); s.buffer = buf; s.playbackRate.value = rate; const o = this.out(gain, pan, wet, at); let d = o; if (lp) { d = c.createBiquadFilter(); d.type = 'lowpass'; d.frequency.value = lp; d.Q.value = 0.3; d.connect(o); }
    s.connect(d); len ? s.start(at, off, len) : s.start(at); this.live++; s.onended = () => { this.live--; o.disconnect(); }; return s;
  }
  // own rifle: sharp crack + chest punch + mechanism + outdoor tail
  myRifle(v = 1, k = 1) {
    if (!this.ctx) return; const at = this.t;
    const o = this.out(v, 0, 0.5, at);
    this.nburst(o, at, { dur: 0.006, freq: 3200 * k, q: 0.5, gain: 1.0, decay: 0.05 / k });
    this.nburst(o, at, { dur: 0.01, freq: 900 * k, q: 0.7, gain: 0.8, decay: 0.12 / k, type: 'lowpass', sweepTo: 200 });
    this.osc(o, at, { f0: 160 * k, f1: 45, dur: 0.11 / k, gain: 0.9 });
  }
  // a rifle with a silencer: the click of the action and a dull puff. p: where, or null for your own
  hush(p, k = 1) {
    if (!this.ctx) return; const w = p ? this.where(p) : { dist: 0, pan: 0, delay: 0 }, at = this.t + w.delay, o = this.out((p ? 0.85 : 0.62) / (1 + w.dist * 0.09), w.pan, 0.12, at), v = 0.94 + Math.random() * 0.12;
    this.nburst(o, at, { dur: 0.004, freq: 2700 * k * v, q: 1.6, gain: 0.55, decay: 0.022 }); this.nburst(o, at, { dur: 0.012, freq: 1150 * v, q: 0.6, gain: 0.75, decay: 0.075, type: 'lowpass', sweepTo: 240 }); this.osc(o, at, { f0: 185 * v, f1: 60, dur: 0.06, gain: 0.5 }); this.nburst(o, at + 0.045, { dur: 0.003, freq: 3900 * v, q: 3, gain: 0.22, decay: 0.018 });
  }
  // a dog somewhere: two to four barks
  bark(p) { if (!this.ctx) return; const w = this.where(p), n = 2 + Math.floor(Math.random() * 3), v = 0.85 + Math.random() * 0.35; for (let i = 0; i < n; i++) { const at = this.t + w.delay + i * (0.28 + Math.random() * 0.12), o = this.out(0.5 * Math.min(1, 14 / (8 + w.dist)), w.pan, 0.45, at); this.osc(o, at, { f0: 620 * v, f1: 270 * v, dur: 0.12, gain: 0.55, type: 'sawtooth' }); this.nburst(o, at, { dur: 0.03, freq: 900 * v, q: 1.2, gain: 0.7, decay: 0.09 }); } }
  // wood on wood: a hatch, a plank being wedged
  knock(p, g = 0.5) { if (!this.ctx) return; const w = this.where(p), at = this.t, o = this.out(g / (1 + w.dist * 0.16), w.pan, 0.2, at); this.osc(o, at, { f0: 210, f1: 80, dur: 0.09, gain: 0.8 }); this.nburst(o, at, { dur: 0.006, freq: 1300, q: 1.5, gain: 0.7, decay: 0.05 }); }
  // someone else's gunshot at a world position (delayed, muffled, panned, echoing)
  farShots(b) {
    const F = this.farBank || (this.farBank = []); if (F[b]) return F[b]; const l = F[b] = [], O = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!O) return l; const far = [0.5, 0.75, 1][b];
    for (let i = 0; i < 4; i++) { const c = new O(1, 22050 * 1.1, 22050), real = this.ctx; this.ctx = c; try { this.nburst(c.destination, 0.001, { dur: 0.008, freq: 4200 * (1 - far * 0.85) + 300, q: 0.5, gain: 0.6, decay: 0.06 + far * 0.25, type: 'lowpass' }); this.osc(c.destination, 0.001, { f0: 130, f1: 45, dur: 0.1 + far * 0.2, gain: 0.5 + far * 0.4 }); this.nburst(c.destination, 0.25 + Math.random() * 0.3, { dur: 0.05, freq: 420, q: 0.4, gain: 0.1, decay: 0.3, type: 'lowpass' }); } finally { this.ctx = real; } c.startRendering().then(r => l.push(r)).catch(() => { }); }
    return l;
  }
  gunshot(p, big = 1) {
    if (!this.ctx) return;
    const w = this.where(p), at = this.t + w.delay;
    if (w.dist > 120) { // far shots are made once and then played back: the same sound for a tenth of the work
      const b = w.dist < 190 ? 0 : w.dist < 270 ? 1 : 2, l = this.farShots(b); if (l.length) { if (at < (this.farAt || 0) + 0.035 && at > (this.farAt || 0) - 1) return; this.farAt = at; this.play(l[Math.floor(Math.random() * l.length)], { gain: Math.min(1, 9 / (8 + w.dist)) * big, pan: w.pan, wet: 0.3 + Math.min(1, w.dist / 300) * 0.5, at, rate: 0.95 + Math.random() * 0.1 }); return; }
    }
    const near = Math.max(0, 1 - w.dist / 60), far = Math.min(1, w.dist / 300);
    const gain = Math.min(1, 9 / (8 + w.dist)) * big;
    const o = this.out(gain, w.pan, 0.3 + far * 0.5, at);
    const bright = 4200 * (1 - far * 0.85) + 300;
    this.nburst(o, at, { dur: 0.008, freq: bright, q: 0.5, gain: 0.6 + near * 0.5, decay: 0.06 + far * 0.25, type: far > 0.4 ? 'lowpass' : 'bandpass' });
    this.osc(o, at, { f0: 130, f1: 45, dur: 0.1 + far * 0.2, gain: 0.5 + far * 0.4 });
    if (w.dist > 120) this.nburst(o, at + 0.25 + Math.random() * 0.3, { dur: 0.05, freq: 420, q: 0.4, gain: 0.1, decay: 0.3, type: 'lowpass' }); // echo from the hills
  }
  // the heavy machine gun and the cannon on vehicles: same family as the other guns, but deep, long and carrying far. Much of it sits at 200-700 Hz, where a phone's speaker is strong
  heavyGun(p, big, mine) {
    if (!this.ctx) return; const w = mine ? { dist: 0, delay: 0, pan: 0 } : this.where(p), d = w.dist, at = this.t + w.delay, far = Math.min(1, d / 420), k = big ? 1 : 0, gain = (mine ? 1.25 : 1.75) * Math.min(1, (big ? 32 : 20) / ((big ? 24 : 14) + d)), o = this.out(gain, w.pan * (d < 5 ? 0.4 : 1), 0.45 + far * 0.4, at), v = 0.95 + Math.random() * 0.1;
    if (far < 0.4) this.nburst(o, at, { dur: 0.005, freq: (big ? 2300 : 2900) * v, q: 0.5, gain: 0.95 * (1 - far * 2.2), decay: big ? 0.06 : 0.045 }); // the crack
    this.nburst(o, at, { dur: big ? 0.03 : 0.016, freq: (big ? 1250 : 1500) * v * (1 - far * 0.6), q: 0.7, gain: 1.25, decay: big ? 0.36 : 0.17, type: 'lowpass', sweepTo: big ? 130 : 190 }); // the body of the blast
    this.osc(o, at, { f0: (big ? 210 : 260) * v, f1: big ? 52 : 74, dur: big ? 0.3 : 0.15, gain: 1.1, type: 'triangle' }); this.osc(o, at, { f0: big ? 105 : 140, f1: big ? 34 : 48, dur: big ? 0.42 : 0.18, gain: 0.95 }); // the thump
    if (d < 260) this.nburst(o, at + (big ? 0.07 : 0.05), { dur: big ? 0.08 : 0.03, freq: big ? 420 : 560, q: 0.4, gain: big ? 0.5 : 0.32, decay: big ? 0.6 : 0.22, type: 'lowpass', attack: 0.02, sweepTo: 110 }); // rolling away over the fields
  }
  // supersonic crack of a round passing close (arrives before the shot)
  crack(pan = 0, dist = 1) {
    if (!this.ctx) return; const at = this.t;
    const o = this.out(Math.max(0.25, 1 - dist / 3), pan, 0.15, at);
    this.nburst(o, at, { dur: 0.003, freq: 5500, q: 0.8, gain: 1, decay: 0.025, type: 'highpass' });
    this.nburst(o, at + 0.004, { dur: 0.03, freq: 2600, q: 4, gain: 0.25, decay: 0.05, sweepTo: 900 }); // whizz
  }
  // aircraft cannon (own = no position). id: whose
  cannon(p, id, inside) { if (this.ctx) this.jet.gun(p, id, inside); }
  bomb(p, size, inside) { if (this.ctx) this.jet.bomb(p, size, inside); }
  impact(p, kind) {
    if (!this.ctx) return; if (kind !== 'unit') kind = /plaster|stone|metal|wood|bark|wall/.test(kind) ? 'wall' : 'ground';
    const w = this.where(p); if (w.dist > 60) return;
    const at = this.t, o = this.out(Math.min(0.6, 4 / (3 + w.dist)), w.pan, 0.1, at);
    if (kind === 'wall') this.nburst(o, at, { dur: 0.005, freq: 2400, q: 2, gain: 0.7, decay: 0.05 });
    else if (kind === 'unit') { this.osc(o, at, { f0: 220, f1: 70, dur: 0.06, gain: 0.7 }); this.nburst(o, at, { dur: 0.01, freq: 600, q: 1, gain: 0.5, decay: 0.05, type: 'lowpass' }); }
    else this.nburst(o, at, { dur: 0.01, freq: 900, q: 0.7, gain: 0.5, decay: 0.12, type: 'lowpass' });
  }
  // explosion: near = violent crack + sub + debris; far = delayed rumbling thunder
  explosion(p, size = 1) {
    if (!this.ctx) return;
    const w = this.where(p), at = this.t + w.delay;
    const gain = Math.min(1.2, (30 * size) / (25 + w.dist));
    const far = Math.min(1, w.dist / 600);
    const o = this.out(gain, w.pan, 0.45 + far * 0.4, at);
    this.nburst(o, at, { dur: 0.02, freq: 3000 * (1 - far) + 300, q: 0.5, gain: 1 - far * 0.6, decay: 0.15, type: 'lowpass' });
    this.nburst(o, at, { dur: 0.25 * size, freq: 1600 * (1 - far * 0.8) + 120, q: 0.4, gain: 1, decay: 1.4 + size * 0.6 + far, type: 'lowpass', sweepTo: 90 });
    this.osc(o, at, { f0: 70, f1: 22, dur: 0.9 + size * 0.4, gain: 1 });
    if (w.dist < 120) for (let i = 0; i < 7; i++) this.nburst(o, at + 0.25 + Math.random() * 1.2, { dur: 0.004, freq: 1800 + Math.random() * 2500, q: 2, gain: 0.15 + Math.random() * 0.15, decay: 0.03 }); // debris
    // ears: muffle + ring when close
    if (w.dist < 25 * size) this.deafen(Math.min(1, (25 * size - w.dist) / (18 * size)), w.delay);
  }
  step(p, mat, g = 0.16) { if (!this.ctx) return; const w = p ? this.where(p) : { pan: (Math.random() - 0.5) * 0.24, dist: 0 }; this.play(this.bank.get('step', mat), { gain: g / (1 + w.dist * 0.35), pan: w.pan, rate: 0.9 + Math.random() * 0.2 }); }
  gear(k) { if (k === 'out' || k === 'in' || k === 'cover') this.mag(k !== 'in'); else this.click(); }
  // a soldier shouting. who: number that decides his voice; p: where he stands, or null when he talks over the radio
  say(team, who, key, p = null) {
    if (!this.voices) return false; const n = team === 0 ? 4 : 3, id = (team === 0 ? 'f' : 'e') + who % n + key, q = VOICE_AT[id]; if (!q) return false; const t = this.t; this.talk = this.talk.filter(e => e.end > t); if (this.talk.length > 2 || this.talk.some(e => e.id[0] === id[0] && e.id[1] === id[1])) return false;
    const w = p ? this.where(p) : { pan: 0, dist: 0, delay: 0 }, rate = 0.96 + (Math.floor(who / n) % 4) * 0.028, at = t + w.delay + (p ? 0 : 0.09); let s; // a few shades of each voice
    if (p) s = this.play(this.voices, { gain: 1.0 / (1 + w.dist / 9), pan: w.pan * 0.9, at, rate, off: q[0], len: q[1], wet: 0.3, lp: w.dist > 12 ? Math.max(1300, 9000 - w.dist * 110) : 0 });
    else { const c = this.ctx, h = c.createBiquadFilter(), l = c.createBiquadFilter(), g = this.out(0.5, 0.1, 0, at); h.type = 'highpass'; h.frequency.value = 480; l.type = 'lowpass'; l.frequency.value = 2900; l.Q.value = 1.4; s = c.createBufferSource(); s.buffer = this.voices; s.playbackRate.value = rate; s.connect(h); h.connect(l); l.connect(g); s.start(at, q[0], q[1]); s.onended = () => g.disconnect(); this.nburst(this.out(0.05, 0.1, 0, t), t, { dur: q[1] / rate + 0.12, freq: 2100, q: 0.8, gain: 1, decay: 0.03 }); this.nburst(this.out(0.12, 0.1, 0, t), t + q[1] / rate + 0.14, { dur: 0.05, freq: 1900, q: 1, gain: 1, decay: 0.03 }); } // key-down hiss and the click when he lets go
    if (!s) return false; this.talk.push({ id, end: at + q[1] / rate }); return true;
  }
  deafen(a, delay = 0) {
    if (!this.ctx || a <= 0) return;
    const at = this.t + delay, f = this.ears.frequency, g = this.tinG.gain;
    f.cancelScheduledValues(at); f.setValueAtTime(Math.max(350, 20000 * (1 - a) ** 2 + 350), at); f.setTargetAtTime(20000, at + 0.6 + a * 2.5, 1.2);
    g.cancelScheduledValues(at); g.setValueAtTime(0.06 * a, at); g.setTargetAtTime(0, at + 0.5, 1.0 + a * 1.5);
  }
  // ---------- jets: see jetsound.js ----------
  engineOn() { if (this.ctx) this.jet.on(); }
  engine(throttle, ab, speed, inside) { if (this.ctx) this.jet.set(throttle, ab, speed, inside); }
  engineOff() { this.jet.off(); }
  jets(list) { if (this.ctx) this.jet.jets(list); }
  // engines of the nearest vehicles: a low diesel growl that rises with speed. list: [{id, p, d, k 0..1, big}]
  engines(list) {
    if (!this.ctx) return; const t = this.t, E = this.eng2 || (this.eng2 = new Map());
    for (const [id, e] of E) if (!list.some(q => q.id === id)) { e.g.gain.setTargetAtTime(0, t, 0.2); const x = e; setTimeout(() => { try { x.o.stop(); x.l.stop(); x.n.stop(); } catch (r) { } x.g.disconnect(); }, 900); E.delete(id); }
    for (const q of list) { let e = E.get(q.id); if (!e) { const c = this.ctx, g = c.createGain(), o = c.createOscillator(), f = c.createBiquadFilter(), l = c.createOscillator(), lg = c.createGain(), n = this._noise(true), nf = c.createBiquadFilter(), ng = c.createGain(), pan = c.createStereoPanner ? c.createStereoPanner() : null; o.type = 'sawtooth'; f.type = 'lowpass'; f.frequency.value = 220; l.type = 'square'; lg.gain.value = 9; l.connect(lg); lg.connect(o.frequency); nf.type = 'lowpass'; nf.frequency.value = 260; ng.gain.value = 0.5; g.gain.value = 0; o.connect(f); f.connect(g); n.connect(nf); nf.connect(ng); ng.connect(g); if (pan) { g.connect(pan); pan.connect(this.master); } else g.connect(this.master); o.start(); l.start(); n.start(); e = { g, o, f, l, n, nf, pan }; E.set(q.id, e); }
      const w = this.where(q.p), b = q.big ? 0.8 : 1; e.g.gain.setTargetAtTime((0.16 + q.k * 0.22) * Math.min(1, 7 / (5 + q.d)) * (q.big ? 1.3 : 1), t, 0.15); e.o.frequency.setTargetAtTime((38 + q.k * 58) * b, t, 0.2); e.l.frequency.setTargetAtTime((19 + q.k * 29) * b, t, 0.2); e.f.frequency.setTargetAtTime(170 + q.k * 420, t, 0.2); e.nf.frequency.setTargetAtTime(220 + q.k * 700, t, 0.2); if (e.pan) e.pan.pan.setTargetAtTime(q.d < 4 ? 0 : w.pan, t, 0.1); }
  }
  // crackling of burning wrecks nearby. list: [{id, p, d, k}]
  fires(list) {
    if (!this.ctx) return; const t = this.t, F = this.fir || (this.fir = new Map()); for (const [id, e] of F) if (!list.some(q => q.id === id)) { e.g.gain.setTargetAtTime(0, t, 0.3); const x = e; setTimeout(() => { try { x.n.stop(); } catch (r) { } x.g.disconnect(); }, 1500); F.delete(id); }
    for (const q of list) { let e = F.get(q.id); const w = this.where(q.p); if (!e) { const c = this.ctx, n = this._noise(true), f = c.createBiquadFilter(), g = c.createGain(), pan = c.createStereoPanner ? c.createStereoPanner() : null; f.type = 'lowpass'; f.frequency.value = 520; g.gain.value = 0; n.connect(f); f.connect(g); if (pan) { g.connect(pan); pan.connect(this.master); } else g.connect(this.master); n.start(); e = { n, g, pan }; F.set(q.id, e); }
      const near = Math.min(1, 5 / (4 + q.d)); e.g.gain.setTargetAtTime((0.13 + Math.random() * 0.09) * near * q.k, t, 0.12); if (e.pan) e.pan.pan.setTargetAtTime(w.pan * 0.8, t, 0.1); if (Math.random() < 0.16 * q.k && q.d < 35) this.nburst(this.out(near * (0.15 + Math.random() * 0.35), w.pan, 0, t), t, { dur: 0.002, freq: 1400 + Math.random() * 3200, q: 1.6, gain: 1, decay: 0.02 + Math.random() * 0.03 }); }
  }
  // a vehicle going up: a hard crack, a long heavy boom, metal coming down
  vehicleBlast(p) {
    this.explosion(p, 1.7); if (!this.ctx) return; const w = this.where(p), at = this.t + w.delay, g = Math.min(1, 34 / (26 + w.dist)), o = this.out(g, w.pan, 0.5, at); this.osc(o, at + 0.04, { f0: 48, f1: 19, dur: 2.2, gain: 1 }); this.nburst(o, at + 0.1, { dur: 0.5, freq: 320, q: 0.4, gain: 0.9, decay: 2.4, type: 'lowpass', sweepTo: 60 });
    if (w.dist < 140) for (let i = 0; i < 6; i++) { const s = at + 0.9 + Math.random() * 1.9, m = this.out(g * (0.2 + Math.random() * 0.35), Math.max(-0.9, Math.min(0.9, w.pan + (Math.random() - 0.5) * 0.7)), 0.2, s), f = 260 + Math.random() * 700; for (const k of [1, 2.76, 5.4]) this.osc(m, s, { f0: f * k, f1: f * k * 0.97, dur: 0.12 + Math.random() * 0.25 / k, gain: 0.5 / k, type: 'triangle' }); this.nburst(m, s, { dur: 0.004, freq: 2400, q: 1, gain: 0.8, decay: 0.05 }); }
  }

  // ---------- ambience ----------
  windOn(level = 0.05) {
    if (!this.ctx || this.wind) return;
    const c = this.ctx, n = this._noise(true), f = c.createBiquadFilter(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
    f.type = 'lowpass'; f.frequency.value = 420; g.gain.value = level; lfo.frequency.value = 0.13; lg.gain.value = level * 0.6;
    lfo.connect(lg); lg.connect(g.gain); n.connect(f); f.connect(g); g.connect(this.master); n.start(); lfo.start();
    this.wind = { n, lfo, g };
  }
  windOff() { if (!this.wind) return; try { this.wind.n.stop(); this.wind.lfo.stop(); } catch (e) { } this.wind.g.disconnect(); this.wind = null; }

  // ---------- UI-ish one-shots ----------
  burst(o) { if (!this.ctx) return; const at = this.t; this.nburst(this.out(o.gain || 0.4, o.pan || 0, 0, at), at, Object.assign({}, o, { gain: 1, decay: o.decay || 0.06 })); }
  thump(freq = 60, gain = 0.6, dur = 0.25) { if (!this.ctx) return; const at = this.t; this.osc(this.out(gain, 0, 0, at), at, { f0: freq * 2, f1: freq * 0.5, dur, gain: 1 }); }
  launchAt(p, mine) { if (!this.ctx) return; const w = mine ? { delay: 0, pan: 0, dist: 0 } : this.where(p), at = this.t + w.delay, o = this.out(mine ? 0.9 : Math.min(0.9, 12 / (10 + w.dist)), w.pan, 0.6, at); this.nburst(o, at, { dur: 0.5, freq: 1800, q: 0.4, gain: 1, attack: 0.01, decay: 0.5, sweepTo: 400 }); this.osc(o, at, { f0: 120, f1: 40, dur: 0.2, gain: 0.8 }); }
  launch() { if (!this.ctx) return; const at = this.t; this.nburst(this.out(0.5, 0, 0.5, at), at, { dur: 0.7, freq: 2400, q: 0.3, type: 'highpass', gain: 1, attack: 0.03, decay: 0.8, sweepTo: 700 }); }
  flare() { if (!this.ctx) return; const at = this.t; this.nburst(this.out(0.3, 0, 0.1, at), at, { dur: 0.04, freq: 3200, q: 1, gain: 1, decay: 0.12 }); }
  hit() { this.beep(1900, 0.035, 0.11, 'triangle'); }
  radio() { if (!this.ctx) return; const at = this.t, o = this.out(0.18, 0, 0, at); this.nburst(o, at, { dur: 0.05, freq: 2200, q: 1.5, gain: 1, decay: 0.03 }); this.osc(o, at + 0.06, { f0: 1400, f1: 1400, dur: 0.04, gain: 0.5, type: 'square' }); }
  hurt() { if (!this.ctx) return; const at = this.t, o = this.out(0.7, 0, 0, at); this.osc(o, at, { f0: 110, f1: 40, dur: 0.18, gain: 1 }); this.nburst(o, at, { dur: 0.02, freq: 400, q: 0.8, gain: 0.6, decay: 0.15, type: 'lowpass' }); }
  click() { this.beep(700, 0.025, 0.12, 'square'); }
  mag(out) { if (!this.ctx) return; const at = this.t, o = this.out(0.5, 0.15, 0.05, at); this.nburst(o, at, { dur: 0.01, freq: out ? 1300 : 2200, q: 3, gain: 1, decay: 0.05 }); this.nburst(o, at + 0.05, { dur: 0.008, freq: out ? 900 : 3000, q: 4, gain: 0.7, decay: 0.04 }); }
  beep(freq, dur, gain = 0.15, type = 'sine') {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = freq; g.gain.setValueAtTime(gain, t); g.gain.setValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02);
  }
  tone(name, on) {
    if (!this.ctx) return;
    const cur = this.tones[name];
    if (on && !cur) {
      const c = this.ctx, o = c.createOscillator(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
      const spec = { seek: [420, 'triangle', 0.05, 9], lock: [1050, 'sine', 0.07, 0], warn: [880, 'square', 0.05, 7] }[name];
      o.type = spec[1]; o.frequency.value = spec[0]; g.gain.value = spec[2];
      if (spec[3]) { lfo.frequency.value = spec[3]; lg.gain.value = spec[2]; lfo.connect(lg); lg.connect(g.gain); lfo.start(); }
      o.connect(g); g.connect(this.master); o.start();
      this.tones[name] = { o, g, lfo, lfoOn: !!spec[3] };
    } else if (!on && cur) {
      try { cur.o.stop(); if (cur.lfoOn) cur.lfo.stop(); } catch (e) { }
      cur.g.disconnect(); delete this.tones[name];
    }
  }
  silence() {
    for (const k in this.tones) this.tone(k, false); this.engineOff(); this.windOff(); if (this.ctx) { this.engines([]); this.fires([]); } this.jet.silence();
    if (this.ctx) { this.ears.frequency.cancelScheduledValues(this.t); this.ears.frequency.value = 20000; this.tinG.gain.cancelScheduledValues(this.t); this.tinG.gain.value = 0; }
  }
}
