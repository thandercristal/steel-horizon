// How bodies react to being hit and how they fall. Works on the skeleton of both soldier models (hips, torso, head, aim, legs, rifle).
import * as THREE from 'three';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, ease = k => k * k * (3 - 2 * k);
// lying poses. hx/hz/hy: turn of the hips, t: torso, h: head [x, z], a: arms [x, y], l/r: right and left leg [thigh, shin, outwards], g: how the rifle lies
const LIE = {
  back1: { hx: 1.52, hz: 0.08, t: 0.03, h: [0.05, 0.5], a: [1.5, 0.35], l: [0.02, 0.05, 0.2], r: [0.55, 0.95, -0.1], g: [0.32, 0.5] },
  back2: { hx: 1.5, hz: -0.14, t: -0.06, h: [-0.1, -0.6], a: [-1.46, -0.25], l: [0.3, 0.55, 0.32], r: [0.04, 0.1, -0.22], g: [0.2, -0.35] },
  face1: { hx: -1.5, hz: 0.1, t: 0.05, h: [0.25, 0.75], a: [1.3, 0.3], l: [0.02, 0.1, 0.18], r: [0.12, 0.8, -0.3], g: [0.2, 0.5] },
  face2: { hx: -1.47, hz: -0.22, t: 0.1, h: [0.2, -0.8], a: [1.05, -0.4], l: [0.35, 0.9, 0.34], r: [-0.02, 0.06, -0.1], g: [0.15, -0.6] },
  side1: { hx: 0.12, hz: 1.48, t: -0.28, h: [-0.3, 0.2], a: [-0.35, 0.2], l: [0.75, 1.15, 0], r: [0.3, 0.7, 0], g: [0.25, 0.3] },
  side2: { hx: -0.1, hz: -1.48, t: -0.2, h: [-0.2, -0.25], a: [0.4, -0.2], l: [0.25, 0.5, 0], r: [0.85, 1.35, 0], g: [0.25, -0.3] } };
const lerp = (a, b, k) => a + (b - a) * k;

export function resetFall(s) { const P = s.userData.parts; P.hips.rotation.set(0, P.hips.rotation.y, 0); P.hips.position.x = P.hips.position.z = 0; P.hips.position.x = 0; P.torso.rotation.z = 0; P.head.rotation.z = P.head.rotation.y = 0; P.aim.rotation.y = P.aim.rotation.z = 0; P.legs[0].leg.rotation.y = P.legs[1].leg.rotation.y = 0; if (P.rifle) { P.rifle.position.set(0.09, -0.05, 0); P.rifle.rotation.set(0, 0, 0); } s.userData.fell = false; }

// pick a fall that fits the hit. lx, lz: where the bullet pushes him, in his own frame (x right, z back); v: his speed
export function chooseFall(part, lx, lz, v, blast) {
  const r = Math.random(), two = (a, b) => Math.random() < 0.5 ? a : b;
  if (blast) return { lie: lz > 0 ? two('back1', 'back2') : two('face1', 'face2'), kind: 'thrown', T: 0.62, sx: lx, sz: lz };
  if (part === 'head') return r < 0.6 ? { lie: two('side1', 'face2'), kind: 'drop', T: 0.72 } : { lie: lz > 0 ? 'back1' : 'face1', kind: 'stiff', T: 0.7 };
  if (part === 'legs') return { lie: lz > 0.4 ? two('side1', 'side2') : two('face1', 'face2'), kind: 'trip', T: 0.75 };
  if (v > 2.5) return { lie: two('face1', 'face2'), kind: 'trip', T: 0.7, slide: 1 }; // running men go down on their faces and slide
  if (Math.abs(lx) > 0.75) return { lie: lx > 0 ? 'side2' : 'side1', kind: 'spin', T: 0.85, sx: lx };
  if (lz > 0) return r < 0.55 ? { lie: two('back1', 'back2'), kind: 'stiff', T: 0.8 } : { lie: two('side1', 'side2'), kind: 'drop', T: 0.95 };
  return r < 0.6 ? { lie: two('face1', 'face2'), kind: 'stiff', T: 0.8 } : { lie: two('side1', 'side2'), kind: 'drop', T: 0.95 };
}

