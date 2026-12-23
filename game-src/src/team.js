// Your men in the night raid. They move like a trained entry team:
// in a tight file, exactly where you walked (also over the wall and through the window), each one covering his own direction, the last one watching the rear.
// Sent to a house they stack up beside the door, go in one after the other, everybody into his own corner, then the next room.
import * as THREE from 'three';
import { Squad, active } from './squadai.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = (a, b) => a + Math.random() * (b - a), flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), _e = V();
const GAP = 1.65, SECT = [0.55, -0.6, 0.2, -0.35, 0.5];
const drop = u => { if (u.cover) { u.cover.taken = null; u.cover = null; } };

// a line on the ground, with places where one has to climb
class Trail {
  constructor() { this.p = []; }
  get len() { return this.p.length ? this.p[this.p.length - 1].s : 0; }
  push(x, y, z, hop = null) { const l = this.p[this.p.length - 1]; this.p.push({ x, y, z, s: l ? l.s + Math.hypot(x - l.x, z - l.z) : 0, hop }); if (this.p.length > 260) this.p.splice(0, 60); }
  i(s) { let i = this.p.length - 1; while (i > 0 && this.p[i].s > s) i--; return i; }
  at(s, out) { const i = this.i(s), a = this.p[i], b = this.p[Math.min(i + 1, this.p.length - 1)], k = b.s > a.s ? clamp((s - a.s) / (b.s - a.s), 0, 1) : 0; out.set(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k, a.z + (b.z - a.z) * k); out.i = i; out.dir = b === a ? out.dir || 0 : Math.atan2(a.x - b.x, a.z - b.z); return out; }
  // how far along to wait, never in the middle of a wall; ts: where he already is
  want(s, ts) { const P = this.p; if (!P.length) return s; s = Math.max(P[0].s, s); for (let i = 1; i < P.length; i++) if (P[i].hop && P[i].s > s) { if (P[i - 1].s < s) s = P[i - 1].s; if (ts !== undefined && ts >= P[i].s - 1e-6) return P[i].s; } return s; }
  hop(s0, s1) { const P = this.p; for (let i = 1; i < P.length; i++) if (P[i].hop && P[i].s > s0 + 1e-6 && P[i - 1].s < s1 - 1e-6) return P[i]; return null; }
}

export class Team extends Squad {
  constructor(M) { super(M, 0, 'Alpha', false); this.trail = new Trail(); this.mode2 = 'file'; this.entry = null; this.path = null; this.beat = 0.25; this.stop = 0; this.pv = 0; this.cmd = 0; this.did = 0; this.hotT = -99; }
  begin() { const P = this.mode.player.pos, d = Math.hypot(P.x, P.z) || 1; for (let i = 14; i >= 0; i--) this.trail.push(P.x + P.x / d * i, P.y, P.z + P.z / d * i); this.members.forEach((u, i) => { u.k = i; u.ts = this.trail.len - (i + 1) * GAP; }); }
  rank() { return this.alive().filter(u => !u.post).sort((a, b) => a.k - b.k); }

