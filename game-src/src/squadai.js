// Infantry AI.
// Squad: shares what it sees, picks one objective and sticks to it, moves along covered routes, and in a fight has one
//   half shoot while the other half makes a short dash to the next cover. Falls back when it is losing.
// Soldier: hides behind his cover, comes up or leans out to shoot, drops flat when caught in the open, runs from grenades.
import * as THREE from 'three';
import { poseSoldier } from './models.js';
import { poseFall, flinch } from './falls.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = (a, b) => a + Math.random() * (b - a);
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), _a = V(), _b = V(), _e = V();
export const active = u => u && !u.dead && !u.downed;
function turnTo(a, b, k) { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + clamp(d, -k, k); }
const flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const free = c => !c.taken || !active(c.taken);
const spotOf = u => { const p = u.pos.clone(); p.up = u.mode.world.upper(u.pos); return p; }; // where he stands, floor included
const busy = u => u.order && u.order.type === 'revive';

// ======================= ground knowledge (built once per map) =======================
const G = 4; // metres per tactical cell
export class Tactics {
  constructor(M) {
    this.M = M; const W = M.world, n = this.n = Math.floor(W.size / G), nz = this.nz = Math.floor(W.sizeZ / G), cost = this.cost = new Float32Array(n * nz).fill(2.6); this.half = W.half; this.halfZ = W.halfZ;
    this.rep = new Int32Array(n * nz).fill(-2); // a walkable spot in each cell, found when first needed
    this.grid = new Map(); this.g = new Float32Array(n * nz); this.from = new Int32Array(n * nz); this.seen = new Uint32Array(n * nz); this.run = 0; this.see = new Uint8Array(n * nz); this.seeRun = new Uint32Array(n * nz); this.budget = 0;
    // the closer to something you can hide behind, the cheaper to walk there
    for (const c of M.coverPts) {
      const k = Math.floor(c.p.x / 8) + ',' + Math.floor(c.p.z / 8); (this.grid.get(k) || this.grid.set(k, []).get(k)).push(c);
      const i = Math.floor((c.p.x + this.half) / G), j = Math.floor((c.p.z + this.halfZ) / G);
      for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const x = i + a, z = j + b; if (x < 0 || z < 0 || x >= n || z >= nz) continue; const q = 1 + 0.42 * Math.max(Math.abs(a), Math.abs(b)); if (q < cost[z * n + x]) cost[z * n + x] = q; }
    }
    const L = M.map.veg; if (L) for (let j = 0; j < nz; j++) for (let i = 0; i < n; i++) if (L.g[Math.min((L.nz || L.n) - 1, Math.floor(j * G / L.c)) * L.n + Math.min(L.n - 1, Math.floor(i * G / L.c))]) cost[j * n + i] = Math.min(cost[j * n + i], 1.1);
  }
  idx(p) { const n = this.n; return clamp(Math.floor((p.z + this.halfZ) / G), 0, this.nz - 1) * n + clamp(Math.floor((p.x + this.half) / G), 0, n - 1); }
  spot(c) { // → fine path-grid cell inside tactical cell c, or -1
    if (this.rep[c] !== -2) return this.rep[c]; const W = this.M.world, n = this.n, x = (c % n + 0.5) * G - this.half, z = (((c / n) | 0) + 0.5) * G - this.halfZ; let best = -1, bd = 1e9;
    for (let j = -2; j < 2; j++) for (let i = -2; i < 2; i++) { const q = W.cellAt(x + i + 0.5, z + j + 0.5), d = i * i + j * j; if (!W.nav[q] && d < bd) { bd = d; best = q; } } return this.rep[c] = best;
  }
  at(q) { const W = this.M.world; return V(q % W.N + 0.5 - W.half, 0, ((q / W.N) | 0) + 0.5 - W.halfZ); }
  coversNear(p, R) { const o = []; for (const v of this.M.vehicles) if (!(v.dead && v.heat > 0.12) && (v.pos.x - p.x) ** 2 + (v.pos.z - p.z) ** 2 < (R + 5) ** 2 && Math.abs(v.speed) < 4) for (const q of v.covers) if (flat(q.p, p) < R) o.push(q); const a = Math.floor((p.x - R) / 8), b = Math.floor((p.x + R) / 8), c = Math.floor((p.z - R) / 8), d = Math.floor((p.z + R) / 8); for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) { for (const q of this.grid.get(i + ',' + j) || []) if (flat(q.p, p) < R) o.push(q); if (this.M.map.treeCover) { const k = (j + 500) * 2000 + i + 1000, t = this.wood || (this.wood = new Map()); let l = t.get(k); if (!l) t.set(k, l = this.M.map.treeCover(i, j)); for (const q of l) if (flat(q.p, p) < R) o.push(q); } } return o; }
  // route between two places that hugs cover; eyes = known enemy eye positions whose view should be avoided
  route(a, b, eyes = []) {
    const n = this.n, W = this.M.world, run = ++this.run, { g, from, seen, cost } = this, s = this.idx(a), t = this.idx(b), ti = t % n, tj = (t / n) | 0, heap = [], p = V();
    const h = c => Math.hypot(c % n - ti, ((c / n) | 0) - tj) * 1.25;
    const push = (c, f) => { let k = heap.length; heap.push([f, c]); while (k) { const q = (k - 1) >> 1; if (heap[q][0] <= f) break; heap[k] = heap[q]; k = q; } heap[k] = [f, c]; };
    const pop = () => { const r = heap[0], e = heap.pop(), m = heap.length; if (m) { let k = 0; for (;;) { let q = 2 * k + 1; if (q >= m) break; if (q + 1 < m && heap[q + 1][0] < heap[q][0]) q++; if (heap[q][0] >= e[0]) break; heap[k] = heap[q]; k = q; } heap[k] = e; } return r[1]; };
    const watched = c => { if (!eyes.length) return 0; if (this.seeRun[c] === run) return this.see[c]; this.seeRun[c] = run; const q = this.spot(c); let v = 0; if (q >= 0) { const w = this.at(q); p.set(w.x, W.height(w.x, w.z) + 1.1, w.z); for (const e of eyes) if (this.M.los(e, p)) { v = 1; break; } } return this.see[c] = v; };
    g[s] = 0; from[s] = -1; seen[s] = run; push(s, h(s)); let best = s, bh = h(s), k = 0;
    while (heap.length && k++ < 1500) {
      const c = pop(); if (c === t) { best = c; break; } const hh = h(c); if (hh < bh) { bh = hh; best = c; } const ci = c % n, cj = (c / n) | 0, A = this.spot(c), pa = A >= 0 ? this.at(A) : a;
      for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) { if (!x && !y) continue; const i = ci + x, j = cj + y; if (i < 1 || j < 1 || i >= n - 1 || j >= this.nz - 1) continue; const m = j * n + i, B = this.spot(m); if (B < 0) continue;
        const q = g[c] + (x && y ? 1.414 : 1) * (cost[m] + watched(m) * 3); if (seen[m] === run && g[m] <= q + 0.01) continue; const pb = this.at(B); if (!W.clear(pa.x, pa.z, pb.x, pb.z)) continue; seen[m] = run; g[m] = q; from[m] = c; push(m, q + h(m)); }
    }
    const o = []; for (let c = best; c >= 0; c = from[c]) { const q = this.spot(c); if (q >= 0) o.push(this.at(q)); } o.reverse(); if (best === t) o.push(V(b.x, 0, b.z)); if (!o.length) o.push(V(a.x, 0, a.z)); if (o.length < 2) o.push(V(b.x, 0, b.z));
    let L = 0; o[0].d = 0; for (let i = 1; i < o.length; i++) { L += flat(o[i], o[i - 1]); o[i].d = L; } o.len = L; return o;
  }
  // how to shoot at `eye` from behind cover c: straight up over it, or by leaning out to one side
  peek(c, eye) {
    const W = this.M.world, y = c.p.y; if (this.M.los(_a.set(c.p.x, y + 1.5, c.p.z), eye)) return { up: true };
    const dx = eye.x - c.p.x, dz = eye.z - c.p.z, L = Math.hypot(dx, dz) || 1, s0 = Math.random() < 0.5 ? 1 : -1;
    for (const s of [s0, -s0]) for (const w of [0.9, 1.5, 2.1]) { const x = c.p.x - dz / L * s * w, z = c.p.z + dx / L * s * w; if (W.nav[W.cellAt(x, z)] || !W.clear(c.p.x, c.p.z, x, z)) break; if (this.M.los(_a.set(x, y + 1.35, z), eye)) return { x, z }; }
    return null;
  }
  // best hiding place around `center` against the known threats [{eye}]. closerThan: must be nearer to the enemy than this
  pick(u, center, R, threats, closerThan = 1e9, minFoe = 9) {
    const l = [], M = this.M, sd = M.map.side, q = u.squad, noUp = q && !q.auto && q.order === 'follow' ? { h: M.world.houseAt(M.player.pos) } : null; for (const c of this.coversNear(center, R)) { if (!free(c) && c.taken !== u) continue; if (sd && sd(c.p) !== sd(u.pos)) continue; let bad = 0; for (const t of threats) { const d = flat(c.p, t.eye); if (d < minFoe) bad = 1e3; } if (c.p.up && noUp && c.p.up !== noUp.h) continue; if (bad || (threats[0] && flat(c.p, threats[0].eye) > closerThan)) continue; if (c.veh && !c.veh.dead && c.veh.team !== u.team) continue; l.push([u.gap(c.p) + flat(c.p, center) * 0.5 - (c.veh && q && q.veh === c.veh ? 12 : 0), c]); }
    l.sort((a, b) => a[0] - b[0]); let best = null, bs = 1e9, good = 0;
    for (const [s, c] of l.slice(0, 14)) {
      let k = s, pk = null; _e.set(c.p.x, c.p.y + 0.8, c.p.z); let open = false; for (let i = 0; i < threats.length; i++) if (M.los(threats[i].eye, _e)) { if (!i) { open = true; break; } k += 9; } if (open) continue;
      if (threats[0]) { pk = this.peek(c, threats[0].eye); if (!pk) k += 22; } if (k < bs) { bs = k; best = { c, pk }; } if (pk && ++good >= 3) break;
    }
    return best;
  }
}

// ======================= squad =======================
export class Squad {
  // auto: fights on its own (every enemy squad, and friendly squads other than yours)
  constructor(mode, team, name, auto = team === 1) {
    this.mode = mode; this.team = team; this.name = name; this.auto = auto; this.members = []; this.contacts = new Map();
    this.order = auto ? 'assault' : 'follow'; this.anchor = V(); this.thinkT = Math.random() * 0.5; this.threat = null; this.replanT = 0;
    this.support = auto && Math.random() < 0.25; // some squads dig in at a good spot and cover the others
    this.obj = null; this.objT = 0; this.path = null; this.prog = 0; this.turn = 'A'; this.turnT = 0; this.manT = rnd(2, 4); this.backT = 0; this.alarm = -99; this.start = 0;
    this.house = null; this.garT = 0; this.breach = null; this.mor = 1; this.nAlive = 0; this.rout = 0; this.routed = false; this.hunt = false; this.huntT = 0; this.smokeT = rnd(5, 15); this.smokes = 2; this.helpT = rnd(6, 12); this.helper = null; this.fixT = 0; // a house we hold, for how long, and one we are breaking into
  }
  add(u) { u.squad = this; u.ft = this.members.length % 2 === 0 ? 'A' : 'B'; this.members.push(u); this.start = Math.max(this.start, this.members.length); }
  alive() { return this.members.filter(active); }
  centroid(out) { const a = this.alive(); out.set(0, 0, 0); if (!a.length) return out; for (const u of a) out.add(u.pos); return out.divideScalar(a.length); }
  report(enemy, by) {
    const now = this.mode.time; let c = this.contacts.get(enemy);
    if (!c) { c = { unit: enemy, pos: enemy.pos.clone(), t: now, first: now, eye: V() }; this.contacts.set(enemy, c); if (!this.auto) this.mode.callContact(by, enemy); else if (!(this.saidT > now)) { this.saidT = now + 9; this.mode.shout(by, 'contact'); } }
    c.pos.copy(enemy.pos); enemy.eye(c.eye || (c.eye = V())); c.t = c.los = now; this.alarm = now;
  }
  give(u, r, dash = false) { // send a soldier to a hiding place
    if (u.cover && u.cover !== r.c) u.cover.taken = null; u.cover = r.c; r.c.taken = u; u.order = { type: 'cover', point: r.c.p, cover: r.c, pk: r.pk, dash }; u.hide = rnd(0.2, 0.9); u.show = 0;
  }

