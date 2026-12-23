// Models of the ground vehicles. Forward is -z, x is right, y is up, ground at 0.
// Built from side profiles with real wheel arches, sloped cabins and bolted-on parts; the paint shader adds camouflage patches, dust low down and worn edges.
import * as THREE from 'three';
import { detailTexture, cluster } from './build.js';
import { chevron } from './marks.js';

const PI = Math.PI;
export const bx = (w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz); g.translate(x, y, z); return g; };
export const cyl = (r, l, x, y, z, ax = 'x', n = 14, r2 = r) => { const g = new THREE.CylinderGeometry(r2, r, l, n); if (ax === 'x') g.rotateZ(PI / 2); else if (ax === 'z') g.rotateX(-PI / 2); g.translate(x, y, z); return g; };
// box with chamfered edges along its length (z)
export const cb = (w, h, d, x, y, z, c = 0.04, rx = 0) => { const a = w / 2, b = h / 2, s = new THREE.Shape([[-a + c, -b], [a - c, -b], [a, -b + c], [a, b - c], [a - c, b], [-a + c, b], [-a, b - c], [-a, -b + c]].map(p => new THREE.Vector2(...p))), g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * c, bevelEnabled: true, bevelThickness: c, bevelSize: 0, bevelSegments: 1 }); g.translate(0, 0, -(d - 2 * c) / 2); if (rx) g.rotateX(rx); g.translate(x, y, z); return g; };
// side profile: points as [forward, up], pulled across the width; arches = [forward, up, radius] cut into the lower edge (which must be the first line, going forward)
const side = (pts, w, x = 0, arches = [], y0 = 0) => {
  const s = new THREE.Shape(); s.moveTo(pts[0][0], pts[0][1]); for (const [f, u, r] of arches) { const h = Math.sqrt(Math.max(0, r * r - (y0 - u) ** 2)); s.lineTo(f - h, y0); s.absarc(f, u, r, PI + Math.asin((u - y0) / r) * 1, -Math.asin((u - y0) / r) * 1, true); } for (let i = 1; i < pts.length; i++) s.lineTo(...pts[i]);
  const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 9 }); g.translate(0, 0, -w / 2); g.rotateY(PI / 2); g.translate(x, 0, 0); return g;
};
// four-sided block with a different top and bottom: [x half, z front, z back] at y0 and y1
const taper = (b, t, y0, y1) => {
  const P = [[-b[0], y0, b[1]], [b[0], y0, b[1]], [b[0], y0, b[2]], [-b[0], y0, b[2]], [-t[0], y1, t[1]], [t[0], y1, t[1]], [t[0], y1, t[2]], [-t[0], y1, t[2]]], q = (a, b, c, d) => [P[a], P[b], P[c], P[a], P[c], P[d]], v = [...q(1, 0, 4, 5), ...q(2, 1, 5, 6), ...q(3, 2, 6, 7), ...q(0, 3, 7, 4), ...q(4, 7, 6, 5), ...q(0, 1, 2, 3)];
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(v.flat()), 3)); g.computeVertexNormals(); return g;
};
export const rod = (a, b, r) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), 6); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2); return g; };
// a flat pane on a surface: four corners, a hair in front of it
const pane = (a, b, c, d, off = 0.012) => { const A = new THREE.Vector3(...a), n = new THREE.Vector3(...b).sub(A).cross(new THREE.Vector3(...d).sub(A)).normalize().multiplyScalar(off), P = [a, b, c, a, c, d].flatMap(p => [p[0] + n.x, p[1] + n.y, p[2] + n.z]), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.computeVertexNormals(); return g; };
const lerp = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
// part of a quad surface between fractions u0..u1 across and v0..v1 up. q = [bottom left, bottom right, top right, top left] seen from outside
const patch = (q, u0, u1, v0, v1, off) => { const at = (u, v) => lerp(lerp(q[0], q[1], u), lerp(q[3], q[2], u), v); return pane(at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1), off); };
const mirror = f => [-1, 1].flatMap(f);

