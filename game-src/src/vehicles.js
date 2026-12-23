// Vehicles: a Humvee with a heavy machine gun and an eight-wheeled armored vehicle with a cannon.
// Each has its own crew (driver and gunner). Its body is real cover: bullets stop at it, people walk around it, and squads advance behind it.
// A vehicle looks like a Unit to the rest of the game (pos, vel, eye, chest, target ...), so squads can see it, fear it and shoot at it.
import * as THREE from 'three';
import { vehicleModel, vehicleDetail } from './vehmodels.js';
import { active } from './squadai.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = (a, b) => a + Math.random() * (b - a), flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
const wrap = a => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; }, turn = (a, b, k) => a + clamp(wrap(b - a), -k, k);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), _v = V(), _q = new THREE.Quaternion(), _m = new THREE.Matrix4();
// L W H: body. hp. small: share of rifle damage that gets through. gun: [seconds between shots, damage to people, burst, pause, turret speed, aim error]
export const KINDS = {
  humvee: { name: 'Humvee', L: 5, W: 2.3, H: 1.78, hp: 700, small: 0.1, max: 17, back: 5, acc: 6, turnR: 8, gun: { name: 'Heavy machine gun', rof: 0.12, dmg: 62, toMe: 24, veh: 9, burst: [5, 10], gap: [0.7, 1.6], slew: 2.2, err: 0.0085, mag: 100, reload: 4, fov: 40, vol: 1.6 } },
  apc: { name: 'Armored vehicle', L: 6.8, W: 2.8, H: 2.1, hp: 1450, small: 0, max: 12, back: 4, acc: 4, turnR: 9, gun: { name: 'Cannon', rof: 0.42, dmg: 95, toMe: 34, veh: 70, burst: [2, 4], gap: [1.4, 2.6], slew: 1.3, err: 0.006, mag: 24, reload: 5, fov: 34, vol: 2, splash: 2.6 } },
  truck: { name: 'Truck', L: 7.3, W: 2.44, H: 1.45, hp: 420, small: 0.24, max: 15, back: 4, acc: 4.5, turnR: 9, body: [[1.15, 0.5, 2.45, 0.78, -1.6], [0.95, 0.5, 1.5, 0.75, -2.9], [1.22, 0.7, 1.55, 2.15, 1.48]], gun: { none: true, name: 'Riding', rof: 1, dmg: 0, toMe: 0, veh: 0, burst: [1, 1], gap: [1, 1], slew: 1, err: 1, mag: 0, reload: 1, fov: 60, vol: 0 } }, // carries people, see trucks.js. body: boxes that stop bullets
};
// ---------- ways wide enough for a vehicle: a 3 m grid, roads are cheap ----------
const G = 3;
export class VehicleNav {
  constructor(M) {
    const W = M.world, n = this.n = Math.floor(W.size / G), nz = this.nz = Math.floor(W.sizeZ / G), no = this.no = new Uint8Array(n * nz); this.half = W.half; this.halfZ = W.halfZ; this.hop = M.map.hop || null; this.g = new Float32Array(n * nz); this.from = new Int32Array(n * nz); this.seen = new Uint32Array(n * nz); this.run = 0;
    const mark = (x0, x1, z0, z1, m) => { const a = v => Math.max(0, Math.ceil((v + this.half) / G - 0.5)), b = v => Math.min(n - 1, Math.floor((v + this.half) / G - 0.5)); for (let j = Math.max(0, Math.ceil((z0 - m + this.halfZ) / G - 0.5)), e = Math.min(nz - 1, Math.floor((z1 + m + this.halfZ) / G - 0.5)); j <= e; j++) for (let i = a(x0 - m); i <= b(x1 + m); i++) no[j * n + i] = 1; };
    for (const b of W.boxes) { const h = W.height((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2); if (b.y1 > h + 0.55 && b.y0 < h + 2) mark(b.x0, b.x1, b.z0, b.z1, 1.75); } for (const t of M.trees) mark(t.x, t.x, t.z, t.z, 1.7 + t.r);
    for (let i = 0; i < n; i++) no[i] = no[(nz - 1) * n + i] = 1; for (let j = 0; j < nz; j++) no[j * n] = no[j * n + n - 1] = 1; if (M.map.shutV) for (let j = 0; j < nz; j++) for (let i = 0; i < n; i++) if (M.map.shutV((i + 0.5) * G - this.half, (j + 0.5) * G - this.halfZ)) no[j * n + i] = 1; this.road = new Uint8Array(n * nz); const R = M.map.roads; if (R) for (const [w, p] of R) if (w > 4) for (let i = 1; i < p.length; i++) { const L = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); for (let s = 0; s <= L; s += 1.5) { const x = p[i - 1][0] + (p[i][0] - p[i - 1][0]) * s / L, z = p[i - 1][1] + (p[i][1] - p[i - 1][1]) * s / L; this.road[this.at(x, z)] = 1; } }
  }
  at(x, z) { const n = this.n; return clamp(Math.floor((z + this.halfZ) / G), 0, this.nz - 1) * n + clamp(Math.floor((x + this.half) / G), 0, n - 1); }
  pos(c) { return V((c % this.n + 0.5) * G - this.half, 0, (((c / this.n) | 0) + 0.5) * G - this.halfZ); }
  free(p, r = 14) { const n = this.n, c = this.at(p.x, p.z); if (!this.no[c]) return c; const ci = c % n, cj = (c / n) | 0; let b = -1, bd = 1e9; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const x = ci + i, z = cj + j; if (x < 0 || z < 0 || x >= n || z >= this.nz || this.no[z * n + x]) continue; const d = i * i + j * j; if (d < bd) { bd = d; b = z * n + x; } } return b < 0 ? c : b; }
  clear(a, b) { const d = flat(a, b), k = Math.ceil(d / 1.2); for (let i = 0; i <= k; i++) if (this.no[this.at(a.x + (b.x - a.x) * i / (k || 1), a.z + (b.z - a.z) * i / (k || 1))]) return false; return true; }
  path(a, b) {
    if (this.hop) b = this.hop(a, b, 240, true); // long trips go in legs, over the bridges
    const n = this.n, run = ++this.run, { g, from, seen, no, road } = this, s = this.free(a), t = this.free(b), ti = t % n, tj = (t / n) | 0, H = [], h = c => Math.hypot(c % n - ti, ((c / n) | 0) - tj) * 1.5;
    const push = (c, f) => { let k = H.length; H.push([f, c]); while (k) { const q = (k - 1) >> 1; if (H[q][0] <= f) break; H[k] = H[q]; k = q; } H[k] = [f, c]; }, pop = () => { const r = H[0], e = H.pop(), m = H.length; if (m) { let k = 0; for (;;) { let q = 2 * k + 1; if (q >= m) break; if (q + 1 < m && H[q + 1][0] < H[q][0]) q++; if (H[q][0] >= e[0]) break; H[k] = H[q]; k = q; } H[k] = e; } return r[1]; };
    g[s] = 0; from[s] = -1; seen[s] = run; push(s, h(s)); let best = s, bh = h(s), k = 0;
    while (H.length && k++ < 30000) { const c = pop(); if (c === t) { best = c; break; } const q = h(c); if (q < bh) { bh = q; best = c; } const ci = c % n, cj = (c / n) | 0; for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) { if (!x && !y) continue; const m = (cj + y) * n + ci + x; if (no[m] || (x && y && (no[cj * n + ci + x] || no[(cj + y) * n + ci]))) continue; const e = g[c] + (x && y ? 1.414 : 1) * (road[m] ? 1 : 1.7); if (seen[m] === run && g[m] <= e + 0.01) continue; seen[m] = run; g[m] = e; from[m] = c; push(m, e + h(m)); } }
    const o = []; for (let c = best; c >= 0; c = from[c]) o.push(this.pos(c)); o.reverse(); const out = [o[0]]; let i = 0; while (i < o.length - 1) { let j = Math.min(o.length - 1, i + 9); while (j > i + 1 && !this.clear(o[i], o[j])) j--; out.push(o[j]); i = j; } return out;
  }
}

