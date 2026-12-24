// Conquest: two armies fight over capture points. Holding more points than the enemy drains his strength, and so does every loss.
import * as THREE from 'three';
import { active } from './squadai.js';
import { Front } from './frontline.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = (a, b) => a + Math.random() * (b - a), flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
// owner at the start: 0 = you, 1 = enemy, -1 = nobody. view: how much of the map the map screen shows (metres from its middle)
export const CONQUEST = {
  valley: { view: 455, base: [[-30, 385], [-45, -405]], points: [['A', 'West farm', -330, 160, 36, 0], ['B', 'Hamlet', -268, -258, 36, 1], ['C', 'Town', 0, 10, 38, -1], ['D', 'East farm', 300, 230, 36, 0], ['E', 'Outpost', 200, -288, 34, 1]],
    links: ['0A', '0D', 'AB', 'AC', 'DC', 'DE', 'CB', 'CE', 'B1', 'E1'] }, // which places touch: only places next to land you hold can be taken
  country: { view: 1165, base: [[0, 985], [-20, -1090]], points: [['A', 'South farm', -460, 600, 38, 0], ['B', 'Mill village', 440, 520, 42, 0], ['C', 'West farm', -820, 50, 38, 0], ['D', 'Town', 0, 10, 42, -1], ['E', 'Depot', 820, 90, 38, -1], ['F', 'Hamlet', -500, -540, 38, 1], ['G', 'Radio hill', 300, -600, 36, 1], ['H', 'East village', 940, -520, 42, 1], ['I', 'North farm', 620, -960, 38, 1]],
    links: ['0A', '0B', 'AB', 'AC', 'AD', 'BD', 'BE', 'CD', 'CF', 'DF', 'DG', 'DE', 'EH', 'EG', 'FG', 'GH', 'GI', 'HI', 'F1', 'G1', 'I1'] },
  israel: { view: 1165, base: [[0, 985], [-20, -1090]], points: [['A', 'Olive farm', 460, 600, 38, 0], ['B', 'Lower village', -440, 520, 42, 0], ['C', 'East farm', 820, 50, 38, 0], ['D', 'Town', 0, 10, 42, -1], ['E', 'Quarry', -820, 90, 38, -1], ['F', 'Ridge houses', 500, -540, 38, 1], ['G', 'Antenna hill', -300, -600, 36, 1], ['H', 'Upper village', -940, -520, 42, 1], ['I', 'Spring farm', -620, -960, 38, 1]],
    links: ['0A', '0B', 'AB', 'AC', 'AD', 'BD', 'BE', 'CD', 'CF', 'DF', 'DG', 'DE', 'EH', 'EG', 'FG', 'GH', 'GI', 'HI', 'F1', 'G1', 'I1'] },
  alps: { view: 625, base: [[-472, 172], [596, -120]], points: [['A', 'Sawmill', -430, -132, 38, 0], ['B', 'West bridge', -225, 95, 36, 0], ['C', 'The village', 0, 12, 38, -1], ['D', 'Castle ruin', 243, 92, 32, -1], ['E', 'Forest camp', 480, 235, 38, 1], ['F', 'Alpine farms', 405, -186, 38, 1]],
    links: ['0A', '0B', 'AB', 'AC', 'BC', 'CD', 'CF', 'DE', 'DF', 'EF', 'E1', 'F1'] },
  town: { view: 235, base: [[-25, 200], [45, -200]], points: [['A', 'West end', -80, -2, 28, -1], ['B', 'Square', 0, 10, 28, -1], ['C', 'East end', 80, 0, 28, -1]] },
};

