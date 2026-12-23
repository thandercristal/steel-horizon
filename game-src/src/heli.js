// Helicopters. The Sea Stallion carries you, your squad or a Humvee on a cable; the attack helicopter circles over a place and shoots at what it finds.
// To the rest of the game a helicopter looks like a vehicle, so soldiers can see it, shoot at it and hit it.
import * as THREE from 'three';
import { heliModel, CABIN } from './helimodel.js';
import { active } from './squadai.js';
import { poseSoldier } from './models.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = (a, b) => a + Math.random() * (b - a), flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), _v = V(), _w = V(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
const KIND = {
  yasur: { name: 'Sea Stallion', hp: 2000, small: 0.13, L: 17, W: 2.8, H: 3.4, max: 52, acc: 4.2, alt: 34, body: [[1.45, 0.7, 4.1, 5.2, -3.2], [0.6, 2.7, 3.7, 4.2, 6]], gun: { none: true } },
  peten: { name: 'Attack helicopter', hp: 1100, small: 0.12, L: 13, W: 1.6, H: 2.6, max: 48, acc: 5.5, alt: 52, body: [[1, 0.8, 3, 3.4, -2], [0.4, 1.7, 2.6, 4, 4.5]], gun: { splash: 1.7, veh: 45, rof: 0.17 } },
};
export class Heli {
  constructor(M, kind, at, yaw, id = '') {
    const K = this.K = Object.assign({}, KIND[kind]); this.M = M; this.kind = kind; this.id = id; this.heli = true; this.vehicle = true; this.team = 0; this.ai = true; this.role = 'vehicle'; this.name = K.name; this.hp = K.hp; this.dead = false; this.downed = false; this.crouch = this.prone = 0; this.skill = 0.8; this.W = { supp: 0.4 }; this.riders = []; this.seats = {}; this.squad = null;
    this.pos = V(at.x, M.terrain.height(at.x, at.z) + K.alt, at.z); this.vel = V(-Math.sin(yaw) * K.max * 0.8, 0, -Math.cos(yaw) * K.max * 0.8); this.yaw = yaw; this.pitch = 0; this.roll = 0; this.ramp = 0; this.spin = 0; this.st = 'fly'; this.t = 0; this.to = null; this.slap = 0.4; this.q = new THREE.Quaternion(); this.agl = K.alt; this.gone = false;
    this.mesh = heliModel(kind); M.scene.add(this.mesh); this.place(0);
  }
  get speed() { return Math.hypot(this.vel.x, this.vel.z); }
  chest(o) { return o.set(this.pos.x, this.pos.y + 2, this.pos.z); }
  eye(o) { return o.set(this.pos.x - Math.sin(this.yaw) * 4, this.pos.y + 1.2, this.pos.z - Math.cos(this.yaw) * 4); }
  hitParts() { return []; }
  out(x, y, z, o = V()) { return o.set(x, y, z).applyQuaternion(this.q).add(this.pos); }
  dist(p) { return Math.max(0, this.pos.distanceTo(p) - 4); }
  // solid while it stands on the ground: the body, but not the cabin floor behind the ramp
  shove(p, r) { if (this.kind !== 'yasur' || (this.st !== 'down' && this.st !== 'gone') || Math.abs(p.y - this.pos.y) > 3) return false; const s = Math.sin(this.yaw), c = Math.cos(this.yaw), dx = p.x - this.pos.x, dz = p.z - this.pos.z; let x = dx * c - dz * s, z = dx * s + dz * c; const w = 1.95 + r; if (Math.abs(x) > w || z < -8.7 - r || z > 5.3 + r) return false; if (z > 4) z = 5.3 + r; else if (z < -7.6) z = -8.7 - r; else x = Math.sign(x || 1) * w; p.x = this.pos.x + x * c + z * s; p.z = this.pos.z - x * s + z * c; return true; }
  say(t) { this.M.audio.radio(); this.M.game.ui.callout(`${this.name}: ${t}`); }
  ray(o, d, maxT) {
    const dx = o.x - this.pos.x, dy = o.y - this.pos.y, dz = o.z - this.pos.z; if (dx * dx + dy * dy + dz * dz > (maxT + 12) ** 2) return -1; const s = Math.sin(this.yaw), c = Math.cos(this.yaw), ox = dx * c - dz * s, oz = dx * s + dz * c, vx = d.x * c - d.z * s, vz = d.x * s + d.z * c; let best = -1;
    for (const [w, y0, y1, l, z] of this.K.body) { let t0 = 0, t1 = maxT, ok = true; for (const [p, v, a, b] of [[ox, vx, -w, w], [dy, d.y, y0, y1], [oz, vz, z - l, z + l]]) { if (Math.abs(v) < 1e-7) { if (p < a || p > b) { ok = false; break; } continue; } let u = (a - p) / v, e = (b - p) / v; if (u > e) [u, e] = [e, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, e); if (t0 > t1) { ok = false; break; } } if (ok && (best < 0 || t0 < best)) best = t0; } return best;
  }
  damage(n, from, dir, head, big = false) {
    if (this.dead || this.st === 'gone' || this.broken) return; this.hp -= big ? n * (n > 150 ? 0.7 : this.kind === "peten" ? 0.22 : 0.4) : n * this.K.small; if (from && from.team === 1 && from.pos) { this.foe = from; this.hitT = this.M.time; } if (this.hp <= 0) this.shotDown(from);
    else if (!this.warned && this.hp < this.K.hp * 0.5) { this.warned = true; this.onHurt && this.onHurt(); }
  }
  // hit for good: it comes down turning, hits the ground and burns. Whoever is inside is thrown out before that
  shotDown() { if (this.st === 'crash' || this.st === 'gone' || this.broken) return; if (this.kind === 'yasur' && this.agl > 0.5 && (this.sling || this.riders.length || this.carries)) { this.hp = 1; this.broken = true; this.K.acc = 5; this.say("We're hit! Going down, hold on!"); this.onDown && this.onDown(true); return; } if (this.st === 'down') { this.broken = true; this.hp = 1; return; } this.hp = 1; this.st = 'crash'; this.t = 0; this.spinV = rnd(1.1, 1.7) * (Math.random() < 0.5 ? -1 : 1); this.M.game.ui.message(`${this.id || this.name} is going down`, 3, 'bad'); this.M.audio.radio(); this.onDown && this.onDown(); }

