// Boulevard: going in to get somebody. A line pushes into the crowd as far as the group, the arrest teams grab several people at once, and all go back together.
import { S, PT, K } from './crowd.js';
import { clamp, mix } from './solid.js';
const hyp = Math.hypot, R = Math.random, WIDE = 4.6;
export const SOAK = 2.7; // seconds in the jet until somebody has had enough
export const RAID = {
  // which group in black is meant with a tap here
  blocAt(x, y) { let b = null, bd = 9; for (const q of this.blocs) if (/form|go|hit|fade/.test(q.st) && q.men.length) { const d = hyp(q.x - x, q.y - y) - Math.sqrt(q.men.length) * 0.7; if (d < bd) { bd = d; b = q; } } return b; },
  raid(u, x, y) {
    const C = this.crowd; if (!u || u.k !== 'line' || !u.A || !u.B || u.ring || u.order === 'rest' || u.order === 'carry') return { err: 'This line can’t go in right now' }; if (u.raid) return { err: u.name + ' is already in there' }; if (u.nerve < 0.34) return { err: u.name + ' is worn out. Send it back to rest and take another line' }; if (!u.formed && !u.ch) return { err: 'Wait until the line stands' }; const b = this.blocAt(x, y); if (b) { x = b.x; y = b.y; }
    const A = u.ch ? u.ch.A : u.A, B = u.ch ? u.ch.B : u.B, cx = (u.A[0] + u.B[0]) / 2, cy = (u.A[1] + u.B[1]) / 2, d = hyp(x - cx, y - cy); if (d > 55) return { err: 'Too far away for ' + u.name + '. Take a line that is closer' };
    const T = this.units.filter(q => this.ready(q) && hyp(q.x - cx, q.y - cy) < 45).sort((p, q) => (q.host === u) - (p.host === u) || hyp(p.x - cx, p.y - cy) - hyp(q.x - cx, q.y - cy)).slice(0, 3); if (!T.length) return { err: 'No arrest team is ready near this line' };
    const r = u.raid = { u, b, x, y, ph: 0, t: 0, A: A.slice(), B: B.slice(), nx: u.nx, ny: u.ny, cx, cy, dx: u.nx, dy: u.ny, w: hyp(u.B[0] - u.A[0], u.B[1] - u.A[1]) / 2, trail: [], T, f: C.field([[x, y]], 8), got: 0, prey: [] }; u.ch = null; r.sq = u.sq; u.sq = false; u.gap = 0; u.order = 'raid'; this.sfx('scream', cx, cy); u.formed = true; u.stam = Math.max(0, u.stam - 0.1);
    { const L = Math.min(r.w, WIDE); u.A = [cx - r.dy * -L, cy + r.dx * -L]; u.B = [cx - r.dy * L, cy + r.dx * L]; this.slots(u); } T.forEach((q, k) => { q.order = 'raid'; q.raid = r; q.rk = k; }); this.sfx('charge', cx, cy); return { units: [u] };
  },
  dRaid(u, dt) {
    const C = this.crowd, r = u.raid; r.t += dt; const b = r.b; if (b && r.ph < 2 && /form|go|hit|fade/.test(b.st) && b.men.length) { r.x = b.x; r.y = b.y; r.f.goals[0] = [r.x, r.y]; }
    if (r.ph < 2 && u.nerve < 0.22) { r.ph = 2; this.say(u.name + ' is being surrounded and pulls back', r.cx, r.cy, { lv: 3 }); }
    if (r.ph === 0) {
      const ex = r.x - r.cx, ey = r.y - r.cy, d = hyp(ex, ey); let wx = ex / (d || 1), wy = ey / (d || 1); if (!C.sees(r.cx, r.cy, r.x, r.y)) { C.way(r.f, r.cx, r.cy); if (C.ox || C.oy) { wx = C.ox; wy = C.oy; } } const k = Math.min(1, dt * 2.2), h = hyp(r.dx + (wx - r.dx) * k, r.dy + (wy - r.dy) * k) || 1; r.dx = (r.dx + (wx - r.dx) * k) / h; r.dy = (r.dy + (wy - r.dy) * k) / h; r.w += (Math.min(r.w, WIDE) - r.w) * Math.min(1, dt * 1.5);
      const v = 2.5 * clamp(1.5 - u.ratio * 0.55, 0.35, 1), X = r.cx + r.dx * v * dt, Y = r.cy + r.dy * v * dt; if (this.city.at(X + r.dx, Y + r.dy)) { r.cx = X; r.cy = Y; } else { C.way(r.f, r.cx, r.cy); r.cx += C.ox * v * dt; r.cy += C.oy * v * dt; } const l = r.trail[r.trail.length - 1]; if (!l || hyp(l[0] - r.cx, l[1] - r.cy) > 0.7) r.trail.push([r.cx, r.cy, r.dx, r.dy]);
      this.part(r, dt); if (d < 5.5 || r.t > 32) { r.ph = 1; r.t1 = 0; this.pickPrey(r); this.sfx('roar', r.cx, r.cy, 0.5); }
    } else if (r.ph === 1) { r.t1 += dt; this.part(r, dt); if (r.t1 > 8 || !r.prey.some(p => !p.got && !p.lost)) r.ph = 2; }
    else { // backwards, facing the crowd, the way they came
      r.back = (r.back || 0) + dt; let left = 2.1 * dt; while (left > 0 && r.trail.length) { const l = r.trail[r.trail.length - 1], d = hyp(l[0] - r.cx, l[1] - r.cy); if (d <= left) { r.cx = l[0]; r.cy = l[1]; r.dx = l[2]; r.dy = l[3]; r.trail.pop(); left -= d; } else { r.cx += (l[0] - r.cx) / d * left; r.cy += (l[1] - r.cy) / d * left; left = 0; } } if (!r.trail.length) { this.endRaid(u, false); return; }
    }
    // the more of them still fight, the more dangerous it is in there
    if (b) { let k = 0; for (const m of b.men) if (C.st[m] !== S.DOWN && C.st[m] !== S.HELD && hyp(C.x[m] - r.cx, C.y[m] - r.cy) < 11) k++; u.nerve = clamp(u.nerve - k * 0.00055 * dt, 0, 1); if (R() < k * 0.0012 * dt) { const m = u.men[R() * u.men.length | 0]; if (C.st[m] !== S.DOWN) { C.fall(m, 12, 2); this.hurtP++; } } }
    u.nx = r.dx; u.ny = r.dy; u.A = [r.cx + r.dy * r.w, r.cy - r.dx * r.w]; u.B = [r.cx - r.dy * r.w, r.cy + r.dx * r.w];
  },
  // calm people get out of the way to both sides, angry ones are pushed
  part(r, dt) { const C = this.crowd; C.near2(r.cx + r.dx * 2.6, r.cy + r.dy * 2.6, 6, a => { if (C.kind[a] || C.st[a] === S.HELD || C.st[a] === S.DOWN) return; const ex = C.x[a] - r.cx, ey = C.y[a] - r.cy, s = -r.dy * ex + r.dx * ey, k = s >= 0 ? 1 : -1, calm = C.anger[a] < 0.55 && !C.bl[a]; const v = (calm ? 6 : 2.5) * dt; C.vx[a] += (-r.dy * k + r.dx * 0.25) * v; C.vy[a] += (r.dx * k + r.dy * 0.25) * v; C.fear[a] = Math.min(1, C.fear[a] + (calm ? 0.1 : 0.05) * dt); if (calm && ex * r.dx + ey * r.dy < 2.8) C.slip[a] = Math.max(C.slip[a], 14); }); },
  pickPrey(r) {
    const C = this.crowd, L = []; C.near2(r.x, r.y, 12, a => { if (C.kind[a] || C.st[a] === S.HELD || C.role[a] === 2) return; const want = r.b ? C.bl[a] === r.b.id : C.bl[a] > 0 || C.role[a] === 1 && C.anger[a] > 0.3 || C.anger[a] > 0.64; if (want) L.push([hyp(C.x[a] - r.cx, C.y[a] - r.cy) - (C.st[a] === S.DOWN ? 4 : 0) - (C.soak[a] > 0.5 ? 2 : 0), a]); }); L.sort((p, q) => p[0] - q[0]);
    const men = []; for (let k = 0; k < 7; k++) for (const q of r.T) if (q.men[k] !== undefined && C.st[q.men[k]] !== S.DOWN) men.push([q, q.men[k]]); const n = Math.min(6, L.length, r.T.length * 3, men.length >> 1); for (let k = 0; k < n; k++) { const i = L[k][1]; C.mark[i] = 1; r.prey.push({ i, q: men[k][0], m: men[k][1], m2: men[k + n][1], got: false, lost: false }); }
  },
  dRaidTeam(q, dt) { const C = this.crowd, r = q.raid, u = r.u, rows = u.slot.reduce((a, s) => Math.max(a, s[1]), 0), back = rows * 0.85 + 1.9 + q.rk * 1.7, f = Math.atan2(r.dy, r.dx), n = q.men.length; q.men.forEach((m, k) => { const p = r.prey.find(p => (p.m === m || p.m2 === m) && !p.got && !p.lost); if (p && r.ph === 1) { const x = C.x[p.i], y = C.y[p.i]; if (!C.on[p.i] || C.st[p.i] === S.HELD) { p.lost = true; return; } const d = this.go(m, x, y, null, 4.7, Math.atan2(y - C.y[m], x - C.x[m]), PT.grab, dt); if (d < 1.35 && C.st[m] !== S.DOWN) { p.got = true; r.got++; p.m = m; C.st[p.i] = S.HELD; C.ref[p.i] = m; C.item[p.i] = 0; this.sfx('grab', x, y); C.feel(x, y, 9, 0.02, 0.12, 0.01); if (C.role[p.i] !== 1 && C.anger[p.i] < 0.55) this.unfair(1.6); } return; } const has = r.prey.some(p => p.got && p.m === m), s = (k - (n - 1) / 2) * 1.05; this.go(m, r.cx - r.dx * back - r.dy * s, r.cy - r.dy * back + r.dx * s, null, 4.2, f, has ? PT.holdr : PT.mini, dt); }); },
  endRaid(u, broke) {
    const C = this.crowd, r = u.raid; if (!r) return; u.raid = null; C.drop(r.f); let n = 0; for (const p of r.prey) if (!p.got && C.on[p.i]) C.mark[p.i] = 0;
    for (const q of r.T) { q.raid = null; q.order = 'rest'; const L = r.prey.filter(p => p.got && p.q === q && C.on[p.i]); if (broke) { for (const p of L) { C.st[p.i] = S.FLEE; C.t[p.i] = 5; C.mark[p.i] = 0; } continue; } if (!L.length) continue; n += L.length; for (const p of L) this.booked(p.i, L.length > 1 || r.got > 1); if (q.men.length < 2 || !q.host) { for (const p of L) C.gone(p.i); continue; } const a = q.men[0], c = q.men[1]; q.men = q.men.slice(2); L.forEach((p, k) => { C.ref[p.i] = k % 2 ? c : a; }); q.esc.push({ i: L[0].i, m: [a, c], more: L.slice(1).map(p => p.i) }); }
    if (broke) return; u.A = r.A; u.B = r.B; u.nx = r.nx; u.ny = r.ny; u.order = 'hold'; if (r.sq) { u.sq = true; u.formed = false; } this.slots(u); const b = r.b; if (b && n >= 3) this.beaten(b); this.say(n ? `${u.name} is back with ${n} arrested` : u.name + ' is back. They got away', (u.A[0] + u.B[0]) / 2, (u.A[1] + u.B[1]) / 2, { lv: 1 });
  },
  // an attack that was broken counts for good: twice and the group is finished
  beaten(b) {
    if (b.st === 'over' || this.t - (b.beatT ?? -99) < 14) return; b.beatT = this.t; b.hits = (b.hits || 0) + 1; const C = this.crowd; b.men = b.men.filter(m => C.on[m] && C.bl[m] === b.id && C.st[m] !== S.HELD); if (b.hits < 2 && b.men.length >= 10) { if (b.st === 'form' || b.st === 'go' || b.st === 'hit') this.fade(b, b.x, b.y); return; }
    for (const m of b.men) this.giveUp(m); b.men = []; b.st = 'over'; b.done = 1; this.trust = Math.min(100, this.trust + 4); this.say('The group in black has been broken up', b.x, b.y, { lv: 1 }); this.sfx('cheer', b.x, b.y, 0.4);
  },
  // one of them has had enough: he runs and goes home, still in black
  giveUp(m) { const C = this.crowd; C.bl[m] = 0; C.role[m] = 0; C.anger[m] = 0.12; C.brave[m] = 0.2; C.fear[m] = 0.85; C.grudge[m] = 0; C.soak[m] = 0; C.hold[m] = 0; if (C.st[m] !== S.DOWN && C.st[m] !== S.HELD) C.st[m] = S.HOME; },
  // water on one person for one step
  soaked(m, k, dt) { const C = this.crowd; C.soak[m] += k * dt; if (C.soak[m] < SOAK * (0.65 + 0.9 * C.tp[m])) return; if (C.bl[m]) this.giveUp(m); else if (C.anger[m] > 0.5) { C.anger[m] = 0.2; C.fear[m] = 0.8; C.soak[m] = 0; if (C.st[m] !== S.DOWN) C.st[m] = S.HOME; } },
  // nobody likes to stand next to people who throw bottles
  avoid(b, dt) { const C = this.crowd, r = Math.sqrt(b.men.length) * 0.62 + 7; C.near2(b.x, b.y, r, a => { if (C.kind[a] || C.bl[a] || C.anger[a] > 0.62 || C.press[a] > 1.3 || C.st[a] !== S.GROUP && C.st[a] !== S.MILL && C.st[a] !== S.WATCH) return; const ex = C.x[a] - b.x, ey = C.y[a] - b.y, d = hyp(ex, ey) || 1, k = (1 - d / r) * 7 * dt + 1.2 * dt; C.vx[a] += ex / d * k; C.vy[a] += ey / d * k; }); },
};
void K; void mix;
