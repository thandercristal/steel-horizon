// Jets, their cannon and their bombs, as they are heard on the ground and in the seat.
// Jet noise is a low rumble that keeps surging, torn by thousands of tiny shock waves (the crackle of the afterburner). Everything goes through a real
// delay of distance / speed of sound, so a passing jet is heard behind where it is seen, and its pitch falls by itself as it goes by.
import { Tape } from './soundbank.js';
const TAU = Math.PI * 2, SOS = 340, clamp = (v, a, b) => v < a ? a : v > b ? b : v; let sd = 4711; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647, N = () => R() * 2 - 1;
const lpk = (f, sr) => 1 - Math.exp(-TAU * f / sr);
// slow random swelling around 1: f = how many times a second, a = how deep
class Swell { constructor(f, a, sr) { this.k = lpk(f, sr); this.g = a / Math.sqrt(this.k / (2 - this.k)) / 0.577 * 1.25; this.x = this.y = 0; } next() { this.x += (N() - this.x) * this.k; this.y += (this.x - this.y) * this.k; return Math.max(0, 1 + this.y * this.g); } }
// make the end run into the beginning, so that it can go round forever
function loop(ctx, d, sr, x, rms, drive, hp = 70) {
  const X = Math.floor(x * sr), n = d.length - X, o = new Float32Array(n); let dc = 0, s = 0, d2 = 0; const k = lpk(hp, sr); for (let i = 0; i < d.length; i++) { dc += (d[i] - dc) * k; d[i] -= dc; if (hp > 50) { d2 += (d[i] - d2) * k; d[i] -= d2; } } for (let i = 0; i < n; i++) { o[i] = d[i]; if (i < X) { const a = i / X * Math.PI / 2; o[i] = d[i] * Math.sin(a) + d[n + i] * Math.cos(a); } s += o[i] * o[i]; }
  s = rms / Math.sqrt(s / n); for (let i = 0; i < n; i++) o[i] = Math.tanh(o[i] * s * drive) / drive; const b = ctx.createBuffer(1, n, sr); b.copyToChannel(o, 0); return b;
}
const MAKE = {
  rumble(ctx) { // the body: most of it between 70 and 350 Hz, never even
    const sr = 24000, d = new Float32Array(sr * 7.6 | 0), a = lpk(150, sr), b = lpk(420, sr), c = lpk(1500, sr), s1 = new Swell(1.6, 0.3, sr), s2 = new Swell(8, 0.36, sr), s3 = new Swell(26, 0.42, sr); let x = 0, y = 0, u = 0, v = 0, w = 0;
    for (let i = 0; i < d.length; i++) { const n = N(); x += (n - x) * a; y += (x - y) * a; u += (N() - u) * b; v += (u - v) * b; w += (n - w) * c; d[i] = (y * 6.5 + v * 3.6 + w * 0.16) * s1.next() * s2.next() * s3.next(); } return loop(ctx, d, sr, 0.5, 0.3, 1.6, 75);
  },
  crackle(ctx) { // the tearing: shocks with a hard front and a slow back, in clusters
    const sr = 24000, t = new Tape(sr, 5.7), d = t.d, s1 = new Swell(5, 0.75, sr), s2 = new Swell(17, 0.7, sr); let next = 0; for (let i = 0; i < d.length; i++) { const m = s1.next() * s2.next(); if (i >= next) { const g = Math.pow(-Math.log(R() + 1e-6), 1.5) * m; t.wave(i / sr, 0.0006 + R() * 0.0016, g); next = i + -Math.log(R() + 1e-6) / 120 * sr; } } const k = lpk(4200, sr), h = lpk(60, sr); let x = 0, y = 0; for (let i = 0; i < d.length; i++) { x += (d[i] - x) * k; y += (x - y) * h; d[i] = x - y; } return loop(ctx, d, sr, 0.4, 0.2, 0.7, 40);
  },
  whine(ctx) { // compressor and turbine: a few close tones that beat against each other
    const sr = 24000, n = sr * 3, d = new Float32Array(n); for (const [f, g] of [[587, 0.3], [592, 0.22], [1171, 0.42], [1178, 0.3], [1759, 0.2], [2347, 0.16], [2361, 0.1], [3520, 0.06]]) { const p = R() * 6, w = TAU * f / sr, q = TAU * (1 + Math.floor(R() * 4)) / 3 / sr; for (let i = 0; i < n; i++) d[i] += g * Math.sin(p + w * i) * (0.8 + 0.2 * Math.sin(q * i + p)); } const b = ctx.createBuffer(1, n, sr); for (let i = 0; i < n; i++) d[i] *= 0.45; b.copyToChannel(d, 0); return b;
  },
  brrt(ctx) { // 70 shots a second run together into one growl. Every shot a little different, or it would be an organ pipe
    const sr = 32000, L = 2, t = new Tape(sr, L + 0.12), n = 70 * L; for (let i = 0; i < n; i++) { const at = Math.max(0, (i + N() * 0.085) / 70), g = (i % 2 ? 0.8 : 1) * (0.72 + R() * 0.56); t.wave(at, 0.00055 + R() * 0.0003, g * 1.5); t.hiss(at, 0.0034, g * 0.95, 2600 + R() * 1800, 260, 700); t.thump(at, 330 + R() * 160, 170 + R() * 50, 0.0036, g * 0.6); t.wave(at + 0.0012 + R() * 0.0007, 0.0012, g * 0.5); }
    const d = t.d, W = Math.floor(L * sr), o = new Float32Array(W); let m = 0, dc = 0, e = 0; for (let i = 0; i < d.length; i++) o[i % W] += d[i]; const k = lpk(60, sr); for (let r = 0; r < 2; r++) for (let i = 0; i < W; i++) { dc += (o[i] - dc) * k; if (r) { o[i] -= dc; } } for (const v of o) e += v * v; e = Math.sqrt(e / W); for (let i = 0; i < W; i++) { o[i] = Math.tanh(o[i] / e * 0.62) * 0.8; m = Math.max(m, Math.abs(o[i])); } const b = ctx.createBuffer(1, W, sr); b.copyToChannel(o, 0); return b;
  },
  tail(ctx, brrt) { // the burst rolling away over the land after the gun has stopped
    const sr = 16000, src = brrt.getChannelData(0), t = new Tape(sr, 3.2), d = t.d, S = Math.floor(sr * 0.22); for (let j = 0; j < 80; j++) { const at = Math.pow(j / 80, 1.5) * 2.4, g = Math.exp(-at / 0.5) * (0.6 + R() * 0.6), k = lpk(1100 / (1 + at * 1.8), sr), a = Math.floor(at * sr), off = Math.floor(R() * 20000), rt = 0.985 + R() * 0.03; let x = 0; for (let i = 0; i < S && a + i < d.length; i++) { x += (src[off + Math.floor(i * 2 * rt)] - x) * k; d[a + i] += x * g * Math.min(1, i / 60) * (1 - i / S); } } return t.done(ctx, 1.2, 0.8, 70);
  },
  bombNear(ctx) { // under a couple of hundred metres
    const sr = 32000, t = new Tape(sr, 4.2), d = t.d; t.wave(0, 0.009, 1.5); t.wave(0.011, 0.004, 0.7); t.hiss(0, 0.05, 1.1, 7500, 200, 1500); t.hiss(0.004, 0.42, 1.25, 1700, 40, 170); t.thump(0, 150, 46, 0.3, 1.3); t.thump(0.02, 88, 34, 0.55, 0.8); t.hiss(0.05, 1.05, 0.9, 420, 40, 120, 0.05); const s = new Swell(11, 0.5, sr); for (let i = Math.floor(sr * 0.12); i < d.length; i++) d[i] *= 0.45 + 0.55 * s.next();
    for (let i = 0; i < 46; i++) { const at = 0.55 + Math.pow(R(), 0.8) * 2.7; t.hiss(at, 0.006 + R() * 0.02, 0.05 + R() * 0.09, 700 + R() * 2600, 150, 400); } t.echoes(0.35, 0.9, 900, [[0.33, 0.8], [0.62, 0.55], [1.05, 0.4], [1.6, 0.25]]); return t.done(ctx, 2.6, 0.95, 48);
  },
  bombFar(ctx) { // a kilometre off: no crack left, a heavy double thud, then thunder rolling round the hills
    const sr = 16000, t = new Tape(sr, 7), d = t.d, r = new Float32Array(d.length); t.thump(0.004, 128, 52, 0.17, 1.25); t.thump(0.03, 84, 40, 0.42, 1); t.thump(0.17, 96, 44, 0.24, 0.55); t.hiss(0, 0.13, 0.75, 520, 45, 180, 0.008); const hum = [[0.12, 0.3, 0.7], [0.62, 0.34, 0.5], [1.25, 0.42, 0.42], [2.05, 0.5, 0.29], [3.05, 0.6, 0.19], [4.2, 0.75, 0.11]].map(h => [h[0] * (0.88 + R() * 0.24), h[1], h[2] * (0.75 + R() * 0.5)]), a = lpk(260, sr), s = new Swell(9, 0.55, sr), s2 = new Swell(23, 0.4, sr); let x = 0, y = 0;
    for (let i = 0; i < d.length; i++) { const q = i / sr; let e = 0; for (const [c, w, g] of hum) e += g * Math.exp(-(((q - c) / w) ** 2)); x += (N() - x) * a; y += (x - y) * a; r[i] = y * 9.5 * e * s.next() * s2.next(); d[i] += r[i]; } return t.done(ctx, 2, 0.95, 62);
  },
};
export class JetSound {
  constructor(A) { this.A = A; this.b = {}; this.others = new Map(); this.guns = new Map(); }
  get(k, i = 0) { const n = k + i; return this.b[n] || (this.b[n] = MAKE[k](this.A.ctx, k === 'tail' ? this.get('brrt') : null)); }
  warm() { if (this.A.ctx) for (const j of [['rumble'], ['crackle'], ['whine'], ['brrt'], ['tail'], ['bombNear'], ['bombNear', 1], ['bombFar'], ['bombFar', 1]]) this.get(...j); }
  // the three layers of one engine
  core(id = 0) {
    const c = this.A.ctx, L = {}; L.out = c.createGain(); for (const k of ['rumble', 'crackle', 'whine']) { const s = c.createBufferSource(), g = c.createGain(); s.buffer = this.get(k); s.loop = true; g.gain.value = 0; s.connect(g); g.connect(L.out); s.start(0, Math.random() * s.buffer.duration); L[k] = s; L[k + 'G'] = g; } L.stop = () => { for (const k of ['rumble', 'crackle', 'whine']) try { L[k].stop(); } catch (e) { } }; return L;
  }
  // ---------- your own ----------
  on() {
    if (this.own || !this.A.ctx) return; const c = this.A.ctx, L = this.own = this.core(); L.f = c.createBiquadFilter(); L.f.type = 'lowpass'; L.f.Q.value = 0.4; L.f.frequency.value = 9000; L.b = c.createBiquadFilter(); L.b.type = 'peaking'; L.b.frequency.value = 190; L.b.Q.value = 0.7; L.b.gain.value = 0; L.g = c.createGain(); L.g.gain.value = 0; L.air = this.A._noise(true); L.af = c.createBiquadFilter(); L.af.type = 'bandpass'; L.af.frequency.value = 420; L.af.Q.value = 0.6; L.ag = c.createGain(); L.ag.gain.value = 0; L.air.connect(L.af); L.af.connect(L.ag); L.ag.connect(L.g); L.air.start();
    L.out.connect(L.f); L.f.connect(L.b); L.b.connect(L.g); L.g.connect(this.A.master);
  }
  set(th, ab, sp, inside) {
    const L = this.own; if (!L) return; const t = this.A.t, s = (p, v, k = 0.18) => p.setTargetAtTime(v, t, k); L.th = (L.th || 0) + (th - (L.th || 0)) * 0.03; const q = L.th; // the engine needs a moment to spool up
    s(L.g.gain, 0.66); s(L.rumbleG.gain, 0.22 + q * 0.75 + (ab ? 0.4 : 0)); s(L.rumble.playbackRate, 0.78 + q * 0.27 + (ab ? 0.05 : 0)); s(L.crackleG.gain, inside ? (ab ? 0.4 : 0.05) : Math.max(0, q - 0.35) * 0.9 + (ab ? 0.95 : 0), ab ? 0.08 : 0.25); s(L.crackle.playbackRate, 0.86 + q * 0.16); s(L.whineG.gain, (inside ? 0.055 : 0.04) * (1.15 - q * 0.45)); s(L.whine.playbackRate, 0.5 + q * 0.62); s(L.f.frequency, inside ? 460 : 7500, 0.1); s(L.b.gain, inside ? 7 : 3, 0.1); s(L.ag.gain, (inside ? 0.16 : 0.05) * clamp(sp / 190, 0, 1.4) ** 2); s(L.af.frequency, 260 + sp * 1.7);
  }
  off() { const L = this.own; if (!L) return; this.own = null; L.stop(); try { L.air.stop(); } catch (e) { } L.g.disconnect(); }
  // ---------- everybody else's. list: [{id: the jet, p, d, k: 0..1, ab}] ----------
  jets(list) {
    const A = this.A, c = A.ctx, t = A.t, E = this.others; for (const [id, e] of E) if (!list.some(q => q.id === id)) { E.delete(id); e.g.gain.setTargetAtTime(0, t, 0.25); setTimeout(() => { e.stop(); e.dl.disconnect(); }, (e.dv + 1.6) * 1000); }
    for (const q of list) {
      let e = E.get(q.id); const w = A.where(q.p), D = Math.min(9.5, w.dist / SOS); if (!e) { e = this.core(); e.f = c.createBiquadFilter(); e.f.type = 'lowpass'; e.f.Q.value = 0.3; e.g = c.createGain(); e.g.gain.value = 0; e.pan = c.createStereoPanner(); e.dl = c.createDelay(10); e.dl.delayTime.value = D; e.dv = D; e.born = t; e.out.connect(e.f); e.f.connect(e.g); e.g.connect(e.pan); e.pan.connect(e.dl); e.dl.connect(A.master); E.set(q.id, e); }
      if (Math.abs(D - e.dv) > 0.3) { e.dl.delayTime.cancelScheduledValues(t); e.dl.delayTime.setValueAtTime(D, t); e.g.gain.cancelScheduledValues(t); e.g.gain.setValueAtTime(0, t); } else e.dl.delayTime.setTargetAtTime(D, t, 0.07); e.dv = D; // the camera jumped: start afresh instead of a howl
      const v = q.id.fwd, d = w.dist || 1, aft = v ? clamp(((q.p.x - A.lx) * v.x + (q.p.y - A.ly) * v.y + (q.p.z - A.lz) * v.z) / d, -1, 1) : 0, back = clamp((aft + 0.45) / 1.1, 0, 1), s = (p, x, k = 0.1) => p.setTargetAtTime(x, t, k); // +1: looking up its tail pipe, where the noise goes
      s(e.g.gain, 1.5 * Math.pow(Math.min(1, 80 / (45 + d)), 0.78)); s(e.f.frequency, clamp(9500 / (1 + (d / 170) ** 1.15), 330, 9000)); s(e.pan.pan, w.pan * 0.85 * clamp(d / 60, 0, 1)); s(e.rumbleG.gain, (0.4 + q.k * 0.6) * (0.4 + back * 0.75)); s(e.rumble.playbackRate, 0.82 + q.k * 0.2); s(e.crackleG.gain, (0.2 + q.k * 1.25) * (0.08 + back * 0.95)); s(e.crackle.playbackRate, 0.88 + q.k * 0.12); s(e.whineG.gain, 0.13 * (1 - back * 0.8) * clamp(1 - d / 600, 0, 1)); s(e.whine.playbackRate, 0.85 + q.k * 0.3);
    }
  }
  // ---------- the cannon. Call it for every shot; it starts, holds and lets go by itself ----------
  gun(p, id = 'own', inside = false) {
    const A = this.A, c = A.ctx, t = A.t; let v = this.guns.get(id); if (v) { v.last = t; if (p) v.p = p; return; } const w = p ? A.where(p) : { dist: 0, pan: 0, delay: 0 }, d = w.dist; if (d > 4200 || this.guns.size > 3) return;
    v = { last: t, t0: t, w, s: c.createBufferSource(), f: c.createBiquadFilter(), g: c.createGain(), own: !p }; const lp = p ? clamp(7500 / (1 + (d / 190) ** 1.1), 520, 7000) : inside ? 900 : 6500, G = v.G = p ? 1.25 * Math.pow(Math.min(1, 130 / (70 + d)), 0.62) : 0.62; v.s.buffer = this.get('brrt'); v.s.loop = true; v.f.type = 'lowpass'; v.f.frequency.value = v.lp = lp; v.f.Q.value = 0.4; const at = t + w.delay; v.g.gain.setValueAtTime(0, at); v.g.gain.linearRampToValueAtTime(G, at + (p ? 0.035 : 0.015)); v.s.playbackRate.setValueAtTime(0.8, at); v.s.playbackRate.linearRampToValueAtTime(1, at + 0.13); // the barrels spin up
    const o = v.o = A.out(1, w.pan, p ? 0.35 : 0.12, at); v.s.connect(v.f); v.f.connect(v.g); v.g.connect(o); v.s.start(at, Math.random()); this.guns.set(id, v); if (!this.watch) this.watch = setInterval(() => this.tick(), 50);
  }
  tick(all = false) { if (!this.guns.size && !this.watch) return;
    const A = this.A, t = A.t; for (const [id, v] of this.guns) if (all || (t - v.last > 0.13 && (v.own || t - v.t0 > 0.55))) { this.guns.delete(id); const e = Math.max(t, (v.own ? t : Math.max(v.last + 0.06, v.t0 + 0.55)) + v.w.delay); if (all) { try { v.s.stop(); } catch (x) { } v.o.disconnect(); continue; } v.g.gain.cancelScheduledValues(e); v.g.gain.setValueAtTime(v.G, e); v.g.gain.setTargetAtTime(0, e, 0.022); v.s.playbackRate.setValueAtTime(1, e); v.s.playbackRate.linearRampToValueAtTime(0.86, e + 0.1); v.s.stop(e + 0.2); v.s.onended = () => v.o.disconnect(); A.play(this.get('tail'), { gain: v.own ? 0.2 : v.G * (0.4 + 0.5 * clamp(v.w.dist / 700, 0, 1)), pan: v.w.pan * 0.5, at: e - 0.03, lp: v.own ? 1200 : v.lp }); }
    if (!this.guns.size) { clearInterval(this.watch); this.watch = 0; }
  }
  // ---------- a bomb, or a jet going in ----------
  bomb(p, size = 1, inside = false) {
    const A = this.A, w = A.where(p), d = w.dist, far = clamp((d - 130) / 330, 0, 1), i = Math.random() < 0.5 ? 0 : 1, at = A.t + w.delay, rate = (0.94 + Math.random() * 0.12) / Math.pow(size, 0.12), muf = inside ? 700 : 0;
    if (far < 1) A.play(this.get('bombNear', i), { gain: 1.5 * size * (1 - far) * Math.min(1, 75 / (45 + d)), pan: w.pan * clamp(d / 50, 0, 1), wet: 0.3, at, rate, lp: muf || clamp(16000 / (1 + d / 60), 900, 14000) }); if (far > 0) A.play(this.get('bombFar', i), { gain: 1.45 * size * Math.sqrt(far) * Math.pow(Math.min(1, 330 / (120 + d)), 0.72), pan: w.pan * 0.8, at, rate, lp: muf });
    if (d < 48 * size) A.deafen(Math.min(1, (48 * size - d) / (34 * size)), w.delay);
  }
  silence() { if (!this.A.ctx) return; this.off(); this.tick(true); { for (const [, e] of this.others) { e.stop(); e.dl.disconnect(); } this.others.clear(); } }
}
