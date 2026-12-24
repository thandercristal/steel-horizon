// The war: one fight after the other all over the map. Take a place together, get new orders, leave a few men behind, get on the trucks and drive to the next one in a convoy, to take it or to hold it.
// Saved after every fight, so you can stop at any time. Uses the conquest rules for places and strength, and the trucks for the driving.
import * as THREE from 'three';
import { active } from './squadai.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = (a, b) => a + Math.random() * (b - a), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const KEY = 'sh-war', STEP = 2.5, GAP = 14, FIGHT = 390, HOLD = 135, WAIT = 26, LONG = 70; // seconds: for an attack, for holding out, for getting on once the trucks stand there, and at the very most
export const savedWar = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && s.v === 1 ? s : null; } catch (e) { return null; } };
export const endWar = () => { try { localStorage.removeItem(KEY); } catch (e) { } };
const the = q => q.name.startsWith('The ') ? 'the ' + q.name.slice(4) : /farm|camp|ruin|bridge|Town|Hamlet|Quarry|houses|village|Outpost|Sawmill/.test(q.name) && !/^(Alpine)/.test(q.name) ? 'the ' + q.name.toLowerCase() : q.name, clock = s => Math.floor(Math.max(0, s) / 60) + ':' + String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0');

export class War {
  constructor(M, save) {
    this.M = M; M.war = this; this.cq = M.cq; this.round = 1; this.won = 0; this.n = 0; this.ph = 'none'; this.t = 0; this.op = null; this.prev = null; this.last = ''; this.conv = null; this.at = null; this.uiT = 0;
    if (save) { for (const q of this.cq.points) if (save.own[q.id] !== undefined) { q.owner = save.own[q.id]; q.p = q.owner === 0 ? 1 : q.owner === 1 ? -1 : 0; } this.cq.tickets = [...save.tickets]; this.round = save.round; this.won = save.won || 0; M.kills = save.kills || 0; this.last = save.last || ''; this.prev = this.cq.points.find(q => q.id === save.from) || null; this.cq.flags(); if (this.cq.line.make) this.cq.line.dirty = true; }
  }
  point(id) { return this.cq.points.find(q => q.id === id); }
  save() { const C = this.cq, M = this.M, S = Object.assign({}, M.setup); delete S.resume; S.type = 'war'; try { localStorage.setItem(KEY, JSON.stringify({ v: 1, own: Object.fromEntries(C.points.map(q => [q.id, q.owner])), tickets: C.tickets, round: this.round, won: this.won, kills: M.kills, last: this.last, from: this.prev && this.prev.id, op: { kind: this.op.kind, id: this.op.q.id }, cmap: S.cmap, setup: S })); } catch (e) { } }

  // ---------- what the commander wants next ----------
  choose() {
    const C = this.cq, from = this.prev ? this.prev.pos : C.base[0], T = C.points.filter(q => q.owner !== 0 && C.open(0, q)), H = C.points.filter(q => q.owner === 0 && C.open(1, q) && (q !== this.prev || C.held(0) === 1)); if (!T.length && !H.length) return null;
    const lostLast = this.last === 'failed', hold = H.length && (!T.length || lostLast || (this.last !== 'hold' && (this.takes || 0) >= 1 && (this.takes >= 2 || Math.random() < 0.5))), L = hold ? H : T; let b = L[0], bs = 1e9; for (const q of L) { const d = flat(q.pos, from), s = Math.abs(d - (this.M.half > 900 ? 700 : 380)) + (d < 200 ? 200 : 0) + rnd(0, 180); if (s < bs) { bs = s; b = q; } } return { kind: hold ? 'hold' : 'take', q: b };
  }
  order(op) {
    this.op = op; this.n++; if (op.kind === 'take' && op.q.owner !== 1) { op.q.owner = 1; op.q.p = -1; this.cq.flags(); } /* they are dug in there already */ op.n = this.n; op.from = this.prev; op.stay = false; op.raid = null; for (const s of this.M.squads) if (s.auto) { if (!(s.leave > this.M.time)) s.objT = 0; else s.objT = s.leave - this.M.time; s.took = false; s.wop = 0; if (s.team === 1 && !(s.leave > this.M.time)) { s.house = null; s.path = null; } }
  }
  // may this place change hands now? Only the one that is fought over, and the one you stayed behind to guard
  can(q) { return !!this.op && (this.ph === 'fight' || this.ph === 'convoy') && ((q === this.op.q && (this.ph === 'fight' || this.op.kind === 'take')) || q === this.op.raid); }
  front() { return this.op ? this.op.q.pos : null; }
  // new enemies do not come out of the place you are attacking
  shut(team, q) { return !!this.op && team === 1 && this.ph === 'fight' && q === this.op.q; }
  // where fresh men of ours come in: where the trucks let us out
  entry() { const p = this.at; if (!p || this.M.units.some(u => u.team === 1 && active(u) && flat(u.pos, p) < 60)) return null; return p; }
  // which place should this squad go for?
  target(sq) {
    const o = this.op, C = this.cq; if (!o) return null; if (sq.team === 0) { if (sq.guard && sq.guard.owner === 0 && sq.guard !== o.q) return sq.guard; sq.guard = null; return this.ph === 'load' || this.ph === 'secure' || this.ph === 'orders' ? (this.prev && this.prev.owner === 0 ? this.prev : o.q) : o.q; }
    if (sq.wop !== o.n) { sq.wop = o.n; const E = this.M.squads.filter(s => s.team === 1 && s.auto && s !== sq && s.wop === o.n), main = E.filter(s => s.wq === o.q).length; if (o.raid && !E.some(s => s.wq === o.raid)) sq.wq = o.raid; else if (main < Math.ceil((E.length + 1) * (o.kind === 'hold' ? 0.72 : 0.6)) || E.length < 2) sq.wq = o.q; else { const L = C.points.filter(q => q.owner === 1 && q !== o.q); sq.wq = L.length ? L[Math.floor(Math.random() * L.length)] : o.q; } } return sq.wq;
  }

