// Trucks. Each side has a few. They pick up squads that have a long way to go, drop them a safe distance from the fight and drive back. You can call one of yours for you and your squad.
// Shot at, or with an enemy close by, the driver stops and everybody jumps out.
import * as THREE from 'three';
import { active } from './squadai.js';
import { poseSoldier } from './models.js';
const flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), rnd = (a, b) => a + Math.random() * (b - a), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), _v = V();
export const SEATS = [-1, 1].flatMap(s => [2.75, 1.9, 1.05, 0.2].map(z => [s * 0.86, 1.13, z])), MINE = [0, 1.13, -0.28]; // on the benches: right, up, back. Yours: at the front, looking over the cab

export class Motor {
  constructor(M, n) { this.M = M; this.t = 1; for (const t of [0, 1]) for (let i = 0; i < n; i++) M.addVehicle('truck', t, false, i); }
  trucks(team) { return this.M.vehicles.filter(v => v.kind === 'truck' && v.team === team && !v.dead); }
  free(v) { return !v.job || (v.job.ph === 'back' && !v.riders.length); }
  // a truck that stands ready at the base
  ready(team) { if (team === 0 && this.want) return null; const b = this.M.cq.base[team]; return this.trucks(team).find(v => this.free(v) && !v.hold && flat(v.pos, b) < 70); }

  mount(v, u) { const i = SEATS.findIndex((_, k) => !v.riders.some(r => r.seatI === k)); if (i < 0) return false; if (u.cover) { u.cover.taken = null; u.cover = null; } u.ride = v; u.seatI = i; u.order = null; u.route = null; u.crouch = 1; u.prone = 0; u.stuckT = 0; v.riders.push(u); return true; }
  drop(v, u) {
    v.riders = v.riders.filter(r => r !== u); u.ride = null; const k = u.seatI, s = SEATS[k][0] > 0 ? 1 : -1, p = v.out(s * (v.K.W / 2 + 0.75 + (k % 2) * 0.5), SEATS[k][2] + 0.6), W = this.M.world; u.pos.set(p.x, 0, p.z); W.place(u.pos); u.pos.y = this.M.terrain.height(u.pos.x, u.pos.z); u.crouch = 0.3; u.mv = null; u.route = null; u.navT = 0; u.order = null; u.vel.set(0, 0, 0);
  }
  // sitting on the bench, rifle across the knees
  sit(v, u, dt) {
    const S = SEATS[u.seatI], o = v.out(S[0], S[2], _v); u.pos.set(o.x, v.pos.y + S[1] - 0.05, o.z); u.vel.copy(v.vel); u.yaw = v.yaw + (S[0] > 0 ? Math.PI / 2 : -Math.PI / 2); const m = u.mesh; m.position.copy(u.pos); m.rotation.set(0, u.yaw, 0); if (!m.visible) return;
    poseSoldier(m, 1.57, 0, 0, 0, 0, 0, 0, 0); const P = m.userData.parts; for (const l of P.legs) { l.leg.rotation.x = 1.42; l.shin.rotation.x = -1.4; } P.hips.position.y = 0.5 + Math.sin(this.M.time * 9 + u.seatI) * 0.006 * Math.min(1, Math.abs(v.speed) / 5); P.head.rotation.y = Math.sin(this.M.time * 0.5 + u.seatI * 2) * 0.6;
  }

