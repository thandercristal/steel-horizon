// Fast geometry builder for static scenery (colored boxes and triangles), and surface-detail shading so flat colors don't look flat.
import * as THREE from 'three';
const _c = new THREE.Color();
export class Builder {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; }
  tri(a, b, c, col, uv) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l;
    _c.set(col); for (const q of [a, b, c]) { this.p.push(q[0], q[1], q[2]); this.n.push(x, y, z); this.c.push(_c.r, _c.g, _c.b); }
    if (uv) this.u.push(...uv[0], ...uv[1], ...uv[2]);
  }
  quad(a, b, c, d, col, uv) { this.tri(a, b, c, col, uv && [uv[0], uv[1], uv[2]]); this.tri(a, c, d, col, uv && [uv[0], uv[2], uv[3]]); }
  box(x0, x1, y0, y1, z0, z1, col, bottom = false) {
    const A = [x0, y0, z1], B = [x1, y0, z1], C = [x1, y1, z1], D = [x0, y1, z1], E = [x0, y0, z0], F = [x1, y0, z0], G = [x1, y1, z0], H = [x0, y1, z0];
    this.quad(A, B, C, D, col); this.quad(F, E, H, G, col); this.quad(B, F, G, C, col); this.quad(E, A, D, H, col); this.quad(D, C, G, H, col); if (bottom) this.quad(E, F, B, A, col);
  }
  geo() {
    const g = new THREE.BufferGeometry(), f = (k, a, n) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), n)); f('position', this.p, 3); f('normal', this.n, 3); f('color', this.c, 3); if (this.u.length) f('uv', this.u, 2); return g;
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
export function withDetail(mat, scale = 0.35, amt = 0.35) {
  mat.onBeforeCompile = sh => {
    sh.uniforms.dtx = { value: detailTexture() };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(position, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp; uniform sampler2D dtx;').replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 wn = abs(cross(dFdx(vWp), dFdy(vWp))); vec2 q = wn.y > wn.x && wn.y > wn.z ? vWp.xz : (wn.x > wn.z ? vWp.zy : vWp.xy);
        float a = texture2D(dtx, q * ${scale.toFixed(4)}).r, b = texture2D(dtx, q * ${(scale * 0.13).toFixed(4)}).r; diffuseColor.rgb *= 1.0 + (a - 0.5) * ${(amt * 1.6).toFixed(3)} + (b - 0.5) * ${amt.toFixed(3)}; }`);
  };
  mat.customProgramCacheKey = () => 'dt' + scale + '_' + amt; return mat;
}
// instanced copies split into map chunks so off-screen parts are skipped. spots: [{x,y,z,s,sy,r,c}]
// low: a simpler shape for chunks far from the eye, swapped by lodUpdate
export function lodUpdate(groups, p, far = 120) { for (const g of groups) for (const m of g.children) { const u = m.userData; if (!u.low) continue; const s = m.boundingSphere, d = Math.hypot(s.center.x - p.x, s.center.z - p.z) - s.radius * 0.62, want = d > far * (u.isLow ? 0.92 : 1); if (want !== u.isLow) { u.isLow = want; m.geometry = want ? u.low : u.high; } } }
export function chunked(geo, mat, spots, chunk = 130, shadow = true, low = null) {
  const g = new THREE.Group(), by = new Map(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  for (const o of spots) { const k = Math.floor(o.x / chunk) + ',' + Math.floor(o.z / chunk); (by.get(k) || by.set(k, []).get(k)).push(o); }
  for (const l of by.values()) {
    const im = new THREE.InstancedMesh(geo, mat, l.length);
    l.forEach((o, i) => { m.compose(p.set(o.x, o.y, o.z), q.setFromAxisAngle(up, o.r || 0), s.set(o.s, o.sy || o.s, o.s)); im.setMatrixAt(i, m); im.setColorAt(i, _c.set(o.c || 0xffffff)); });
    im.castShadow = shadow; im.computeBoundingSphere(); if (low) im.userData = { low, high: geo, isLow: false }; im.matrixAutoUpdate = false; g.add(im);
  }
  return g;
}