  // ---------- the beginning: everybody already sits in the trucks ----------
  begin(save) {
    const M = this.M, C = this.cq, S = M.setup; let op = null; if (save && save.op) { const q = this.point(save.op.id); if (q && (save.op.kind === 'take' ? q.owner !== 0 && C.open(0, q) : q.owner === 0)) op = { kind: save.op.kind, q }; } this.order(op || this.choose()); this.save();
    const o = this.op, home = this.prev && this.prev.owner === 0 && this.prev !== o.q ? this.prev.pos : C.base[0]; this.origin = home; this.plan(home, true); const c = this.conv, at = c ? c.slots[1] || c.slots[0] : home; M.spawnPlayer(M.world.place(V(at.x + 4, 0, at.z))); for (let i = 0; i < M.alphaSize; i++) M.spawnUnit(0, V(at.x + rnd(-5, 5), 0, at.z + rnd(-5, 5)), 0.7);
    let n = S.friends - M.alphaSize; while (n > 0) { const k = Math.min(4, n); n -= k; M.spawnForce(0, k, M.world.place(V(at.x + rnd(-9, 9), 0, at.z + rnd(-9, 9)))); } this.enemies(S.enemies);
    if (!c) { this.arrive(); return; } this.load(); for (const v of c.list) if (v.job) { for (const s of v.job.sqs) for (const u of s.alive()) if (!u.ride) M.motor.mount(v, u); } const v = c.list.find(q => q.job && q.job.me); if (v) { v.job.sqs.push(M.friends); M.friends.lift = v.job; for (const u of M.friends.alive()) M.motor.mount(v, u); M.enterVehicle(v); M.rideAsk = 0; M.player.yaw = v.yaw; } this.go(true);
    M.game.ui.message(o.kind === 'take' ? `We are taking ${the(o.q)}` : `We are going to hold ${the(o.q)}`, 4);
  }
  // on a big map: a spot for enemies some way behind the place that is fought over, on their side, where nobody sees them
  stage(r0 = 260, r1 = 400) { const o = this.op, C = this.cq, M = this.M; if (!o) return null; const q = o.q, to = C.base[1], a0 = Math.atan2(to.x - q.x, to.z - q.z); for (let i = 0; i < 14; i++) { const a = a0 + rnd(-1.1, 1.1), r = rnd(r0, r1), p = V(q.x + Math.sin(a) * r, 0, q.z + Math.cos(a) * r); if (Math.abs(p.x) > M.half - 50 || Math.abs(p.z) > M.halfZ - 50 || C.points.some(k => k.owner === 0 && flat(k, p) < k.r + 90) || M.units.some(u => u.team === 0 && active(u) && flat(u.pos, p) < 160)) continue; M.world.place(p); if (C.hidden(1, p)) return p; } return null; }
  // both armies are where they are needed when the trucks arrive: squads far away that nobody sees take a short cut
  gather() {
    const M = this.M, o = this.op, P = M.player, C = this.cq; if (M.half <= 900) return; for (const s of M.squads) { if (!s.auto || s.lift || s.guard || s.leave > M.time) continue; const al = s.alive(); if (!al.length || al.some(u => u.ride)) continue; const c = s.centroid(V()), d = flat(c, o.q.pos); if (d < 430 || (active(P) && flat(P.pos, c) < 260) || (s.team === 1 && this.target(s) !== o.q) || M.units.some(u => u.team !== s.team && active(u) && flat(u.pos, c) < 150) || !C.hidden(1, c)) continue;
      let p; if (s.team === 1) p = o.kind === 'take' && o.q.owner === 1 && C.hidden(1, o.q.pos) ? M.world.place(V(o.q.x + rnd(-1, 1) * o.q.r * 0.8, 0, o.q.z + rnd(-1, 1) * o.q.r * 0.8)) : this.stage(); else p = this.at && C.hidden(0, this.at) && (!active(P) || flat(P.pos, this.at) > 220) ? M.world.place(V(this.at.x + rnd(-14, 14), 0, this.at.z + rnd(-14, 14))) : null; if (!p) continue;
      for (const u of al) { M.world.place(u.pos.set(p.x + rnd(-5, 5), 0, p.z + rnd(-5, 5))); u.pos.y = M.terrain.height(u.pos.x, u.pos.z); u.order = u.route = null; u.mv = null; if (u.cover) { u.cover.taken = null; u.cover = null; } } s.path = s.way = null; s.objT = 0; s.house = null; s.threat = null; const v = s.veh; if (v && !v.dead && !v.mine && v !== P.vehicle && C.hidden(1, v.pos)) { const N = M.vnav, q = N.pos(N.free(V(p.x + 12, 0, p.z + 6))); v.pos.set(q.x, 0, q.z); v.path = null; v.speed = 0; v.place(1); } }
  }
  enemies(n) { const M = this.M, C = this.cq, o = this.op, L = C.points.filter(q => q.owner === 1); let i = 0; while (n > 0) { const k = Math.min(4, n); n -= k; const q = o.kind === 'take' && i % 5 < 3 ? o.q : L.length ? L[i % L.length] : null; i++; const a = rnd(0, 6.283), r = q ? rnd(5, q.r) : 12, p = q ? q.pos : C.base[1]; M.spawnForce(1, k, M.world.place(V(p.x + Math.sin(a) * r, 0, p.z + Math.cos(a) * r))); } }

