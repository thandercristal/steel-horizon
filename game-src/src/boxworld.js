// Collision world made of axis-aligned boxes in a grid: fast rays, walking on floors and stairs, and A* path-finding.
// Box: {x0,x1,y0,y1,z0,z1, walk?} walk = its top can be stood on (floors, steps).
const NONE = []; // shared by all empty squares
const CELL = 8, STEP = 0.5, STAIR = 0.85; // STAIR: how far up a walkable top can be stepped onto
export class BoxWorld {
  // sizeZ: north to south, when the map is not square. hop: long ways round (rivers), see alps.js. shut: places nobody can walk
  constructor(size, height, sizeZ = size) {
    this.size = size; this.sizeZ = sizeZ; this.half = size / 2; this.halfZ = sizeZ / 2; this.height = height; this.n = Math.ceil(size / CELL); this.nz = Math.ceil(sizeZ / CELL); this.boxes = []; this.hop = null; this.shut = null;
    this.cells = Array.from({ length: this.n * this.nz }, () => NONE); this.stamp = 0; this.nav = null; this.houses = []; this.hg = new Map();
  }
  ci(v) { const i = Math.floor((v + this.half) / CELL); return i < 0 ? 0 : i >= this.n ? this.n - 1 : i; }
  cj(v) { const i = Math.floor((v + this.halfZ) / CELL); return i < 0 ? 0 : i >= this.nz ? this.nz - 1 : i; }
  add(b) {
    b.s = 0; this.boxes.push(b);
    for (let j = this.cj(b.z0 - 0.5); j <= this.cj(b.z1 + 0.5); j++) for (let i = this.ci(b.x0 - 0.5); i <= this.ci(b.x1 + 0.5); i++) { const k = j * this.n + i; if (this.cells[k] === NONE) this.cells[k] = [b]; else this.cells[k].push(b); }
    return b;
  }
  // nearest box along a ray within maxT, or -1. any = stop at the first hit found (line of sight)
  ray(o, d, maxT, any = false) {
    const st = ++this.stamp, ix = d.x ? 1 / d.x : 1e12, iy = d.y ? 1 / d.y : 1e12, iz = d.z ? 1 / d.z : 1e12;
    let i = Math.floor((o.x + this.half) / CELL), j = Math.floor((o.z + this.halfZ) / CELL);
    const si = d.x > 0 ? 1 : -1, sj = d.z > 0 ? 1 : -1, dx = Math.abs(CELL * ix), dz = Math.abs(CELL * iz);
    let tx = d.x ? ((i + (d.x > 0 ? 1 : 0)) * CELL - this.half - o.x) * ix : 1e12, tz = d.z ? ((j + (d.z > 0 ? 1 : 0)) * CELL - this.halfZ - o.z) * iz : 1e12, t = 0, best = -1, lim = maxT;
    while (t <= lim) {
      if (i >= 0 && j >= 0 && i < this.n && j < this.nz) for (const b of this.cells[j * this.n + i]) {
        if (b.s === st) continue; b.s = st;
        let a = (b.x0 - o.x) * ix, c = (b.x1 - o.x) * ix, t0 = a < c ? a : c, t1 = a < c ? c : a;
        a = (b.y0 - o.y) * iy; c = (b.y1 - o.y) * iy; t0 = Math.max(t0, a < c ? a : c); t1 = Math.min(t1, a < c ? c : a);
        a = (b.z0 - o.z) * iz; c = (b.z1 - o.z) * iz; t0 = Math.max(t0, a < c ? a : c); t1 = Math.min(t1, a < c ? c : a);
        if (t1 < 0 || t0 > t1 || t0 > lim) continue;
        best = lim = Math.max(0, t0); this.hitBox = b; if (any) return best;
      }
      if (tx < tz) { t = tx; tx += dx; i += si; } else { t = tz; tz += dz; j += sj; }
    }
    return best;
  }
  near(x, z) { return this.cells[this.cj(z) * this.n + this.ci(x)]; }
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

