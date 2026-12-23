// Ammunition points: at your base, at every capture point you hold, and in your side's vehicles. Stand next to one to fill up.
import * as THREE from 'three';
import { merge, paint, bx, cyl, cb } from './vehmodels.js';
import { active } from './squadai.js';

const q = (geo, color) => ({ geo, color }), flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), G = 0x4f5637, G2 = 0x424930, WOOD = 0x9a7c50, BRASS = 0xc39a45, STEEL = 0x2f3337;
let GEO = null; // a pallet with two closed boxes, an open one full of belts, rockets in a rack and a stack of grenades
function crate() {
  if (GEO) return GEO; const L = []; for (const z of [-0.42, 0, 0.42]) L.push(q(bx(1.7, 0.09, 0.1, 0, 0.045, z), 0x84693f)); for (let i = 0; i < 8; i++) L.push(q(bx(0.17, 0.03, 1.02, -0.77 + i * 0.22, 0.105, 0), WOOD));
  const box = (x, y, z, w, h, d, open) => { L.push(q(cb(w, h, d, x, y + h / 2, z, 0.012), G)); for (const s of [-1, 1]) L.push(q(bx(0.035, h, d + 0.012, x + s * w * 0.32, y + h / 2, z), G2), q(bx(0.012, 0.03, d * 0.4, x + s * (w / 2 + 0.006), y + h * 0.65, z), 0x8a7a55)); L.push(q(bx(w * 0.36, h * 0.2, 0.006, x, y + h * 0.5, z + d / 2 + 0.004), 0xd6c66a)); if (open) { L.push(q(bx(w - 0.05, 0.02, d - 0.05, x, y + h + 0.002, z), 0x24271b)); for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) L.push(q(cyl(0.017, 0.1, x - w * 0.4 + i * w * 0.1, y + h + 0.018, z - d * 0.27 + j * d * 0.27, 'z', 6), BRASS)); L.push(q(cb(w, 0.03, d, x, y + h + 0.17, z - d * 0.62, 0.008, -1.25), G)); } else L.push(q(cb(w + 0.02, 0.035, d + 0.02, x, y + h, z, 0.01), G2)); };
  box(-0.45, 0.12, -0.22, 0.72, 0.3, 0.42); box(-0.45, 0.12, 0.26, 0.72, 0.3, 0.42, true); box(-0.43, 0.46, -0.24, 0.62, 0.24, 0.36); box(0.32, 0.12, 0.3, 0.6, 0.26, 0.34);
  for (let i = 0; i < 3; i++) { const x = 0.24 + i * 0.17; L.push(q(cyl(0.055, 0.62, x, 0.2, -0.2, 'z', 12), 0x5c613c), q(cyl(0.06, 0.03, x, 0.2, 0.1, 'z', 12), STEEL), q(cyl(0.06, 0.03, x, 0.2, -0.49, 'z', 12), STEEL)); if (i < 2) L.push(q(cyl(0.055, 0.62, x + 0.085, 0.3, -0.2, 'z', 12), 0x5c613c), q(cyl(0.06, 0.03, x + 0.085, 0.3, 0.1, 'z', 12), STEEL)); }
  for (let i = 0; i < 5; i++) L.push(q(cyl(0.032, 0.085, 0.14 + (i % 3) * 0.1, 0.43, 0.24 + (i > 2 ? 0.11 : 0), 'y', 8), 0x3f4a2b), q(cyl(0.012, 0.03, 0.14 + (i % 3) * 0.1, 0.485, 0.24 + (i > 2 ? 0.11 : 0), 'y', 6), 0x9a9a92)); return GEO = merge(L);
}
export class Supplies {
  constructor(M) {
    this.M = M; this.list = []; this.t = 0; this.busy = 0; this.near = null; const mat = paint(0x3a4129, 0x6a5e40, 0x82765a, 0, 1.6, 0.5), g = crate();
    const add = this.add = (x, z, team, point) => { const p = M.world.place(new THREE.Vector3(x, 0, z)); p.y = M.terrain.height(p.x, p.z); const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.position.copy(p); m.rotation.y = Math.random() * 6.28; M.scene.add(m); this.list.push({ p, team, point }); const k = Math.floor(p.x / 20) + ',' + Math.floor(p.z / 20); (M.treeGrid.get(k) || M.treeGrid.set(k, []).get(k)).push({ x: p.x, z: p.z, r: 0.62 }); const N = M.vnav; if (N) for (const i of [-2, 0, 2]) for (const j of [-2, 0, 2]) N.no[N.at(p.x + i, p.z + j)] = 1; // vehicles drive round it
      { const W = M.world; for (const i of [-0.7, 0, 0.7]) for (const j of [-0.7, 0, 0.7]) W.nav[W.cellAt(p.x + i, p.z + j)] = 1; } }; // everybody plans his way round it
    if (M.cq) { M.cq.base.forEach((b, t) => add(b.x, b.z + (t ? -12 : 12), t, null)); for (const o of M.cq.points) { const f = o.flag.position; add(f.x + 2.6, f.z + 1.8, -1, o); } } else if (M.setup.type !== 'raid') { const r = M.c.r; add(M.c.x + 1, M.c.z + r + 11, 0, null); }
  }
  field() { const M = this.M; if (M.air && this.add) this.add(M.map.airAmmo.x, M.map.airAmmo.z, 0, null); }
  ours(d) { return d.point ? d.point.owner === 0 : d.team === 0; }
  // people walk round it
  shove(p, r) { for (const d of this.list) { const dx = p.x - d.p.x, dz = p.z - d.p.z, k = Math.hypot(dx, dz), m = 0.75 + r; if (k < m && k > 1e-4 && Math.abs(p.y - d.p.y) < 1.2) { p.x = d.p.x + dx / k * m; p.z = d.p.z + dz / k * m; } } }
  need() { const M = this.M; return M.guns.some(g => g.reserve < g.d.res || g.ammo < g.d.mag && g.d.rocket) || M.player.nades < M.cls.nades; }
  low() { const M = this.M; return M.guns.some(g => g.reserve < g.d.res * 0.3) || M.player.nades <= 0; }
  update(dt) {
    const M = this.M, P = M.player; this.near = null; this.state = ''; if (!active(P) || P.vehicle) { this.t = 0; return; } let foe = false;
    for (const d of this.list) if (flat(d.p, P.pos) < 2.7) { if (this.ours(d)) this.near = d; else foe = true; } if (!this.near) for (const v of M.vehicles) if (!v.dead && v.team === 0 && v.dist(P.pos) < 1.7 && Math.abs(v.speed) < 1) this.near = v;
    if (!this.near) { this.t = 0; if (foe) this.state = 'Take this point to use its ammunition'; return; } if (!this.need()) { this.t = 0; this.state = 'Ammunition full'; return; }
    this.state = 'Filling up'; if (M.reloadT <= 0) this.t += dt; if (this.t < 0.8) return; this.t = 0; for (const g of M.guns) g.reserve = Math.min(g.d.res, g.reserve + Math.ceil(g.d.res * 0.2)); P.nades = Math.min(M.cls.nades, P.nades + 1); M.audio.mag(Math.random() < 0.5);
  }
  // where to go when you are running dry
  marker() { const M = this.M; if (!this.low() || this.near) return null; let b = null, bd = 260; for (const d of this.list) if (this.ours(d)) { const k = flat(d.p, M.player.pos); if (k < bd) { bd = k; b = d; } } return b && b.p; }
}
