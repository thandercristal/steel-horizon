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
  alps: { view: 2048, base: [[-1640, 262], [1828, -112]], points: [['A', 'Lower farms', -1010, 374, 40, 0], ['B', 'Sawmill', -990, -346, 40, 0], ['C', 'West bridge', -770, 86, 38, 0], ['D', 'Chapel hill', -440, 264, 34, 0], ['E', 'Quarry', -236, -598, 38, 0], ['F', 'The village', 60, -196, 44, -1], ['G', 'Castle ruin', 352, -262, 34, 1], ['H', 'Forest camp', 625, 392, 40, 1], ['I', 'East bridge', 860, 21, 38, 1], ['J', 'Alpine farms', 1190, -276, 42, 1], ['K', 'Timber yard', 1440, 302, 40, 1]],
    links: ['0A', 'AC', 'AD', 'BC', 'BE', 'CD', 'CF', 'DF', 'EF', 'DH', 'EG', 'FG', 'FH', 'FI', 'GJ', 'GI', 'HI', 'HK', 'IJ', 'IK', 'J1', 'K1'] },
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
  front(team, pos) { let b = this.base[1 - team], bd = 1e9; for (const q of this.points) if (q.owner !== team && this.open(team, q)) { const d = flat(q.pos, pos); if (d < bd) { bd = d; b = q.pos; } } return b; }
  near(team, pos, r) { const M = this.M; let n = 0; for (const u of M.units) if (u.team === team && active(u) && flat(u.pos, pos) < r) n++; if (team === 0 && active(M.player) && !(M.player.vehicle && M.player.vehicle.jet) && flat(M.player.pos, pos) < r) n++; return n; }

  // ---------- where people come in ----------
  canSpawn(team, q) { return q.owner === team && this.near(1 - team, q.pos, q.r + 12) === 0; }
  spot(team, q) { // q = a point, or null for the base
    const b = this.base[team]; if (!q) return M_place(this.M, b.x + rnd(-10, 10), b.z + rnd(-10, 10)); const d = flat(b, q.pos) || 1, a = Math.atan2(b.x - q.x, b.z - q.z) + rnd(-0.7, 0.7), r = Math.min(q.r + 8, d); return M_place(this.M, q.x + Math.sin(a) * r, q.z + Math.cos(a) * r);
  }
  pickSpawn(team) { let best = null, bs = flat(this.base[team], this.front(team, this.base[team])) + rnd(0, 120); for (const q of this.points) if (this.canSpawn(team, q)) { const s = flat(q.pos, this.front(team, q.pos)) + rnd(0, 160); if (s < bs) { bs = s; best = q; } } return best; }
  squads(team, n) { // new squads, each from its own spawn
    const M = this.M; while (n > 0) { const k = Math.min(4, n); n -= k; M.spawnForce(team, k, this.big ? this.ahead(team, this.pickSpawn(team)) : this.spot(team, this.pickSpawn(team))); }
  }
  // on the big map new squads come in part of the way to the next place, if nobody is near, so there is more fighting than walking
  ahead(team, q) {
    const M = this.M, a = q ? q.pos : this.base[team], L = this.points.filter(p => p.owner !== team && this.open(team, p)).sort((x, y) => flat(x.pos, a) - flat(y.pos, a)).slice(0, 2), f = L.length ? L[Math.floor(Math.random() * L.length)] : null; if (!f) return this.spot(team, q);
    for (let k = rnd(0.35, 0.6); k > 0.1; k -= 0.12) { const p = M_place(M, a.x + (f.x - a.x) * k + rnd(-20, 20), a.z + (f.z - a.z) * k + rnd(-20, 20)); if (M.map.dry(p.x, p.z, 3) && M.map.side(p) === M.map.side(a) && !this.near(1 - team, p, 170) && !(active(M.player) && flat(p, M.player.pos) < 90)) return p; } return this.spot(team, q);
  }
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
    sq.pt = best; sq.took = false; sq.objT = 200; const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * best.r * 0.55; sq.obj = M.world.place(V(best.x + Math.cos(a) * r, 0, best.z + Math.sin(a) * r)); sq.house = null;
    if (Math.random() < 0.5) { const l = M.world.houses.filter(h => flat(h.mid, best.pos) < best.r - 5 && h.win.length > 3 && !M.squads.some(o => o !== sq && o.house === h)); if (l.length) { const h = l[Math.floor(Math.random() * l.length)]; sq.house = h; sq.garT = rnd(40, 80); sq.obj = M.world.place(V(h.mid.x, 0, h.mid.z)); } }
  }

  onDeath(u) { this.tickets[u.team] = Math.max(0, this.tickets[u.team] - 1); this.lost[u.team]++; }

  update(dt) {
    const M = this.M, S = M.setup, T = this.tickets, ui = M.game.ui; this.line.update(dt);
    // capturing: more people = faster, up to four
    if ((this.capT -= dt) <= 0) {
      this.capT = 0.25;
      for (const q of this.points) {
        q.n[0] = this.near(0, q.pos, q.r); q.n[1] = this.near(1, q.pos, q.r); const d = clamp(q.n[0] - q.n[1], -4, 4), was = q.p, own = q.owner; q.free = [this.open(0, q), this.open(1, q)]; if (!d || !q.free[d > 0 ? 0 : 1]) continue;
        q.p = clamp(q.p + Math.sign(d) * (0.025 + 0.022 * Math.abs(d)) * 0.25 * (q.n[0] && q.n[1] ? 0.5 : 1), -1, 1);
        if ((was > 0 && q.p <= 0) || (was < 0 && q.p >= 0)) { if (q.owner >= 0) { ui.killfeed(q.owner === 0 ? `We are losing ${q.name}` : `${q.name} is up for grabs`); q.owner = -1; } }
        if (Math.abs(q.p) >= 1 && own !== (q.p > 0 ? 0 : 1)) { q.owner = q.p > 0 ? 0 : 1; ui.message(q.owner === 0 ? `${q.name} is ours` : `The enemy took ${q.name}`, 2.6, q.owner === 0 ? 'good' : 'bad'); if (M.map3d) M.map3d.dirty = true; }
      }
      this.flags();
    }
    // holding more points than the other side wears him down
    if ((this.bleedT -= dt) <= 0) { this.bleedT = 5; const e = this.held(0) - this.held(1), d = this.big ? Math.sign(e) * Math.max(0, Math.abs(e) - 1) : e; if (d) { const t = d > 0 ? 1 : 0; T[t] = Math.max(0, T[t] - Math.min(2, Math.abs(d))); } }
    // fresh troops
    if ((this.reinT -= dt) <= 0) {
      this.reinT = 5; M.squads = M.squads.filter(q => q === M.friends || q.members.some(u => !u.dead)); M.friends.members = M.friends.members.filter(u => !u.dead);
      for (const t of [0, 1]) { const want = t === 0 ? S.friends - M.alphaSize : S.enemies, have = M.units.filter(u => u.team === t && !u.dead && u.squad !== M.friends).length, n = Math.min(want - have, 8, T[t]); if (n >= 3 || (n > 0 && have < want * 0.5)) this.squads(t, n); }
      // your own men come back at the nearest place we hold and run to you
      this.alphaT += 5; const p = M.player; if (this.alphaT >= 20 && active(p) && T[0] > 0) { this.alphaT = 0; this.fillAlpha(p.pos); }
    }
    if (T[1] <= 0) M.finish(true); else if (T[0] <= 0) M.finish(false);
  }
  fillAlpha(pos) {
    const M = this.M, k = M.alphaSize - M.friends.members.filter(u => !u.dead).length; if (k <= 0) return; let q = null, bd = flat(this.base[0], pos); for (const o of this.points) if (this.canSpawn(0, o)) { const d = flat(o.pos, pos); if (d < bd) { bd = d; q = o; } }
    const at = this.spot(0, q); for (let i = 0; i < k; i++) M.spawnUnit(0, V(at.x + rnd(-4, 4), 0, at.z + rnd(-4, 4)), 0.7);
  }
  // you come in at q (null = base), and your squad with you
  deploy(q) {
    const M = this.M, p = M.player, A = M.map.airSpawn, at = q === 'air' ? M_place(M, A.x + rnd(-3, 3), A.z) : this.spot(0, q && this.canSpawn(0, q) ? q : null); M.spawnPlayer(at); const f = this.front(0, p.pos); p.yaw = Math.atan2(p.pos.x - f.x, p.pos.z - f.z);
    for (const u of M.friends.alive()) if (flat(u.pos, p.pos) > 70) { M.world.place(u.pos.set(at.x + rnd(-6, 6), 0, at.z + rnd(-6, 6))); u.pos.y = M.terrain.height(u.pos.x, u.pos.z); if (u.cover) { u.cover.taken = null; u.cover = null; } u.order = u.route = null; }
    const k = M.alphaSize - M.friends.members.filter(u => !u.dead).length; for (let i = 0; i < k; i++) M.spawnUnit(0, V(at.x + rnd(-6, 6), 0, at.z + rnd(-6, 6)), 0.7); this.alphaT = 0;
    for (const v of M.vehicles) if (v.mine && !v.dead && !v.boss && (M.crew.mode === 'follow' || (this.big && M.crew.mode === 'wait' && flat(v.pos, p.pos) > 500)) && flat(v.pos, p.pos) > 60 && M.vnav) { const k = v.kind === 'apc' ? -1 : 1, f = q === 'air' ? { x: A.vx + 8 * k, z: A.vz } : M.vnav.pos(M.vnav.free(V(at.x + 10 * k * Math.cos(p.yaw), 0, at.z - 10 * k * Math.sin(p.yaw)))); v.pos.set(f.x, 0, f.z); v.yaw = q === 'air' ? 0 : p.yaw; v.speed = 0; v.path = null; v.goal = null; v.place(1); } // both your vehicles come along, one on each side. On the big map they also stand ready where you come in, because the base can be 2 km away
  }
}
const M_place = (M, x, z) => M.world.place(V(x, 0, z));

