// Commander: smoke, dust, sparks, tracers, flashes and the marks they leave.
import { clamp } from './map.js';
const R = Math.random, rnd = (a, b) => a + R() * (b - a);
export class Fx {
  constructor() { this.P = []; this.T = []; this.L = []; this.D = []; this.fires = []; this.shake = 0; this.wind = [0.7, 0.35]; }
  puff(o) { if (this.P.length > 900) this.P.splice(0, 60); this.P.push(Object.assign({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, r: 1, gr: 1, t: 0, life: 2, c: [0.6, 0.56, 0.5], a: 0.5, k: 'smoke' + (R() * 4 | 0), rot: R() * 6.28, w: rnd(-0.5, 0.5), glow: 0 }, o)); }
  light(x, y, r, c, life, k = 1) { if (this.L.length < 60) this.L.push({ x, y, r, c, t: 0, life, k }); }
  mark(o) { this.D.push(Object.assign({ a: R() * 6.28, al: 0.9 }, o)); if (this.D.length > 220) this.D.shift(); }
  // a shot from s to x, y
  shot(s, x, y, a, big, hit) {
    const k = big > 2 ? 8.2 : big ? s.K && s.K.L ? s.K.L * 0.5 : 2 : 1.15, x0 = s.x + Math.sin(a) * k, y0 = s.y - Math.cos(a) * k, d = Math.hypot(x - x0, y - y0); this.T.push({ x0, y0, x1: x, y1: y, a, d, p: 0, v: big ? 260 : 330, side: s.side, big, z: s.z ? s.z * 0.8 : 0 }); if (this.T.length > 260) this.T.shift();
    if (!s.z) { this.L.push({ x: x0, y: y0, r: big > 2 ? 48 : big ? 13 : 8, c: [1, 0.76, 0.42], t: 0, life: big > 2 ? 0.16 : 0.06, k: big ? 1.3 : 1 }); this.fl = this.fl || []; this.fl.push({ x: x0, y: y0, a, t: 0, k: big > 2 ? 5.5 : big ? 2.1 : 1.1 + R() * 0.4 }); if (R() < 0.3) this.puff({ x: x0, y: y0, vx: Math.sin(a) * 2, vy: -Math.cos(a) * 2, r: 0.25, gr: 0.8, life: 0.8, a: 0.16, c: [0.7, 0.7, 0.7] }); }
    if (big > 2) for (let i = 0; i < 16; i++) { const b = a + (i < 8 ? 0 : i % 2 ? 1.4 : -1.4) + rnd(-0.4, 0.4), v = rnd(4, 13); this.puff({ x: x0, y: y0, vx: Math.sin(b) * v, vy: -Math.cos(b) * v, r: 0.8, gr: 2.6, life: rnd(1, 2.4), a: 0.42, c: [0.74, 0.68, 0.58], drag: 2.6 }); } // the muzzle blast of the tank throws up dust
    if (!hit && d < 318) { this.puff({ x, y, vx: -Math.sin(a) * 0.8 + rnd(-0.5, 0.5), vy: Math.cos(a) * 0.8 + rnd(-0.5, 0.5), r: 0.2, gr: big ? 2.4 : 1.3, life: 0.9, a: big ? 0.55 : 0.4, c: [0.72, 0.64, 0.5] }); if (R() < 0.35) this.spark(x, y, a + Math.PI, 2); if (R() < 0.4) this.mark({ s: 'soft', x, y, k: big ? 0.35 : 0.14, c: [0.12, 0.1, 0.08], al: 0.6 }); } else if (hit && hit.vehicle) this.spark(x, y, a + Math.PI, 4);
  }
  spark(x, y, a, n, sp = 9) { for (let i = 0; i < n; i++) { const b = a + rnd(-0.9, 0.9), v = rnd(0.4, 1) * sp; this.puff({ x, y, vx: Math.sin(b) * v, vy: -Math.cos(b) * v, k: 'streak', r: 0.12, gr: 0, life: rnd(0.12, 0.4), a: 1, c: [1, 0.75, 0.35], glow: 1, drag: 3, st: 1 }); } }
  boom(x, y, r, small) {
    const n = small ? 6 : 15; this.light(x, y, r * (small ? 4 : 6), [1, 0.66, 0.3], small ? 0.25 : 0.55, small ? 1.6 : 2.4); for (let i = 0; i < n * 0.8; i++) { const a = R() * 6.28, v = R() * r * 0.5; this.puff({ x: x + Math.sin(a) * v * 0.4, y: y - Math.cos(a) * v * 0.4, vx: Math.sin(a) * v, vy: -Math.cos(a) * v, vz: rnd(1, 5), r: r * rnd(0.12, 0.28), gr: r * 0.45, life: rnd(0.25, 0.55), a: 1, c: [1, 0.85, 0.6], k: 'fire' + (R() * 3 | 0), glow: 1, drag: 3 }); }
    for (let i = 0; i < n * 1.4; i++) { const a = R() * 6.28, v = rnd(0.3, 1) * r * 1.1; this.puff({ x, y, vx: Math.sin(a) * v, vy: -Math.cos(a) * v, vz: rnd(0.5, 3), r: r * 0.16, gr: r * rnd(0.14, 0.3), life: rnd(1.4, 3.6) * (small ? 0.6 : 1), a: rnd(0.35, 0.6), c: R() < 0.55 ? [0.56, 0.48, 0.37] : [0.24, 0.22, 0.21], drag: 2.4 }); } this.spark(x, y, 0, small ? 6 : 16, r * 3.2); for (let i = 0; i < (small ? 2 : 9); i++) this.spark(x, y, R() * 6.28, 1, r * 4); this.mark({ s: 'crater' + (R() * 2 | 0), x, y, k: r * (small ? 0.2 : 0.3) }); this.last = { x, y, r };
  }
  fire(x, y, r, life = 1e9) { this.fires.push({ x, y, r, t: 0, life, n: 0 }); }
  dust(x, y, a, v, k = 1) { this.puff({ x, y, vx: Math.sin(a) * v, vy: -Math.cos(a) * v, r: rnd(0.8, 1.8) * k, gr: 2.4 * k, life: rnd(0.9, 1.9), a: rnd(0.14, 0.3), c: [0.72, 0.62, 0.47], drag: 1.2 }); }
  update(dt) {
    let j = 0; for (const p of this.P) { p.t += dt; if (p.t >= p.life) continue; const d = Math.exp(-(p.drag || 0.6) * dt); p.vx = p.vx * d; p.vy = p.vy * d; p.x += (p.vx + (p.st ? 0 : this.wind[0] * Math.min(1, p.t))) * dt; p.y += (p.vy + (p.st ? 0 : this.wind[1] * Math.min(1, p.t))) * dt; p.z += p.vz * dt; p.r += p.gr * dt * (1 - p.t / p.life * 0.6); p.rot += p.w * dt; this.P[j++] = p; } this.P.length = j;
    j = 0; for (const l of this.L) { if (!l.n) { l.n = 1; } else l.t += dt; if (l.t < l.life) this.L[j++] = l; } this.L.length = j; j = 0; for (const t of this.T) { t.p += t.v * dt; if (t.p < t.d + 14) this.T[j++] = t; } this.T.length = j; if (this.fl) { j = 0; for (const f of this.fl) { if (f.n) f.t += dt; f.n = 1; if (f.t < 0.045) this.fl[j++] = f; } this.fl.length = j; }
    j = 0; for (const f of this.fires) { f.t += dt; if (f.t > f.life) continue; this.fires[j++] = f; const k = f.t < 90 ? 1 : 0.45; if ((f.n -= dt) <= 0) { f.n = rnd(0.1, 0.24) / k; const a = R() * 6.28, d = R() * f.r * 0.6; this.puff({ x: f.x + Math.sin(a) * d, y: f.y + Math.cos(a) * d, vz: rnd(1, 3), r: f.r * 0.3, gr: f.r * 0.3, life: rnd(0.4, 0.8), a: 0.9 * k, c: [1, 0.8, 0.5], k: 'fire' + (R() * 3 | 0), glow: 1 }); if (R() < 0.7) this.puff({ x: f.x, y: f.y, z: 1, vz: rnd(3, 5), vx: rnd(-0.3, 0.6), vy: rnd(-0.3, 0.3), r: f.r * 0.4, gr: f.r * 0.45, life: rnd(4, 7), a: 0.5 * k, c: [0.13, 0.13, 0.14] }); } } this.fires.length = j; if (this.fires.length > 14) this.fires.shift();
  }
}
