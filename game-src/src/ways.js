// Which way a squad goes to a far place: along woods, walls and hedges, round open fields and round what the enemy holds. Squads avoid the way another one has just taken, so an attack
// comes from more than one side. A coarse grid for the whole map; squadai.js works out the last details of every 45 m itself.
import * as THREE from 'three';
const C = 12, flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), clamp = (v, a, b) => v < a ? a : v > b ? b : v, V = (x, z) => new THREE.Vector3(x, 0, z);
export class Ways {
  constructor(M) {
    this.M = M; const W = M.world, T = M.tac, n = this.n = Math.floor(W.size / C), nz = this.nz = Math.floor(W.sizeZ / C), c = this.c = new Float32Array(n * nz), H = W.height; this.hx = W.half; this.hz = W.halfZ; this.g = new Float32Array(n * nz); this.from = new Int32Array(n * nz); this.seen = new Uint32Array(n * nz); this.run = 0; this.used = [new Float32Array(n * nz).fill(-1e3), new Float32Array(n * nz).fill(-1e3)]; this.who = [new Int32Array(n * nz), new Int32Array(n * nz)]; this.id = 0; this.queue = []; this.busy = null;
    for (let j = 0; j < nz; j++) for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * C - this.hx, z = (j + 0.5) * C - this.hz, k = j * n + i; let s = 0, m = 0; for (const a of [-4, 0, 4]) for (const b of [-4, 0, 4]) { s += T.cost[T.idx({ x: x + a, z: z + b })]; m++; }
      const o = clamp((s / m - 1) / 1.6, 0, 1), up = Math.hypot(H(x + 6, z) - H(x - 6, z), H(x, z + 6) - H(x, z - 6)) / 12; let q = 1 + o * o * 2.1 + Math.max(0, up - 0.25) * 5; if (up > 1.1) q += 12;
      if (M.map.shut || W.shut) { const wet = (a, b) => W.shut(x + a, z + b); if (wet(0, 0)) { let deck = false; for (const a of [-5, 0, 5]) for (const b of [-5, 0, 5]) if (!wet(a, b)) deck = true; let across = false; if (deck) for (const a of [-5, 0, 5]) if (!wet(a, -6) && !wet(a, 0) && !wet(a, 6)) across = true; q = across ? 1.6 : 0; } } // water, unless a bridge or the ford leads through
      c[k] = q; }
  }
  at(p) { return clamp(Math.floor((p.z + this.hz) / C), 1, this.nz - 2) * this.n + clamp(Math.floor((p.x + this.hx) / C), 1, this.n - 2); }
  dry(k) { if (this.c[k]) return k; const n = this.n; for (let r = 1; r < 6; r++) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const m = k + j * n + i; if (Math.max(Math.abs(i), Math.abs(j)) === r && this.c[m]) return m; } return k; }
  // asks for a way. It is worked out over a few frames so the game never stutters; the squad finds it in sq.way
  ask(a, b, sq) { if (this.queue.some(q => q.sq === sq)) return; this.queue.push({ a: a.clone(), b: b.clone(), sq }); }
  tick() { if (!this.busy) { const q = this.queue.shift(); if (!q) return; this.busy = { sq: q.sq, it: this.find(q.a, q.b, q.sq) }; } const r = this.busy.it.next(); if (r.done) { this.busy.sq.way = r.value; this.busy.sq.wi = 0; this.busy = null; } }
  waiting(sq) { return (this.busy && this.busy.sq === sq) || this.queue.some(q => q.sq === sq); }
  // → places to pass, the last one is b. sq: whose way this is
  *find(a, b, sq) {
    const { n, nz, c, g, from, seen } = this, M = this.M, now = M.time, t = sq.team, U = this.used[t], O = this.who[t], run = ++this.run, me = sq.wayId || (sq.wayId = ++this.id), s = this.dry(this.at(a)), e = this.dry(this.at(b)), ei = e % n, ej = (e / n) | 0, heap = [], sign = t ? -1 : 1, cq = M.cq, K = [];
    if (cq) for (const q of cq.points) if (q.owner === 1 - t && flat(q, b) > q.r + 15) K.push([q.x, q.z, (q.r + 55) ** 2, 4]); for (const v of sq.contacts.values()) if (now - v.t < 30) K.push([v.pos.x, v.pos.z, 3000, 2.5]);
    const h = k => { const x = Math.abs(k % n - ei), y = Math.abs(((k / n) | 0) - ej); return Math.max(x, y) + Math.min(x, y) * 0.41; };
    const push = (k, f) => { let q = heap.length; heap.push([f, k]); while (q) { const p = (q - 1) >> 1; if (heap[p][0] <= f) break; heap[q] = heap[p]; q = p; } heap[q] = [f, k]; }, pop = () => { const r = heap[0], l = heap.pop(), m = heap.length; if (m) { let k = 0; for (;;) { let q = 2 * k + 1; if (q >= m) break; if (q + 1 < m && heap[q + 1][0] < heap[q][0]) q++; if (heap[q][0] >= l[0]) break; heap[k] = heap[q]; k = q; } heap[k] = l; } return r[1]; };
    g[s] = 0; from[s] = -1; seen[s] = run; push(s, h(s)); let best = s, bh = h(s), k = 0;
    while (heap.length && k++ < 9000) { if (k % 260 === 0) yield;
      const q = pop(); if (q === e) { best = q; break; } const d = h(q); if (d < bh) { bh = d; best = q; } const ci = q % n, cj = (q / n) | 0;
      for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) { if (!x && !y) continue; const i = ci + x, j = cj + y; if (i < 1 || j < 1 || i >= n - 1 || j >= nz - 1) continue; const m = j * n + i; let w = c[m]; if (!w || (x && y && (!c[cj * n + i] || !c[j * n + ci]))) continue;
        if (O[m] !== me && now - U[m] < 100) w += 1.1; if (cq) { const X = (i + 0.5) * C - this.hx, Z = (j + 0.5) * C - this.hz; if (cq.line.at(X, Z) * sign < -0.25) w += 0.7; for (const p of K) if ((X - p[0]) ** 2 + (Z - p[1]) ** 2 < p[2]) w += p[3]; }
        const f = g[q] + (x && y ? 1.414 : 1) * w; if (seen[m] === run && g[m] <= f + 0.01) continue; seen[m] = run; g[m] = f; from[m] = q; push(m, f + h(m)); } }
    const R = []; for (let q = best; q >= 0; q = from[q]) { R.push(q); U[q] = now; O[q] = me; } R.reverse(); const o = []; for (let i = 3; i < R.length - 2; i++) if (i % 4 === 3 || c[R[i]] === 1.6) { const q = R[i]; o.push(V((q % n + 0.5) * C - this.hx, (((q / n) | 0) + 0.5) * C - this.hz)); } o.push(V(b.x, b.z)); o.to = V(b.x, b.z); o.cells = R.length; return o;
  }
}
