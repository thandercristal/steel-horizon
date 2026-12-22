import * as THREE from 'three';

// ---------- Height-field terrain ----------
// A big ground made of squares of 50 x 50 cells. Squares further off use fewer points; a rim hanging down hides the joints.
export class Land {
  // sx, sz: size in metres, step: cell size, hf: height, over: [x0, x1, z0, z1, y] decks people walk on (bridges)
  constructor({ sx, sz, step, hf, over = [], cells = 25 }) {
    const nx = this.nx = Math.round(sx / step), nz = this.nz = Math.round(sz / step), n = nx + 1, h = this.h = new Float32Array(n * (nz + 1)); this.hx = sx / 2; this.hz = sz / 2; this.step = step; this.over = over; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) h[j * n + i] = hf(i * step - this.hx, j * step - this.hz); this.cells = cells; this.list = [];
  }
  height(x, z) {
    for (const o of this.over) if (x > o[0] && x < o[1] && z > o[2] && z < o[3]) return o[4]; const n = this.nx + 1; let fx = (x + this.hx) / this.step, fz = (z + this.hz) / this.step; fx = fx < 0 ? 0 : fx > this.nx - 0.0001 ? this.nx - 0.0001 : fx; fz = fz < 0 ? 0 : fz > this.nz - 0.0001 ? this.nz - 0.0001 : fz;
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, k = j * n + i, h = this.h, h00 = h[k], h10 = h[k + 1], h01 = h[k + n], h11 = h[k + n + 1]; return u + v <= 1 ? h00 + (h10 - h00) * u + (h01 - h00) * v : h11 + (h01 - h11) * (1 - u) + (h10 - h11) * (1 - v);
  }
  // → a group of meshes; call lod(eye) now and then
  build(mat, order = 5) {
    const g = new THREE.Group(), C = this.cells, n = this.nx + 1, S = this.step, W = C + 1, idx = [1, 5, 12.5].map(() => null), h = this.h, at = (i, j) => h[Math.min(this.nz, Math.max(0, j)) * n + Math.min(this.nx, Math.max(0, i))];
    const make = q => { const I = [], ks = []; for (let k = 0; k < C; k += q) ks.push(Math.round(k)); ks.push(C); const id = (a, b) => b * W + a; for (let b = 0; b < ks.length - 1; b++) for (let a = 0; a < ks.length - 1; a++) { const p = id(ks[a], ks[b]), r = id(ks[a + 1], ks[b]), s = id(ks[a], ks[b + 1]), t = id(ks[a + 1], ks[b + 1]); I.push(p, s, r, s, t, r); } const B = W * W, rim = (e, k) => B + e * W + k, edge = (e, k) => e === 0 ? id(k, 0) : e === 1 ? id(k, C) : e === 2 ? id(0, k) : id(C, k); for (let e = 0; e < 4; e++) for (let a = 0; a < ks.length - 1; a++) { const p = edge(e, ks[a]), r = edge(e, ks[a + 1]), s = rim(e, ks[a]), t = rim(e, ks[a + 1]); if (e === 0 || e === 3) I.push(p, r, s, r, t, s); else I.push(p, s, r, r, s, t); } return new THREE.BufferAttribute(new Uint16Array(I), 1); }, L = [1, 2.5, 6.25].map(make);
    for (let J = 0; J < this.nz; J += C) for (let I = 0; I < this.nx; I += C) {
      const N = W * W + 4 * W, P = new Float32Array(N * 3), Q = new Float32Array(N * 3), U = new Float32Array(N * 2); let k = 0; const put = (i, j, dy) => { const a = Math.min(this.nx, I + i), b = Math.min(this.nz, J + j), x = a * S - this.hx, z = b * S - this.hz, nxx = at(a - 1, b) - at(a + 1, b), nzz = at(a, b - 1) - at(a, b + 1), l = Math.hypot(nxx, 2 * S, nzz); P[k * 3] = x; P[k * 3 + 1] = at(a, b) + dy; P[k * 3 + 2] = z; Q[k * 3] = nxx / l; Q[k * 3 + 1] = 2 * S / l; Q[k * 3 + 2] = nzz / l; U[k * 2] = a / this.nx; U[k * 2 + 1] = 1 - b / this.nz; k++; };
      for (let j = 0; j <= C; j++) for (let i = 0; i <= C; i++) put(i, j, 0); for (let i = 0; i <= C; i++) put(i, 0, -30); for (let i = 0; i <= C; i++) put(i, C, -30); for (let i = 0; i <= C; i++) put(0, i, -30); for (let i = 0; i <= C; i++) put(C, i, -30);
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(Q, 3)); G.setAttribute('uv', new THREE.BufferAttribute(U, 2)); G.setIndex(L[0]); G.computeBoundingSphere(); G.computeBoundingBox(); const m = new THREE.Mesh(G, mat); m.receiveShadow = true; m.matrixAutoUpdate = false; m.renderOrder = order; m.userData = { x: (I + C / 2) * S - this.hx, z: (J + C / 2) * S - this.hz, r: C * S * 0.71, l: 0, L, top: G.boundingBox.max.y }; g.add(m); this.list.push(m);
    } return g;
  }
  lod(p) { for (const m of this.list) { const u = m.userData, d = Math.hypot(u.x - p.x, u.z - p.z) - u.r, k = d < 230 ? 0 : d < 700 ? 1 : 2; if (k !== u.l) { u.l = k; m.geometry.setIndex(u.L[k]); } } }
}
export class Terrain {
  constructor({ size, segments, heightFn, colorFn }) {
    this.size = size; this.seg = segments;
    this.half = size / 2; this.step = size / segments;
    const n = segments + 1;
    this.h = new Float32Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = -this.half + i * this.step, z = -this.half + j * this.step;
      this.h[j * n + i] = heightFn(x, z);
    }
    const geo = new THREE.PlaneGeometry(size, size, segments, segments);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let k = 0; k < pos.count; k++) {
      const i = Math.round((pos.getX(k) + this.half) / this.step);
      const j = Math.round((pos.getZ(k) + this.half) / this.step);
      pos.setY(k, this.h[j * n + i]);
    }
    geo.computeVertexNormals();
    const nor = geo.attributes.normal;
    const col = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let k = 0; k < pos.count; k++) {
      colorFn(c, pos.getX(k), pos.getY(k), pos.getZ(k), nor.getY(k));
      col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.mesh = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true }));
    this.mesh.receiveShadow = true;
  }
  height(x, z) {
    const n = this.seg + 1;
    let fx = (x + this.half) / this.step, fz = (z + this.half) / this.step;
    if (fx < 0) fx = 0; if (fz < 0) fz = 0;
    if (fx > this.seg - 0.0001) fx = this.seg - 0.0001; if (fz > this.seg - 0.0001) fz = this.seg - 0.0001;
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j;
    const h00 = this.h[j * n + i], h10 = this.h[j * n + i + 1], h01 = this.h[(j + 1) * n + i], h11 = this.h[(j + 1) * n + i + 1];
    // match the mesh's triangle split (PlaneGeometry diagonal runs from (i,j+1) to (i+1,j))
    if (u + v <= 1) return h00 + (h10 - h00) * u + (h01 - h00) * v;
    return h11 + (h01 - h11) * (1 - u) + (h10 - h11) * (1 - v);
  }
  // first hit of a segment against the ground (coarse march), returns t in [0,1] or -1
  segmentHit(a, b, stepLen = 4) {
    const len = a.distanceTo(b), steps = Math.max(2, Math.ceil(len / stepLen));
    let prevAbove = a.y - this.height(a.x, a.z);
    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t, z = a.z + (b.z - a.z) * t;
      const above = y - this.height(x, z);
      if (above <= 0) return (s - 1 + prevAbove / (prevAbove - above + 1e-6)) / steps;
      prevAbove = above;
    }
    return -1;
  }
}

