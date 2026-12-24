// Commander: the turret of the Merkava. It sits on the same hull as the Namer carrier: engine in front, turret far back, a long flat wedge with the barrel, chains hanging under the back.
import * as THREE from 'three';
import { bx, cyl, cb, merge, paint, vehicleModel } from '../vehmodels.js';
const A = 0x7a7860, A2 = 0x6c6a54, D = 0x4b4a3c, MET = 0x2e3134, GLS = 0x18242b, W = 0xe8e8e0;
export function tankModel() {
  const m = vehicleModel('apc', 0); if (m.userData.tur) m.userData.tur.visible = false; const t = new THREE.Group(), l = [], q = (geo, color, cam = 0) => l.push({ geo, color, cam });
  const slab = (pts, y0, y1, k) => { const s = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))), g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: true, bevelThickness: 0.06, bevelSize: k, bevelSegments: 1 }); g.rotateX(-Math.PI / 2); g.translate(0, y0, 0); return g; }, mir = p => [...p, ...p.slice().reverse().map(([x, z]) => [-x, z])];
  q(slab(mir([[0.28, -2.55], [1.25, -1.5], [1.62, -0.2], [1.6, 1.3], [1.32, 2.35]]), 2.1, 2.62, 0.1), A, 1); q(slab(mir([[0.22, -2.1], [0.98, -1.2], [1.22, 0], [1.2, 1.2], [1.0, 1.9]]), 2.68, 2.86, 0.06), A, 1); // the wedge, and the armour on top of it
  for (const s of [-1, 1]) { q(bx(0.05, 0.02, 3.1, s * 1.1, 2.93, 0.2, 0, s * -0.07), A2); q(cb(0.5, 0.26, 0.9, s * 1.35, 2.5, 1.7, 0.05), A2, 1); q(cyl(0.16, 0.5, s * 1.56, 2.72, 0.55, 'y', 10), D); q(bx(0.34, 0.24, 0.42, s * 1.5, 2.84, -0.45), D); } // Trophy: a box and a radar on each side
  q(cyl(0.44, 0.12, -0.46, 2.98, 0.45, 'y', 20), A2); q(cyl(0.34, 0.16, -0.46, 3.03, 0.45, 'y', 18), D); q(cyl(0.38, 0.1, 0.52, 2.97, 0.6, 'y', 18), A2); q(cb(0.42, 0.4, 0.5, 0.56, 3.06, -0.5, 0.05), D); q(bx(0.3, 0.2, 0.03, 0.56, 3.1, -0.76), GLS); q(cb(0.3, 0.3, 0.36, -0.5, 3.06, -0.75, 0.05), D);
  q(cyl(0.035, 1.3, -0.46, 3.2, -0.35, 'z', 8), MET); q(bx(0.12, 0.14, 0.5, -0.46, 3.18, 0.25), MET); q(cb(2.5, 0.42, 0.7, 0, 2.42, 2.65, 0.06), D); for (let i = 0; i < 13; i++) q(cyl(0.05, 0.3, -1.2 + i * 0.2, 2.02, 2.9, 'y', 6), MET); q(bx(1.9, 0.18, 0.5, 0, 2.7, 2.62), 0x6f6a4c); q(bx(0.6, 0.2, 0.44, -0.5, 2.8, 2.62), 0x5a5540); // basket with bags, chains
  q(cyl(0.2, 0.9, 0, 2.42, -2.9, 'z', 14), A2); q(cyl(0.115, 5.2, 0, 2.44, -5.4, 'z', 14), A2); q(cyl(0.16, 0.8, 0, 2.44, -5.2, 'z', 14), A); q(cyl(0.135, 0.35, 0, 2.44, -7.85, 'z', 14), D); for (const x of [-0.9, 0.85]) q(cyl(0.012, 1.6, x, 3.5, 1.9, 'y', 5), MET);
  for (const s of [-1, 1]) { q(bx(0.62, 0.012, 0.09, s * 0.23, 2.945, 1.3, 0, s * -0.62), W); } // the chevron
  const g = new THREE.Mesh(merge(l), paint(0x6f6d57, 0x837f66, 0xa1906c, 0, 1, 0.4)); t.add(g); t.position.z = 0.75; const r = new THREE.Group(); r.add(m); r.add(t); r.userData.tur = t; r.userData.hull = m; return r;
}
