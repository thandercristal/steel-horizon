import * as THREE from 'three';
import { mergeColored } from './world.js';

const V = (x, y) => new THREE.Vector2(x, y);

// ---------- Fighter jet (nose points to -Z, ~15 m long, origin near center of mass) ----------
export function makeJet(scheme = 'player') {
  const S = {
    player: { body: 0x8c98a6, dark: 0x5d6873, accent: 0x3f4b57, tail: 0x2e3a46 },
    enemy: { body: 0x9a8a72, dark: 0x6b5d4b, accent: 0x5a4a3a, tail: 0x8a2a22 },
  }[scheme];
  const g = new THREE.Group();
  const parts = [];
  // fuselage (lathe along +Y, then rotated so +Y → -Z)
  const prof = [V(0.0, -7.6), V(0.5, -7.6), V(0.62, -7.0), V(0.78, -5.5), V(0.86, -2), V(0.9, 1.5), V(0.84, 3.4), V(0.66, 5.0), V(0.42, 6.3), V(0.18, 7.3), V(0.02, 7.9)];
  const fus = new THREE.LatheGeometry(prof, 14); fus.rotateX(-Math.PI / 2); fus.scale(1, 0.92, 1);
  parts.push({ geo: fus, color: S.body });
  // spine / dorsal hump
  const spine = new THREE.BoxGeometry(0.7, 0.45, 6.5); spine.translate(0, 0.62, 0.6);
  parts.push({ geo: spine, color: S.body });
  // wings (trapezoid, thin)
  const wingShape = new THREE.Shape([V(0, 2.6), V(0, -2.6), V(4.9, -0.7), V(4.9, 0.55)]);
  for (const side of [1, -1]) {
    const w = new THREE.ExtrudeGeometry(wingShape, { depth: 0.16, bevelEnabled: false });
    w.rotateX(Math.PI / 2); w.translate(0.55, 0.05, 0.9);
    if (side < 0) w.scale(-1, 1, 1);
    parts.push({ geo: w, color: S.body });
    // wingtip rail
    const rail = new THREE.BoxGeometry(0.12, 0.12, 2.0); rail.translate(side * 5.5, 0.0, 1.3);
    parts.push({ geo: rail, color: S.dark });
    // horizontal stabilizer
    const hs = new THREE.ExtrudeGeometry(new THREE.Shape([V(0, 1.3), V(0, -0.9), V(2.4, 0.2), V(2.4, 0.9)]), { depth: 0.1, bevelEnabled: false });
    hs.rotateX(Math.PI / 2); hs.translate(0.6, -0.05, 6.3);
    if (side < 0) hs.scale(-1, 1, 1);
    parts.push({ geo: hs, color: S.dark });
    // intake
    const intake = new THREE.BoxGeometry(0.55, 0.7, 3.6); intake.translate(side * 0.75, -0.35, -1.2);
    parts.push({ geo: intake, color: S.dark });
  }
  // vertical tail
  const vt = new THREE.ExtrudeGeometry(new THREE.Shape([V(0, 0), V(3.3, 0), V(3.3 + 1.0, 3.1), V(3.3 + 1.0 - 1.2, 3.1)]), { depth: 0.14, bevelEnabled: false });
  vt.rotateY(-Math.PI / 2); vt.translate(0.07, 0.7, 4.0);
  // after rotateY(-90) shape x → +z; so tail spans z 4..8.3
  parts.push({ geo: vt, color: S.tail });
  // nozzle
  const noz = new THREE.CylinderGeometry(0.58, 0.5, 0.9, 12, 1, true); noz.rotateX(Math.PI / 2); noz.translate(0, 0, 7.9);
  parts.push({ geo: noz, color: 0x2a2a2a });

  const body = new THREE.Mesh(mergeColored(parts), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.35, side: THREE.DoubleSide }));
  body.castShadow = true;
  g.add(body);
  // canopy
  const can = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), new THREE.MeshStandardMaterial({ color: 0x1b2a3a, roughness: 0.08, metalness: 0.9 }));
  can.scale.set(0.5, 0.48, 1.85); can.position.set(0, 0.62, -4.0); g.add(can);
  // missiles under wings (visual stock)
  const mslGeo = new THREE.CylinderGeometry(0.09, 0.09, 2.8, 8); mslGeo.rotateX(Math.PI / 2);
  const mslMat = new THREE.MeshStandardMaterial({ color: 0xe8e8e2, roughness: 0.5 });
  g.userData.missiles = [];
  for (const x of [5.5, -5.5, 3.3, -3.3, 2.0, -2.0]) {
    const m = new THREE.Mesh(mslGeo, mslMat); m.position.set(x, x === 5.5 || x === -5.5 ? 0 : -0.35, 1.0);
    g.add(m); g.userData.missiles.push(m);
  }
  // afterburner flame
  const flameGeo = new THREE.ConeGeometry(0.48, 4, 12, 1, true); flameGeo.rotateX(Math.PI / 2); flameGeo.translate(0, 0, 9.9); // wide end at the nozzle (z=7.9)
  const flame = new THREE.Mesh(flameGeo, new THREE.MeshBasicMaterial({ color: 0xff9b3d, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
  const core = new THREE.Mesh(flameGeo, new THREE.MeshBasicMaterial({ color: 0x9fc4ff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
  core.scale.set(0.55, 0.55, 0.6);
  g.add(flame, core); g.userData.flame = flame; g.userData.core = core;
  // nav lights
  const lg = new THREE.SphereGeometry(0.12, 6, 4);
  const red = new THREE.Mesh(lg, new THREE.MeshBasicMaterial({ color: 0xff3030 })); red.position.set(-5.5, 0, 0.4);
  const grn = new THREE.Mesh(lg, new THREE.MeshBasicMaterial({ color: 0x30ff60 })); grn.position.set(5.5, 0, 0.4);
  g.add(red, grn);
  return g;
}

export function setFlame(jet, throttle, ab, t) {
  const f = jet.userData.flame, c = jet.userData.core;
  const flick = 0.9 + Math.sin(t * 60) * 0.06 + Math.random() * 0.05;
  const len = ab ? 1.25 * flick : 0.15 + throttle * 0.35;
  f.scale.set(ab ? 1 : 0.7, ab ? 1 : 0.7, len); f.visible = throttle > 0.05;
  f.material.opacity = ab ? 0.85 : 0.35;
  c.scale.set(0.55, 0.55, len * 0.6);
  // keep the wide end pinned at the nozzle while stretching
  f.position.z = 7.9 * (1 - len); c.position.z = 7.9 * (1 - len * 0.6);
}

// ---------- Missile ----------
export function makeMissile() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.9, 8), new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.4 }));
  body.rotation.x = Math.PI / 2; g.add(body);
  const fin = new THREE.BoxGeometry(0.6, 0.02, 0.3);
  for (let i = 0; i < 2; i++) { const f = new THREE.Mesh(fin, body.material); f.position.z = 1.2; f.rotation.z = i * Math.PI / 2; g.add(f); }
  return g;
}

