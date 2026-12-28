// Boulevard: how an arrest team works. They run side by side in two rows, two of them take hold of the suspect, one on each arm,
// and the others keep small shields between him and the crowd until he is behind the line.
import { S, PT } from './crowd.js';
import { clamp, PI } from './solid.js';
const hyp = Math.hypot, turn = (a, b) => { let d = b - a; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; return d; };
export const ARM = 0.56; // how far the suspect stands from each of the two who hold him
export const grab = {
  up1(m) { return this.crowd.on[m] && this.crowd.st[m] !== S.DOWN; },
  // the leader finds the way, the others keep their place next to and behind him
  squad(u, men, x, y, f, sp, dt) {
    const C = this.crowd, L = men.find(m => this.up1(m)) ?? men[0]; if (L === undefined) return 99; if (u.hd === undefined || u.lead !== L) { u.hd = Math.atan2(y - C.y[L], x - C.x[L]); u.lead = L; }
    const v = hyp(C.vx[L], C.vy[L]); if (v > 1) u.hd += clamp(turn(u.hd, Math.atan2(C.vy[L], C.vx[L])), -2.6 * dt, 2.6 * dt); const fx = Math.cos(u.hd), fy = Math.sin(u.hd); let far = 0, k = 0;
    for (const m of men) if (m !== L) { k++; const s = (k & 1 ? 1 : 0) * 1.0, b = (k >> 1) * 1.15 + (k & 1 ? 0.12 : 0), tx = C.x[L] - fy * s - fx * b, ty = C.y[L] + fx * s - fy * b, d = hyp(tx - C.x[m], ty - C.y[m]), near = d < 7 && C.sees(C.x[m], C.y[m], tx, ty); far = Math.max(far, C.st[m] === S.DOWN ? 0 : d); this.go(m, near ? tx + C.vx[L] * 0.4 : x, near ? ty + C.vy[L] * 0.4 : y, near ? null : f, sp + (d > 0.8 ? 0.7 : 0), v > 1 && d < 2 ? u.hd : null, v > 1 ? PT.mrun : PT.mini, dt); }
    return this.go(L, x, y, f, far > 5 ? sp * 0.8 : sp, null, v > 1 ? PT.mrun : PT.mini, dt);
  },
  // two men with the suspect between them. a: on his left, he leads. c: on his right
  pair(P, i, x, y, f, sp, dt) {
    const C = this.crowd; if (!this.up1(P[0]) && this.up1(P[1])) { const t = P[0]; P[0] = P[1]; P[1] = t; } const [a, c] = P; C.ref[i] = a; const gap = c === undefined ? 0 : hyp(C.x[c] - C.x[a], C.y[c] - C.y[a]), lag = hyp(C.x[i] - C.x[a], C.y[i] - C.y[a]); const back = lag > 2.4 && C.hold[i] === 0; /* he hangs behind: go back for him */ const d = back ? (this.go(a, C.x[i] + Math.sin(C.h[a]) * ARM, C.y[i] - Math.cos(C.h[a]) * ARM, null, 2.8, null, PT.grab, dt), hyp(x - C.x[a], y - C.y[a])) : this.go(a, x, y, f, sp * (lag > 1.6 ? 0.35 : gap > 2.6 && this.up1(c) ? 0.7 : 1), null, PT.holdr, dt); if (c !== undefined) { const h = C.h[a], fx = Math.cos(h), fy = Math.sin(h); this.go(c, C.x[a] - fy * ARM * 2 + C.vx[a] * 0.4, C.y[a] + fx * ARM * 2 + C.vy[a] * 0.4, gap > 7 ? f : null, sp + 0.9, gap < 2.4 ? h : null, gap < 2.4 ? PT.holdl : PT.mrun, dt); } return d;
  },
  // small shields between the suspect and the crowd. h: the way they are going, so the shields look back
  cover(G, x, y, h, dt, sp) { const C = this.crowd, n = G.length, fx = Math.cos(h), fy = Math.sin(h); /* everyone takes the place that is nearest to him, so nobody crosses over */ const L = G.slice().sort((p, q) => (-(C.x[p] - x) * fy + (C.y[p] - y) * fx) - (-(C.x[q] - x) * fy + (C.y[q] - y) * fx)); L.forEach((m, k) => { const q = n > 1 ? k / (n - 1) * 2 - 1 : 0, A = h + PI + q * 1.15 * -1, r = 1.85, tx = x + Math.cos(A) * r, ty = y + Math.sin(A) * r, d = hyp(tx - C.x[m], ty - C.y[m]); this.go(m, tx, ty, null, sp, A, d < 2.4 ? PT.mini : PT.mrun, dt); }); },
  part2(m, i, dt) { const C = this.crowd; C.near2(C.x[m], C.y[m], 1.5, a => { if (!C.kind[a] && a !== i && C.st[a] !== S.HELD) { const ex = C.x[a] - C.x[m], ey = C.y[a] - C.y[m], q = hyp(ex, ey) || 1; C.vx[a] += ex / q * 5 * dt; C.vy[a] += ey / q * 5 * dt; } }); },
  dGrab(u, dt) { // returns true when it is over
    const C = this.crowd, i = u.prey, px = C.x[i], py = C.y[i]; if (u.men.filter(m => this.up1(m)).length < 1) { this.letGo(u); this.rest(u); return true; }
    if (u.order === 'go') {
      u.f.goals[0] = [px, py]; const M = u.men.filter(m => this.up1(m)).map(m => [hyp(px - C.x[m], py - C.y[m]), m]).sort((p, q) => p[0] - q[0]), near = M[0][0];
      if (near > 4.5) this.squad(u, u.men, px, py, u.f, 4.3, dt); else { /* the last steps: two go for his arms, the others spread out behind him */ const a = M[0][1], c = M[1] && M[1][1], h = Math.atan2(py - u.y, px - u.x), vx = C.vx[i] * 0.4, vy = C.vy[i] * 0.4; for (const [m, s] of [[a, -1], [c, 1]]) if (m !== undefined) this.go(m, px - Math.sin(h) * s * ARM + vx, py + Math.cos(h) * s * ARM + vy, u.f, 4.6, Math.atan2(py - C.y[m], px - C.x[m]), PT.grab, dt); this.cover(u.men.filter(m => m !== a && m !== c), px, py, h + PI, dt, 4.2); }
      for (const m of u.men) this.part2(m, i, dt);
      if (near < 1.15) { const p = this.dest(u); C.st[i] = S.HELD; C.item[i] = 0; u.order = 'bring'; u.hd = undefined; u.f.goals[0] = [u.bx, u.by]; u.f.every = 6; C.solve(u.f); const a = M[0][1], c = M[1] ? M[1][1] : undefined; let h = Math.atan2(p.y - py, p.x - px); if (p.f && !C.sees(px, py, p.x, p.y)) { C.way(p.f, px, py); if (C.ox || C.oy) h = Math.atan2(C.oy, C.ox); } const side = m => -Math.sin(h) * (C.x[m] - px) + Math.cos(h) * (C.y[m] - py); u.P = c === undefined ? [a] : side(a) <= side(c) ? [a, c] : [c, a]; u.ph = h; u.pin = 1.3 + C.brave[i] * 0.9; C.ref[i] = -1; C.hold[i] = Math.ceil(u.pin / dt); const calm = C.role[i] !== 1 && C.anger[i] < 0.55; C.feel(px, py, 12, calm ? 0.13 : 0.06, 0.05, calm ? 0.09 : 0.03); if (calm) this.unfair(2.4); this.sfx('grab', px, py); }
      else if (this.t - u.t0 > 80) { this.letGo(u); this.rest(u); this.say(u.name + ' lost him', u.x, u.y, { lv: 1 }); return true; }
      return false;
    }
    const p = this.dest(u), G = u.men.filter(m => !u.P.includes(m)), hold = u.P; for (const m of u.men) this.part2(m, i, dt);
    if (u.pin > 0) { /* they push him down and take his arms */ u.pin -= dt; C.face(i, u.ph, 6, dt); hold.forEach((m, k) => { const s = k ? 1 : -1; this.go(m, px - Math.sin(u.ph) * s * ARM, py + Math.cos(u.ph) * s * ARM, null, 2.6, u.ph + s * -0.9, PT.drag, dt); }); this.cover(G, px, py, u.ph, dt, 3.4); return false; }
    if (!hold.some(m => this.up1(m))) { const q = G.filter(m => this.up1(m)); u.P = q.slice(0, 2); return false; }
    this.pair(hold, i, p.x, p.y, p.f, 2.5, dt); const a = hold[0], h = C.h[a]; this.cover(G, C.x[i] + Math.cos(h) * 0.9, C.y[i] + Math.sin(h) * 0.9, h, dt, 3.5); const d = hyp(C.x[a] - p.x, C.y[a] - p.y);
    if (u.host && p.on) { const H = u.host, dn = (C.x[i] - p.x) * H.nx + (C.y[i] - p.y) * H.ny; if (d < 2.2 || dn < 0.3 && d < 9) { this.booked(u, i); if (hold[1] === undefined) { const q = u.men.find(m => m !== a); if (q !== undefined) hold.push(q); } u.men = u.men.filter(m => !hold.includes(m)); u.esc.push({ i, m: hold }); u.prey = -1; this.rest(u); return true; } } else if (d < 5) { this.booked(u, i); C.gone(i); u.prey = -1; this.rest(u); return true; }
    return false;
  },
  dest(u) { const p = u.host ? this.post(u) : null; return p && p.on && !p.stay ? p : { x: u.bx, y: u.by, f: u.f }; },
  escorts(u, dt) {
    const C = this.crowd; for (let k = u.esc.length - 1; k >= 0; k--) { const e = u.esc[k], P = e.m; if (e.i >= 0) { if (!this.homeF) this.homeF = C.field([this.baseAt(61, 0)], 9); const [x, y] = this.homeF.goals[0]; if (!C.on[e.i]) { e.i = -1; continue; } this.pair(P, e.i, x, y, this.homeF, 2.5, dt); if (Math.min(...P.map(m => hyp(C.x[m] - x, C.y[m] - y))) < 7) { C.gone(e.i); if (e.more) for (const q of e.more) if (C.on[q]) C.gone(q); e.more = null; e.i = -1; e.hd = undefined; } } else { const p = this.post(u); if (this.squad(e, P, p.x, p.y, p.f, 3.4, dt) < 6 && P.every(m => hyp(C.x[m] - p.x, C.y[m] - p.y) < 7)) { u.men.push(...P); u.esc.splice(k, 1); } } }
  },
};