// ---------- Sky dome ----------
export function makeSky(top, horizon, sunDir) {
  const geo = new THREE.SphereGeometry(1, 32, 16);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(top) }, hor: { value: new THREE.Color(horizon) }, sun: { value: sunDir.clone().normalize() } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }`,
    fragmentShader: `uniform vec3 top; uniform vec3 hor; uniform vec3 sun; varying vec3 vDir;
      void main(){ float h = max(vDir.y, 0.0); vec3 c = mix(hor, top, pow(h, 0.55));
        if (vDir.y < 0.0) c = hor * 0.92;
        float s = max(dot(normalize(vDir), sun), 0.0);
        c += vec3(1.0,0.92,0.75) * (pow(s, 900.0) * 3.0 + pow(s, 12.0) * 0.18);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const m = new THREE.Mesh(geo, mat); m.renderOrder = 6;
  m.scale.setScalar(1000); m.renderOrder = -1; m.frustumCulled = false;
  m.onBeforeRender = (r, s, cam) => m.position.copy(cam.position);
  return m;
}

// ---------- Lights ----------
export function addLights(scene, sunDir, intensity = 2.4, shadow = null) {
  const hemi = new THREE.HemisphereLight(0xcfe4ff, 0x5a5040, 1.1);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1dc, intensity);
  sun.position.copy(sunDir).multiplyScalar(400);
  scene.add(sun); scene.add(sun.target);
  if (shadow) {
    sun.castShadow = true;
    sun.shadow.mapSize.set(shadow.size, shadow.size);
    const c = sun.shadow.camera; c.left = -shadow.range; c.right = shadow.range; c.top = shadow.range; c.bottom = -shadow.range; c.near = 10; c.far = 900;
    sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04;
  }
  return { hemi, sun };
}