// ---------- Soldier (feet at origin, faces -Z) ----------
export function makeSoldier(team) {
  const C = team === 'blue'
    ? { uni: 0x4e5c3a, vest: 0x3a4430, helm: 0x47533a, band: 0x2f6fd8 }
    : { uni: 0x8a7656, vest: 0x5f4f39, helm: 0x6b5a40, band: 0xc0302a };
  const skin = 0xc89f7f, boot = 0x2a2520, gun = 0x222428;
  const lam = c => new THREE.MeshLambertMaterial({ color: c });
  const g = new THREE.Group();
  const hips = new THREE.Group(); hips.position.y = 0.95; g.add(hips);
  const torso = new THREE.Group(); hips.add(torso);
  const box = (w, h, d, c, x, y, z, parent) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lam(c)); m.position.set(x, y, z); m.castShadow = true; parent.add(m); return m; };
  box(0.42, 0.55, 0.24, C.uni, 0, 0.3, 0, torso);
  box(0.46, 0.4, 0.3, C.vest, 0, 0.34, 0, torso);
  const head = new THREE.Group(); head.position.y = 0.72; torso.add(head);
  box(0.2, 0.24, 0.22, skin, 0, 0.0, 0, head);
  const helm = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6, 0, Math.PI * 2, 0, Math.PI / 1.9), lam(C.helm)); helm.position.y = 0.05; helm.scale.set(1, 0.85, 1.1); head.add(helm);
  box(0.43, 0.08, 0.25, C.band, 0, 0.47, 0, torso).scale.set(1.0, 1, 1.02);
  // arms holding rifle
  const arms = new THREE.Group(); arms.position.set(0, 0.5, 0); torso.add(arms);
  box(0.1, 0.1, 0.42, C.uni, 0.2, -0.05, -0.18, arms);
  box(0.1, 0.1, 0.5, C.uni, -0.16, -0.06, -0.3, arms);
  const rifle = new THREE.Group(); rifle.position.set(0.06, 0.02, -0.35); arms.add(rifle);
  box(0.06, 0.1, 0.75, gun, 0, 0, 0, rifle); box(0.04, 0.16, 0.08, gun, 0, -0.1, 0.05, rifle); box(0.05, 0.08, 0.22, gun, 0, -0.02, 0.42, rifle);
  g.userData.muzzle = new THREE.Object3D(); g.userData.muzzle.position.set(0, 0, -0.45); rifle.add(g.userData.muzzle);
  const legs = [];
  for (const s of [1, -1]) {
    const leg = new THREE.Group(); leg.position.set(s * 0.11, 0, 0); hips.add(leg);
    box(0.16, 0.5, 0.18, C.uni, 0, -0.25, 0, leg);
    const shin = new THREE.Group(); shin.position.y = -0.5; leg.add(shin);
    box(0.15, 0.42, 0.16, C.uni, 0, -0.2, 0, shin); box(0.16, 0.08, 0.26, boot, 0, -0.42, -0.04, shin);
    legs.push({ leg, shin });
  }
  g.userData.parts = { hips, torso, head, arms, legs };
  return g;
}