  // ---------- orders ----------
  land(p) { this.to = V(p.x, 0, p.z); this.st = 'land'; this.t = 0; this.from = V(this.pos.x, 0, this.pos.z); }
  leave(p) { this.to = V(p.x, 0, p.z); this.st = 'leave'; this.t = 0; }
  patrol(p) { this.to = V(p.x, 0, p.z); if (this.st !== 'crash') this.st = 'patrol'; this.t = 0; }

  smokes(dt) { if ((this.e = (this.e || 0) - dt) <= 0) { this.e = 0.07; const X = this.M.fx; this.st === 'down' ? X.column(this.out(1.2, 3.8, -1, _v), 0.5, 0.7) : X.trailSmoke(this.out(1.2, 3.7, 0, _v), 1.3, 0.6, 0.2); } }
  update(dt) {
    const M = this.M, K = this.K, T = M.terrain, g = T.height(this.pos.x, this.pos.z), s = Math.sin(this.yaw), c = Math.cos(this.yaw); this.t += dt; this.agl = this.pos.y - g; if (this.broken) this.smokes(dt); if (this.st === 'down') { this.vel.set(0, 0, 0); this.pos.y += (g - this.pos.y) * Math.min(1, dt * 4); this.pitch *= 1 - dt * 3; this.roll *= 1 - dt * 3; this.slap += (0.12 - this.slap) * dt; this.ramp = Math.min(1, this.ramp + dt * 0.5); this.dust(dt); this.place(dt); return; }
    let wx = 0, wz = 0, H = K.alt, wy = null, look = null, vmax = K.max; const d = this.to ? flat(this.to, this.pos) : 0;
    if (this.st === 'crash') { this.yaw += this.spinV * dt; this.vel.x *= 1 - dt * 0.25; this.vel.z *= 1 - dt * 0.25; this.vel.y = Math.max(-9.5, this.vel.y - 5 * dt); this.pos.addScaledVector(this.vel, dt); this.roll += (0.35 * Math.sign(this.spinV) - this.roll) * dt; this.pitch += (-0.12 - this.pitch) * dt; if ((this.e = (this.e || 0) - dt) <= 0) { this.e = 0.05; M.fx.trailSmoke(this.out(0, 3.5, 1, _v), 1.6, 0.7, 0.15); M.fx.trailFire(this.out(0, 3.6, 0, _v), 1); } if (this.pos.y - T.height(this.pos.x, this.pos.z) < 0.4) this.wreck(); else this.place(dt); return; }
    if (this.st === 'land') {
      H = clamp(d * 0.19 + 2.2, 0, K.alt); vmax = clamp(Math.sqrt(2 * (this.broken ? 4.2 : 2.3) * Math.max(0, d - 0.5)), 0.6, K.max); if (this.sling) H += this.sling.len; const near = d < 2.6; if (near) { H = this.sling ? this.sling.len + 0.4 : -0.5; wy = this.sling ? -2 : -clamp(this.agl * 0.55, 0.7, this.broken ? 5 : 3); vmax = 0.8; } wx = (this.to.x - this.pos.x) / (d || 1) * vmax; wz = (this.to.z - this.pos.z) / (d || 1) * vmax; if (near) { wx = (this.to.x - this.pos.x) * 0.6; wz = (this.to.z - this.pos.z) * 0.6; }
      if (d > 30) look = Math.atan2(-(this.to.x - this.pos.x), -(this.to.z - this.pos.z)); if (K.name === KIND.yasur.name && !this.sling) this.ramp = clamp(this.ramp + (d < 190 ? dt * 0.24 : 0), 0, 1); this.slap += ((d < 500 && d > 15 ? 0.95 : 0.4) - this.slap) * dt * 0.8;
      if (near && !this.sling && this.agl < 0.35) { this.st = 'down'; this.t = 0; this.onLand && this.onLand(); }
      if (near && this.sling && this.agl < this.sling.len + 1) this.release();
    } else if (this.st === 'leave') { const k = clamp(this.t / 3.5, 0, 1); H = 6 + (K.alt + 6) * k; vmax = K.max * k; wx = (this.to.x - this.pos.x) / (d || 1) * vmax; wz = (this.to.z - this.pos.z) / (d || 1) * vmax; if (k > 0.25) look = Math.atan2(-(this.to.x - this.pos.x), -(this.to.z - this.pos.z)); this.ramp = Math.max(0, this.ramp - dt * 0.4); this.slap += (0.55 - this.slap) * dt; if (d < 60) { this.gone = true; return; } }
    else if (this.st === 'patrol') this.hunt(dt, d, o => { wx = o.x; wz = o.z; H = o.h; look = o.look; });
    else if (this.st === 'fly' && this.to) { wx = (this.to.x - this.pos.x) / (d || 1) * vmax; wz = (this.to.z - this.pos.z) / (d || 1) * vmax; look = Math.atan2(-wx, -wz); }
    // the ground ahead decides the height
    let top = g; if (!(this.st === 'land' && d < 60)) for (const k of [1.2, 2.6, 4.2]) top = Math.max(top, T.height(this.pos.x + this.vel.x * k, this.pos.z + this.vel.z * k)); const vy = wy !== null ? wy : clamp((top + H - this.pos.y) * 0.75, -7, 9); let ax = wx - this.vel.x, az = wz - this.vel.z; const a = Math.hypot(ax, az), lim = K.acc * (this.st === 'land' && d < 60 ? 0.9 : 1); if (a > lim) { ax *= lim / a; az *= lim / a; } else { ax *= 0.9; az *= 0.9; }
    this.vel.x += ax * dt; this.vel.z += az * dt; this.vel.y += clamp(vy - this.vel.y, -5 * dt, 5 * dt); this.pos.addScaledVector(this.vel, dt); { const y = T.height(this.pos.x, this.pos.z) + (this.sling ? 5 : 0); if (this.pos.y < y) { this.pos.y = y; this.vel.y = Math.max(0, this.vel.y); } }
    if (look !== null) { const w = wrap(look - this.yaw), r = clamp(w * 0.9, -0.62, 0.62); this.yr = (this.yr || 0) + (r - (this.yr || 0)) * Math.min(1, dt * 2.5); } else this.yr = (this.yr || 0) * (1 - Math.min(1, dt * 2)); this.yaw += this.yr * dt;
    const f = -(ax * s + az * c), r = ax * c - az * s, v = -(this.vel.x * s + this.vel.z * c); this.pitch += (clamp(-f * 0.045 - v * 0.0022, -0.26, 0.24) - this.pitch) * Math.min(1, dt * 1.8); this.roll += (clamp(-r * 0.055 - this.yr * v * 0.009, -0.42, 0.42) - this.roll) * Math.min(1, dt * 2); this.dust(dt); this.place(dt);
  }
  dust(dt) { // what the rotor blows off the ground
    if (this.agl > 17 || (this.dT = (this.dT || 0) - dt) > 0) return; const M = this.M, C = M.camera.position; this.dT = 0.055; if (this.pos.distanceToSquared(C) > 40000) return; const k = 1 - this.agl / 17, X = M.fx, a = Math.random() * 6.283, r = rnd(5, 9), x = this.pos.x + Math.cos(a) * r, z = this.pos.z + Math.sin(a) * r; X.c.setRGB(0.5, 0.45, 0.35); X.smoke.emit(_v.set(x, M.terrain.height(x, z) + 0.3, z), _w.set(Math.cos(a) * rnd(7, 13), rnd(0.5, 1.8), Math.sin(a) * rnd(7, 13)), rnd(1, 1.9), 0.9, 4.2, X.c, 0.26 * k, 1.6, 0.15);
  }
  place(dt) {
    const m = this.mesh, D = m.userData; _e.set(this.pitch, this.yaw, this.roll); this.q.setFromEuler(_e); m.position.copy(this.pos); m.quaternion.copy(this.q); this.spin += dt * 9.3; D.rotor.rotation.y = this.spin; D.tail.rotation.x = this.spin * 2.7; if (D.inside) { const n = this.pos.distanceToSquared(this.M.camera.position) < 6400; D.inside.visible = n; D.ramp.visible = n || this.ramp > 0.1; } if (D.setRamp) D.setRamp(this.ramp);
    for (const u of this.riders) this.sit(u); const S = this.sling; if (S) { const v = S.v, sw = V(-this.vel.x * 0.035, 0, -this.vel.z * 0.035); v.pos.set(this.pos.x + sw.x, this.pos.y - S.len - 1.6, this.pos.z + sw.z); v.yaw = this.yaw; v.speed = 0; v.vel.copy(this.vel); v.mesh.position.copy(v.pos); v.mesh.rotation.set(0, v.yaw, 0); v.mesh.visible = true; S.line.position.set(0, 0, 0); const P = S.line.geometry.attributes.position, h = this.out(0, 0.7, 0.2, _v); let i = 0; for (const [x, z] of [[-0.9, -1.8], [0.9, -1.8], [-0.9, 1.8], [0.9, 1.8]]) { P.setXYZ(i++, h.x, h.y, h.z); const o = v.out(x, z, _w); P.setXYZ(i++, o.x, v.pos.y + 1.7, o.z); } P.needsUpdate = true; }
  }
  // ---------- men on board ----------
  mount(u) { const i = CABIN.seats.findIndex((_, k) => !this.riders.some(r => r.seatI === k) && !CABIN.mine.includes(k)); if (i < 0) return false; if (u.cover) { u.cover.taken = null; u.cover = null; } u.ride = this; u.seatI = i; u.order = null; u.route = null; u.prone = 0; this.riders.push(u); return true; }
  sit(u) {
    const [x, z] = CABIN.seats[u.seatI], o = this.out(x, CABIN.floor + 0.44, z, _w); u.pos.copy(o); u.vel.copy(this.vel); u.yaw = this.yaw + (x > 0 ? Math.PI / 2 : -Math.PI / 2); const m = u.mesh; m.position.copy(o); m.rotation.set(0, u.yaw, 0); if (!m.visible) return; poseSoldier(m, 1.57, 0, 0, 0, 0, 0, 0, 0); const P = m.userData.parts, t = this.M.time; for (const l of P.legs) { l.leg.rotation.x = 1.42; l.shin.rotation.x = -1.4; } P.hips.position.y = 0.12 + Math.sin(t * 13 + u.seatI) * 0.004; P.head.rotation.y = Math.sin(t * 0.4 + u.seatI * 2) * 0.6; P.head.rotation.x = Math.sin(t * 0.7 + u.seatI) * 0.1;
  }
  // down the ramp, one after the other. n: how many are out already
  drop(v, u, n = this.nOut = (this.nOut || 0) + 1) { const M = this.M; this.riders = this.riders.filter(r => r !== u); u.ride = null; const p = this.out(n % 2 ? 0.9 : -0.9, 0, CABIN.door[1] + (n % 3) * 1.1, V()); u.pos.set(p.x, 0, p.z); M.world.place(u.pos); u.pos.y = M.terrain.height(u.pos.x, u.pos.z); u.crouch = 0.3; u.mv = null; u.route = null; u.navT = 0; u.order = null; u.vel.set(0, 0, 0); u.yaw = this.yaw + Math.PI; }
  // ---------- a vehicle under it ----------
  hang(v, len = 9) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(24), 3)); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x2a2a28 })); l.frustumCulled = false; this.M.scene.add(l); v.slung = this; this.sling = { v, len, line: l }; this.K.max = 38; this.place(0); }
  release() { const S = this.sling, v = S.v, M = this.M; this.sling = null; M.scene.remove(S.line); v.slung = null; const N = M.vnav, p = N.no[N.at(v.pos.x, v.pos.z)] ? N.pos(N.free(v.pos)) : v.pos; v.pos.x = p.x; v.pos.z = p.z; v.vel.set(0, 0, 0); v.path = v.goal = null; v.place(1); M.audio.thump(55, 0.5, 0.3); this.onDrop && this.onDrop(v); }

  // ---------- the attack helicopter ----------
  hunt(dt, d, put) {
    const M = this.M, K = this.K, now = M.time; this.slap += (0.6 - this.slap) * dt; if (this.ammo === undefined) this.ammo = 230; if ((this.lookT = (this.lookT || 0) - dt) <= 0) { this.lookT = 0.5; let b = null, bs = 1e9; const e = this.eye(V()); for (const o of M.foesOf(0)) { const q = flat(o.pos, this.to), r = flat(o.pos, this.pos); if (q > 270 || r > 340) continue; if (this.ours(o.pos, o.vehicle ? 17 : 14)) continue; let s = r * 0.5 + q * 0.3 - (o.vehicle ? 130 : 0) - (o === this.target ? 50 : 0) - (o.role === 'rocketeer' ? 60 : 0) - (o === this.foe ? 40 : 0); if (s < bs && M.los(e, o.chest(_v))) { bs = s; b = o; } } if (b !== this.target) { this.target = b; this.react = rnd(0.8, 1.6); this.burst = 0; } if (b && !this.called) { this.called = true; this.say('Enemies in sight, engaging.'); } }
    // round and round the place; with a target it keeps its nose on it
    const R = d > 260 ? 0 : 120, t = this.target && active(this.target) ? this.target : null, a = Math.atan2(this.pos.x - this.to.x, this.pos.z - this.to.z) + 0.55, x = this.to.x + Math.sin(a) * R, z = this.to.z + Math.cos(a) * R, l = Math.hypot(x - this.pos.x, z - this.pos.z) || 1, v = d > 260 ? K.max : t ? 15 : 24; put({ x: (x - this.pos.x) / l * v, z: (z - this.pos.z) / l * v, h: K.alt + Math.sin(now * 0.3) * 5, look: t ? Math.atan2(this.pos.x - t.pos.x, this.pos.z - t.pos.z) : Math.atan2(this.pos.x - x, this.pos.z - z) });
    if (!t || this.ammo <= 0) return; const D = this.mesh.userData, e = this.out(0, 0.8, -3.9, V()), c = t.chest(V()), dir = c.clone().sub(e), r = dir.length(); dir.divideScalar(r); { const s = Math.sin(this.yaw), k = Math.cos(this.yaw), lx = dir.x * k - dir.z * s, lz = dir.x * s + dir.z * k; D.gun.rotation.set(Math.asin(clamp(dir.y, -1, 1)) - this.pitch, Math.atan2(-lx, -lz), 0, 'YXZ'); if (Math.abs(Math.atan2(-lx, -lz)) > 1.4) return; } if ((this.react -= dt) > 0) return;
    if (t.vehicle && !t.heli && this.rk !== 0 && r > 80 && (this.rkT = (this.rkT || 0) - dt) <= 0) { this.rkT = 13; this.rk = (this.rk ?? 4) - 1; const o = this.out(this.rk % 2 ? 2.2 : -2.2, 1.2, -1.2, V()), q = c.clone().addScaledVector(t.vel, r / 82).setY(c.y + r * r * 0.00016).sub(o).normalize(); M.fireRocket(this, o, q); return; }
    this.fT = (this.fT || 0) - dt; if (this.burst > 0) { if (this.fT > 0) return; this.fT = K.gun.rof; this.burst--; this.ammo--; if (this.ours(c, 12)) { this.burst = 0; return; } const er = 0.0125; dir.x += gauss() * er; dir.y += gauss() * er * 0.7; dir.z += gauss() * er; M.shoot(this, e, dir.normalize(), 85, true, this); const mz = D.mz.getWorldPosition(V()), dd = mz.distanceTo(M.camera.position); M.bigFlash(mz, dir, 1.6); if (dd < 700) M.audio.heavyGun(e, false, false); } else if ((this.gp = (this.gp || 0) - dt) <= 0) { this.burst = Math.round(rnd(4, 7)); this.gp = rnd(3, 6); }
  }
  ours(p, r) { const M = this.M; return (active(M.player) && !M.player.vehicle && flat(M.player.pos, p) < r) || M.units.some(u => u.team === 0 && !u.dead && !u.ride && flat(u.pos, p) < r) || M.vehicles.some(v => v.team === 0 && !v.dead && flat(v.pos, p) < r * 0.6); }

  wreck() {
    const M = this.M, X = M.fx; this.dead = true; this.st = 'gone'; for (const u of [...this.riders]) { this.drop(this, u); u.damage(Math.round(rnd(20, 110)), null, _v.set(rnd(-1, 1), 0.2, rnd(-1, 1)).normalize(), false, 'blast', 0.8); } if (this.sling) this.release(); const p = this.pos.clone(); p.y = M.terrain.height(p.x, p.z) + 1.2; X.explosion(p, 1.3, null, { ground: true, cam: M.camera.position }); M.audio.vehicleBlast(p); this.burn = M.wreckMat(); const D = this.mesh.userData; this.mesh.traverse(o => { if (o.isMesh && o !== D.disc) o.material = this.burn; }); D.disc.visible = false; D.rotor.rotation.z = 0.12; this.pos.y = p.y - 1.5; _e.set(-0.1, this.yaw, 0.22 * Math.sign(this.spinV || 1)); this.mesh.quaternion.setFromEuler(_e); this.mesh.position.copy(this.pos); this.deadT = 0; const W = M.world, s = 3.4; W.add({ x0: p.x - s, x1: p.x + s, z0: p.z - s, z1: p.z + s, y0: p.y - 3, y1: p.y + 1.6, m: 'metal' }); this.onWreck && this.onWreck();
  }
  burning(dt) { this.deadT += dt; const k = clamp(1.05 - this.deadT / 90, 0, 1), X = this.M.fx; this.burn.heat.value = clamp(1 - this.deadT / 35, 0, 1); if (k > 0 && (this.smT = (this.smT || 0) - dt) <= 0) { this.smT = 0.1; X.column(_v.set(this.pos.x, this.pos.y + 2.5, this.pos.z), k, 1.4); if (k > 0.3) X.flames(this.out(rnd(-1, 1), 2.4, rnd(-4, 4), _v), k); } }
  remove() { if (this.sling) { this.M.scene.remove(this.sling.line); this.sling.v.slung = null; this.sling = null; } this.M.scene.remove(this.mesh); this.gone = true; }
}
