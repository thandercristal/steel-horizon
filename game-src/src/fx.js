import * as THREE from 'three';

// Soft round particle texture
function dotTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); return t;
}

// billowing smoke: many overlapping soft lumps with ragged edges
function puffTexture() {
  const N = 128, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 70; i++) { const a = R() * 6.283, d = Math.pow(R(), 0.7) * 36, r = 9 + R() * 17 * (1 - d / 60), x = N / 2 + Math.cos(a) * d, y = N / 2 + Math.sin(a) * d, q = g.createRadialGradient(x, y, 0, x, y, r), v = 150 + R() * 105 | 0; q.addColorStop(0, `rgba(${v},${v},${v},.34)`); q.addColorStop(0.55, `rgba(${v},${v},${v},.18)`); q.addColorStop(1, `rgba(${v},${v},${v},0)`); g.fillStyle = q; g.fillRect(0, 0, N, N); }
  return new THREE.CanvasTexture(c);
}

class ParticleSystem {
  constructor(max, additive, tex, puff = false) {
    this.max = max; this.n = 0; this.seed = new Float32Array(max);
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 4); this.size = new Float32Array(max);
    this.vel = new Float32Array(max * 3); this.life = new Float32Array(max); this.maxLife = new Float32Array(max);
    this.s0 = new Float32Array(max); this.s1 = new Float32Array(max); this.a0 = new Float32Array(max);
    this.rgb = new Float32Array(max * 3); this.drag = new Float32Array(max); this.rise = new Float32Array(max);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('seed', new THREE.BufferAttribute(this.seed, 1).setUsage(THREE.DynamicDrawUsage)); geo.setAttribute('size', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    const mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: tex }, scale: { value: 600 } },
      vertexShader: `attribute float seed; varying float vS; attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale;
        void main(){ vC = color; vS = seed; vec4 mv = modelViewMatrix * vec4(position,1.0); vC.a *= smoothstep(size * 0.3, size * 1.05 + 0.2, -mv.z); gl_PointSize = vC.a < 0.012 ? 0.0 : size * scale / max(-mv.z, 0.1); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform sampler2D map; varying vec4 vC; varying float vS; void main(){ ${puff ? 'vec2 q = gl_PointCoord - 0.5; float a = vS * 6.283, c = cos(a), s = sin(a); vec4 t = texture2D(map, mat2(c, s, -s, c) * q * 0.94 + 0.5); float l = (1.28 - 0.62 * gl_PointCoord.y) * (0.62 + 0.5 * t.r); gl_FragColor = vec4(vC.rgb * l, vC.a * smoothstep(0.02, 0.8, t.a));' : 'vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb, vC.a * t.a);'} if (gl_FragColor.a < 0.01) discard; }`,
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(geo, mat); this.points.frustumCulled = false;
    geo.setDrawRange(0, 0);
  }
  emit(p, v, life, s0, s1, color, alpha = 1, drag = 0.5, rise = 0) {
    let i = this.n < this.max ? this.n++ : Math.floor(Math.random() * this.max);
    this.pos[i * 3] = p.x; this.pos[i * 3 + 1] = p.y; this.pos[i * 3 + 2] = p.z;
    this.vel[i * 3] = v.x; this.vel[i * 3 + 1] = v.y; this.vel[i * 3 + 2] = v.z;
    this.life[i] = 0; this.seed[i] = Math.random(); this.maxLife[i] = life; this.s0[i] = s0; this.s1[i] = s1; this.a0[i] = alpha;
    this.rgb[i * 3] = color.r; this.rgb[i * 3 + 1] = color.g; this.rgb[i * 3 + 2] = color.b; this.drag[i] = drag; this.rise[i] = rise;
  }
  update(dt) {
    let i = 0;
    while (i < this.n) {
      this.life[i] += dt;
      if (this.life[i] >= this.maxLife[i]) { this.copy(this.n - 1, i); this.n--; continue; }
      const k = Math.exp(-this.drag[i] * dt);
      this.vel[i * 3] *= k; this.vel[i * 3 + 1] = this.vel[i * 3 + 1] * k + this.rise[i] * dt; this.vel[i * 3 + 2] *= k;
      this.pos[i * 3] += this.vel[i * 3] * dt; this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt; this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      const t = this.life[i] / this.maxLife[i];
      this.size[i] = this.s0[i] + (this.s1[i] - this.s0[i]) * t;
      this.col[i * 4] = this.rgb[i * 3]; this.col[i * 4 + 1] = this.rgb[i * 3 + 1]; this.col[i * 4 + 2] = this.rgb[i * 3 + 2];
      this.col[i * 4 + 3] = this.a0[i] * (1 - t) * Math.min(1, t * 12 + 0.3);
      i++;
    }
    const g = this.points.geometry; g.setDrawRange(0, this.n);
    this.points.visible = this.n > 0; if (this.n) for (const k of ['seed', 'position', 'color', 'size']) { const a = g.attributes[k]; a.clearUpdateRanges(); a.addUpdateRange(0, this.n * a.itemSize); a.needsUpdate = true; } // only what is really there goes to the graphics chip
  }
  copy(a, b) {
    for (let k = 0; k < 3; k++) { this.pos[b * 3 + k] = this.pos[a * 3 + k]; this.vel[b * 3 + k] = this.vel[a * 3 + k]; this.rgb[b * 3 + k] = this.rgb[a * 3 + k]; }
    this.seed[b] = this.seed[a]; this.life[b] = this.life[a]; this.maxLife[b] = this.maxLife[a]; this.s0[b] = this.s0[a]; this.s1[b] = this.s1[a]; this.a0[b] = this.a0[a]; this.drag[b] = this.drag[a]; this.rise[b] = this.rise[a];
  }
  clear() { this.n = 0; this.points.geometry.setDrawRange(0, 0); }
}

