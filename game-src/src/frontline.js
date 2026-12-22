// Who controls which land: every held place and base pulls the land around it to its side, and the front line runs where both pull equally hard.
// It is only worked out again while a place is changing hands, and then it slides to its new course.
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export class Front {
  constructor(cq, map) {
    this.cq = cq; this.w = map.size; this.h = map.sizeZ || map.size; this.c = Math.max(this.w, this.h) > 2000 ? 26 : this.w > 500 ? 13 : 6; this.nx = Math.ceil(this.w / this.c); this.nz = Math.ceil(this.h / this.c); this.F = new Float32Array((this.nx + 1) * (this.nz + 1)); this.v = cq.points.map(q => this.goal(q)); this.wait = 0; this.rev = 0; this.seg = [];
    this.tint = document.createElement('canvas'); this.tint.width = (this.nx + 1) * 2; this.tint.height = (this.nz + 1) * 2; this.g = this.tint.getContext('2d'); this.im = this.g.createImageData(this.tint.width, this.tint.height); this.make();
  }
  goal(q) { return q.owner === 0 ? 1 : q.owner === 1 ? -1 : 0; }
  update(dt) { let go = false; this.cq.points.forEach((q, i) => { const t = this.goal(q), d = t - this.v[i]; if (d) { this.v[i] += clamp(d, -dt * 0.6, dt * 0.6); go = true; } }); if (go) this.dirty = true; if ((this.wait -= dt) <= 0 && this.dirty) { this.wait = 0.2; this.dirty = false; this.make(); } }
  make() {
    const { nx, nz, c, F, cq } = this, n = nx + 1, S = [[cq.base[0].x, cq.base[0].z, 1], [cq.base[1].x, cq.base[1].z, -1], ...cq.points.map((q, i) => [q.x, q.z, this.v[i]])].filter(s => Math.abs(s[2]) > 0.02), e = (this.w / 40) ** 2;
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = i * c - this.w / 2, z = j * c - this.h / 2; let a = 0, b = 0; for (const s of S) { const d = (x - s[0]) ** 2 + (z - s[1]) ** 2 + e, w = 1 / (d * Math.sqrt(d)); a += w * s[2]; b += w * Math.abs(s[2]); } F[j * n + i] = a / b; }
    const L = this.seg = []; for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { // where the sign changes inside a cell
      const f = [F[j * n + i], F[j * n + i + 1], F[(j + 1) * n + i + 1], F[(j + 1) * n + i]], P = []; for (let k = 0; k < 4; k++) { const a = f[k], b = f[(k + 1) % 4]; if (a > 0 === b > 0) continue; const t = a / (a - b), p = [[t, 0], [1, t], [1 - t, 1], [0, 1 - t]][k]; P.push((i + p[0]) * c - this.w / 2, (j + p[1]) * c - this.h / 2); }
      for (let k = 0; k + 3 < P.length; k += 4) { let [x0, z0, x1, z1] = P.slice(k, k + 4); const gx = f[1] + f[2] - f[0] - f[3], gz = f[2] + f[3] - f[0] - f[1], l = Math.hypot(x1 - x0, z1 - z0); if (l < 1e-6) continue; let ax = -(z1 - z0) / l, az = (x1 - x0) / l; if (ax * gx + az * gz < 0) { ax = -ax; az = -az; } L.push(x0, z0, x1, z1, ax, az); } } // ax, az points to our side
    const D = this.im.data, W = this.tint.width, H = this.tint.height; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const u = Math.min(nx - 0.001, i / 2), v = Math.min(nz - 0.001, j / 2), a = Math.floor(u), b = Math.floor(v), p = u - a, q = v - b, k = b * n + a, f = (F[k] * (1 - p) + F[k + 1] * p) * (1 - q) + (F[k + n] * (1 - p) + F[k + n + 1] * p) * q, o = (j * W + i) * 4, near = 1 - clamp(Math.abs(f) * 1.6, 0, 1); D[o] = f > 0 ? 42 : 224; D[o + 1] = f > 0 ? 128 : 62; D[o + 2] = f > 0 ? 226 : 42; D[o + 3] = 58 + near * 46; }
    this.g.putImageData(this.im, 0, 0); this.rev++;
  }
  at(x, z) { const i = clamp(Math.round((x + this.w / 2) / this.c), 0, this.nx), j = clamp(Math.round((z + this.h / 2) / this.c), 0, this.nz); return this.F[j * (this.nx + 1) + i]; }
  // X, Z: metres → dots on the picture, k: dots per metre
  land(g, X, Z, k) { const o = this.c / 4; g.drawImage(this.tint, X(-this.w / 2 - o), Z(-this.h / 2 - o), this.tint.width * this.c / 2 * k, this.tint.height * this.c / 2 * k); }
  // two lines side by side: blue on our side, red on theirs
  line(g, X, Z, w, near = null) {
    const S = this.seg, run = (o, c, lw) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); for (let i = 0; i < S.length; i += 6) { if (near && (Math.abs(S[i] - near.x) > near.r || Math.abs(S[i + 1] - near.z) > near.r)) continue; const a = S[i + 4] * o, b = S[i + 5] * o; g.moveTo(X(S[i]) + a, Z(S[i + 1]) + b); g.lineTo(X(S[i + 2]) + a, Z(S[i + 3]) + b); } g.stroke(); };
    g.lineCap = 'round'; run(0, 'rgba(14,20,24,.75)', w * 3); run(w * 0.62, '#6fc0ff', w * 1.15); run(-w * 0.62, '#ff6a50', w * 1.15); g.lineCap = 'butt';
  }
}