export class Vehicle {
  constructor(M, kind, team, at, yaw) {
    const K = this.K = KINDS[kind]; this.M = this.mode = M; this.kind = kind; this.team = team; this.vehicle = true; this.ai = true; this.name = K.name; this.W = { supp: 0.3 }; this.squad = null; this.sq = null;
    this.pos = V(at.x, M.terrain.height(at.x, at.z), at.z); this.vel = V(); this.yaw = yaw; this.speed = 0; this.steer = 0; this.hp = K.hp; this.dead = false; this.deadT = 0; this.downed = false; this.crouch = this.prone = this.supp = 0; this.skill = 0.5; this.role = 'vehicle';
    this.tYaw = 0; this.tPitch = 0; this.target = null; this.seen = 0; this.lookT = Math.random() * 0.3; this.react = 1; this.burst = 0; this.gap = 1; this.fireT = 0; this.mag = K.gun.mag; this.reloadT = 0;
    this.goal = null; this.path = null; this.pathT = 0; this.stuck = 0; this.rev = 0; this.boss = null; this.pace = 5; this.seats = { drive: null, gun: null }; this.want = 0; this.wantTurn = 0; this.smokes = kind === 'truck' ? 0 : 1; this.fall = 0; this.riders = []; this.job = null;
    this.mesh = vehicleModel(kind, team); M.scene.add(this.mesh); this.hits = 0;
    const l = K.L / 2, w = K.W / 2; this.covers = [[-0.65, l + 0.95], [0.65, l + 0.95], [-w - 0.75, l * 0.45], [w + 0.75, l * 0.45], [-w - 0.75, -l * 0.35], [w + 0.75, -l * 0.35]].map(([x, z]) => ({ p: V(), h: 1.6, taken: null, veh: this, lx: x, lz: z })); this.place(0);
  }
  // local (x right, z back) → world
  out(x, z, o = V()) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); return o.set(this.pos.x + x * c + z * s, 0, this.pos.z - x * s + z * c); }
  local(p) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw), dx = p.x - this.pos.x, dz = p.z - this.pos.z; return { x: dx * c - dz * s, z: dx * s + dz * c }; }
  eye(o) { return o.set(this.pos.x, this.pos.y + this.K.H + 0.55, this.pos.z); }
  chest(o) { return o.set(this.pos.x, this.pos.y + (this.K.body ? 1.25 : this.K.H + 0.4), this.pos.z); }
  hitParts() { return []; }
  get driver() { return this.seats.drive; } get gunner() { return this.seats.gun; }

  // ray against the body (a turned box) and the turret. → distance or -1
  ray(o, d, maxT) {
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), dx = o.x - this.pos.x, dz = o.z - this.pos.z, K = this.K; if (dx * dx + dz * dz > (maxT + 6) ** 2) return -1; const ox = dx * c - dz * s, oz = dx * s + dz * c, vx = d.x * c - d.z * s, vz = d.x * s + d.z * c, oy = o.y - this.pos.y; let best = -1;
    for (const [w, y0, y1, l, z] of K.body || [[K.W / 2, 0.35, K.H, K.L / 2, 0], [0.62, K.H, K.H + 0.75, 0.75, 0.2]]) { let t0 = 0, t1 = maxT, ok = true; for (const [p, v, a, b] of [[ox, vx, -w, w], [oy, d.y, y0, y1], [oz, vz, z - l, z + l]]) { if (Math.abs(v) < 1e-7) { if (p < a || p > b) { ok = false; break; } continue; } let u = (a - p) / v, e = (b - p) / v; if (u > e) [u, e] = [e, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, e); if (t0 > t1) { ok = false; break; } } if (ok && (best < 0 || t0 < best)) best = t0; } return best;
  }
  // push somebody standing in the way out of the body
  shove(p, r) { const K = this.K, q = this.local(p); if (Math.abs(p.y - this.pos.y) > 1.9) return false; const w = K.W / 2 + r, l = K.L / 2 + r; if (Math.abs(q.x) >= w || Math.abs(q.z) >= l) return false; const a = w - Math.abs(q.x), b = l - Math.abs(q.z); if (a < b) q.x = Math.sign(q.x || 1) * w; else q.z = Math.sign(q.z || 1) * l; const o = this.out(q.x, q.z, _v); p.x = o.x; p.z = o.z; return true; }
  dist(p) { const q = this.local(p); return Math.hypot(Math.max(0, Math.abs(q.x) - this.K.W / 2), Math.max(0, Math.abs(q.z) - this.K.L / 2)); }

  // kind of hit: 'small' = bullets, 'big' = already worked out
  damage(n, from, dir, head, big = false) {
    if (this.dead) return; const real = (big ? n : n * this.K.small) * (this.kind === 'truck' && this.conv && this.conv.left ? 0.35 : 1); /* a moving convoy can take an ambush */ this.hp -= real; if (from && from.team !== this.team && !this.target && from.pos) { this.target = from; this.react = 0.8; } if (from && real > 0) this.by = from;
    if (this.hp <= 0) this.explode(from);
  }
  explode(by) {
    const M = this.M; this.dead = true; this.hp = 0; this.deadT = 0; this.speed = 0; this.vel.set(0, 0, 0); M.lastHit = M.time; for (const k in this.seats) if (this.seats[k]) M.leaveVehicle(true); if (this.sq) this.sq.veh = null; for (const u of [...this.riders]) { M.motor.drop(this, u); u.damage(Math.round(rnd(60, 190)), by && by.team !== u.team ? by : null, _v.set(rnd(-1, 1), 0.3, rnd(-1, 1)).normalize(), false, 'blast', 1.2); }
    const top = this.chest(V()), low = V(this.pos.x, this.pos.y + 0.6, this.pos.z), X = M.fx, cam = { ground: true, cam: M.camera.position }; X.explosion(low, 1.05, null, cam); X.explosion(top.setY(top.y + 1.2), 0.55, V(0, 9, 0), cam); M.audio.vehicleBlast(this.pos);
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; X.c.setRGB(0.16, 0.14, 0.12); X.smoke.emit(low, _v.set(Math.cos(a) * 9, 2.5 + Math.random() * 3, Math.sin(a) * 9), 5 + Math.random() * 3, 2.2, 8.5, X.c, 0.8, 1.1, 0.5); } // dirty ring rolling outwards
    { const d = this.pos.distanceTo(M.camera.position); if (d < 45) M.feel.blast(M.player, _v.copy(M.camera.position).sub(this.pos).normalize(), 1.5 * (1 - d / 45)); } this.wreck(); for (const u of M.units.concat([M.player])) if (!u.dead && !u.vehicle && u !== by) { const d = this.dist(u.pos); if (d < 5) u.damage(Math.round(110 * (1 - d / 5)), by && by.team !== u.team ? by : null, _v.copy(u.pos).sub(this.pos).normalize(), false, 'blast', 1.5 - d / 5); }
    if (by === M.player && this.team === 1) { M.kills++; M.game.ui.killfeed(`${this.name} destroyed`); } else M.game.ui.killfeed(this.team === 1 ? `Enemy ${this.name.toLowerCase()} destroyed` : `We lost a ${this.name.toLowerCase()}`); M.vehicleLost(this);
  }

  // what is left: a charred, glowing hull. The turret and a wheel or two are thrown clear, burning pieces rain down, ammunition keeps going off
  wreck() {
    vehicleDetail(this.mesh, false); this.mesh.visible = true; const M = this.M, D = this.mesh.userData, S = M.scene; this.burnMat = M.wreckMat(); this.mesh.traverse(o => { if (o.isMesh) o.material = this.burnMat; }); this.flyers = []; const s = D.wr * 0.72;
    const toss = (o, up, out, r) => { S.attach(o); const a = Math.random() * 6.283; this.flyers.push({ o, wheel: o !== D.tur, q: null, vel: V(Math.cos(a) * out, up, Math.sin(a) * out), spin: V(rnd(-4, 4), rnd(-2, 2), rnd(-4, 4)), r, e: 0 }); };
    toss(D.tur, rnd(9, 12.5), rnd(2, 4.5), this.kind === 'apc' ? 0.45 : 0.4); D.wheels.forEach((w, i) => { if (i % 3 === (this.kind === 'apc' ? 1 : 0)) toss(w, rnd(5, 9), rnd(4, 8), D.wr * 0.4); else w.scale.setScalar(0.86); }); this.mesh.position.y -= s * 0.35; D.body.rotation.z += rnd(-0.05, 0.05);
    this.bits = []; for (let i = 0; i < 9; i++) { const a = Math.random() * 6.283, q = rnd(5, 13); this.bits.push({ pos: this.chest(V()), vel: V(Math.cos(a) * q, rnd(7, 16), Math.sin(a) * q), t: rnd(3, 7), e: 0 }); } this.popT = rnd(1, 2);
  }
  clear() { this.M.scene.remove(this.mesh); for (const f of this.flyers || []) this.M.scene.remove(f.o); }
  burning(dt) {
    const M = this.M, X = M.fx, t = this.deadT, k = clamp(1.05 - t / 75, 0, 1), near = flat(this.pos, M.camera.position); this.heat = k; const g = clamp(1 - t / 32, 0, 1) * (0.75 + 0.25 * Math.sin(t * 9 + Math.sin(t * 23))); this.burnMat.heat.value = g;
    for (const f of this.flyers) if (!f.rest) { f.vel.y -= 11 * dt; f.o.position.addScaledVector(f.vel, dt); f.o.rotation.x += f.spin.x * dt; f.o.rotation.y += f.spin.y * dt; f.o.rotation.z += f.spin.z * dt; const y = M.groundY(f.o.position.x, f.o.position.z) + f.r; if (f.o.position.y < y) { f.o.position.y = y; if (f.vel.y < -2.5) { if (near < 90) { X.dust(_v.copy(f.o.position), 1.6); M.audio.impact(f.o.position, 'wall'); } f.vel.y *= -0.28; f.vel.x *= 0.5; f.vel.z *= 0.5; f.spin.multiplyScalar(0.45); } else { f.rest = true; f.q = new THREE.Quaternion().setFromEuler(f.wheel ? new THREE.Euler(0, rnd(0, 6), Math.PI / 2 + rnd(-0.08, 0.08), 'YXZ') : new THREE.Euler(rnd(-0.12, 0.12), rnd(0, 6), rnd(0.35, 0.6) * (Math.random() < 0.5 ? 1 : -1), 'YXZ')); f.y = M.groundY(f.o.position.x, f.o.position.z) + (f.wheel ? 0.17 : 0.36); } } if ((f.e -= dt) <= 0) { f.e = 0.045; X.trailSmoke(f.o.position, 0.55, 0.55, 0.12); X.trailFire(f.o.position, 0.7); } }
    for (const f of this.flyers) if (f.q) { const a = clamp(dt * 9, 0, 1); f.o.quaternion.slerp(f.q, a); f.o.position.y += (f.y - f.o.position.y) * a; if (Math.abs(f.o.position.y - f.y) < 0.004) f.q = null; }
    for (const b of this.bits) { b.t -= dt; const y = M.groundY(b.pos.x, b.pos.z) + 0.1; if (b.pos.y > y || b.vel.y > 0) { b.vel.y -= 11 * dt; b.pos.addScaledVector(b.vel, dt); } else b.pos.y = y; if ((b.e -= dt) <= 0) { b.e = b.pos.y > y ? 0.04 : 0.11; X.trailFire(b.pos, b.pos.y > y ? 0.45 : 0.7); if (Math.random() < 0.5) X.trailSmoke(b.pos, 0.3, 0.4, 0.16); } } this.bits = this.bits.filter(b => b.t > 0);
    if (k > 0 && (this.smT = (this.smT || 0) - dt) <= 0) { this.smT = near < 220 ? 0.075 : 0.11; X.column(_v.set(this.pos.x, this.pos.y + this.K.H * 0.8, this.pos.z), k, this.kind === 'apc' ? 1.15 : 1); }
    if (k > 0.3 && near < 260 && (this.flT = (this.flT || 0) - dt) <= 0) { this.flT = 0.035 / Math.max(0.4, k); X.flames(this.out(0, rnd(-1, 1) * this.K.L * 0.28, _v).setY(this.pos.y + this.K.H * 0.72), k); }
    if (k > 0.12 && (this.hurtT = (this.hurtT || 0) - dt) <= 0) { this.hurtT = 0.3; for (const u of M.units.concat(M.player.vehicle ? [] : [M.player])) if (!u.dead && Math.abs(u.pos.y - this.pos.y) < 2.5 && (u.pos.x - this.pos.x) ** 2 + (u.pos.z - this.pos.z) ** 2 < 36) { const d = this.dist(u.pos); if (d < 1.5) { u.damage(Math.round((3 + 2.5 * k) * (1.4 - d * 0.6)), null, u.ai ? null : _v.copy(this.pos).sub(u.pos).normalize()); } } } // too close to the fire
    if (t < 22 && (this.popT -= dt) <= 0) { this.popT = rnd(0.12, 2.4); const p = this.chest(V()); p.y -= 0.4; X.smallBlast(p, 0.25 + Math.random() * 0.3); for (let i = 0; i < 5; i++) { X.c.setRGB(1, 0.75, 0.35); X.fire.emit(p, _v.set(rnd(-9, 9), rnd(3, 13), rnd(-9, 9)), rnd(0.4, 0.9), 0.16, 0.05, X.c, 1, 0.5, -9); } M.audio.gunshot(p, 0.6 + Math.random() * 0.8); } // rounds cooking off
  }
  say(t) { if (this.team === 0) { this.M.game.ui.callout(this.name + ': ' + t); this.M.audio.radio(); } } // spoken lines are for people on foot
  // drive to a place. slow = at walking pace, waiting for the people behind it
  push(goal, who) { this.goal = V(goal.x, 0, goal.z); this.path = null; this.pathT = 0; this.boss = who; this.mode_ = 'push'; this.idle = 0; }
  halt() { this.goal = null; this.path = null; this.mode_ = 'hold'; this.idle = 0; }

  update(dt) {
    const M = this.M, K = this.K, D = this.mesh.userData;
    if (this.dead) { this.deadT += dt; this.burning(dt); return; }
    if (this.hp < K.hp * 0.4 && (this.smT = (this.smT || 0) - dt) <= 0) { this.smT = 0.25; M.fx.trailSmoke(this.out(0, -K.L * 0.35, _v).setY(this.pos.y + K.H * 0.7), 0.5, 0.35, 0.3); }
    // driver
    if (this.driver) { const i = M.input, f = -i.gStick.y, key = c => i.key(c), y = key('KeyW') ? 1 : key('KeyS') ? -1 : f, x = key('KeyA') ? -1 : key('KeyD') ? 1 : i.gStick.x; this.want = Math.abs(y) < 0.12 ? 0 : y > 0 ? y * K.max : y * K.back; this.wantTurn = Math.abs(x) < 0.12 ? 0 : -x; } else this.drive(dt);
    const dv = this.want - this.speed, rate = Math.abs(this.want) < Math.abs(this.speed) || this.want * this.speed < 0 ? K.acc * 2 : K.acc; this.speed += clamp(dv, -rate * dt, rate * dt); this.steer += (clamp(this.wantTurn, -1, 1) - this.steer) * clamp(dt * 6, 0, 1);
    this.yaw += this.steer * this.speed / (K.turnR * clamp(0.5 + Math.abs(this.speed) / 14, 0.5, 1)) * dt * (Math.abs(this.speed) > 8 ? 8 / Math.abs(this.speed) : 1); if (!this.driver && Math.abs(this.speed) < 1.2 && Math.abs(this.steer) > 0.6) this.yaw += Math.sign(this.steer) * dt * 0.25;
    const x0 = this.pos.x, z0 = this.pos.z; this.pos.x -= Math.sin(this.yaw) * this.speed * dt; this.pos.z -= Math.cos(this.yaw) * this.speed * dt; this.walls(); const mv = Math.hypot(this.pos.x - x0, this.pos.z - z0) / dt; if (Math.abs(this.speed) > 1 && mv < Math.abs(this.speed) * 0.4) { this.speed *= 0.6; this.stuck += dt; } else if (mv > 0.5) this.stuck = 0;
    this.vel.set((this.pos.x - x0) / dt, 0, (this.pos.z - z0) / dt); this.people(); this.place(dt); this.turret(dt);
  }
  // keep out of walls, trees and other vehicles: three circles along the body
  walls() {
    const M = this.M, K = this.K, r = K.W / 2 + 0.05, l = K.L / 2 - r + 0.1; this.pos.y = M.terrain.height(this.pos.x, this.pos.z);
    for (const z of [-l, 0, l]) { const c = this.out(0, z); c.y = this.pos.y + 0.1; const x = c.x, y = c.z; M.world.collide(c, r); const k = Math.floor(c.x / 20), j = Math.floor(c.z / 20); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const t of M.treeGrid.get((k + a) + ',' + (j + b)) || []) { const dx = c.x - t.x, dz = c.z - t.z, d = Math.hypot(dx, dz), m = t.r + r; if (d < m && d > 1e-4) { c.x = t.x + dx / d * m; c.z = t.z + dz / d * m; } }
      for (const v of M.vehicles) if (v !== this) for (const q of [-1, 0, 1]) { const e = v.out(0, q * (v.K.L / 2 - v.K.W / 2)), dx = c.x - e.x, dz = c.z - e.z, d = Math.hypot(dx, dz), m = r + v.K.W / 2; if (d < m && d > 1e-4) { c.x = e.x + dx / d * m; c.z = e.z + dz / d * m; } }
      const ex = c.x - x, ez = c.z - y; if (ex || ez) { this.pos.x += ex; this.pos.z += ez; if (z) this.yaw += clamp((ex * Math.cos(this.yaw) - ez * Math.sin(this.yaw)) * Math.sign(z) * 0.12, -0.03, 0.03); } }
    const e = M.half - 40, ez = M.halfZ - 40; this.pos.x = clamp(this.pos.x, -e, e); this.pos.z = clamp(this.pos.z, -ez, ez); if (M.map.river) M.map.river(this.pos, 1.6);
  }
  people() { // nobody stands inside it, and an enemy in front of a fast one is run over
    const M = this.M, fast = Math.abs(this.speed) > 4.5; for (const u of M.units) { if (u.dead || u.ride || (u.pos.x - this.pos.x) ** 2 + (u.pos.z - this.pos.z) ** 2 > 36) continue; if (this.shove(u.pos, u.downed ? 0.1 : 0.32)) { if (fast && u.team !== this.team) u.damage(200, this.driver || this, _v.copy(this.vel).normalize(), true, 'blast', 0.8); else M.collide(u.pos); } }
    const p = M.player; if (!p.dead && !p.vehicle && this.shove(p.pos, 0.36)) { if (fast && this.team === 1) p.damage(70, this, _v.copy(this.vel).normalize()); M.collide(p.pos); }
  }
  place(dt) {
    const M = this.M, K = this.K, D = this.mesh.userData, h = (x, z) => { const o = this.out(x, z, _v); return M.terrain.height(o.x, o.z); }, a = K.L * 0.36, b = K.W * 0.42, f = h(0, -a), k = h(0, a), l = h(-b, 0), r = h(b, 0); this.pos.y = (f + k + l + r) / 4;
    this.mesh.position.copy(this.pos); this.mesh.rotation.set(0, this.yaw, 0); const tx = Math.atan2(f - k, 2 * a) + clamp(-(this.want - this.speed) * 0.006, -0.04, 0.04), tz = Math.atan2(r - l, 2 * b), q = clamp(dt * 9, 0, 1) || 1; D.body.rotation.x += (tx - D.body.rotation.x) * q; D.body.rotation.z += (tz - D.body.rotation.z) * q;
    for (const w of D.wheels) w.rotation.x -= this.speed * dt / D.wr; D.tur.rotation.y = this.tYaw; D.gun.rotation.x = this.tPitch;
    for (const u of this.riders) M.motor.sit(this, u, dt); for (const c of this.covers) { this.out(c.lx, c.lz, c.p); c.p.y = M.terrain.height(c.p.x, c.p.z); }
  }

  // ---------- crew: driving ----------
  drive(dt) {
    const M = this.M, K = this.K, now = M.time, P = M.player; this.want = 0; this.wantTurn = 0; const hot = this.hotT > now;
    if (this.fall > 0) { this.fall -= dt; this.want = -K.back; return; } // hit hard: back off behind smoke
    if (this.hp < K.hp * 0.45 && this.smokes > 0) { this.smokes--; this.fall = 4; const e = this.target ? this.target.pos : this.out(0, -20), d = flat(e, this.pos) || 1; M.smokes.push({ pos: V(this.pos.x + (e.x - this.pos.x) / d * 8, this.pos.y, this.pos.z + (e.z - this.pos.z) / d * 8), t: 0, r: 0.5, e: 0 }); this.say("We're hit, backing up!"); return; }
    if (this.rev > 0) { this.rev -= dt; this.want = -3; this.wantTurn = this.revTurn; return; }
    if (this.conv && M.war && M.war.drive(this, dt)) return;
    let goal = this.goal, pace = 3.1, live = false;
    if (this.kind === 'truck') { const r = M.motor.order(this); if (!r) return; goal = r.goal; pace = r.pace;
    } else if (this.boss) { // you told it to push: walking pace, and it waits when you fall behind
      const d = P.dead ? 99 : this.dist(P.pos), al = M.friends.alive().filter(u => this.dist(u.pos) < 18).length; this.idle = d > 90 || !goal ? (this.idle || 0) + dt : 0; if (this.idle > 25) { this.boss = null; this.goal = null; if (M.friends.veh === this) M.friends.veh = null; return; }
      if (!goal) return; if (d > 15 && !(P.dead && al > 1)) { if (!this.waited && d < 90) { this.waited = true; this.say('Waiting for you.'); } return; } this.waited = false; if (!hot && d < 9 && Math.hypot(P.vel.x, P.vel.z) > 4.5) pace = 5.4;
      if (flat(this.pos, goal) < 5) { this.goal = null; this.path = null; this.say('In position.'); return; }
    } else if (this.mine) { const r = this.conv && !this.conv.left ? M.war.line(this) : M.crew.order(this, dt); if (!r) return; goal = r.goal; pace = r.pace; live = !!r.live;
    } else { const q = this.sq; if (!q || !q.alive().length) return; const c = q.centroid(V()), d = flat(c, this.pos); goal = q.house && !q.obj ? c : q.obj; if (!goal) return;
      if (d > 45) { goal = c; pace = d > 90 ? K.max * 0.6 : 5.5; } else { if (d > 15) return; pace = hot || now - q.alarm < 15 ? 2.7 : 5.2; if (flat(this.pos, goal) < 26) return; } }
    // somebody of ours in front: ease off
    let ahead = false; for (const u of M.units.concat(P.vehicle ? [] : [P], M.vehicles)) { if (u === this || u.dead || u.ride || (u.team !== this.team && !u.vehicle)) continue; const q = this.local(u.pos); if (Math.abs(q.x) < K.W / 2 + 0.6 + (u.vehicle ? 1 : 0) && q.z < 0 && q.z > -K.L / 2 - (u.vehicle ? 7 : 3)) { ahead = true; if (u === P && !this.boss) return; break; } } this.aheadT = ahead ? (this.aheadT || 0) + dt : 0; if (ahead && this.aheadT < 2.5) return; if (ahead) pace = 1;
    this.pathT -= dt; if ((!this.path || this.pathT <= 0 || flat(goal, this.pGoal) > (live ? Math.max(2.5, flat(this.pos, goal) * 0.22) : 6)) && M.vBudget > 0) { M.vBudget--; this.path = M.vnav.path(this.pos, goal); this.pGoal = V(goal.x, 0, goal.z); this.pi = 1; this.pathT = 9; if (live && this.path) while (this.pi < this.path.length - 1 && this.local(this.path[this.pi]).z > 0 && flat(this.pos, this.path[this.pi]) < 9 && M.vnav.clear(this.pos, this.path[this.pi + 1])) this.pi++; }
    const R = this.path; if (!R) return; while (this.pi < R.length - 1 && flat(this.pos, R[this.pi]) < 3.6) this.pi++; let w = R[Math.min(this.pi, R.length - 1)]; if (live && this.pi >= R.length - 1 && M.vnav.clear(this.pos, goal)) w = goal; else if (this.pi >= R.length - 1 && flat(this.pos, w) < 6 && M.map.hop && flat(w, goal) > 12) { this.path = null; return; } else if (this.pi >= R.length - 1 && flat(this.pos, w) < 3.5) { if (this.boss) { this.goal = null; this.path = null; this.say('This is as close as we can get.'); } return; }
    const a = wrap(Math.atan2(this.pos.x - w.x, this.pos.z - w.z) - this.yaw); this.wantTurn = clamp(a * 2.6, -1, 1); this.want = Math.abs(a) > 1.1 ? (live ? Math.min(pace, 4) : 2.4) : pace * (1 - (live ? 0.3 : 0.45) * Math.min(1, Math.abs(a)));
    if (this.stuck > 1.6) { this.stuck = 0; this.rev = 1.7; this.revTurn = Math.random() < 0.5 ? 1 : -1; this.path = null; }
  }

  // ---------- crew: gunner ----------
  turret(dt) {
    if (this.K.gun.none) return; const M = this.M, U = this.K.gun, D = this.mesh.userData; if (this.reloadT > 0 && (this.reloadT -= dt) <= 0) this.mag = U.mag; this.fireT -= dt; const eye = this.eye(V());
    if (this.gunner) { const p = M.player; this.tYaw = turn(this.tYaw, wrap(p.yaw - this.yaw), U.slew * 1.8 * dt); this.tPitch = clamp(p.pitch, -0.35, 0.6); return; }
    if ((this.lookT -= dt) <= 0) { // the closest one he can see, vehicles and rocket men first
      this.lookT = 0.3; let b = null, bs = 1e9; for (const o of M.foesOf(this.team)) { if (o.vehicle && o.dead) continue; const d = flat(o.pos, this.pos); if (d > 240 || d > 200 * (o.prone > 0.5 ? 0.45 : o.crouch > 0.5 ? 0.65 : 1)) continue; const s = d - (o === this.target ? 25 : 0) - (o.vehicle ? (this.kind === 'apc' ? 80 : -60) : 0) - (o.role === 'rocketeer' ? 40 : 0); if (s < bs && (M.los(eye, o.chest(_v)) || M.los(eye, o.eye(_v)))) { bs = s; b = o; } }
      if (b) { this.hotT = M.time + 12; if (b !== this.target || !this.seen) { this.react = rnd(0.7, 1.3); this.settle = 0; } this.target = b; this.seen = 1; if (this.sq && !b.vehicle) this.sq.report(b, this); if (this.boss && M.friends) { M.friends.report(b, M.friends.alive()[0]); } } else this.seen = 0;
    }
    const T = this.seen && active(this.target) ? this.target : null; if (!T) { this.tYaw = turn(this.tYaw, this.hotT > M.time ? this.tYaw : Math.sin(M.time * 0.35 + this.covers[0].lz) * 0.6, 0.5 * dt); this.tPitch += (0 - this.tPitch) * clamp(dt * 2, 0, 1); return; }
    const a = T.chest(V()), dx = a.x - eye.x, dz = a.z - eye.z, d = Math.hypot(dx, dz) || 1, wy = Math.atan2(-dx, -dz), wp = Math.atan2(a.y - eye.y, d); this.tYaw = turn(this.tYaw, wrap(wy - this.yaw), U.slew * dt); this.tPitch += clamp(wp - this.tPitch, -dt, dt); this.react -= dt;
    if (this.react > 0 || this.reloadT > 0 || Math.abs(wrap(this.yaw + this.tYaw - wy)) > 0.05) return;
    if (this.burst > 0) { if (this.fireT <= 0) { this.burst--; this.settle = Math.min(1, (this.settle || 0) + 0.12); const side = Math.abs(T.vel.x * dz - T.vel.z * dx) / d, e = U.err * (T.ai ? 1 : 1.7) * (1.8 - this.settle) + Math.abs(this.speed) * 0.0012 + side * (T.ai ? 0.001 : 0.003), q = a.sub(eye).normalize(); q.x += gauss() * e; q.y += gauss() * e * 0.7; q.z += gauss() * e; this.fire(q.normalize(), T === M.player ? U.toMe : U.dmg, this); } }
    else if ((this.gap -= dt) <= 0) { this.burst = Math.round(rnd(...U.burst)); this.gap = rnd(...U.gap); }
  }
  fire(dir, dmg, who) {
    const M = this.M, U = this.K.gun; this.fireT = U.rof; this.mag--; if (this.mag <= 0) { this.reloadT = U.reload; this.burst = 0; } const eye = this.eye(V()), mz = this.mesh.userData.mz.getWorldPosition(V()); M.shoot(who, eye, dir, dmg, true, this); M.heavyFire(this, eye, mz, dir);
  }
}