// Tracers: thin glowing streaks
class Tracers {
  constructor(max, color, width) {
    this.max = max; this.list = [];
    const geo = new THREE.BoxGeometry(width, width, 1); geo.translate(0, 0, 0.5); // spans +z = behind the round
    this.mesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), max);
    this.mesh.count = 0; this.mesh.frustumCulled = false;
    this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.s = new THREE.Vector3(); this.z = new THREE.Vector3(0, 0, -1);
  }
  // each tracer is drawn from p back along its velocity
  sync(items) {
    let k = 0;
    for (const b of items) {
      if (!b.tracer || k >= this.max) continue;
      const sp = b.vel.length(); if (sp < 1) continue;
      this.q.setFromUnitVectors(this.z, this.s.copy(b.vel).divideScalar(sp));
      this.s.set(1, 1, Math.min(b.len || 30, sp * 0.03));
      this.m.compose(b.pos, this.q, this.s);
      this.mesh.setMatrixAt(k++, this.m);
    }
    this.mesh.count = k; this.mesh.instanceMatrix.needsUpdate = true;
  }
}

const SHAPE = {}, CASE = new THREE.Vector3(0.8, 0.8, 3.3), ZAX = new THREE.Vector3(0, 0, 1), ROCK = new THREE.Color(0x3a3530), COL = {}, col = h => COL[h] || (COL[h] = new THREE.Color(h));
// what flies off when a bullet strikes: d = dust color, n = how much, chips: [color, shape, how many], s = sparks
const HIT = {
  plaster: { d: [0.86, 0.81, 0.72], n: 7, chips: [0xc9bda2, [1, 0.45, 0.8], 4] }, stone: { d: [0.66, 0.64, 0.6], n: 6, chips: [0x8a857a, [1, 0.7, 0.8], 4], s: 3 }, road: { d: [0.5, 0.49, 0.47], n: 5, chips: [0x55534f, [1, 0.7, 0.9], 3], s: 3 },
  wood: { d: [0.55, 0.44, 0.31], n: 3, chips: [0xb08a58, [0.35, 0.22, 2.4], 7] }, bark: { d: [0.4, 0.32, 0.23], n: 3, chips: [0x6b543a, [0.5, 0.25, 1.9], 6] }, metal: { d: [0.45, 0.45, 0.45], n: 1, s: 9 },
  sand: { d: [0.68, 0.58, 0.41], n: 9 }, hay: { d: [0.78, 0.66, 0.38], n: 4, chips: [0xd8b862, [0.15, 0.15, 3.2], 7] }, leaf: { d: [0.35, 0.42, 0.22], n: 1, chips: [0x66803a, [1.2, 0.12, 1.5], 7] },
  grass: { d: [0.41, 0.33, 0.22], n: 7, chips: [0x4d3b25, [1, 0.8, 1], 5], up: 1 }, dirt: { d: [0.55, 0.45, 0.32], n: 10, chips: [0x6b5438, [1, 0.8, 1], 4], up: 1 } };
