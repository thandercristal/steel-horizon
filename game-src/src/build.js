// Fast geometry builder for static scenery (colored boxes and triangles), and surface-detail shading so flat colors don't look flat.
import * as THREE from 'three';
const _c = new THREE.Color();
export class Builder {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.k = []; this.kind = 0; this.t = []; this.tag = 0; } // tag: which group of houses it belongs to, see splitTags
  // kind: what the surface is made of, for wallDetail
  tri(a, b, c, col, uv) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l;
    _c.set(col); for (const q of [a, b, c]) { this.p.push(q[0], q[1], q[2]); this.n.push(x, y, z); this.c.push(_c.r, _c.g, _c.b); this.k.push(this.kind); } this.t.push(this.tag);
    if (uv) this.u.push(...uv[0], ...uv[1], ...uv[2]);
  }
  quad(a, b, c, d, col, uv) { this.tri(a, b, c, col, uv && [uv[0], uv[1], uv[2]]); this.tri(a, c, d, col, uv && [uv[0], uv[2], uv[3]]); }
  box(x0, x1, y0, y1, z0, z1, col, bottom = false) {
    const A = [x0, y0, z1], B = [x1, y0, z1], C = [x1, y1, z1], D = [x0, y1, z1], E = [x0, y0, z0], F = [x1, y0, z0], G = [x1, y1, z0], H = [x0, y1, z0];
    this.quad(A, B, C, D, col); this.quad(F, E, H, G, col); this.quad(B, F, G, C, col); this.quad(E, A, D, H, col); this.quad(D, C, G, H, col); if (bottom) this.quad(E, F, B, A, col);
  }
  geo() {
    const g = new THREE.BufferGeometry(), f = (k, a, n) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), n)); f('position', this.p, 3); f('normal', this.n, 3); f('color', this.c, 3); if (this.u.length) f('uv', this.u, 2); if (this.k.some(k => k)) f('kind', this.k, 1); return g;
  }
  mesh(mat) { const m = new THREE.Mesh(this.geo(), mat); m.castShadow = m.receiveShadow = true; return m; }
}

let noiseTex = null;
export function detailTexture() {
  if (noiseTex) return noiseTex;
  const N = 256, v = new Float32Array(N * N); let s = 9; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (const [f, a] of [[4, 0.3], [16, 0.3], [64, 0.3], [128, 0.25]]) { // tileable value noise
    const g = Array.from({ length: f * f }, rnd), k = N / f;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const X = x / k, Y = y / k, i = X | 0, j = Y | 0; let u = X - i, w = Y - j; u = u * u * (3 - 2 * u); w = w * w * (3 - 2 * w); const q = (a, b) => g[(b % f) * f + a % f]; v[y * N + x] += a * ((q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - w) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * w); }
  }
  const d = new Uint8Array(N * N * 4); for (let i = 0; i < N * N; i++) { d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = Math.min(255, v[i] / 1.15 * 255); d[i * 4 + 3] = 255; }
  const t = noiseTex = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