  // every moment: write down where you walk
  walk(dt) {
    const M = this.mode, P = M.player, T = this.trail; if (!active(P)) return; this.pv += (Math.hypot(P.vel.x, P.vel.z) - this.pv) * Math.min(1, dt * 6); this.stop = Math.hypot(P.vel.x, P.vel.z) > 0.4 || P.vault ? 0 : this.stop + dt;
    if (P.vault) { if (this.vl !== P.vault) { this.vl = P.vault; const v = P.vault; T.push(v.a.x, v.a.y, v.a.z); T.push(v.b.x, v.b.y, v.b.z, { a: v.a.clone(), b: v.b.clone(), h: v.h, T: Math.max(0.7, (v.T || 0.55) * 1.05) }); } return; } this.vl = null;
    const l = T.p[T.p.length - 1]; if (Math.hypot(P.pos.x - l.x, P.pos.z - l.z) < 0.55) return;
    for (let i = T.p.length - 5; i >= 0 && T.len - T.p[i].s < 16; i--) { if (T.p[i + 1].hop) break; const q = T.p[i]; if (Math.hypot(q.x - P.pos.x, q.z - P.pos.z) < 0.8 && Math.abs(q.y - P.pos.y) < 0.6) { T.p.length = i + 1; break; } } // walking back: the line gets shorter, they make room
    T.push(P.pos.x, P.pos.y, P.pos.z);
  }
  // lost touch with the line: join it again where it is nearest
  join(u, T, s) { let b = T.p[0].s, bd = 1e9; for (const q of T.p) { if (q.s > s + 0.01) break; const d = Math.hypot(q.x - u.pos.x, q.z - u.pos.z) + Math.abs(q.y - u.pos.y) * 3; if (d <= bd + 0.3) { bd = Math.min(d, bd); b = q.s; } } return b; }
  // hopelessly stuck where you can't see him: he turns up on the line behind you
  rescue(u, T, s, lag, dt) { const M = this.mode, k = u.lx === undefined ? 9 : Math.hypot(u.pos.x - u.lx, u.pos.z - u.lz); u.lagT = lag > 6 && k < 0.6 ? (u.lagT || 0) + dt : 0; if (k >= 0.6) { u.lx = u.pos.x; u.lz = u.pos.z; } if (u.lagT < 5 || M.raid.seen(u.pos) && u.lagT < 12) return; u.lagT = 0; const q = T.at(Math.max(T.p[0].s, s), V()); u.pos.set(q.x, q.y, q.z); u.ts = s; u.route = null; }
  mark(u, back) { const T = this.trail; if (!T.p.length) return null; const n = this.mode2 === 'file' ? 0 : 0, s = T.want(T.len - back - n, u.ts); const g = u.tg || (u.tg = V()); if (u.ts === undefined || u.ts < T.p[0].s || (u.ts < s && flat(u.pos, T.at(u.ts, g)) > 5)) u.ts = this.join(u, T, s); if (u.ts > s) u.ts = s; this.rescue(u, T, s, s - u.ts + flat(u.pos, T.at(u.ts, g)), 1 / 40); for (let i = 0; i < 4; i++) { T.at(u.ts, g); if (u.ts >= s || flat(u.pos, g) > 1) break; const n2 = Math.min(s, u.ts + 0.9), h = T.hop(u.ts, n2); if (h) { if (flat(u.pos, h.hop.a) < 0.8) { u.hop = { ...h.hop, t: 0, a: u.pos.clone() }; u.ts = h.s; } else g.copy(h.hop.a); break; } u.ts = n2; } return g; }

  // where he goes right now while the team walks in file
  step(u, dt) {
    const o = u.order; if (u.post || !u.file || (o && o.type === 'revive')) { if (o && o.type === 'entry') this.inside(u, o); return false; }
    const M = this.mode, own = this.path, T = own ? own.T : this.trail, list = this.rank(), i = list.indexOf(u), last = i === list.length - 1 && i > 0, H = M.world.houseAt(u.pos), extra = !own && M.raid.host && !M.raid.host.tied ? 1.5 : 0, goal = own ? own.adv - i * GAP : T.len - (i + 1) * GAP - extra, s = T.want(goal, u.on === T ? u.ts : undefined);
    if (u.ts === undefined || u.on !== T) { u.on = T; u.ts = this.join(u, T, s); } u.ts = clamp(u.ts, T.p[0].s, s);
    const g = u.tg || (u.tg = V()); for (let n = 0; n < 5; n++) { T.at(u.ts, g); if (u.ts >= s || flat(u.pos, g) > 1.15) break; const next = Math.min(s, u.ts + 0.8), h = T.hop(u.ts, next); if (h) { if (this.hopT > M.time) { g.copy(h.hop.a); break; } if (flat(u.pos, h.hop.a) < 1.1) { u.hop = { ...h.hop, t: 0, a: u.pos.clone() }; u.ts = h.s; this.hopT = M.time + 0.75; } else g.copy(h.hop.a); break; } u.ts = next; }
    if (!own) this.rescue(u, T, s, s - u.ts + flat(u.pos, g), dt); const lag = s - u.ts + flat(u.pos, g), sneak = !own && M.crouching, v = own ? own.v : this.pv, pace = lag > 7 ? (sneak ? 3.2 : 6) : lag > 3 ? (sneak ? 2.6 : 4.6) : lag > 0.9 ? Math.max(v + 0.35, 1.9) : lag > 0.35 ? 1.5 : 0, still = pace === 0;
    let face; if (lag < 3.4) { const w = Math.sin(M.time * 0.45 + u.k * 2.1) * (still ? 0.32 : 0.12); face = g.dir + (last ? (still || u.k & 1 ? Math.PI - 0.35 : Math.PI + 0.45) : SECT[i % 5] * (H ? 0.7 : 1)) + w; if (last && !still) face = g.dir + Math.sin(M.time * 0.6) * 1.2; }
    if (this.watch && this.watch.t > M.time && still && i === 0) face = Math.atan2(u.pos.x - this.watch.p.x, u.pos.z - this.watch.p.z);
    const q = o && o.type === 'trail' ? o : (u.order = { type: 'trail', point: g }); q.point = g; q.pace = pace; q.go = s - u.ts > 1.6; q.low = sneak || (still && !H && this.stop > 1.6); if (face === undefined) delete q.face; else q.face = face; return false;
  }