// parts: {geo, color, cam} cam 1 = painted with camouflage
export function merge(list) {
  const L = list.map(p => ({ g: p.geo.index ? p.geo.toNonIndexed() : p.geo, c: new THREE.Color(p.color), k: p.cam ? 1 : 0 })); let n = 0; for (const p of L) n += p.g.attributes.position.count; const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3), K = new Float32Array(n); let o = 0;
  for (const { g, c, k } of L) { if (!g.attributes.normal) g.computeVertexNormals(); const m = g.attributes.position.count; P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); for (let i = 0; i < m; i++) { C[(o + i) * 3] = c.r; C[(o + i) * 3 + 1] = c.g; C[(o + i) * 3 + 2] = c.b; K[o + i] = k; } o += m; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('cam', new THREE.BufferAttribute(K, 1)); return g;
}
export function paint(second, third, dust, y = 0, scale = 1, dusty = 1, shiny = null) {
  const m = shiny ? new THREE.MeshPhongMaterial(Object.assign({ vertexColors: true }, shiny)) : new THREE.MeshLambertMaterial({ vertexColors: true }), hex = c => { const q = new THREE.Color(c); return `vec3(${q.r.toFixed(4)},${q.g.toFixed(4)},${q.b.toFixed(4)})`; };
  m.onBeforeCompile = s => {
    s.uniforms.dtx = { value: detailTexture() };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float cam; varying float vCam; varying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvCam = cam; vO = position + vec3(0.0, ' + y.toFixed(2) + ', 0.0);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying float vCam; varying vec3 vO; uniform sampler2D dtx; float n3(vec3 p){ return clamp((texture2D(dtx, (p.yz + p.x * vec2(0.63, 0.41)) * 0.0625).r - 0.5) * 1.75 + 0.5, 0.0, 1.0); }`).replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 vS = vO * ${scale.toFixed(2)}; float g = n3(vS * 17.0);
        if (vCam > 0.5) { float a = n3(vS * vec3(1.5, 1.7, 1.05) + 3.1) + 0.28 * n3(vS * 4.3), b = n3(vS * vec3(1.3, 1.6, 0.95) + 11.7) + 0.28 * n3(vS * 4.1 + 5.0); diffuseColor.rgb = mix(diffuseColor.rgb, ${hex(second)} * (0.55 + 0.45 * length(diffuseColor.rgb) / ${(new THREE.Color(second).r + new THREE.Color(second).g + new THREE.Color(second).b).toFixed(3)} * 1.7), smoothstep(0.70, 0.735, a)); diffuseColor.rgb = mix(diffuseColor.rgb, ${hex(third)}, smoothstep(0.80, 0.83, b) * 0.9); }
        diffuseColor.rgb *= 0.9 + 0.2 * g; float d = smoothstep(1.25, 0.25, vO.y + 0.35 * n3(vO * 3.0)); diffuseColor.rgb = mix(diffuseColor.rgb, ${hex(dust)}, d * ${(0.5 * dusty).toFixed(2)}); }`);
  };
  m.customProgramCacheKey = () => (shiny ? 'gun' : 'veh') + [second, third, dust, y, scale, dusty]; return m;
}