// multiplies the surface color with world-space grain: scale = repeats per metre, amt = strength
// fade: the coarse pattern disappears further off, where you would see it repeat
export function withDetail(mat, scale = 0.35, amt = 0.35, fade = false) {
  mat.onBeforeCompile = sh => {
    sh.uniforms.dtx = { value: detailTexture() };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(position, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp; uniform sampler2D dtx;').replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 wn = abs(cross(dFdx(vWp), dFdy(vWp))); vec2 q = wn.y > wn.x && wn.y > wn.z ? vWp.xz : (wn.x > wn.z ? vWp.zy : vWp.xy);
        float a = texture2D(dtx, q * ${scale.toFixed(4)}).r, b = texture2D(dtx, q * ${(scale * 0.13).toFixed(4)}).r; diffuseColor.rgb *= 1.0 + (a - 0.5) * ${(amt * 1.6).toFixed(3)} + (b - 0.5) * ${amt.toFixed(3)}${fade ? ' * (1.0 - smoothstep(30.0, 170.0, 1.0 / gl_FragCoord.w))' : ''}; }`);
  };
  mat.customProgramCacheKey = () => 'dt' + scale + '_' + amt + fade; return mat;
}
// two small pictures drawn once: what bricks (red), stone blocks (green) and boards (blue) look like, and where plaster has come off (red), run dark (green) and cracked (blue)
let wallTex = null;
function wallTextures() {
  if (wallTex) return wallTex; let s = 4711; const R = () => (s = (s * 16807) % 2147483647) / 2147483647, N = 512, A = new Uint8Array(N * N * 4), rows = (n, m, joint, soft) => { const t = Array.from({ length: n * m }, R); return (x, y) => { const v = y / N * n, r = Math.floor(v), u = x / N * m + (r % 2) * 0.5, c = Math.floor(u) % m, fx = u - Math.floor(u), fy = v - r, w = N / m, h = N / n, e = Math.min(Math.min(fx, 1 - fx) * w, Math.min(fy, 1 - fy) * h); return [t[r * m + c], Math.min(1, Math.max(0, (e - joint) / soft))]; }; };
  const brick = rows(24, 8, 1.1, 1.1), stone = rows(8, 4, 2.4, 2.4), pt = Array.from({ length: 10 }, R), ph = Array.from({ length: 10 }, () => R() * 60);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const o = (y * N + x) * 4, b = brick(x, y), t = stone(x, y), p = Math.floor(x / N * 10), f = Math.abs(x / N * 10 - p - 0.5), g = Math.sin(x * 1.9 + Math.sin(y / N * 6.283 * 2 + ph[p]) * 1.4 + ph[p]) * 0.07; A[o] = (0.22 + b[1] * (0.45 + 0.33 * b[0])) * 255; A[o + 1] = (0.4 + t[1] * (0.3 + 0.3 * t[0])) * 255; A[o + 2] = Math.max(0.2, (0.6 + 0.24 * pt[p] + g + (R() - 0.5) * 0.05) * (f > 0.462 ? 0.45 : 1)) * 255; A[o + 3] = 255; }
  const M = 512, B = new Uint8Array(M * M * 4), src = detailTexture().image.data, at = (u, v) => { const x = ((u % 1) + 1) % 1 * 256, y = ((v % 1) + 1) % 1 * 256, i = x | 0, j = y | 0, a = x - i, b = y - j, q = (m, n) => src[((n & 255) * 256 + (m & 255)) * 4] / 255; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; };
  for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) { const u = x / M, v = y / M, o = (y * M + x) * 4, m = at(u * 1 + 0.37, v * 1 + 0.37) + 0.32 * at(u * 7, v * 7), c = Math.abs(at(u * 2 + 0.11, v * 2 + 0.11) + 0.05 * at(u * 9, v * 9) - 0.52); B[o] = Math.max(0, Math.min(1, (m - 0.7) / 0.2)) * 255; B[o + 1] = Math.max(0, Math.min(1, (at(u * 10, v) - 0.45) / 0.35)) * 255; B[o + 2] = Math.max(0, 1 - c / 0.006) * 255; B[o + 3] = 255; }
  const make = (d, n) => { const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 2; t.needsUpdate = true; return t; }; return wallTex = [make(A, N), make(B, M)];
}
// walls you can walk up to: 1 plaster with stains, cracks and bare brick, 2 stone blocks, 3 boards
export function wallDetail(mat, scale, amt) {
  withDetail(mat, scale, amt); const base = mat.onBeforeCompile;
  mat.onBeforeCompile = sh => { base(sh); const [A, B] = wallTextures(); sh.uniforms.wA = { value: A }; sh.uniforms.wB = { value: B }; sh.vertexShader = sh.vertexShader.replace('varying vec3 vWp;', 'varying vec3 vWp; attribute float kind; varying float vKd;').replace('vWp = (modelMatrix', 'vKd = kind; vWp = (modelMatrix');
    sh.fragmentShader = sh.fragmentShader.replace('varying vec3 vWp; uniform sampler2D dtx;', 'varying vec3 vWp; uniform sampler2D dtx, wA, wB; varying float vKd;').replace('diffuseColor.rgb *= 1.0 + (a - 0.5)', `if (vKd > 0.5) { float nr = 1.0 - smoothstep(50.0, 90.0, 1.0 / gl_FragCoord.w); if (nr > 0.0) { bool wall = wn.y < max(wn.x, wn.z); vec3 col = diffuseColor.rgb;
          if (vKd < 1.5) { if (wall) { vec3 k = texture2D(wB, q * 0.075).rgb; float bare = smoothstep(0.68, 0.8, k.r); col *= (1.0 - 0.3 * k.g) * (1.0 - 0.4 * k.b); if (bare > 0.0) { float b = texture2D(wA, q * vec2(0.4808, 0.5081)).r; col = mix(col * (1.0 - 0.3 * bare), mix(vec3(0.44, 0.41, 0.35), vec3(0.47, 0.245, 0.17), smoothstep(0.22, 0.6, b)) * (b + 0.12), smoothstep(0.45, 1.0, bare)); } } }
          else if (vKd < 2.5) col *= texture2D(wA, q * vec2(0.4032, 0.431)).g * 1.18;
          else col *= texture2D(wA, (wall ? q : q.yx) * 0.5263).b * 1.32;
          diffuseColor.rgb = mix(diffuseColor.rgb, col, nr); } }
        diffuseColor.rgb *= 1.0 + (a - 0.5)`); };
  mat.customProgramCacheKey = () => 'wall' + scale + '_' + amt; return mat;
}
// instanced copies split into map chunks so off-screen parts are skipped. spots: [{x,y,z,s,sy,r,c}]
// A simpler version of a shape: corners that fall into the same small cube become one, and what collapses is dropped. Keeps outline and colours, for things far away.
export function cluster(geo, cell) {
  const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, ids = new Map(), rep = [], id = new Int32Array(p.count), P = []; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = Math.round(x / cell) + ',' + Math.round(y / cell) + ',' + Math.round(z / cell); let q = ids.get(k); if (q === undefined) { ids.set(k, q = P.length); P.push([0, 0, 0, 0]); } const a = P[q]; a[0] += x; a[1] += y; a[2] += z; a[3]++; id[i] = q; }
  const seen = new Set(); for (let i = 0; i < p.count; i += 3) { const a = id[i], b = id[i + 1], c = id[i + 2]; if (a === b || b === c || a === c) continue; const k = [a, b, c].sort((x, y) => x - y).join(); if (seen.has(k)) continue; seen.add(k); rep.push(i, i + 1, i + 2); }
  const o = new THREE.BufferGeometry(); for (const n in g.attributes) { const s = g.attributes[n], w = s.itemSize, d = new Float32Array(rep.length * w); rep.forEach((i, j) => { for (let q = 0; q < w; q++) d[j * w + q] = s.array[i * w + q]; }); o.setAttribute(n, new THREE.BufferAttribute(d, w, s.normalized)); } const q = o.attributes.position; rep.forEach((i, j) => { const a = P[id[i]]; q.setXYZ(j, a[0] / a[3], a[1] / a[3], a[2] / a[3]); }); o.computeVertexNormals(); return o;
}
// low: a simpler shape for chunks far from the eye, swapped by lodUpdate
export function lodUpdate(groups, p, far = 120) { let ch = false; for (const g of groups) for (const m of g.children) { const u = m.userData; if (!u.low) continue; const s = m.boundingSphere, d = Math.hypot(s.center.x - p.x, s.center.z - p.z) - s.radius * 0.62; if (u.tiny) { const k = d > 250 ? 2 : d > far ? 1 : 0; if (k !== u.k) { ch = true; u.k = k; m.geometry = k === 2 ? u.tiny : k ? u.low : u.high; m.castShadow = u.cast && k === 0; } continue; } const want = d > (u.far || far) * (u.isLow ? 0.92 : 1); if (want !== u.isLow) { ch = true; u.isLow = want; m.geometry = want ? u.low : u.high; } } return ch; }
export function chunked(geo, mat, spots, chunk = 130, shadow = true, low = null, tiny = null, far = 0) {
  const g = new THREE.Group(), by = new Map(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  for (const o of spots) { const k = Math.floor(o.x / chunk) + ',' + Math.floor(o.z / chunk); (by.get(k) || by.set(k, []).get(k)).push(o); }
  for (const l of by.values()) {
    const im = new THREE.InstancedMesh(geo, mat, l.length);
    l.forEach((o, i) => { m.compose(p.set(o.x, o.y, o.z), q.setFromAxisAngle(up, o.r || 0), s.set(o.s, o.sy || o.s, o.s)); im.setMatrixAt(i, m); im.setColorAt(i, _c.set(o.c || 0xffffff)); o.im = im; o.i = i; });
    im.castShadow = shadow; im.computeBoundingSphere(); if (low) im.userData = { low, high: geo, isLow: false, tiny, far, cast: shadow }; im.matrixAutoUpdate = false; g.add(im);
  }
  return g;
}
