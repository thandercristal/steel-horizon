// One order to the graphics chip instead of dozens. Same picture, less work for the phone.
import * as THREE from 'three';
const _f = new THREE.Frustum(), _m = new THREE.Matrix4(), _w = new THREE.Vector3();

// ---------- meshes that are cut into map squares ----------
// the squares stay as they are for everybody who hides or shows them, but they are drawn together: only the parts of the index list that are visible and in view
let list = null; // what the next draw call should really draw
function hook(gl) {
  if (gl._joined) return; gl._joined = true; const ext = gl.getExtension('WEBGL_multi_draw'), real = gl.drawElements;
  gl.drawElements = function (mode, count, type, at) { if (!list) return real.call(gl, mode, count, type, at); const n = list.n; if (!n) return; if (ext && n > 1) ext.multiDrawElementsWEBGL(mode, list.c, 0, type, list.o, 0, n); else for (let i = 0; i < n; i++) real.call(gl, mode, list.c[i], type, list.o[i]); };
}
export function join(group) {
  const L = group.children.slice(); if (L.length < 3) return group; let n = 0; for (const m of L) n += m.geometry.index.count;
  const I = new Uint32Array(n), first = L[0], g = new THREE.BufferGeometry(), cells = []; n = 0;
  for (const m of L) { const a = m.geometry.index.array; I.set(a, n); cells.push({ m, s: m.geometry.boundingSphere, at: n * 4, n: a.length, d: 0 }); n += a.length; m.layers.disableAll(); }
  for (const k in first.geometry.attributes) g.setAttribute(k, first.geometry.attributes[k]); g.setIndex(new THREE.BufferAttribute(I, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  const j = new THREE.Mesh(g, first.material), out = { n: 0, c: new Int32Array(L.length), o: new Int32Array(L.length) }; j.castShadow = first.castShadow; j.receiveShadow = first.receiveShadow; j.renderOrder = first.renderOrder; j.matrixAutoUpdate = false; j.frustumCulled = false; j.userData.joined = true;
  const pick = (R, cam, far = 1e9) => {
    hook(R.getContext()); _f.setFromProjectionMatrix(_m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); _w.setFromMatrixPosition(cam.matrixWorld); const V = []; let sum = 0;
    for (const c of cells) if (c.m.visible && _f.intersectsSphere(c.s)) { c.d = c.s.center.distanceToSquared(_w); if (c.d > (far + c.s.radius) ** 2) continue; V.push(c); }
    V.sort((a, b) => a.d - b.d); out.n = V.length; for (let i = 0; i < V.length; i++) { out.c[i] = V[i].n; out.o[i] = V[i].at; sum += V[i].n; } g.drawRange.count = sum; list = out;
  }, done = () => { list = null; };
  j.onBeforeRender = (R, S, cam) => pick(R, cam, S.fog ? S.fog.far : 1e9); j.onAfterRender = done; j.onBeforeShadow = (R, o, cam, sc) => pick(R, sc); j.onAfterShadow = done;
  group.add(j); return group;
}

// ---------- far trees and bushes ----------
// every square of trees that is not close by is copied into one big list per shape, only the squares in front of you
export class FarTrees {
  constructor(groups) {
    this.sets = []; this.p = new THREE.Vector3(1e9, 0, 0); this.d = new THREE.Vector3(); this.a = 0; this.on = true; this.far = 1e9; /* nothing beyond the fog */
    for (const g of groups) {
      const L = g.children.filter(m => m.userData.low); if (!L.length) continue; const total = L.reduce((a, m) => a + m.count, 0);
      const mk = geo => { const im = new THREE.InstancedMesh(geo, L[0].material, total); im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(total * 3), 3); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.instanceColor.setUsage(THREE.DynamicDrawUsage); im.count = 0; im.visible = false; im.frustumCulled = false; im.matrixAutoUpdate = false; g.add(im); return { im, key: '' }; };
      this.sets.push({ L, out: [mk(L[0].userData.low), L[0].userData.tiny ? mk(L[0].userData.tiny) : null] });
    }
  }
  // changed: some square has another shape than before. all: flying, so the view can turn quickly
  tick(cam, dir, changed, all) {
    const h = Math.hypot(dir.x, dir.z), tv = Math.tan(cam.fov * Math.PI / 360), c = h - Math.abs(dir.y) * tv, half = all || c < 0.15 ? 9 : Math.atan(tv * cam.aspect / c); /* looking up or down, the picture spans more of the compass */ if (h > 1e-3) { this.x = dir.x / h; this.z = dir.z / h; }
    if (!changed && half <= this.a + 0.1 && half > this.a - 0.5 && this.x * this.d.x + this.z * this.d.z > 0.993 && cam.position.distanceToSquared(this.p) < 64) return;
    this.p.copy(cam.position); this.d.set(this.x, 0, this.z); this.a = half; const lim = half + 0.3;
    for (const S of this.sets) {
      const pick = [[], []]; for (const m of S.L) { const u = m.userData, k = u.tiny ? u.k || 0 : u.isLow ? 1 : 0; m.visible = !k; if (!k) continue; const s = m.boundingSphere, dx = s.center.x - this.p.x, dz = s.center.z - this.p.z, D = Math.hypot(dx, dz); if (D - s.radius > this.far) continue; if (half < 9 && D > s.radius + 10 && Math.acos(Math.min(1, Math.max(-1, (dx * this.x + dz * this.z) / D))) - Math.asin(Math.min(1, (s.radius + 10) / D)) > lim) continue; pick[k - 1].push(m); }
      S.out.forEach((o, i) => { if (!o) return; const key = pick[i].map(m => m.id).join(); if (key === o.key) return; o.key = key; const im = o.im, A = im.instanceMatrix, C = im.instanceColor; let n = 0; for (const m of pick[i]) { A.array.set(m.instanceMatrix.array, n * 16); C.array.set(m.instanceColor.array, n * 3); n += m.count; } im.count = n; im.visible = n > 0; A.clearUpdateRanges(); C.clearUpdateRanges(); A.addUpdateRange(0, n * 16); C.addUpdateRange(0, n * 3); A.needsUpdate = C.needsUpdate = true; });
    }
  }
}
