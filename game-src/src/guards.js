// The men in the compound. They don't know you are there. Each one goes about his business: stands guard, walks his round, talks, sleeps, watches from a roof.
// What one of them sees or hears fills up his suspicion. A little: he stops and looks. More: he comes to check. All of it: he needs a moment, then he shouts.
// Only who hears the shout or the shots joins in, and only with the place he was told. Nobody knows where you are by magic.
import * as THREE from 'three';
import { Squad, active, swing } from './squadai.js';
import { poseFall } from './falls.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = (a, b) => a + Math.random() * (b - a), flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), _e = V(), _c = V();
const yawTo = (u, p) => Math.atan2(u.pos.x - p.x, u.pos.z - p.z);

export class GuardSquad extends Squad {
  constructor(M, raid, name) { super(M, 1, name, true); this.R = raid; this.awake = false; this.wary = 0; this.keep = null; this.support = false; this.last = null; this.lastSeen = -99; this.smokes = 0; }
  enlist(u, duty) { u.duty = duty; u.calm = !this.awake; u.aw = 0; u.eyeT = Math.random() * 0.2; u.home = u.pos.clone(); u.order = null; }

  // ---------- before anything is wrong ----------
  // → true when he needs nothing else done for him this moment
  step(u, dt) {
    const M = this.mode, now = M.time; if (u.goDown) return this.tunnel(u, dt); if (!u.calm) { if (u.wakeT > now) { if (u.duty.type === 'sleep') this.lie(u); return true; } if (u.wakeT) { u.wakeT = 0; if (u.duty.type === 'sleep') { u.rise = 1.1; u.fall = { lie: 'back1', kind: 'stiff', T: 0.8 }; u.pos.y = M.world.surface(u.pos.x, u.pos.z, u.pos.y); } } if (u.fixed) this.onRoof(u, dt); return false; }
    if ((u.eyeT -= dt) <= 0) { u.eyeT += 0.2; if (u.eyeT < 0) u.eyeT = 0.1; this.senses(u, 0.2); }
    if (u.noticeT > 0) { u.noticeT -= dt; u.order = { type: 'stand', point: u.pos.clone(), face: u.spot ? yawTo(u, u.spot) : u.yaw }; u.ready = 1; if (u.noticeT <= 0) { u.noticeT = 0; this.wake(u, u.noticed); } return false; }
    if (u.duty.type === 'sleep') { this.lie(u); return true; }
    if (u.sus > 0) { this.check(u, dt); return false; } this.work(u, dt); return false;
  }
  lie(u) { u.mesh.position.set(u.pos.x, u.pos.y - 0.02, u.pos.z); u.mesh.rotation.y = u.yaw; u.vel.set(0, 0, 0); poseFall(u.mesh, 3, { lie: 'back1', kind: 'stiff', T: 0.8 }, 0); u.mesh.userData.parts.rifle.position.set(0.5, -0.05, -0.1); u.prone = 0; }
  work(u, dt) {
    const D = u.duty, M = this.mode, now = M.time; if (D.type === 'patrol') {
      const g = D.P[D.i], p = D.mate ? V(g.x + 1.1, 0, g.z + 0.7) : g; if (u.gap(p) < 1.6 || (D.tt = (D.tt || 0) + dt) > 45) { D.wait = (D.wait || 0) + dt; if (D.wait > (D.mate ? 0.4 : 0) + 4 + (D.i % 2) * 3) { D.wait = 0; D.tt = 0; D.i = (D.i + 1) % D.P.length; } } u.order = { type: 'stand', point: p, pace: 1.35 }; if (D.wait > 0) u.order.face = this.scan(u, now, 1.3); return; }
    const o = u.order || (u.order = { type: 'stand' }); o.type = 'stand'; o.point = u.home; if (u.gap(u.home) > 0.8) { delete o.face; o.pace = 1.4; return; } o.face = D.type === 'talk' ? u.yaw0 + Math.sin(now * 0.4 + u.home.x) * 0.25 : this.scan(u, now, D.type === 'roof' ? 2.6 : D.out ? 0.9 : 1.1);
  }
  scan(u, now, w) { if (!(u.scT > now)) { u.scT = now + rnd(2.5, 6); u.scY = u.yaw0 + rnd(-w, w); if (u.duty.type === 'patrol') u.scY = u.yaw + rnd(-w, w); } return u.scY; }
  // something was there: stop and look, then go and see
  check(u, dt) {
    const M = this.mode, W = M.world; u.sus += dt; const p = u.spot; if (!p || u.duty.type === 'roof' || u.fixed) { u.order = { type: 'stand', point: u.pos.clone(), face: p ? yawTo(u, p) : u.yaw }; if (u.sus > 6 && u.aw < 0.35) this.nothing(u); return; }
    if (u.sus < 1.6) { u.order = { type: 'stand', point: u.pos.clone(), face: yawTo(u, p) }; return; } if (!u.going) { u.going = W.place(V(p.x + rnd(-1, 1), 0, p.z + rnd(-1, 1))); u.lookT = 0; if (this.keep && flat(u.home, u.going) > 14) u.going = W.place(V(u.home.x + (u.going.x - u.home.x) * 0.4, 0, u.home.z + (u.going.z - u.home.z) * 0.4)); }
    if (u.gap(u.going) > 1.2 && u.sus < 28) { u.order = { type: 'stand', point: u.going, pace: 1.9 }; return; } u.lookT += dt; u.order = { type: 'stand', point: u.pos.clone(), face: u.yawC = (u.yawC ?? u.yaw) + Math.sin(u.lookT * 1.1) * dt * 1.4 }; if (u.lookT > 5.5) this.nothing(u);
  }
  nothing(u) { u.sus = 0; u.going = null; u.yawC = undefined; u.aw = 0; this.wary = Math.max(this.wary, 0.5); }