  think(dt) {
    const M = this.mode, W = M.world, now = M.time, alive = this.alive(); for (const [e, c] of this.contacts) { if (!c.eye) c.eye = V(c.pos.x, c.pos.y + 1.4, c.pos.z); if (!active(e) || now - c.t > 30) this.contacts.delete(e); } if (!alive.length) return;
    const P = M.player, near = [...this.contacts.values()].map(c => [flat(c.pos, P.pos) + (now - c.t) * 4, c]).sort((a, b) => a[0] - b[0]).map(q => q[1]), known = near.filter(c => !M.raid.quiet(c.unit)); this.threat = known[0] || null; this.medics(alive);
    if (this.cmd !== this.did) { this.did = this.cmd; this.finish(); if (this.order === 'move') this.house ? this.enterHouse(this.house) : this.go(this.anchor); else if (this.order === 'hold') this.spread(this.anchor); }
    for (const u of alive) if (u.post && !(u.order && u.order.type === 'revive')) { u.file = false; this.keepPost(u, dt, known); }
    const men = this.rank().filter(u => !(u.order && u.order.type === 'revive')); if (!men.length) return; if (this.entry) { this.run(dt, men, known); return; }
    const fresh = known.filter(c => now - (c.los || -99) < 5 && flat(c.pos, P.pos) < 70); if (fresh.length) this.hotT = now;
    if (this.path) { const A = this.path; A.v = fresh.length ? 0 : now - this.hotT < 20 ? 4.2 : 2.7; const lead = men[0]; if (lead && flat(lead.pos, A.T.at(Math.max(0, A.adv - 0.01), _e)) < 3.5) A.adv = Math.min(A.T.len, A.adv + A.v * dt * 1.0); if (A.adv >= A.T.len - 0.05 && flat(lead.pos, A.end) < 1.5) { this.path = null; this.spread(A.end); } else { for (const u of men) if (!u.file) { drop(u); u.file = true; } this.fightFrom(men, fresh, A.end); return; } }
    if (this.order === 'follow') { const far = men.some(u => flat(u.pos, P.pos) > 24); if (fresh.length && !far && !W.houseAt(P.pos)) { this.fightFrom(men, fresh, P.pos); return; } if (now - this.hotT > 4 || far || W.houseAt(P.pos)) for (const u of men) if (!u.file) { drop(u); u.file = true; u.ts = undefined; } return; }
    if (this.order !== 'follow') { if (fresh.length) this.fightFrom(men, fresh, this.anchor); else for (const u of men) if (!u.order || (u.order.type === 'cover' && now - this.hotT > 9)) { this.spread(this.anchor); break; } }
  }
  // shooting out in the open: into cover close by, never far from the others
  fightFrom(men, foes, mid) {
    const M = this.mode, T = M.tac; if (!foes.length) return; for (const u of men) { u.chk = (u.chk || 0) - 0.5; if (M.world.houseAt(u.pos)) { if (!u.file && !u.order) u.file = true; continue; } const c = u.order && u.order.type === 'cover'; if (c && u.chk > 0) continue; if (c && !u.order.pk) u.order.pk = T.peek(u.order.cover, foes[0].eye); if (c && u.order.pk && !M.los(foes[0].eye, _e.set(u.order.cover.p.x, u.order.cover.p.y + 0.8, u.order.cover.p.z))) { u.chk = 2; continue; } u.chk = rnd(1.6, 2.6); const r = T.pick(u, u.pos, 7.5, foes, 1e9, 5); if (r && flat(r.c.p, mid) < 15) { u.file = false; this.give(u, r, true); } else if (!u.file && !c) { drop(u); u.order = { type: 'stand', point: u.pos.clone(), low: true }; } }
  }
  // take up positions round a place, everybody looking outwards
  spread(p) {
    const M = this.mode, W = M.world, men = this.rank(), H = W.houseAt(p); men.forEach((u, i) => { u.file = false; drop(u); const a = i / men.length * 6.283 + 0.6, r = H ? 1.8 : 3; let q = V(p.x + Math.cos(a) * r, 0, p.z + Math.sin(a) * r); if (H && W.houseAt(q) !== H) q = V(p.x + Math.cos(a) * 0.9, 0, p.z + Math.sin(a) * 0.9); W.place(q); u.order = { type: 'stand', point: q, pace: 2.6, face: Math.atan2(-Math.cos(a), -Math.sin(a)), low: !H }; });
  }
  route(from, to) { const W = this.mode.world, T = new Trail(), l = [{ x: from.x, z: from.z }, ...(W.walk(from, to) || []), { x: to.x, z: to.z }], G = this.mode; let q = l[0]; T.push(q.x, W.surface(q.x, q.z, from.y + 0.3), q.z); for (const n of l.slice(1)) { const d = flat(q, n), k = Math.max(1, Math.ceil(d / 0.7)); for (let j = 1; j <= k; j++) { const x = q.x + (n.x - q.x) * j / k, z = q.z + (n.z - q.z) * j / k; T.push(x, W.surface(x, z, G.terrain.height(x, z) + 0.4), z); } q = n; } return T; }
  // in file to a place
  go(p) { const men = this.rank(), W = this.mode.world; if (!men.length) return; const end = W.place(V(p.x, 0, p.z)); men.sort((a, b) => flat(a.pos, end) - flat(b.pos, end)).forEach((u, i) => { u.k = i; u.file = true; drop(u); }); this.path = { T: this.route(men[0].pos, end), adv: 1, v: 2.7, end }; }
  finish() { this.entry = null; this.path = null; for (const u of this.members) { if (u.dead) continue; u.file = this.order === 'follow'; u.ts = undefined; if (!(u.order && u.order.type === 'revive')) { u.order = null; drop(u); } } }