  think(dt) {
    const M = this.mode, T = M.tac, now = M.time, alive = this.alive();
    for (const [e, c] of this.contacts) { if (!c.eye) c.eye = V(c.pos.x, c.pos.y + 1.4, c.pos.z); if (!active(e) || now - c.t > 35) this.contacts.delete(e); }
    if (!alive.length) return; const cen = this.centroid(V());
    const known = [...this.contacts.values()].map(c => [flat(c.pos, cen) + (now - c.t) * 5, c]).sort((a, b) => a[0] - b[0]).map(q => q[1]); this.threat = known[0] || null;
    if (M.tun && this === M.friends && M.tun.follow(this, alive)) return; if (this.lift && M.motor && M.motor.squad(this, alive)) return; if (alive.some(u => u.ride)) return; this.smokeT -= dt; this.medics(alive); this.morale(dt, alive, known);
    if (this.breach) this.clearHouse(dt, known); const men = alive.filter(u => !busy(u) && !(this.breach && this.breach.team.includes(u)) && !u.post); for (const u of alive) if (u.post && !busy(u)) this.keepPost(u, dt, known); if (!men.length) return;
    if (this.leave > M.time) { this.threat = null; this.house = this.breach = null; this.hunt = false; this.travel(dt, men, cen); return; } // the fight is over: they go, whoever they see
    if (this.rout > 0) { this.runAway(dt, men, known, cen); return; }
    const far = M.cq && this.auto && this.obj && flat(cen, this.obj) > 45 ? 110 : 1e9, pinned = men.reduce((q, u) => q + u.supp, 0) / men.length > 0.3, fresh = known.filter(c => (pinned || flat(c.pos, cen) < far) && now - (c.los || -99) < 13 || (now - c.t < 13 && (pinned || flat(c.pos, cen) < 55))); if (fresh.length) this.fight(dt, men, fresh.slice(0, 3), cen); else this.travel(dt, men, cen);
  }

  // ---------- morale: losses and being pinned wear a squad down, quiet brings it back ----------
  morale(dt, alive, known) {
    const M = this.mode, n = alive.length; if (n < this.nAlive) this.mor -= 0.85 * (this.nAlive - n) / Math.max(3, this.start); this.nAlive = n; const pin = alive.reduce((s, u) => s + u.supp, 0) / n;
    this.mor = clamp(this.mor + dt * (M.time - this.alarm > 12 ? 0.015 : 0.003) - (pin > 0.4 ? dt * 0.02 : 0), 0, 1);
    if (this.auto && !this.routed && !this.rout && this.mor < 0.45 && known.length && M.foesOf(this.team === 0 ? 1 : 0).length > 4) { // had enough: break contact, rally further back
      this.rout = rnd(22, 32); this.routed = true; this.house = this.breach = this.path = null; this.away = null; this.fixT = 0;
      if (this.team === 1 && M.friends.alive()[0] && flat(alive[0].pos, M.player.pos) < 150) M.callout(M.friends.alive()[0], "They're pulling back!");
    }
  }
  runAway(dt, men, known, cen) {
    const M = this.mode, T = M.tac; this.rout -= dt; if (!this.away) { const f = known[0] ? known[0].pos : M.c, d = flat(cen, f) || 1; this.away = M.world.place(V(cen.x + (cen.x - f.x) / d * 50, 0, cen.z + (cen.z - f.z) / d * 50)); for (const u of men) { const r = T.pick(u, this.away, 22, known.slice(0, 2)); if (r) this.give(u, r, true); else u.order = { type: 'march', point: this.ring(this.away, men.indexOf(u), 5), hurry: true }; } }
    for (const u of men) if (!u.order) { const r = T.pick(u, this.away, 22, this.guess(40)); if (r) this.give(u, r, true); else u.order = { type: 'kneel', point: this.ring(this.away, men.indexOf(u), 5) }; }
    if (this.rout <= 0) { this.rout = 0; this.mor = Math.max(this.mor, 0.65); this.obj = null; this.objT = 0; }
  }
  // a smoke screen between `from` (us) and `eye` (them), `d` metres out
  screen(men, from, eye, d) {
    const M = this.mode; if (this.smokeT > 0 || this.smokes <= 0 || M.smokes.length + M.nades.filter(n => n.smoke).length >= 4) return false; const L = flat(from, eye) || 1, to = V(from.x + (eye.x - from.x) / L * d, 0, from.z + (eye.z - from.z) / L * d); if (M.world.houseAt(to, 1)) return false;
    let by = null, bd = 30; for (const u of men) { const q = flat(u.pos, to); if (q < bd && q > 4 && !M.world.houseAt(u.pos) && u.supp < 0.8) { bd = q; by = u; } } if (!by) return false;
    M.throwSmoke(by, to); this.smokes--; this.smokeT = rnd(28, 40); M.callout(by, 'Popping smoke!'); return true;
  }
  // footsteps: a rough idea of where somebody is
  hear(o, d) { const now = this.mode.time, c = this.contacts.get(o); if (c && now - c.t < 2) return; const j = d * 0.18, p = V(o.pos.x + rnd(-j, j), o.pos.y, o.pos.z + rnd(-j, j)); if (c) { c.pos.copy(p); c.eye.set(p.x, p.y + 1.4, p.z); c.t = now; } else this.contacts.set(o, { unit: o, pos: p, t: now, first: now, eye: V(p.x, p.y + 1.4, p.z) }); this.alarm = Math.max(this.alarm, now - 10); }
  // a squad in a firefight asks another one to come round the side while it keeps the enemy busy
  askHelp(main, cen, dist) {
    const M = this.mode; let best = null, bd = 170; for (const q of M.squads) { if (q === this || q.team !== this.team || !q.auto || q.rout > 0 || q.breach || q.flankT > M.time || q.alive().length < 2 || M.time - (q.lastFight || -99) < 8) continue; const d = flat(q.centroid(_b), main.pos); if (d < bd) { bd = d; best = q; } } if (!best) return;
    const c = best.centroid(V()), dx = (main.pos.x - cen.x) / dist, dz = (main.pos.z - cen.z) / dist, s = (c.x - main.pos.x) * -dz + (c.z - main.pos.z) * dx > 0 ? 1 : -1; best.obj = M.world.place(V(main.pos.x - dz * s * 45 + dx * 6, 0, main.pos.z + dx * s * 45 + dz * 6)); best.path = null; best.held = false; best.house = null; best.objT = 60; best.flankT = M.time + 60; best.strike = main.pos.clone(); this.helper = best; this.fixT = M.time + 32;
    if (this.team === 0 && M.friends.alive()[0]) M.callout(M.friends.alive()[0], `${best.name} is going round their ${s > 0 ? 'left' : 'right'}!`);
  }

  medics(alive) {
    const M = this.mode, patients = this.members.filter(u => u.downed && !u.dead); if (!this.auto && M.player.downed && !M.player.dead) patients.push(M.player);
    for (const pt of patients) {
      if (pt.medic && active(pt.medic) && busy(pt.medic)) continue; let med = null, md = 70;
      for (const u of alive) { if (busy(u)) continue; const d = u.gap(pt.pos) + u.supp * 25 - (u.role === 'medic' ? 40 : 0) + (u.role === 'gunner' ? 10 : 0); if (d < md) { md = d; med = u; } }
      if (med) { if (this.threat && !M.world.houseAt(pt.pos) && M.los(this.threat.eye, _e.set(pt.pos.x, pt.pos.y + 0.7, pt.pos.z))) this.screen(alive, pt.pos, this.threat.eye, Math.min(6, flat(pt.pos, this.threat.eye) * 0.4)); pt.medic = med; med.order = { type: 'revive', target: pt }; if (this.team === 0) M.callout(med, pt === M.player ? "Hang on, I'm coming to you!" : `Man down! I've got ${pt.name}.`); }
    }
  }