  senses(u, dt) {
    const M = this.mode, R = this.R; let gain = 0, who = null; const asleep = u.duty.type === 'sleep', eye = u.eye(V()), fx = -Math.sin(u.yaw), fz = -Math.cos(u.yaw), wary = 1 + this.wary * 0.45, hard = M.setup.skill === 'hard' ? 1.25 : M.setup.skill === 'easy' ? 0.7 : 1;
    for (const o of M.foesOf(1)) {
      const dx = o.pos.x - u.pos.x, dz = o.pos.z - u.pos.z, d = Math.hypot(dx, dz) || 0.1; if (d > 60) continue; const v = Math.hypot(o.vel.x, o.vel.z), low = o.crouch > 0.5, mine = o === M.player, f = (dx * fx + dz * fz) / d; let g = 0;
      if (!asleep) { let r = (R.lit(o) ? 40 : 15.5) * (low ? 0.62 : 1) * (v > 3 ? 1.4 : v < 0.4 ? 0.75 : 1) * wary * (mine ? 1 : 0.6) * (f > 0.45 ? 1 : f > 0 ? 0.42 : d < 1.6 ? 1 : 0) * (u.fixed ? 1.35 : 1); if (d < r && (M.los(eye, o.chest(_c)) || M.los(eye, o.eye(_c)))) g = ((1 - d / r) * 2.6 + 0.3) * hard * (d < 3 ? 2 : 1); }
      if (!g && mine) { const r = (v > 4.6 ? 15 : v > 2.7 ? 7.5 : v > 0.6 ? 2 : 0) * (asleep ? 0.45 : 1) * wary; if (d < r) { const wall = d > 1.5 && M.world.ray(eye, _e.set(dx / d, 0, dz / d), d - 0.4, true) >= 0; if (d < r * (wall ? 0.6 : 1)) { g = u.aw < 0.62 ? 0.75 * (1.2 - d / r) : 0; } } }
      if (g > gain) { gain = g; who = o; }
    }
    if (!asleep) for (const b of M.units) if (b.dead && b.team === 1 && !b.told && b !== u) { const dx = b.pos.x - u.pos.x, dz = b.pos.z - u.pos.z, d = Math.hypot(dx, dz), r = R.lit(b) ? 20 : 7.5; if (d < r && (dx * fx + dz * fz) / (d || 1) > 0.35 && M.los(eye, _c.set(b.pos.x, b.pos.y + 0.5, b.pos.z))) { b.told = true; u.spot = b.pos.clone(); u.noticed = null; if (!u.noticeT) u.noticeT = rnd(0.9, 1.6); } }
    if (gain) { u.aw = Math.min(1.05, u.aw + gain * dt); u.spot = u.spot || V(); u.spot.copy(who.pos); } else u.aw = Math.max(0, u.aw - dt * 0.13);
    if (u.aw >= 1 && !u.noticeT) { u.noticed = who; u.noticeT = asleep ? 0.2 : rnd(0.55, 1.05) * (M.setup.skill === 'hard' ? 0.75 : 1); } else if (u.aw > 0.35 && !u.sus && !asleep) { u.sus = 0.01; u.going = null; if (!(this.huhT > M.time)) { this.huhT = M.time + 8; M.audio.say(1, u.vo ?? (u.vo = Math.floor(Math.random() * 1000)), 'hold', u.eye(V())); } }
    if (this.wary > 0 && !this.awake) this.wary = Math.max(this.woke ? 0.6 : 0, this.wary - dt * 0.01);
  }

