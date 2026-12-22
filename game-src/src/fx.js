import * as THREE from 'three';

// Soft round particle texture
function dotTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); return t;
}

class ParticleSystem {
  constructor(max, additive, tex) {
    this.max = max; this.n = 0;
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 4); this.size = new Float32Array(max);
    this.vel = new Float32Array(max * 3); this.life = new Float32Array(max); this.maxLife = new Float32Array(max);
    this.s0 = new Float32Array(max); this.s1 = new Float32Array(max); this.a0 = new Float32Array(max);
    this.rgb = new Float32Array(max * 3); this.drag = new Float32Array(max); this.rise = new Float32Array(max);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('size', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    const mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: tex }, scale: { value: 600 } },
      vertexShader: `attribute float size; attribute vec4 color; varying vec4 vC; uniform float scale;
        void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / max(-mv.z, 0.1); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform sampler2D map; varying vec4 vC; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC.rgb, vC.a * t.a); if (gl_FragColor.a < 0.01) discard; }`,
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(geo, mat); this.points.frustumCulled = false;
    geo.setDrawRange(0, 0);
  }
  emit(p, v, life, s0, s1, color, alpha = 1, drag = 0.5, rise = 0) {
    let i = this.n < this.max ? this.n++ : Math.floor(Math.random() * this.max);
    this.pos[i * 3] = p.x; this.pos[i * 3 + 1] = p.y; this.pos[i * 3 + 2] = p.z;
    this.vel[i * 3] = v.x; this.vel[i * 3 + 1] = v.y; this.vel[i * 3 + 2] = v.z;
    this.life[i] = 0; this.maxLife[i] = life; this.s0[i] = s0; this.s1[i] = s1; this.a0[i] = alpha;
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
    g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = g.attributes.size.needsUpdate = true;
  }
  copy(a, b) {
    for (let k = 0; k < 3; k++) { this.pos[b * 3 + k] = this.pos[a * 3 + k]; this.vel[b * 3 + k] = this.vel[a * 3 + k]; this.rgb[b * 3 + k] = this.rgb[a * 3 + k]; }
    this.life[b] = this.life[a]; this.maxLife[b] = this.maxLife[a]; this.s0[b] = this.s0[a]; this.s1[b] = this.s1[a]; this.a0[b] = this.a0[a]; this.drag[b] = this.drag[a]; this.rise[b] = this.rise[a];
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

export class FX {
  constructor(scene) {
    const tex = dotTexture();
    this.fire = new ParticleSystem(2500, true, tex);
    this.smoke = new ParticleSystem(3000, false, tex);
    scene.add(this.smoke.points, this.fire.points);
    this.tmp = new THREE.Vector3(); this.c = new THREE.Color();
    this.flashes = [];
  }
  setScale(h, fov) { const s = h / (2 * Math.tan(fov * Math.PI / 360)); this.fire.points.material.uniforms.scale.value = s; this.smoke.points.material.uniforms.scale.value = s; }
  update(dt) { this.fire.update(dt); this.smoke.update(dt); }
  clear() { this.fire.clear(); this.smoke.clear(); }

  rand(v, s) { return v.set((Math.random() - 0.5) * s, (Math.random() - 0.5) * s, (Math.random() - 0.5) * s); }

  explosion(p, size = 1, vel = null) {
    const v = this.tmp, c = this.c;
    for (let i = 0; i < 26 * size; i++) {
      this.rand(v, 60 * size); if (vel) v.addScaledVector(vel, 0.3);
      c.setHSL(0.06 + Math.random() * 0.06, 1, 0.5 + Math.random() * 0.2);
      this.fire.emit(p, v, 0.5 + Math.random() * 0.6, 4 * size, 14 * size, c, 1, 2.5);
    }
    for (let i = 0; i < 18 * size; i++) {
      this.rand(v, 30 * size); if (vel) v.addScaledVector(vel, 0.2);
      c.setRGB(0.18, 0.17, 0.16);
      this.smoke.emit(p, v, 2.5 + Math.random() * 2.5, 6 * size, 26 * size, c, 0.75, 1.2, 2);
    }
    for (let i = 0; i < 10 * size; i++) { this.rand(v, 160 * size); c.setRGB(1, 0.8, 0.4); this.fire.emit(p, v, 0.35, 1.2, 0.4, c, 1, 0.8); }
  }
  smallBlast(p, size = 1) {
    const v = this.tmp, c = this.c;
    for (let i = 0; i < 10; i++) { this.rand(v, 8 * size); c.setHSL(0.07, 1, 0.55); this.fire.emit(p, v, 0.25, 1.2 * size, 3 * size, c, 1, 3); }
    for (let i = 0; i < 12; i++) { this.rand(v, 5 * size); v.y = Math.abs(v.y); c.setRGB(0.35, 0.32, 0.28); this.smoke.emit(p, v, 1.6, 1.5 * size, 6 * size, c, 0.7, 1.5, 0.8); }
  }
  trailSmoke(p, size, alpha = 0.5, dark = 0.85) { this.c.setRGB(dark, dark, dark); this.smoke.emit(p, this.rand(this.tmp, 1.5), 2.2, size, size * 3.5, this.c, alpha, 0.5, 0.5); }
  trailFire(p, size) { this.c.setHSL(0.08, 1, 0.6); this.fire.emit(p, this.rand(this.tmp, 3), 0.18, size, size * 0.4, this.c, 1, 1); }
  flareGlow(p) { this.c.setRGB(1, 0.85, 0.6); this.fire.emit(p, this.rand(this.tmp, 2), 0.12, 6, 2, this.c, 1, 1); }
  dust(p, size = 1) {
    const v = this.tmp;
    for (let i = 0; i < 5; i++) { this.rand(v, 3 * size); v.y = Math.abs(v.y) * 1.5; this.c.setRGB(0.55, 0.5, 0.4); this.smoke.emit(p, v, 0.9, 0.25 * size, 1.1 * size, this.c, 0.6, 2.5, -1); }
  }
  spark(p) { for (let i = 0; i < 4; i++) { this.rand(this.tmp, 8); this.c.setRGB(1, 0.8, 0.4); this.fire.emit(p, this.tmp, 0.15, 0.25, 0.1, this.c, 1, 2); } }
  blood(p) { for (let i = 0; i < 5; i++) { this.rand(this.tmp, 2.5); this.c.setRGB(0.45, 0.04, 0.03); this.smoke.emit(p, this.tmp, 0.5, 0.15, 0.5, this.c, 0.9, 3, -6); } }
  muzzle(p, size = 1) { this.c.setRGB(1, 0.75, 0.35); this.fire.emit(p, this.tmp.set(0, 0, 0), 0.05, 0.5 * size, 0.8 * size, this.c, 1, 0); }
}

export { Tracers };