  // ---------- houses ----------
  // the best free window of a house: looks towards the enemy, squad spread out over both floors
  window(u, H, foes) {
    const M = this.mode, e = foes[0].eye, dx = e.x - H.mid.x, dz = e.z - H.mid.z, L = Math.hypot(dx, dz) || 1; let best = null, bs = 1e9; const up = this.alive().filter(q => q.cover && q.cover.p.up === H).length, dn = this.alive().filter(q => q.cover && q.cover.house === H && !q.cover.p.up).length;
    for (const c of H.win) { if (!free(c) && c.taken !== u) continue; const f = (c.nx * dx + c.nz * dz) / L; let k = -9 * f + u.gap(c.p) * 0.25 + (c === u.cover ? -3 : 0) + (c.p.up ? up - dn - 1 : dn - up) * 2, pk = null; if (k >= bs) continue; if (f > 0) { if (M.los(_a.set(c.p.x, c.p.y + 1.5, c.p.z), e)) pk = { up: true }; else k += 5; } if (k < bs) { bs = k; best = { c, pk }; } }
    return best;
  }
  garrison(men, foes) { // everybody to a window
    const H = this.house; for (const u of men) { const o = u.order, c = o && o.type === 'cover' && o.cover; u.chk = (u.chk || 0) - 0.5; if (c && c.house === H && (o.pk || u.chk > 0)) { if (u.chk <= 0) { u.chk = rnd(2, 3.5); if (!this.mode.los(_a.set(c.p.x, c.p.y + 1.5, c.p.z), foes[0].eye)) o.pk = null; } continue; }
      u.chk = rnd(3, 5); const r = this.window(u, H, foes); if (r) { if (r.c === u.cover && c) { o.pk = r.pk; continue; } this.give(u, r, this.mode.time - this.alarm < 20); } else if (!o || o.type !== 'kneel') u.order = { type: 'kneel', point: this.mode.world.place(V(H.mid.x, 0, H.mid.z)) }; }
  }
  startBreach(H, men, foes) {
    const M = this.mode, by = men.slice().sort((a, b) => flat(a.pos, H.mid) - flat(b.pos, H.mid)), team = by.slice(0, men.length > 4 ? 3 : 2); let door = null, bs = 1e9;
    for (const d of H.doors) { let k = flat(team[0].pos, d.at); _e.set(d.side[0].x, H.y + 1, d.side[0].z); for (const f of foes) if (M.los(f.eye, _e)) k += 12; if (k < bs) { bs = k; door = d; } }
    this.breach = { H, door, team, ph: 0, t: 0, fl: 0 }; const l = team.map((u, i) => ({ type: 'stack', point: V(door.side[i].x, 0, door.side[i].z), dash: true })); team.forEach((u, i) => { if (u.cover) { u.cover.taken = null; u.cover = null; } u.order = l[i]; });
    if (this.team === 0) M.callout(team[0], "They're in that house. Stack up on the door!");
  }
  // stack up beside the door, grenade in, go in together, sweep each floor, then hold the place
  clearHouse(dt, known) {
    const b = this.breach, M = this.mode, H = b.H; b.t += dt; b.team = b.team.filter(u => active(u) && u.squad === this && !busy(u)); const T = b.team, stop = () => { for (const u of T) u.order = null; this.breach = null; this.manT = rnd(2, 4); }; if (!T.length) { stop(); return; }
    const ours = M.units.concat([M.player]).some(u => active(u) && u.team === this.team && M.world.houseAt(u.pos) === H), next = ph => { b.ph = ph; b.t = 0; };
    const nade = (from, to, up) => { const k = 0.75, f = V(from.x, H.y + 1.35, from.z), v = V((to.x - from.x) / k, (up ? 3.4 : -0.6) / k + 9.8 * k / 2, (to.z - from.z) / k); M.throwNade(f, v, T[0], v, up ? 1.7 : 2); M.callout(T[0], 'Frag in!'); };
    const sweep = f => T.forEach((u, i) => { const l = H.rooms[f]; u.sw = i; u.swN = 0; u.order = { type: 'clear', point: l[i % l.length] }; u.chk = 5; });
    if (b.ph === 0) { const at = T.filter(u => u.gap(u.order.point) < 1).length; if (at === T.length || (at && b.t > 7)) { if (!ours) nade(b.door.at, H.mid); next(ours ? 2 : 1); if (ours) sweep(0); } else if (b.t > 13) stop(); }
    else if (b.ph === 1) { if (b.t > 2.4) { next(2); sweep(0); M.callout(T[T.length - 1], 'Go, go, go!'); } }
    else if (b.ph === 2) { // sweeping floor b.fl: everyone visits two or three corners
      let all = true; const l = H.rooms[b.fl], need = Math.min(3, Math.ceil(l.length / T.length) + 1); for (const u of T) { if (!u.order || u.order.type !== 'clear') u.order = { type: 'clear', point: l[(u.sw + u.swN) % l.length] }; u.chk -= dt; const foe = u.seen > 0 && u.target && active(u.target) && M.world.houseAt(u.target.pos) === H; if (!foe && (u.gap(u.order.point) < 1 || u.chk <= 0) && u.swN < need) { u.swN++; u.chk = 5; if (u.swN < need) u.order = { type: 'clear', point: l[(u.sw + u.swN) % l.length] }; } if (u.swN < need) all = false; }
      if (all || b.t > 22) { if (b.fl === 0 && H.fl > 1) { b.fl = 1; next(3); T.forEach((u, i) => { u.order = { type: 'stack', point: V(H.foot[0].x, 0, H.foot[0].z) }; }); } else { for (const [e, c] of this.contacts) if (M.world.houseAt(c.pos) === H && M.time - c.t > 3) this.contacts.delete(e); this.house = H; this.garT = rnd(25, 50); if (this.team === 0) M.callout(T[0], [...this.contacts.values()].some(c => M.world.houseAt(c.pos) === H) ? 'Still hostiles in here!' : 'House clear!'); stop(); } } }
    else if (b.ph === 3) { const up = known.some(c => M.world.upper(c.pos) === H), f = H.foot[1], first = T.some(u => u.gap(H.foot[0]) < 1.3); if (first || b.t > 6) { if (up && !M.units.concat([M.player]).some(u => active(u) && u.team === this.team && M.world.upper(u.pos) === H)) { nade(f, { x: H.exit.x + (H.exit.x - f.x) * 0.25, z: H.exit.z + (H.exit.z - f.z) * 0.25 }, true); next(4); } else { next(2); sweep(1); } } }
    else if (b.t > 2.1) { next(2); sweep(1); }
  }