  // ---------- who needs a ride ----------
  update(dt) {
    const M = this.M; for (const v of M.vehicles) if (v.kind === 'truck' && !v.dead) this.job(v, dt); if ((this.t -= dt) > 0) return; this.t = 1.5; if (this.want && active(M.player) && !M.player.vehicle && this.trucks(0).some(v => this.free(v))) this.call(); // somebody is waiting: you come first
    for (const q of M.squads) {
      if (!q.auto || q.lift || q.house || q.veh || !q.obj || !q.pt || M.time - q.alarm < 25 || q.rout > 0 || M.time < (q.rideT || 0)) continue; const al = q.alive(); if (al.length < 2) continue; const c = q.centroid(V()); if (flat(c, q.obj) < 250 || al.some(u => flat(u.pos, c) > 35)) continue;
      let b = null, bd = 130; for (const v of this.trucks(q.team)) if (this.free(v) && !v.hold) { const d = flat(v.pos, c); if (d < bd) { bd = d; b = v; } } if (!b) continue; const to = this.stop(q.obj, c, q.team); if (!to || flat(to, c) < 150) continue; q.lift = b.job = { v: b, sq: q, ph: 'fetch', to, at: this.near(c, 7), t: 0 }; q.path = null;
    }
  }
  near(p, r) { const N = this.M.vnav; let b = null, bs = 1e9; for (let i = 0; i < 20; i++) { const a = i / 10 * 6.283, d = r + (i > 9 ? 6 : 0), x = p.x + Math.sin(a) * d, z = p.z + Math.cos(a) * d, k = N.at(x, z); if (N.no[k]) continue; const s = d + (N.road[k] ? -8 : 0); if (s < bs) { bs = s; b = V(x, 0, z); } } return b || N.pos(N.free(p)); }
  // where to let them out: short of the place, on our side of the river, on a road if there is one, and not in front of somebody's rifle
  stop(p, from, team) {
    const M = this.M, N = M.vnav, sd = M.map.side, sign = team ? -1 : 1; let b = null, bs = 1e9; for (const r of [75, 100, 130]) for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, x = p.x + Math.sin(a) * r, z = p.z + Math.cos(a) * r; if (Math.abs(x) > M.half - 50 || Math.abs(z) > M.halfZ - 50) continue; const k = N.at(x, z); if (N.no[k]) continue; const q = V(x, 0, z), own = M.cq.line.at(x, z) * sign; let s = flat(q, from) * 0.6 + (N.road[k] ? -45 : 0) + (own < 0 ? 90 - own * 120 : 0) + (sd && sd(q) !== sd(p) ? 60 : 0) + r * 0.2; for (const c of M.cq.points) if (c.owner === 1 - team && flat(c, q) < c.r + 40) s += 150; if (s < bs) { bs = s; b = q; } } return b;
  }
  danger(v, sq) { const J = v.job, n = this.M.time; if (v.hp < J.hp - 30) return true; if (sq) for (const c of sq.contacts.values()) if (n - (c.los || -99) < 1.2 && flat(c.pos, v.pos) < 125) return true; return false; }

  job(v, dt) {
    const M = this.M, J = v.job, P = M.player; if (!J || J.conv) return; /* a convoy is led by war.js */ J.t += dt; const S = J.sq, mine = J.me, set = ph => { J.ph = ph; J.t = 0; v.path = null; J.best = 1e9; J.stall = 0; };
    if (J.ph === 'fetch' || J.ph === 'drive' || J.ph === 'back') { const g = this.goal(v), d = g ? flat(v.pos, g) : 0; if (d < (J.best ?? 1e9) - 2) { J.best = d; J.stall = 0; } else J.stall = (J.stall || 0) + dt; }
    if (J.ph !== 'back' && !mine && (!S.alive().length)) { set('back'); S.lift = null; return; }
    if (J.ph === 'fetch') {
      if (mine) { if (P.dead) { if (J.t > 40) this.quit(v); } else if (flat(J.at, P.pos) > 22 && (J.re = (J.re || 0) - dt) <= 0) { J.re = 2; J.at = this.near(P.pos, 6); J.best = 1e9; } }
      if (flat(v.pos, J.at) < 6.5 || (J.stall > 7 && flat(v.pos, J.at) < 40)) { set('load'); J.hp = v.hp; if (mine) v.say("Truck's here. Hop on, your squad gets on after you."); } else if (J.stall > 30) this.quit(v);
    } else if (J.ph === 'load') {
      J.hp = Math.max(J.hp || 0, 0) || v.hp; const al = S.alive().filter(u => !u.post), on = al.filter(u => u.ride === v).length;
      if (mine) { if (P.vehicle !== v) { if (J.in) { this.empty(v); this.quit(v); } else if (J.t > 80 || (!P.dead && flat(P.pos, v.pos) > 90)) { v.say("We can't wait any longer, heading back."); this.quit(v); } return; } if (!J.in) { J.in = true; J.t = 0; J.hp = v.hp; S.lift = J; } if (J.to && (al.every(u => u.ride === v || flat(u.pos, v.pos) > 60) || J.t > 12)) { set('drive'); J.hp = v.hp; v.say('Hold on!'); } }
      else if (on && (on === al.length || J.t > 16)) { set('drive'); J.hp = v.hp; } else if (J.t > 22) { S.lift = null; S.rideT = M.time + 60; this.quit(v); }
      if (J.ph === 'load' && this.danger(v, S) && on) { this.empty(v); this.quit(v); }
    } else if (J.ph === 'drive') {
      if (mine && P.vehicle !== v) { set('out'); return; } const d = flat(v.pos, J.to), hot = this.danger(v, S); if (hot) { if (mine) v.say('Contact! Everybody out!'); J.hot = true; set('out'); } else if (d < 9 || (J.stall > 9 && d < 70) || J.stall > 22) { if (mine) v.say(d < 30 ? "Here we are. Everybody out!" : 'This is as close as we can get. Everybody out!'); set('out'); }
    } else if (J.ph === 'out') {
      if (Math.abs(v.speed) > 1.2) return; if ((J.k = (J.k || 0) - dt) <= 0 && v.riders.length) { J.k = J.hot ? 0.16 : 0.34; this.drop(v, v.riders[v.riders.length - 1]); } if (mine && P.vehicle === v && J.t > 1.2) M.leaveVehicle(); if (!v.riders.length && P.vehicle !== v && J.t > 1.5) this.quit(v);
    } else if (J.ph === 'back' && (flat(v.pos, v.home) < 8 || J.stall > 25)) { v.job = null; v.halt(); }
  }
  quit(v) { const J = v.job; if (J && J.sq && J.sq.lift === J) { J.sq.lift = null; J.sq.path = J.sq.way = null; J.sq.rideT = this.M.time + 45; if (J.sq.auto) J.sq.objT = Math.max(J.sq.objT, 90); } for (const u of [...v.riders]) this.drop(v, u); v.job = { v, ph: 'back', t: 0 }; v.path = null; }
  empty(v) { for (const u of [...v.riders]) this.drop(v, u); }
  goal(v) { const J = v.job; return !J ? null : J.ph === 'fetch' ? J.at : J.ph === 'drive' ? J.to : J.ph === 'back' ? v.home : null; }
  // for the driver: {goal, pace} or null = stand
  order(v) { const g = this.goal(v); if (!g) return null; const N = this.M.vnav, d = flat(g, v.pos); return { goal: g, pace: Math.min(N.road[N.at(v.pos.x, v.pos.z)] ? 12 : 7.5, 2.5 + d * 0.35) }; }
  // called by the squad's own thinking while it waits or gets on. true = nothing else to think about
  squad(sq, alive) {
    const J = sq.lift, v = J.v, M = this.M; if (v.dead || v.job !== J) { sq.lift = null; return false; } if (J.ph === 'out') return alive.every(u => u.ride); if (J.ph !== 'fetch' && J.ph !== 'load') return alive.some(u => u.ride);
    if (!J.conv && !alive.some(u => u.ride) && this.danger(v, sq)) { this.quit(v); return false; }
    alive.forEach((u, i) => { if (u.ride || u.post || (u.order && u.order.type === 'revive')) return; if (J.ph === 'fetch' && J.conv) { if (!u.order || u.order.type !== 'march' || !u.order.conv) { if (u.cover) { u.cover.taken = null; u.cover = null; } const a = i * 1.6; u.order = { type: 'march', conv: true, point: M.world.place(V(J.at.x + Math.sin(a) * 6, 0, J.at.z + Math.cos(a) * 6)), hurry: true }; } return; } if (J.ph === 'fetch') { if (!u.order || u.order.type !== 'kneel') { if (u.cover) { u.cover.taken = null; u.cover = null; } u.order = { type: 'kneel', point: M.world.place(u.pos.clone()) }; } return; } if (v.dist(u.pos) < 3 && Math.abs(v.speed) < 1.5) { this.mount(v, u); return; } if (u.cover) { u.cover.taken = null; u.cover = null; } const p = v.out((i % 2 ? 1 : -1) * 0.8, v.K.L / 2 + 0.9); u.order = { type: 'march', point: M.world.place(p), hurry: true }; }); return true;
  }

  // ---------- yours ----------
  get mine() { return this.trucks(0).find(v => v.job && v.job.me && v.job.ph !== 'back'); }
  call() {
    const M = this.M, P = M.player, v0 = this.mine; if (!active(P)) return; if (v0) { v0.say('Already on our way to you.'); return; } const L = this.trucks(0); let b = null, bd = 1e9; for (const v of L) if (this.free(v)) { const d = flat(v.pos, P.pos); if (d < bd) { bd = d; b = v; } }
    if (!b) { M.audio.radio(); if (!this.want) M.game.ui.callout(L.length ? 'Truck: All busy right now. The first one free comes to you.' : 'Truck: We lost our trucks. The next new one comes to you.'); this.want = true; return; } this.want = false; b.job = { v: b, sq: M.friends, me: true, ph: 'fetch', at: this.near(P.pos, 6), t: 0 }; b.path = null; b.say(bd < 25 ? 'Coming over.' : `On our way, about ${Math.max(10, Math.round(bd * 1.3 / 9 / 5) * 5)} seconds.`);
  }
  send(p) { const v = this.mine; if (!v || !p) return; const N = this.M.vnav, J = v.job; J.to = N.pos(N.free(V(p.x, 0, p.z), 24)); if (J.ph === 'drive') { v.path = null; J.best = 1e9; J.stall = 0; } v.say(`Copy, ${Math.round(flat(v.pos, J.to) / 10) * 10} meters.`); }
}