export class Conquest {
  constructor(M) {
    const S = M.setup, D = CONQUEST[S.cmap] || CONQUEST.valley; this.M = M; this.view = D.view; this.tickets = [S.ct, S.ct]; this.full = S.ct; this.capT = 0; this.bleedT = 4; this.reinT = 5; this.alphaT = 0; this.lost = [0, 0];
    this.base = D.base.map(b => M.world.place(V(b[0], 0, b[1])));
    // p: 1 = fully yours, -1 = fully the enemy's
    this.points = D.points.map(([id, name, x, z, r, o]) => ({ id, name, x, z, r, owner: o, p: o === 0 ? 1 : o === 1 ? -1 : 0, n: [0, 0], pos: V(x, 0, z) }));
    const pole = new THREE.CylinderGeometry(0.05, 0.07, 8, 6), cloth = new THREE.PlaneGeometry(2.4, 1.4); cloth.translate(1.25, 0, 0);
    for (const q of this.points) { const at = M.world.place(q.pos.clone()), g = q.flag = new THREE.Group(); g.position.set(at.x, M.terrain.height(at.x, at.z), at.z); const m = new THREE.Mesh(pole, new THREE.MeshLambertMaterial({ color: 0xb9bdbd })); m.position.y = 4; q.cloth = new THREE.Mesh(cloth, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, emissive: 0x222222 })); g.add(m, q.cloth); M.scene.add(g); q.pos.y = g.position.y; }
    this.links = D.links || null; this.big = M.half > 1500; this.flags(); this.line = new Front(this, M.map);
  }
  // may this side take q? Only where its own land touches it. Without links every place is open
  open(team, q) { if (q.owner === team || !this.links) return true; for (const l of this.links) { const o = l[0] === q.id ? l[1] : l[1] === q.id ? l[0] : null; if (o === null) continue; if (o === String(team)) return true; if (o === '0' || o === '1') continue; if (this.points.find(p => p.id === o).owner === team) return true; } return false; }
  flags() { for (const q of this.points) { q.cloth.material.color.set(q.p > 0.02 ? 0x3b86dd : q.p < -0.02 ? 0xd0402e : 0xe6e6df); q.cloth.position.y = 1.6 + Math.abs(q.p) * 5.5; } }
  held(team) { return this.points.filter(q => q.owner === team).length; }
  // the nearest place that has to be taken
  front(team, pos) { if (this.M.war && this.M.war.front()) return this.M.war.front(); let b = this.base[1 - team], bd = 1e9; for (const q of this.points) if (q.owner !== team && this.open(team, q)) { const d = flat(q.pos, pos); if (d < bd) { bd = d; b = q.pos; } } return b; }
  near(team, pos, r) { const M = this.M; let n = 0; for (const u of M.units) if (u.team === team && active(u) && !(u.ride && u.ride.heli) && flat(u.pos, pos) < r) n++; if (team === 0 && active(M.player) && !(M.player.vehicle && (M.player.vehicle.jet || M.player.vehicle.heli)) && flat(M.player.pos, pos) < r) n++; return n; }

  // ---------- where people come in ----------
  canSpawn(team, q) { return q.owner === team && !(this.M.war && this.M.war.shut(team, q)) && this.near(1 - team, q.pos, q.r + 12) === 0; }
  // may somebody appear here? Never where you could see it, and enemies never close to you or your convoy
  hidden(team, p) {
    const M = this.M, P = M.player; if (M.half <= 400) return true; const c = M.war && M.war.conv; if (team === 1 && c) for (const v of c.list) if (!v.dead && flat(v.pos, p) < 230) return false; if (!active(P)) return true;
    const d = flat(P.pos, p); if (d < (team ? 250 : 40)) return false; return d > (team ? 600 : 220) || !M.los(M.camera.position, V(p.x, M.terrain.height(p.x, p.z) + 1.5, p.z));
  }
  // a place for a new squad, or null: then they come a little later
  appear(team) {
    const M = this.M, e = team === 0 && M.war && M.war.entry(), L = []; if (e) L.push(() => M_place(M, e.x + rnd(-9, 9), e.z + rnd(-9, 9))); if (this.byTruck(team)) L.unshift(() => this.spot(team, null));
    if (team === 1 && M.war && M.half > 900) { const p = M.war.stage(); if (p) return p; }
    const f = this.front(team, this.base[team]), Q = this.points.filter(q => this.canSpawn(team, q)).map(q => [flat(q.pos, f) + rnd(0, 160), q]); Q.push([flat(this.base[team], f) + rnd(0, 120), null]); Q.sort((a, b) => a[0] - b[0]); for (const [, q] of Q) L.push(() => this.spot(team, q)); for (const g of L) for (let i = 0; i < 4; i++) { const p = g(); if (this.hidden(team, p)) return p; } return null;
  }
  spot(team, q) { // q = a point, or null for the base
    const b = this.base[team]; if (!q) return M_place(this.M, b.x + rnd(-10, 10), b.z + rnd(-10, 10)); const d = flat(b, q.pos) || 1, a = Math.atan2(b.x - q.x, b.z - q.z) + rnd(-0.7, 0.7), r = Math.min(q.r + 8, d); return M_place(this.M, q.x + Math.sin(a) * r, q.z + Math.cos(a) * r);
  }
  pickSpawn(team) { let best = null, bs = flat(this.base[team], this.front(team, this.base[team])) + rnd(0, 120); for (const q of this.points) if (this.canSpawn(team, q)) { const s = flat(q.pos, this.front(team, q.pos)) + rnd(0, 160); if (s < bs) { bs = s; best = q; } } return best; }
  squads(team, n) { // new squads, each from its own spawn
    const M = this.M; while (n > 0) { const k = Math.min(4, n), p = this.appear(team); n -= k; if (p) M.spawnForce(team, k, p); }
  }
  // a truck stands ready at the base and the fight is far: this squad starts there and is driven
  byTruck(team) { const M = this.M; if (!M.motor || M.war || flat(this.base[team], this.front(team, this.base[team])) < 230) return false; const v = M.motor.ready(team); if (!v || (this.took || (this.took = new Map())).get(v) > M.time) return false; this.took.set(v, M.time + 75); return true; }
  start() { const M = this.M, S = M.setup; this.squads(0, S.friends - M.alphaSize); this.squads(1, S.enemies); }

  // ---------- which point should this squad go for ----------
  assign(sq, cen) {
    const M = this.M, t = sq.team; let best = this.points[0], bs = 1e9;
    for (const q of this.points) {
      if (!this.open(t, q)) continue; const mates = M.squads.filter(o => o !== sq && o.team === t && o.auto && o.pt === q && o.alive().length > 1).length, foes = q.n[1 - t], mine = q.owner === t && Math.abs(q.p) > 0.98; let s = flat(q.pos, cen) * (this.big ? 0.5 : 0.7) + rnd(0, 110) + (mine ? mates * 260 : mates === 1 ? -50 : mates > 1 ? (mates - 1) * 110 : 0);
      // two squads on one target beat one each; quiet points behind the front are left alone
      if (this.big) { if (mine) s += this.open(1 - t, q) ? 260 : 1200; if (M.squads.some(o => o.team !== t && o.pt === q)) s -= 130; if (!M.player.dead && flat(q.pos, M.player.pos) < 520) s -= 190; } // on the big map both sides look for the fight, more so where you are
      if (mine) s += foes ? -60 : this.near(1 - t, q.pos, 130) ? 90 : 300; else if (q.n[t]) s -= 40; if (s < bs) { bs = s; best = q; }
    }
    { const w = M.war && M.war.target(sq); if (w) best = w; } sq.pt = best; sq.took = false; sq.objT = M.war ? 60 : 200; const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * best.r * 0.55; sq.obj = M.world.place(V(best.x + Math.cos(a) * r, 0, best.z + Math.sin(a) * r)); sq.house = null;
    if (Math.random() < 0.5) { const l = M.world.houses.filter(h => flat(h.mid, best.pos) < best.r - 5 && h.win.length > 3 && !M.squads.some(o => o !== sq && o.house === h)); if (l.length) { const h = l[Math.floor(Math.random() * l.length)]; sq.house = h; sq.garT = rnd(40, 80); sq.obj = M.world.place(V(h.mid.x, 0, h.mid.z)); } }
  }

  onDeath(u) { this.tickets[u.team] = Math.max(0, this.tickets[u.team] - 1); this.lost[u.team]++; }

  update(dt) {
    const M = this.M, S = M.setup, T = this.tickets, ui = M.game.ui; this.line.update(dt); if (M.war) M.war.update(dt);
    // capturing: more people = faster, up to four
    if ((this.capT -= dt) <= 0) {
      this.capT = 0.25;
      for (const q of this.points) {
        q.n[0] = this.near(0, q.pos, q.r); q.n[1] = this.near(1, q.pos, q.r); const d = clamp(q.n[0] - q.n[1], -4, 4), was = q.p, own = q.owner; q.free = M.war ? [M.war.can(q), M.war.can(q)] : [this.open(0, q), this.open(1, q)]; if (!d || !q.free[d > 0 ? 0 : 1]) continue;
        q.p = clamp(q.p + Math.sign(d) * (0.025 + 0.022 * Math.abs(d)) * 0.25 * (q.n[0] && q.n[1] ? 0.5 : 1), -1, 1);
        if ((was > 0 && q.p <= 0) || (was < 0 && q.p >= 0)) { if (q.owner >= 0) { ui.killfeed(q.owner === 0 ? `We are losing ${q.name}` : `${q.name} is up for grabs`); q.owner = -1; } }
        if (Math.abs(q.p) >= 1 && own !== (q.p > 0 ? 0 : 1)) { q.owner = q.p > 0 ? 0 : 1; ui.message(q.owner === 0 ? `${q.name} is ours` : `The enemy took ${q.name}`, 2.6, q.owner === 0 ? 'good' : 'bad'); if (M.map3d) M.map3d.dirty = true; }
      }
      this.flags();
    }
    // holding more points than the other side wears him down
    if (!M.war && (this.bleedT -= dt) <= 0) { this.bleedT = 5; const e = this.held(0) - this.held(1), d = this.big ? Math.sign(e) * Math.max(0, Math.abs(e) - 1) : e; if (d) { const t = d > 0 ? 1 : 0; T[t] = Math.max(0, T[t] - Math.min(2, Math.abs(d))); } }
    // fresh troops
    if ((this.reinT -= dt) <= 0) {
      this.reinT = 5; M.squads = M.squads.filter(q => q === M.friends || q.members.some(u => !u.dead)); M.friends.members = M.friends.members.filter(u => !u.dead);
      for (const t of [0, 1]) { const want = t === 0 ? S.friends - M.alphaSize : S.enemies, have = M.units.filter(u => u.team === t && !u.dead && u.squad !== M.friends).length, n = Math.min(want - have, 8, T[t]); if (n >= 3 || (n > 0 && have < want * 0.5)) this.squads(t, n); }
      // your own men come back at the nearest place we hold and run to you
      this.alphaT += 5; const p = M.player; if (this.alphaT >= 20 && active(p) && T[0] > 0) { this.alphaT = 0; this.fillAlpha(p.pos); }
    }
    if (M.op) { if (T[0] <= 0) M.op.over(false); } else if (T[1] <= 0) M.finish(true); else if (T[0] <= 0) M.finish(false);
  }
  fillAlpha(pos) {
    const M = this.M, k = M.alphaSize - M.friends.members.filter(u => !u.dead).length; if (k <= 0) return; let q = null, bd = flat(this.base[0], pos); for (const o of this.points) if (this.canSpawn(0, o)) { const d = flat(o.pos, pos); if (d < bd) { bd = d; q = o; } }
    const e = M.war && M.war.entry(), at = e && flat(e, pos) < bd && flat(e, pos) > 35 ? e : this.spot(0, q); if (!this.hidden(0, at)) { this.alphaT = 12; return; } for (let i = 0; i < k; i++) M.spawnUnit(0, V(at.x + rnd(-4, 4), 0, at.z + rnd(-4, 4)), 0.7);
  }
  // you come in at q (null = base), and your squad with you
  deploy(q) {
    const M = this.M, p = M.player, A = M.map.airSpawn, at = q === 'rally' && M.rally && M.rally.ok() ? M_place(M, M.rally.at.x + rnd(-3, 3), M.rally.at.z + rnd(-3, 3)) : q === 'air' ? M_place(M, A.x + rnd(-3, 3), A.z) : this.spot(0, q && q.pos && this.canSpawn(0, q) ? q : null); M.spawnPlayer(at); const f = this.front(0, p.pos); p.yaw = Math.atan2(p.pos.x - f.x, p.pos.z - f.z);
    for (const u of M.friends.alive()) if (flat(u.pos, p.pos) > 70) { M.world.place(u.pos.set(at.x + rnd(-6, 6), 0, at.z + rnd(-6, 6))); u.pos.y = M.terrain.height(u.pos.x, u.pos.z); if (u.cover) { u.cover.taken = null; u.cover = null; } u.order = u.route = null; }
    if (M.war && M.war.ph === 'fight' && flat(p.pos, M.war.op.q.pos) > 260 && M.motor && !M.motor.mine) M.motor.call(); // too far to walk
    const k = M.alphaSize - M.friends.members.filter(u => !u.dead).length; for (let i = 0; i < k; i++) M.spawnUnit(0, V(at.x + rnd(-6, 6), 0, at.z + rnd(-6, 6)), 0.7); this.alphaT = 0;
    for (const v of M.vehicles) if (v.mine && !v.dead && !v.boss && (M.crew.mode === 'follow' || (this.big && M.crew.mode === 'wait' && flat(v.pos, p.pos) > 500)) && flat(v.pos, p.pos) > 60 && M.vnav) { const k = v.kind === 'apc' ? -1 : 1, f = q === 'air' ? { x: A.vx + 8 * k, z: A.vz } : M.vnav.pos(M.vnav.free(V(at.x + 10 * k * Math.cos(p.yaw), 0, at.z - 10 * k * Math.sin(p.yaw)))); v.pos.set(f.x, 0, f.z); v.yaw = q === 'air' ? 0 : p.yaw; v.speed = 0; v.path = null; v.goal = null; v.place(1); } // both your vehicles come along, one on each side. On the big map they also stand ready where you come in, because the base can be 2 km away
  }
}
const M_place = (M, x, z) => M.world.place(V(x, 0, z));