  // ---------- the convoy ----------
  // looks at all ways from a at once, a little in every picture, until it knows where trucks can really get to near the place, and takes the best spot to let everybody out
  *search(a, q) {
    const M = this.M, N = M.vnav, { n, nz, no, road } = N, g = this.sg || (this.sg = new Float32Array(n * nz)), from = this.sf || (this.sf = new Int32Array(n * nz)), H = []; g.fill(1e9); const push = (c, f) => { let k = H.length; H.push([f, c]); while (k) { const p = (k - 1) >> 1; if (H[p][0] <= f) break; H[k] = H[p]; k = p; } H[k] = [f, c]; }, pop = () => { const r = H[0], e = H.pop(), m = H.length; if (m) { let k = 0; for (;;) { let c = 2 * k + 1; if (c >= m) break; if (c + 1 < m && H[c + 1][0] < H[c][0]) c++; if (H[c][0] >= e[0]) break; H[k] = H[c]; k = c; } H[k] = e; } return r; };
    const want = new Map(), sd = M.map.side; for (const r of [70, 85, 100, 120, 140]) for (let i = 0; i < 24; i++) { const w = i / 24 * 6.283, x = q.x + Math.sin(w) * r, z = q.z + Math.cos(w) * r; if (Math.abs(x) > M.half - 45 || Math.abs(z) > M.halfZ - 45) continue; const c = N.at(x, z); if (no[c]) continue; const p = N.pos(c), own = M.cq.line.at(p.x, p.z); let s = (road[c] ? -40 : 0) + (own < 0 ? 40 - own * 70 : 0) + (sd && sd(p) !== sd(q) ? 90 : 0) + Math.abs(r - 105) * 0.5; for (const o of M.cq.points) if (o !== q && o.owner === 1 && flat(o, p) < o.r + 45) s += 150; want.set(c, s); }
    const s0 = N.free(a); g[s0] = 0; from[s0] = -1; push(s0, 0); let best = -1, bs = 1e9, k = 0;
    while (H.length) { const [f, c] = pop(); if (f > g[c]) continue; if (f * 1.35 > bs + 45) break; /* 1.35: a cell is 3 m, and a metre of driving counts not quite half */ if (want.has(c)) { const s = f * 1.35 + want.get(c); if (s < bs) { bs = s; best = c; } } if (++k % 3000 === 0) yield; const ci = c % n, cj = (c / n) | 0; for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) { if (!x && !y) continue; const m = (cj + y) * n + ci + x; if (no[m] || (x && y && (no[cj * n + ci + x] || no[(cj + y) * n + ci]))) continue; const e = Math.fround(f + (x && y ? 1.414 : 1) * (road[m] ? 1 : 1.7)); if (e >= g[m]) continue; g[m] = e; from[m] = c; push(m, e); } }
    if (best < 0) return null; const o = []; for (let c = best; c >= 0; c = from[c]) o.push(N.pos(c)); o.reverse(); const P = [o[0]]; for (let i = 0; i < o.length - 1;) { let j = Math.min(o.length - 1, i + 9); while (j > i + 1 && !N.clear(o[i], o[j])) j--; P.push(o[j]); i = j; } return { to: N.pos(best), R: this.points25(P) };
  }
  // starts from a spot beside you; from another one if that is a yard without a way out
  *tries(from, q) { for (const r of [16, 28, 42, 60]) { const w = yield* this.search(this.M.motor.near(from, r), q); if (w && w.R.length > 8) return w; } return null; }
  points25(P) { const R = [P[0]]; let left = STEP; for (let i = 1; i < P.length; i++) { let p = P[i - 1], d = flat(p, P[i]); while (d >= left) { const k = left / d; p = V(p.x + (P[i].x - p.x) * k, 0, p.z + (P[i].z - p.z) * k); R.push(p); d = flat(p, P[i]); left = STEP; } left -= d; } return R; }
  // a new way after you drove somewhere else
  route(a, b) { const N = this.M.vnav, P = []; let c = V(a.x, 0, a.z); for (let i = 0; i < 9; i++) { const l = N.path(c, b); if (!l || l.length < 2) break; for (const p of i ? l.slice(1) : l) P.push(p); const e = P[P.length - 1]; if (flat(e, b) < 7 || flat(e, c) < 4) break; c = e; } return P.length < 2 ? null : this.points25(P); }
  // who drives, where they line up, which way. now: put them there at once
  plan(from, now = false, then = null) {
    const M = this.M, o = this.op, X = M.motor; this.conv = null; this.at = null; if (!X || flat(from, o.q.pos) < 190) { this.at = X ? X.stop(o.q.pos, from, 0) : null; if (then) then(); return; }
    const g = this.tries(from, o.q); if (now) { let r; do r = g.next(); while (!r.done); this.line_up(from, r.value, true); } else this.finding = { g, from, then };
  }
  line_up(from, W, now) {
    const M = this.M, o = this.op, X = M.motor, R = W && W.R, to = W ? W.to : X.stop(o.q.pos, from, 0); if (!R || R.length * STEP < 110) { this.at = to; return; }
    const mine = M.vehicles.filter(v => v.mine && !v.dead), own = M.player.vehicle, T = X.trucks(0).filter(v => !v.riders.length), near = (l, p) => l.sort((x, y) => flat(x.pos, p) - flat(y.pos, p)); near(T, from); if (!T.length) { this.at = to; return; }
    const list = [mine.find(v => v.kind === 'apc'), ...T.slice(0, 3), mine.find(v => v.kind === 'humvee')].filter(Boolean); if (own && !own.jet && !list.includes(own)) list.push(own); const last = Math.min(R.length - 8, Math.round((list.length * GAP + 6) / STEP)), slots = list.map((v, i) => R[Math.max(1, last - Math.round(i * GAP / STEP))]); this.at = to; this.conv = { list, slots, R, to, crew: [], left: false, out: false };
    list.forEach((v, i) => { v.ci = R.indexOf(slots[i]); v.csT = 0; v.boss = null; v.hold = true; v.conv = this.conv; v.halt(); if (now) this.put(v, i); if (v.kind === 'truck') { v.job = { v, conv: true, me: i === (list[0].kind === 'truck' ? 0 : 1), ph: 'fetch', to, at: slots[i], t: 0, sqs: [], sq: null, hp: v.hp }; v.path = null; } });
  }
  // before leaving, yours line up too
  line(v) { const s = this.conv.slots[this.conv.list.indexOf(v)]; return v.there || !s ? null : { goal: s, pace: Math.min(9, 2 + flat(s, v.pos) * 0.35) }; }
  put(v, i) { const c = this.conv, k = v.ci, a = c.R[k], b = c.R[Math.min(c.R.length - 1, k + 2)]; v.pos.set(a.x, 0, a.z); v.yaw = Math.atan2(a.x - b.x, a.z - b.z); v.speed = 0; v.path = null; v.place(1); v.there = true; }
  // the squads that come along get their truck, one stays to guard the place
  load() {
    const M = this.M, c = this.conv, f = this.prev ? this.prev.pos : this.origin; const S = M.squads.filter(s => s.team === 0 && s.auto && !s.lift && s.alive().length > 1 && !s.alive().some(u => u.ride) && flat(s.centroid(V()), f) < 240).sort((a, b) => flat(a.centroid(V()), f) - flat(b.centroid(V()), f));
    if (this.prev && S.length > 1 && this.prev.owner === 0) { const g = S.pop(); g.guard = this.prev; g.objT = 0; } const J = c.list.filter(v => v.job); for (const v of J.length > 1 ? [...J.filter(v => !v.job.me), ...J.filter(v => v.job.me)] : J) { let n = v.job.me ? M.alphaSize : 0; while (S.length && n + S[0].alive().length <= 8) { const s = S.shift(); n += s.alive().length; if (s.veh) { s.veh.sq = null; s.veh = null; } s.house = null; s.path = null; s.lift = v.job; v.job.sqs.push(s); } v.job.sq = v.job.sqs[0] || null; }
  }
  unseen(p) { const M = this.M, C = M.camera.position, d = M.camDir, x = p.x - C.x, z = p.z - C.z; if (d && x * d.x + z * d.z < 0) return true; return Math.hypot(x, z) > 25 && !M.los(C, V(p.x, M.terrain.height(p.x, p.z) + 2, p.z)); }
  // seconds until the convoy leaves without you. Somebody running for the truck is waited for
  left() { const c = this.conv, P = this.M.player; if (!c) return 0; const T = this.truck() || c.list[0]; if (c.at === undefined && c.list.some(v => v.job && v.there) && (!T || T.there)) c.at = this.t; let l = Math.min(LONG, c.at === undefined ? LONG : c.at + WAIT) - this.t; if (l < 6 && T && active(P) && T.dist(P.pos) < 35 && Math.hypot(P.vel.x, P.vel.z) > 2 && this.t < LONG + 15) l = 6; return l; }
  inside() { const v = this.M.player.vehicle; return !!v && !!this.conv && this.conv.list.includes(v); }
  go(quiet) { const M = this.M, c = this.conv; for (const v of c.list) if (!v.there && v !== M.player.vehicle) { if (v.job) { for (const u of [...v.riders]) M.motor.drop(v, u); this.done(v); } v.conv = null; } c.list = c.list.filter(v => v.conv === c); c.left = true; this.set('convoy'); for (const v of c.list) { v.path = null; v.conv = c; if (v.job) { v.job.ph = 'drive'; v.job.hp = v.hp; for (const s of v.job.sqs) for (const u of s.alive()) if (u.ride !== v && u.squad !== M.friends && flat(u.pos, v.pos) < 25) M.motor.mount(v, u); } } if (!this.inside()) { this.op.stay = true; if (this.prev && this.prev.owner === 0) { this.op.raid = this.prev; for (const s of M.squads) if (s.team === 1) s.wop = 0; } } else { this.ambush(); if (!quiet) this.lead().say('Convoy, moving out.'); } }
  lead() { return this.conv.list.find(v => !v.dead) || this.conv.list[0]; }
  // now and then somebody waits beside the road
  ambush() {
    const M = this.M, c = this.conv, R = c.R; if (R.length < 110 || Math.random() > 0.33) return; for (let i = 0; i < 24; i++) { const k = Math.floor(R.length * rnd(0.4, 0.62)), a = R[k], b = R[k + 1], s = i % 2 ? 1 : -1, d = rnd(42, 62), L = flat(a, b) || 1, p = V(a.x - (b.z - a.z) / L * d * s, 0, a.z + (b.x - a.x) / L * d * s); if (Math.abs(p.x) > M.half - 40 || Math.abs(p.z) > M.halfZ - 40 || flat(p, M.player.pos) < 170 || (M.map.dry && !M.map.dry(p.x, p.z, 1)) || M.world.houseAt(p)) continue; const e = V(p.x, M.terrain.height(p.x, p.z) + 1.2, p.z), t = V(a.x, M.terrain.height(a.x, a.z) + 1.6, a.z); if (!M.los(e, t)) continue;
      const had = new Set(M.squads); M.spawnForce(1, 4, M.world.place(p)); for (const q of M.squads) if (!had.has(q)) { q.wop = this.op.n; q.wq = this.op.q; q.pt = this.op.q; q.obj = M.world.place(p.clone()); q.objT = 80; q.house = null; q.ambush = true; } c.amb = p; return; }
  }
  // for the drivers. true = everything is said
  drive(v, dt) {
    const c = v.conv, M = this.M; if (!c || c !== this.conv || c.out || !c.left) return false; const R = c.R, i = c.list.indexOf(v); let best = v.ci, bd = 1e9; for (let k = v.ci; k < Math.min(R.length, v.ci + 14); k++) { const d = flat(R[k], v.pos); if (d < bd) { bd = d; best = k; } } v.ci = best;
    let front = null; for (let k = i - 1; k >= 0; k--) { const q = c.list[k]; if (!q.dead && q.conv === c && !(q.driver && flat(q.pos, R[q.ci]) > 18)) { front = q; break; } }
    const N = M.vnav, road = N.road[N.at(v.pos.x, v.pos.z)]; let pace = road ? 11.5 : 8.5; if (front) { const gap = (front.ci - v.ci) * STEP; if (gap < 5 && front.driver) return true; pace = clamp(Math.abs(front.speed) + (gap - GAP) * 0.55, 0, road ? 14 : 10.5); } else { let far = 0; for (const q of c.list) if (!q.dead && q !== v && q.conv === c && !q.driver) far = Math.max(far, (v.ci - q.ci) * STEP); if (far > 85) pace = 4; const left = (R.length - 1 - v.ci) * STEP; pace = Math.min(pace, 2 + left * 0.3); if (left < 4) { v.want = 0; return true; } }
    for (const u of M.units) if (u.team === 0 && !u.dead && !u.ride && !u.downed) { const q = v.local(u.pos); if (Math.abs(q.x) < v.K.W / 2 + 0.5 && q.z < 0 && q.z > -v.K.L / 2 - 4) { v.wayT = (v.wayT || 0) + dt; pace = Math.min(pace, v.wayT < 2.5 ? 0.8 : 3.4); if (v.wayT > 6) v.wayT = 0; break; } }
    let la = 2 + Math.round(Math.abs(v.speed) * 0.22); while (la > 1 && !N.clear(v.pos, R[Math.min(R.length - 1, v.ci + la)])) la--; /* no cutting corners */ const w = R[Math.min(R.length - 1, v.ci + la)], a = wrap(Math.atan2(v.pos.x - w.x, v.pos.z - w.z) - v.yaw); v.wantTurn = clamp(a * 2.6, -1, 1); v.want = Math.abs(a) > 1.1 ? Math.min(pace, 2.6) : pace * (1 - 0.5 * Math.min(1, Math.abs(a)));
    if (v.stuck > 1.6) { v.stuck = 0; v.rev = 1.5; v.revTurn = Math.random() < 0.5 ? 1 : -1; if (v.ci > (v.csI || 0) + 8) v.csT = 0; v.csI = v.ci; v.csT++; this.detour(v); } return true;
  }
  // everybody out. The trucks wait where they are
  arrive() {
    const c = this.conv; this.set('fight'); if (c) { c.out = true; for (const v of c.list) if (v.job && v.job.conv) { v.job.ph = 'out'; v.job.k = 0; } else v.conv = null; } if (this.M.crew.mode !== 'follow') this.M.crew.mode = 'auto'; const M = this.M; if (M.rally && this.at) { M.rally.at = V(this.at.x, M.terrain.height(this.at.x, this.at.z), this.at.z); M.rally.when = M.time; M.rally.m.position.copy(M.rally.at); M.rally.m.visible = true; }
  }
  // the men get off one by one
  empty(dt) {
    const c = this.conv, M = this.M, X = M.motor; if (!c || !c.out) return; for (const v of c.list) { const J = v.job; if (v.dead || !J || !J.conv || J.ph !== 'out') continue; if (v.driver !== M.player) v.want = 0; if (Math.abs(v.speed) > 1.4) continue; J.t += dt; if ((J.k -= dt) <= 0 && v.riders.length) { J.k = c.hot ? 0.16 : 0.3; X.drop(v, v.riders[v.riders.length - 1]); } if (M.player.vehicle === v && J.t > 1.1) M.leaveVehicle(); if (!v.riders.length && M.player.vehicle !== v) this.done(v); }
  }
  done(v) { const J = v.job; v.job = null; v.conv = null; v.hold = true; v.halt(); if (J && J.sqs) for (const s of J.sqs) if (s.lift === J) { s.lift = null; s.rideT = this.M.time + 90; s.path = s.way = null; s.objT = 0; } }
  drop() { if (!this.conv) return; for (const v of this.conv.list) { if (v.job && v.job.conv) { for (const u of [...v.riders]) this.M.motor.drop(v, u); this.done(v); } v.conv = null; } this.conv = null; }

  set(ph) { this.ph = ph; this.t = 0; this.quietT = 0; }
  say(t) { this.M.audio.radio(); this.M.game.ui.callout('Command: ' + t); }
  update(dt) {
    const M = this.M, o = this.op, C = this.cq, P = M.player, ui = M.game.ui; this.t += dt; if (M.over || !o) return; this.empty(dt); this.show(dt); if (this.finding) { const f = this.finding, r = f.g.next(); if (r.done) { this.finding = null; this.line_up(f.from, r.value, false); f.then(); } return; } if ((this.tick = (this.tick || 0) - dt) > 0) return; this.tick = 0.25;
    if (this.ph === 'load') {
      const c = this.conv; c.list = c.list.filter(v => !v.dead); if (!c.list.some(v => v.job)) { this.drop(); this.arrive(); if (active(P) && !P.vehicle && flat(P.pos, o.q.pos) > 220) M.motor.call(); return; } let ready = true;
      c.list.forEach((v, i) => { const s = c.slots[i], J = v.job; if (v.driver === P) { v.there = true; return; } if (!v.there && (flat(v.pos, s) < 5 || (this.t > 14 && flat(v.pos, s) < 11 && Math.abs(v.speed) < 0.6))) { v.there = true; v.halt(); } if (!v.there && this.t > 9 && (this.t > 28 || (this.unseen(v.pos) && this.unseen(s))) && flat(s, P.pos) > 9 && !M.vehicles.some(o => o !== v && flat(o.pos, s) < 7)) { v.ci = c.R.indexOf(s); this.put(v, i); } if (v.there && J && J.ph === 'fetch') J.ph = 'load'; if (!v.there && J) ready = false; if (J) for (const q of J.sqs) if (q !== M.friends && q.alive().some(u => !u.ride && !u.post && flat(u.pos, v.pos) < 60)) ready = false; });
      const v = P.vehicle, T = c.list.find(q => q.job && q.job.me) || c.list.find(q => q.job); if (this.inside()) { this.inT = (this.inT || 0) + 0.25; const J = v.job || T.job; if (M.friends.lift !== J && J) { M.friends.lift = J; if (!J.sqs.includes(M.friends)) J.sqs.push(M.friends); if (M.friends.order === 'hold') M.friends.order = 'follow'; } if (M.friends.alive().some(u => !u.ride && !u.post && flat(u.pos, P.pos) < 60) && this.inT < 13) ready = false; if (ready || (this.left() <= 0 && this.inT > 3)) { this.go(); return; } }
      else { this.inT = 0; if (M.friends.lift && M.friends.lift.conv) { for (const u of M.friends.alive()) if (u.ride) M.motor.drop(u.ride, u); M.friends.lift = null; } const left = this.left(); if (left < 11 && c.at !== undefined && !c.warned && T) { c.warned = true; T.say('Ten seconds, then we leave. Get on, or stay and help hold this place.'); } if (left <= 0) { this.go(); this.say(`The convoy is leaving. You and the rest hold ${the(this.prev || o.q)}.`); } }
    } else if (this.ph === 'convoy') {
      if (this.t > 4 && (this.gT = (this.gT || 0) - 0.25) <= 0) { this.gT = 5; this.gather(); } const c = this.conv, L = c.list.filter(v => !v.dead), lead = L[0]; if (!lead || !L.some(v => v.job)) { c.hot = true; this.lift = 6; this.arrive(); return; } const d = flat((this.inside() ? P.vehicle : L[Math.min(1, L.length - 1)]).pos, o.q.pos), run = lead.driver === P;
      if (run && (!c.crumb || flat(c.crumb, lead.pos) > STEP)) { if (!c.crumb) c.R.length = lead.ci + 1; c.crumb = lead.pos.clone(); c.R.push(V(lead.pos.x, 0, lead.pos.z)); lead.ci = c.R.length - 1; } else if (!run && c.crumb) { c.crumb = null; const R = this.route(lead.pos, c.to); if (R) { c.R.length = Math.min(c.R.length, lead.ci + 1); c.R.push(...R); } } // you drive in front: the others follow your track
      const hurt = L.some(v => v.job && v.hp < v.job.hp - 40), foe = d < 165 && L.some(v => v.job && M.units.some(u => u.team === 1 && active(u) && flat(u.pos, v.pos) < 95 && M.los(u.eye(V()), v.chest(V())))); if (hurt && !c.told && this.inside()) { c.told = true; lead.say(d > 260 ? 'Contact! Keep driving, shoot back!' : 'Contact in front!'); }
      if (c.list.length !== L.length) { for (const v of c.list) if (v.dead) this.around(v); c.list = L; } for (const v of L) if (v.job && v.job.conv && (v.csT > 4 || v.hp < v.K.hp * 0.3)) { if (P.vehicle === v) { v.say('This truck is finished. Everybody out!'); M.leaveVehicle(); this.lift = 6; } for (const u of [...v.riders]) M.motor.drop(v, u); this.done(v); c.list = c.list.filter(q => q !== v); } else if (!v.job && v.csT > 4) { v.conv = null; c.list = c.list.filter(q => q !== v); }
      if ((c.R.length - 1 - lead.ci) * STEP < 5 && !run || (run && flat(lead.pos, o.q.pos) < 175 && Math.abs(lead.speed) < 1.2) || flat(lead.pos, c.to) < 10 || foe || (hurt && d < 185) || this.t > 260) { c.hot = foe || hurt; if (this.inside() || !o.stay) (this.inside() && P.vehicle.job ? P.vehicle : lead).say(c.hot ? 'Contact! Everybody out!' : 'Here we are. Everybody out!'); this.arrive(); }
    } else if (this.ph === 'fight') {
      if (this.lift > 0 && (this.lift -= 0.25) <= 0 && active(P) && !P.vehicle && flat(P.pos, o.q.pos) > 220 && !M.motor.mine) M.motor.call(); const q = o.q, mine = q.n[0], foes = q.n[1]; if (o.kind === 'take') { this.quietT = q.owner === 0 && q.p >= 0.99 && !foes ? this.quietT + 0.25 : 0; if (this.quietT > 5) this.over(true); else if (this.t > FIGHT && !(mine > foes && mine)) this.over(false); }
      else { if (q.owner === 1) this.over(false); else if (this.t > HOLD && q.owner === 0 && foes <= mine) this.over(true); else if (this.t > HOLD + 120) this.over(q.owner === 0); }
      if (o.raid && o.raid.owner === 1) { this.say(`We lost ${the(o.raid)} behind us.`); o.raid = null; }
    } else if (this.ph === 'secure' && this.t > 6) this.next();
  }
  // something stands in the way: a new way around it for the next 40 m, for everybody behind too
  detour(v) {
    const c = this.conv, M = this.M, N = M.vnav, R = c.R, a = v.ci, b = Math.min(R.length - 1, a + 16), old = []; if (b - a < 3) return; for (const o of M.vehicles) { if (o === v || (c.list.includes(o) && !o.dead) || flat(o.pos, v.pos) > 32) continue; const k = o.K.L / 2 + 1; for (let x = -k; x <= k; x += 1.5) for (let z = -k; z <= k; z += 1.5) { const q = N.at(o.pos.x + x, o.pos.z + z); if (o.dist({ x: o.pos.x + x, z: o.pos.z + z }) < 2.2 && !N.no[q]) { N.no[q] = 1; old.push(q); } } }
    const P = N.path(v.pos, R[b]); for (const q of old) N.no[q] = 0; if (!P || P.length < 2 || flat(P[P.length - 1], R[b]) > 8) return; const W = this.points25(P), d = W.length - (b - a); R.splice(a + 1, b - a, ...W); for (const o of c.list) if (o !== v && o.ci > a) o.ci = Math.max(a + 1, Math.min(R.length - 1, o.ci >= b ? o.ci + d : o.ci));
  }
  // a wreck on the way: the way goes round it
  around(w) { const R = this.conv.R, N = this.M.vnav; for (let k = 1; k < R.length - 1; k++) { const p = R[k]; if (flat(p, w.pos) > 6.5) continue; const a = R[k - 1], b = R[k + 1], L = flat(a, b) || 1, nx = -(b.z - a.z) / L, nz = (b.x - a.x) / L; for (const s of [6.5, -6.5, 9, -9]) { const x = p.x + nx * s, z = p.z + nz * s; if (!N.no[N.at(x, z)] && Math.hypot(x - w.pos.x, z - w.pos.z) > 5) { R[k] = V(x, 0, z); break; } } } }

  // ---------- after the fight ----------
  // beaten: every enemy near the place goes back to the next place of theirs
  withdraw(q) {
    const M = this.M, C = this.cq, L = C.points.filter(p => p.owner === 1 && flat(p, q) > 200); for (const s of M.squads) { if (s.team !== 1) continue; s.wop = 0; const al = s.alive(); if (!al.length) continue; const c = s.centroid(V()); if (flat(c, q) > 380) { s.objT = 0; continue; }
      let b = C.base[1], bd = flat(c, b); for (const p of L) { const d = flat(p.pos, c) + (flat(p.pos, q.pos) < flat(c, q.pos) ? 300 : 0); if (d < bd) { bd = d; b = p.pos; s.pt = p; } } s.leave = M.time + 60; s.rout = 0; s.obj = M.world.place(V(b.x + rnd(-15, 15), 0, b.z + rnd(-15, 15))); s.objT = 90; s.path = s.way = s.away = null; s.house = s.breach = null; for (const u of al) { u.order = null; if (u.cover) { u.cover.taken = null; u.cover = null; } } }
  }
  over(won) {
    const M = this.M, C = this.cq, o = this.op, q = o.q, ui = M.game.ui; this.last = won ? o.kind : 'failed'; this.round++; if (won) this.won++; this.takes = o.kind === 'hold' ? 0 : (this.takes || 0) + 1; C.tickets[won ? 1 : 0] = Math.max(0, C.tickets[won ? 1 : 0] - 12); if (won) { if (q.owner === 0) q.p = 1; ui.message(o.kind === 'take' ? `We hold ${the(q)}` : 'They are falling back', 3, 'good'); } else ui.message(o.kind === 'take' ? 'The attack has failed' : `We lost ${the(q)}`, 3, 'bad');
    if (o.kind === 'take' && !won && q.owner !== 1) { q.owner = 1; q.p = -1; C.flags(); } if (won) this.withdraw(q); const near = C.points.filter(p => p.owner === 0).sort((a, b) => flat(a.pos, M.player.dead ? q.pos : M.player.pos) - flat(b.pos, M.player.dead ? q.pos : M.player.pos))[0]; this.prev = q.owner === 0 ? q : near || null; if (this.conv) this.drop(); this.set('secure');
  }
  next() {
    const M = this.M, C = this.cq; if (!C.points.some(q => q.owner !== 0)) { M.finish(true); return; } if (!C.points.some(q => q.owner === 0)) { M.finish(false); return; } const op = this.choose(); if (!op) { M.finish(true); return; } this.order(op); this.save(); const from = this.prev ? this.prev.pos : C.base[0], P = M.player, by = active(P) && flat(P.pos, from) < 150 ? P.pos : from; this.origin = from; for (const v of M.vehicles) v.there = false;
    const start = () => { if (this.conv) { this.load(); this.set('load'); this.inT = 0; } else this.arrive(); }; this.say(op.kind === 'take' ? `Next we take ${the(op.q)}. Get on the trucks, or stay and guard this place.` : `They are attacking ${the(op.q)}. Get on the trucks and help them!`); this.set('orders'); this.plan(by, false, start);
  }

  // ---------- what you see ----------
  show(dt) {
    if ((this.uiT -= dt) > 0) return; this.uiT = 0.25; const M = this.M, o = this.op, P = M.player, h = M.hud; if (!h || !h.goal) return; const d = q => Math.round(flat(q, P.pos) / 10) * 10 + ' m'; let a = '', b = '';
    if (this.ph === 'load') { const c = this.conv, n = c.list.some(v => v.there); a = this.inside() ? `Next: ${o.kind === 'take' ? 'take' : 'hold'} ${the(o.q)}` : `Get on a truck to ${the(o.q)}`; b = this.inside() ? 'Waiting for the others' : `${n ? 'Leaving' : 'The trucks come, leaving'} ${n ? 'in ' + clock(this.left()) : 'soon'}`; }
    else if (this.ph === 'convoy') { if (this.inside()) { a = `Convoy to ${the(o.q)}`; b = d(o.q.pos) + ' to go'; } else { a = o.raid ? `Hold ${the(o.raid)}` : `${o.kind === 'take' ? 'Take' : 'Hold'} ${the(o.q)}`; b = o.raid ? `The others drive to ${the(o.q)}. You can call a truck` : d(o.q.pos) + ' away'; } }
    else if (this.ph === 'fight') { a = `${o.kind === 'take' ? 'Take' : 'Hold'} ${the(o.q)}`; b = o.kind === 'take' ? (this.t < FIGHT ? clock(FIGHT - this.t) + ' left' : 'Last chance') : this.t < HOLD ? clock(HOLD - this.t) + ' until help arrives' : 'Throw the last ones out'; }
    else if (this.ph === 'orders') { a = `${o.kind === 'take' ? 'Next: take' : 'Next: hold'} ${the(o.q)}`; b = 'The trucks are on their way'; } else { a = 'Regroup'; b = 'New orders in a moment. The war is saved'; } h.goal(a, `Round ${this.round - (this.ph === 'secure' ? 1 : 0)}. ` + b);
  }
  points() { const o = this.op; if (!o) return []; return this.ph === 'load' || this.ph === 'secure' || this.ph === 'orders' ? [o.q] : o.raid && !this.inside() ? [o.q, o.raid] : [o.q]; }
  truck() { if (this.ph !== 'load' || this.inside() || !this.conv) return null; return this.conv.list.find(v => v.job && v.job.me && !v.dead) || null; }
  // a truck of the convoy that you can climb on
  door(p) { if (this.ph !== 'load' || !this.conv) return null; const T = this.truck(); if (T) return T.dist(p) < 3.4 && Math.abs(T.speed) < 1 ? T : null; let b = null, bd = 3.4; for (const v of this.conv.list) if (v.kind === 'truck' && !v.dead && Math.abs(v.speed) < 1) { const d = v.dist(p); if (d < bd) { bd = d; b = v; } } return b; }
}