// ======================= rally point: your squad leaves a pack behind near the fight, and you can come back in there =======================
import { merge, paint, cb, cyl, bx } from './vehmodels.js';
let PACK = null;
function pack() { if (PACK) return PACK; const q = (geo, color) => ({ geo, color }), L = []; for (const [x, z, r] of [[-0.3, 0, 0], [0.28, 0.12, 0.5]]) { const g = [cb(0.36, 0.5, 0.24, 0, 0.27, 0, 0.06), cb(0.3, 0.2, 0.1, 0, 0.18, 0.16, 0.03), cyl(0.08, 0.44, 0, 0.58, 0, 'x', 9)]; g.forEach((o, i) => { o.rotateX(-0.12); o.rotateY(r); o.translate(x, 0, z); L.push(q(o, [0x59603f, 0x4a5235, 0x6f6748][i])); }); } L.push(q(cb(0.3, 0.34, 0.12, 0, 0.17, -0.3, 0.03), 0x343a2a), q(cyl(0.008, 1.5, 0.1, 1.05, -0.3, 'y', 5), 0x202324), q(bx(0.34, 0.2, 0.01, 0.28, 1.68, -0.3), 0x3b86dd)); return PACK = merge(L); }
export class Rally {
  constructor(M) { this.M = M; this.at = null; this.t = 12; this.m = new THREE.Mesh(pack(), paint(0x3a4129, 0x6a5e40, 0x82765a, 0, 1.6, 0.4)); this.m.visible = false; this.m.castShadow = true; M.scene.add(this.m); }
  foe(p, r) { return this.M.units.some(u => u.team === 1 && active(u) && flat(u.pos, p) < r); }
  ok() { return !!this.at && !this.foe(this.at, 40); }
  update(dt) {
    if ((this.t -= dt) > 0) return; this.t = 1; const M = this.M, P = M.player, S = M.cq; if (this.at && this.foe(this.at, 9)) { this.at = null; this.m.visible = false; this.wait = M.time + 45; M.audio.radio(); M.game.ui.callout('Squad: They found our rally point, it is gone!'); return; }
    if (!active(P) || P.vehicle || P.chute || M.time < (this.wait || 0) || (this.at && (flat(this.at, P.pos) < 110 || M.time - this.when < 40))) return; const by = M.friends.alive().filter(u => !u.ride && flat(u.pos, P.pos) < 25)[0]; if (!by || this.foe(P.pos, 65)) return; let d = flat(S.base[0], P.pos); for (const q of S.points) if (q.owner === 0) d = Math.min(d, flat(q.pos, P.pos)); if (d < 85) return; // the base or a place of ours is near enough
    if (this.at) { let a = 1e9, b = 1e9; for (const q of S.points) if (S.open(0, q) && q.owner !== 0) { a = Math.min(a, flat(q.pos, this.at)); b = Math.min(b, flat(q.pos, P.pos)); } if (b > a - 25 && b < 1e9 && a < 400) return; } // the old one is closer to the fight
    if (M.world.houseAt(by.pos, 1)) return; const at = by.pos.clone(); at.y = M.terrain.height(at.x, at.z); if (M.map.dry && !M.map.dry(at.x, at.z, 1)) return; this.at = at; this.when = M.time; this.m.position.copy(at); this.m.rotation.y = rnd(0, 6); this.m.visible = true; M.callout(by, 'Rally point set. We can come back in here.');
  }
}