// ======================= cheap stand-ins for soldiers far away: all of one side in one pose = one draw call =======================
import { buildSoldier, poseSoldier, soldierDetail, warmSoldiers } from './models.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const POSES = { stand: [0, 0, 0, 0, 0, 1, 0], run: [0.5, 1, 0.1, 0, 0, 0.4, 0], run2: [3.64, 1, 0.1, 0, 0, 0.4, 0], crouch: [0, 0, 1, 0, 0, 1, 0], prone: [0, 0, 0, 0, 0, 1, 1], dead: [0, 0, 0, 0, 2.5, 0, 0] };
function boxes(l) {
  const P = [], N = [], C = []; for (const g of l) { g.computeBoundingBox(); const b = g.boundingBox, c = g.attributes.color, m = [0, 0, 0]; if (b.max.y - b.min.y < 0.02) continue; for (let i = 0; i < c.count; i++) { m[0] += c.getX(i); m[1] += c.getY(i); m[2] += c.getZ(i); } const q = new THREE.BoxGeometry(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z).toNonIndexed(), p = q.attributes.position, n = q.attributes.normal; for (let i = 0; i < p.count; i++) { P.push(p.getX(i) + (b.min.x + b.max.x) / 2, p.getY(i) + (b.min.y + b.max.y) / 2, p.getZ(i) + (b.min.z + b.max.z) / 2); N.push(n.getX(i), n.getY(i), n.getZ(i)); C.push(m[0] / c.count, m[1] / c.count, m[2] / c.count); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); return g;
}
export class FarSoldiers {
  constructor(scene, max = 64, foe = 'red') {
    warmSoldiers(); this.set = {}; this.m = new THREE.Matrix4(); const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    for (const t of [0, 1]) for (const k in POSES) { const s = buildSoldier(t ? foe : 'blue', 'rifleman'); poseSoldier(s, ...POSES[k]); s.updateMatrixWorld(true); const l = []; s.traverse(o => { if (o.isMesh && o.visible) { let g = o.geometry.clone().applyMatrix4(o.matrixWorld); if (g.index) g = g.toNonIndexed(); for (const n in g.attributes) if (!['position', 'normal', 'color'].includes(n)) g.deleteAttribute(n); l.push(g); } });
      const im = this.set[t + k] = new THREE.InstancedMesh(mergeGeometries(l), mat, max); im.count = 0; im.frustumCulled = false; im.userData.boxes = boxes(l); scene.add(im); s.traverse(o => o.geometry && o.geometry.dispose()); }
    /* still further: every part of him is a box in his colours */ this.tiny = {}; for (const k in this.set) { const g = this.set[k].userData.boxes, im = this.tiny[k] = new THREE.InstancedMesh(g, mat, max); im.count = 0; im.frustumCulled = false; scene.add(im); }
    this.max = max; this.i = 0;
  }
  // M, cam: whoever is outside the picture, or behind houses and hills, is not drawn. A few are looked at again every time
  sync(units, eye, dist, near = 38, M = null, cam = null) {
    for (const k in this.set) this.set[k].count = this.tiny[k].count = 0; let half = -1, dx = 0, dy = 0, dz = 0; if (cam) { const e = cam.matrixWorld.elements, t = Math.tan(cam.fov * Math.PI / 360), w = t * cam.aspect; half = Math.cos(Math.atan(Math.hypot(t, w))) - 0.02; dx = -e[8]; dy = -e[9]; dz = -e[10]; } const box = 115 * dist / 75;
    if (M && units.length) for (let n = 0; n < 5; n++) { const u = units[this.i = (this.i + 1) % units.length], d2 = u.pos.distanceToSquared(eye); if (d2 < dist * dist || eye.y - u.pos.y > 90) { u.gone = 0; continue; } const L = this.look || (this.look = new THREE.Vector3()), k = 0.45, h = u.dead || u.downed || u.prone > 0.5 ? 0.5 : 1.75; const see = M.los(eye, L.set(u.pos.x + u.vel.x * k, u.pos.y + h, u.pos.z + u.vel.z * k)) || M.los(eye, L.set(u.pos.x, u.pos.y + h * 0.55, u.pos.z)); u.gone = see ? 0 : (u.gone || 0) + 1; }
    for (const u of units) { const d2 = u.pos.distanceToSquared(eye), far = d2 > dist * dist; u.mesh.visible = !far; if (!far) { const L = u.mesh.userData.lod, n = near * (L && L.on ? 1.08 : 0.95); soldierDetail(u.mesh, d2 < (u.ride && u.ride.heli ? 9 : n * n)); continue; } if (u.gone > 1) continue; if (cam) { const x = u.pos.x - eye.x, y = u.pos.y + 1 - eye.y, z = u.pos.z - eye.z; if ((x * dx + y * dy + z * dz) / Math.sqrt(d2) < half) continue; } const v = Math.hypot(u.vel.x, u.vel.z), im = (d2 > box * box ? this.tiny : this.set)[u.team + (u.dead || u.downed ? 'dead' : u.prone > 0.5 ? 'prone' : v > 1.5 ? (Math.cos(u.stride) > 0 ? 'run' : 'run2') : u.crouch > 0.5 ? 'crouch' : 'stand')]; if (im.count >= this.max) continue; this.m.makeRotationY(u.yaw).setPosition(u.mesh.position); im.setMatrixAt(im.count++, this.m); }
    for (const k in this.set) { const a = this.set[k], b = this.tiny[k]; a.visible = a.count > 0; b.visible = b.count > 0; if (a.count) a.instanceMatrix.needsUpdate = true; if (b.count) b.instanceMatrix.needsUpdate = true; }
  }
}