  // ---------- nobody in sight: get to the objective without walking down the middle of a field ----------
  travel(dt, men, cen) {
    const M = this.mode, T = M.tac, now = M.time, hot = now - this.alarm < 25;
    if (!this.auto && this.order === 'follow') return this.escort(men, hot);
    this.objT -= dt;
    if (!this.auto) { if (!this.obj || flat(this.obj, this.anchor) > 2) { this.obj = this.anchor.clone(); this.path = null; } }
    else if (this.threat && !this.support && !(M.cq && (!this.pt || flat(this.threat.pos, this.pt.pos) > this.pt.r + 25)) && (!this.obj || flat(this.obj, this.threat.pos) > 30) && now - this.threat.t < 25) { this.obj = this.mode.world.place(this.threat.pos.clone()); this.path = null; this.held = false; this.objT = 40; this.house = null; this.hunt = true; this.huntT = 0; }
    else if (!this.obj || this.objT <= 0) this.choose(cen);
    if (M.cq && this.pt && this.auto && !this.took && this.pt.owner === this.team && Math.abs(this.pt.p) >= 1 && flat(cen, this.obj) < 30 && (this.held || flat(cen, this.obj) < 15 || !this.path)) { this.took = true; this.objT = Math.random() < 0.3 ? rnd(40, 70) : rnd(4, 12); } // taken: a few stay, the rest go on
    if (this.path && this.prog >= this.path.len - 1 && flat(cen, this.obj) >= 24 && (flat(cen, this.path[this.path.length - 1]) < 16 || men.every(u => u.order && u.order.point && u.gap(u.order.point) < 3))) this.path = null; // end of this leg
    if (flat(cen, this.obj) < 14 || (this.path && this.prog >= this.path.len - 1 && flat(cen, this.obj) < 24)) { // there: take up positions and keep watch
      if (this.house) { this.garrison(men, this.guess(40)); if (this.auto && !this.held) { this.held = true; if (!M.cq) this.objT = this.support ? rnd(60, 90) : rnd(30, 50); } return; }
      if (this.strike) { this.obj = M.world.place(this.strike); this.strike = null; this.path = null; this.hunt = true; this.huntT = 0; this.objT = 40; return; } // round the side: now go in
      if (this.auto && this.hunt) { // he was here a moment ago: look for him
        this.huntT += dt; if (this.huntT < 18) { const H = M.world.houses.find(h => flat(h.mid, this.obj) < 16); men.forEach((u, i) => { if (u.order && u.order.type === 'clear' && u.gap(u.order.point) > 1.2 && u.order.till > now) return; let p; if (H && i % 2 === 0) { const l = H.rooms[Math.floor(Math.random() * H.rooms.length)], q = l[Math.floor(Math.random() * l.length)]; p = V(q.x, 0, q.z); p.up = q.up; } else { const a = Math.random() * 6.283, r = rnd(6, 22); p = M.world.place(V(this.obj.x + Math.cos(a) * r, 0, this.obj.z + Math.sin(a) * r)); } if (u.cover) { u.cover.taken = null; u.cover = null; } u.order = { type: 'clear', point: p, till: now + 9 }; }); return; }
        this.hunt = false; if (!M.cq) this.objT = Math.min(this.objT, 6); for (const u of men) u.order = null; }
      for (const u of men) if (!u.order || (u.order.type !== 'cover' && u.order.type !== 'kneel') || flat(u.order.point, this.obj) > 24) { const r = T.pick(u, this.obj, M.cq ? 13 : 18, this.guess(12)); if (r) this.give(u, r); else u.order = { type: 'kneel', point: this.ring(this.obj, men.indexOf(u), 5) }; }
      if (this.auto && !this.held) { this.held = true; if (!M.cq) this.objT = this.support ? rnd(40, 70) : rnd(8, 16); } return;
    }
    if (!this.path) { if (T.budget <= 0) return; T.budget--; const D = flat(cen, this.obj), Y = this.nextWay(cen, D); if (Y === 'wait') return; const H = !Y && M.map.hop && M.map.hop(cen, this.obj, 85), leg = Y ? M.world.place(V(Y.x, 0, Y.z)) : H ? M.world.place(V(H.x, 0, H.z)) : D > 110 ? M.world.place(V(cen.x + (this.obj.x - cen.x) * 85 / D, 0, cen.z + (this.obj.z - cen.z) * 85 / D)) : this.obj; this.path = T.route(cen, leg); { const d = flat(cen, leg); if (d > 18 && this.path.len < d * 0.4) { const p = [V(cen.x, 0, cen.z), V(leg.x, 0, leg.z)]; p[0].d = 0; p[1].d = p.len = d; this.path = p; } } /* no way found on the coarse grid: straight on, everybody finds his own way round */ this.prog = Math.min(this.path.len, 3 + (hot ? 0 : men.reduce((q, u) => q + (u.fb || 0), 0) / men.length)); /* the first man is already ahead of the middle: nobody turns back */ this.held = false; }
    if (this.veh && Math.abs(this.veh.speed) > 0.4) this.vehT = now; if (this.veh && !this.veh.dead && this.veh.sq === this && now - (this.vehT || -99) < 8 && flat(this.veh.pos, cen) < 34 && flat(this.veh.pos, this.obj) > 24) { this.convoy(men, this.veh, 0); return; } // walk behind our own armor
    const P = this.path, spread = Math.max(...men.map(u => u.order && u.order.point ? u.gap(u.order.point) : 0));
    if (!hot) { this.march(dt, men, cen, P, spread); return; } this.cross = null;
    // shooting nearby: one half moves at a time, from cover to cover
    this.turnT += dt; const movers = men.filter(u => u.ft === this.turn), done = movers.every(u => u.order && u.order.point && u.gap(u.order.point) < 1.3);
    if (!movers.length || (done && this.turnT > 1.2) || this.turnT > 8) {
      this.turn = this.turn === 'A' ? 'B' : 'A'; this.turnT = 0; const next = men.filter(u => u.ft === this.turn); if (this.open(P, this.prog + 6) && this.open(P, this.prog + 14)) this.screen(men, cen, this.guess(70)[0].eye, 17); /* open ground ahead: smoke first, if there is any left */ this.prog = Math.min(P.len, this.prog + (next.length === men.length ? 10 : 12)); const c = this.along(P, this.prog, 0);
      next.forEach((u, i) => { const r = T.pick(u, c, 9, this.guess(30)); if (r) this.give(u, r, true); else u.order = { type: 'kneel', point: this.along(P, this.prog - i * 4, i % 2 ? 2.5 : -2.5), dash: true }; });
    }
    for (const u of men) if (!u.order || u.order.type === 'march') { const r = T.pick(u, u.pos, 9, this.guess(30)); if (r) this.give(u, r); else u.order = { type: 'kneel', point: spotOf(u) }; }
  }
  // the next place on the long way round (see ways.js), or null when it is near enough to go straight
  nextWay(cen, D) {
    const W = this.mode.ways; if (!W || (D < 75 && !this.way)) return null; if (!this.way || flat(this.way.to, this.obj) > 28) { if (D < 75) return this.way = null; this.way = null; W.ask(cen, this.obj, this); return 'wait'; }
    const Y = this.way; while (this.wi < Y.length - 1 && (flat(cen, Y[this.wi]) < 38 || (flat(cen, Y[this.wi + 1]) < flat(Y[this.wi], Y[this.wi + 1]) * 0.9))) this.wi++; if (flat(cen, Y[this.wi]) > 130) { this.way = null; return null; } return Y[this.wi];
  }
  open(P, d) { const T = this.mode.tac; return d < P.len && T.cost[T.idx(this.along(P, d, 0))] > 2.2; }
  // nobody is shooting: how they walk depends on the ground and on how near the enemy is
  march(dt, men, cen, P, spread) {
    const M = this.mode, T = M.tac, now = M.time, n = men.length;
    if ((this.zoneT = (this.zoneT || 0) - dt) <= 0) { this.zoneT = 2; const q = this.auto || !M.cq ? this.pt : M.cq.points.filter(p => p.owner !== this.team).sort((a, b) => flat(a.pos, cen) - flat(b.pos, cen))[0], own = M.cq ? M.cq.line.at(cen.x, cen.z) * (this.team ? -1 : 1) : 0, d = q && q.owner !== this.team ? flat(cen, q.pos) - q.r : M.cq ? 1e9 : 200; this.zone = d < 150 || now - this.alarm < 45 ? 2 : own > 0.3 && d > 230 && M.cq ? 0 : 1; const k = T.idx(cen), L = M.map.veg, wood = L && L.g[Math.floor((cen.z + M.halfZ) / L.c) * L.n + Math.floor((cen.x + M.half) / L.c)], N = M.vnav; this.form = wood ? 'line' : N && N.road[N.at(cen.x, cen.z)] ? 'road' : T.cost[k] > 2 ? 'wedge' : 'file'; }
    const z = this.zone; // 0: our own land, run. 1: jog. 2: close, walk and look
    if (this.cross) { if (this.cross.P !== P) this.cross = null; else { this.crossing(dt, men); return; } }
    if (z === 2 && M.cq && n > 2 && now > (this.crossT || 0)) { let a = -1; for (let d = this.prog; d < this.prog + 12; d += 3) if (this.open(P, d)) { a = d; break; } if (a >= 0) { let e = a; while (e < P.len && e - a < 44 && this.open(P, e)) e += 3; if (e - a >= 16) { this.cross = { P, a: Math.max(0, a - 3), b: Math.min(P.len, e + 2), ph: 0, t: 0 }; for (const u of men) u.order = null; this.crossing(dt, men); return; } } this.crossT = now + 2; }
    this.lateT = spread < 14 ? 0 : (this.lateT || 0) + dt; if (spread < 14 || this.lateT > 9) this.prog = Math.min(P.len, this.prog + (M.cq ? [6, 5.5, 4][z] : 3.7) * dt);
    men.forEach((u, i) => {
      const k = Math.ceil(i / 2), s = i % 2 ? 1 : -1, [b, w] = this.form === 'line' ? [(i % 2) * 2.5, (i - (n - 1) / 2) * 6] : this.form === 'wedge' ? [k * 5, i ? s * k * 6 : 0] : this.form === 'road' ? [i * 6.5, s * 3.4] : [i * 5, s * 1.7]; // in a line through the woods, a wedge over fields, both sides of a road, one behind the other along a hedge
      if (u.fb === undefined) { u.fb = i * 4; u.fw = 0; } u.fb += clamp(b - u.fb, -1.1 * dt, 1.1 * dt); u.fw += clamp(w - u.fw, -1.4 * dt, 1.4 * dt); u.order = { type: 'march', point: this.along(P, this.prog - u.fb, u.fw), pace: M.cq ? [6.2, 5.6, 4.2][z] : 0 };
    });
  }
  // over open ground one half at a time: the others kneel at the edge and watch
  crossing(dt, men) {
    const M = this.mode, T = M.tac, X = this.cross; X.t += dt; const late = men.filter(u => u.role === 'gunner' || u.role === 'marksman'), rest = men.filter(u => !late.includes(u)); let one = rest.filter((u, i) => i % 2 === 0 || late.length > 0); if (!one.length) one = men.slice(0, men.length >> 1); const two = men.filter(u => !one.includes(u));
    const go = (l, d, w) => l.forEach((u, i) => { if (u.order && u.order.leg === X.ph + (w ? 0 : 0.5) && !(u.order.type === 'kneel' && u.gap(u.order.point) > 60)) return; const c = this.along(X.P, d, (i - (l.length - 1) / 2) * 4.5), r = T.pick(u, c, 7, this.guess(60)); if (r) this.give(u, r, w); else { if (u.cover) { u.cover.taken = null; u.cover = null; } u.order = { type: 'kneel', point: c, dash: w }; } u.order.leg = X.ph + (w ? 0 : 0.5); }), there = l => l.every(u => !u.order || !u.order.point || u.gap(u.order.point) < 2);
    if (X.ph === 0) { go(men, X.a, true); if ((there(men) && X.t > 1.5) || X.t > 6) { X.ph = 1; X.t = 0; if (this.team === 0 && one[0] && flat(one[0].pos, M.player.pos) < 60) M.callout(one[0], 'Moving, cover me!'); } }
    else if (X.ph === 1) { go(one, X.b, true); if ((there(one) && X.t > 1.5) || X.t > 14) { X.ph = 2; X.t = 0; } }
    else { go(two, X.b, true); if ((there(two) && X.t > 1) || X.t > 14) { this.prog = X.b; this.cross = null; this.crossT = M.time + 5; for (const u of men) { if (u.cover) { u.cover.taken = null; u.cover = null; } u.order = null; u.fb = undefined; } } }
  }
  // one objective, kept for a good while
  choose(cen) {
    const M = this.mode, T = M.tac, C = M.c; this.path = null; this.held = false; this.objT = rnd(55, 85); let o; if (M.cq) { M.cq.assign(this, cen); return; }
    const foes = M.foesOf(this.team), last = this.team === 1 && (M.enemyLeft <= 3 || M.time - (M.waveStart || 0) > 150);
    if (last && active(M.player)) { o = M.player.pos; this.objT = 25; this.support = false; }
    else if (!this.visited) { o = V(C.x + rnd(-38, 38), 0, C.z + rnd(-38, 38) + (this.team === 1 ? -12 : 12)); this.visited = true; }
    else { const f = foes.length ? foes[Math.floor(Math.random() * foes.length)].pos : C, d = flat(f, cen) || 1, k = this.support ? clamp((d - 65) / d, 0, 1) : clamp((d - 25) / d, 0.2, 1); o = V(cen.x + (f.x - cen.x) * k + rnd(-22, 22), 0, cen.z + (f.z - cen.z) * k + rnd(-22, 22)); }
    this.obj = M.world.place(V(o.x, 0, o.z)); this.house = null; if (last && !this.support && M.enemyLeft <= 3) return;
    if (Math.random() < (this.support ? 0.9 : 0.5)) { // a good house nearby: take it and hold it for a while
      let best = null, bd = this.support ? 60 : 45; for (const H of M.world.houses) { const d = flat(H.mid, this.obj) - (H.fl > 1 ? 8 : 0); if (d < bd && H.win.length > 3 && !M.squads.some(q => q !== this && q.team === this.team && q.house === H)) { bd = d; best = H; } }
      if (best) { this.house = best; this.garT = this.support ? rnd(60, 100) : rnd(30, 55); this.obj = M.world.place(V(best.mid.x, 0, best.mid.z)); }
    }
  }
  // your own squad when nothing is happening: stay near you, but beside things instead of behind your back in a clump
  escort(men, hot) {
    const M = this.mode, T = M.tac, P = M.player, moving = Math.hypot(P.vel.x, P.vel.z) > 1.5; this.calm = moving ? 0 : (this.calm || 0) + 0.5; this.anchor.copy(P.pos); this.path = this.obj = null;
    if (this.veh && this.veh.boss && this.veh.goal && !this.veh.dead && flat(this.veh.pos, P.pos) < 28) { this.convoy(men, this.veh, 2); return; } // pushing with you behind the vehicle: you get the first place
    const S = [[-4, 4], [4, 5], [-7, 9], [7, 10], [0, 12], [-3, 15]], turn = Math.atan2(Math.sin(P.yaw - (this.head || 0)), Math.cos(P.yaw - (this.head || 0))); this.headT = Math.abs(turn) > 0.6 ? (this.headT || 0) + 0.5 : 0; if (this.head === undefined || moving || this.headT > 2) this.head = (this.head || 0) + clamp(turn, -0.8, 0.8); const s = Math.sin(this.head), c = Math.cos(this.head), free = S.slice(0, Math.max(men.length, 1)).concat(S.slice(men.length)).slice(0, Math.max(6, men.length)), slot = new Map();
    for (const q of free.slice(0, men.length)) { let b = null, bd = 1e9; for (const u of men) if (!slot.has(u)) { const d = Math.hypot(P.pos.x + q[0] * c + q[1] * s - u.pos.x, P.pos.z - q[0] * s + q[1] * c - u.pos.z) - (u.slot === q[0] ? 3 : 0); if (d < bd) { bd = d; b = u; } } if (b) { slot.set(b, q); b.slot = q[0]; } }
    const ahead = p => { const x = p.x - P.pos.x, z = p.z - P.pos.z, f = -x * Math.sin(P.yaw) - z * Math.cos(P.yaw), l = Math.abs(-x * -Math.cos(P.yaw) + z * -Math.sin(P.yaw)); return f > 0.5 && l < 1.8 + f * 0.6; }; // in front of your rifle
    men.forEach((u, i) => {
      const q = slot.get(u) || S[i % 6], w = V(P.pos.x + q[0] * c + q[1] * s, 0, P.pos.z - q[0] * s + q[1] * c), far = flat(u.pos, P.pos);
      if (this.calm < 1.5 || far > 26) { u.order = { type: 'march', point: M.world.place(w), hurry: far > 16 }; return; }
      if (u.order && (u.order.type === 'cover' || u.order.type === 'kneel') && flat(u.order.point, P.pos) < 20) return; const r = T.pick(u, w, 9, this.guess(40)); if (r && flat(r.c.p, P.pos) > 1.5 && !ahead(r.c.p)) this.give(u, r); else u.order = { type: 'kneel', point: M.world.place(w) };
    });
  }
  // a man you sent somewhere on his own: finds cover there, faces the enemy and stays
  keepPost(u, dt, known) {
    const T = this.mode.tac, o = u.post; o.chk -= dt; const foes = known.length ? known.slice(0, 2) : this.guess(40), fresh = known[0] && this.mode.time - known[0].t < 12; if (u.order && (o.chk > 0 || (u.order.type === 'cover' && (!fresh || u.order.pk) && u.supp < 0.8)) && flat(u.order.point, o.p) < 12) return; o.chk = rnd(3, 5);
    if (o.house) { const r = this.window(u, o.house, foes); if (r) { if (r.c !== u.cover) this.give(u, r, true); return; } } const r = T.pick(u, o.p, 8, foes); if (r) { if (r.c !== u.cover || !u.order) this.give(u, r, true); } else u.order = { type: 'kneel', point: o.p, dash: true };
  }
  // two files behind a vehicle, close enough to be hidden by it
  convoy(men, v, skip) { men.forEach((u, i) => { const k = i + skip, p = v.out(k % 2 ? 0.75 : -0.75, v.K.L / 2 + 1.6 + Math.floor(k / 2) * 1.7 - Math.max(0, v.speed) * 0.45); if (u.cover) { u.cover.taken = null; u.cover = null; } u.order = { type: 'march', point: this.mode.world.place(p), hurry: flat(p, u.pos) > 7, with: v }; }); }
  ring(p, i, r) { const a = i * 2.4; return this.mode.world.place(V(p.x + Math.cos(a) * r, 0, p.z + Math.sin(a) * r)); }
  along(P, d, side) { d = clamp(d, 0, P.len); let i = 1; while (i < P.length - 1 && P[i].d < d) i++; const a = P[i - 1], b = P[i], L = b.d - a.d || 1, k = clamp((d - a.d) / L, 0, 1), dx = (b.x - a.x) / L, dz = (b.z - a.z) / L, W = this.mode.world, x = a.x + (b.x - a.x) * k, z = a.z + (b.z - a.z) * k, o = V(x - dz * side, 0, z + dx * side); return W.nav[W.cellAt(o.x, o.z)] || !W.clear(x, z, o.x, o.z) ? V(x, 0, z) : o; }
  // where trouble will probably come from while nothing has been seen
  guess(dist) { const c = this.threat; if (c) return [c]; const M = this.mode, q = this.centroid(_b), t = M.cq ? M.cq.front(this.team, q) : M.c, d = Math.hypot(t.x - q.x, t.z - q.z), up = this.team === 0 ? -1 : 1, x = d > 30 ? (t.x - q.x) / d : 0, z = d > 30 ? (t.z - q.z) / d : up, X = q.x + x * (dist + 30), Z = q.z + z * (dist + 30); return [{ eye: V(X, M.terrain.height(X, Z) + 1.5, Z) }]; }

