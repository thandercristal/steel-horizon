// Night raid: get in, do one job, get out. One life.
// raid.js: the mission, light and darkness, noise, night vision, hatches, the hostage. guards.js: the men inside. team.js: your own men.
import * as THREE from 'three';
import { active, pose, swing } from './squadai.js';
import { GuardSquad } from './guards.js';
export { Team } from './team.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = (a, b) => a + Math.random() * (b - a), flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), _a = V(), _b = V(), _d = V();
const JOB = {
  hostage: { find: 'Find the hostage', out: 'Bring him to the way out', use: 'Free him', t: 2.6, done: 'He is free. Get him out!' },
  docs: { find: 'Find the documents', out: 'Get to the way out', use: 'Take them', t: 2.2, done: 'Got the documents. Get out!' },
  cache: { find: 'Find the weapons store', out: 'Get to the way out', use: 'Plant the charge', t: 4, done: 'Charge is set, 45 seconds. Get away from there!' },
};
const SKILL = { easy: 0.08, normal: 0.26, hard: 0.5 };

export class Raid {
  constructor(M) {
    this.M = M; this.L = M.map.raid; this.ph = 'in'; this.alarmAt = -1; this.list = []; this.later = []; this.prog = 0; this.nv = true; this.lightT = 0; this.nearT = 0; this.barkT = rnd(6, 18); this.hatchT = 0; this.known = new Set(); this.lost = 0; this.goalT = 0; this.nk = 0;
    const j = M.setup.job; this.kind = JOB[j] ? j : ['hostage', 'docs', 'cache'][M.setup.seed % 3]; this.J = JOB[this.kind]; const L = this.L;
    // the job is in one of three houses
    this.maybe = [L.job.H, ...L.houses.filter(h => h !== L.job.H && h.kind !== 'shed').sort((a, b) => (a.mid.x * 7 + a.mid.z * 13) % 5 - (b.mid.x * 7 + b.mid.z * 13) % 5).slice(0, 2)].map(h => ({ H: h, on: true }));
    this.pool = [0, 1, 2, 3].map(() => { const l = new THREE.PointLight(0xffc489, 0, 12, 1.6); l.position.set(0, -50, 0); M.scene.add(l); return l; });
    { const n = 420, P = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, y = 0.08 + Math.random() * 0.9, r = Math.sqrt(1 - y * y); P.set([Math.cos(a) * r * 900, y * 900, Math.sin(a) * r * 900], i * 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); this.stars = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x9fb0d0, size: 1.6, sizeAttenuation: false, fog: false, depthWrite: false })); this.stars.frustumCulled = false; M.scene.add(this.stars); }
    this.fog0 = M.scene.fog.color.clone(); this.fogN = new THREE.Color(0x0b2412);
  }

  // ---------- who stands where ----------
  begin() {
    const M = this.M, L = this.L, S = M.setup, W = M.world; M.spawnPlayer(V(L.start.x, 0, L.start.z)); M.crouching = false; M.player.yaw = Math.atan2(M.player.pos.x, M.player.pos.z);
    for (let i = 0; i < S.rf; i++) { const u = M.spawnUnit(0, V(L.start.x * (1 + 0.025 * (i + 1)), 0, L.start.z * (1 + 0.025 * (i + 1))), 0.72); u.yaw = M.player.yaw; } M.friends.begin();
    const total = S.rn, under = Math.round(total * 0.3); this.reserve = under; let left = total - under; const skill = SKILL[S.skill] ?? 0.26;
    const squad = (kit, o = {}) => { const q = new GuardSquad(M, this, 'Hostile ' + (this.list.length + 1)); q.kit = kit; Object.assign(q, o); this.list.push(q); M.squads.push(q); return q; };
    this.man = (q, x, z, y, yaw, duty) => { const u = M.spawnUnit(1, V(x, 0, z), clamp(skill + rnd(-0.06, 0.1), 0.02, 0.9), q); if (y !== null) { u.pos.set(x, y, z); } else u.pos.y = W.surface(u.pos.x, u.pos.z, M.terrain.height(u.pos.x, u.pos.z) + 0.6); u.yaw = u.yaw0 = yaw; q.enlist(u, duty); left--; return u; };
    const R = () => Math.random(), job = L.job, any = l => l[Math.floor(R() * l.length)];
    { const q = squad(['rifleman', 'gunner'], { keep: job.H }), c = job.H.cells[job.cell], D = c.doors[0]; const at = this.spotIn(c, job); this.man(q, at.x, at.z, null, Math.atan2(at.x - D.at.x, at.z - D.at.z), { type: 'post' }); const o = job.H.cells.length > 1 ? job.H.cells[1 - job.cell] : null, p = o ? o.mid : c.doors[0].out; this.man(q, p.x, p.z, null, R() * 6.28, { type: 'post' }); }
    { const q = squad(['rifleman', 'rocketeer']); for (const s of [-1, 1]) this.man(q, L.gate + s * 3.4, L.d2 - 1.8, null, Math.PI, { type: 'post', out: true }); }
    { const roofs = L.houses.filter(h => h.kind === 'house' && h.tank && h !== job.H).sort(() => R() - 0.5).slice(0, total > 13 ? 2 : 1); for (const h of roofs) { const q = squad(['rifleman'], { roof: true }), F = h.F, tx = h.tank[0], p = F.v((R() < 0.5 ? -1 : 1) * 1.2, 0, 0), a = Math.atan2(-p[0], -p[2]) + Math.PI; const u = this.man(q, p[0], p[2], h.top, a, { type: 'roof' }); u.fixed = true; void tx; } }
    const yard = () => { for (let i = 0; i < 40; i++) { const p = V(rnd(-L.w2 + 3, L.w2 - 3), 0, rnd(-L.d2 + 3, L.d2 - 3)); if (!W.nav[W.cellAt(p.x, p.z)] && !W.houseAt(p, 0.6)) return p; } return V(0, 0, 0); };
    for (let k = 0; k < (total > 13 ? 2 : 1) && left > 2; k++) { const q = squad(['rifleman', 'rifleman']), P = [yard(), yard(), yard(), yard()]; for (let i = 0; i < 2; i++) this.man(q, P[0].x + i, P[0].z, null, 0, { type: 'patrol', P, i: 0, mate: i }); }
    { const beds = L.houses.flatMap(h => h.beds.map(b => ({ h, b }))).filter(e => e.h !== job.H).sort(() => R() - 0.5); for (const e of beds.slice(0, 3)) if (left > 1) { const q = squad(['rifleman']); const u = this.man(q, e.b.x, e.b.z, e.h.y + 0.26, e.b.yaw, { type: 'sleep' }); void u; } }
    while (left > 0) { const h = any(L.houses.filter(x => x !== job.H)), c = any(h.cells), n = Math.min(left, 2), q = squad(['rifleman', any(['gunner', 'rifleman'])]); if (R() < 0.55) for (let i = 0; i < n; i++) { const x = c.mid.x + (i ? 0.7 : -0.7), z = c.mid.z + (i ? 0.4 : -0.4); this.man(q, x, z, null, Math.atan2(x - c.mid.x, z - c.mid.z) , { type: 'talk' }); } else { const p = yard(); for (let i = 0; i < n; i++) { const a = R() * 6.28; this.man(q, p.x + Math.cos(a) * 0.9 * i, p.z + Math.sin(a) * 0.9 * i, null, i ? a : a + Math.PI, { type: 'talk' }); } } }
    // what you came for
    const y = job.H.y; if (this.kind === 'hostage') { const u = this.host = M.spawnUnit(2, V(job.x, 0, job.z), 0.5, { add() { } }); u.squad = null; u.host = true; u.pos.set(job.x, y, job.z); u.yaw = Math.atan2(job.x - job.H.cells[job.cell].mid.x, job.z - job.H.cells[job.cell].mid.z); u.name = 'Hostage'; u.tied = true; u.damage = (n, from, dir) => { if (u.dead || (from && from !== M.player)) return; u.hp -= n; if (dir) u.hit = { x: 0, z: 1, part: 'chest', dir: V(dir.x, 0, dir.z), power: 1 }; if (u.hp <= 0) { M.kill(u, from); this.end(false, 'You hit the hostage'); } }; }
    else { const box = (w, h, d, x, y0, z, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: c })); m.position.set(job.x + x, y + y0 + h / 2, job.z + z); m.castShadow = true; M.scene.add(m); return m; }; if (this.kind === 'docs') { box(0.9, 0.06, 0.6, 0, 0.5, 0, 0x6b4f36); for (const [a, b] of [[-0.38, -0.24], [0.38, -0.24], [-0.38, 0.24], [0.38, 0.24]]) box(0.06, 0.5, 0.06, a, 0, b, 0x523c28); this.item = [box(0.3, 0.05, 0.22, -0.15, 0.56, 0, 0xd8d2bd), box(0.3, 0.02, 0.22, 0.2, 0.56, 0.05, 0xb8402e), box(0.34, 0.02, 0.24, 0.1, 0.58, -0.1, 0xe9e4d2)]; } else { this.item = []; box(1.3, 0.42, 0.5, 0, 0, 0, 0x4d5838); box(1.1, 0.36, 0.46, 0.05, 0.42, 0, 0x5b4c32); for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.9, 10), new THREE.MeshLambertMaterial({ color: 0x59603f })); m.rotation.z = Math.PI / 2; m.position.set(job.x, y + 0.85 + i * 0.02, job.z - 0.14 + i * 0.14); M.scene.add(m); } } }
    M.enemyLeft = 99; this.setNV(true); M.game.ui.message(`Compound ${S.seed}`, 4); this.goal();
  }
  spotIn(c, avoid) { const W = this.M.world; for (let i = 0; i < 30; i++) { const p = { x: rnd(c.x0 + 0.8, c.x1 - 0.8), z: rnd(c.z0 + 0.8, c.z1 - 0.8) }; if (flat(p, avoid) > 1.2 && W.room(p.x, p.z, c.H.y, 0.4)) return p; } return { x: c.mid.x, z: c.mid.z }; }

  // ---------- light ----------
  // is he standing in the light of a lamp? asked often, worked out rarely
  lit(u) { const now = this.M.time; if (u.litT > now) return u.litV; u.litT = now + 0.3; u.litV = false; _b.set(u.pos.x, u.pos.y + 1.1, u.pos.z); for (const l of this.L.lamps) if (l.on) { const d = l.p.distanceTo(_b); if (d < l.r * 0.85 && (_d.copy(_b).sub(l.p).divideScalar(d || 1), this.M.world.ray(l.p, _d, d - 0.2, true) < 0)) { u.litV = true; break; } } return u.litV; }
  // how far u can make out o (only called for people who know there is a fight, and for your men)
  sight(u, o, known) {
    if (u.team === 0) return 75; if (this.lit(o)) return 75; const v = Math.hypot(o.vel.x, o.vel.z), fl = this.M.time - (o.shotT || -9) < 0.8 ? 1.7 : 1; return (o.crouch > 0.5 && v < 2.4 ? 17 : v > 3 ? 32 : 25) * (known ? 1.35 : 1) * fl;
  }
  miss(u, t) { return u.team === 0 ? -0.001 : t && this.lit(t) ? 0.002 : 0.012; } // shooting into the dark
  setNV(on) { const M = this.M, S = M.scene; this.nv = on; S.fog.color.copy(on ? this.fogN : this.fog0); S.fog.near = on ? 60 : 25; S.fog.far = on ? 230 : 170; M.camera.far = 1200; this.M.input.gb.nv.e.classList.toggle('cur', on); this.expose(); }
  expose() { this.M.game.renderer.toneMappingExposure = this.nv ? 105.5 + (this.nk = (this.nk + 0.137) % 1) * 0.02 : 1.25; }
  lights(dt) {
    const M = this.M, C = M.camera.position; if ((this.lightT -= dt) <= 0) { this.lightT = 0.25; const cd = M.camDir || V(0, 0, -1), H = M.world.houseAt(M.player.pos), l = this.L.lamps.filter(e => e.on).map(e => { const x = e.p.x - C.x, z = e.p.z - C.z, d = Math.hypot(x, z), f = d > 1 ? (x * cd.x + z * cd.z) / d : 1; return [d * (f < 0.2 ? 2 : 1) + (e.H && e.H !== H ? 9 : 0) - (e.slot !== undefined ? 3 : 0), e]; }).sort((a, b) => a[0] - b[0]).slice(0, 4).map(e => e[1]); for (const e of this.L.lamps) if (e.slot !== undefined && !l.includes(e)) { this.pool[e.slot].want = 0; this.pool[e.slot].own = null; e.slot = undefined; } for (const e of l) if (e.slot === undefined) { const i = this.pool.findIndex(p => !p.own); if (i < 0) continue; e.slot = i; const p = this.pool[i]; p.own = e; p.position.copy(e.p); p.position.y -= e.H ? 0.25 : 0; p.distance = e.r * 1.7; p.intensity = 0; } for (const e of l) if (e.slot !== undefined) this.pool[e.slot].want = e.H ? 6 : 15; }
    for (const p of this.pool) p.intensity += ((p.own ? p.want : 0) - p.intensity) * Math.min(1, dt * 7); if (this.boomL) { this.boomL -= dt; }
  }
  // a round into a lamp puts it out
  shot(who, from, end, hit) {
    const M = this.M; who.shotT = M.time; if (hit.type) for (const l of this.L.lamps) if (l.on && l.p.distanceToSquared(end) < 0.16) this.dark(l); else if (l.on) { const d = _d.copy(end).sub(from), k = d.length(); if (k < 0.5) continue; d.divideScalar(k); const t = clamp(_a.copy(l.p).sub(from).dot(d), 0, k); if (_a.copy(from).addScaledVector(d, t).distanceToSquared(l.p) < 0.045) this.dark(l); }
    if (who.team === 0) this.noise(from, who === M.player && M.gun.d.rocket ? 160 : 21, who); else this.noise(from, 150, who);
  }
  dark(l) { l.on = false; l.m.visible = false; if (l.gm) l.gm.visible = false; this.M.audio.gear('dry', 0.3); this.M.fx.impact(l.p, _a.set(0, 1, 0), _b.set(0, -1, 0), 'metal', 3); this.lightT = 0; for (const u of this.M.units) u.litT = 0; this.M.player.litT = 0; }

  // ---------- noise and alarm ----------
  // r: how far it carries. by: who made it
  noise(p, r, by) { const now = this.M.time; if (r < 40 && this.nzAt > now - 0.12) return; if (r < 40) this.nzAt = now; else if (this.nlAt > now - 0.25) return; else this.nlAt = now; for (const q of this.list) q.noise(p, r, by); }
  soon(t, fn) { this.later.push([this.M.time + t, fn]); }
  alarm() { if (this.alarmAt >= 0) return; this.alarmAt = this.M.time; this.hatchT = this.M.time + rnd(9, 16); this.M.game.ui.message('They know you are here', 3, 'bad'); this.goal(); }
  loud() { return this.list.some(q => q.awake && q.alive().length); }
  quiet(e) { return e.squad && e.squad.step && !e.squad.awake; }
  // may this man shoot? yours hold their fire until you start or somebody has noticed
  free(u, blind) { if (u.team === 1) return true; const M = this.M, t = u.target; if (M.time - (M.shotAt || -9) < 4) return true; const E = M.friends.entry; if (E && (E.ph === 'in' || E.ph === 'bang') && E.team.includes(u)) return !blind; return t && t.squad ? t.squad.awake || t.noticeT > 0 : !blind && this.loud(); }

  // ---------- hatches ----------
  seen(p) { const M = this.M; _b.set(p.x, p.y + 1, p.z); for (const u of [M.player, ...M.friends.members]) if (active(u) && flat(u.pos, p) < 45) { const e = u.eye(_a), f = Math.cos(u.yaw - Math.atan2(u.pos.x - p.x, u.pos.z - p.z)); if ((f > 0.1 || flat(u.pos, p) < 5) && M.los(e, _b)) return true; } return false; }
  climbOut() {
    const M = this.M, P = M.player.pos, l = this.L.hatches.filter(h => !h.shut && flat(h.p, P) > 8 && flat(h.p, P) < 55 && !this.seen(h.p)).map(h => { const behind = -Math.cos(M.player.yaw - Math.atan2(P.x - h.p.x, P.z - h.p.z)); return [Math.abs(flat(h.p, P) - 18) - behind * 14 + h.used * 8 + rnd(0, 6), h]; }).sort((a, b) => a[0] - b[0]); if (!l.length) return false; const h = l[0][1], n = Math.min(this.reserve, this.reserve === 3 ? 3 : 2); h.used++; this.reserve -= n; this.openHatch(h);
    const q = new GuardSquad(M, this, 'Tunnel'); q.kit = ['rifleman', 'rifleman', 'gunner']; this.list.push(q); M.squads.push(q); q.awake = true; q.alarm = M.time; const near = V(P.x + rnd(-7, 7), P.y, P.z + rnd(-7, 7));
    for (let i = 0; i < n; i++) this.soon(i * 1.1, () => { const u = this.man(q, h.p.x, h.p.z, h.p.y, Math.atan2(h.p.x - P.x, h.p.z - P.z), { type: 'post' }); u.calm = false; u.rise = 0; u.emerge = 1; u.order = null; u.react = 1; if (!i) M.audio.knock(h.p, 0.6); }); q.told(near, M.player); this.outT = M.time; return true;
  }
  openHatch(h) { if (h.open) return; h.open = true; if (h.rugM) { h.rugM.position.x += 1; h.rugM.position.z += 0.35; h.rugM.rotation.y += 0.6; h.lidM.visible = true; } this.M.audio.knock(h.p, 0.7); }

  // ---------- the one button: the job, a hatch, a wall ----------
  use(dt, B) {
    const M = this.M, p = M.player, L = this.L; if ((B.nv.pressed || (M.input.key('KeyV') && !this._kv)) && !p.dead) { this.setNV(!this.nv); M.audio.click(); } this._kv = M.input.key('KeyV');
    if (p.vault) { this.act = null; this.prog = 0; return null; }
    if ((this.nearT -= dt) <= 0) { this.nearT = 0.12; const j = L.job, was = this.act; let a = null;
      if (this.ph === 'in' && Math.hypot(p.pos.x - j.x, p.pos.z - j.z) < 2.4 && Math.abs(p.pos.y - j.y) < 1.2) a = { k: 'job', n: this.J.use, t: this.J.t };
      else { const h = L.hatches.find(e => !e.shut && flat(e.p, p.pos) < 1.7 && Math.abs(e.p.y - p.pos.y) < 1); if (h) { a = { k: 'hatch' + h.id, h, n: 'Block the hatch', t: 3 }; if (!this.known.has(h)) { this.known.add(h); M.game.ui.killfeed(h.well ? 'The well goes down to a tunnel' : 'A hatch under the rug'); } } else { const c = this.climb(p); if (c) a = { k: 'climb', c, n: 'Climb over', t: 0 }; } }
      this.act = a && was && was.k === a.k ? Object.assign(was, { c: a.c }) : a; if (!this.act || this.act !== was) { this.prog = 0; this.going = false; } }
    const a = this.act; if (!a) return null; if (B.enter.pressed || (M.input.key('KeyE') && !this._ke)) { if (a.k === 'climb') { this._ke = true; p.vault = a.c; M.audio.gear('swap', 0.4); this.act = null; return null; } this.going = true; } this._ke = M.input.key('KeyE');
    if (this.going) { this.prog += dt / a.t; if (Math.floor(this.prog * a.t * 2) !== this.pk) { this.pk = Math.floor(this.prog * a.t * 2); M.audio.knock(p.pos, 0.12); } if (this.prog >= 1) { this.prog = 0; this.going = false; this.act = null; a.k === 'job' ? this.did() : this.block(a.h); return null; } return 'Hold on'; } return a.n;
  }
  block(h) { h.shut = true; if (h.rugM && !h.open) { h.rugM.position.x += 0.9; } this.M.audio.knock(h.p, 0.8); const m = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.09, 0.16), new THREE.MeshLambertMaterial({ color: 0x7a5c38 })); for (const s of [-0.22, 0.22]) { const k = m.clone(); k.position.set(h.p.x, h.p.y + (h.well ? 0.72 : 0.1), h.p.z + s); k.rotation.y = s; this.M.scene.add(k); } this.M.game.ui.killfeed('Blocked. Nobody comes up here any more'); }
  // the wall in front of him, if it is thin and not a house
  climb(p) {
    const W = this.M.world; let dx = -Math.sin(p.yaw), dz = -Math.cos(p.yaw); if (Math.max(Math.abs(dx), Math.abs(dz)) < 0.8) return null; if (Math.abs(dx) > Math.abs(dz)) { dz = 0; dx = Math.sign(dx); } else { dx = 0; dz = Math.sign(dz); } if (W.houseAt(p.pos)) return null;
    const t = W.ray(_a.set(p.pos.x, p.pos.y + 0.8, p.pos.z), _d.set(dx, 0, dz), 1.15); if (t < 0) return null; const b = W.hitBox, top = b.y1 - p.pos.y, th = dx ? b.x1 - b.x0 : b.z1 - b.z0; if (top < 1.36 || top > 3.1 || th > 0.7 || b.y0 > p.pos.y + 0.5) return null; const k = t + th + 0.75, x = p.pos.x + dx * k, z = p.pos.z + dz * k; if (W.houseAt({ x, z }, 0.2)) return null; const y = W.surface(x, z, this.M.terrain.height(x, z) + 0.4); if (!W.room(x, z, y, 0.34)) return null; return { a: p.pos.clone(), b: V(x, y, z), t: 0, h: top * 0.98, T: 1.5 };
  }

  // ---------- the job is done ----------
  did() {
    const M = this.M; this.ph = 'out'; M.game.ui.message(this.J.done, 4, 'good'); if (this.kind === 'hostage') { this.host.tied = false; this.host.found = true; } if (this.kind === 'docs') for (const m of this.item) m.visible = false; if (this.kind === 'cache') { this.boomAt = M.time + 45; const m = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.2), new THREE.MeshLambertMaterial({ color: 0xc9b98a, emissive: 0x501008 })); m.position.set(this.L.job.x + 0.35, this.L.job.y + 0.85, this.L.job.z); M.scene.add(m); } this.goal(); const F = M.friends; F.finish(); F.order = 'follow'; F.cmd = (F.cmd || 0) + 1; M.callout(F.alive()[0], 'On you. Let\'s get out of here.');
  }
  // the hostage: on his knees until you free him, then right behind you
  follow(u, dt) {
    const M = this.M, W = M.world, P = u.mesh.userData.parts; if (u.dead) { u.fallT = (u.fallT || 0) + dt; return; } if (u.tied) { u.crouch = 1; u.pos.y = this.L.job.y; pose(M, u, dt, 0); P.hips.rotation.x = 0; P.aim.rotation.x = -1.15; P.torso.rotation.x = -0.22 + Math.sin(M.time * 1.7) * 0.015; P.head.rotation.x = -0.35; if (!u.found && flat(u.pos, M.player.pos) < 14 && M.los(M.camera.position, u.chest(_a))) { u.found = true; M.callout(M.friends.alive()[0], 'I see him. The hostage is in there!'); } return; }
    if (u.hop) { const h = u.hop; h.t += dt / h.T; const k = Math.min(1, h.t); u.pos.lerpVectors(h.a, h.b, k); u.pos.y += Math.sin(k * Math.PI) * h.h; pose(M, u, dt, 0); if (k >= 1) { u.pos.copy(h.b); u.hop = null; u.route = null; } return; }
    const F = M.friends, T = F.trail, g = F.mark(u, 1.5), d = g ? flat(g, u.pos) : 0; let mv = 0; u.vel.set(0, 0, 0); if (g && d > 0.35) { let x = g.x - u.pos.x, z = g.z - u.pos.z; if (d > 1.6) { u.navT = (u.navT || 0) - dt; if (u.navT <= 0 && W.budget > 0) { u.navT = 0.8; u.route = W.walk(u.pos, g); if (u.route) W.budget--; } while (u.route && u.route.length && flat(u.pos, u.route[0]) < 0.45) u.route.shift(); const w = u.route && u.route[0]; if (w) { x = w.x - u.pos.x; z = w.z - u.pos.z; } } const l = Math.hypot(x, z) || 1, sp = Math.min(5.4, 1 + d * 1.6), x0 = u.pos.x, z0 = u.pos.z; u.pos.x += x / l * sp * dt; u.pos.z += z / l * sp * dt; M.collide(u.pos, 0.3); u.vel.set((u.pos.x - x0) / dt, 0, (u.pos.z - z0) / dt); mv = Math.hypot(u.vel.x, u.vel.z); swing(u, Math.atan2(-x, -z), dt, 7, 6); } void T;
    u.crouch += ((M.crouching ? 0.8 : this.loud() ? 0.35 : 0) - u.crouch) * Math.min(1, dt * 5); pose(M, u, dt, mv); P.aim.rotation.x = -0.95;
  }
  flash(p, by) { // a flashbang
    const M = this.M; M.audio.explosion(p, 0.35); M.bigFlash(p, _a.set(0, 1, 0), 5); this.noise(p, 80, by); for (const u of M.units) if (u.team === 1 && active(u) && u.pos.distanceTo(p) < 8 && M.los(_b.set(p.x, p.y + 0.6, p.z), u.eye(_a))) { u.stun = M.time + rnd(2.2, 3.4); u.supp = 1; u.show = 0; } if (M.player.pos.distanceTo(p) < 7 && M.los(_b, M.camera.position)) { M.audio.deafen(0.5); M.supp = Math.min(1, M.supp + 0.5); }
  }

  // ---------- every moment ----------
  tick(dt) {
    const M = this.M, p = M.player, now = M.time, L = this.L; this.expose(); this.lights(dt); for (const e of this.later) if (e[0] <= now) { e.done = true; e[1](); } this.later = this.later.filter(e => !e.done); M.friends.walk(dt);
    if (p.dead) { this.dieT = (this.dieT || 0) + dt; if (this.dieT > 1.6) this.end(false, 'You were killed'); return; }
    if ((this.barkT -= dt) <= 0) { this.barkT = rnd(18, 55); const a = rnd(0, 6.283), r = rnd(45, 120); M.audio.bark(V(Math.cos(a) * r, 6, Math.sin(a) * r)); }
    for (const u of M.units) if (u.emerge > 0) { u.emerge -= dt / 1.1; u.mesh.position.y = u.pos.y - 1.7 * Math.max(0, u.emerge); }
    if (this.alarmAt >= 0 && this.reserve > 0 && now > this.hatchT && (this.loud() || now - this.alarmAt < 60 || this.ph === 'out')) this.hatchT = now + (this.climbOut() ? rnd(20, 34) : 4);
    if (!this.murT || now > this.murT) { this.murT = now + rnd(5, 11); if (this.reserve > 0) for (const h of L.hatches) if (!h.shut && flat(h.p, p.pos) < 6 && !this.loud()) { M.audio.say(1, h.id * 3, Math.random() < 0.5 ? 'hold' : 'copy', V(h.p.x, h.p.y - 14, h.p.z)); break; } } // voices from below
    for (const e of this.maybe) if (e.on && e.H !== L.job.H && (M.world.houseAt(p.pos) === e.H ? (e.t = (e.t || 0) + dt) > 2.5 : false)) { e.on = false; } if (this.host && this.host.found || M.world.houseAt(p.pos) === L.job.H) for (const e of this.maybe) e.on = e.H === L.job.H;
    if (this.boomAt && now > this.boomAt) { this.boomAt = 0; const j = L.job; for (const [x, z, k] of [[0, 0, 3.2], [1.5, 1, 2], [-1.5, -1, 2]]) M.explode(V(j.x + x, j.y + 0.8, j.z + z), p, k); for (const l of L.lamps) if (l.H === j.H && l.on) this.dark(l); this.noise(V(j.x, j.y, j.z), 300, p); M.fx.shake = 0.8; this.blown = true; }
    if (this.ph === 'out' && Math.hypot(p.pos.x - L.away.x, p.pos.z - L.away.z) < 9 && !p.downed) { if (this.host && flat(this.host.pos, p.pos) > 16) { if (!(this.waitT > now)) { this.waitT = now + 6; M.game.ui.killfeed('Wait for him'); } } else this.end(true, 'Everybody out. Well done'); }
    if ((this.goalT -= dt) <= 0) { this.goalT = 0.35; this.goal(); }
  }
  goal() {
    const M = this.M, now = M.time, n = this.list.filter(q => q.awake && q.alive().length).length, sus = M.units.some(u => u.team === 1 && active(u) && u.calm && u.aw > 0.35); let s = this.alarmAt < 0 ? sus ? 'Somebody heard something' : 'They don\'t know you are here' : n ? this.list.some(q => q.awake && now - q.lastSeen < 5) ? 'They see you' : 'They are looking for you' : 'It has gone quiet again'; if (this.boomAt) s = `Explosion in ${Math.max(0, Math.ceil(this.boomAt - now))} s`; M.hud.goal(this.ph === 'in' ? this.J.find : this.J.out, s);
  }
  marks(put) { // what is drawn over the picture
    const M = this.M, L = this.L; if (this.ph === 'in') { const sure = this.maybe.filter(e => e.on).length === 1; for (const e of this.maybe) if (e.on && !(M.world.houseAt(M.player.pos) === e.H && !sure)) { if (sure && (this.host ? this.host.found : flat(L.job, M.player.pos) < 9)) put(L.job.x, L.job.y + 1.7, L.job.z, this.kind === 'hostage' ? 'Hostage' : this.kind === 'docs' ? 'Documents' : 'Weapons'); else put(e.H.mid.x, e.H.top + 0.8, e.H.mid.z, sure ? 'Here' : '?'); } } else put(L.away.x, M.terrain.height(L.away.x, L.away.z) + 2.4, L.away.z, 'Way out');
    for (const h of this.known) if (!h.shut) put(h.p.x, h.p.y + 0.4, h.p.z, 'Hatch', 0.7); const E = M.friends.entry; if (E && E.ph !== 'done') put(E.door.at.x, E.H.y + 1.2, E.door.at.z, 'Entry');
    for (const u of M.units) if (u.team === 1 && active(u) && u.calm && (u.noticeT > 0 || u.aw > 0.35) && u.pos.distanceTo(M.player.pos) < 60) put(u.pos.x, u.pos.y + 2.25, u.pos.z, u.noticeT > 0 ? '!' : '?', 1, false);
  }
  end(won, text) { const M = this.M; if (M.over) return; this.won = won; M.finish(won); M.overT = won ? 3 : 2.6; M.game.ui.message(text, 3, won ? 'good' : 'bad'); }
  stats() { const M = this.M, al = M.friends.members.filter(u => !u.dead).length, t = Math.floor(M.time); return [['Your men alive', al + ' of ' + M.setup.rf], ['Noticed', this.alarmAt < 0 ? 'Never' : `after ${Math.floor(this.alarmAt / 60)}:${String(Math.floor(this.alarmAt % 60)).padStart(2, '0')}`], ['Your kills', M.kills], ['Compound', M.setup.seed], ['Time', Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0')]]; }
  dispose() { this.M.game.renderer.toneMappingExposure = 1.05; }
}