// t: seconds since he was hit; c0: how far he crouched then; slope: [forward tilt, sideways tilt] of the ground
export function poseFall(s, t, F, c0 = 0, slope = null, wound = 0) {
  const P = s.userData.parts, L = LIE[F.lie] || LIE.back1, k = clamp(t / F.T, 0, 1), g = k * k * (1.35 - 0.35 * k), e = ease(k); s.userData.fell = true;
  // the turn starts slow and speeds up like anything that topples; legs give way first when he just drops
  const drop = F.kind === 'drop' ? ease(clamp(t / (F.T * 0.5), 0, 1)) : F.kind === 'trip' ? ease(clamp(t / (F.T * 0.6), 0, 1)) * 0.7 : F.kind === 'spin' ? ease(k) * 0.6 : 0, turn = F.kind === 'drop' ? ease(clamp((t / F.T - 0.38) / 0.62, 0, 1)) : g;
  const stand = 0.95 - c0 * 0.36, knees = stand - drop * 0.42 * (1 - turn), low = 0.15, b = t > F.T ? Math.exp(-(t - F.T) * 9) * Math.abs(Math.sin((t - F.T) * 16)) * 0.05 : 0; // a small bounce when he lands
  P.hips.position.y = lerp(knees, low, Math.min(1, turn * 1.02)) + b + (F.kind === 'thrown' ? Math.sin(k * Math.PI) * 0.28 : 0); P.hips.position.z = Math.sin(turn * Math.PI / 2) * 0.3 * Math.sign(-L.hx || 1) * (Math.abs(L.hx) > 1 ? -1 : 0);
  P.hips.rotation.set(L.hx * turn, F.kind === 'spin' ? Math.sign(F.sx || 1) * -1.5 * e : 0, L.hz * turn);
  const wild = Math.sin(k * Math.PI) * (F.kind === 'thrown' ? 1 : F.kind === 'stiff' ? 0.45 : 0.25); // arms and legs fly about on the way down
  P.torso.rotation.set(lerp(-c0 * 0.28 - drop * 0.35 * (1 - turn), L.t, turn), wild * 0.3, wild * 0.12); P.head.rotation.set(lerp(F.kind === 'stiff' && L.hx > 0 ? -0.5 * wild : 0.4 * wild, L.h[0], turn), L.h[1] * turn * 0.4, L.h[1] * turn);
  P.aim.rotation.set(lerp(-0.2 + wild * 0.9, L.a[0], turn), L.a[1] * turn, 0);
  const leg = (i, l, sd) => { const q = P.legs[i]; q.leg.rotation.set(lerp(c0 * (i ? 0.12 : 1.4) + drop * (i ? 0.75 : 1.1) + wild * (i ? 0.5 : 0.1), l[0], turn), 0, l[2] * turn); q.shin.rotation.x = -lerp(c0 * (i ? 1.62 : 1.42) + drop * (i ? 1.9 : 1.6) + wild * 0.4, l[1] * (L.hx < -1 ? 0.3 : 1), turn); }; leg(0, L.l); leg(1, L.r);
  if (L.hx < -1) for (const i of [0, 1]) P.legs[i].leg.rotation.x = P.legs[i].leg.rotation.x * (1 - turn) - turn * 0.04;
  if (wound) { const w = Math.sin(wound * 2.1), q = Math.sin(wound * 0.9 + 1); P.aim.rotation.x = lerp(P.aim.rotation.x, -1.32 + w * 0.05, turn); if (L.hx > -1) { P.legs[1].leg.rotation.x += turn * (0.35 - q * 0.18); P.legs[1].shin.rotation.x -= turn * (0.5 - q * 0.2); } P.head.rotation.x += turn * w * 0.1; P.torso.rotation.x -= turn * (0.12 + w * 0.03); }
  else if (P.rifle && wound === 0) { P.rifle.position.set(0.09 + L.g[0] * turn, -0.05, -0.1 * turn); P.rifle.rotation.set(0, L.g[1] * turn, 0.9 * turn); } // the rifle slips out of his hands
  if (slope) { s.rotation.x = slope[0] * turn; s.rotation.z = slope[1] * turn; }
}

// a hit he survives: the body jerks the way the bullet pushes. f: 1 → 0
export function flinch(s, f, lx, lz, part) {
  const P = s.userData.parts, w = f * f * Math.sin(Math.min(1, (1 - f) * 7 + 0.25) * 1.57); if (part === 'legs') { P.hips.position.y -= w * 0.17; P.legs[lx > 0 ? 1 : 0].shin.rotation.x -= w * 0.9; P.legs[lx > 0 ? 1 : 0].leg.rotation.x += w * 0.5; P.torso.rotation.x -= w * 0.3; P.torso.rotation.z -= w * 0.15 * Math.sign(lx || 1); return; }
  P.torso.rotation.x += lz * 0.42 * w; P.torso.rotation.z -= lx * 0.4 * w; P.torso.rotation.y += (lx > 0 ? -1 : 1) * 0.4 * w * (0.4 + Math.abs(lx)); P.aim.rotation.x -= 0.45 * w; P.head.rotation.x += (lz > 0 ? -0.35 : 0.3) * w; P.hips.position.y -= 0.06 * w; P.hips.position.x += lx * 0.07 * w; P.hips.position.z += lz * 0.09 * w;
}