  // ---------- contact ----------
  fight(dt, men, foes, cen) {
    const M = this.mode, T = M.tac, main = foes[0], dist = flat(cen, main.pos), P = M.player, mine = this.auto ? null : this.order === 'follow' ? P.pos : this.anchor; this.path = null; this.alarm = M.time; if (!M.cq) this.objT = Math.min(this.objT, 20); this.lastFight = M.time; this.strike = null; if (this.auto && !this.support && !(M.cq && (!this.pt || flat(main.pos, this.pt.pos) > this.pt.r + 20))) { this.obj = main.pos.clone(); this.hunt = true; this.huntT = 0; if (!M.cq) this.objT = 50; }
    const covered = u => u.order && u.order.type === 'cover', W = M.world, TH = W.houseAt(main.pos);
    // the enemy sits in a house and we are close: break in
    if (TH && !this.breach && TH.doors.length && (this.brT = (this.brT || 0) - dt) <= 0 && men.length > 1 && flat(cen, TH.mid) < 45 && (this.auto ? !this.support && !(this.house && W.houseAt(cen) === this.house) : this.order === 'move' && this.house === TH) && men.reduce((q, u) => q + u.supp, 0) / men.length < 0.7) { this.brT = rnd(18, 28); this.startBreach(TH, men, foes); men = men.filter(u => !this.breach.team.includes(u)); if (!men.length) return; }
    // caught near an empty house: get inside and shoot from the windows for a while
    if (this.auto && !this.house && !this.breach && !TH && (this.hsT = (this.hsT || 0) - dt) <= 0) { this.hsT = 25; if (Math.random() < (this.support ? 0.9 : 0.45)) { let b = null, bd = 26; for (const H of W.houses) { const d = flat(H.mid, cen); if (d < bd && H.win.length > 3 && flat(H.mid, main.pos) > 22 && !M.squads.some(q => q.house === H)) { bd = d; b = H; } } if (b) { this.house = b; this.garT = this.support ? rnd(50, 80) : rnd(20, 40); } } }
    // we hold a house: fight from the windows until it is time to move on
    if (this.house && !this.breach && TH !== this.house && flat(cen, this.house.mid) < 30) { this.garT -= dt; if (M.cq && this.auto && this.pt && flat(this.house.mid, this.pt.pos) > this.pt.r) this.garT -= dt * 2; if (!this.auto || this.garT > 0) { this.garrison(men, foes); for (const u of men) u.coverFire = false; return; } this.house = null; this.manT = 0; }
    // 1. everybody gets behind something that really hides him from the main threat
    for (const u of men) {
      u.chk = (u.chk || 0) - dt; const o = u.order, leash = mine ? (this.order === 'follow' ? 24 : 18) : 0; let need = !covered(u);
      if (!need && u.chk <= 0) { u.chk = rnd(1.6, 2.6); _e.set(o.cover.p.x, o.cover.p.y + 0.8, o.cover.p.z); if (M.los(main.eye, _e)) need = true; else if (!o.pk && u.gap(o.point) < 1.5) { o.pk = T.peek(o.cover, main.eye); if (!o.pk && !this.support) { need = true; u.nudge = true; } } else if (o.pk && !o.pk.up && !M.los(_e.set(o.pk.x, o.cover.p.y + 1.35, o.pk.z), main.eye)) o.pk = T.peek(o.cover, main.eye); if (leash && flat(o.point, mine) > leash + 5) need = true; }
      if (!need || (u.order && u.order.type === 'prone' && u.chk > 0)) continue;
      let here = leash && flat(u.pos, mine) > leash ? mine : u.pos; const dm = flat(u.pos, main.pos); if (u.nudge && !leash && dm > 25) here = V(u.pos.x + (main.pos.x - u.pos.x) / dm * 11, 0, u.pos.z + (main.pos.z - u.pos.z) / dm * 11); u.nudge = false;
      const r = T.pick(u, here, leash && here === mine ? 14 : 17, foes); if (r) this.give(u, r, true); else { u.order = { type: 'prone', point: leash && here === mine ? this.ring(mine, men.indexOf(u), 6) : spotOf(u) }; } u.chk = rnd(1.6, 2.6);
    }
    // 2. losing badly: pull back once
    this.backT -= dt; const n = men.length; if (this.auto && !this.routed && this.mor < 0.6 && n <= this.start / 2 && foes.length >= n + 1 && this.backT <= 0 && M.enemyLeft > 3) { this.backT = 60; this.house = null; const k = 22 / (dist || 1), c = M.world.place(V(cen.x - (main.pos.x - cen.x) * k, 0, cen.z - (main.pos.z - cen.z) * k)); let any = false; for (const u of men) { const r = T.pick(u, c, 13, foes); if (r) { this.give(u, r, true); any = true; } } if (any) { this.manT = rnd(12, 18); if (this.team === 0) M.callout(men[0], 'Falling back!'); return; } }
    // 3. fire and movement: half the squad shoots, the other half makes one short dash, then they swap
    const moving = men.filter(u => u.order.dash && u.gap(u.order.point) > 1.5); for (const u of men) u.coverFire = moving.length > 0 && !moving.includes(u);
    this.manT -= dt; if (this.auto && (this.helpT -= dt) <= 0 && dist < 130 && dist > 25) { this.helpT = rnd(35, 50); this.askHelp(main, cen, dist); }
    const fixing = this.fixT > M.time && this.helper && this.helper.alive().length > 1 && this.helper.strike; if (fixing) for (const u of men) u.coverFire = true;
    const stale = M.time - (M.lastHit || 0) > 16, byVeh = this.veh && !this.veh.dead && flat(this.veh.pos, cen) < 24 && Math.abs(this.veh.speed) > 0.5, push = fixing || byVeh ? false : this.auto ? !this.support || stale || dist > 80 || M.enemyLeft <= 3 : this.order === 'move' && flat(cen, this.anchor) > 9;
    const holdPt = M.cq && this.auto && this.pt && flat(cen, this.pt.pos) < this.pt.r, away = M.cq && this.auto && this.obj && this.pt && !holdPt;
    if (holdPt && !TH && flat(main.pos, this.pt.pos) > this.pt.r + 25) return; // on the point: stay on it
    if (this.manT > 0 || !(push || (away && !fixing && !byVeh)) || moving.length || T.budget <= 0) return; const calm = men.reduce((s, u) => s + u.supp, 0) / n; if (calm > (stale ? 0.8 : 0.6)) { this.manT = 1; return; }
    const mob = men.filter(u => u.role !== 'gunner' && u.role !== 'marksman'), g = (mob.length > 1 && dist < 110 ? mob : men).filter(u => u.ft === this.turn), team = g.length ? g : mob.length && dist < 110 ? mob : men, tc = V(); for (const u of team) tc.add(u.pos); tc.divideScalar(team.length); T.budget--;
    let goal = main.pos; if (!this.auto) goal = this.anchor; else if (away && !TH && (this.turn === 'A' || flat(cen, this.obj) > 60) && flat(cen, this.obj) > 12) goal = this.obj; else if (this.turn === 'B' && dist > 30 && n >= 3 && !TH) { // the second team works its way round the side
      if (!this.side) { this.side = Math.random() < 0.5 ? 1 : -1; if (this.team === 0) M.callout(team[0], `Going ${this.side > 0 ? 'right' : 'left'}, cover me!`); } const dx = (main.pos.x - cen.x) / dist, dz = (main.pos.z - cen.z) / dist, w = clamp(dist * 0.6, 22, 45); goal = M.world.place(V(main.pos.x - dz * this.side * w - dx * 8, 0, main.pos.z + dx * this.side * w - dz * 8)); if (flat(tc, goal) < 12) goal = main.pos; }
    { const D = flat(tc, goal); if (D > 65) goal = M.world.place(V(tc.x + (goal.x - tc.x) * 60 / D, 0, tc.z + (goal.z - tc.z) * 60 / D)); }
    const R = T.route(tc, goal, foes.map(f => f.eye)); let sent = 0;
    for (const reach of stale || TH || away ? [24, 16, 11] : [17, 11, 24]) { const c = this.along(R, Math.min(R.len, reach), 0); for (const u of team) { if (u.order.dash && u.gap(u.order.point) > 1.5) continue; const r = T.pick(u, c, 9, foes, 1e9, 7); if (r && r.c !== u.cover && flat(r.c.p, goal) < flat(u.pos, goal) - 3) { this.give(u, r, true); sent++; } } if (sent) break; }
    // nothing to hide behind up there: put smoke down first if we have it, or sprint a few metres and drop flat
    if (!sent && dist > 28 && M.time - (main.los || -99) < 5 && this.screen(men, tc, main.eye, Math.min(20, dist * 0.45))) { this.manT = 3.6; return; }
    if (!sent && (dist > 24 || !this.auto)) team.forEach((u, i) => { if (u.supp > 0.7) return; if (u.cover) { u.cover.taken = null; u.cover = null; } u.order = { type: 'prone', point: this.along(R, Math.min(R.len, rnd(10, 14)), (i - (team.length - 1) / 2) * 3.5), dash: true }; u.chk = rnd(4, 6.5); sent++; });
    this.turn = this.turn === 'A' ? 'B' : 'A'; this.manT = sent ? (stale || TH || away ? rnd(1.2, 2.5) : rnd(2.2, 4.2)) : 1.5; if (sent && Math.random() < 0.6) M.callout(team[0], Math.random() < 0.5 ? 'Moving, cover me!' : 'Moving up!');
  }
}

// turning with weight: eases in and out instead of starting and stopping dead
export function swing(u, to, dt, k, max) { const d = Math.atan2(Math.sin(to - u.yaw), Math.cos(to - u.yaw)); u.yv = (u.yv || 0) + (clamp(d * k, -max, max) - (u.yv || 0)) * clamp(dt * 9, 0, 1); u.yaw += Math.abs(u.yv * dt) > Math.abs(d) && Math.abs(d) < 0.05 ? d : u.yv * dt; }
// Your line of fire belongs to you. Nobody stands in it or walks through it while you aim or shoot: a spot inside it is moved to its edge, and whoever has to cross it
// goes round behind your back, or waits at the edge when he is further out.
const _lane = { x: 0, z: 0, up: null, stop: false, fast: 0 };
function keepLane(M, u, dt, goal, speed) {
  const P = M.player; if (!active(P) || P.vehicle || Math.abs(P.pos.y - u.pos.y) > 3) return null; const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw), x = u.pos.x - P.pos.x, z = u.pos.z - P.pos.z, f = x * fx + z * fz, s = x * -fz + z * fx, hot = M.time - (M.shotAt || -9) < 2.5 || M.ads > 0.4, reach = hot ? 32 : 7; if (f < -4 || f > reach + 6 || Math.abs(s) > reach) { u.laneS = 0; return null; }
  const half = q => 1.05 + Math.max(0, q) * (hot ? 0.045 : 0.03), W = M.world, H = W.houseAt(u.pos), G = _lane; G.stop = false; G.fast = 0; G.up = goal && goal.up || W.upper(u.pos); if (H && H !== W.houseAt(P.pos)) return null; // indoors somewhere else: walls are between you
  const inn = f > 0.2 && f < reach && Math.abs(s) < half(f), at = (q, l) => { G.x = P.pos.x + fx * q - fz * l; G.z = P.pos.z + fz * q + fx * l; return G; };
  if (inn) { u.laneS = u.laneS || (Math.abs(s) > 0.15 ? Math.sign(s) : u.id & 1 ? 1 : -1); G.fast = hot ? 4 : 2.6; u.laneT = 1.2; const t = at(f - (f < 5 ? 0.6 : 0), u.laneS * (half(f) + 0.7)); if (u.stuckT > 0.5) u.laneS = -u.laneS; return t; } // out of it, the short way
  if ((u.laneT = (u.laneT || 0) - dt) > 0 && u.laneS && (!goal || speed <= 0)) { G.stop = true; return at(f, s); } u.laneS = 0; if (!goal || speed <= 0) return null;
  const gx = goal.x - P.pos.x, gz = goal.z - P.pos.z; let gf = gx * fx + gz * fz, gs = gx * -fz + gz * fx; const gin = gf > 0.2 && gf < reach && Math.abs(gs) < half(gf); if (gin) gs = (Math.sign(s) || 1) * (half(gf) + 0.6); // the place itself is in the way: beside it, on his side
  const cross = Math.sign(gs) !== Math.sign(s) && f > -0.5 && (() => { const k = s / (s - gs), q = f + (gf - f) * k; return q > -0.6 && q < reach; })();
  if (cross) { if (f < 9 || !hot) { at(-1.9, (f > -1 ? Math.sign(s) * 1.2 : 0)); return G; } if ((u.waitL = (u.waitL || 0) + dt) < 4 && Math.abs(s) < half(f) + 2.5) { G.stop = true; return at(f, s); } } else u.waitL = 0;
  return gin ? at(gf, gs) : null;
}

