import { buildMilitant } from './militant.js';
import * as THREE from 'three';
import { mergeColored } from './world.js';
import { buildSoldier as buildDetailed } from './soldiermodel.js';
import { poseFall, resetFall } from './falls.js';

const V = (x, y) => new THREE.Vector2(x, y);

// left-right mirror that also flips the triangle order, so the faces don't end up inside out
function mirror(g) {
  g.scale(-1, 1, 1);
  for (const k in g.attributes) { const a = g.attributes[k], z = a.itemSize, r = a.array; for (let i = 0; i < a.count; i += 3) for (let c = 0; c < z; c++) { const p = (i + 1) * z + c, q = (i + 2) * z + c, t = r[p]; r[p] = r[q]; r[q] = t; } }
}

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
    if (side < 0) mirror(w);
    parts.push({ geo: w, color: S.body });
    // wingtip rail
    const rail = new THREE.BoxGeometry(0.12, 0.12, 2.0); rail.translate(side * 5.5, 0.0, 1.3);
    parts.push({ geo: rail, color: S.dark });
    // horizontal stabilizer
    const hs = new THREE.ExtrudeGeometry(new THREE.Shape([V(0, 1.3), V(0, -0.9), V(2.4, 0.2), V(2.4, 0.9)]), { depth: 0.1, bevelEnabled: false });
    hs.rotateX(Math.PI / 2); hs.translate(0.6, -0.05, 6.3);
    if (side < 0) mirror(hs);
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
const _Y = new THREE.Vector3(0, 1, 0);
// capsule from a to b (radius r), as a positioned geometry ready to merge
function limb(a, b, r, segs = 6) {
  const d = new THREE.Vector3().subVectors(b, a), len = d.length();
  const g = new THREE.CapsuleGeometry(r, Math.max(0.01, len - r * 2 * 0.3), 3, segs);
  const q = new THREE.Quaternion().setFromUnitVectors(_Y, d.clone().normalize());
  g.applyMatrix4(new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1)));
  return g;
}
const bx = (w, h, d, x, y, z, rx = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); g.translate(x, y, z); return g; };
const P3 = (x, y, z) => new THREE.Vector3(x, y, z);