// ======================= cheap stand-ins for soldiers far away: all of one side in one pose = one draw call =======================
import { buildSoldier, poseSoldier, soldierDetail, warmSoldiers } from './models.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const POSES = { stand: [0, 0, 0, 0, 0, 1, 0], run: [0.5, 1, 0.1, 0, 0, 0.4, 0], run2: [3.64, 1, 0.1, 0, 0, 0.4, 0], crouch: [0, 0, 1, 0, 0, 1, 0], prone: [0, 0, 0, 0, 0, 1, 1], dead: [0, 0, 0, 0, 2.5, 0, 0] };
export class FarSoldiers {
  constructor(scene, max = 64) {
    warmSoldiers(); this.set = {}; this.m = new THREE.Matrix4(); const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    for (const t of [0, 1]) for (const k in POSES) { const s = buildSoldier(t ? 'red' : 'blue', 'rifleman'); poseSoldier(s, ...POSES[k]); s.updateMatrixWorld(true); const l = []; s.traverse(o => { if (o.isMesh && o.visible) { let g = o.geometry.clone().applyMatrix4(o.matrixWorld); if (g.index) g = g.toNonIndexed(); for (const n in g.attributes) if (!['position', 'normal', 'color'].includes(n)) g.deleteAttribute(n); l.push(g); } });
      const im = this.set[t + k] = new THREE.InstancedMesh(mergeGeometries(l), mat, max); im.count = 0; im.frustumCulled = false; scene.add(im); s.traverse(o => o.geometry && o.geometry.dispose()); }
    this.max = max;
  }
  sync(units, eye, dist, near = 38) {
    for (const k in this.set) this.set[k].count = 0;
    for (const u of units) { const d2 = u.pos.distanceToSquared(eye), far = d2 > dist * dist; u.mesh.visible = !far; if (!far) { const L = u.mesh.userData.lod, n = near * (L && L.on ? 1.08 : 0.95); soldierDetail(u.mesh, d2 < n * n); continue; } const v = Math.hypot(u.vel.x, u.vel.z), im = this.set[u.team + (u.dead || u.downed ? 'dead' : u.prone > 0.5 ? 'prone' : v > 1.5 ? (Math.cos(u.stride) > 0 ? 'run' : 'run2') : u.crouch > 0.5 ? 'crouch' : 'stand')]; if (im.count >= this.max) continue; this.m.makeRotationY(u.yaw).setPosition(u.mesh.position); im.setMatrixAt(im.count++, this.m); }
    for (const k in this.set) this.set[k].instanceMatrix.needsUpdate = true;
  }
}