  // ---------- the alarm ----------
  noise(p, r, by) {
    const M = this.mode, W = M.world, loud = r > 40; if (by && by.team === 1 && by.squad === this) return; for (const u of this.alive()) { const d = u.pos.distanceTo(p), wall = !loud && (W.houseAt(u.pos) || null) !== (W.houseAt(p) || null); if (d > r * (wall ? 0.5 : 1) * (1 + this.wary * 0.3)) continue;
      if (this.awake) { if (by && by.team === 0 && !this.contacts.has(by) && Math.random() < 0.5) this.told(V(p.x + rnd(-1, 1) * d * 0.14, p.y, p.z + rnd(-1, 1) * d * 0.14), by); continue; }
      if (loud) { const q = V(p.x + rnd(-1, 1) * d * 0.15, p.y, p.z + rnd(-1, 1) * d * 0.15); this.R.soon(rnd(0.4, 1.5) + d * 0.004, () => { if (!this.awake && active(u)) this.wake(u, null, q); }); return; }
      if (u.duty.type === 'sleep') { if (d < 6) u.aw = Math.min(1, u.aw + 0.5); continue; } u.spot = p.clone(); if (d < 7 && !wall) { u.aw = Math.max(u.aw, 0.98); if (!u.noticeT) { u.noticed = null; u.noticeT = rnd(0.7, 1.2); } } else { u.aw = Math.max(u.aw, 0.6); if (!u.sus) { u.sus = 0.01; u.going = null; } } }
  }
  wake(by, foe, at = null) {
    const M = this.mode, now = M.time; if (this.awake) return; this.awake = this.woke = true; this.wary = 1; this.alarm = now; this.awakeAt = now; this.objT = 0; this.obj = null; this.visited = true; this.thinkT = 0; this.nAlive = this.alive().length; for (const u of this.members) { u.calm = false; u.order = null; u.noticeT = 0; u.sus = 0; u.wakeT = u === by ? 0 : now + (u.duty.type === 'sleep' ? rnd(1.6, 3.4) : rnd(0.2, 0.8)); if (u === by && u.duty.type === 'sleep') u.wakeT = now + 0.9; }
    if (foe && active(foe)) this.report(foe, by); else this.told(at || by.spot || by.pos, null); M.shout(by, 'contact'); this.R.alarm(); const p = by.pos.clone(), q = this.last ? this.last.p.clone() : p; // whoever hears him shout comes too
    for (const s of this.R.list) if (s !== this && !s.awake) for (const u of s.alive()) { const d = u.pos.distanceTo(p), same = M.world.houseAt(u.pos) === M.world.houseAt(p); if (d < (same ? 28 : 19)) { this.R.soon(rnd(0.9, 2.2), () => { if (!s.awake && active(by) && active(u)) s.wake(u, null, V(q.x + rnd(-3, 3), q.y, q.z + rnd(-3, 3))); }); break; } }
  }
  report(e, by) { if (!this.awake) { this.wake(by, e); return; } super.report(e, by); this.last = { p: e.pos.clone(), t: this.mode.time }; this.lastSeen = this.mode.time; }
  // told or heard roughly where
  told(p, who) { const now = this.mode.time; this.last = { p: V(p.x, p.y, p.z), t: now }; this.objT = 0; if (who && active(who)) this.contacts.set(who, { unit: who, pos: V(p.x, p.y, p.z), t: now, first: now, eye: V(p.x, p.y + 1.4, p.z) }); }
  hear(o, d) { super.hear(o, d); const c = this.contacts.get(o); if (c) this.last = { p: c.pos.clone(), t: this.mode.time }; }
  choose() { // where to look: around the last place, wider and wider
    const M = this.mode, W = M.world, now = M.time, L = this.last, k = L ? now - L.t : 0; this.path = null; this.held = false; this.house = null; if (this.keep) { this.house = this.keep; this.obj = W.place(V(this.keep.mid.x, 0, this.keep.mid.z)); this.garT = 1e9; this.objT = 1e9; this.support = true; return; } if (!L) { this.obj = this.members[0].pos.clone(); this.objT = 10; return; }
    const r = Math.min(26, 2 + k * 0.45), a = rnd(0, 6.283); this.obj = W.place(V(clamp(L.p.x + Math.cos(a) * r, -this.R.L.w2 - 12, this.R.L.w2 + 12), 0, clamp(L.p.z + Math.sin(a) * r, -this.R.L.d2 - 12, this.R.L.d2 + 12))); this.objT = rnd(14, 24); this.hunt = true; this.huntT = rnd(2, 8);
  }
  think(dt) {
    const M = this.mode, now = M.time; if (!this.awake) return; if (this.members.some(u => u.fixed)) { for (const [e, c] of this.contacts) if (!active(e) || now - c.t > 35) this.contacts.delete(e); this.threat = [...this.contacts.values()].sort((a, b) => b.t - a.t)[0] || null; }
    else { super.think(dt); const c = this.threat; if (c) this.last = { p: c.pos.clone(), t: Math.max(this.last ? this.last.t : 0, c.t) };
      // fall back through a hatch and come up somewhere else
      if (!this.keep && now - this.awakeAt > 12 && now > (this.dnT || 0)) { this.dnT = now + 2.5; for (const u of this.alive()) { if (u.supp < 0.3 && this.nAlive > 1 && Math.random() > 0.15) continue; if (Math.random() > 0.35) continue; const h = this.R.L.hatches.find(e => !e.shut && flat(e.p, u.pos) < 13); if (h && !this.R.seen(u.pos)) { u.goDown = h; u.downT = 0; break; } } } }
    if (now - this.alarm > 80 && (!this.last || now - this.last.t > 80) && !this.contacts.size) this.calmDown();
  }
  onRoof(u, dt) { const t = this.threat, now = this.mode.time; u.order = u.order && u.order.type === 'stand' ? u.order : { type: 'stand' }; u.order.point = u.pos.clone(); u.order.low = u.supp > 0.5 || (u.reloadT > 0); u.order.face = t ? yawTo(u, t.pos) : this.scan(u, now, 1.6); }
  calmDown() { this.awake = false; this.wary = 0.8; this.house = this.breach = this.path = this.obj = null; this.hunt = false; for (const u of this.members) { if (u.dead) continue; u.calm = true; u.aw = 0; u.sus = 0; u.noticeT = 0; u.order = null; if (u.cover) { u.cover.taken = null; u.cover = null; } if (u.duty.type === 'sleep') u.duty = { type: 'post' }; } }
  tunnel(u, dt) { // on his way down
    const R = this.R, M = this.mode, h = u.goDown; u.downT += dt; if (h.shut || u.downT > 9 || !this.awake) { u.goDown = null; u.order = null; return false; } if (flat(u.pos, h.p) < 1.1) { if (R.seen(u.pos)) { u.goDown = null; u.order = null; return false; } R.openHatch(h); R.reserve++; h.used++; if (u.cover) { u.cover.taken = null; u.cover = null; } M.scene.remove(u.mesh); u.dead = true; this.members = this.members.filter(q => q !== u); M.units = M.units.filter(q => q !== u); return true; }
    if (u.cover) { u.cover.taken = null; u.cover = null; } u.order = { type: 'march', point: h.p, hurry: true }; return false;
  }
}
