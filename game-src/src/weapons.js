// Guns, classes and the models of the guns you hold.
import * as THREE from 'three';
import { mergeColored } from './world.js';

// rof: seconds between shots. ads/hip: spread in radians aimed / from the hip. kick: recoil. fov: view when aiming. grow: how much a soldier's body counts as bigger per metre with aim help
export const GUNS = {
  rifle: { name: 'Rifle', mag: 30, res: 600, rof: 0.092, dmg: 34, ads: 0.0016, hip: 0.018, kick: 1, fov: 30, reload: 2.2, move: 1, vol: 1, pitch: 1 },
  carbine: { name: 'Carbine', mag: 30, res: 540, rof: 0.08, dmg: 28, ads: 0.0024, hip: 0.013, kick: 0.75, fov: 38, reload: 1.9, move: 1.06, vol: 0.85, pitch: 1.2 },
  mg: { name: 'Machine gun', mag: 100, res: 1000, rof: 0.075, dmg: 32, ads: 0.004, hip: 0.03, kick: 0.95, fov: 38, reload: 4.6, move: 0.84, vol: 1.1, pitch: 0.82, brace: true },
  dmr: { name: 'Marksman rifle', mag: 10, res: 150, rof: 0.4, dmg: 78, ads: 0.0003, hip: 0.035, kick: 3.6, fov: 12.5, reload: 2.7, move: 0.95, vol: 1.3, pitch: 0.7, scope: true },
  pistol: { name: 'Pistol', mag: 12, res: 120, rof: 0.17, dmg: 30, ads: 0.004, hip: 0.012, kick: 1.3, fov: 50, reload: 1.4, move: 1.08, vol: 0.6, pitch: 1.5 },
  launcher: { name: 'Rocket launcher', mag: 1, res: 6, rof: 0.6, dmg: 0, ads: 0.002, hip: 0.012, kick: 3, fov: 42, reload: 3.2, move: 0.86, vol: 1, pitch: 1, rocket: true },
};
export const CLASSES = {
  rifleman: { name: 'Rifleman', icon: 'fire', guns: ['rifle', 'pistol'], nades: 3 },
  gunner: { name: 'Gunner', icon: 'mg', guns: ['mg', 'pistol'], nades: 1 },
  medic: { name: 'Medic', icon: 'revive', guns: ['carbine', 'pistol'], nades: 3, smoke: true },
  marksman: { name: 'Marksman', icon: 'aim', guns: ['dmr', 'pistol'], nades: 1 },
  rocketeer: { name: 'Rocketeer', icon: 'msl', guns: ['carbine', 'launcher'], nades: 1 },
};
// how the AI uses its gun. err: aim error, burst/gap: length and pause of bursts, supp: how much near misses scare
export const ROLES = {
  rifleman: { mag: 30, reload: 2.6, err: 1, dmg: 1, burst: 1, gap: 1, supp: 0.14 },
  gunner: { mag: 100, reload: 5, err: 1.35, dmg: 0.85, burst: 2.6, gap: 0.6, supp: 0.24 },
  medic: { mag: 30, reload: 2.3, err: 1.1, dmg: 0.85, burst: 1, gap: 1.1, supp: 0.12 },
  marksman: { mag: 10, reload: 3, err: 0.45, dmg: 2, burst: 0, gap: 3.4, supp: 0.2 },
  rocketeer: { mag: 30, reload: 2.3, err: 1.15, dmg: 0.85, burst: 1, gap: 1.1, supp: 0.14 },
};
export const SQUAD_ROLES = [['rifleman', 'gunner', 'medic', 'rifleman'], ['rifleman', 'gunner', 'marksman', 'rifleman'], ['rifleman', 'medic', 'rocketeer', 'gunner']];