// every soldier of one side shares the same geometry, so new men can arrive without a hitch
const TPL = {};
const detailed = (t, r, l) => t === 'mil' ? buildMilitant(r, l) : buildDetailed(t, r, l);
export function makeSoldier(team, role = 'rifleman') {
  const look = Math.floor(Math.random() * 6), key = team + role + look, src = TPL[key] || (TPL[key] = detailed(team, role, look)), M = new Map();
  const copy = o => { const c = o.isMesh ? new THREE.Mesh(o.geometry, o.material) : o.type === 'Group' ? new THREE.Group() : new THREE.Object3D(); c.position.copy(o.position); c.rotation.copy(o.rotation); c.castShadow = o.castShadow; c.receiveShadow = o.receiveShadow; M.set(o, c); for (const k of o.children) c.add(copy(k)); return c; };
  const g = copy(src), P = src.userData.parts, f = o => M.get(o); g.userData.muzzle = f(src.userData.muzzle);
  g.userData.parts = { hips: f(P.hips), torso: f(P.torso), head: f(P.head), aim: f(P.aim), rifle: f(P.rifle), legs: P.legs.map(l => ({ leg: f(l.leg), shin: f(l.shin) })) };
  g.userData.fall = Math.random() < 0.5 ? 'back' : Math.random() < 0.5 ? 'left' : 'right';
  // the same bones carry the detailed or the simple body, whichever suits the distance
  const lk = team + role, low = LOW[lk] || (LOW[lk] = buildSoldier(team, role)), H = [], L = []; g.traverse(o => o.isMesh && H.push(o)); low.traverse(o => o.isMesh && L.push(o)); g.userData.lod = { on: true, m: H.map((m, i) => ({ m, hi: [m.geometry, m.material], lo: [L[i].geometry, L[i].material] })) }; return g;
}
const LOW = {};
// build every variant once while loading, so nothing stutters later
export function warmSoldiers() { for (const t of ['blue', 'red']) for (const r of ['rifleman', 'gunner', 'medic', 'marksman', 'rocketeer']) for (let l = 0; l < 6; l++) { const k = t + r + l; TPL[k] = TPL[k] || buildDetailed(t, r, l); } }
export function soldierDetail(g, on) { const l = g.userData.lod; if (!l || l.on === on) return; l.on = on; for (const e of l.m) { [e.m.geometry, e.m.material] = on ? e.hi : e.lo; e.m.castShadow = on; } }
// the simple soldier, used far away
export function buildSoldier(team, role) {
  const C = team === 'blue'
    ? { uni: 0x6a6648, uni2: 0x5f5c40, vest: 0x56533a, gear: 0x454330, helm: 0x646044, band: 0x2f6fd8 }
    : team === 'mil' ? { uni: 0x34373a, uni2: 0x3c3d3a, vest: 0x4a4836, gear: 0x3a3a2e, helm: 0x1d1e1f, band: 0x1f7a3a }
    : { uni: 0x9a8662, uni2: 0x86744f, vest: 0x6d5d42, gear: 0x564933, helm: 0x7a6849, band: 0xc0302a };
  const skin = 0xb88b6a, boot = 0x2b2620, gun = 0x26282c, glove = 0x2d2a26;
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const mesh = (list, parent) => { const m = new THREE.Mesh(mergeColored(list), mat); m.castShadow = true; parent.add(m); return m; };
  const g = new THREE.Group();
  const hips = new THREE.Group(); hips.position.y = 0.95; g.add(hips);
  mesh([{ geo: bx(0.34, 0.2, 0.22, 0, 0.0, 0), color: C.uni2 }, { geo: bx(0.36, 0.05, 0.24, 0, 0.08, 0), color: C.gear }], hips);
  const torso = new THREE.Group(); hips.add(torso);
  mesh([
    { geo: limb(P3(0, 0.12, 0), P3(0, 0.46, 0), 0.17, 8), color: C.uni },           // chest
    { geo: bx(0.4, 0.34, 0.27, 0, 0.32, 0), color: C.vest },                         // plate carrier
    { geo: bx(0.1, 0.12, 0.06, -0.12, 0.25, -0.15), color: C.gear },                 // mag pouches
    { geo: bx(0.1, 0.12, 0.06, 0.0, 0.25, -0.15), color: C.gear },
    { geo: bx(0.1, 0.12, 0.06, 0.12, 0.25, -0.15), color: C.gear },
    { geo: bx(0.3, 0.34, 0.14, 0, 0.32, 0.19), color: C.gear },                      // backpack
    { geo: bx(0.12, 0.05, 0.12, 0.2, 0.47, 0), color: C.band },                      // shoulder patch
    ...(role === 'medic' ? [{ geo: bx(0.17, 0.05, 0.01, 0, 0.34, 0.265), color: 0xe8e6de }, { geo: bx(0.05, 0.17, 0.01, 0, 0.34, 0.266), color: 0xe8e6de }, { geo: bx(0.12, 0.05, 0.121, -0.2, 0.47, 0), color: 0xe8e6de }] : role === 'rocketeer' ? [{ geo: new THREE.CylinderGeometry(0.055, 0.055, 0.85, 8).rotateZ(0.5).translate(0, 0.42, 0.31), color: 0x4c5236 }] : role === 'gunner' ? [{ geo: bx(0.2, 0.16, 0.12, 0, 0.08, -0.2), color: C.gear }] : []),
  ], torso);
  const head = new THREE.Group(); head.position.y = 0.6; torso.add(head);
  const helm = new THREE.SphereGeometry(0.15, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.55); helm.scale(1, 0.9, 1.08); helm.translate(0, 0.07, 0.01);
  const face = new THREE.SphereGeometry(0.11, 8, 6); face.scale(0.92, 1.12, 1); face.translate(0, 0.02, -0.01);
  mesh([
    { geo: limb(P3(0, -0.12, 0), P3(0, -0.02, 0), 0.06), color: skin },
    { geo: face, color: skin },
    { geo: helm, color: C.helm },
    { geo: bx(0.24, 0.025, 0.26, 0, 0.07, 0.01), color: C.helm },                    // brim
    { geo: bx(0.16, 0.035, 0.02, 0, 0.11, -0.15), color: 0x1b1d20 },               // goggles on helmet
  ], head);
  // aim group: both arms + rifle, pivots at the shoulders and follows aim pitch
  const aim = new THREE.Group(); aim.position.set(0, 0.47, 0); torso.add(aim);
  const shR = P3(0.19, 0, 0.02), elR = P3(0.22, -0.2, -0.08), haR = P3(0.09, -0.09, -0.24);
  const shL = P3(-0.19, 0, 0.02), elL = P3(-0.17, -0.17, -0.28), haL = P3(0.05, -0.06, -0.5);
  mesh([
    { geo: limb(shR, elR, 0.055), color: C.uni }, { geo: limb(elR, haR, 0.05), color: C.uni },
    { geo: limb(shL, elL, 0.055), color: C.uni }, { geo: limb(elL, haL, 0.05), color: C.uni },
    { geo: new THREE.SphereGeometry(0.045, 6, 4).translate(haR.x, haR.y, haR.z), color: glove },
    { geo: new THREE.SphereGeometry(0.045, 6, 4).translate(haL.x, haL.y, haL.z), color: glove },
  ], aim);
  // rifle: stock in the right shoulder, barrel forward
  const rifle = new THREE.Group(); rifle.position.set(0.09, -0.05, 0); aim.add(rifle);
  mesh(role === 'gunner' ? [
    { geo: bx(0.075, 0.1, 0.42, 0, 0, -0.32), color: gun }, { geo: bx(0.05, 0.06, 0.26, 0, 0, -0.62), color: 0x3a3d36 }, { geo: bx(0.03, 0.03, 0.36, 0, 0.01, -0.9), color: gun }, { geo: bx(0.13, 0.15, 0.15, 0, -0.12, -0.36), color: 0x4d5338 }, { geo: bx(0.012, 0.18, 0.02, 0.05, -0.1, -0.85, 0.3), color: gun }, { geo: bx(0.012, 0.18, 0.02, -0.05, -0.1, -0.85, 0.3), color: gun }, { geo: bx(0.045, 0.1, 0.22, 0, -0.02, -0.06), color: 0x3a3d36 },
  ] : role === 'marksman' ? [
    { geo: bx(0.05, 0.075, 0.4, 0, 0, -0.32), color: 0x7a6b4c }, { geo: bx(0.045, 0.05, 0.3, 0, 0, -0.66), color: 0x7a6b4c }, { geo: bx(0.02, 0.02, 0.36, 0, 0.01, -0.96), color: gun }, { geo: bx(0.05, 0.055, 0.28, 0, 0.09, -0.34), color: 0x151515 }, { geo: bx(0.03, 0.08, 0.08, 0, -0.07, -0.36), color: gun }, { geo: bx(0.045, 0.1, 0.24, 0, -0.03, -0.06), color: 0x7a6b4c },
  ] : [
    { geo: bx(0.05, 0.08, 0.36, 0, 0, -0.32), color: gun },          // receiver
    { geo: bx(0.045, 0.055, 0.26, 0, 0.005, -0.6), color: 0x3a3d36 }, // handguard
    { geo: bx(0.02, 0.02, 0.2, 0, 0.01, -0.82), color: gun },         // barrel
    { geo: bx(0.035, 0.12, 0.06, 0, -0.1, -0.36, 0.25), color: gun }, // magazine
    { geo: bx(0.03, 0.09, 0.04, 0, -0.07, -0.2, -0.3), color: gun },  // grip
    { geo: bx(0.04, 0.08, 0.2, 0, -0.02, -0.06), color: 0x3a3d36 },   // stock
    { geo: bx(0.035, 0.04, 0.08, 0, 0.065, -0.34), color: 0x151515 }, // optic
  ], rifle);
  g.userData.muzzle = new THREE.Object3D(); g.userData.muzzle.position.set(0, 0.01, -0.93); rifle.add(g.userData.muzzle);
  // legs
  const legs = [];
  for (const sd of [1, -1]) {
    const leg = new THREE.Group(); leg.position.set(sd * 0.1, -0.02, 0); hips.add(leg);
    mesh([{ geo: limb(P3(0, 0, 0), P3(0, -0.44, 0), 0.085), color: C.uni2 }, { geo: bx(0.1, 0.12, 0.05, sd * 0.07, -0.22, 0, 0), color: C.gear }], leg);
    const shin = new THREE.Group(); shin.position.y = -0.44; leg.add(shin);
    mesh([
      { geo: limb(P3(0, 0, 0), P3(0, -0.4, 0), 0.07), color: C.uni2 },
      { geo: bx(0.11, 0.1, 0.06, 0, -0.02, -0.07), color: C.gear },   // knee pad
      { geo: bx(0.12, 0.1, 0.27, 0, -0.45, -0.04), color: boot },
    ], shin);
    legs.push({ leg, shin });
  }
  g.userData.parts = { hips, torso, head, aim, legs, rifle };
  g.userData.fall = Math.random() < 0.5 ? 'back' : Math.random() < 0.5 ? 'left' : 'right';
  return g;
}