// ======================= soldier =======================
export function aiUpdate(M, u, dt) {
  if (u.host) { M.raid.follow(u, dt); return; } if (u.hop && !u.dead && !u.downed) { hopping(M, u, dt); return; }
  if (u.ride) { if (u.dead || u.downed) (u.ride.heli ? u.ride : M.motor).drop(u.ride, u); else { u.supp = 0; look(M, u, dt); const q = u.squad; if (q && (q.thinkT -= dt / Math.max(1, q.alive().length)) <= 0) { q.thinkT = 0.5; q.think(0.5); } return; } }
  if (u.dead) { lying(M, u, dt, 0); return; }
  if (u.downed) { downedUpdate(M, u, dt); return; }
  u.supp = Math.max(0, u.supp - dt * 0.3); if (u.limp > 0) u.limp -= dt; const sq = u.squad, now = M.time, W = M.world; if (sq && sq.step && sq.step(u, dt)) return; /* night raid: see guards.js and team.js */
  const dice = !!(sq && sq.farOn) && !(u.role === 'rocketeer' && u.rockets > 0); if (dice || u.calm) u.seen = 0; else look(M, u, dt); /* see farwar.js */ if (sq && !u.calm && (sq.thinkT -= dt / Math.max(1, sq.alive().length)) <= 0) { const k = sq.farOn ? 0.9 : sq.beat || 0.5; sq.thinkT = k; sq.think(k); }
  const o = u.order || (u.order = { type: 'kneel', point: spotOf(u) }), threat = sq && sq.threat, fresh = threat && now - threat.t < 12;

  // ---------- where to go ----------
  let goal = o.point || null, speed = 0, tol = 0.55, crouch = 0, prone = false; const left = goal ? u.gap(goal) : 0;
  if (o.type === 'revive') {
    const pt = o.target; if (!pt.downed || pt.dead) { u.order = null; if (u.reviving) { u.reviving = null; } return pose(M, u, dt, 0); }
    if (u.gap(pt.pos) > 1.1) { goal = pt.pos; speed = 5.4; tol = 1; } else { goal = null; crouch = 1; u.reviving = pt; pt.beingRevived = true; pt.reviveT = (pt.reviveT || 0) + dt; u.yaw = turnTo(u.yaw, Math.atan2(u.pos.x - pt.pos.x, u.pos.z - pt.pos.z), dt * 5); if (pt.reviveT >= (u.role === 'medic' ? 2.2 : 4)) { M.revive(pt, u); u.order = null; u.reviving = null; } }
  } else {
    if (u.reviving) { u.reviving.beingRevived = false; u.reviving = null; }
    const far = left > tol; if (o.type === 'march') { speed = o.hurry || left > 12 ? 5.6 : left > 4 ? (M.cq ? 5.2 : 3.8) : 2.4; tol = 1.1; if (o.pace) speed = left > 14 ? Math.max(o.pace, 5.6) : Math.min(o.pace, 1.2 + left); if (o.with) { speed = clamp(Math.abs(o.with.speed) + left * 1.1, 1.5, 5.8); tol = 0.6; } } else if (o.type === 'prone') { prone = left < 3; speed = far ? (left > 3 ? 5.2 : 0.9) : 0; } else if (o.type === 'clear') { speed = left > 9 ? 5 : 3; tol = 0.6; } else if (o.type === 'trail') { speed = o.pace; tol = 0.25; crouch = o.low ? 1 : 0; } else if (o.type === 'entry') { speed = 3.4; tol = 0.35; if (!far) { speed = 0; crouch = 0.35; } } else if (o.type === 'stand') { speed = far ? o.pace || 1.3 : 0; tol = 0.45; crouch = o.low ? 1 : 0; } else { speed = o.dash || fresh ? 5.6 : 3.6; if (!far || (left < 1.4 && o.type === 'kneel')) { speed = 0; crouch = 1; } }
    // caught in the open with rounds cracking past: hit the dirt for a moment instead of jogging on
    u.dirt = (u.dirt || 0) - dt; u.dirtCd = (u.dirtCd || 0) - dt; if (far && left > 6 && u.supp > 0.6 && u.dirtCd <= 0) { u.dirt = rnd(1.2, 2.6); u.dirtCd = 6; } if (u.dirt > 0) { prone = true; speed = 0; }
  }
  // ---------- hiding and coming up to shoot ----------
  let exposed = o.type !== 'cover', lean = null; const atCover = o.type === 'cover' && (u.gap(o.point) < 0.7 || (u.leaning && u.gap(o.point) < 3));
  if (u.fixed) { goal = null; speed = 0; u.dirt = 0; prone = false; }
  if (atCover) {
    if (fresh && o.pk && u.reloadT <= 0) {
      if (u.show > 0) { u.show -= dt; exposed = true; if (o.pk.up) crouch = 0; else { lean = o.pk; crouch = 0.35; } if (u.supp > 0.75 || u.show <= 0) { u.show = 0; u.hide = rnd(0.35, 1.1) * (u.coverFire ? 0.5 : 1) * (1 + (1 - sq.mor) * 1.4) + u.supp * 1.5; } }
      else { u.hide -= dt * (u.seen > 0 && u.supp < 0.45 ? 3 : 1); crouch = 1; if (u.hide <= 0) { u.show = rnd(2, 3.8) * (u.coverFire ? 1.6 : 1); u.burst = 0; u.burstGap = rnd(0, 0.15); } if (u.mag < u.W.mag * 0.35 && u.reloadT <= 0) u.reloadT = u.W.reload; }
    } else crouch = o.cover.house && u.supp < 0.3 && u.reloadT <= 0 && !u.ducks ? 0 : 1; // at a window with nothing to shoot at: keep a lookout
    if (lean) { goal = lean; speed = 3; tol = 0.3; u.leaning = true; } else if (u.leaning) { goal = o.point; speed = 3.6; tol = 0.4; if (u.gap(o.point) < 0.5) u.leaning = false; }
  } else u.leaning = false;
  // a grenade beats every other plan
  let nade = false; for (const n of M.nades) if (!n.smoke && !n.bang && n.t < 2.6 && flat(n.pos, u.pos) < 7.5 && Math.abs(n.pos.y - u.pos.y) < 2.6 && (flat(n.pos, u.pos) < 1.5 || M.los(_a.copy(n.pos).setY(n.pos.y + 0.4), u.chest(_e)))) { const d = flat(n.pos, u.pos) || 1; goal = _b.set(u.pos.x + (u.pos.x - n.pos.x) / d * 5, 0, u.pos.z + (u.pos.z - n.pos.z) / d * 5); goal.up = W.upper(u.pos); if (W.onStairs(u.pos)) goal.up = null; nade = true; speed = 6; tol = 0.3; crouch = 0; prone = false; exposed = false; if (!(u.yell > now)) { u.yell = now + 5; M.callout(u, 'Grenade!'); } }
  for (const v of M.vehicles) if (v.dead && v.heat > 0.12 && !nade && (v.pos.x - u.pos.x) ** 2 + (v.pos.z - u.pos.z) ** 2 < 40 && v.dist(u.pos) < 2.3) { const ex = u.pos.x - v.pos.x, ez = u.pos.z - v.pos.z, e = Math.hypot(ex, ez) || 1; goal = _b.set(u.pos.x + ex / e * 4, 0, u.pos.z + ez / e * 4); goal.up = null; speed = 5; tol = 0.3; crouch = 0; prone = false; lean = null; } // away from the flames
  if (prone && !(o.type === 'prone' || u.dirt > 0)) prone = false;
  // an enemy in plain sight: shoot while walking, or stop right there if he is close, instead of running past him
  let engage = false; if (u.seen > 0 && active(u.target) && goal && speed > 0 && !nade && !lean && !u.leaning && o.type !== 'revive' && u.reloadT <= 0) { const td = u.pos.distanceTo(u.target.pos); if (M.raid && u.team === 0 && !M.raid.free(u, false)) { /* weapons tight: carry on quietly */ } else if (td < 16) { engage = true; speed = o.type === 'clear' ? 1.2 : o.type === 'entry' ? 2.4 : 0; crouch = o.type === 'entry' ? 0.15 : 0.4; } else if ((sq.rout > 0 || sq.leave > M.time) && td > 30) { /* running away */ } else if (td < 60 && left > 3) { engage = true; speed = Math.min(speed, 2.8); }
    else if (left > 4) { u.haltCd = (u.haltCd || 0) - dt; if (u.haltCd <= 0) { u.halt = rnd(1.3, 2.4); u.haltCd = u.halt + rnd(1.8, 3); } if ((u.halt = (u.halt || 0) - dt) > 0) { engage = true; speed = 0; crouch = 0.5; } } /* further off: stop, a few aimed shots, on again */ if (engage) exposed = true; }

  // ---------- walking ----------
  let moving = 0, wx = 0, wz = 0, want = 0; u.vel.set(0, 0, 0); if (u.limp > 0) speed *= 0.6;
  if (o.type === 'revive') { if (goal) goal.up = W.upper(goal); } if (prone && W.onStairs(u.pos)) prone = false;
  if (u.team === 0 && !nade && !(o.type === 'entry' || o.type === 'stack' || (o.type === 'trail' && !(M.ads > 0.4)))) { const g = keepLane(M, u, dt, goal, speed); if (g) { goal = g; tol = 0.35; if (g.stop) speed = 0; else if (g.fast) { speed = Math.max(speed, g.fast); prone = false; crouch = Math.min(crouch, 0.3); } } }
  if (goal && speed > 0) {
    let dx = goal.x - u.pos.x, dz = goal.z - u.pos.z, d = Math.hypot(dx, dz); const gap = u.gap(goal);
    if (gap > tol) {
      d = d || 1;
      u.navT = (u.navT || 0) - dt; const jump = !u.navGoal || Math.hypot(u.navGoal.x - goal.x, u.navGoal.z - goal.z) > 1.5 || u.navGoal.up !== (goal.up || null);
      if ((u.navT <= 0 || (jump && u.navT < 0.9)) && W.budget > 0) { u.navT = 1.2 + Math.random() * 0.6; u.navGoal = { x: goal.x, z: goal.z, up: goal.up || null }; u.route = W.walk(u.pos, goal); if (u.route) W.budget--; }
      while (u.route && u.route.length && flat(u.pos, u.route[0]) < 0.45) u.route.shift(); const w = u.route && u.route[0]; if (w) { dx = w.x - u.pos.x; dz = w.z - u.pos.z; d = Math.hypot(dx, dz) || 1; }
      let sp = prone ? Math.min(speed, 0.9) : speed * (u.prone > 0.4 ? 0.25 : 1), vx = dx / d, vz = dz / d; if (!nade && !(o.type === 'trail' && o.go)) sp = Math.min(sp, 0.9 + Math.sqrt(8 * Math.max(0, gap - tol))); // ease off before he gets there
      for (const q of sq.members) if (q !== u && active(q)) { const ex = u.pos.x - q.pos.x, ez = u.pos.z - q.pos.z, e = Math.hypot(ex, ez); if (e < 1.5 && e > 0.01) { vx += ex / e * (1.5 - e) * 0.7; vz += ez / e * (1.5 - e) * 0.7; } }
      wx = vx * sp; wz = vz * sp; want = sp;
    }
  }
  // a body with weight: it takes a moment to get going, to stop and to change direction, and slows down for sharp corners
  { const m = u.mv || (u.mv = { x: 0, z: 0 }), inside = W.houseAt(u.pos) || W.onStairs(u.pos), v = Math.hypot(m.x, m.z); if (want > 2 && v > 1.5 && !nade) { const k = (m.x * wx + m.z * wz) / v / (Math.hypot(wx, wz) || 1), q = clamp(0.72 + 0.28 * k + 0.1, 0.45, 1); wx *= q; wz *= q; }
    const ax = wx - m.x, az = wz - m.z, a = Math.hypot(ax, az), lim = (nade ? 22 : inside ? 20 : want < v ? 11 : 8.5) * dt, k = a > lim ? Math.max(lim / a, inside ? dt * 9 : dt * 3) : 1; m.x += ax * Math.min(1, k); m.z += az * Math.min(1, k);
    if (Math.hypot(m.x, m.z) > 0.06 || want > 0) {
      const x0 = u.pos.x, z0 = u.pos.z; u.pos.x += m.x * dt; u.pos.z += m.z * dt; M.collide(u.pos); u.vel.set((u.pos.x - x0) / dt, 0, (u.pos.z - z0) / dt); moving = Math.hypot(u.vel.x, u.vel.z); if (moving < Math.hypot(m.x, m.z) * 0.6) { m.x += (u.vel.x - m.x) * Math.min(1, dt * 10); m.z += (u.vel.z - m.z) * Math.min(1, dt * 10); }
      if (want > 0 && moving < want * 0.3 && v > want * 0.02 && (u.goT = (u.goT || 0) + dt) > 0.4) { u.stuckT += dt; if (u.stuckT > 1.2) { u.pos.x += rnd(-0.4, 0.4); u.pos.z += rnd(-0.4, 0.4); M.collide(u.pos); if (u.stuckT > 2.5) { u.stuckT = 0; if (!busy(u)) u.order = null; u.route = null; u.navT = 0; } } } else if (want <= 0 || moving >= want * 0.3) { u.stuckT = 0; u.goT = 0; }
      if (want > 0.5 && moving > 0.3 && !lean && !engage && !(u.leaning && fresh) && o.face === undefined) swing(u, Math.atan2(-m.x, -m.z), dt, 7, 6.5);
    } else { m.x = m.z = 0; u.stuckT = 0; } }
  u.crouch += ((moving > 2.5 ? Math.min(crouch, 0.3) : crouch) - u.crouch) * clamp(dt * 7, 0, 1); u.prone += ((prone ? 1 : 0) - u.prone) * clamp(dt * 5, 0, 1);
  if (dice) { u.aiming = false; if (u.reloadT > 0) u.reloadT -= dt; u.mesh.position.set(u.pos.x, u.pos.y, u.pos.z); u.stride += moving * dt * 1.6; if (moving < 0.4 && threat) u.yaw = turnTo(u.yaw, Math.atan2(u.pos.x - threat.pos.x, u.pos.z - threat.pos.z), dt * 3); return; }
  shootUpdate(M, u, dt, exposed && (speed < 3.1 || o.type === 'prone'), moving, threat, fresh);
  if (o.face !== undefined && !u.aiming && !u.reviving) { swing(u, o.face, dt, 5, 4.2); u.pitch += ((o.tilt || 0) - u.pitch) * clamp(dt * 4, 0, 1); } else if (moving < 0.4 && !u.reviving && !u.aiming) keepWatch(M, u, dt, sq); else if (!u.aiming) u.pitch += (0 - u.pitch) * clamp(dt * 4, 0, 1);
  pose(M, u, dt, moving);
}

