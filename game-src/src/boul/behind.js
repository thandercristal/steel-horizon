// Boulevard: nobody stays behind a line. In a charge only the front row runs, the others keep the place closed. Whoever gets past anyway
// is taken by the line's own arrest team, and somebody who sees that he is alone behind the police goes back.
import { S, K } from './crowd.js';
import { clamp } from './solid.js';
const hyp = Math.hypot, R = Math.random;
export const BEHIND = {
  // who of the men stays on the drawn line while the others charge
  stays(u, k) { if (!u.ch || !u.slot[k]) return false; if (u.rows1 !== u.slot) { u.rows1 = u.slot; u.oneRow = !u.slot.some(q => q[1] > 0); } return u.oneRow ? k % 3 === 1 : u.slot[k][1] > 0; },
  // is he on the wrong side? the line that looks after him, or null
  behind(i) {
    const C = this.crowd, x = C.x[i], y = C.y[i]; let b = null, bd = 1e9; for (const u of this.units) {
      if (u.k !== 'line' || !u.formed || !u.A || u.sq || u.ring || u.raid || u.order === 'rest' || u.order === 'carry' || u.order === 'raid') continue; const A = u.ch ? u.ch.A : u.A, B = u.ch ? u.ch.B : u.B, L = hyp(B[0] - A[0], B[1] - A[1]) || 1, dx = (B[0] - A[0]) / L, dy = (B[1] - A[1]) / L, s = (x - A[0]) * u.nx + (y - A[1]) * u.ny, t = (x - A[0]) * dx + (y - A[1]) * dy;
      let d = 1e9; if (s < -0.9 && s > -24 && t > -7 && t < L + 7) d = -s + Math.max(0, -t, t - L); else if (this.hill && this.hill(x, y) && u.ny > 0.7) d = hyp(clamp(t, 0, L) - t, s) + 6; if (d < bd && d < 48) { bd = d; b = u; }
    } return b;
  },
  // once a second
  dBehind() {
    const C = this.crowd, seen = new Map(); for (let i = 0; i < C.n; i++) {
      if (!C.on[i] || C.kind[i] || C.slip[i]) continue; const st = C.st[i]; if (st === S.HELD || st === S.DOWN || st === S.SIT) continue; if (st === S.HOME ? R() > 0.3 : C.anger[i] < 0.3 && st !== S.RIOT) continue; const u = this.behind(i); if (!u) continue;
      /* a whole crowd on that side is no longer somebody who got through */ let k = 0, cop = 0; C.near2(C.x[i], C.y[i], 7, a => { if (!C.kind[a]) { if (C.st[a] !== S.HELD) k++; } else if (C.kind[a] === K.POL) cop++; }); if (k > 14) continue;
      if (st === S.HOME) { C.slip[i] = 200; continue; }
      const hard = C.bl[i] > 0 || C.role[i] === 1 && C.brave[i] > 0.55; if (!hard && k < 8 && R() < (cop > 2 ? 0.3 : 0.16) * (1.25 - C.brave[i] * 0.6)) { /* he looks around: nobody is with him */ C.st[i] = S.HOME; C.anger[i] *= 0.6; C.fear[i] = Math.min(1, C.fear[i] + 0.25); C.slip[i] = 240; continue; }
      if (C.mark[i] === 1) continue; const T = u.team; if (!T || !this.ready(T) || C.anger[i] < 0.45) continue; const s = (hard ? 3 : 0) + C.anger[i] * 2 - hyp(C.x[i] - T.x, C.y[i] - T.y) * 0.05, o = seen.get(T); if (!o || s > o[0]) seen.set(T, [s, i]);
    }
    for (const [T, [, i]] of seen) this.sendTeam(T, i);
  },
  sendTeam(u, i) { const C = this.crowd; u.order = 'go'; u.prey = i; C.mark[i] = 1; u.t0 = this.t; if (u.f) C.drop(u.f); u.f = C.field([[C.x[i], C.y[i]]], 1.6); this.sfx('order', u.x, u.y); },
};
