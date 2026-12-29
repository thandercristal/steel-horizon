// Boulevard: the ways down to the highway in the campaign. Each one is open or closed: closed means that nobody gets through
// from any side, because lines, barriers, vans and buildings together fill the whole width. Looked at once a second.
import { W, H, CELL } from './city.js';
import { RAMPS } from './kaplan.js';
import { HW } from './telaviv.js';
import { S } from './crowd.js';
const GW = W / CELL | 0, GH = H / CELL | 0, S2 = [[285, 326], [285, 304], [300, 308], [368, 308], [377, 288], [392, 277]];
const near = (P, x, y, r) => { for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], dx = P[i][0] - a, dy = P[i][1] - b, l = dx * dx + dy * dy || 1, q = Math.max(0, Math.min(1, ((x - a) * dx + (y - b) * dy) / l)); if (Math.hypot(x - a - dx * q, y - b - dy * q) < r) return true; } return false; };
// everybody who is on the lanes now, looked at twice a second
export function onRoad(N) {
  const C = N.crowd, o = N.road1 || (N.road1 = { t: -9, L: [], x: 410, y: 100 }); if (Math.abs(N.t - o.t) < 0.5) return o; o.t = N.t; o.L.length = 0; const s = [[0, 0, 0], [0, 0, 0]];
  for (let i = 0; i < C.n; i++) { if (!C.on[i] || C.kind[i] || C.st[i] === S.HELD) continue; const x = C.x[i], y = C.y[i]; if (x < 386 || x > 435 || x > 403 && x < 418 || y > HW.by0 - 3 && y < HW.by1 + 3) continue; o.L.push(i); const q = s[x < 410 ? 0 : 1]; q[0]++; q[1] += x; q[2] += y; }
  const q = s[0][0] >= s[1][0] ? s[0] : s[1]; if (q[0]) { o.x = q[1] / q[0]; o.y = q[2] / q[0]; } return o;
}
export function drawRoad(N, a, { G, s, m, rgba, SHINE }) {
  const C = N.crowd, L = onRoad(N).L, d = Math.max(1.7, 9 * m), k = Math.ceil(L.length / 500); for (let j = 0; j < L.length; j += k) { const i = L[j]; if (!C.on[i] || C.st[i] === S.HELD) continue; const x = C.px[i] + (C.x[i] - C.px[i]) * a, y = C.py[i] + (C.y[i] - C.py[i]) * a; if (G.see(x, y, 3)) G.flat(s.ring, x, y, d, d, 0, rgba(1, 0.24, 0.16, 0.95), SHINE); }
}
export function ways(N) {
  const C = N.city, cell = (x, y) => (y / CELL | 0) * GW + (x / CELL | 0), four = ['NW', 'SW', 'NE', 'SE'];
  const area = f => { const g = new Uint8Array(GW * GH); for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) if (C.free[j * GW + i] && f((i + 0.5) * CELL, (j + 0.5) * CELL)) g[j * GW + i] = 1; return g; };
  const B = area((x, y) => x > 276 && y > 172 && y < 208 || four.some(k => near(RAMPS[k].P, x, y, 11)));
  const A = [ // where people can walk, where they come from. The big crowd stands in the west, later groups come from the east and the south
    { g: B, from: [[285, 190]] }, { g: B, from: [[285, 190], [457, 190]] },
    { g: area((x, y) => near(S2, x, y, 12)), from: [[285, 322]] }];
  const list = [['NW', 0, [394, 135], [376, 166]], ['SW', 0, [394, 250], [376, 218]], ['NE', 1, [426, 150], [444, 166]], ['SE', 1, [426, 230], [444, 218]], ['S2', 2, [392, 277], [335, 308]]].map(([k, a, to, at]) => ({ k, a, to, at, P: k === 'S2' ? S2.slice(1) : RAMPS[k].P, ok: false }));
  const seen = new Uint8Array(GW * GH), Q = new Int32Array(GW * GH);
  const hit = (s, x, y) => { const c = cell(x, y); for (const o of [0, -1, 1, -GW, GW]) if (s[c + o] === 1) return true; return false; };
  const look = () => { A.forEach((a, n) => {
    seen.fill(0); for (const w of N.wl) { if (w.gap > 1.5) continue; for (let s = -1.5; s <= w.l + 1.5; s += 0.5) { const x = w.x + w.dx * s, y = w.y + w.dy * s; if (x > 0 && y > 0 && x < W && y < H) seen[cell(x, y)] = 2; } }
    let h = 0, t = 0; const put = c => { if (a.g[c] && !seen[c]) { seen[c] = 1; Q[t++] = c; } }; for (const [x, y] of a.from) { const c = cell(x, y); for (const o of [0, -1, 1, -GW, GW]) put(c + o); }
    while (h < t) { const c = Q[h++], i = c % GW; if (i > 0) put(c - 1); if (i < GW - 1) put(c + 1); if (c >= GW) put(c - GW); if (c < GW * (GH - 1)) put(c + GW); }
    for (const l of list) if (l.a === n) l.ok = !hit(seen, ...l.to);
  }); };
  look(); return { list, look, hw: HW, bad: () => !!N.on1 && (N.on1[0] > 12 || N.on1[1] > 12) };
}
// the highway gets an outline, and arrows run down each way
export function drawWays(v, { G, s, m, t, chev, rgba, SHINE, H }) {
  const h = v.hw, bad = v.bad(), w = Math.max(0.35, 3 * m), c = bad ? rgba(1, 0.27, 0.2, 0.95) : rgba(1, 0.8, 0.32, 0.9), st = Math.max(5, 22 * m), k = Math.max(1.3, 8 * m), cw = Math.max(0.28, 3.4 * m);
  for (const [a, b] of [[1, h.by0 - 1], [h.by1 + 1, H - 1]]) { for (const x of [h.x0, h.x1]) G.line(x, a, 0, x, b, 0, w, s.white, c, SHINE); const y = a === 1 ? b : a; G.line(h.x0, y, 0, h.x1, y, 0, w, s.white, c, SHINE); }
  for (const l of v.list) { let d = (t * st * 0.5) % st; const col = l.ok ? rgba(0.36, 0.95, 0.5, 0.95) : rgba(1, 0.27, 0.2, 0.95); for (let i = 1; i < l.P.length; i++) { const [x0, y0] = l.P[i - 1], [x1, y1] = l.P[i], L = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / L, dy = (y1 - y0) / L; for (; d < L; d += st) { const x = x0 + dx * d, y = y0 + dy * d; if (!G.see(x, y, 4)) continue; chev(x, y, dx, dy, k, cw * 1.9, rgba(0.02, 0.03, 0.07, 0.5)); chev(x, y, dx, dy, k, cw * 1.15, col); } d -= L; } }
}