// nothing to shoot at: everybody watches his own direction (one of them the rear), and checks windows and corners
const SECTOR = [0, 0.7, -0.7, 1.5, Math.PI];
function keepWatch(M, u, dt, sq) {
  u.scanT = (u.scanT || 0) - dt;
  if (u.scanT <= 0) {
    u.scanT = rnd(1.8, 4); const w = u.order && u.order.type === 'cover' && u.order.cover.house ? u.order.cover : null, i = sq.members.indexOf(u) % 5; let a; u.scanP = 0;
    if (w) a = Math.atan2(-w.nx, -w.nz) + rnd(-0.6, 0.6); else { const g = sq.guess(40)[0].eye; a = Math.atan2(u.pos.x - g.x, u.pos.z - g.z) + (M.time - sq.alarm < 12 ? SECTOR[i] * 0.4 : SECTOR[i]) + rnd(-0.35, 0.35); }
    const l = M.world.houses.filter(h => { const d = flat(h.mid, u.pos); return d > 9 && d < 90; }); u.scanP = w && w.p.up ? -0.12 : 0;
    if (l.length && Math.random() < 0.6) for (let k = 0; k < 4; k++) { // a window he can really see, roughly in his direction
      const h = l[Math.floor(Math.random() * l.length)], c = h.win[Math.floor(Math.random() * h.win.length)]; if (!c) continue; const dx = c.p.x - u.pos.x, dz = c.p.z - u.pos.z, d = Math.hypot(dx, dz); if (dx * c.nx + dz * c.nz > 0) continue; const y = Math.atan2(-dx, -dz); if (Math.cos(y - a) < 0.55) continue;
      const e = u.eye(V()), q = V(c.p.x, c.p.y + 1.3, c.p.z); if (!M.los(e, q)) continue; a = y; u.scanP = Math.atan2(q.y - e.y, d); break; }
    u.scan = a;
  }
  if (u.scan !== undefined) swing(u, u.scan, dt, 3.2, 2.1); u.pitch += ((u.scanP || 0) - u.pitch) * clamp(dt * 3, 0, 1);
}

function look(M, u, dt) { const RD = M.raid;
  u.thinkT -= dt; if (u.thinkT > 0) return; u.thinkT = 0.2 + Math.random() * 0.12; const sq = u.squad, eye = u.eye(V()), fx = -Math.sin(u.yaw), fz = -Math.cos(u.yaw); let best = null, bd = 1e9, front = 1, head = false;
  for (const o of M.foesOf(u.team)) {
    const dx = o.pos.x - u.pos.x, dz = o.pos.z - u.pos.z, d = Math.hypot(dx, dz) || 0.1; if (d > 230 || ((RD || M.op) && d > (RD || M.op).sight(u, o, sq.contacts.has(o)))) continue; const known = sq.contacts.has(o), v = Math.hypot(o.vel.x, o.vel.z), f = (dx * fx + dz * fz) / d;
    if (f > -0.1 || d < 4 || known) {
      const hid = (o.prone > 0.5 ? 0.4 : o.crouch > 0.5 ? 0.62 : 1) * (v > 3 ? 1.15 : 1); if (d < 195 * hid * (known ? 1.25 : 1)) {
        const chest = M.los(eye, o.chest(_a)); if (chest || M.los(eye, o.eye(_a))) {
          sq.report(o, u); if (o.vehicle && u.role !== 'rocketeer' && !o.K.small) continue; let s = d + (o.vehicle ? (u.role === 'rocketeer' && u.rockets > 0 ? -90 : 70) : 0) - (o === u.target ? 14 : 0) - (o.target === u ? 12 : 0) - (d < 25 ? 30 : 0); for (const q of sq.members) if (q !== u && q.target === o && q.seen > 0 && active(q)) s += 22; // spread the squad over all of them
          if (s < bd) { bd = s; best = o; front = f; head = !chest; } continue; } } }
    // not seen, but running feet carry (crouching is quiet)
    if (!(o.crouch > 0.5) && ((v > 3 && d < 17) || (v > 1.8 && d < 8)) && Math.random() < 0.35) { sq.hear(o, d); if (moveless(u) && !(u.seen > 0)) { u.scan = Math.atan2(-dx, -dz) + rnd(-0.15, 0.15); u.scanP = 0; u.scanT = 2; } }
  }
  if (best) { u.head = head; if (best !== u.target || u.seen <= 0) { const d = u.pos.distanceTo(best.pos), hot = u.target === best || M.time - sq.alarm < 8; u.react = (0.16 + (1 - u.skill) * 0.55 + Math.random() * 0.22) * clamp(d / 70, 0.45, 1.15) * (hot ? 0.7 : 1) + (front < 0.3 ? 0.35 : 0) + (RD && u.team === 1 ? 0.22 : 0); u.target = best; u.burst = 0; u.burstGap = 0; } u.seen = 1; } else { u.seen = 0; if (u.target && !active(u.target)) u.target = null; }
}
const moveless = u => Math.hypot(u.vel.x, u.vel.z) < 0.5;

// is there nothing between him and the spot, except perhaps what the enemy hides behind?
function lineOpen(M, eye, p) { const d = eye.distanceTo(p); if (d < 6) return M.los(eye, p); const dir = _b.copy(p).sub(eye).divideScalar(d); return !M.raycastStatic(eye, dir, Math.max(5, d - 4)); }

