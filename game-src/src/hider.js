// Leaves out what you cannot see: groups of houses behind other houses or a hill, and squares of forest behind a rise or behind so much forest that nothing shows through.
// A few groups are checked per frame with rays from the eye to their corners. Anything close by is always drawn, because its shadow could still be seen.
const hyp = Math.hypot, KEEP = 78;
export class Hider {
  // top: how high the forest stands above the ground
  constructor({ gy, W, top = 14 }) { this.gy = gy; this.W = W; this.top = top; this.houses = []; this.trees = []; this.small = []; this.parts = []; this.i = 0; this.j = 0; this.veg = null; this.on = true; this.d = { x: 0, y: 0, z: 0 }; this.stats = { rays: 0 }; }
  forest(l) { this.trees = l; }
  // g: { pts: [[x, y, z]...], full: [meshes], shell: [meshes], x, z, r }
  // a finished mesh: looked for by points all over it
  mesh(m, lift = 0.05) { const P = m.geometry.attributes.position.array, I = m.geometry.index ? m.geometry.index.array : null, n = I ? I.length : P.length / 3, s = m.geometry.boundingSphere, pts = []; for (let i = 0; i < 144; i++) { const k = Math.floor((i * 0.61803 % 1) * n), v = I ? I[k] : k; pts.push([P[v * 3], P[v * 3 + 1] + lift, P[v * 3 + 2]]); } this.group({ x: s.center.x, z: s.center.z, r: s.radius, pts, full: [m], shell: [] }); }
  group(g) { g.miss = 0; g.at = 0; g.hid = false; g.lvl = -1; this.houses.push(g); }
  // does the ground, a wall or a lot of forest stand between e and p? own: leave the last metres before p out
  blocked(e, x, y, z, own, boxes = true) {
    const dx = x - e.x, dy = y - e.y, dz = z - e.z, L = hyp(dx, dy, dz), V = this.veg; this.stats.rays++; if (L < own + 2) return false; let wood = 0; const st = Math.max(7, L / 60);
    for (let t = 6; t < L - own; t += st) { const k = t / L, X = e.x + dx * k, Z = e.z + dz * k, a = e.y + dy * k - this.gy(X, Z); if (a < -1.2) return true; if (V && a < this.top * 0.8) { const v = V.g[Math.floor((Z + V.hz) / V.c) * V.n + Math.floor((X + V.hx) / V.c)]; if (v && (wood += st) > 150) return true; } }
    if (boxes) { const d = this.d; d.x = dx / L; d.y = dy / L; d.z = dz / L; if (this.W.ray(e, d, L - own, true) >= 0) return true; } return false;
  }
  // every frame. e: the eye, high: flying, so nothing gets hidden by what stands on the ground
  tick(e, high) {
    const H = this.houses, T = this.trees; this.stats.rays = 0;
    for (let n = 0; n < 6 && H.length; n++) { const g = H[this.i = (this.i + 1) % H.length], D = hyp(g.x - e.x, g.z - e.z) - g.r, lvl = D > 270 ? 1 : 0; let hid = false; if (this.on && D > KEEP) { const L = g.pts.length, m = Math.min(L, 18); let seen = false; for (let k = 0; k < m && !seen; k++) { const q = g.pts[g.at]; if (this.blocked(e, q[0], q[1], q[2], 1.2, !high)) g.at = (g.at + 1) % L; else seen = true; } g.miss = seen ? 0 : g.miss + m; hid = g.miss >= L; } else g.miss = 0; /* gone only when none of its points was seen in a whole round, back at the first one that is */ if (hid !== g.hid || lvl !== g.lvl) { g.hid = hid; g.lvl = lvl; for (const m of g.full) m.visible = !hid && !(lvl && g.shell.length); for (const m of g.shell) m.visible = !hid && !!lvl; } }
    for (let n = 0; n < 9 && T.length; n++) { const g = T[this.j = (this.j + 1) % T.length], D = hyp(g.x - e.x, g.z - e.z) - g.r, lvl = D < 95 ? 0 : D < 300 ? 1 : 2; let hid = false; if (this.on && D > KEEP) { hid = true; const s = g.r * 0.66; for (let k = 0; k < 9 && hid; k++) { const q = (k + (g.last || 0)) % 9, x = g.x + ((q % 3) - 1) * s, z = g.z + (Math.floor(q / 3) - 1) * s, y = this.gy(x, z); if (!this.blocked(e, x, y + (q % 2 ? this.top + 1 : this.top * 0.75), z, 30, false)) { hid = false; g.last = q; } } }
      if (hid !== g.hid || lvl !== g.l) { g.hid = hid; g.l = lvl; for (const m of g.near) { m.visible = !hid && lvl < 2; if (lvl < 2) m.geometry = m.userData.g[lvl]; m.castShadow = lvl === 0; } const S = g.sup, one = S.cells.every(c => c.l === 2); for (const m of S.m) m.visible = one && S.cells.some(c => !c.hid); if (one !== S.one || !one) { S.one = one; for (const c of S.cells) for (const m of c.far) m.visible = !one && !c.hid && c.l === 2; } if (g.bush) g.bush.visible = !hid && D < 170; } }
  }
  nearUpdate(p) { for (const g of this.parts) for (const m of g.children) { const s = m.geometry.boundingSphere; m.visible = hyp(s.center.x - p.x, s.center.z - p.z) < g.far + s.radius * 0.6; } for (const m of this.small) { const s = m.boundingSphere; m.visible = hyp(s.center.x - p.x, s.center.z - p.z) < m.userData.near + s.radius; } }
}