  // ---------- houses: which one a place is in, which floor, and how to walk between floors ----------
  // house: {x0,x1,z0,z1, y floor height, fl floors, mid, doors, win, rooms[floor], and with two floors: zone, hole, foot[2], exit, corners[2]}
  addHouse(h) { this.houses.push(h); for (let j = this.cj(h.z0 - 1); j <= this.cj(h.z1 + 1); j++) for (let i = this.ci(h.x0 - 1); i <= this.ci(h.x1 + 1); i++) { const k = j * this.n + i; (this.hg.get(k) || this.hg.set(k, []).get(k)).push(h); } return h; }
  houseAt(p, m = 0) { const l = this.hg.get(this.cj(p.z) * this.n + this.ci(p.x)); if (l) for (const h of l) if (p.x > h.x0 - m && p.x < h.x1 + m && p.z > h.z0 - m && p.z < h.z1 + m) return h; return null; }
  upper(p) { const h = this.houseAt(p); return h && h.fl > 1 && p.y > h.y + 2.9 ? h : null; } // the house whose upper floor p is on
  onStairs(p) { const h = this.houseAt(p), z = h && h.zone; return z && p.y < h.y + 2.9 && (p.y > h.y + 0.25 || (p.x > h.strip.x0 && p.x < h.strip.x1 && p.z > h.strip.z0 && p.z < h.strip.z1)) && p.x > z.x0 && p.x < z.x1 && p.z > z.z0 && p.z < z.z1 ? h : null; }
  // distance to walk, roughly: being on the wrong floor counts as far away. goal.up = the house when the goal is upstairs
  gap(p, goal) { return Math.hypot(p.x - goal.x, p.z - goal.z) + (this.upper(p) !== (goal.up || null) ? 7 : 0); }
  upstairs(h, a, b) { // around the hole in the floor
    const H = h.hole, hit = (p, q) => { let t0 = 0, t1 = 1; for (const [o, d, l, r] of [[p.x, q.x - p.x, H.x0, H.x1], [p.z, q.z - p.z, H.z0, H.z1]]) { if (Math.abs(d) < 1e-6) { if (o <= l || o >= r) return false; continue; } let u = (l - o) / d, v = (r - o) / d; if (u > v) [u, v] = [v, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, v); } return t0 < t1; };
    const [c, e] = h.corners; let best = [b], bl = 1e9; for (const w of [[], [c], [e], [c, e], [e, c]]) { const l = [a, ...w, b]; let L = 0, ok = true; for (let i = 1; i < l.length; i++) { if (hit(l[i - 1], l[i])) ok = false; L += Math.hypot(l[i].x - l[i - 1].x, l[i].z - l[i - 1].z); } if (!ok) L += 100; if (L < bl) { bl = L; best = [...w, b]; } } return best;
  }
  // like path(), for any mix of floors
  walk(p, goal) {
    if (this.hop && !goal.up) { const h = this.hop(p, goal, 60); if (h !== goal && !this.onStairs(p) && !this.upper(p)) return this.path(p, h) || [{ x: h.x, z: h.z }]; goal = h; } // by the bridge first, also when the way to it is open
    const up = goal.up || null, on = this.onStairs(p), cur = this.upper(p); if (!up && !cur && !on) return this.path(p, goal);
    const G = (a, b) => this.path(a, b) || [{ x: b.x, z: b.z }], B = { x: goal.x, z: goal.z }, climb = a => [...G(a, up.foot[0]), up.foot[1], up.exit, ...this.upstairs(up, up.exit, B)];
    if (cur && cur === up) return this.upstairs(up, p, B); if (on && on === up) return [up.exit, ...this.upstairs(up, up.exit, B)];
    const h = cur || on, down = h ? [...(cur ? this.upstairs(h, p, h.exit) : []), h.foot[1], h.foot[0]] : []; const a = h ? h.foot[0] : p; return [...down, ...(up ? climb(a) : G(a, B))];
  }