function shootUpdate(M, u, dt, may, moving, threat, fresh) {
  u.aiming = false; if (u.react > 0) u.react -= dt; if (u.stun > M.time) return; // blinded by a flashbang
  if (u.reloadT > 0) { u.reloadT -= dt; if (u.reloadT <= 0) u.mag = u.W.mag; return; } if (u.reviving) return; const now = M.time, sq = u.squad;
  const has = u.target && active(u.target) && u.seen > 0; let aim = null, blind = false; const eye = u.eye(V());
  if (has) aim = u.head ? u.target.eye(V()) : u.target.chest(V());
  else if (sq) { // nobody in view: keep heads down where one was last seen, but only through a clear line
    u.bcT = (u.bcT || 0) - dt; if (u.bcT <= 0) { u.bcT = 0.45; u.bc = null; if (may) { const l = [...sq.contacts.values()].filter(c => c.los && now - c.los < 8 && flat(c.pos, u.pos) < 150).sort((a, b) => b.los - a.los), k = sq.members.indexOf(u); for (let i = 0; i < Math.min(3, l.length); i++) { const c = l[(i + k) % Math.min(3, l.length)]; if (lineOpen(M, eye, _a.copy(c.eye))) { u.bc = c; break; } } } }
    if (u.bc && now - u.bc.los < 8) { aim = V(u.bc.eye.x, u.bc.eye.y - 0.25, u.bc.eye.z); blind = true; }
  }
  if (!aim) { if (fresh && u.order && u.order.type === 'cover' && u.order.pk && u.show > 0 && u.show < 1.6 && u.bcT > 0.4) u.blk = (u.blk || 0) + 1; if (u.blk > 2) { u.blk = 0; u.order.pk = null; u.chk = 0; u.show = 0; } return; } // came up and saw nothing a few times: find a better place
  u.blk = 0; const dx = aim.x - u.pos.x, dz = aim.z - u.pos.z, d = Math.hypot(dx, dz), wy = Math.atan2(-dx, -dz), wp = Math.atan2(aim.y - eye.y, d);
  if (moving < 3.2) { u.aiming = true; u.yaw = turnTo(u.yaw, wy, dt * 7); u.pitch += clamp(wp - u.pitch, -dt * 4, dt * 4); }
  if (!may || (u.react > 0 && !blind)) return; if (M.raid && !M.raid.free(u, blind)) return; if (u.crouch > 0.6 && u.prone < 0.5 && u.order && u.order.type === 'cover') return; // still on the way up
  if (Math.cos(u.yaw - wy) < 0.985 || Math.abs(u.pitch - wp) > 0.09) return; // the rifle has to point at it first
  u.fireT -= dt; const R = u.W;
  if (u.burst > 0) { if (u.fireT <= 0) {
    const dir = aim.sub(eye).normalize(); if (M.world.ray(eye, dir, Math.min(d - 0.8, 7), true) >= 0) { u.burst = 0; u.burstGap = 0.4; u.bc = null; return; } // never into the wall in front of him
    u.burst--; u.fireT = blind ? 0.15 : 0.11; u.mag--; const t = has ? u.target : null;
    // settling on a target takes time: the first shots go wide, and a target that moves sideways keeps them wide
    u.aimT = has ? Math.min(1, (u.aimT || 0) + (R.burst ? 0.07 : 0.3)) : 0; const side = t ? Math.abs(t.vel.x * dz - t.vel.z * dx) / (d || 1) : 0; if (side > 1.5) u.aimT = Math.min(u.aimT, 0.45);
    const err = (0.0045 + (1 - u.skill) * 0.0125) * R.err * (t && !t.ai ? 1 : 0.72) * (2 - 1.25 * u.aimT) + side * (t && !t.ai ? 0.0032 : 0.0012) + (t && !t.ai ? 0.03 * (1 - u.aimT) * clamp(1 - d / 35, 0, 1) : 0) + u.supp * 0.01 + (moving > 1 ? 0.012 : 0) - (u.prone > 0.5 ? 0.0015 : 0) + (t && Math.hypot(t.vel.x, t.vel.z) > 2 ? 0.006 : 0) + (t && (t.crouch > 0.5 || t.prone > 0.5) ? 0.003 : 0) + d * 0.00005 + (blind ? 0.014 : 0) + (M.raid ? M.raid.miss(u, t) : 0);
    dir.x += gauss() * err; dir.y += gauss() * err * 0.8; dir.z += gauss() * err; dir.normalize();
    M.shoot(u, eye, dir, t === M.player ? (9 + u.skill * 9) * (R.burst ? R.dmg : 2.6) : (40 + u.skill * 8) * R.dmg, Math.random() < 0.5); if (M.raid && u.team === 0) M.audio.hush(eye); else M.audio.gunshot(eye, R.burst ? 1 : 1.35); M.fx.muzzle(u.mesh.userData.muzzle.getWorldPosition(V()), 0.35, dir);
    if (u.mag <= 0) { u.reloadT = u.W.reload; u.burst = 0; u.show = 0; u.hide = 2.8; if (Math.random() < 0.6) M.callout(u, 'Reloading!'); }
  } } else if ((u.burstGap -= dt) <= 0) { // long bursts up close, single aimed shots far away
    const r = Math.random(); u.burst = blind ? 2 + Math.floor(r * 3) : d < 14 ? 7 + Math.floor(r * 6) : d < 40 ? 4 + Math.floor(r * 4) : d < 90 ? 3 + Math.floor(r * 3) : 2 + Math.floor(r * 2); u.burst = Math.max(1, Math.round(u.burst * R.burst));
    u.burstGap = (blind ? (u.coverFire ? 0.9 : 2.2) : d < 14 ? 0.12 : d < 40 ? 0.3 : d < 90 ? 0.35 : 0.4) * R.gap * (u.coverFire ? 0.6 : 1) + Math.random() * (d < 14 ? 0.2 : 0.5) + u.supp * 0.8; }
  // a rocket for somebody in a window or a group
  if (u.rockets > 0 && has && d > 22 && d < 160 && !M.world.houseAt(u.pos) && (u.rkT = (u.rkT === undefined ? 3 : u.rkT) - dt) <= 0) {
    const T = u.target, grp = M.foesOf(u.team).filter(o => flat(o.pos, T.pos) < 6).length, mates = M.units.some(o => o.team === u.team && active(o) && flat(o.pos, T.pos) < 11); u.rkT = 1.5;
    if (!mates && (T.vehicle || grp > 1 || M.world.houseAt(T.pos) || Math.random() < 0.15)) { u.rkT = rnd(14, 22); u.rockets--; const k = 0.008 + (1 - u.skill) * 0.014, q = T.pos.clone().addScaledVector(T.vel, d / 82).setY(T.pos.y + (T.vehicle ? 1.1 : 0.5) + d * d * 0.00016).sub(eye).normalize(); q.x += gauss() * k; q.y += gauss() * k * 0.5; q.z += gauss() * k; M.fireRocket(u, eye.clone().addScaledVector(q, 0.8), q.normalize()); u.burst = 0; u.burstGap = 1.5; u.react = 1.2; M.callout(u, 'Rocket out!'); return; }
  }
  if (!u.nadeUsed && blind && d > 10 && d < 30 && Math.random() < dt * 0.3 && !M.world.houseAt(u.pos)) { u.nadeUsed = true; M.throwNade(eye, _a.set(dx, 0, dz).normalize().setY(0.38).normalize(), u); M.callout(u, 'Frag out!'); }
}

// climbing over a wall or through a window, the way the first man went
function hopping(M, u, dt) {
  const h = u.hop; h.t += dt / h.T; const k = Math.min(1, h.t), e = k * k * (3 - 2 * k); u.pos.set(h.a.x + (h.b.x - h.a.x) * e, h.a.y + (h.b.y - h.a.y) * e + Math.sin(k * Math.PI) * h.h, h.a.z + (h.b.z - h.a.z) * e); u.vel.set(0, 0, 0); u.yaw = turnTo(u.yaw, Math.atan2(h.a.x - h.b.x, h.a.z - h.b.z), dt * 7); u.aiming = false; u.crouch += (0.7 * Math.sin(k * Math.PI) - u.crouch) * clamp(dt * 9, 0, 1); pose(M, u, dt, 0); if (k >= 1) { u.pos.copy(h.b); u.hop = null; u.route = null; u.navT = 0; if (u.mv) u.mv.x = u.mv.z = 0; }
}

export function pose(M, u, dt, moving) {
  const cad = Math.PI * (1.45 + moving * 0.27) * Math.min(1, moving / 0.7) * (u.back ? -1 : 1); { const s0 = Math.floor(u.stride / Math.PI), s1 = Math.floor((u.stride + cad * dt) / Math.PI); if (s0 !== s1 && moving > 1.8 && u.pos.distanceToSquared(M.camera.position) < 256) M.audio.step(u.pos, M.floorAt(u.pos), 0.1); }
  u.moveAmt += (clamp(moving / 5, 0, 1) - u.moveAmt) * clamp(dt * 7, 0, 1); if (moving > 0.15) u.stride += cad * dt; else { const e = Math.round(u.stride / Math.PI - 0.5) * Math.PI + Math.PI / 2; u.stride += (e - u.stride) * clamp(dt * 5, 0, 1); } const hot = M.time - (u.squad ? u.squad.alarm : 0) < 20 || !!(M.raid && u.team === 0);
  u.ready = (u.ready || 0) + ((hot && moving < 4.5 ? 1 : 0) - (u.ready || 0)) * clamp(dt * 6, 0, 1);
  // the legs go where he goes, the rifle stays where he looks: sideways and backwards steps
  let sd = 0; if (moving > 0.4 && u.prone < 0.3) { const a = Math.atan2(-u.vel.x, -u.vel.z) - u.yaw; sd = Math.atan2(Math.sin(a), Math.cos(a)); u.back = Math.abs(sd) > (u.back ? 1.5 : 1.9); if (u.back) sd -= Math.sign(sd) * Math.PI; sd = clamp(sd, -1.05, 1.05); } else u.back = false; u.side = (u.side || 0) + (sd - (u.side || 0)) * clamp(dt * 7, 0, 1);
  const k = u.prone * 0.85; u.mesh.position.set(u.pos.x + Math.sin(u.yaw) * k, u.pos.y + u.prone * 0.12, u.pos.z + Math.cos(u.yaw) * k); u.mesh.rotation.y = u.yaw;
  if (u.mesh.visible || !M.cq || u.rise > 0) poseSoldier(u.mesh, u.stride, u.moveAmt, u.crouch * (1 - u.prone), u.pitch, 0, u.ready, u.prone, u.side); if (u.prone < 0.1) u.mesh.rotation.z = u.roll = (u.roll || 0) + (clamp((u.yv || 0) * moving * 0.006, -0.12, 0.12) - (u.roll || 0)) * clamp(dt * 5, 0, 1);
  if (u.rise > 0) { u.rise -= dt; poseFall(u.mesh, Math.max(0, u.rise) * 0.7, u.fall, 0.6); } // getting back on his feet
  else if (u.fl > 0) { u.fl = Math.max(0, u.fl - dt * 2.4); if (u.prone < 0.5) flinch(u.mesh, u.fl, u.hit.x, u.hit.z, u.hit.part); }
}
// on the ground, dead or wounded: falls the way he was hit, follows the slope, and is thrown by explosions
function lying(M, u, dt, wound) {
  const F = u.fall || (u.fall = { lie: 'back1', kind: 'stiff', T: 0.8 }); if (u.dead) u.deadT += dt; u.fallT = (u.fallT || 0) + dt; if (u.fallT > 3 && !wound && u.mesh.userData.fell && u.rested) return; // nothing moves any more
  const K = u.kv; if (K) { u.pos.x += K.x * dt; u.pos.z += K.z * dt; u.air = Math.max(0, (u.air || 0) + K.y * dt); K.y -= 14 * dt; const y = u.pos.y; M.world.collide(u.pos, 0.3); u.pos.y = M.world.surface(u.pos.x, u.pos.z, y + 0.2); if (u.air <= 0) { K.y = 0; const q = Math.exp(-dt * 6); K.x *= q; K.z *= q; if (Math.hypot(K.x, K.z) < 0.15) u.kv = null; } }
  if (!u.slope) { const e = 0.7, s = Math.sin(u.yaw), c = Math.cos(u.yaw), h = (x, z) => M.world.surface(u.pos.x + x * c + z * s, u.pos.z - x * s + z * c, u.pos.y + 0.5), q = v => Math.max(-0.5, Math.min(0.5, v)); u.slope = [q(Math.atan2(h(0, -e) - h(0, e), 2 * e)), q(Math.atan2(h(e, 0) - h(-e, 0), 2 * e))]; }
  u.mesh.position.set(u.pos.x, u.pos.y + (u.air || 0), u.pos.z); u.mesh.rotation.y = u.yaw; poseFall(u.mesh, u.fallT, F, u.crouch || 0, u.slope, wound); if (u.fallT > 3) u.rested = !u.kv;
}

function downedUpdate(M, u, dt) {
  if (!u.beingRevived) u.bleed -= dt; u.beingRevived = false; u.prone = 0; if (u.bleed <= 0) { M.kill(u, u.downedBy); return; }
  lying(M, u, dt, M.time + u.pos.x + 1);
}
