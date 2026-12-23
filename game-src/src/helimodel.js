// The Sea Stallion (Yas'ur) with a cabin you really sit in, and the attack helicopter (Peten). Nose to -z, wheels at y = 0.
// userData: rotor, tail (turning), ramp (0 shut, 1 down: rotate by userData.setRamp), gun, mz, inside (only drawn close by)
import * as THREE from 'three';
import { merge, paint, bx, cyl, cb, rod } from './vehmodels.js';
import { ball } from './soldiermodel.js';
import { roundel } from './marks.js';
const PI = Math.PI, q = (geo, color) => ({ geo, color }), p = (geo, color) => ({ geo, color, cam: 1 }), both = f => [-1, 1].flatMap(f);
const SAND = 0x8d8469, DK = 0x5f5a45, BLACK = 0x17191a, GLASS = 0x1b2a33, STEEL = 0x3c4145, FLOOR = 0x4c5052, WALL = 0x7d8575, SEAT = 0x6e4a32;
// a skin of rings [z, half width, bottom, top], open at both ends unless closed. sq: how square it is
function skin(R, n = 22, sq = 0.72, front = true, back = false) {
  const P = [], I = [], pw = (v, k) => Math.sign(v) * Math.abs(v) ** k; for (const [z, w, y0, y1] of R) for (let i = 0; i < n; i++) { const a = i / n * PI * 2; P.push(pw(Math.sin(a), sq) * w, (y0 + y1) / 2 - pw(Math.cos(a), sq) * (y1 - y0) / 2, z); }
  for (let r = 0; r < R.length - 1; r++) for (let i = 0; i < n; i++) { const a = r * n + i, b = r * n + (i + 1) % n, c = a + n, d = b + n; I.push(a, b, d, a, d, c); }
  for (const [on, r, f] of [[front, 0, true], [back, R.length - 1, false]]) if (on) { const c = P.length / 3; P.push(0, (R[r][2] + R[r][3]) / 2, R[r][0]); for (let i = 0; i < n; i++) { const a = r * n + i, b = r * n + (i + 1) % n; f ? I.push(b, a, c) : I.push(a, b, c); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setIndex(I); const o = g.toNonIndexed(); o.computeVertexNormals(); return o;
}
const wheel = (x, z, r, w) => [q(cyl(r, w, x, r, z, 'x', 16), 0x1f1d1a), q(cyl(r * 0.5, w + 0.02, x, r, z, 'x', 12), STEEL)];
export const CABIN = { floor: 1.12, seats: both(s => [-3.1, -2.3, -1.5, -0.7, 0.1, 0.9, 1.7, 2.5].map(z => [s * 0.82, z])), me: [0.66, 2.4, 2.02], floorEye: 2.72, mine: [14, 15], door: [0, 8.6] };

let T1 = null, T2 = null;
function yasur() {
  const out = [], inn = [], F = CABIN.floor;
  // body: nose, cockpit, long cabin. The roof hump with the engines sits on top
  out.push(p(skin([[-8.6, 0.12, 1.5, 1.8], [-8.35, 0.62, 1.12, 2.25], [-7.6, 1.02, 0.92, 2.62], [-6.6, 1.24, 0.84, 3.12], [-5.6, 1.33, 0.8, 3.3], [-4, 1.36, 0.8, 3.34], [5.2, 1.36, 0.8, 3.34]]), SAND));
  out.push(p(skin([[5.2, 1.36, 2.95, 3.36], [6.6, 1.2, 2.95, 3.5], [8.2, 0.88, 2.75, 3.6], [10, 0.5, 2.8, 3.62], [12.2, 0.3, 3.05, 3.66]], 18, 0.8, true, true), SAND)); // tail boom above the ramp
  for (const s of [-1, 1]) { const g = new THREE.BufferGeometry(), v = [[1.34, 0.95, 5.2], [1.34, 3.1, 5.2], [1.2, 3.1, 6.6], [0.88, 2.95, 8.0], [1.34, 0.95, 5.2], [0.88, 2.95, 8.0], [1.1, 1.75, 6.7]].map(a => [a[0] * s, a[1], a[2]]), t = [[0, 1, 2], [0, 2, 3], [0, 3, 6]]; const P = []; for (const k of t) for (const w of [k, [k[0], k[2], k[1]]]) for (const i of w) P.push(...v[i]); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.computeVertexNormals(); out.push(q(g, SAND)); }
  out.push(p(skin([[-4.6, 0.3, 3.2, 3.5], [-3.6, 0.72, 3.15, 3.98], [-1, 0.82, 3.15, 4.2], [1.6, 0.76, 3.15, 4.12], [4.4, 0.4, 3.2, 3.7], [6.2, 0.2, 3.3, 3.55]], 18, 0.75, true, true), SAND));
  out.push(...both(s => [p(skin([[-4.1, 0.34, 3.05, 3.75], [-3.6, 0.4, 2.98, 3.8], [-1.2, 0.4, 2.98, 3.8], [-0.5, 0.3, 3.08, 3.72]], 14, 0.9, true, true).translate(s * 1.28, 0, 0), SAND), q(cyl(0.29, 0.1, s * 1.28, 3.4, -4.12, 'z', 14), BLACK), q(cyl(0.27, 0.3, s * 1.32, 3.4, -0.4, 'z', 14), 0x2b2622), // engines
    p(skin([[-2.2, 0.1, 1.05, 1.5], [-1.6, 0.42, 0.72, 1.62], [2.2, 0.46, 0.7, 1.66], [3.9, 0.16, 0.9, 1.5]], 14, 0.85, true, true).translate(s * 1.62, 0, 0), SAND), q(cyl(0.33, 2.6, s * 2.25, 1.3, 0.1, 'z', 14), DK), q(ball(0.33, s * 2.25, 1.3, -1.2, 1, 1, 1.4, 12, 8), DK), // sponsons and tanks
    ...wheel(s * 1.95, 2.5, 0.4, 0.26), ...wheel(s * 0.28, -6.2, 0.33, 0.2), q(rod([s * 1.7, 1.1, 2.4], [s * 1.95, 0.42, 2.5], 0.07), STEEL), ...roundel(s * 1.375, 2.35, 3.9, 'x', s, 0.46)]));
  // cockpit glass
  out.push(q(skin([[-8.05, 0.87, 2.02, 2.52], [-7.6, 1.035, 1.95, 2.64], [-6.7, 1.235, 1.95, 3.1]], 22, 0.72, false), GLASS)); out.push(...both(s => [q(bx(0.05, 0.75, 0.07, s * 1.13, 2.42, -7.1), SAND), q(rod([s * 0.35, 1.98, -8.1], [s * 0.4, 2.95, -7.0], 0.03), SAND)]));
  // tail fin leaning left, stabiliser, windows outside, probe, antennas
  { const g = new THREE.BoxGeometry(0.24, 3.4, 1.25); g.translate(0, 1.7, 0); g.rotateX(0.42); g.rotateZ(0.32); g.translate(0, 3.2, 11.5); out.push(p(g, SAND)); const h = new THREE.BoxGeometry(3.4, 0.12, 0.95); h.translate(1.75, 0, 0); h.rotateZ(0.05); h.translate(-0.8, 6.0, 12.6); out.push(p(h, SAND)); } out.push(q(cyl(0.05, 3.2, 0.95, 1.5, -9.3, 'z', 8), STEEL), q(cyl(0.09, 0.3, 0.95, 1.5, -10.9, 'z', 10), STEEL));
  for (const z of [-2.7, -1.1, 0.5, 2.1]) out.push(...both(s => { const g = new THREE.CircleGeometry(0.24, 16); g.rotateY(s * PI / 2); g.translate(s * 1.375, 2.35, z); return [q(g, GLASS)]; })); out.push(q(cb(0.5, 0.14, 0.5, 0, 0.78, -4.4, 0.04), DK), q(cyl(0.34, 0.12, 0, 0.76, 0.2, 'y', 14), STEEL)); // belly light, hook
  // inside: floor with rollers, walls with ribs and round windows, benches of red netting, pipes under the roof, wall to the cockpit with a door
  inn.push(q(bx(2.42, 0.08, 9.6, 0, F - 0.04, 0.4), FLOOR)); for (const x of [-0.45, 0.45]) inn.push(q(bx(0.1, 0.03, 9.4, x, F + 0.012, 0.4), 0x33373a)); const W = (y0, y1, z0, z1) => both(s => [q(bx(0.05, y1 - y0, z1 - z0, s * 1.24, (y0 + y1) / 2, (z0 + z1) / 2), WALL)]); inn.push(...W(F, 2.1, -4.4, 5.2), ...W(2.6, 3.15, -4.4, 5.2)); { let z = -4.4; for (const c of [-2.7, -1.1, 0.5, 2.1]) { inn.push(...W(2.1, 2.6, z, c - 0.24)); z = c + 0.24; } inn.push(...W(2.1, 2.6, z, 5.2)); }
  inn.push(q(bx(2.4, 0.05, 9.6, 0, 3.13, 0.4), 0x6b7365)); for (let z = -4; z <= 5; z += 0.9) { inn.push(q(bx(2.36, 0.07, 0.06, 0, 3.07, z), 0x586052)); inn.push(...both(s => [q(bx(0.06, 2, 0.06, s * 1.19, 2.1, z), 0x586052)])); } for (const [x, r, c] of [[-0.5, 0.045, 0x8c8f88], [-0.36, 0.03, 0x6d3b2c], [0.42, 0.055, 0x4b5450], [0.6, 0.025, 0x9a8c50]]) inn.push(q(cyl(r, 9.2, x, 2.99, 0.4, 'z', 8), c));
  inn.push(...both(s => { const L = [q(bx(0.44, 0.04, 7.0, s * 0.96, F + 0.42, -0.3), SEAT), q(bx(0.03, 0.62, 7.0, s * 1.17, F + 0.8, -0.3), 0x5b3a28)]; for (let z = -3.6; z <= 3; z += 0.8) L.push(q(bx(0.03, 0.42, 0.03, s * 0.76, F + 0.21, z), STEEL), q(bx(0.02, 0.62, 0.05, s * 1.15, F + 0.8, z), 0x8f7a55)); return L; }));
  inn.push(...both(s => [q(bx(0.72, 2.05, 0.06, s * 0.88, 2.1, -4.4), WALL)]), q(bx(1.06, 0.4, 0.06, 0, 2.95, -4.4), WALL), q(bx(0.9, 0.6, 0.3, 0, 1.5, -6.7), BLACK), q(bx(0.7, 0.18, 0.05, 0, 1.75, -6.53), 0x2c5a48), ...both(s => [q(bx(0.42, 0.9, 0.12, s * 0.52, 1.7, -5.5), 0x33372f), q(ball(0.15, s * 0.52, 2.35, -5.6), 0x4c5039)]));
  inn.push(q(bx(0.36, 0.05, 0.14, 0, 3.06, 1.6), 0xff5a3a), q(bx(0.36, 0.05, 0.14, 0, 3.06, -1.8), 0xff5a3a)); // the red lamps
  // the ramp, hinged at the edge of the floor
  const R = [q(bx(2.3, 0.09, 2.9, 0, 0, 1.45), FLOOR), q(bx(2.3, 0.03, 2.86, 0, -0.06, 1.45), SAND), ...both(s => [q(bx(0.07, 0.16, 2.9, s * 1.12, 0.07, 1.45), DK)])]; for (let i = 0; i < 8; i++) R.push(q(bx(1.9, 0.03, 0.05, 0, 0.06, 0.3 + i * 0.34), 0x33373a));
  // rotor: hub and six drooping blades; tail rotor with four
  const H = [q(cyl(0.42, 0.42, 0, 0, 0, 'y', 14), STEEL), q(cyl(0.16, 0.9, 0, -0.4, 0, 'y', 10), STEEL)]; for (let i = 0; i < 6; i++) { const g = new THREE.BoxGeometry(0.62, 0.05, 10.2, 1, 1, 5), P = g.attributes.position; for (let k = 0; k < P.count; k++) { const z = P.getZ(k) + 5.9; P.setZ(k, z); P.setY(k, P.getY(k) + 0.12 - z * z * 0.0035); } g.rotateY(i / 6 * PI * 2); H.push(q(g, 0x24272a)); const a = cyl(0.09, 1.2, 0, 0, 0.7, 'z', 8); a.rotateY(i / 6 * PI * 2); H.push(q(a, STEEL)); }
  const L = [q(cyl(0.16, 0.3, 0, 0, 0, 'x', 10), STEEL)]; for (let i = 0; i < 4; i++) { const g = bx(0.04, 2.25, 0.26, 0, 1.15, 0); g.rotateX(i / 4 * PI * 2); L.push(q(g, 0x24272a)); }
  return { body: merge(out), inside: merge(inn), ramp: merge(R), rotor: merge(H), tail: merge(L), at: [0, 4.75, -0.6], tAt: [-1.55, 6.0, 12.75], disc: 11, rampAt: [0, F, 5.2] };
}
function peten() {
  const A = 0x7c7a60, l = []; // thin body, two seats behind each other, stub wings with rockets, nose full of sensors
  l.push(p(skin([[-5.6, 0.2, 1.1, 1.55], [-5.1, 0.46, 0.95, 1.85], [-4, 0.52, 0.9, 2.05], [-2.6, 0.56, 0.88, 2.5], [-0.6, 0.62, 0.9, 2.75], [1.4, 0.55, 1.05, 2.7], [3.4, 0.34, 1.6, 2.5], [7.6, 0.2, 2.0, 2.45], [8.4, 0.12, 2.05, 2.4]], 16, 0.8, true, true), A)); l.push(q(skin([[-4.3, 0.3, 1.9, 2.2], [-3.7, 0.44, 1.8, 2.52], [-2.9, 0.46, 1.8, 2.62], [-2.2, 0.47, 1.9, 2.98], [-1.2, 0.44, 2.0, 3.0], [-0.7, 0.3, 2.3, 2.85]], 12, 0.95, true, true), GLASS));
  l.push(...both(s => [p(skin([[-1.3, 0.3, 1.95, 2.65], [1.5, 0.3, 1.95, 2.65], [2.1, 0.2, 2.05, 2.55]], 12, 0.9, true, true).translate(s * 0.82, 0, 0), A), q(cyl(0.22, 0.06, s * 0.82, 2.3, -1.3, 'z', 12), BLACK), p(bx(1.9, 0.14, 0.75, s * 1.5, 1.62, -0.35), A), q(cyl(0.24, 1.5, s * 1.55, 1.3, -0.45, 'z', 14), DK), q(cyl(0.2, 0.03, s * 1.55, 1.3, -1.21, 'z', 12), BLACK), ...[0, 1].flatMap(i => [0, 1].map(j => q(cyl(0.08, 1.55, s * (2.2 + i * 0.2), 1.42 - j * 0.2, -0.4, 'z', 8), 0x3a3d30))), ...wheel(s * 0.95, -2.5, 0.32, 0.2), q(rod([s * 0.5, 1.15, -2.1], [s * 0.95, 0.35, -2.5], 0.06), STEEL), ...roundel(s * 0.36, 2.1, 3.9, 'x', s, 0.2)]), ...wheel(0, 7.9, 0.2, 0.14), q(rod([0, 2.1, 7.6], [0, 0.25, 7.9], 0.05), STEEL));
  { const g = new THREE.BoxGeometry(0.16, 1.9, 0.75); g.translate(0, 0.95, 0); g.rotateX(0.4); g.translate(0, 2.2, 7.9); l.push(p(g, A)); } l.push(p(bx(2.7, 0.09, 0.62, 0, 2.05, 8.3), A), q(cyl(0.3, 0.44, 0, 1.12, -5.3, 'y', 14), BLACK), q(cyl(0.2, 0.3, 0, 1.7, -5.35, 'y', 12), STEEL), q(cyl(0.12, 0.9, 0, 3.05, -0.4, 'y', 10), STEEL));
  const G = [q(cb(0.22, 0.24, 0.5, 0, 0, 0, 0.03), STEEL), q(cyl(0.04, 1.4, 0, -0.02, -0.85, 'z', 10), BLACK), q(cyl(0.06, 0.18, 0, -0.02, -1.5, 'z', 10), BLACK)], H = [q(cyl(0.26, 0.24, 0, 0, 0, 'y', 12), STEEL)]; for (let i = 0; i < 4; i++) { const g = new THREE.BoxGeometry(0.5, 0.045, 6.6); g.translate(0, 0, 3.6); g.rotateY(i / 4 * PI * 2); H.push(q(g, 0x24272a)); }
  const L = [q(cyl(0.1, 0.2, 0, 0, 0, 'x', 8), STEEL)]; for (const a of [0, 0.95, PI, PI + 0.95]) { const g = bx(0.03, 1.3, 0.2, 0, 0.68, 0); g.rotateX(a); L.push(q(g, 0x24272a)); }
  return { body: merge(l), gun: merge(G), rotor: merge(H), tail: merge(L), at: [0, 3.55, -0.4], tAt: [-0.3, 3.6, 8.4], disc: 7, gAt: [0, 0.82, -3.7] };
}
export function heliModel(kind) {
  const big = kind === 'yasur', T = big ? T1 || (T1 = yasur()) : T2 || (T2 = peten()), mat = paint(big ? 0x7b7259 : 0x6f6d55, big ? 0x999073 : 0x86836a, 0x8a7c5c, 0, 0.55, 0.5), g = new THREE.Group(), mk = (geo, at, m = mat) => { const o = new THREE.Mesh(geo, m); if (at) o.position.set(...at); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const D = g.userData = { body: mk(T.body), rotor: mk(T.rotor, T.at), tail: mk(T.tail, T.tAt), disc: null }; if (big) { const im = new THREE.MeshLambertMaterial({ vertexColors: true, color: 0x9a9a9a, emissive: 0x0a0404 }); D.inside = mk(T.inside, null, im); D.ramp = mk(T.ramp, T.rampAt, im); D.setRamp = k => { D.ramp.rotation.x = 0.95 * (k < 1 ? -(1 - k) : 0) + 0.38 * k; }; D.setRamp(0); D.inside.renderOrder = -3; D.ramp.renderOrder = -2; /* drawn first: whatever is behind the walls is then skipped */ } else { D.gun = mk(T.gun, T.gAt); D.mz = new THREE.Object3D(); D.mz.position.z = -1.7; D.gun.add(D.mz); }
  D.disc = new THREE.Mesh(new THREE.RingGeometry(T.disc * 0.12, T.disc, 40, 1).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: 0x20242a, transparent: true, opacity: 0.17, depthWrite: false, side: THREE.DoubleSide })); D.disc.position.set(T.at[0], T.at[1] + 0.05, T.at[2]); g.add(D.disc); return g;
}