// ---------- Instanced low-poly trees ----------
export function makeTrees(count, place, rng, scaleRange = [0.8, 1.6]) {
  const trunkGeo = new THREE.CylinderGeometry(0.18, 0.28, 2.2, 5); trunkGeo.translate(0, 1.1, 0);
  const crownGeo = new THREE.ConeGeometry(1.6, 4.6, 6); crownGeo.translate(0, 4.2, 0);
  const crown2 = new THREE.ConeGeometry(1.25, 3.2, 6); crown2.translate(0, 5.9, 0);
  const trunk = new THREE.InstancedMesh(trunkGeo, new THREE.MeshLambertMaterial({ color: 0x5a4030 }), count);
  const leaves = new THREE.InstancedMesh(mergeGeos([crownGeo, crown2]), new THREE.MeshLambertMaterial({ color: 0xffffff }), count);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), col = new THREE.Color();
  let k = 0; const spots = [];
  for (let tries = 0; k < count && tries < count * 20; tries++) {
    const spot = place(rng);
    if (!spot) continue;
    const sc = scaleRange[0] + rng() * (scaleRange[1] - scaleRange[0]);
    p.set(spot.x, spot.y - 0.2, spot.z); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng() * 6.28); s.set(sc, sc * (0.85 + rng() * 0.4), sc);
    m.compose(p, q, s); trunk.setMatrixAt(k, m); leaves.setMatrixAt(k, m);
    col.setHSL(0.27 + rng() * 0.08, 0.45 + rng() * 0.2, 0.2 + rng() * 0.1); leaves.setColorAt(k, col);
    spots.push({ x: spot.x, z: spot.z, r: 0.45 * sc });
    k++;
  }
  trunk.count = k; leaves.count = k;
  trunk.castShadow = leaves.castShadow = true;
  const g = new THREE.Group(); g.add(trunk, leaves);
  return { group: g, spots };
}

export function mergeGeos(geos) {
  // minimal merge for non-indexed / indexed geometries with position+normal(+uv)
  const parts = geos.map(g => g.index ? g.toNonIndexed() : g);
  let total = 0; for (const g of parts) total += g.attributes.position.count;
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3);
  let o = 0;
  for (const g of parts) {
    if (!g.attributes.normal) g.computeVertexNormals();
    pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); o += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  return out;
}

// Merge geometries that carry a per-vertex color (used for detailed static props)
export function mergeColored(list) {
  // list: [{geo, color}]
  const parts = list.map(({ geo, color }) => ({ g: geo.index ? geo.toNonIndexed() : geo, c: new THREE.Color(color) }));
  let total = 0; for (const p of parts) total += p.g.attributes.position.count;
  const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), col = new Float32Array(total * 3);
  let o = 0;
  for (const { g, c } of parts) {
    if (!g.attributes.normal) g.computeVertexNormals();
    const n = g.attributes.position.count;
    pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3);
    for (let i = 0; i < n; i++) { col[(o + i) * 3] = c.r; col[(o + i) * 3 + 1] = c.g; col[(o + i) * 3 + 2] = c.b; }
    o += n;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return out;
}