// charred metal: soot, patches of rust, and embers that glow in the cracks while it is hot. Returns a new one per wreck; .heat 1..0
export function burntMaterial() {
  const m = new THREE.MeshStandardMaterial({ roughness: 0.96, metalness: 0.1, color: 0xffffff }), u = m.heat = { value: 1 };
  m.onBeforeCompile = s => {
    s.uniforms.uHeat = u; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform float uHeat; varying vec3 vO; float h3(vec3 p){ return fract(sin(dot(p, vec3(12.989, 78.233, 37.719))) * 43758.5453); }
      float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float na = n3(vO * 2.3) + 0.5 * n3(vO * 6.1), nb = n3(vO * 13.0); diffuseColor.rgb = mix(vec3(0.018, 0.017, 0.016), vec3(0.055, 0.05, 0.046), nb); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.055, 0.025), smoothstep(0.82, 1.1, na) * 0.75);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { float c = abs(n3(vO * 3.7 + 4.0) - 0.5) * 2.0, e = smoothstep(0.075, 0.0, c) * smoothstep(0.62, 0.9, n3(vO * 1.3 + 9.0) + uHeat * 0.2) + smoothstep(1.12, 1.4, na + uHeat * 0.06) * 0.4; totalEmissiveRadiance += vec3(0.85, 0.16, 0.018) * e * uHeat; }`);
  };
  m.customProgramCacheKey = () => 'burnt'; return m;
}
const COL = [{ a: 0x7a7860, a2: 0x6c6a54, d: 0x4b4a3c, cam2: 0x6f6d57, cam3: 0x837f66, dust: 0xa1906c, cloth: 0x6f6a4c, band: 0xf0f0ec, own: true } /* the sand grey of the Israeli army, one colour with dust on it */, { a: 0xa8946a, a2: 0x968259, d: 0x6c5e42, cam2: 0x7c6440, cam3: 0xbcab82, dust: 0xb09c74, cloth: 0x7d7350, band: 0xc0302a }];
const RUB = 0x27241f, MET = 0x2e3134, GLS = 0x18242b, LAMP = 0xe6e0c4, RED = 0x7c1f18;
function wheel(r, w, C) { // tyre with shoulder, tread blocks, rim with bolts
  const l = [{ geo: cyl(r, w * 0.72, 0, 0, 0, 'x', 22), color: RUB }, { geo: cyl(r * 0.94, w, 0, 0, 0, 'x', 22), color: RUB }]; for (let i = 0; i < 22; i++) { const a = i / 22 * PI * 2; for (const s of [-1, 1]) { const g = new THREE.BoxGeometry(w * 0.44, 0.03, r * 0.15); g.translate(s * w * 0.25, r + 0.004, 0); g.rotateX(a + (s > 0 ? 0.14 : 0)); l.push({ geo: g, color: 0x1f1d19 }); } }
  for (const s of [-1, 1]) { l.push({ geo: cyl(r * 0.6, 0.03, s * w * 0.49, 0, 0, 'x', 18), color: C.d }, { geo: cyl(r * 0.44, 0.035, s * w * 0.5, 0, 0, 'x', 14), color: C.a2 }, { geo: cyl(r * 0.18, 0.1, s * w * 0.52, 0, 0, 'x', 10), color: C.d }); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; l.push({ geo: cyl(0.018, 0.02, s * w * 0.52, Math.cos(a) * r * 0.33, Math.sin(a) * r * 0.33, 'x', 6), color: MET }); } } return merge(l);
}
const man = (x, y, z, C) => [{ geo: cb(0.42, 0.42, 0.27, x, y + 0.16, z, 0.07), color: C.d }, { geo: cb(0.36, 0.24, 0.1, x, y + 0.18, z - 0.16, 0.03), color: C.cloth }, { geo: cyl(0.06, 0.12, x, y + 0.42, z, 'y', 8), color: 0xa87c5c }, { geo: new THREE.SphereGeometry(0.115, 12, 9).translate(x, y + 0.53, z), color: 0xb88b6a }, { geo: new THREE.SphereGeometry(0.15, 14, 8, 0, 6.3, 0, 1.75).scale(1, 0.95, 1.12).translate(x, y + 0.56, z + 0.01), color: C.cloth }, { geo: bx(0.2, 0.06, 0.05, x, y + 0.56, z - 0.13), color: 0x15181a }, ...mirror(s => [{ geo: cyl(0.055, 0.34, x + s * 0.21, y + 0.2, z - 0.17, 'z', 8), color: C.d }, { geo: new THREE.SphereGeometry(0.05, 8, 6).translate(x + s * 0.13, y + 0.19, z - 0.36), color: 0x2b2824 }])];

function humvee(C) {
  const zf = -1.62, zr = 1.66, R = 0.48, A = 0.57, p = (geo) => ({ geo, color: C.a, cam: 1 }), q = (geo, color) => ({ geo, color }), l = [];
  // lower body with arches, then hood, cabin and sloping back
  l.push(p(side([[-2.28, 0.56], [2.12, 0.56], [2.3, 0.78], [2.3, 1.02], [-2.36, 1.1], [-2.36, 0.8]], 2.26, 0, [[-zr, R, A], [-zf, R, A]], 0.56)));
  l.push(p(taper([1.08, -2.26, -0.74], [1.0, -2.18, -0.74], 1.02, 1.19)), p(side([[0.72, 1.18], [2.17, 1.18], [2.1, 1.22], [0.72, 1.29]], 1.66)));
  const cb0 = [1.08, -0.8, 1.42], ct = [0.96, -0.46, 1.34]; l.push(p(taper(cb0, ct, 1.05, 1.76)), p(taper([1.08, 1.4, 2.36], [0.96, 1.32, 1.56], 1.05, 1.74)), p(cb(1.94, 0.06, 1.86, 0, 1.775, 0.45, 0.02)));
  // flares over the wheels
  for (const z of [zf, zr]) l.push(...mirror(s => { const g = new THREE.TorusGeometry(A + 0.02, 0.045, 5, 14, PI); g.rotateY(PI / 2); g.translate(s * 1.13, R, z); return [q(g, C.a2), q(bx(0.16, 0.04, A * 1.5, s * 1.11, R + A - 0.0, z), C.a2)]; }));
  // windshield: two panes in a frame
  const F = [[-1.08, 1.05, -0.8], [1.08, 1.05, -0.8], [0.96, 1.76, -0.46], [-0.96, 1.76, -0.46]], W = [F[1], F[0], F[3], F[2]]; for (const [a, b] of [[0.07, 0.48], [0.52, 0.93]]) l.push(q(patch(W, a, b, 0.36, 0.9, 0.012), GLS)); l.push(q(patch(W, 0.485, 0.515, 0.3, 0.94, 0.03), C.d), q(patch(W, 0.2, 0.44, 0.38, 0.41, 0.04), MET), q(patch(W, 0.6, 0.84, 0.38, 0.41, 0.04), MET));
  // side: two doors with X pressing, windows, handles
  l.push(...mirror(s => { const S = s > 0 ? [[1.08, 1.05, 1.42], [1.08, 1.05, -0.8], [0.96, 1.76, -0.46], [0.96, 1.76, 1.34]] : [[-1.08, 1.05, -0.8], [-1.08, 1.05, 1.42], [-0.96, 1.76, 1.34], [-0.96, 1.76, -0.46]], f = u => s > 0 ? 1 - u : u, pt = (a, b, c, d, o) => patch(S, Math.min(f(a), f(b)), Math.max(f(a), f(b)), c, d, o), o = [];
    for (const [a, b] of [[0.13, 0.5], [0.54, 0.93]]) { o.push(q(pt(a, b, 0.02, 0.95, 0.012), C.a2), q(pt(a + 0.012, b - 0.012, 0.04, 0.93, 0.02), C.a), q(pt(a + 0.05, b - 0.05, 0.46, 0.86, 0.03), GLS), q(pt(a + 0.035, b - 0.035, 0.42, 0.45, 0.034), C.d), q(pt(b - 0.09, b - 0.04, 0.3, 0.34, 0.05), MET)); o[o.length - 4].cam = 1; }
    for (const z of [-0.28, 0.68]) for (const r of [0.42, -0.42]) o.push(q(bx(0.02, 0.03, 0.62, s * 1.135, 0.84, z + 0.02, r), C.a2)); o.push(q(bx(0.05, 0.09, 1.9, s * 1.12, 0.53, 0.05), C.d), q(bx(0.24, 0.03, 1.5, s * 1.17, 0.48, 0.05), MET)); // sill and step
    o.push(q(rod([s * 1.0, 1.2, -0.76], [s * 1.25, 1.3, -0.86], 0.014), MET), q(rod([s * 1.0, 1.45, -0.64], [s * 1.25, 1.46, -0.86], 0.014), MET), q(cb(0.17, 0.27, 0.05, s * 1.27, 1.39, -0.87, 0.02), C.d), ...(C.own ? chevron(s * 1.158, 0.92, 0.14, 0.2) : [q(bx(0.012, 0.13, 0.26, s * 1.152, 0.9, 0.14), C.band)])); return o; }));
  // nose: grille slots, round lamps, bumper, hooks, winch, hood vents
  l.push(q(bx(1.66, 0.3, 0.04, 0, 0.93, -2.3), C.a2)); for (let i = 0; i < 9; i++) l.push(q(bx(0.055, 0.24, 0.03, -0.44 + i * 0.11, 0.93, -2.325), 0x121414)); l.push(...mirror(s => [q(cyl(0.115, 0.06, s * 0.72, 0.95, -2.32, 'z', 16), C.d), q(cyl(0.09, 0.07, s * 0.72, 0.95, -2.33, 'z', 16), LAMP), q(cb(0.15, 0.09, 0.07, s * 0.98, 0.95, -2.29, 0.02), 0xb5762a), q(cb(0.07, 0.12, 0.2, s * 0.62, 0.62, -2.5, 0.02), MET), q(cyl(0.05, 0.05, s * 0.62, 0.62, -2.62, 'x', 10), MET)]));
  l.push(q(cb(2.1, 0.2, 0.16, 0, 0.66, -2.4, 0.03), C.d), q(cb(0.5, 0.16, 0.14, 0, 0.66, -2.52, 0.03), MET), q(cyl(0.05, 0.4, 0, 0.66, -2.6, 'x', 10), 0x4a4d50)); for (let i = 0; i < 5; i++) l.push(q(bx(0.62, 0.015, 0.035, 0, 1.262 + i * 0.002, -1.35 + i * 0.09, 0.04), 0x141616)); l.push(...mirror(s => [q(bx(0.05, 0.02, 0.18, s * 0.66, 1.235, -1.95, 0.04), MET)]));
  // snorkel, antenna, back: lights, spare wheel, jerrycans, tow bar, bags on the roof
  l.push(q(cyl(0.05, 0.8, 1.05, 1.5, -0.62, 'y', 10), C.d), q(cyl(0.08, 0.12, 1.05, 1.93, -0.62, 'y', 12), C.d), q(cyl(0.012, 1.7, -0.84, 2.0, 1.9, 'y', 5), MET), q(cyl(0.035, 0.18, -0.84, 1.2, 1.9, 'y', 8), MET));
  l.push(q(cb(2.1, 0.18, 0.14, 0, 0.7, 2.4, 0.03), C.d), ...mirror(s => [q(bx(0.1, 0.16, 0.04, s * 1.03, 0.95, 2.37), RED), q(bx(0.4, 0.04, 0.24, s * 0.78, 0.8, 2.52), MET), q(cb(0.34, 0.44, 0.17, s * 0.78, 1.04, 2.53, 0.03), s > 0 ? C.cloth : C.a2), q(bx(0.2, 0.05, 0.05, s * 0.78, 1.28, 2.53), MET)])); { const g = new THREE.TorusGeometry(0.33, 0.13, 8, 20); g.rotateX(-0.62); g.translate(0, 1.42, 2.13); l.push(q(g, RUB)); const h = cyl(0.22, 0.12, 0, 0, 0, 'z', 14); h.rotateX(-0.62); h.translate(0, 1.42, 2.13); l.push(q(h, C.d)); }
  l.push(q(cb(0.5, 0.2, 0.32, -0.56, 1.9, 1.2, 0.07), C.cloth), q(cb(0.42, 0.17, 0.3, 0.56, 1.89, 1.2, 0.07), C.d), q(cyl(0.09, 0.62, 0.0, 1.89, 1.27, 'x', 9), C.cloth)); // rolled mat and bags
  l.push(q(bx(1.6, 0.2, 3.9, 0, 0.47, 0), 0x17181a), ...[zf, zr].map(z => q(cyl(0.07, 1.8, 0, R, z, 'x', 8), MET)));
  // ring with armored shield and gunner
  const T = [q(cyl(0.56, 0.09, 0, 0.0, 0, 'y', 24), C.d), q(cyl(0.6, 0.03, 0, 0.05, 0, 'y', 24), MET)]; T.push(...mirror(s => [p(bx(0.035, 0.5, 0.86, s * 0.56, 0.32, 0.02, 0, 0, -s * 0.1)), p(bx(0.035, 0.48, 0.42, s * 0.42, 0.32, -0.56, 0, s * 0.72, 0)), q(bx(0.045, 0.14, 0.26, s * 0.592, 0.4, 0.05, 0, 0, -s * 0.1), GLS), q(bx(0.06, 0.03, 0.88, s * 0.58, 0.575, 0.02), C.a2)])); T.push(...mirror(s => [p(bx(0.2, 0.5, 0.035, s * 0.25, 0.33, -0.72)), q(bx(0.13, 0.13, 0.045, s * 0.25, 0.42, -0.725), GLS)]), ...man(0, 0.12, 0.26, C));
  const G = [q(cb(0.13, 0.15, 0.62, 0, 0, 0.02, 0.02), MET), q(cyl(0.045, 0.34, 0, 0.015, -0.42, 'z', 12), 0x3c4044), q(cyl(0.024, 0.86, 0, 0.015, -0.92, 'z', 10), MET), q(cyl(0.036, 0.09, 0, 0.015, -1.34, 'z', 10), MET), q(cb(0.17, 0.2, 0.26, -0.18, -0.05, 0.02, 0.02), C.a2), q(bx(0.1, 0.03, 0.12, -0.07, 0.03, 0.02), 0xa8843a), q(bx(0.06, 0.2, 0.06, 0, -0.16, 0.02), MET), q(bx(0.22, 0.03, 0.03, 0, 0.0, 0.36), MET), ...mirror(s => [q(bx(0.03, 0.11, 0.035, s * 0.09, -0.02, 0.38), MET)])]; for (let i = 0; i < 5; i++) G.push(q(cyl(0.05, 0.02, 0, 0.015, -0.3 - i * 0.06, 'z', 10), MET));
  return { hull: merge(l), turret: merge(T), gun: merge(G), wheel: wheel(R, 0.32, C), wr: R, wAt: mirror(s => [[s * 0.99, zf], [s * 0.99, zr]]), tAt: [0, 1.84, 0.35], gAt: [0, 0.36, -0.28], mz: 1.4 };
}

function apc(C) {
  const Z = [-2.45, -1.2, 0.55, 1.85], R = 0.55, A = 0.66, p = geo => ({ geo, color: C.a, cam: 1 }), q = (geo, color) => ({ geo, color }), l = [];
  // boat-shaped hull: arches below, sloped nose, sides leaning in, flat back
  l.push(p(side([[-3.28, 0.74], [2.95, 0.74], [3.5, 1.16], [3.42, 1.3], [-3.34, 1.36], [-3.34, 0.95]], 2.5, 0, [...Z].reverse().map(z => [-z, R, A]), 0.74)));
  const B = [1.38, -3.4, 3.36], T = [1.06, -1.75, 3.24], y0 = 1.3, y1 = 2.08; l.push(p(taper(B, T, y0, y1)), p(taper([1.38, -3.4, 3.36], [1.38, -3.4, 3.36], 1.22, 1.31)), q(taper([1.0, -3.44, -2.9], [1.0, -3.0, -2.9], 0.78, 1.24), C.a2));
  // armor plates bolted along the leaning side, with gaps between them
  l.push(...mirror(s => { const S = s > 0 ? [[B[0], y0, B[2]], [B[0], y0, B[1]], [T[0], y1, T[1]], [T[0], y1, T[2]]] : [[-B[0], y0, B[1]], [-B[0], y0, B[2]], [-T[0], y1, T[2]], [-T[0], y1, T[1]]], f = u => s > 0 ? u : 1 - u, pt = (a, b, c, d, o) => patch(S, Math.min(f(a), f(b)), Math.max(f(a), f(b)), c, d, o), o = [];
    for (const [a, b] of [[0.02, 0.2], [0.21, 0.39], [0.4, 0.58], [0.59, 0.75]]) { o.push(q(pt(a, b, 0.05, 0.9, 0.012), C.d), Object.assign(p(pt(a + 0.006, b - 0.006, 0.07, 0.88, 0.055)), {})); for (const u of [a + 0.02, b - 0.02]) for (const v of [0.16, 0.8]) o.push(q(pt(u - 0.005, u + 0.005, v - 0.025, v + 0.025, 0.07), MET)); }
    o.push(...(C.own ? chevron(s * 1.335, 1.6, -0.2, 0.26, 0, s * 0.39) : [q(bx(0.02, 0.17, 0.36, s * 1.335, 1.6, -0.2, 0, 0, s * 0.39), C.band)])); // team mark
    // skirt between the wheels, step, headlight with guard, mirrors, tow hook
    for (const z of [-0.33, 1.2]) o.push(q(bx(0.05, 0.3, z < 0 ? 0.5 : 0.1, s * 1.27, 0.86, z), C.a2)); o.push(q(cyl(0.11, 0.1, s * 0.98, 1.24, -3.36, 'z', 14), C.d), q(cyl(0.085, 0.11, s * 0.98, 1.24, -3.38, 'z', 14), LAMP), q(bx(0.3, 0.025, 0.2, s * 0.98, 1.38, -3.4), C.d), q(bx(0.02, 0.2, 0.18, s * 1.13, 1.28, -3.4), C.d), q(bx(0.02, 0.2, 0.18, s * 0.83, 1.28, -3.4), C.d), q(cb(0.08, 0.14, 0.18, s * 0.6, 0.92, -3.42, 0.02), MET), q(bx(0.03, 0.3, 0.03, s * 1.02, 1.95, -2.05), MET), q(cb(0.2, 0.15, 0.04, s * 1.1, 2.14, -2.07, 0.02), C.d));
    o.push(q(bx(0.14, 0.12, 0.05, s * 1.12, 1.18, 3.37), RED), q(cb(0.3, 0.24, 0.86, s * 1.15, 2.0, 2.45, 0.05), s > 0 ? C.cloth : C.a2)); return o; }));
  // sloped front plate: driver's vision blocks, hatch, wading board, spare track of wire
  const N = [[B[0], y0, B[1]], [-B[0], y0, B[1]], [-T[0], y1, T[1]], [T[0], y1, T[1]]]; l.push(p(patch(N, 0.16, 0.84, 0.1, 0.52, 0.05)), q(patch(N, 0.15, 0.85, 0.09, 0.53, 0.02), C.d)); for (let i = 0; i < 3; i++) l.push(q(patch(N, 0.56 + i * 0.1, 0.64 + i * 0.1, 0.82, 0.96, 0.05), GLS)); l.push(q(cb(0.95, 0.05, 0.62, -0.42, 2.11, -1.36, 0.02), C.a2), q(cyl(0.3, 0.06, -0.45, 2.13, -1.3, 'y', 18), C.d)); l.push(q(patch(N, 0.2, 0.44, 0.66, 0.9, 0.03), C.a2)); for (let i = 0; i < 5; i++) l.push(q(patch(N, 0.22, 0.42, 0.68 + i * 0.045, 0.695 + i * 0.045, 0.045), 0x15181a));
  // roof: engine grille, hatches, antennas, bags; exhaust on the right; ramp at the back
  for (let i = 0; i < 7; i++) l.push(q(bx(0.7, 0.03, 0.05, 0.55, 2.1, -1.55 + i * 0.09), 0x15181a)); l.push(p(cb(0.7, 0.07, 0.8, -0.5, 2.11, 2.3, 0.02)), p(cb(0.7, 0.07, 0.8, 0.5, 2.11, 2.3, 0.02)), q(cyl(0.02, 1.9, 0.92, 3.0, 3.05, 'y', 5), MET), q(cyl(0.02, 1.4, -0.92, 2.8, 3.05, 'y', 5), MET), q(cyl(0.07, 0.8, 1.2, 1.98, -0.9, 'z', 10), MET), q(cyl(0.09, 0.45, 1.2, 1.98, -0.85, 'z', 10), 0x4b4038));
  l.push(p(cb(1.6, 1.02, 0.09, 0, 1.36, 3.4, 0.03)), q(bx(0.62, 0.8, 0.03, 0.28, 1.36, 3.46), C.a2), q(bx(0.06, 0.16, 0.05, 0.02, 1.36, 3.48), MET), ...mirror(s => [q(cyl(0.05, 0.3, s * 0.6, 0.86, 3.44, 'x', 8), MET), q(bx(0.4, 0.06, 0.14, s * 0.95, 0.72, 3.38), MET)])); { const g = new THREE.TorusGeometry(0.36, 0.14, 8, 20); g.translate(-0.42, 1.5, 3.6); l.push(q(g, RUB), q(cyl(0.24, 0.16, -0.42, 1.5, 3.58, 'z', 14), C.d)); }
  l.push(q(bx(1.9, 0.3, 5.9, 0, 0.62, 0), 0x17181a), ...Z.map(z => q(cyl(0.09, 2.1, 0, R, z, 'x', 8), MET)));
  // turret: angular shell, sights, smoke launchers, hatch with a commander
  const U = [q(cyl(0.95, 0.09, 0, 0.0, 0.1, 'y', 26), C.d), p(taper([0.92, -0.86, 1.05], [0.66, -0.42, 0.86], 0.05, 0.62)), q(taper([0.94, -0.88, 1.07], [0.92, -0.86, 1.05], 0.04, 0.09), C.a2)];
  U.push(...mirror(s => { const o = [q(cb(0.16, 0.34, 0.8, s * 0.93, 0.3, 0.25, 0.03), C.a2)]; for (let i = 0; i < 4; i++) { const g = cyl(0.045, 0.24, 0, 0, 0, 'z', 9); g.rotateX(0.5); g.rotateY(-s * (0.25 + i * 0.14)); g.translate(s * (0.72 + i * 0.05), 0.46, -0.42 + i * 0.1); o.push(q(g, MET)); } return o; }), q(cb(0.34, 0.36, 0.36, 0.42, 0.78, -0.12, 0.05), C.d), q(bx(0.22, 0.17, 0.02, 0.42, 0.82, -0.31), 0x35586a), q(cb(0.2, 0.2, 0.3, -0.62, 0.72, -0.2, 0.03), C.d), q(bx(0.12, 0.1, 0.02, -0.62, 0.73, -0.36), 0x35586a), q(cyl(0.3, 0.07, -0.3, 0.65, 0.35, 'y', 20), C.d), p(bx(0.5, 0.05, 0.5, -0.3, 0.92, 0.72, -1.25)), q(cb(0.9, 0.3, 0.34, 0.1, 0.36, 1.18, 0.05), C.cloth), ...man(-0.3, 0.52, 0.34, C));
  const G = [p(cb(0.5, 0.36, 0.3, 0, 0, 0.0, 0.05)), q(cb(0.26, 0.24, 0.5, 0, 0.0, -0.28, 0.04), C.d), q(cyl(0.075, 0.6, 0, 0, -0.75, 'z', 14), MET), q(cyl(0.045, 1.35, 0, 0, -1.6, 'z', 12), MET), q(cyl(0.07, 0.26, 0, 0, -2.28, 'z', 12), 0x1d1f21), q(cyl(0.022, 0.5, 0.19, 0.03, -0.4, 'z', 8), MET)]; for (let i = 0; i < 3; i++) G.push(q(cyl(0.078, 0.03, 0, 0, -2.2 - i * 0.07, 'z', 12), MET));
  return { hull: merge(l), turret: merge(U), gun: merge(G), wheel: wheel(R, 0.36, C), wr: R, wAt: Z.flatMap(z => [[-1.12, z], [1.12, z]]), tAt: [0, 2.1, 0.25], gAt: [0, 0.32, -0.72], mz: 2.42 };
}

// an army truck: bonnet, cab, open bed with two benches. The wheels of an axle are one piece
function truck(C) {
  const R = 0.5, Z = [-2.55, 1.35, 2.5], p = geo => ({ geo, color: C.a, cam: 1 }), q = (geo, color) => ({ geo, color }), l = [];
  l.push(q(bx(0.9, 0.22, 7, 0, 0.72, 0), 0x17181a), ...Z.map(z => q(cyl(0.08, 2, 0, R, z, 'x', 8), MET)), q(cb(2.3, 0.24, 0.16, 0, 0.72, -3.6, 0.03), C.d), q(cyl(0.3, 0.9, 0.98, 0.78, -0.5, 'z', 14), C.a2), q(cb(0.42, 0.42, 0.8, -0.98, 0.76, -0.5, 0.04), C.a2)); // frame, axles, bumper, tank, battery box
  l.push(p(taper([0.78, -3.45, -2.2], [0.72, -3.38, -2.2], 0.95, 1.5)), q(bx(1.24, 0.42, 0.04, 0, 1.2, -3.44), C.d)); for (let i = 0; i < 9; i++) l.push(q(bx(0.05, 0.36, 0.03, -0.5 + i * 0.125, 1.2, -3.47), 0x121414));
  l.push(...mirror(s => [p(cb(0.46, 0.1, 1.3, s * 0.98, 1.12, -2.6, 0.03)), q(bx(0.42, 0.3, 0.05, s * 0.98, 0.98, -3.24), C.a2), q(cyl(0.11, 0.06, s * 0.98, 1.02, -3.28, 'z', 14), LAMP), q(bx(0.4, 0.05, 0.34, s * 1.02, 0.62, -1.75), MET), q(rod([s * 1.0, 1.75, -2.2], [s * 1.32, 1.8, -2.3], 0.014), MET), q(cb(0.16, 0.3, 0.05, s * 1.34, 1.78, -2.31, 0.02), C.d)]));
  const B = [1.15, -2.24, -0.82], T = [1.05, -2.0, -0.86]; l.push(p(bx(2.3, 0.72, 1.42, 0, 1.22, -1.53)), p(taper(B, T, 1.56, 2.4)), p(cb(2.16, 0.08, 1.24, 0, 2.43, -1.42, 0.03))); const F = [[B[0], 1.56, B[1]], [-B[0], 1.56, B[1]], [-T[0], 2.4, T[1]], [T[0], 2.4, T[1]]]; for (const [a, b] of [[0.06, 0.48], [0.52, 0.94]]) l.push(q(patch(F, a, b, 0.12, 0.86, 0.014), GLS));
  l.push(...mirror(s => { const S = s > 0 ? [[B[0], 1.56, B[2]], [B[0], 1.56, B[1]], [T[0], 2.4, T[1]], [T[0], 2.4, T[2]]] : [[-B[0], 1.56, B[1]], [-B[0], 1.56, B[2]], [-T[0], 2.4, T[2]], [-T[0], 2.4, T[1]]]; return [q(patch(S, 0.14, 0.86, 0.1, 0.84, 0.014), GLS), q(bx(0.02, 0.62, 1.1, s * 1.155, 1.22, -1.5), C.a2), q(bx(0.03, 0.04, 0.16, s * 1.17, 1.42, -1.12), MET), ...(C.own ? chevron(s * 1.175, 1.2, -1.62, 0.22) : [q(bx(0.02, 0.18, 0.34, s * 1.17, 1.2, -1.62), C.band)])]; }));
  // the bed: planks, side boards on posts, benches, tailgate
  for (let i = 0; i < 8; i++) l.push(q(bx(0.28, 0.06, 4.3, -1.04 + i * 0.297, 1.08, 1.48), i % 2 ? 0x7a6546 : 0x6e5a3d)); l.push(...mirror(s => { const o = [q(bx(0.06, 0.12, 4.36, s * 1.2, 1.05, 1.48), C.d)]; for (const y of [1.2, 1.38, 1.56]) o.push(p(bx(0.045, 0.14, 4.3, s * 1.19, y, 1.48))); for (let i = 0; i < 6; i++) o.push(q(bx(0.06, 0.66, 0.07, s * 1.225, 1.35, -0.62 + i * 0.84), C.a2)); o.push(q(bx(0.36, 0.05, 3.7, s * 0.92, 1.55, 1.55), 0x80694a)); for (let i = 0; i < 4; i++) o.push(q(bx(0.05, 0.42, 0.05, s * 0.8, 1.32, 0 + i * 1.05), MET)); o.push(q(bx(0.12, 0.16, 0.05, s * 1.0, 0.86, 3.66), RED), q(bx(0.42, 0.34, 0.03, s * 0.98, 0.62, 3.2), 0x1b1c1c)); return o; }), p(bx(2.4, 0.46, 0.06, 0, 1.34, 3.64)), p(bx(2.4, 0.5, 0.06, 0, 1.36, -0.68)), q(bx(0.5, 0.05, 0.2, 0, 0.62, 3.72), MET));
  const U = []; { const w = cyl(0.46, 0.26, 0.55, 0, 0, 'z', 18); U.push(q(w, RUB), q(cyl(0.24, 0.28, 0.55, 0, 0, 'z', 12), C.d), q(cb(0.5, 0.42, 0.2, -0.5, 0, 0, 0.04), C.cloth)); } // spare wheel and a bag between cab and bed
  const w1 = wheel(R, 0.32, C), mk = x => { const g = w1.clone(); g.translate(x, 0, 0); return g; }, A = mk(-1), D = mk(1), g = new THREE.BufferGeometry(); for (const k in A.attributes) { const a = A.attributes[k], b = D.attributes[k], m = new Float32Array(a.array.length * 2); m.set(a.array); m.set(b.array, a.array.length); g.setAttribute(k, new THREE.BufferAttribute(m, a.itemSize)); }
  return { hull: merge(l), turret: merge(U), gun: merge([q(bx(0.05, 0.4, 0.05, 0, 0, 0), MET)]), wheel: g, wr: R, wAt: Z.map(z => [0, z]), tAt: [0, 1.95, -0.6], gAt: [0, 0, 0.02], mz: 0.1 };
}

const TPL = {};
export function vehicleModel(kind, team) {
  const C = COL[team], T = TPL[kind + team] || (TPL[kind + team] = Object.assign(kind === 'apc' ? apc(C) : kind === 'truck' ? truck(C) : humvee(C), { mat: paint(C.cam2, C.cam3, C.dust), matT: paint(C.cam2, C.cam3, C.dust, 2), matW: paint(C.cam2, C.cam3, C.dust, 4) })), g = new THREE.Group(), mk = (geo, p, m = T.mat) => { const q = new THREE.Mesh(geo, m); q.castShadow = q.receiveShadow = true; p.add(q); return q; };
  const body = new THREE.Group(); g.add(body); mk(T.hull, body); const tur = new THREE.Group(); tur.position.set(...T.tAt); body.add(tur); mk(T.turret, tur, T.matT); const gun = new THREE.Group(); gun.position.set(...T.gAt); tur.add(gun); mk(T.gun, gun, T.matT); const mz = new THREE.Object3D(); mz.position.z = -T.mz; gun.add(mz);
  const wheels = T.wAt.map(([x, z]) => { const w = mk(T.wheel, body, T.matW); w.position.set(x, T.wr, z); return w; }); g.userData = { body, tur, gun, mz, wheels, wr: T.wr, T, low: false }; return g;
}
// far away: body and wheels in one simple piece, a simple turret, no barrel
export function vehicleDetail(g, low) {
  const D = g.userData, T = D.T; if (D.low === low) return; D.low = low; if (low && !T.lo) { const w = T.wAt.map(([x, z]) => { const q = T.wheel.clone(); q.translate(x, T.wr, z); return q; }), all = new THREE.BufferGeometry(), L = [T.hull, ...w].map(q => q.index ? q.toNonIndexed() : q); for (const k in T.hull.attributes) { const s = T.hull.attributes[k], A = L.map(q => q.attributes[k] ? q.attributes[k].array : new Float32Array(q.attributes.position.count * s.itemSize)), d = new Float32Array(A.reduce((n, q) => n + q.length, 0)); let o = 0; for (const q of A) { d.set(q, o); o += q.length; } all.setAttribute(k, new THREE.BufferAttribute(d, s.itemSize)); } T.lo = [cluster(all, 0.24), cluster(T.turret, 0.2)]; }
  D.body.children[0].geometry = low ? T.lo[0] : T.hull; D.tur.children[0].geometry = low ? T.lo[1] : T.turret; for (const w of D.wheels) w.visible = !low; for (const o of D.gun.children) if (o.isMesh) o.visible = !low;
}
