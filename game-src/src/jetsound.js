// Jets, their cannon and their bombs, as they are heard on the ground and in the seat.
// The engines are recordings of a real F-16 (jetrec.js, see sounds/CREDITS.md): the howl of the turbine and compressor on normal power, and quite
// another sound, the tearing thunder of the afterburner, on top when it is lit. Everything goes through a real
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
// what an engine is made of, from outside and from the seat
const LAYERS = ['fan', 'whine', 'aft', 'mil', 'abx'], SEAT = ['whinein', 'abi'];
export class JetSound {
  constructor(A) { this.A = A; this.b = {}; this.rec = {}; this.rot = new Map(); this.others = new Map(); this.guns = new Map(); }
  get(k, i = 0) { const n = k + i; return this.b[n] || (this.b[n] = MAKE[k](this.A.ctx, k === 'tail' ? this.get('brrt') : null)); }
  warm() { if (!this.A.ctx) return; this.decode(); for (const j of [['brrt'], ['tail'], ['bombNear'], ['bombNear', 1], ['bombFar'], ['bombFar', 1]]) this.get(...j); }
  // unpack the recordings, bring them to one loudness and make them go round without a seam
  decode() {
    const D = window.JET_REC, c = this.A.ctx; if (this.ready || !D || !c) return this.ready; return this.ready = Promise.all(Object.keys(D).map(async k => { try { const b = atob(D[k]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); const q = await c.decodeAudioData(u.buffer), d = q.getChannelData(0).slice(); this.rec[k] = loop(c, d, q.sampleRate, Math.min(0.6, q.duration * 0.15), 0.2, 0.8, 42); } catch (e) { console.warn('jet sound', k, e); } }));
  }
  // the newer sounds (JET_LOOPS): already endless, only the bit of extra sound before and after has to be cut off exactly
  loops() {
    const D = window.JET_LOOPS, c = this.A.ctx; if (this.lready || !D || !c) return this.lready; return this.lready = Promise.all(Object.keys(D).map(async k => { try { const b = atob(D[k][0]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); const q = await c.decodeAudioData(u.buffer), d = q.getChannelData(0), r = q.sampleRate, a = Math.round(0.25 * r), n = Math.round(D[k][1] / 48000 * r), o = c.createBuffer(1, n, r); o.copyToChannel(d.slice(a, a + n), 0); this.rec[k] = o; } catch (e) { console.warn('sound', k, e); } }));
  }
  // ---------- helicopters. list: [{id, p, d, kind, slap: 0..1 how hard the blades hit the air, low: 1 = on the ground, in: you sit inside, ramp: 0..1 open, idle}] ----------
  helis(list) {
    const A = this.A, c = A.ctx, t = A.t, E = this.rot; for (const [id, e] of E) if (!list.some(q => q.id === id)) { E.delete(id); e.g.gain.setTargetAtTime(0, t, 0.3); e.ig.gain.setTargetAtTime(0, t, 0.3); setTimeout(() => { e.stop(); e.inn.stop(); e.dl.disconnect(); e.ig.disconnect(); }, 2600); } if (list.length) this.loops();
    for (const q of list) {
      let e = E.get(q.id); const w = A.where(q.p), d = w.dist || 1, D = q.in || A.flat ? 0 : Math.min(9, d / SOS), s = (p, x, k = 0.12) => p.setTargetAtTime(x, t, k); if (!e) { e = this.core(); e.inn = this.core(); e.f = c.createBiquadFilter(); e.f.type = 'lowpass'; e.f.Q.value = 0.3; e.g = c.createGain(); e.g.gain.value = 0; e.pan = c.createStereoPanner(); e.dl = c.createDelay(10); e.dl.delayTime.value = D; e.dv = D; e.ig = c.createGain(); e.ig.gain.value = 0; e.out.connect(e.f); e.f.connect(e.g); e.g.connect(e.pan); e.pan.connect(e.dl); e.dl.connect(A.master); e.inn.out.connect(e.ig); e.ig.connect(A.master); E.set(q.id, e); }
      if (Math.abs(D - e.dv) > 0.3) { e.dl.delayTime.cancelScheduledValues(t); e.dl.delayTime.setValueAtTime(D, t); e.g.gain.cancelScheduledValues(t); e.g.gain.setValueAtTime(0, t); } else e.dl.delayTime.setTargetAtTime(D, t, 0.09); e.dv = D; const big = q.kind === 'yasur', r = q.idle ? 0.97 : 1;
      if (q.in) { s(e.g.gain, 0.05 + q.ramp * 0.42, 0.4); s(e.f.frequency, 500 + q.ramp * 3600, 0.4); s(e.pan.pan, 0); } else { s(e.g.gain, 1.5 * Math.pow(Math.min(1, (big ? 46 : 36) / (26 + d)), 0.86) * clamp((1900 - d) / 900, 0, 1)); s(e.f.frequency, clamp(9000 / (1 + (d / 170) ** 1.05), 330, 8000)); s(e.pan.pan, w.pan * 0.85 * clamp(d / 40, 0, 1)); }
      s(e.ig.gain, q.in ? 0.4 : 0, 0.25); if (q.in) this.layer(e.inn, 'hcab', 1, r);
      if (big) { const h = clamp(q.slap, 0, 1); if (!e.l.hbeat && this.rec.hbeat && this.rec.hslap) { const at = t + 0.05, off = Math.random() * 3; for (const k of ['hbeat', 'hslap']) { const n = c.createBufferSource(), g = c.createGain(); n.buffer = this.rec[k]; n.loop = true; g.gain.value = 0; n.connect(g); g.connect(e.out); n.start(at, off); e.l[k] = { s: n, g }; } } this.layer(e, 'hbeat', 0.95 * Math.cos(h * Math.PI / 2), r, 0.3); this.layer(e, 'hslap', 1.05 * Math.sin(h * Math.PI / 2), r, 0.3); this.layer(e, 'hturb', d < 500 && !q.in ? 0.34 * (1 - d / 500) : 0, r); this.layer(e, 'htail', d < 400 && !q.in ? 0.2 * (1 - d / 400) : 0, r); }
      else { this.layer(e, 'pbeat', 1, r); this.layer(e, 'hturb', d < 350 ? 0.22 * (1 - d / 350) : 0, 1.18); }
      this.layer(e, 'hwash', q.low > 0.02 && d < 90 ? q.low * 0.75 * (1 - d / 90) : 0, 1, 0.5);
    }
  }
  // one engine. Layers join in as soon as they are unpacked and only while they are wanted
  core() { const c = this.A.ctx, L = { out: c.createGain(), l: {} }; this.decode(); L.stop = () => { for (const k in L.l) try { L.l[k].s.stop(); } catch (e) { } }; return L; }
  layer(L, k, gain, rate, tc = 0.12) {
    let e = L.l[k]; const c = this.A.ctx, t = this.A.t; if (!e) { if (gain < 0.004 || !this.rec[k]) return; const s = c.createBufferSource(), g = c.createGain(); s.buffer = this.rec[k]; s.loop = true; s.playbackRate.value = rate; g.gain.value = 0; s.connect(g); g.connect(L.out); s.start(0, Math.random() * s.buffer.duration); e = L.l[k] = { s, g }; }
    e.g.gain.setTargetAtTime(gain, t, tc); e.s.playbackRate.setTargetAtTime(rate, t, 0.12);
  }
  // ---------- your own ----------
  on() { if (this.own || !this.A.ctx) return; const c = this.A.ctx, L = this.own = this.core(); L.g = c.createGain(); L.g.gain.value = 0; L.f = c.createBiquadFilter(); L.f.type = 'lowpass'; L.f.Q.value = 0.3; L.f.frequency.value = 6500; L.out.connect(L.f); L.f.connect(L.g); L.g.connect(this.A.master); L.th = 0; L.a = 0; }
  set(th, ab, sp, inside) {
    const L = this.own; if (!L) return; const A = this.A, t = A.t, dt = clamp(t - (L.t || t), 0, 0.1); L.t = t; L.th += (Math.min(th, 0.9) / 0.9 - L.th) * (1 - Math.exp(-dt * 1.3)); L.a += ((ab ? 1 : 0) - L.a) * (1 - Math.exp(-dt * 7)); const q = L.th, a = L.a, X = inside ? 0 : 1, I = 1 - X; // the engine needs a moment to spool up; the burner lights at once
    if (ab && !L.ab) { const o = A.out(inside ? 0.5 : 0.75, 0, 0, t); A.osc(o, t, { f0: 130, f1: 48, dur: 0.38, gain: 1, type: 'triangle' }); L.kick = 0.55; } L.ab = ab; L.kick = Math.max(0, (L.kick || 0) - dt * 0.8);
    L.g.gain.setTargetAtTime(0.56 + a * 0.5, t, 0.08); L.f.frequency.setTargetAtTime(inside ? 3600 : 5200 + a * 2500, t, 0.1); const duck = 1 - a * 0.55;
    this.layer(L, 'fan', (X * 0.78 + I * 0.38) * (0.5 + q * 0.5) * duck, 0.55 + q * 0.55); // turbine howl: this is what climbs with the throttle
    this.layer(L, 'whine', X * (0.2 + q * 0.12) * duck, 0.42 + q * 0.4); this.layer(L, 'whinein', I * 0.13 * duck, 0.45 + q * 0.3);
    this.layer(L, 'mil', (X * 0.36 + I * 0.72) * q ** 1.4 * (1 - a * 0.4), 0.72 + q * 0.3); this.layer(L, 'aft', X * 0.1 * q ** 3 * (1 - a), 0.8 + q * 0.12);
    this.layer(L, 'abx', X * a * (0.95 + L.kick), 0.86 + a * 0.06, 0.05); this.layer(L, 'abi', I * a * (1 + L.kick), 0.96 + a * 0.04, 0.05);
  }
  off() { const L = this.own; if (!L) return; this.own = null; L.stop(); L.g.disconnect(); }
  // ---------- everybody else's. list: [{id: the jet, p, d, k: 0..1, ab}] ----------
  jets(list) {
    const A = this.A, c = A.ctx, t = A.t, E = this.others; for (const [id, e] of E) if (!list.some(q => q.id === id)) { E.delete(id); e.g.gain.setTargetAtTime(0, t, 0.25); setTimeout(() => { e.stop(); e.dl.disconnect(); }, (e.dv + 1.6) * 1000); }
    for (const q of list) {
      let e = E.get(q.id); const w = A.where(q.p), D = A.flat ? 0 : Math.min(9.5, w.dist / SOS); if (!e) { e = this.core(); e.f = c.createBiquadFilter(); e.f.type = 'lowpass'; e.f.Q.value = 0.3; e.g = c.createGain(); e.g.gain.value = 0; e.pan = c.createStereoPanner(); e.dl = c.createDelay(10); e.dl.delayTime.value = D; e.dv = D; e.a = 0; e.out.connect(e.f); e.f.connect(e.g); e.g.connect(e.pan); e.pan.connect(e.dl); e.dl.connect(A.master); E.set(q.id, e); }
      if (Math.abs(D - e.dv) > 0.3) { e.dl.delayTime.cancelScheduledValues(t); e.dl.delayTime.setValueAtTime(D, t); e.g.gain.cancelScheduledValues(t); e.g.gain.setValueAtTime(0, t); } else e.dl.delayTime.setTargetAtTime(D, t, 0.07); e.dv = D; // the camera jumped: start afresh instead of a howl
      const v = q.id.fwd, d = w.dist || 1, aft = v ? clamp(((q.p.x - A.lx) * v.x + (q.p.y - A.ly) * v.y + (q.p.z - A.lz) * v.z) / d, -1, 1) : 0, back = clamp((aft + 0.45) / 1.1, 0, 1), front = 1 - back, s = (p, x, k = 0.1) => p.setTargetAtTime(x, t, k); e.a += ((q.ab ? 1 : 0) - e.a) * 0.12; const a = e.a; // back = 1: looking up its tail pipe, where the noise goes
      s(e.g.gain, 1.9 * Math.pow(Math.min(1, 80 / (45 + d)), 0.78) * clamp((2500 - d) / 1300, 0, 1)); s(e.f.frequency, clamp(8500 / (1 + (d / 210) ** 1.1), 420, 7000)); s(e.pan.pan, w.pan * 0.85 * clamp(d / 60, 0, 1));
      if (window.JET_LOOPS) { // from the ground: a broad tearing roar behind it, a thin whine in front, both swelling slowly, and the same once more off the ground
        this.loops(); if (!e.r) { e.r = c.createDelay(0.1); e.rf = c.createBiquadFilter(); e.rf.type = 'lowpass'; e.rf.frequency.value = 1900; e.rg = c.createGain(); e.rg.gain.value = 0.46; e.f.connect(e.r); e.r.connect(e.rf); e.rf.connect(e.rg); e.rg.connect(e.g); e.sw = Math.random() * 9; } s(e.r.delayTime, clamp(2 * 1.7 * Math.max(5, q.p.y - A.ly) / d / SOS, 0.0004, 0.02), 0.1); const sw = 1 + 0.16 * Math.sin(t * 1.9 + e.sw) + 0.1 * Math.sin(t * 4.7 + e.sw * 2);
        this.layer(e, 'jroar', (0.3 + back * 0.7) * (0.35 + q.k * 0.65) * (1 - a * 0.55) * 1.25 * sw, 0.92 + q.k * 0.1); this.layer(e, 'jab', a * (0.3 + back * 0.9) * 1.3 * sw, 1, 0.08); this.layer(e, 'jwhine', d < 900 ? front * 0.55 * (1 - d / 900) : 0, 0.9 + q.k * 0.14); continue;
      }
      this.layer(e, 'fan', (0.16 + front * 0.5) * (1 - a * 0.4), 0.8 + q.k * 0.25); this.layer(e, 'whine', d < 700 ? (0.04 + front * 0.26) * (1 - d / 700) : 0, 0.6 + q.k * 0.2); this.layer(e, 'mil', (0.25 + q.k * 0.45) * (0.4 + back * 0.6) * (1 - a * 0.4), 0.78 + q.k * 0.18); this.layer(e, 'aft', back * q.k * 0.3 * (1 - a), 0.86); this.layer(e, 'abx', a * (0.3 + back * 0.8), 0.86);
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
  silence() { if (!this.A.ctx) return; for (const [, e] of this.rot) { e.stop(); e.inn.stop(); e.dl.disconnect(); e.ig.disconnect(); } this.rot.clear(); this.off(); this.tick(true); { for (const [, e] of this.others) { e.stop(); e.dl.disconnect(); } this.others.clear(); } }
}
