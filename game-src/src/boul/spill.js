// Boulevard: a crowd in front of a line behaves like water. It fills the whole line, a few brave ones look for an open end, others follow
// whoever gets through, small groups walk around the block, and angry people push in waves.
// What somebody is doing (C.gm): 0 nothing special, 1 has a place along the line, 2 looks for an opening, 3 goes through one
import { S } from './crowd.js';
import { clamp } from './solid.js';
const hyp = Math.hypot, R = Math.random, rnd = (a, b) => a + R() * (b - a), BIN = 3, DEEP = 40, SCOUTS = 18;
const plain = u => u.k === 'line' && u.formed && u.A && !u.sq && !u.ring && !u.raid && u.order !== 'rest' && u.order !== 'carry' && u.order !== 'raid';
export const SPILL = {
  // does the straight way from a to b run into a line, a barrier or a barricade?
  crosses(ax, ay, bx, by, pad = 0.4) { for (const L of this.wl) { const s0 = (ax - L.x) * L.nx + (ay - L.y) * L.ny, s1 = (bx - L.x) * L.nx + (by - L.y) * L.ny; if (s0 * s1 > 0) continue; const k = s0 / (s0 - s1 || 1), X = ax + (bx - ax) * k, Y = ay + (by - ay) * k, t = (X - L.x) * L.dx + (Y - L.y) * L.dy; if (t > -pad && t < L.l + pad) return true; } return false; },
  // the end e (-1 or 1) of a line: can people walk past it? The point before it and the point behind it, or null
  openEnd(q, e) {
    const C = this.crowd, P = (o, s) => { const t = e < 0 ? -o : q.l + o; return [q.x + q.dx * t + q.nx * s, q.y + q.dy * t + q.ny * s]; }; for (const s of [2.2, 0, -2.6]) for (const o of [1.6, 3.4, 4.6]) { const [x, y] = P(o, s); if (!this.city.at(x, y)) return null; }
    /* nobody walks past an officer who only has to reach out */ const a = P(3.6, 2.4), b = P(3.6, -4); if (!this.city.at(...b) || this.crosses(...a, ...b, 0.9)) return null; let cop = 0; C.near2(...P(3.4, -1), 3.6, i => { if (C.kind[i] && C.st[i] !== S.DOWN) { const t = (C.x[i] - q.x) * q.dx + (C.y[i] - q.y) * q.dy; if (t < -0.7 || t > q.l + 0.7) cop++; } }); return cop > 2 ? null : [a, b];
  },
  // the way from here to a goal around everything that is closed, as a list of points. null: there is none
  trace(x, y, goal, max = 150) {
    const C = this.crowd, f = C.field([goal], 0), P = [[x, y]]; let ok = false, ax = x, ay = y; for (let k = 0; k < max; k++) { const d = C.way(f, ax, ay); if (d > 1e8) break; if (d < 3 || (!C.ox && !C.oy)) { ok = d < 5; break; } let bx = ax + C.ox * 2, by = ay + C.oy * 2; if (!this.city.at(bx, by)) { bx = ax + Math.sign(Math.round(C.ox * 1.3)) * 2; by = ay + Math.sign(Math.round(C.oy * 1.3)) * 2; if (!this.city.at(bx, by)) break; } if (this.crosses(ax, ay, bx, by, 1)) break; ax = bx; ay = by; if (k % 4 === 3) P.push([ax, ay]); } C.drop(f); if (!ok) return null; P.push(goal); return P;
  },
  // some people become a group of their own, on a way of their own
  party(from, ids, route, o = {}) {
    const C = this.crowd, g = C.group(Object.assign({ n: 0, name: from ? from.name : 'Some of them', chant: 0, mood: from ? from.mood : 0.3, width: 4.5, speed: 1.35, party: 1, stay: from && from.stay || 60, route }, o)); g.size = ids.length; g.alive = ids.length; g.goal = route[route.length - 1]; if (from) { if (from.spread) g.spread = 8; g.turns = 3; } const [ax, ay] = route[Math.min(1, route.length - 1)]; ids.sort((a, b) => hyp(C.x[a] - ax, C.y[a] - ay) - hyp(C.x[b] - ax, C.y[b] - ay)); ids.forEach((i, k) => { C.grp[i] = g.id; C.off[i] = k * 0.5; C.lat[i] = rnd(-2, 2); C.gm[i] = 0; }); g.s = 2; return g;
  },
  held(g) { return g && !g.sit && !g.box && (g.state === 'march' ? g.blockT > 1.5 : g.state === 'stay' && g.goal && hyp(g.goal[0] - g.route[g.route.length - 1][0], g.goal[1] - g.route[g.route.length - 1][1]) > 7); },
  // ---------- twice a second ----------
  dSpill(dt) {
    if (this.sly === undefined) this.sly = this.spec.sly ?? 1; this.waves(dt); if ((this.spT = (this.spT ?? 0) - dt) > 0) return; this.spT = 0.5; const C = this.crowd, Q = []; for (const g of C.groups) { if (g.state === 'march' && g.blockT < 1) g.goal = g.route[g.route.length - 1]; g.held = this.held(g); }
    this.units.forEach((u, k) => { if (!plain(u)) return; const A = u.A, B = u.B, l = hyp(B[0] - A[0], B[1] - A[1]) || 1, n = Math.max(1, Math.round(l / BIN)); Q.push({ u, k, x: A[0], y: A[1], dx: (B[0] - A[0]) / l, dy: (B[1] - A[1]) / l, nx: u.nx, ny: u.ny, l, n, who: [], rio: 0, ang: 0 }); });
    const F = this.fronts(Q), of = new Map(); for (const q of Q) of.set(q.k, q); const same = (i, b) => { const q = of.get(C.gu[i]); return q && q.f === b.f; }; let sc = 0; for (let i = 0; i < C.n; i++) {
      if (!C.on[i] || C.kind[i]) continue; const st = C.st[i]; if (st !== S.GROUP && st !== S.RIOT || C.bl[i]) { C.gm[i] = 0; continue; } if (C.thru[i] > 0) C.thru[i] -= 0.5; if (C.gq[i] > 0) C.gq[i] -= 0.5; const x = C.x[i], y = C.y[i]; let b = null, bd = 1e9, bt = 0, bs = 0; for (const q of Q) { const rx = x - q.x, ry = y - q.y, s = rx * q.nx + ry * q.ny; if (s < 0.2 || s > DEEP) continue; const t = rx * q.dx + ry * q.dy, o = Math.max(0, -t, t - q.l); if (o > 24) continue; const d = s + o * 1.5; if (d < bd) { bd = d; b = q; bt = t; bs = s; } }
      if (!b) { if (C.gm[i] === 1 || C.gm[i] === 2) C.gm[i] = 0; continue; } const g = C.groups[C.grp[i]], riot = st === S.RIOT, ok = riot || g && g.held; if (C.gm[i] === 1 && (!ok || !same(i, b))) C.gm[i] = 0; if (C.gm[i] === 2) { if (!ok || !same(i, b) || C.gq[i] <= 0) { C.gm[i] = 0; C.gq[i] = 20; } else { sc++; b.f.sc = (b.f.sc || 0) + 1; } }
      if (!ok || C.thru[i] > 0) continue; const j = C.gm[i] === 1 ? this.binOf(of.get(C.gu[i]), C.gt[i]) : this.binOf(b, bt); b.f.b[j].c++; b.f.who.push(i, j, bs, bt < -2 || bt > b.l + 2 ? 1 : 0); if (riot && bs < 24) { b.rio++; b.ang += C.anger[i]; } b.who.push(i, bt, bs);
    }
    for (const f of F) { this.fill(f); if (sc < SCOUTS && (f.sc || 0) < 2 + f.q.length && f.who.length > 48 && R() < this.sly) sc += this.scout(f); } for (const q of Q) { this.fright(q); const h = this.gaps(q); if (h) this.stream(q, h); this.mood1(q); }
    if ((this.arT = (this.arT ?? 20) - 0.5) <= 0) { this.arT = 4; this.around(); }
  },
  // lines that stand side by side are one front. Its bins lie next to each other, whichever line they belong to
  fronts(Q) {
    const F = [], ends = q => [[q.x, q.y], [q.x + q.dx * q.l, q.y + q.dy * q.l]]; for (const q of Q) { if (q.f) continue; const f = q.f = { q: [q], b: [], N: 0, who: [] }; F.push(f); for (let k = 0; k < f.q.length; k++) for (const o of Q) if (!o.f && f.q[k].nx * o.nx + f.q[k].ny * o.ny > 0.5 && ends(f.q[k]).some(a => ends(o).some(b => hyp(a[0] - b[0], a[1] - b[1]) < 4.5))) { o.f = f; f.q.push(o); } }
    for (const f of F) { const d = f.q[0]; for (const q of f.q) { q.rev = q.dx * d.dx + q.dy * d.dy < 0; q.o = (q.x + q.dx * q.l / 2) * d.dx + (q.y + q.dy * q.l / 2) * d.dy; } f.q.sort((a, b) => a.o - b.o); for (const q of f.q) { q.at = f.b.length; for (let k = 0; k < q.n; k++) { f.b.push({ q, k: q.rev ? q.n - 1 - k : k, c: 0, ok: 0 }); } } for (const b of f.b) { const t = Math.min(b.q.l - 0.5, (b.k + 0.5) * BIN); b.ok = this.city.at(b.q.x + b.q.dx * t + b.q.nx * 3, b.q.y + b.q.dy * t + b.q.ny * 3) ? 1 : 0; } const a = f.q[0], z = f.q[f.q.length - 1]; f.e = [[a, a.rev ? 1 : 0], [z, z.rev ? 0 : 1]]; } return F;
  },
  binOf(q, t) { const k = clamp(t / BIN | 0, 0, q.n - 1); return q.at + (q.rev ? q.n - 1 - k : k); },
  // everybody before a front takes a place along it: where it is emptier than here
  fill(f) {
    const C = this.crowd, W = f.who, N = W.length / 4, B = f.b; if (N < 8) return; let v = 0; for (const b of B) v += b.ok; if (!v) return;
    const want = Math.max(3, N / v), deep = N / (v * BIN * 0.9), n = B.length; let left = 90; for (let e = 0, r = R() * N | 0; e < N && left > 0; e++) {
      const p = (r + e) % N * 4, i = W[p], k = W[p + 1], s = W[p + 2]; if (C.gm[i] > 1 || C.role[i] === 2 && R() < 0.8 || R() < 0.6) continue; const riot = C.st[i] === S.RIOT, D = riot ? 7 : 1.5 + (9 - C.anger[i] * 6) * 0.95, far = !riot && s > D + deep + 5; let j = k; if (B[k].c > want * 1.15 || W[p + 3]) { let bs = B[k].c - 1; for (let a = Math.max(0, k - 9); a <= Math.min(n - 1, k + 9); a++) { if (!B[a].ok) continue; const m = B[a].c + Math.abs(a - k) * want * 0.05 + R() * want * 0.2; if (m < bs) { bs = m; j = a; } } } if (j === k && !(far && !C.gm[i])) continue;
      left--; const q = B[j].q, T = clamp((B[j].k + R()) * BIN, 0.5, q.l - 0.5), z = D + R() * deep, X = q.x + q.dx * T + q.nx * z, Y = q.y + q.dy * T + q.ny * z; if (!this.city.at(X, Y) || !C.sees(C.x[i], C.y[i], X, Y)) continue; B[k].c--; B[j].c++; C.gm[i] = 1; C.gu[i] = q.k; C.gt[i] = T; C.gx[i] = X; C.gy[i] = Y;
    }
  },
  // a charge frightens more people than those it touches
  fright(q) { const u = q.u, C = this.crowd; if (!u.ch || u.ch.ph !== 0) return; for (let p = 0; p < q.who.length; p += 3) { const s = q.who[p + 2], i = q.who[p]; if (s < 15) C.fear[i] = Math.min(1, C.fear[i] + 0.2 * (1 - s / 16) * (1.25 - C.brave[i])); } },
  // which ends of this line are open, and do they know it?
  gaps(q) {
    const C = this.crowd, u = q.u, H = u.hole || (u.hole = [null, null]); let b = null; for (const e of [0, 1]) { const o = u.order === 'move' ? null : this.openEnd(q, e ? 1 : -1), h = H[e]; if (!o) { H[e] = null; continue; } if (!h) { H[e] = { a: o[0], b: o[1], known: 0, n: 0, g: null }; continue; } h.a = o[0]; h.b = o[1]; /* whoever stands right next to it sees it for himself */ if (h.known <= 0) C.near2(h.a[0], h.a[1], 6, i => { if (h.known <= 0 && !C.kind[i] && C.role[i] !== 2 && R() < 0.06 && (C.st[i] === S.RIOT || C.st[i] === S.GROUP && C.groups[C.grp[i]] && C.groups[C.grp[i]].held)) { C.gm[i] = 2; C.gu[i] = q.k; C.gt[i] = e; this.looks(i); } }); if (h.known > 0) { h.known -= 0.5; if (!b || h.n > b.n) b = h; } } return b;
  },
  scout(f) {
    const C = this.crowd, W = f.who, n = f.b.length; for (let k = 0; k < 12; k++) { const p = (R() * W.length / 4 | 0) * 4, i = W[p]; if (C.gm[i] > 1 || C.gq[i] > 0 || C.role[i] === 2 || W[p + 2] > 20 || C.anger[i] < 0.16 || C.brave[i] < 0.5 && C.role[i] !== 1) continue; const [q, e] = f.e[W[p + 1] < n * rnd(0.3, 0.7) ? 0 : 1]; C.gm[i] = 2; C.gu[i] = q.k; C.gt[i] = e; C.gq[i] = 8 + n * BIN * 0.8; this.aim(q, i, e); return 1; } return 0;
  },
  aim(q, i, e) { const C = this.crowd; for (const z of [5, 3.5, 7]) for (const o of [0.5, -2, -5]) { const t = e ? q.l + o : -o, X = q.x + q.dx * t + q.nx * z, Y = q.y + q.dy * t + q.ny * z; if (this.city.at(X, Y)) { C.gx[i] = X; C.gy[i] = Y; return; } } C.gm[i] = 0; },
  // he has come to the end of the line and looks
  looks(i) {
    const C = this.crowd, u = this.units[C.gu[i]], e = C.gt[i]; if (!u || !plain(u)) { C.gm[i] = 0; return; } const h = u.hole && u.hole[e]; if (h) { if (!h.known) this.say('They found the open end of ' + (u.name || 'a line'), h.a[0], h.a[1], { lv: 2, key: 'hole' + C.gu[i] }); h.known = 14; C.hail[i] = 45; this.enter(i, h); C.near2(C.x[i], C.y[i], 9, a => { if (!C.kind[a] && C.st[a] === S.RIOT && R() < 0.4) C.hail[a] = 30; }); return; }
    if (u.nerve < 0.35 || u.stam < 0.25) { /* they look tired here */ C.hail[i] = 45; if (u.wv) u.wv.t = Math.min(u.wv.t, 2); } C.gm[i] = 0; C.gq[i] = rnd(18, 40);
  },
  enter(i, h) { const C = this.crowd; C.gm[i] = 3; C.gt[i] = 0; C.gq[i] = 12; C.gx[i] = h.a[0]; C.gy[i] = h.a[1]; C.hol.set(i, h); },
  stream(q, h) { const C = this.crowd, r = Math.min(24, 12 + h.n * 0.6); if (R() > 0.35 + 0.65 * this.sly) return; let k = 1 + Math.min(this.sly > 0.8 ? 3 : 1, h.n / 8 | 0), tries = 0; C.near2(h.a[0], h.a[1], r, i => { if (k <= 0 || tries > 40 || C.kind[i] || C.gm[i] === 3 || C.thru[i] > 0 || C.role[i] === 2 || C.bl[i]) return; const st = C.st[i]; if (st !== S.GROUP && st !== S.RIOT) return; const g = C.groups[C.grp[i]]; if (st === S.GROUP && !(g && g.held)) return; tries++; const s = (C.x[i] - q.x) * q.nx + (C.y[i] - q.y) * q.ny; if (s < 0 || C.fear[i] > 0.4 || R() > 0.15 + C.anger[i] * 0.8 + h.n * 0.02) return; if (!C.sees(C.x[i], C.y[i], h.a[0], h.a[1])) return; k--; h.known = Math.max(h.known, 8); this.enter(i, h); }); },
  // one more is behind the line: they go on together
  passed(i) {
    const C = this.crowd, h = C.hol.get(i); C.hol.delete(i); C.gm[i] = 0; C.thru[i] = 28; if (!h) return; h.n++; let g = h.g; if (!g || g.state !== 'march' || g.s > 45) { const o = C.groups[C.grp[i]], goal = o && !o.sit && o.goal; const P = goal && this.trace(C.x[i], C.y[i], goal) || [[C.x[i], C.y[i]], [C.x[i] + (h.b[0] - h.a[0]) * 2.4, C.y[i] + (h.b[1] - h.a[1]) * 2.4]]; if (P.length < 2 || !this.city.at(...P[P.length - 1])) return; g = h.g = this.party(o, [i], P, { speed: 1.7, name: 'Those who got through' }); return; } C.grp[i] = g.id; C.off[i] = g.s; C.lat[i] = rnd(-2, 2); g.size++;
  },
  // ---------- small groups walk around the block ----------
  around() {
    const C = this.crowd; let live = 0; for (const g of C.groups) if (g.party && g.state === 'march') live++; if (live > 5) return; for (const g of C.groups) { if (!g.held || g.party || g.alive < 40 || (g.arN || 0) > 2 * this.sly || !g.goal || this.t < (g.arT ?? (g.arT = this.t + rnd(6, 16) / this.sly))) continue; g.arT = this.t + rnd(25, 50); const L = []; for (let i = 0; i < C.n; i++) if (C.on[i] && !C.kind[i] && C.grp[i] === g.id && C.st[i] === S.GROUP && C.role[i] !== 2 && C.gm[i] < 2) L.push(i); if (L.length < 30) continue; let s = L[0], bs = -1; for (let k = 0; k < 25; k++) { const i = L[R() * L.length | 0], v = C.anger[i] + C.brave[i] * 0.5 + C.off[i] / (g.len || 1) * 0.5; if (v > bs) { bs = v; s = i; } }
      const P = this.trace(C.x[s], C.y[s], g.goal); if (!P) continue; const n = Math.round(Math.min(rnd(8, 25), L.length * 0.22)), ids = L.filter(i => hyp(C.x[i] - C.x[s], C.y[i] - C.y[s]) < 9).sort((a, b) => hyp(C.x[a] - C.x[s], C.y[a] - C.y[s]) - hyp(C.x[b] - C.x[s], C.y[b] - C.y[s])).slice(0, n); if (ids.length < 6) continue; g.arN = (g.arN || 0) + 1; this.party(g, ids, P, { name: 'A small group' }); this.say('A small group breaks off and looks for another way', C.x[s], C.y[s], { lv: 1, key: 'around' + g.id }); return; }
  },
  // ---------- pushing in waves: a few steps back, arms up, then all together ----------
  mood1(q) { const u = q.u, w = u.wv || (u.wv = { ph: 0, t: rnd(12, 26) }), men = Math.max(1, u.men.length); w.sure = q.rio / (men * 2); w.hot = q.rio ? q.ang / q.rio : 0; w.n = q.rio; },
  waves(dt) {
    const C = this.crowd; for (const u of this.units) { const w = u.wv; if (!w) continue; if (!plain(u) || u.order === 'charge') { w.ph = 0; w.t = Math.max(w.t, 12); continue; } if (w.ph === 0) { if (w.n < 14 || w.hot < 0.55 || w.sure < 0.5) continue; w.t -= dt * (0.4 + 0.6 * this.sly) * clamp(0.5 + w.sure * 0.6, 0.6, 1.8); if (w.t > 0) continue; w.ph = 1; w.t = 3.2; } else if ((w.t -= dt) <= 0) { if (w.ph === 1) { w.ph = 2; w.t = 1.6; C.near2(u.x + u.nx * 11, u.y + u.ny * 11, Math.min(24, hyp(u.B[0] - u.A[0], u.B[1] - u.A[1]) / 2 + 8), i => { if (!C.kind[i] && C.st[i] === S.RIOT && R() < 0.7) C.hail[i] = 24; }); } else if (w.ph === 2) { w.ph = 3; w.t = 6; u.rush = Math.max(u.rush || 0, 6); this.say('They run at ' + (u.name || 'the line') + ' together', u.x, u.y, { lv: 2, key: 'wave' }); this.sfx('cheer', u.x + u.nx * 8, u.y + u.ny * 8); } else { w.ph = 0; w.t = rnd(20, 38); } } }
  },
};