// stride: phase (radians), amt 0..1 (walk→run), crouch 0..1, aimPitch radians (+ = up), ready: 1 = shouldered, 0 = low ready
// stride: where in the step (a heel lands at 0 and at pi), amt: speed / 5, side: which way he goes compared to where he looks (radians)
const THIGH = 0.44, SHIN = 0.49, LEG = THIGH + SHIN;
export function poseSoldier(s, stride, amt, crouch, aimPitch, dead = 0, ready = 1, prone = 0, side = 0) {
  const P = s.userData.parts, w = Math.min(1, amt * 2.4), run = Math.max(0, Math.min(1, (amt - 0.5) / 0.55)), A = w * (0.36 + run * 0.3) * (1 - crouch * 0.35), K = w * (0.85 + run * 0.75); let low = 0;
  for (let i = 0; i < 2; i++) {
    const f = stride + i * Math.PI, c = Math.cos(f), sn = Math.sin(f), up = Math.max(0, -Math.sin(f + 0.35)); // up: this leg is in the air, knee bent, coming forward
    const th = c * A + up * w * (0.16 + run * 0.34) + w * run * 0.06 + (i ? 0.12 : 1.4) * crouch * (1 - w * 0.55), kn = up ** 1.25 * K + Math.max(0, sn) * w * (0.13 + run * 0.16) + 0.04 + (i ? 1.62 : 1.42) * crouch * (1 - w * 0.55);
    P.legs[i].leg.rotation.x = th; P.legs[i].shin.rotation.x = -kn; low = Math.max(low, THIGH * Math.cos(th) + SHIN * Math.cos(th - kn));
  }
  const c1 = Math.cos(stride), s1 = Math.sin(stride), hop = run * 0.045 * Math.max(0, Math.cos(stride * 2 + 0.5)); // running: both feet off the ground for a moment
  P.hips.position.y = 0.95 - LEG + low + hop; P.hips.position.x = s1 * 0.022 * w * (1 - run * 0.5); // the standing foot carries him, so he rises and sinks by himself
  P.hips.rotation.y = c1 * 0.13 * w + side; P.hips.rotation.z = -s1 * 0.035 * w; P.hips.rotation.x = 0;
  const lean = amt * 0.1 + run * 0.1, tw = c1 * 0.05 * w; P.torso.rotation.x = -crouch * 0.2 - lean; P.torso.rotation.y = -c1 * 0.13 * w - side - tw; P.torso.rotation.z = s1 * 0.03 * w;
  const nod = Math.cos(stride * 2 + 0.9) * w * (0.012 + run * 0.022); P.aim.rotation.x = aimPitch * ready + (1 - ready) * (-0.55 + nod * 2) + crouch * 0.2 + lean + nod * ready * 0.4; P.aim.rotation.y = tw * ready; P.aim.rotation.z = (1 - ready) * s1 * 0.05 * w;
  P.head.rotation.x = aimPitch * 0.5 + crouch * 0.16 + lean * 0.85; P.head.rotation.y = tw; P.head.rotation.z = -s1 * 0.02 * w;
  if (s.userData.fell) resetFall(s);
  if (dead > 0) poseFall(s, dead / 2.5, { lie: 'back1', kind: 'stiff', T: 0.8 });
  else {
    s.rotation.x = 0; s.rotation.z = 0;
    if (prone > 0.01) { // flat on the belly, propped on the elbows, rifle forward
      const e = prone; s.rotation.order = 'YXZ'; s.rotation.x = -e * 1.5; P.aim.rotation.x += e * (1.28 - P.aim.rotation.x + aimPitch); P.head.rotation.x += e * 1.05; P.torso.rotation.x += e * 0.22; P.hips.position.y -= e * 0.05;
      const c = Math.sin(stride * 1.6) * 0.35 * Math.min(1, amt * 6) * e; P.hips.position.y += (0.95 - P.hips.position.y) * e; for (let i = 0; i < 2; i++) { const q = P.legs[i], g = (i ? -c : c); q.leg.rotation.x += (g * 0.4 - q.leg.rotation.x) * e; q.shin.rotation.x += (-0.06 - Math.max(0, g) * 0.8 - q.shin.rotation.x) * e; } P.legs[0].leg.rotation.z = e * 0.22; P.legs[1].leg.rotation.z = -e * 0.22;
    } else { P.legs[0].leg.rotation.z = P.legs[1].leg.rotation.z = 0; }
  }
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