  // ---------- path-finding on a 1 m grid (ground level only) ----------
  buildNav() {
    const N = this.N = Math.floor(this.size), Nz = this.Nz = Math.floor(this.sizeZ), nav = this.nav = new Uint8Array(N * Nz), m = 0.44; // a bit more than a soldier's radius
    for (const b of this.boxes) {
      const g = this.height((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2); if (b.y1 < g + 0.55 || b.y0 > g + 1.7) continue;
      const a = v => Math.ceil(v + this.half - 0.5), c = v => Math.floor(v + this.half - 0.5), hz = this.halfZ;
      for (let j = Math.max(0, Math.ceil(b.z0 - m + hz - 0.5)); j <= Math.min(Nz - 1, Math.floor(b.z1 + m + hz - 0.5)); j++) for (let i = Math.max(0, a(b.x0 - m)); i <= Math.min(N - 1, c(b.x1 + m)); i++) nav[j * N + i] = 1;
    }
    if (this.shut) for (let j = 0; j < Nz; j++) for (let i = 0; i < N; i++) if (this.shut(i + 0.5 - this.half, j + 0.5 - this.halfZ)) nav[j * N + i] = 1;
    this.big = N * Nz > 3e6; const n = this.big ? 512 * 512 : N * Nz; this.g = new Float32Array(n); this.from = new Int32Array(n); this.seen = new Uint32Array(n); this.run = 0; this.budget = 0; // on a big map a search works in a window of 512 m
  }
  cellAt(x, z) { const N = this.N, i = Math.min(N - 1, Math.max(0, Math.floor(x + this.half))), j = Math.min(this.Nz - 1, Math.max(0, Math.floor(z + this.halfZ))); return j * N + i; }
  // closest free cell (index) around a point
  free(x, z, max = 14) {
    const N = this.N, c = this.cellAt(x, z); if (!this.nav[c]) return c; const ci = c % N, cj = (c / N) | 0;
    for (let r = 1; r <= max; r++) { let best = -1, bd = 1e9; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { if (Math.max(Math.abs(i), Math.abs(j)) !== r) continue; const a = ci + i, b = cj + j; if (a < 0 || b < 0 || a >= N || b >= this.Nz || this.nav[b * N + a]) continue; const d = i * i + j * j; if (d < bd) { bd = d; best = b * N + a; } } if (best >= 0) return best; }
    return c;
  }
  // like free(), but never picks a cell on the other side of a wall
  freeNear(p) {
    const N = this.N, c = this.cellAt(p.x, p.z); if (!this.nav[c]) return c; const ci = c % N, cj = (c / N) | 0, y = this.height(p.x, p.z) + 0.75, l = [];
    for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const a = ci + i, b = cj + j; if (a < 0 || b < 0 || a >= N || b >= this.Nz || this.nav[b * N + a]) continue; const x = a + 0.5 - this.half - p.x, z = b + 0.5 - this.halfZ - p.z; l.push([Math.hypot(x, z), x, z, b * N + a]); }
    l.sort((a, b) => a[0] - b[0]);
    for (const [d, x, z, n] of l) if (this.ray({ x: p.x, y, z: p.z }, { x: x / d, y: 0, z: z / d }, d, true) < 0) return n;
    return l.length ? l[0][3] : this.free(p.x, p.z);
  }
  place(v) { if (this.nav[this.cellAt(v.x, v.z)]) { const c = this.free(v.x, v.z); v.x = c % this.N + 0.5 - this.half; v.z = ((c / this.N) | 0) + 0.5 - this.halfZ; } return v; }
  clear(ax, az, bx, bz) { const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / 0.25); for (let k = 1; k < n; k++) if (this.nav[this.cellAt(ax + (bx - ax) * k / n, az + (bz - az) * k / n)]) return false; return true; }
  // waypoints [{x,z}...] from a to b, or null when the straight line is free
  path(a, b, maxNodes = this.nodes || 5000) {
    if (this.clear(a.x, a.z, b.x, b.z)) return null;
    const N = this.N, nav = this.nav, run = ++this.run, g = this.g, from = this.from, seen = this.seen, start = this.freeNear(a), goal = this.freeNear(b), gi = goal % N, gj = (goal / N) | 0;
    const h = c => { const x = Math.abs(c % N - gi), y = Math.abs(((c / N) | 0) - gj); return (x > y ? x + 0.41 * y : y + 0.41 * x) * 1.15; };
    const si = start % N, sj = (start / N) | 0, w = this.big ? c => (((c / N) | 0) & 511) * 512 + ((c % N) & 511) : c => c; const hc = [start], hf = [h(start)]; g[w(start)] = 0; from[w(start)] = -1; seen[w(start)] = run; let best = start, bh = hf[0], nodes = 0;
    const push = (c, f) => { let k = hc.length; hc.push(c); hf.push(f); while (k) { const p = (k - 1) >> 1; if (hf[p] <= f) break; hc[k] = hc[p]; hf[k] = hf[p]; k = p; } hc[k] = c; hf[k] = f; };
    const pop = () => { const r = hc[0], c = hc.pop(), f = hf.pop(), n = hc.length; if (n) { let k = 0; for (;;) { let q = 2 * k + 1; if (q >= n) break; if (q + 1 < n && hf[q + 1] < hf[q]) q++; if (hf[q] >= f) break; hc[k] = hc[q]; hf[k] = hf[q]; k = q; } hc[k] = c; hf[k] = f; } return r; };
    while (hc.length && nodes++ < maxNodes) {
      const c = pop(); if (c === goal) { best = c; break; }
      const ci = c % N, cj = (c / N) | 0, hh = h(c); if (hh < bh) { bh = hh; best = c; }
      for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) {
        if (!x && !y) continue; const i = ci + x, j = cj + y; if (i < 1 || j < 1 || i >= N - 1 || j >= this.Nz - 1 || (this.big && (i - si > 250 || si - i > 250 || j - sj > 250 || sj - j > 250))) continue;
        const n = j * N + i; if (nav[n] || (x && y && (nav[cj * N + i] || nav[j * N + ci]))) continue;
        const q = g[w(c)] + (x && y ? 1.414 : 1), k = w(n); if (seen[k] === run && g[k] <= q + 0.01) continue; // tolerance: g is stored in 32 bits
        seen[k] = run; g[k] = q; from[k] = c; push(n, q + h(n));
      }
    }
    const raw = []; for (let c = best; c >= 0; c = from[w(c)]) raw.push({ x: c % N + 0.5 - this.half, z: ((c / N) | 0) + 0.5 - this.halfZ }); raw.reverse();
    if (best === goal) raw.push({ x: b.x, z: b.z });
    // pull the string tight
    const out = []; let k = 0; if (raw.length && nav[this.cellAt(a.x, a.z)]) out.push(raw[0]);
     while (k < raw.length - 1) { let n = Math.min(raw.length - 1, k + 40); while (n > k + 1 && !this.clear(raw[k].x, raw[k].z, raw[n].x, raw[n].z)) n--; out.push(raw[n]); k = n; }
    return out;
  }
}