  // ---------- a house ----------
  enterHouse(H) {
    const M = this.mode, W = M.world, men = this.rank(); if (!men.length || !H.cells) { this.go(this.anchor); return; } const inside = men.filter(u => W.houseAt(u.pos) === H).length, todo = new Set(H.cells); let best = null, bs = 1e9; for (const c of H.cells) for (const d of c.doors) { if (d.to !== -1) continue; const T = this.route(men[0].pos, d.out), k = T.len + flat(M.player.pos, d.out) * 0.4; if (k < bs) { bs = k; best = [c, d]; } } if (!best) return;
    this.entry = { H, todo, cell: best[0], door: best[1], ph: 'go', t: 0, team: men.slice(), up: false }; if (inside) { this.entry.ph = 'stack'; this.stack(); } else { this.go(best[1].out); this.entry.team = this.rank(); }
  }
  stack() { // along the wall beside the door, all on one side if there is room
    const M = this.mode, W = M.world, E = this.entry, d = E.door, y = E.H.y, inn = !!d.inner, spots = s => { const l = []; for (let k = 0; k < 5; k++) { const x = d.at.x - d.n.x * 0.72 + d.along.x * s * (1.2 + k * 0.85), z = d.at.z - d.n.z * 0.72 + d.along.z * s * (1.2 + k * 0.85), g = inn ? y : W.surface(x, z, M.terrain.height(x, z) + 0.4); if (!W.room(x, z, g, 0.28) || (inn && W.houseAt({ x, z }) !== E.H)) break; l.push({ x, z, s, k }); } return l; };
    const A = spots(1), B = spots(-1), P = E.team[0].pos, side = (l) => l.length ? Math.min(l.length, E.team.length) * 3 - flat(P, l[0]) * 0.6 : -99, first = side(A) >= side(B) ? A : B, other = first === A ? B : A; let all = [...first.slice(0, E.team.length)]; all = all.concat(other.slice(0, E.team.length - all.length)); while (all.length < E.team.length) { const k = all.length; all.push({ x: d.out.x - d.n.x * (1 + k * 0.7), z: d.out.z - d.n.z * (1 + k * 0.7), s: 0, k }); } E.side = all[0].s || 1;
    E.team.forEach((u, i) => { u.file = false; drop(u); const q = all[i], p = W.place ? V(q.x, 0, q.z) : q, door = Math.atan2(q.x - d.at.x, q.z - d.at.z), wall = Math.atan2(-d.along.x * q.s, -d.along.z * q.s); u.order = { type: 'stack', point: p, dash: false, face: i === 0 ? door - 0 : i === E.team.length - 1 ? wall : i === 1 ? Math.atan2(d.n.x, d.n.z) : wall + 0.6 * (i & 1 ? 1 : -1) }; }); E.t = 0;
  }
  corners(E) { // his own corner for everybody, crossing and hooking in turn
    const W = this.mode.world, c = E.cell, d = E.door, y = E.H.y, l = [[c.x0 + 0.95, c.z0 + 0.95], [c.x1 - 0.95, c.z0 + 0.95], [c.x0 + 0.95, c.z1 - 0.95], [c.x1 - 0.95, c.z1 - 0.95]].map(([x, z]) => { const n = (x - d.at.x) * d.n.x + (z - d.at.z) * d.n.z, a = (x - d.at.x) * d.along.x + (z - d.at.z) * d.along.z; return { x, z, n, a }; }), mid = c.mid, fix = q => { for (let k = 0; k <= 5; k++) { const x = q.x + (mid.x - q.x) * k * 0.13, z = q.z + (mid.z - q.z) * k * 0.13; if (W.room(x, z, y, 0.36)) return { x, z, a: q.a, n: q.n }; } return { x: mid.x, z: mid.z, a: q.a, n: q.n }; };
    l.sort((p, q) => p.n - q.n); const near = l.slice(0, 2).sort((p, q) => (p.a - q.a) * E.side), far = l.slice(2).sort((p, q) => (p.a - q.a) * E.side); return [near[0], near[1], far[0], far[1]].map(q => { const o = fix(q), opp = l.slice().sort((a, b) => flat(b, q) - flat(a, q))[0]; o.face = Math.atan2(o.x - opp.x, o.z - opp.z); return o; });
  }
  inside(u, o) { if (o.i < o.pts.length - 1 && flat(u.pos, o.pts[o.i]) < 0.6) { o.i++; } o.point = o.pts[o.i]; if (o.i === o.pts.length - 1) o.face = o.end; }
  run(dt, men, known) {
    const M = this.mode, W = M.world, E = this.entry, now = M.time; E.t += dt; E.team = E.team.filter(u => active(u) && !(u.order && u.order.type === 'revive')); const T = E.team; if (!T.length) { this.finish(); return; } const H = E.H, foes = known.filter(c => W.houseAt(c.pos) === H && now - (c.los || c.t) < 3), next = ph => { E.ph = ph; E.t = 0; };
    if (E.ph === 'go') { const A = this.path; if (!A) { next('stack'); this.stack(); return; } A.v = now - this.hotT < 20 ? 4.2 : 2.9; if (flat(T[0].pos, A.T.at(A.adv, _e)) < 3.5) A.adv = Math.min(A.T.len, A.adv + A.v * dt); const f = known.filter(c => now - (c.los || -99) < 4); if (f.length) { this.hotT = now; } if (flat(T[0].pos, E.door.out) < 3.2 || E.t > 45) { this.path = null; next('stack'); this.stack(); } return; }
    if (E.ph === 'stack') { const ok = T.filter(u => u.gap(u.order && u.order.point || u.pos) < 0.95).length; if (ok === T.length ? E.t > 0.8 : E.t > 7) { const loud = M.raid.loud() || foes.length; if (loud && !(E.fl >= 2)) { E.fl = (E.fl || 0) + 1; const f = T[0].eye(V()), c = E.cell.mid, k = 0.7; const n = M.throwNade(f, V(), T[0], V((c.x - f.x) / k * 0.8, 2.2, (c.z - f.z) / k * 0.8), 1.1); n.bang = true; M.callout(T[0], 'Flash out!'); next('bang'); } else { M.callout(T[0], 'Going in.'); next('in'); this.launch(); } } return; }
    if (E.ph === 'bang') { if (E.t > 1.3) { next('in'); this.launch(); M.callout(T[0], 'Kadima, kadima!'); } return; }
    if (E.ph === 'in') { E.n = E.n || 0; while (E.q.length && E.t >= E.q[0].at) { const q = E.q.shift(); if (active(q.u)) { q.u.order = q.o; q.u.route = null; q.u.navT = 0; } } const there = !E.q.length && T.every(u => u.order && u.order.type === 'entry' && u.order.i === u.order.pts.length - 1 && u.gap(u.order.point) < 0.7); E.clear = foes.length || T.some(u => u.seen > 0 && active(u.target) && W.houseAt(u.target.pos) === H) ? 0 : (E.clear || 0) + dt; if ((there && E.clear > 0.6) || E.t > 12) { E.todo.delete(E.cell); E.clear = 0; this.nextRoom(E, next); } return; }
    if (E.ph === 'up') { const all = T.every(u => u.gap(u.order && u.order.point || u.pos) < 1.1); if (all || E.t > 14) { if (E.up2) { this.done(E); return; } E.up2 = true; E.t = 4; const l = H.rooms[1]; T.forEach((u, i) => { u.order = { type: 'clear', point: l[(i + 2) % l.length] }; }); } return; }
    if (E.ph === 'done' && E.t > 2.5) { this.entry = null; this.order = 'follow'; this.house = null; for (const u of men) { u.file = true; u.ts = undefined; u.order = null; } }
  }
  launch() { const E = this.entry, C = this.corners(E); E.q = E.team.map((u, i) => { const c = C[i % 4], k = i > 3 ? 0.55 : 1, m = E.cell.mid, end = { x: m.x + (c.x - m.x) * k, z: m.z + (c.z - m.z) * k }; return { u, at: i * 0.45, o: { type: 'entry', i: 0, pts: [V(E.door.in.x, 0, E.door.in.z), V(end.x, 0, end.z)], point: V(E.door.in.x, 0, E.door.in.z), end: c.face, face: undefined } }; }); for (const q of E.q) delete q.o.face; }
  nextRoom(E, next) {
    const M = this.mode, H = E.H; const cell = [...E.todo].find(c => c.doors.some(d => d.to >= 0 && !E.todo.has(H.cells[d.to]))) || null; if (cell) { E.cell = cell; E.door = cell.doors.find(d => d.to >= 0 && !E.todo.has(H.cells[d.to])); M.callout(E.team[0], 'Naki. Next room.'); E.team.sort((a, b) => flat(a.pos, E.door.out) - flat(b.pos, E.door.out)); next('stack'); this.stack(); return; }
    if (H.fl > 1 && !E.up) { E.up = true; M.callout(E.team[0], 'Ground floor is clear. Going up.'); const l = H.rooms[1]; E.team.forEach((u, i) => { u.order = { type: 'clear', point: l[i % l.length] }; }); next('up'); return; } this.done(E);
  }
  done(E) { const M = this.mode; for (const e of M.raid.maybe) if (e.H === E.H && e.H !== M.raid.L.job.H) e.on = false; if (E.H === M.raid.L.job.H) { for (const e of M.raid.maybe) e.on = e.H === E.H; if (M.raid.host) M.raid.host.found = true; } M.callout(E.team[0], E.H === M.raid.L.job.H && M.raid.ph === 'in' ? 'Naki! It\'s in here, come and look.' : 'Naki! House is clear.'); E.ph = 'done'; E.t = E.H === M.raid.L.job.H && M.raid.ph === 'in' ? -25 : 0; }
}
