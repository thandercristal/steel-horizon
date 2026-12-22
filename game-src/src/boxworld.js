// Collision world made of axis-aligned boxes in a grid: fast rays, walking on floors and stairs, and A* path-finding.
// Box: {x0,x1,y0,y1,z0,z1, walk?} walk = its top can be stood on (floors, steps).
const CELL = 8, STEP = 0.5, STAIR = 0.85; // STAIR: how far up a walkable top can be stepped onto
export class BoxWorld {
  constructor(size, height) {
    this.size = size; this.half = size / 2; this.height = height; this.n = Math.ceil(size / CELL); this.boxes = [];
    this.cells = Array.from({ length: this.n * this.n }, () => []); this.stamp = 0; this.nav = null;
  }
  ci(v) { const i = Math.floor((v + this.half) / CELL); return i < 0 ? 0 : i >= this.n ? this.n - 1 : i; }
  add(b) {
    b.s = 0; this.boxes.push(b);
    for (let j = this.ci(b.z0 - 0.5); j <= this.ci(b.z1 + 0.5); j++) for (let i = this.ci(b.x0 - 0.5); i <= this.ci(b.x1 + 0.5); i++) this.cells[j * this.n + i].push(b);
    return b;
  }
  // nearest box along a ray within maxT, or -1. any = stop at the first hit found (line of sight)
  ray(o, d, maxT, any = false) {
    const st = ++this.stamp, ix = d.x ? 1 / d.x : 1e12, iy = d.y ? 1 / d.y : 1e12, iz = d.z ? 1 / d.z : 1e12;
    let i = Math.floor((o.x + this.half) / CELL), j = Math.floor((o.z + this.half) / CELL);
    const si = d.x > 0 ? 1 : -1, sj = d.z > 0 ? 1 : -1, dx = Math.abs(CELL * ix), dz = Math.abs(CELL * iz);
    let tx = d.x ? ((i + (d.x > 0 ? 1 : 0)) * CELL - this.half - o.x) * ix : 1e12, tz = d.z ? ((j + (d.z > 0 ? 1 : 0)) * CELL - this.half - o.z) * iz : 1e12, t = 0, best = -1, lim = maxT;
    while (t <= lim) {
      if (i >= 0 && j >= 0 && i < this.n && j < this.n) for (const b of this.cells[j * this.n + i]) {
        if (b.s === st) continue; b.s = st;
        let a = (b.x0 - o.x) * ix, c = (b.x1 - o.x) * ix, t0 = a < c ? a : c, t1 = a < c ? c : a;
        a = (b.y0 - o.y) * iy; c = (b.y1 - o.y) * iy; t0 = Math.max(t0, a < c ? a : c); t1 = Math.min(t1, a < c ? c : a);
        a = (b.z0 - o.z) * iz; c = (b.z1 - o.z) * iz; t0 = Math.max(t0, a < c ? a : c); t1 = Math.min(t1, a < c ? c : a);
        if (t1 < 0 || t0 > t1 || t0 > lim) continue;
        best = lim = Math.max(0, t0); if (any) return best;
      }
      if (tx < tz) { t = tx; tx += dx; i += si; } else { t = tz; tz += dz; j += sj; }
    }
    return best;
  }
  near(x, z) { return this.cells[this.ci(z) * this.n + this.ci(x)]; }
  // what you stand on at (x, z) when your feet are at y
  surface(x, z, y) {
    let h = this.height(x, z);
    for (const b of this.near(x, z)) if (b.walk && b.y1 > h && b.y1 <= y + STAIR && x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1) h = b.y1;
    return h;
  }
  inside(p) { for (const b of this.near(p.x, p.z)) if (p.x > b.x0 && p.x < b.x1 && p.z > b.z0 && p.z < b.z1 && p.y > b.y0 && p.y < b.y1) return b; return null; }
  // push a standing person out of walls
  collide(p, r) {
    for (let pass = 0; pass < 2; pass++) for (const b of this.near(p.x, p.z)) {
      if (b.y1 <= p.y + (b.walk ? 0.95 : STEP) || b.y0 > p.y + 1.7) continue;
      const cx = p.x < b.x0 ? b.x0 : p.x > b.x1 ? b.x1 : p.x, cz = p.z < b.z0 ? b.z0 : p.z > b.z1 ? b.z1 : p.z, dx = p.x - cx, dz = p.z - cz, d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue;
      if (d2 > 1e-8) { const k = r / Math.sqrt(d2); p.x = cx + dx * k; p.z = cz + dz * k; continue; }
      const L = p.x - b.x0, R = b.x1 - p.x, N = p.z - b.z0, S = b.z1 - p.z, m = Math.min(L, R, N, S);
      if (m === L) p.x = b.x0 - r; else if (m === R) p.x = b.x1 + r; else if (m === N) p.z = b.z0 - r; else p.z = b.z1 + r;
    }
  }
  // is there room for a person standing at (x, z) with feet at y?
  room(x, z, y, r = 0.3) { for (const b of this.near(x, z)) if (b.y1 > y + STEP && b.y0 < y + 1.7 && x > b.x0 - r && x < b.x1 + r && z > b.z0 - r && z < b.z1 + r) return false; return true; }

