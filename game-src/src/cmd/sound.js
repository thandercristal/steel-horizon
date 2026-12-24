// Commander: the noise of a whole battle. Every shot and every blast is worked out once at the start and then only played back:
// one small voice instead of a dozen parts, never more than a fixed number at a time. Too much work for the sound chip is what makes a speaker crackle.
const BANDS = [18, 45, 95, 200, 420], RATE = 24000;
const KINDS = { // name: [variants, seconds, how to make it at distance d]
  rifle: [4, 0.8, (a, p) => a.gunshot(p, 1)], mg: [3, 0.9, (a, p) => a.gunshot(p, 1.3)], heavy: [2, 0.9, (a, p) => a.heavyGun(p, false)], cannon: [2, 1.3, (a, p) => a.heavyGun(p, true)],
  small: [2, 2, (a, p) => a.explosion(p, 0.55)], boom: [3, 3, (a, p) => a.explosion(p, 1.15)], blast: [2, 4, (a, p) => a.vehicleBlast(p)], tank: [2, 2.6, (a, p) => { a.heavyGun(p, true); a.explosion(p, 0.8); }],
};
export class Noise {
  constructor(audio) { this.A = audio; this.b = {}; this.v = []; this.last = {}; this.made = null; }
  make() {
    if (this.made || !this.A.ctx) return this.made; const O = window.OfflineAudioContext || window.webkitOfflineAudioContext; return this.made = (async () => { for (const k in KINDS) { const [n, sec, f] = KINDS[k]; this.b[k] = BANDS.map(() => []); for (let b = 0; b < BANDS.length; b++) for (let i = 0; i < n; i++) { const c = new O(1, Math.ceil(sec * RATE), RATE), a = Object.create(this.A); a.ctx = c; a.master = c.createGain(); a.master.connect(c.destination); a.verbIn = c.createGain(); a.duck = 1; a.soft = false; a.live = 0; a.farAt = 0; a.farShots = () => []; a.play = () => null; a.deafen = () => { }; a.where = () => ({ dist: BANDS[b], delay: 0, pan: 0 }); try { f(a, { x: 0, y: 0, z: 0 }); const r = await c.startRendering(), d = r.getChannelData(0), e = d.length, q = Math.min(e, RATE * 0.15 | 0); for (let j = 0; j < q; j++) d[e - 1 - j] *= j / q; this.b[k][b].push(r); } catch (x) { } } } })();
  }
  bus() { if (this.g) return this.g; const c = this.A.ctx, g = c.createGain(), l = c.createDynamicsCompressor(); g.gain.value = 0.8; l.threshold.value = -14; l.knee.value = 10; l.ratio.value = 6; l.attack.value = 0.003; l.release.value = 0.16; g.connect(l); l.connect(this.A.master); return this.g = g; }
  // k: which sound, p: where. gap: not two of a kind within this many seconds. big: may take the place of something small
  hit(k, p, { gain = 1, gap = 0, rate = 1, big = false } = {}) {
    const A = this.A, c = A.ctx; if (!c) return; this.make(); const t = c.currentTime; if (gap && t - (this.last[k] || 0) < gap) return; const w = A.where(p), d = w.dist; let b = 0; while (b < BANDS.length - 1 && d > (BANDS[b] + BANDS[b + 1]) / 2) b++; const L = this.b[k] && this.b[k][b]; if (!L || !L.length) return; this.last[k] = t; const V = this.v; if (V.length >= (big ? 26 : 18)) { if (!big) return; const o = V[0]; o.g.gain.setTargetAtTime(0, t, 0.02); o.s.stop(t + 0.12); V.shift(); }
    const s = c.createBufferSource(), g = c.createGain(), q = c.createStereoPanner(), v = { s, g }; s.buffer = L[Math.random() * L.length | 0]; s.playbackRate.value = rate * (0.93 + Math.random() * 0.14); g.gain.value = gain * (0.85 + Math.random() * 0.3) * Math.min(1.25, (BANDS[b] + 10) / (d + 10)); q.pan.value = Math.max(-0.8, Math.min(0.8, w.pan)); s.connect(g); g.connect(q); q.connect(this.bus()); s.onended = () => { const i = V.indexOf(v); if (i >= 0) V.splice(i, 1); q.disconnect(); }; s.start(); V.push(v);
  }
  on() { const A = this.A; A.flat = true; if (A.hp) A.hp.frequency.value = 95; this.make(); } // a telephone's speaker cannot play the lowest tones, it only rattles on them
  off() { const A = this.A; A.flat = false; if (A.hp) A.hp.frequency.value = 20; for (const v of this.v) try { v.s.stop(); } catch (e) { } this.v = []; }
}