export class FX {
  constructor(scene) {
    const tex = dotTexture();
    this.fire = new ParticleSystem(2500, true, tex);
    this.smoke = new ParticleSystem(3000, false, puffTexture(), true);
    scene.add(this.smoke.points, this.fire.points);
    this.tmp = new THREE.Vector3(); this.c = new THREE.Color();
    this.shake = 0;
    // debris chunks
    this.debMax = 220; this.deb = [];
    this.debMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial(), this.debMax);
    this.debMesh.count = 0; this.debMesh.frustumCulled = false; scene.add(this.debMesh);
    this.m4 = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.e = new THREE.Euler(); this.sv = new THREE.Vector3();
    { const N = 64, cv = document.createElement('canvas'); cv.width = cv.height = N; const h = cv.getContext('2d'), q = h.createRadialGradient(32, 32, 0, 32, 32, 31); q.addColorStop(0, 'rgba(18,15,12,1)'); q.addColorStop(0.16, 'rgba(24,20,16,1)'); q.addColorStop(0.24, 'rgba(120,108,92,.95)'); q.addColorStop(0.5, 'rgba(150,138,120,.75)'); q.addColorStop(0.62, 'rgba(110,98,84,.35)'); q.addColorStop(1, 'rgba(90,80,70,0)'); h.fillStyle = q; h.beginPath(); for (let i = 0; i <= 22; i++) { const a = i / 22 * 6.283, r = 20 + ((i * 7919) % 12); h[i ? 'lineTo' : 'moveTo'](32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } h.fill();
      this.holes = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), 96); this.holes.count = 0; this.holes.frustumCulled = false; this.holes.renderOrder = 5.5; scene.add(this.holes); }
    // shockwave rings
    const ringGeo = new THREE.RingGeometry(0.82, 1, 40); ringGeo.rotateX(-Math.PI / 2);
    this.rings = [];
    for (let i = 0; i < 6; i++) {
      const r = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xfff2dd, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, fog: false }));
      r.visible = false; scene.add(r); this.rings.push({ m: r, t: 1, max: 1, size: 1 });
    }
    // scorch marks
    const sc = document.createElement('canvas'); sc.width = sc.height = 64; const g = sc.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(15,12,10,0.95)'); gr.addColorStop(0.55, 'rgba(25,20,16,0.7)'); gr.addColorStop(1, 'rgba(30,25,20,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const scTex = new THREE.CanvasTexture(sc), scGeo = new THREE.PlaneGeometry(1, 1); scGeo.rotateX(-Math.PI / 2);
    this.scorch = []; this.scorchI = 0;
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(scGeo, new THREE.MeshBasicMaterial({ map: scTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      m.visible = false; scene.add(m); this.scorch.push(m);
    }
  }
  // ground: optional fn(x,z) -> height, used for debris bounce + scorch placement
  setGround(fn) { this.groundFn = fn; }
  addShake(p, size, cam) { const d = p.distanceTo(cam); this.shake = Math.min(1.5, this.shake + size * 30 / (10 + d * d * 0.05)); }
  setScale(h, fov) { const s = h / (2 * Math.tan(fov * Math.PI / 360)); this.fire.points.material.uniforms.scale.value = s; this.smoke.points.material.uniforms.scale.value = s; }
  update(dt) {
    this.fire.update(dt); this.smoke.update(dt);
    this.shake *= Math.exp(-dt * 4);
    // debris
    let k = 0;
    for (let i = this.deb.length - 1; i >= 0; i--) {
      const d = this.deb[i]; d.life -= dt;
      if (d.life <= 0) { this.deb.splice(i, 1); continue; }
      d.vel.y -= 9.81 * dt; d.pos.addScaledVector(d.vel, dt); d.rot.x += d.spin.x * dt; d.rot.y += d.spin.y * dt;
      if (this.groundFn) { const gy = this.groundFn(d.pos.x, d.pos.z) + d.s * 0.4; if (d.pos.y < gy) { d.pos.y = gy; d.vel.y *= -0.3; d.vel.x *= 0.5; d.vel.z *= 0.5; d.spin.multiplyScalar(0.5); } }
    }
    for (const d of this.deb) {
      if (k >= this.debMax) break;
      this.e.set(d.rot.x, d.rot.y, 0); this.q.setFromEuler(this.e); this.sv.setScalar(d.s * Math.min(1, d.life * 2)); if (d.f) this.sv.multiply(d.f);
      this.debMesh.setColorAt(k, d.c || ROCK); this.m4.compose(d.pos, this.q, this.sv); this.debMesh.setMatrixAt(k++, this.m4);
    }
    this.debMesh.count = k; if (k) { this.debMesh.instanceMatrix.needsUpdate = true; if (this.debMesh.instanceColor) this.debMesh.instanceColor.needsUpdate = true; } if (this.holeN) { this.holes.instanceMatrix.needsUpdate = true; this.holeN = 0; }
    // shockwaves
    for (const r of this.rings) {
      if (r.t >= r.max) { r.m.visible = false; continue; }
      r.t += dt; const f = r.t / r.max;
      r.m.scale.setScalar(r.size * (0.5 + f * 9)); r.m.material.opacity = 0.55 * (1 - f) * (1 - f);
    }
  }
  clear() { this.fire.clear(); this.smoke.clear(); this.deb.length = 0; this.debMesh.count = 0; }

  rand(v, s) { return v.set((Math.random() - 0.5) * s, (Math.random() - 0.5) * s, (Math.random() - 0.5) * s); }

  // big blast. opts: vel (inherit), ground (on the ground → dust ring, debris, scorch), cam (for shake)
  explosion(p, size = 1, vel = null, opts = {}) {
    const v = this.tmp, c = this.c, gnd = opts.ground;
    // flash
    c.setRGB(1, 0.92, 0.75); this.fire.emit(p, v.set(0, 0, 0), 0.12, 18 * size, 30 * size, c, 1, 0);
    // fireball
    for (let i = 0; i < 30 * size; i++) {
      this.rand(v, 46 * size); if (gnd) v.y = Math.abs(v.y) * 0.8; if (vel) v.addScaledVector(vel, 0.3);
      c.setHSL(0.05 + Math.random() * 0.07, 1, 0.45 + Math.random() * 0.25);
      this.fire.emit(p, v, 0.35 + Math.random() * 0.5, 3.5 * size, 11 * size, c, 1, 3.2);
    }
    // sparks / hot fragments
    for (let i = 0; i < 16 * size; i++) { this.rand(v, 170 * size); if (gnd) v.y = Math.abs(v.y); c.setRGB(1, 0.78, 0.4); this.fire.emit(p, v, 0.45 + Math.random() * 0.4, 0.9, 0.3, c, 1, 1.2, -9); }
    // smoke: dark core rising + grey billows
    for (let i = 0; i < 22 * size; i++) {
      this.rand(v, 22 * size); if (gnd) v.y = Math.abs(v.y) * 0.6 + 4 * size; if (vel) v.addScaledVector(vel, 0.15);
      const sh = 0.12 + Math.random() * 0.18; c.setRGB(sh, sh * 0.95, sh * 0.9);
      this.smoke.emit(p, v, 4 + Math.random() * 5, 5 * size, 22 * size, c, 0.8, 0.9, 1.6);
    }
    if (gnd) {
      // dust ring hugging the ground
      for (let i = 0; i < 26 * size; i++) {
        const a = Math.random() * Math.PI * 2, sp = (20 + Math.random() * 18) * size;
        v.set(Math.cos(a) * sp, 1 + Math.random() * 2, Math.sin(a) * sp); c.setRGB(0.55, 0.5, 0.42);
        this.smoke.emit(p, v, 2.5 + Math.random() * 2, 2.5 * size, 10 * size, c, 0.55, 2.2, 0.3);
      }
      // debris chunks
      for (let i = 0; i < 14 * size && this.deb.length < this.debMax; i++) {
        this.deb.push({ pos: p.clone(), vel: this.rand(new THREE.Vector3(), 26 * size).setY((8 + Math.random() * 16) * size), rot: new THREE.Vector3(Math.random() * 6, Math.random() * 6, 0), spin: this.rand(new THREE.Vector3(), 18), s: 0.12 + Math.random() * 0.35 * size, life: 4 + Math.random() * 3 });
      }
      // shockwave
      const r = this.rings.find(r => r.t >= r.max) || this.rings[0];
      r.t = 0; r.max = 0.45; r.size = size; r.m.position.set(p.x, p.y + 0.3, p.z); r.m.visible = true;
      // scorch
      const m = this.scorch[this.scorchI++ % this.scorch.length];
      const gy = this.groundFn ? this.groundFn(p.x, p.z) : p.y;
      m.position.set(p.x, gy + 0.06, p.z); m.scale.setScalar(5 * size + Math.random() * 2); m.rotation.y = Math.random() * 6; m.visible = true;
    }
    if (opts.cam) this.addShake(p, size, opts.cam);
  }
  smallBlast(p, size = 1) {
    const v = this.tmp, c = this.c;
    for (let i = 0; i < 10; i++) { this.rand(v, 8 * size); c.setHSL(0.07, 1, 0.55); this.fire.emit(p, v, 0.25, 1.2 * size, 3 * size, c, 1, 3); }
    for (let i = 0; i < 12; i++) { this.rand(v, 5 * size); v.y = Math.abs(v.y); c.setRGB(0.35, 0.32, 0.28); this.smoke.emit(p, v, 1.6, 1.5 * size, 6 * size, c, 0.7, 1.5, 0.8); }
  }
  smokeScreen(p, r) { for (let i = 0; i < 3; i++) { const a = Math.random() * 6.283, q = Math.sqrt(Math.random()) * r * 0.75, g = 0.72 + Math.random() * 0.14; this.c.setRGB(g, g, g); this.sv.set(p.x + Math.cos(a) * q, p.y + 0.5 + Math.random() * r * 0.45, p.z + Math.sin(a) * q); this.smoke.emit(this.sv, this.rand(this.tmp, 0.7), 5.5, r * 1.3, r * 2.3, this.c, 1.5, 0.6, 0.05); } }
  // the smoke of something burning: thick and black at the bottom, carried off by the wind and thinning out high up. k: how hard it burns 1..0
  column(p, k, big = 1) {
    const v = this.tmp, d = 0.055 + (1 - k) * 0.22 + Math.random() * 0.06; this.c.setRGB(d, d * 0.97, d * 0.94); v.set(1.5 + Math.random() * 1.1, 4.6 + Math.random() * 1.6 + k, 0.7 + (Math.random() - 0.5) * 1.2);
    this.sv.set(p.x + (Math.random() - 0.5) * 1.3, p.y + Math.random() * 0.6, p.z + (Math.random() - 0.5) * 1.3); this.smoke.emit(this.sv, v, 15 + Math.random() * 6, 2.6 * big, (17 + Math.random() * 8) * big, this.c, 0.5 + 0.55 * k, 0.012, -0.03);
  }
  // flames licking out of a wreck
  flames(p, k, w = 1.2) {
    const v = this.tmp; this.c.setHSL(0.045 + Math.random() * 0.055, 1, 0.42 + Math.random() * 0.16); v.set((Math.random() - 0.5) * 0.9 + 0.5, 1.8 + Math.random() * 2.2 * k, (Math.random() - 0.5) * 0.9); this.sv.set(p.x + (Math.random() - 0.5) * w * 2, p.y + Math.random() * 0.35, p.z + (Math.random() - 0.5) * w * 2);
    this.fire.emit(this.sv, v, 0.45 + Math.random() * 0.45, (1.7 + Math.random() * 1.3) * (0.5 + k * 0.6), 0.4, this.c, 0.75, 0.6, 1.5); if (Math.random() < 0.3) { this.c.setRGB(1, 0.6, 0.2); v.set(Math.random() * 2 + 0.6, 3 + Math.random() * 3, (Math.random() - 0.5) * 2); this.fire.emit(this.sv, v, 1.2 + Math.random(), 0.09, 0.04, this.c, 1, 0.4, 0.4); }
  }
  trailSmoke(p, size, alpha = 0.5, dark = 0.85) { this.c.setRGB(dark, dark, dark); this.smoke.emit(p, this.rand(this.tmp, 1.5), 2.2, size, size * 3.5, this.c, alpha, 0.5, 0.5); }
  trailFire(p, size) { this.c.setHSL(0.08, 1, 0.6); this.fire.emit(p, this.rand(this.tmp, 3), 0.18, size, size * 0.4, this.c, 1, 1); }
  flareGlow(p) { this.c.setRGB(1, 0.85, 0.6); this.fire.emit(p, this.rand(this.tmp, 2), 0.12, 6, 2, this.c, 1, 1); }
  dust(p, size = 1, kind = 'dirt') {
    const v = this.tmp, col = kind === 'wall' ? [0.72, 0.68, 0.6] : [0.5, 0.44, 0.34];
    for (let i = 0; i < 6; i++) { this.rand(v, 3 * size); v.y = Math.abs(v.y) * 1.8; this.c.setRGB(col[0], col[1], col[2]); this.smoke.emit(p, v, 0.7 + Math.random() * 0.5, 0.2 * size, 1.0 * size, this.c, 0.65, 3, -2); }
    for (let i = 0; i < 3; i++) { this.rand(v, 6 * size); v.y = Math.abs(v.y) * 2 + 2; this.c.setRGB(col[0] * 0.7, col[1] * 0.7, col[2] * 0.7); this.fire.points && this.smoke.emit(p, v, 0.5, 0.08 * size, 0.08 * size, this.c, 1, 0.5, -9.8); }
  }
  // n: which way the surface faces, dir: where the bullet was going. Far strikes are drawn with less
  impact(p, n, dir, mat, dist = 0) {
    const H = HIT[mat] || HIT.plaster, v = this.tmp, q = dist < 45 ? 1 : dist < 110 ? 0.55 : 0.3, r = dir.dot(n) * 2, bx = dir.x - n.x * r, by = dir.y - n.y * r, bz = dir.z - n.z * r, big = dist > 60 ? 1.5 : 1, up = H.up ? 1.6 : 0; // bx..: ricochet direction
    for (let i = 0, m = Math.ceil(H.n * q); i < m; i++) { const s = 0.8 + Math.random() * 3.2; v.set(n.x * s + (Math.random() - 0.5) * 1.4 + bx * 0.5, n.y * s + (Math.random() - 0.5) * 1.4 + up * Math.random() * 1.7, n.z * s + (Math.random() - 0.5) * 1.4 + bz * 0.5); const k = 0.85 + Math.random() * 0.25; this.c.setRGB(H.d[0] * k, H.d[1] * k, H.d[2] * k); this.smoke.emit(p, v, 0.55 + Math.random() * 0.7, 0.16 * big, (0.75 + Math.random() * 0.6) * big, this.c, 0.62, 3.4, H.up ? -1.6 : -0.25); }
    if (H.chips && dist < 60) { const [c, f, m] = H.chips; for (let i = 0; i < m * q && this.deb.length < this.debMax; i++) { const s = 1.4 + Math.random() * 3.4; this.deb.push({ pos: p.clone().addScaledVector(n, 0.03), vel: new THREE.Vector3(n.x * s + (Math.random() - 0.5) * 2.6 + bx, n.y * s + Math.random() * 2.2 + up, n.z * s + (Math.random() - 0.5) * 2.6 + bz), rot: new THREE.Vector3(Math.random() * 6, Math.random() * 6, 0), spin: this.rand(new THREE.Vector3(), 34), s: 0.018 + Math.random() * 0.026, life: 0.7 + Math.random() * 0.9, c: col(c), f: SHAPE[mat] || (SHAPE[mat] = new THREE.Vector3(...f)) }); } }
    if (H.s) for (let i = 0; i < H.s * q; i++) { v.set(bx * 9 + (Math.random() - 0.5) * 9, by * 9 + (Math.random() - 0.3) * 8, bz * 9 + (Math.random() - 0.5) * 9); this.c.setRGB(1, 0.72 + Math.random() * 0.2, 0.35); this.fire.emit(p, v, 0.12 + Math.random() * 0.22, 0.09 * big, 0.03, this.c, 1, 1.5, -9); }
    if (H.s > 5) { this.c.setRGB(1, 0.9, 0.65); this.fire.emit(p, v.set(0, 0, 0), 0.05, 0.4 * big, 0.2, this.c, 1, 0); }
  }
  // a bullet hole in a wall. The oldest one goes when there are too many
  hole(p, n, mat) {
    if (!this.holes) return; this.q.setFromUnitVectors(ZAX, n); this.sv.setScalar((mat === 'plaster' ? 0.13 : 0.075) * (0.75 + Math.random() * 0.6)); const o = this.tmp.copy(p).addScaledVector(n, 0.012 + Math.random() * 0.006); this.m4.compose(o, this.q, this.sv); const i = this.holeI = ((this.holeI === undefined ? -1 : this.holeI) + 1) % 96; this.holes.setMatrixAt(i, this.m4); this.holes.count = Math.max(this.holes.count, i + 1); this.holeN = 1;
  }
  // a spent case spinning out to the right. right: that direction
  casing(p, right, big = 1) { if (this.deb.length >= this.debMax) return; this.deb.push({ pos: p.clone(), vel: new THREE.Vector3(right.x * (2 + Math.random()), 1.3 + Math.random() * 0.9, right.z * (2 + Math.random())), rot: new THREE.Vector3(0, Math.random() * 6, 0), spin: new THREE.Vector3(12 + Math.random() * 22, 16, 0), s: 0.011 * big, life: 1.6, c: col(0xd0a548), f: CASE }); }
  spark(p) { for (let i = 0; i < 4; i++) { this.rand(this.tmp, 8); this.c.setRGB(1, 0.8, 0.4); this.fire.emit(p, this.tmp, 0.15, 0.25, 0.1, this.c, 1, 2); } }
  blood(p, dir) { for (let i = 0; i < 7; i++) { this.rand(this.tmp, 1.8); if (dir) this.tmp.addScaledVector(dir, 1 + Math.random() * 3); const k = 0.7 + Math.random() * 0.4; this.c.setRGB(0.42 * k, 0.05 * k, 0.04 * k); this.smoke.emit(p, this.tmp, 0.35 + Math.random() * 0.35, 0.08, 0.42, this.c, 0.8, 4, -5); } }
  muzzle(p, size = 1, dir = null, smoke = true) {
    this.c.setRGB(1, 0.78, 0.4); this.fire.emit(p, this.tmp.set(0, 0, 0), 0.045, 0.55 * size, 0.9 * size, this.c, 1, 0);
    if (dir) { this.c.setRGB(1, 0.6, 0.25); this.fire.emit(p, this.tmp.copy(dir).multiplyScalar(6), 0.04, 0.35 * size, 0.5 * size, this.c, 1, 0); }
    if (smoke) { this.c.setRGB(0.6, 0.6, 0.6); this.smoke.emit(p, this.rand(this.tmp, 0.6).setY(0.5), 0.8, 0.16 * size, 0.6 * size, this.c, 0.25, 1.5, 0.4); }
  }
}

export { Tracers };