  // ---------- path-finding on a 1 m grid (ground level only) ----------
  buildNav() {
    const N = this.N = Math.floor(this.size), nav = this.nav = new Uint8Array(N * N), m = 0.44; // a bit more than a soldier's radius
    for (const b of this.boxes) {
      const g = this.height((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2); if (b.y1 < g + 0.55 || b.y0 > g + 1.7) continue;
      const a = v => Math.ceil(v + this.half - 0.5), c = v => Math.floor(v + this.half - 0.5);
      for (let j = Math.max(0, a(b.z0 - m)); j <= Math.min(N - 1, c(b.z1 + m)); j++) for (let i = Math.max(0, a(b.x0 - m)); i <= Math.min(N - 1, c(b.x1 + m)); i++) nav[j * N + i] = 1;
    }
    this.g = new Float32Array(N * N); this.from = new Int32Array(N * N); this.seen = new Uint32Array(N * N); this.run = 0; this.budget = 0;
  }
  cellAt(x, z) { const N = this.N, i = Math.min(N - 1, Math.max(0, Math.floor(x + this.half))), j = Math.min(N - 1, Math.max(0, Math.floor(z + this.half))); return j * N + i; }
  // closest free cell (index) around a point
  free(x, z, max = 14) {
    const N = this.N, c = this.cellAt(x, z); if (!this.nav[c]) return c; const ci = c % N, cj = (c / N) | 0;
    for (let r = 1; r <= max; r++) { let best = -1, bd = 1e9; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { if (Math.max(Math.abs(i), Math.abs(j)) !== r) continue; const a = ci + i, b = cj + j; if (a < 0 || b < 0 || a >= N || b >= N || this.nav[b * N + a]) continue; const d = i * i + j * j; if (d < bd) { bd = d; best = b * N + a; } } if (best >= 0) return best; }
    return c;
  }
  // like free(), but never picks a cell on the other side of a wall
  freeNear(p) {
    const N = this.N, c = this.cellAt(p.x, p.z); if (!this.nav[c]) return c; const ci = c % N, cj = (c / N) | 0, y = this.height(p.x, p.z) + 0.75, l = [];
    for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const a = ci + i, b = cj + j; if (a < 0 || b < 0 || a >= N || b >= N || this.nav[b * N + a]) continue; const x = a + 0.5 - this.half - p.x, z = b + 0.5 - this.half - p.z; l.push([Math.hypot(x, z), x, z, b * N + a]); }
    l.sort((a, b) => a[0] - b[0]);
    for (const [d, x, z, n] of l) if (this.ray({ x: p.x, y, z: p.z }, { x: x / d, y: 0, z: z / d }, d, true) < 0) return n;
    return l.length ? l[0][3] : this.free(p.x, p.z);
  }
  place(v) { if (this.nav[this.cellAt(v.x, v.z)]) { const c = this.free(v.x, v.z); v.x = c % this.N + 0.5 - this.half; v.z = ((c / this.N) | 0) + 0.5 - this.half; } return v; }
  clear(ax, az, bx, bz) { const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / 0.25); for (let k = 1; k < n; k++) if (this.nav[this.cellAt(ax + (bx - ax) * k / n, az + (bz - az) * k / n)]) return false; return true; }
  // waypoints [{x,z}...] from a to b, or null when the straight line is free
  path(a, b, maxNodes = 5000) {
    if (this.clear(a.x, a.z, b.x, b.z)) return null;
    const N = this.N, nav = this.nav, run = ++this.run, g = this.g, from = this.from, seen = this.seen, start = this.freeNear(a), goal = this.freeNear(b), gi = goal % N, gj = (goal / N) | 0;
    const h = c => { const x = Math.abs(c % N - gi), y = Math.abs(((c / N) | 0) - gj); return (x > y ? x + 0.41 * y : y + 0.41 * x) * 1.15; };
    const hc = [start], hf = [h(start)]; g[start] = 0; from[start] = -1; seen[start] = run; let best = start, bh = hf[0], nodes = 0;
    const push = (c, f) => { let k = hc.length; hc.push(c); hf.push(f); while (k) { const p = (k - 1) >> 1; if (hf[p] <= f) break; hc[k] = hc[p]; hf[k] = hf[p]; k = p; } hc[k] = c; hf[k] = f; };
    const pop = () => { const r = hc[0], c = hc.pop(), f = hf.pop(), n = hc.length; if (n) { let k = 0; for (;;) { let q = 2 * k + 1; if (q >= n) break; if (q + 1 < n && hf[q + 1] < hf[q]) q++; if (hf[q] >= f) break; hc[k] = hc[q]; hf[k] = hf[q]; k = q; } hc[k] = c; hf[k] = f; } return r; };
    while (hc.length && nodes++ < maxNodes) {
      const c = pop(); if (c === goal) { best = c; break; }
      const ci = c % N, cj = (c / N) | 0, hh = h(c); if (hh < bh) { bh = hh; best = c; }
      for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) {
        if (!x && !y) continue; const i = ci + x, j = cj + y; if (i < 1 || j < 1 || i >= N - 1 || j >= N - 1) continue;
        const n = j * N + i; if (nav[n] || (x && y && (nav[cj * N + i] || nav[j * N + ci]))) continue;
        const q = g[c] + (x && y ? 1.414 : 1); if (seen[n] === run && g[n] <= q + 0.01) continue; // tolerance: g is stored in 32 bits
        seen[n] = run; g[n] = q; from[n] = c; push(n, q + h(n));
      }
    }
    const raw = []; for (let c = best; c >= 0; c = from[c]) raw.push({ x: c % N + 0.5 - this.half, z: ((c / N) | 0) + 0.5 - this.half }); raw.reverse();
    if (best === goal) raw.push({ x: b.x, z: b.z });
    // pull the string tight
    const out = []; let k = 0; if (raw.length && nav[this.cellAt(a.x, a.z)]) out.push(raw[0]);
     while (k < raw.length - 1) { let n = Math.min(raw.length - 1, k + 40); while (n > k + 1 && !this.clear(raw[k].x, raw[k].z, raw[n].x, raw[n].z)) n--; out.push(raw[n]); k = n; }
    return out;
  }
}