// stride: phase (radians), amount 0..1; crouch 0..1; aimPitch radians
export function poseSoldier(s, stride, amt, crouch, aimPitch, dead = 0) {
  const P = s.userData.parts;
  const sw = Math.sin(stride) * 0.6 * amt;
  P.legs[0].leg.rotation.x = sw - crouch * 1.1; P.legs[1].leg.rotation.x = -sw - crouch * 0.4;
  P.legs[0].shin.rotation.x = Math.max(0, -Math.sin(stride + 1) * 0.7 * amt) + crouch * 1.5;
  P.legs[1].shin.rotation.x = Math.max(0, Math.sin(stride + 1) * 0.7 * amt) + crouch * 1.3;
  P.hips.position.y = 0.95 - crouch * 0.38 + Math.abs(Math.cos(stride)) * 0.03 * amt;
  P.torso.rotation.x = -crouch * 0.25 + amt * -0.08;
  P.arms.rotation.x = aimPitch; P.head.rotation.x = aimPitch * 0.6;
  if (dead > 0) { s.rotation.x = -Math.min(1, dead) * 1.45; P.hips.position.y = 0.95 - Math.min(1, dead) * 0.75; }
  else s.rotation.x = 0;
}

// ---------- First-person rifle ----------
export function makeViewRifle() {
  const g = new THREE.Group();
  const m = c => new THREE.MeshLambertMaterial({ color: c, emissive: 0x15171a });
  const add = (w, h, d, c, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m(c)); b.position.set(x, y, z); g.add(b); return b; };
  add(0.05, 0.075, 0.42, 0x4a4e54, 0, 0, 0);          // receiver
  add(0.024, 0.024, 0.36, 0x1c1d20, 0, 0.012, -0.38);   // barrel
  add(0.05, 0.055, 0.26, 0x5b5f55, 0, 0.005, -0.27);    // handguard
  add(0.035, 0.11, 0.06, 0x1e1f22, 0, -0.085, -0.06);   // magazine
  add(0.03, 0.08, 0.04, 0x1e1f22, 0, -0.07, 0.1);       // grip
  add(0.04, 0.07, 0.2, 0x5b5f55, 0, -0.01, 0.3);        // stock
  g.userData.sight = add(0.03, 0.035, 0.1, 0x222222, 0, 0.06, 0.02); // sight
  
  // hands
  const skin = new THREE.MeshLambertMaterial({ color: 0x6b6250 });
  const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.12), skin); h1.position.set(0.0, -0.05, 0.12); g.add(h1);
  const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 0.14), skin); h2.position.set(-0.01, -0.04, -0.27); g.add(h2);
  g.userData.muzzle = new THREE.Object3D(); g.userData.muzzle.position.set(0, 0.012, -0.58); g.add(g.userData.muzzle);
  g.traverse(o => { if (o.material) { o.material.depthTest = true; } });
  return g;
}

// ---------- Simple building ----------
export function makeBuilding(w, d, h, wall, roof) {
  const list = [];
  const b = new THREE.BoxGeometry(w, h, d); b.translate(0, h / 2, 0); list.push({ geo: b, color: wall });
  const r = new THREE.BoxGeometry(w + 0.4, 0.25, d + 0.4); r.translate(0, h + 0.12, 0); list.push({ geo: r, color: roof });
  const par = (x, z, ww, dd) => { const p = new THREE.BoxGeometry(ww, 0.5, dd); p.translate(x, h + 0.5, z); list.push({ geo: p, color: wall }); };
  par(0, d / 2, w, 0.2); par(0, -d / 2, w, 0.2); par(w / 2, 0, 0.2, d); par(-w / 2, 0, 0.2, d);
  // windows + door
  const win = 0x2a2e33;
  const floors = Math.max(1, Math.round(h / 3));
  for (let f = 0; f < floors; f++) {
    const y = 1.6 + f * 3;
    for (let x = -w / 2 + 1.5; x < w / 2 - 1; x += 2.6) {
      for (const s of [1, -1]) { const wg = new THREE.BoxGeometry(1.0, 1.1, 0.06); wg.translate(x, y, s * (d / 2 + 0.01)); list.push({ geo: wg, color: win }); }
    }
    for (let z = -d / 2 + 1.5; z < d / 2 - 1; z += 2.6) {
      for (const s of [1, -1]) { const wg = new THREE.BoxGeometry(0.06, 1.1, 1.0); wg.translate(s * (w / 2 + 0.01), y, z); list.push({ geo: wg, color: win }); }
    }
  }
  const door = new THREE.BoxGeometry(1.2, 2.1, 0.08); door.translate(0, 1.05, d / 2 + 0.02); list.push({ geo: door, color: 0x3b2a1e });
  const mesh = new THREE.Mesh(mergeColored(list), new THREE.MeshLambertMaterial({ vertexColors: true }));
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