// ---------- models in your hands ----------
const bx = (w, h, d, x, y, z, rx = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); g.translate(x, y, z); return g; };
const cyl = (r, l, x, y, z, n = 14, open = false) => { const g = new THREE.CylinderGeometry(r, r, l, n, 1, open); g.rotateX(Math.PI / 2); g.translate(x, y, z); return g; };
const limb = (a, b, r) => { const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r * 0.9, r, d.length(), 8); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); return g; };
const P3 = (x, y, z) => new THREE.Vector3(x, y, z), metal = 0x585c62, poly = 0x6a6e5e, dark = 0x34373c, tan = 0x8a7a58, glove = 0x3a352e, sleeve = 0x55603f;
const hand = (x, y, z) => ({ geo: new THREE.SphereGeometry(0.037, 8, 6).scale(1.05, 0.9, 1.35).translate(x, y, z), color: glove });
export function makeViewGun(kind) {
  const g = new THREE.Group(), mat = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x2a2c30 }), mesh = (l, p = g) => { const m = new THREE.Mesh(mergeColored(l), mat); p.add(m); return m; }, mag = new THREE.Group(); g.add(mag); let mz = -0.7, sightY = 0.075, magAt = [0, -0.06, -0.09];
  const arms = (r, l) => mesh([{ geo: limb(P3(0.09, -0.16, 0.36), r, 0.04), color: sleeve }, hand(r.x - 0.012, r.y + 0.015, r.z - 0.03), { geo: limb(P3(-0.13, -0.2, 0.05), l, 0.042), color: sleeve }, hand(l.x + 0.008, l.y + 0.01, l.z - 0.03)]);
  const dot = (y, z, r = 0.0016) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 10), new THREE.MeshBasicMaterial({ color: 0xff2a20, depthTest: false })); m.position.set(0, y, z); m.renderOrder = 5; g.add(m); };
  const tube = (r, l, y, z) => { const m = new THREE.Mesh(cyl(r, l, 0, y, z, 16, true), new THREE.MeshLambertMaterial({ color: 0x1c1d20, side: THREE.DoubleSide })); g.add(m); };
  if (kind === 'carbine') {
    mesh([{ geo: bx(0.048, 0.07, 0.26, 0, 0, 0), color: metal }, { geo: bx(0.05, 0.052, 0.18, 0, 0, -0.22), color: tan }, { geo: bx(0.02, 0.02, 0.12, 0, 0.004, -0.37), color: dark }, { geo: bx(0.03, 0.03, 0.05, 0, 0.004, -0.45), color: dark }, { geo: bx(0.026, 0.012, 0.36, 0, 0.041, -0.06), color: dark }, { geo: bx(0.03, 0.085, 0.045, 0, -0.09, 0.07, -0.35), color: dark }, { geo: bx(0.012, 0.012, 0.2, 0, 0.0, 0.22), color: dark }, { geo: bx(0.034, 0.1, 0.02, 0, -0.02, 0.32), color: dark }, { geo: bx(0.028, 0.02, 0.045, 0, 0.055, -0.04), color: 0x1c1d20 }]);
    tube(0.024, 0.05, 0.08, -0.04); dot(0.08, -0.064); sightY = 0.08; mesh([{ geo: bx(0.028, 0.13, 0.055, 0, -0.05, 0, 0.18), color: dark }], mag); magAt = [0, -0.05, -0.07]; arms(P3(0.02, -0.11, 0.1), P3(-0.02, -0.05, -0.22)); mz = -0.49;
  } else if (kind === 'mg') {
    mesh([{ geo: bx(0.075, 0.1, 0.42, 0, 0, -0.02), color: metal }, { geo: bx(0.08, 0.018, 0.3, 0, 0.058, -0.03), color: dark }, { geo: cyl(0.019, 0.5, 0, 0.012, -0.48), color: dark }, { geo: cyl(0.03, 0.09, 0, 0.012, -0.74), color: dark }, { geo: bx(0.07, 0.055, 0.2, 0, -0.02, -0.32), color: poly }, { geo: bx(0.012, 0.02, 0.26, 0.045, -0.03, -0.5, 0.12), color: dark }, { geo: bx(0.012, 0.02, 0.26, -0.045, -0.03, -0.5, 0.12), color: dark }, { geo: bx(0.034, 0.09, 0.045, 0, -0.1, 0.1, -0.35), color: dark }, { geo: bx(0.046, 0.1, 0.22, 0, -0.015, 0.3), color: poly }, { geo: bx(0.02, 0.05, 0.02, 0.05, 0.085, -0.1, 0.5), color: dark }, { geo: bx(0.03, 0.02, 0.06, 0, 0.076, 0), color: 0x1c1d20 }]);
    tube(0.026, 0.055, 0.108, 0); dot(0.108, -0.028); sightY = 0.108; mesh([{ geo: bx(0.1, 0.12, 0.13, -0.02, -0.06, 0), color: 0x59603f }, { geo: bx(0.045, 0.05, 0.05, -0.045, 0.02, 0), color: 0xb08a3c }], mag); magAt = [0, -0.06, -0.08]; arms(P3(0.02, -0.12, 0.13), P3(-0.03, -0.07, -0.28)); mz = -0.8;
  } else if (kind === 'dmr') {
    mesh([{ geo: bx(0.05, 0.075, 0.34, 0, 0, 0), color: tan }, { geo: bx(0.05, 0.05, 0.32, 0, -0.005, -0.32), color: tan }, { geo: bx(0.02, 0.02, 0.34, 0, 0.008, -0.62), color: dark }, { geo: bx(0.034, 0.03, 0.09, 0, 0.008, -0.82), color: dark }, { geo: bx(0.034, 0.09, 0.05, 0, -0.09, 0.09, -0.4), color: tan }, { geo: bx(0.044, 0.1, 0.24, 0, -0.03, 0.29), color: tan }, { geo: bx(0.036, 0.02, 0.14, 0, 0.03, 0.27), color: dark }, { geo: cyl(0.02, 0.26, 0, 0.085, -0.03), color: 0x1c1d20 }, { geo: cyl(0.029, 0.08, 0, 0.085, -0.19), color: 0x1c1d20 }, { geo: cyl(0.025, 0.06, 0, 0.085, 0.11), color: 0x1c1d20 }, { geo: bx(0.02, 0.04, 0.03, 0, 0.055, -0.1), color: dark }, { geo: bx(0.02, 0.04, 0.03, 0, 0.055, 0.04), color: dark }]);
    mesh([{ geo: bx(0.03, 0.08, 0.08, 0, -0.03, 0), color: dark }], mag); magAt = [0, -0.05, -0.08]; sightY = 0.085; arms(P3(0.02, -0.11, 0.12), P3(-0.02, -0.05, -0.32)); mz = -0.88;
  } else if (kind === 'pistol') {
    mesh([{ geo: bx(0.03, 0.036, 0.2, 0, 0.012, -0.1), color: dark }, { geo: bx(0.028, 0.022, 0.17, 0, -0.014, -0.09), color: metal }, { geo: bx(0.03, 0.1, 0.045, 0, -0.06, -0.01, -0.25), color: dark }, { geo: bx(0.006, 0.012, 0.01, 0, 0.036, -0.19), color: 0xdedede }, { geo: bx(0.008, 0.012, 0.01, -0.009, 0.036, -0.01), color: 0x1c1d20 }, { geo: bx(0.008, 0.012, 0.01, 0.009, 0.036, -0.01), color: 0x1c1d20 }]);
    mesh([{ geo: bx(0.022, 0.09, 0.034, 0, -0.03, 0, -0.25), color: metal }], mag); magAt = [0, -0.05, -0.005]; sightY = 0.042; arms(P3(0.02, -0.07, 0.03), P3(-0.03, -0.075, 0.0)); mz = -0.22;
  } else if (kind === 'launcher') {
    mesh([{ geo: cyl(0.048, 0.9, 0.0, 0.0, -0.05), color: 0x59603f }, { geo: cyl(0.056, 0.05, 0, 0, -0.48), color: dark }, { geo: cyl(0.062, 0.1, 0, 0, 0.4), color: dark }, { geo: bx(0.03, 0.1, 0.045, 0, -0.09, -0.02, -0.3), color: dark }, { geo: bx(0.03, 0.09, 0.04, 0, -0.085, -0.24), color: dark }, { geo: bx(0.02, 0.05, 0.03, -0.045, 0.06, -0.2), color: dark }]);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.017, 0.021, 18), new THREE.MeshBasicMaterial({ color: 0x15171a, side: THREE.DoubleSide })); ring.position.set(0, 0.085, -0.2); g.add(ring); dot(0.085, -0.201, 0.0018); sightY = 0.085;
    mesh([{ geo: new THREE.ConeGeometry(0.04, 0.14, 12).rotateX(-Math.PI / 2).translate(0, 0, 0), color: 0x7a6a3c }], mag); magAt = [0, 0, -0.55]; arms(P3(0.02, -0.1, 0.02), P3(-0.02, -0.1, -0.22)); mz = -0.62;
  }
  g.userData = { muzzle: new THREE.Object3D(), mag, magAt, sightY }; g.userData.muzzle.position.set(0, 0.004, mz); g.add(g.userData.muzzle); mag.position.set(...magAt); return g;
}
