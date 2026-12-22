// Valley: a 1.2 km European countryside map. A town with a church, two farms, a hamlet and a radio outpost on a ridge,
// joined by roads and split by fields, hedgerows and woods. Every house can be entered (doors, window openings, stairs).
import * as THREE from 'three';
import { Terrain } from './world.js';
import { makeNoise, mulberry } from './noise.js';
import { BoxWorld } from './boxworld.js';
import { Builder, withDetail, wallDetail, chunked, lodUpdate } from './build.js';
import { NearLeaves } from './leaves.js';
import { dress } from './housedress.js';
import { merge, bx as vb, cyl as vc, cb as vcb, rod as vrod } from './vehmodels.js';
import { split } from './cheapshade.js';

const S = 1200, H2 = S / 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const SITES = [ // flat ground for buildings: center, flat radius, blend radius
  { n: 'town', x: 0, z: 0, r: 122, b: 60 }, { n: 'west farm', x: -330, z: 160, r: 42, b: 40 }, { n: 'east farm', x: 300, z: 230, r: 42, b: 40 },
  { n: 'hamlet', x: -270, z: -260, r: 40, b: 40 }, { n: 'outpost', x: 200, z: -290, r: 30, b: 45 }];
// the airfield south of your base: level ground, and the runway along x
export const STRIP = { x0: -600, x1: 600, z0: 470, z1: 600, rz: 536, rw: 34, rx: 565 };
const stripD = (x, z, far = 0) => Math.hypot(Math.max(0, Math.abs(x) - 600 - far), Math.max(0, STRIP.z0 - z, z - STRIP.z1));
export const PLACES = { town: { x: 0, z: 0, r: 135 }, farms: { x: -330, z: 160, r: 105 }, ridge: { x: 200, z: -290, r: 105 } };
const ROADS = [ // [width, points]
  [6.4, [[-620, 70], [-480, 95], [-390, 95], [-300, 88], [-210, 40], [-122, 0], [122, 0], [200, -8], [290, 60], [360, 150], [470, 180], [620, 160]]],
  [5.2, [[40, 0], [40, -112], [70, -190], [150, -245], [200, -262], [290, -330], [330, -450], [350, -620]]],
  [5.2, [[-34, 0], [-34, 112], [-60, 200], [-40, 330], [-80, 440], [-60, 500]]],
  [3.6, [[-390, 95], [-345, 125], [-335, 165]]], [3.6, [[360, 150], [325, 190], [305, 225]]], [3.6, [[40, -112], [-60, -175], [-170, -205], [-262, -240], [-330, -330], [-400, -480]]]];
const FIELDS = [ // center, size, crop
  [-215, -75, 150, 100, 'wheat'], [-430, 5, 170, 110, 'plow'], [-195, 185, 140, 130, 'barley'], [-445, 300, 170, 120, 'wheat'], [-250, 330, 160, 110, 'rape'], [165, 130, 130, 120, 'wheat'], [455, 60, 170, 110, 'rape'],
  [450, 310, 150, 140, 'plow'], [210, 375, 200, 110, 'barley'], [45, 235, 120, 120, 'pasture'], [-110, -300, 110, 110, 'plow'], [-430, -140, 150, 120, 'barley'], [-60, -120, 100, 76, 'pasture'], [330, -80, 150, 90, 'pasture'], [60, 420, 90, 110, 'wheat']];
const WOODS = [[-440, -430, 150, 100], [430, -440, 150, 110], [90, -430, 130, 85], [500, -150, 80, 110], [-535, 190, 50, 90], [285, -215, 60, 40], [110, -300, 40, 60]];
const CROP = { wheat: '#b8a066', plow: '#7a6248', barley: '#98a066', rape: '#bdb04a', pasture: '#7c8a52' };

export function buildValley(scene, hq) {
  const N = makeNoise(77), rng = mulberry(11), segD = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); };
  const roadD = (x, z) => { let m = 1e9; for (const [w, p] of ROADS) for (let i = 1; i < p.length; i++) m = Math.min(m, segD(x, z, p[i - 1], p[i]) - w / 2); return m; };
  const big = (x, z) => 14 + N.fbm(x / 420, z / 420, 3) * 22 + 30 * Math.exp(-((segD(x, z, [60, -400], [330, -230]) / 95) ** 2)) + 13 * Math.exp(-((segD(x, z, [-560, 230], [-430, 420]) / 90) ** 2)) + smooth(480, 600, Math.max(Math.abs(x), Math.abs(z))) * 34;
  for (const s of SITES) s.y = big(s.x, s.z);
  STRIP.y = big(0, 440) - 1; const hf = (x, z) => {
    let h = big(x, z) + N.fbm(x / 70, z / 70, 3) * 3.2 * smooth(2, 26, roadD(x, z));
    for (const s of SITES) h = s.y + (h - s.y) * smooth(s.r, s.r + s.b, Math.hypot(x - s.x, z - s.z)); return STRIP.y + (h - STRIP.y) * smooth(2, 62, stripD(x, z, 1900));
  };
  const terrain = new Terrain({ size: S, segments: hq ? 260 : 200, heightFn: hf, colorFn: c => c.setRGB(1, 1, 1) }), gy = (x, z) => terrain.height(x, z);
  const W = new BoxWorld(S, gy), cover = [], prints = [], trees = [], cov = (x, z, h) => { const c = { p: new THREE.Vector3(x, gy(x, z), z), h, taken: null }; cover.push(c); return c; };
  const siteD = (x, z) => { let m = 1e9; for (const s of SITES) m = Math.min(m, Math.hypot(x - s.x, z - s.z) - s.r); return Math.min(m, stripD(x, z) - 1); };

  // ---------- ground picture: base colors, fields, roads ----------
  const K = 2048, k = K / S, cv = document.createElement('canvas'); cv.width = cv.height = K; const g = cv.getContext('2d', { willReadFrequently: true }), px = v => (v + H2) * k;
  { const M = 512, im = g.createImageData(M, M), t = document.createElement('canvas'); t.width = t.height = M;
    for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const x = (i + 0.5) / M * S - H2, z = (j + 0.5) / M * S - H2, n = N.fbm(x / 60, z / 60, 3), sl = Math.hypot(gy(x + 3, z) - gy(x - 3, z), gy(x, z + 3) - gy(x, z - 3)) / 6, r = smooth(0.42, 0.65, sl), o = (j * M + i) * 4; let w = 0; for (const f of WOODS) w = Math.max(w, 1 - smooth(0.8, 1.15, Math.hypot((x - f[0]) / f[2], (z - f[1]) / f[3])));
      const R = 116 + n * 36, G = 121 + n * 22, B = 74 + n * 16; im.data[o] = (R + (124 - R) * r) * (1 - w * 0.32); im.data[o + 1] = (G + (116 - G) * r) * (1 - w * 0.34); im.data[o + 2] = (B + (98 - B) * r) * (1 - w * 0.2); im.data[o + 3] = 255; }
    t.getContext('2d').putImageData(im, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(t, 0, 0, K, K); }
  const inField = (x, z, m = 0) => FIELDS.find(f => Math.abs(x - f[0]) < f[2] / 2 - m && Math.abs(z - f[1]) < f[3] / 2 - m);
  for (const [x, z, w, d, c] of FIELDS) { const lx = px(x - w / 2), lz = px(z - d / 2); g.fillStyle = CROP[c]; g.globalAlpha = 0.93; g.fillRect(lx, lz, w * k, d * k); g.globalAlpha = 1;
    if (c !== 'pasture') { const v = w < d, n = Math.round((v ? w : d) / 2.2); for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? 'rgba(255,240,190,.09)' : 'rgba(40,25,5,.16)'; if (v) g.fillRect(lx + i * w * k / n, lz, w * k / n * 0.55, d * k); else g.fillRect(lx, lz + i * d * k / n, w * k, d * k / n * 0.55); } } }
  g.lineJoin = g.lineCap = 'round'; const line = (p, w, c, dash) => { g.strokeStyle = c; g.lineWidth = w * k; g.setLineDash(dash ? dash.map(v => v * k) : []); g.beginPath(); p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](px(q[0]), px(q[1]))); g.stroke(); };
  for (const [w, p] of ROADS) line(p, w + 3.4, 'rgba(128,112,82,.55)');
  g.fillStyle = '#8f8a7e'; for (const s of SITES) if (s.n === 'town') { g.fillRect(px(-104), px(-7.5), 208 * k, 15 * k); g.fillRect(px(32), px(-104), 16 * k, 104 * k); g.fillRect(px(-42), 0 + px(0), 16 * k, 104 * k); g.fillRect(px(-21), px(-25), 42 * k, 48 * k); } else { const q = g.createRadialGradient(px(s.x), px(s.z), 4, px(s.x), px(s.z), s.r * k); q.addColorStop(0, 'rgba(133,115,84,.95)'); q.addColorStop(0.6, 'rgba(128,112,80,.6)'); q.addColorStop(1, 'rgba(120,110,70,0)'); g.fillStyle = q; g.fillRect(px(s.x - s.r), px(s.z - s.r), 2 * s.r * k, 2 * s.r * k); }
  for (const [w, p] of ROADS) if (w > 4) line(p, w, '#5d5e5e'); else { line(p, w, '#8d7a58'); line(p, 0.8, '#7b8148'); }
  line(ROADS[0][1], 0.22, '#d9d6c6', [3, 4]);
  g.setLineDash([]); g.strokeStyle = 'rgba(70,66,58,.35)'; g.lineWidth = 1; for (let i = 0; i <= 21; i++) { g.beginPath(); g.moveTo(px(-21 + i * 2), px(4)); g.lineTo(px(-21 + i * 2), px(23)); g.moveTo(px(-21 + i * 2), px(-25)); g.lineTo(px(-21 + i * 2), px(-4)); g.stroke(); }
  const pix = g.getImageData(0, 0, K, K).data, tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  terrain.mesh.material.dispose(); terrain.mesh.material = withDetail(new THREE.MeshLambertMaterial({ map: tex }), 0.42, 0.42); terrain.mesh.renderOrder = 5; scene.add(split(terrain.mesh, 300)); // the ground is drawn last, so nothing is painted under houses and people

  // ---------- builders ----------
  const B = new Builder(), roofB = new Builder(), near = new Builder(), fine = new Builder(), KIND = { plaster: 1, stone: 2, wood: 3 }, solid = (x0, x1, y0, y1, z0, z1, o) => W.add(Object.assign({ x0, x1, y0, y1, z0, z1, m: o && o.walk ? 'wood' : MT }, o)); let MT = 'plaster'; // MT: what the things being built are made of, for bullet strikes
  const shade = (c, f) => '#' + new THREE.Color(c).multiplyScalar(f).getHexString();
  // local → world for a building turned by quarter turns (front: 0 south, 1 east, 2 north, 3 west)
  const frame = (cx, cz, base, f) => {
    const T = (x, z) => f === 0 ? [cx + x, cz + z] : f === 1 ? [cx + z, cz - x] : f === 2 ? [cx - x, cz - z] : [cx - z, cz + x];
    const bx = (x0, x1, y0, y1, z0, z1, col, o) => { const a = T(x0, z0), b = T(x1, z1), X0 = Math.min(a[0], b[0]), X1 = Math.max(a[0], b[0]), Z0 = Math.min(a[1], b[1]), Z1 = Math.max(a[1], b[1]); B.kind = o ? (o.walk ? 3 : KIND[MT] || 0) : 0; if (col) B.box(X0, X1, base + y0, base + y1, Z0, Z1, col, y0 > 1); B.kind = 0; if (o) solid(X0, X1, base + y0, base + y1, Z0, Z1, o === true ? null : o); };
    // small parts that are only drawn when you are close
    const part = G => (x0, x1, y0, y1, z0, z1, col, k = 0) => { const a = T(x0, z0), b = T(x1, z1); G.kind = k; G.box(Math.min(a[0], b[0]), Math.max(a[0], b[0]), base + y0, base + y1, Math.min(a[1], b[1]), Math.max(a[1], b[1]), col, true); G.kind = 0; }, nb = part(near), nf = part(fine);
    return { nb, nf, T, bx, v: (x, y, z) => { const a = T(x, z); return [a[0], base + y, a[1]]; } };
  };
  // one wall along x or z with openings [{c, w, y0, y1}] cut out of it
  const wall = (F, axis, from, to, at0, at1, y, h, col, ops, trim, out) => {
    const put = (a, b, y0, y1, c, o, p = 0) => axis === 'x' ? F.bx(a, b, y0, y1, at0 - p, at1 + p, c, o) : F.bx(at0 - p, at1 + p, y0, y1, a, b, c, o); let x = from;
    for (const o of ops.slice().sort((a, b) => a.c - b.c)) {
      const l = o.c - o.w / 2, r = o.c + o.w / 2; if (l > x) put(x, l, y, y + h, col, true); if (o.y0 > 0) put(l, r, y, y + o.y0, col, true); if (o.y1 < h) put(l, r, y + o.y1, y + h, col, true); x = r;
      if (trim) { const t = trim.c; put(l - 0.12, l, y + o.y0, y + o.y1 + 0.12, t, null, 0.04); put(r, r + 0.12, y + o.y0, y + o.y1 + 0.12, t, null, 0.04); put(l, r, y + o.y1, y + o.y1 + 0.12, t, null, 0.04); if (o.y0 > 0) put(l - 0.15, r + 0.15, y + o.y0 - 0.09, y + o.y0, t, null, 0.09);
        if (o.y0 > 0 && trim.sh) for (const [a, b] of [[l - 0.12 - o.w * 0.5, l - 0.14], [r + 0.14, r + 0.12 + o.w * 0.5]]) { const p0 = out > 0 ? at1 : at0 - 0.07, p1 = p0 + 0.07; axis === 'x' ? F.bx(a, b, y + o.y0 - 0.02, y + o.y1 + 0.05, p0, p1, trim.sh) : F.bx(p0, p1, y + o.y0 - 0.02, y + o.y1 + 0.05, a, b, trim.sh); } }
    }
    if (x < to) put(x, to, y, y + h, col, true);
  };
  const gable = (F, w, d, y, rh, col, wallC, ov = 0.45) => { // ridge along local x
    const a = w / 2, b = d / 2, e = ov * rh / b, q = roofB, U = v => v / 2.4; const p = [[-a - ov, y - e, b + ov], [a + ov, y - e, b + ov], [a + ov, y + rh, 0], [-a - ov, y + rh, 0]].map(v => F.v(...v)), n = [[a + ov, y - e, -b - ov], [-a - ov, y - e, -b - ov], [-a - ov, y + rh, 0], [a + ov, y + rh, 0]].map(v => F.v(...v)), L = Math.hypot(b, rh), uv = [[0, 0], [U(w), 0], [U(w), U(L)], [0, U(L)]];
    q.quad(...p, col, uv); q.quad(...n, col, uv); const lo = v => [v[0], v[1] - 0.12, v[2]]; q.quad(...p.map(lo).reverse(), shade(col, 0.5), uv); q.quad(...n.map(lo).reverse(), shade(col, 0.5), uv);
    B.kind = KIND[MT] || 0; B.tri(F.v(-a, y, -b), F.v(-a, y, b), F.v(-a, y + rh - 0.1, 0), wallC); B.tri(F.v(a, y, b), F.v(a, y, -b), F.v(a, y + rh - 0.1, 0), wallC); B.kind = 0; F.bx(-a, a, y, y + rh * 0.55, -b * 0.5, b * 0.5, null, true);
  };
  const FH = 3.05, T = 0.3;
  const win = (c, w = 1.1) => ({ c, w, y0: 0.95, y1: 2.2 }), door = c => ({ c, w: 1.6, y0: 0, y1: 2.25 });
  function corners(F, w, d) { for (const [x, z] of [[-w / 2 - 0.7, -d / 2 + 0.9], [w / 2 + 0.7, d / 2 - 0.9], [-w / 2 + 0.9, d / 2 + 0.7], [w / 2 - 0.9, -d / 2 - 0.7], [w / 2 + 0.7, -d / 2 + 0.9], [-w / 2 - 0.7, d / 2 - 0.9]]) { const p = F.T(x, z); cov(p[0], p[1], 3); } }
  function print(F, w, d) { const a = F.T(-w / 2, -d / 2), b = F.T(w / 2, d / 2); prints.push({ x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), z0: Math.min(a[1], b[1]), z1: Math.max(a[1], b[1]) }); }
  // tell the soldiers about a building: its rooms, doors, windows and stairs
  const enter = (F, w, d, y, fl, doors) => {
    const a = w / 2, b = d / 2, P = (x, z) => { const p = F.T(x, z); return { x: p[0], z: p[1] }; }, R = (x0, x1, z0, z1) => { const p = P(x0, z0), q = P(x1, z1); return { x0: Math.min(p.x, q.x), x1: Math.max(p.x, q.x), z0: Math.min(p.z, q.z), z1: Math.max(p.z, q.z) }; };
    const H = W.addHouse({ ...R(-a, a, -b, b), y, fl, mid: P(0.5, 0.5), win: [], rooms: [[P(a - 1.5, 0.5), P(-a + 1.5, b - 1.5), P(a - 1.5, -b + 1.5), P(0.5, b - 1.5)]], doors: doors.map(([c, s]) => ({ in: P(c, s * (b - 1.5)), at: P(c, s * b), side: [P(c - 1.5, s * (b + 0.75)), P(c + 1.5, s * (b + 0.75)), P(c - 2.6, s * (b + 0.8)), P(c + 2.6, s * (b + 0.8))] })) });
    H.window = (x, z, nx, nz, lvl) => { const p = P(x, z), n = P(nx, nz), o = P(0, 0); let c; if (lvl) { c = { p: new THREE.Vector3(p.x, y + FH, p.z), h: 0.95, taken: null }; c.p.up = H; cover.push(c); } else c = cov(p.x, p.z, 0.95); c.house = H; c.nx = n.x - o.x; c.nz = n.z - o.z; H.win.push(c); };
    if (fl > 1) { const sx = -a + 1.5, hx = sx + 2.95, sz = -b + 0.3, hz = sz + 1.35; H.zone = R(-a, hx, -b, hz + 0.25); H.strip = R(-a, sx + 0.1, -b, hz - 0.1); H.hole = R(sx - 0.33, hx + 0.1, -b - 1, hz + 0.4); H.foot = [P(sx, hz + 0.85), P(sx - 0.6, sz + 0.68)]; H.exit = P(hx + 0.5, sz + 0.68); H.corners = [P(hx + 0.5, hz + 0.55), P(sx - 0.55, hz + 0.55)]; H.inHole = (x, z) => x > sx - 0.4 && x < hx + 0.2 && z < hz + 0.4; H.rooms.push([P(a - 1.3, 0.5), P(-a + 1.4, b - 1.4), P(a - 1.3, -b + 1.3), P(0, b - 1.4)].map(q => Object.assign(q, { up: H }))); }
    return H;
  };
  const clash = (cx, cz, w, d, f, m = 1.2) => { if (f % 2) [w, d] = [d, w]; return prints.some(p => cx - w / 2 - m < p.x1 && cx + w / 2 + m > p.x0 && cz - d / 2 - m < p.z1 && cz + d / 2 + m > p.z0); };

  // w and d must be even, cx and cz whole numbers (keeps doors lined up with the path grid)
  function house(cx, cz, f, w, d, fl, st) {
    MT = st.flat ? 'stone' : 'plaster';
    const F = frame(cx, cz, gy(cx, cz) + 0.02, f), a = w / 2, b = d / 2, two = fl > 1, top = 0.12 + fl * FH, trim = { c: st.trim, sh: st.sh }; print(F, w, d); corners(F, w, d);
    F.bx(-a, a, -1.2, 0.12, -b, b, st.floor || '#7d6248', { walk: true }); F.bx(-a - 0.06, a + 0.06, -1.2, 0.5, b, b + 0.06, st.base); F.bx(-a - 0.06, a + 0.06, -1.2, 0.5, -b - 0.06, -b, st.base); F.bx(-a - 0.06, -a, -1.2, 0.5, -b, b, st.base); F.bx(a, a + 0.06, -1.2, 0.5, -b, b, st.base);
    let H; const dc = -a + 2.5 + Math.floor(rng() * (w - 5)), xs = []; for (let x = -a + 1.6; x <= a - 1.5; x += 2.4) xs.push(x); const back = 0.5 * (rng() < 0.5 ? -1 : 1), sx = -a + T + 1.2, sz = -b + T;
    for (let i = 0; i < fl; i++) {
      const y = 0.12 + i * FH, front = i ? xs.map(x => win(x)) : [door(dc), ...xs.filter(x => Math.abs(x - dc) > 2.05).map(x => win(x))];
      const rear = i || !two ? xs.map(x => win(x)).filter(o => i || Math.abs(o.c - back) > 2) : xs.filter(x => x > sx + 4.4).map(x => win(x)); if (!i) { const c = two ? a - 2.5 + (a % 1) : back; const q = rear.filter(o => Math.abs(o.c - c) > 2.05); rear.length = 0; rear.push(door(c), ...q); H = enter(F, w, d, F.v(0, 0.12, 0)[1], fl, [[dc, 1], [c, -1]]); }
      wall(F, 'x', -a, a, b - T, b, y, FH, st.wall, front, trim, 1); wall(F, 'x', -a, a, -b, -b + T, y, FH, st.wall, rear, trim, -1);
      const side = d > 7 ? [win(b * 0.4), win(-b * 0.4 + (two ? 0.6 : 0))] : [win(0.2)]; wall(F, 'z', -b + T, b - T, -a, -a + T, y, FH, st.wall, side, trim, -1); wall(F, 'z', -b + T, b - T, a - T, a, y, FH, st.wall, side, trim, 1);
      for (const [l, q] of [[front, 1], [rear, -1]]) for (const o of l) { const z = q * (b - T - 0.7); if (o.y0 && !(i && H.inHole(o.c, z))) H.window(o.c, z, 0, q, i); } for (const o of side) for (const q of [-1, 1]) { const x = q * (a - T - 0.7); if (!(i && H.inHole(x, o.c))) H.window(x, o.c, q, 0, i); }
      const c0 = y + FH - 0.2, c1 = y + FH, wood = '#8a6c4c'; // ceiling, with a stair hole on the lower floor
      if (two && i === 0) {
        const hx = sx + 2.95, hz = sz + 1.35; F.bx(-a + T, sx, c0, c1, -b + T, b - T, wood, { walk: true }); F.bx(hx, a - T, c0, c1, -b + T, b - T, wood, { walk: true }); F.bx(sx, hx, c0, c1, hz, b - T, wood, { walk: true });
        for (let s = 0; s < 9; s++) F.bx(sx + s * 0.31, s === 8 ? hx + 0.02 : sx + (s + 1) * 0.31 + 0.02, 0.12, 0.12 + (s + 1) * 0.31, sz, hz, s % 2 ? '#7a5c40' : '#84664a', { walk: true });
        F.bx(sx, hx, c1 + 0.8, c1 + 0.88, hz, hz + 0.07, '#5d442e'); for (let s = 0; s < 4; s++) F.bx(sx + s * 0.95, sx + s * 0.95 + 0.06, c1, c1 + 0.8, hz, hz + 0.06, '#5d442e'); F.bx(sx, hx, c1, c1 + 0.9, hz, hz + 0.07, null, true);
      } else F.bx(-a + T, a - T, c0, c1, -b + T, b - T, wood, { walk: true });
    }
    // a little furniture
    { const x = a - 1.7, z = b - 1.9; if (Math.abs(x - dc) > 2.2) { F.bx(x - 0.7, x + 0.7, 0.84, 0.92, z - 0.45, z + 0.45, '#6e5034'); for (const [i, j] of [[-0.6, -0.36], [0.54, -0.36], [-0.6, 0.3], [0.54, 0.3]]) F.bx(x + i, x + i + 0.07, 0.12, 0.84, z + j, z + j + 0.07, '#5b412a'); F.bx(x - 0.7, x + 0.7, 0.12, 0.92, z - 0.45, z + 0.45, null, true); } }
    if (st.flat) { F.bx(-a - 0.2, a + 0.2, top, top + 0.25, -b - 0.2, b + 0.2, shade(st.wall, 0.8), { walk: true }); } else { gable(F, w, d, top, d * 0.42, st.roof, st.wall); const c = a * 0.55; F.bx(c - 0.35, c + 0.35, top, top + d * 0.42 + 0.7, -b * 0.35 - 0.35, -b * 0.35 + 0.35, '#8a5a44'); }
    dress(F, { a, b, fl, FH, top, st, xs, dc, back: two ? a - 2.5 + (a % 1) : back, two, sx, rng: mulberry(Math.round(cx * 31 + cz * 517) + 9001), near, chim: st.flat ? null : a * 0.55, rise: d * 0.42 });
  }
  function barn(cx, cz, f, w = 12, d = 18) {
    MT = 'wood';
    const F = frame(cx, cz, gy(cx, cz) + 0.02, f), a = w / 2, b = d / 2, c = '#7c4a34', big = { c: 0.5, w: 4, y0: 0, y1: 3.4 }; print(F, w, d); corners(F, w, d); F.bx(-a, a, -1.2, 0.08, -b, b, '#8b7a58', { walk: true });
    for (const [p, q, o] of [[b - T, b, 1], [-b, -b + T, -1]]) wall(F, 'x', -a, a, p, q, 0.08, 4.2, c, [big], { c: '#d8d2c2' }, o); for (const [p, q, o] of [[-a, -a + T, -1], [a - T, a, 1]]) wall(F, 'z', -b + T, b - T, p, q, 0.08, 4.2, c, [win(-4), win(4)], { c: '#d8d2c2' }, o);
    { const H = enter(F, w, d, F.v(0, 0.08, 0)[1], 1, [[big.c, 1], [big.c, -1]]); for (const D of H.doors) D.side = D.side.map((q, i) => { const k = [-2.7, 2.7, -3.8, 3.8][i], p = F.T(big.c + k, (D === H.doors[0] ? 1 : -1) * (b + 0.75)); return { x: p[0], z: p[1] }; }); for (const q of [-1, 1]) for (const z of [-4, 4]) if (![[-1, -4], [1, 4]].some(e => e[0] === q && e[1] === z)) H.window(q * (a - T - 0.7), z, q, 0, 0); }
    const R = frame(cx, cz, gy(cx, cz) + 0.02, (f + 1) % 4); gable(R, d, w, 4.28, 3.6, '#6d5a52', c);
    for (const [x, z] of [[-a + 1.6, -4], [-a + 1.6, -2.5], [a - 1.6, 3], [a - 1.6, 4.6]]) F.bx(x - 0.9, x + 0.9, 0.08, 1.2, z - 0.7, z + 0.7, '#c2a255', true); { const p = F.T(-a + 1.6, -1); cov(p[0], p[1], 1.2); const q = F.T(a - 1.6, 1.6); cov(q[0], q[1], 1.2); }
  }
  const lowWall = (x0, z0, x1, z1, h = 1.05, c = '#8f897b', t = 0.45) => { MT = 'stone'; const v = x0 === x1, L = Math.abs(v ? z1 - z0 : x1 - x0), n = Math.max(1, Math.round(L / 4)), s = Math.sign(v ? z1 - z0 : x1 - x0) * L / n;
    for (let i = 0; i < n; i++) { const p = (v ? z0 : x0) + s * i, q = p + s, a = Math.min(p, q), b = Math.max(p, q), m = (a + b) / 2, X = v ? x0 : m, Z = v ? m : z0; if (roadD(X, Z) < 1.2 || clash(X, Z, v ? 1 : 4, v ? 4 : 1, 0, 0)) continue; const y = gy(X, Z), bb = v ? [x0 - t / 2, x0 + t / 2, a, b] : [a, b, z0 - t / 2, z0 + t / 2]; B.kind = 2; B.box(bb[0], bb[1], y - 0.8, y + h, bb[2], bb[3], c); B.kind = 0; B.box(bb[0] - 0.05, bb[1] + 0.05, y + h, y + h + 0.09, bb[2] - 0.05, bb[3] + 0.05, shade(c, 0.82)); solid(bb[0], bb[1], y - 1, y + h + 0.05, bb[2], bb[3]); for (const q of [-1, 1]) cov(v ? x0 + q * 0.85 : m, v ? m : z0 + q * 0.85, h); } };
  const prop = (x, z, w, d, h, c) => { MT = c === '#a8a294' ? 'stone' : c === '#b99a50' ? 'hay' : c === '#5c6a4c' ? 'metal' : 'wood'; if (clash(x, z, w, d, 0, 0.3)) return; const y = gy(x, z); B.box(x - w / 2, x + w / 2, y - 0.5, y + h, z - d / 2, z + d / 2, c); solid(x - w / 2, x + w / 2, y - 1, y + h, z - d / 2, z + d / 2); for (const [i, j] of [[w / 2 + 0.7, 0], [-w / 2 - 0.7, 0], [0, d / 2 + 0.7], [0, -d / 2 - 0.7]]) cov(x + i, z + j, h); return y; };
  const sandbags = (x, z, v) => { MT = 'sand'; const L = 3.4; for (let r = 0; r < 4; r++) for (let i = 0; i < 6 - r % 2; i++) { const o = -L / 2 + (i + (r % 2) * 0.5) * (L / 6), y = gy(x, z) + r * 0.25; v ? B.box(x - 0.28, x + 0.28, y, y + 0.24, z + o + 0.02, z + o + L / 6 - 0.02, i % 2 ? '#a3946c' : '#958660') : B.box(x + o + 0.02, x + o + L / 6 - 0.02, y, y + 0.24, z - 0.28, z + 0.28, i % 2 ? '#a3946c' : '#958660'); } const y = gy(x, z); v ? solid(x - 0.3, x + 0.3, y - 1, y + 1, z - L / 2, z + L / 2) : solid(x - L / 2, x + L / 2, y - 1, y + 1, z - 0.3, z + 0.3); for (const q of [-1, 1]) cov(v ? x + q : x, v ? z : z + q, 1); };
  const car = (x, z, v, c) => { MT = 'metal'; if (clash(x, z, v ? 2 : 4.4, v ? 4.4 : 2, 0, 0.4)) return; const F = frame(x, z, gy(x, z), v ? 0 : 1); F.bx(-0.9, 0.9, 0.35, 0.95, -2.1, 2.1, c); F.bx(-0.78, 0.78, 0.95, 1.45, -1.1, 1, '#22262a'); F.bx(-0.8, 0.8, 1.42, 1.5, -0.95, 0.85, c); for (const i of [-0.86, 0.66]) for (const j of [-1.5, 1.05]) F.bx(i, i + 0.2, 0, 0.62, j, j + 0.62, '#1b1b1b'); F.bx(-0.9, 0.9, -0.5, 1.4, -2.1, 2.1, null, true); for (const [i, j] of [[1.6, 0], [-1.6, 0], [0, 2.8], [0, -2.8]]) { const p = F.T(i, j); cov(p[0], p[1], 1.3); } };

  // ---------- airfield ----------
  function airfield() {
    const y = STRIP.y, L = [], q = (geo, color) => ({ geo, color }), flat = (x, z, w, d, m, lift) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), m); p.position.set(x, y + lift, z); p.receiveShadow = true; p.matrixAutoUpdate = false; p.updateMatrix(); scene.add(p); };
    const c = document.createElement('canvas'); c.width = 2048; c.height = 64; const r = c.getContext('2d'); r.fillStyle = '#4a4c4e'; r.fillRect(0, 0, 2048, 64); for (let i = 0; i < 5200; i++) { const v = 58 + rng() * 34 | 0; r.fillStyle = `rgba(${v},${v},${v + 2},.35)`; r.fillRect(rng() * 2048, rng() * 64, 2 + rng() * 26, 1 + rng() * 2); } for (const [a, b] of [[190, 420], [1640, 1870]]) for (let i = 0; i < 60; i++) { r.fillStyle = 'rgba(18,18,20,.16)'; r.fillRect(a + rng() * (b - a), 22 + (rng() < 0.5 ? 0 : 14) + rng() * 5, 40 + rng() * 70, 1.6); } // rubber where they touch down
    r.fillStyle = '#dfddd2'; for (let x = 150; x < 1900; x += 56) r.fillRect(x, 31, 32, 2.4); r.fillRect(0, 2, 2048, 1.6); r.fillRect(0, 60.4, 2048, 1.6); for (let i = 0; i < 10; i++) if (i !== 5) for (const x of [14, 1978]) r.fillRect(x, 6 + i * 5.3, 56, 3); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const off = n => ({ polygonOffset: true, polygonOffsetFactor: -n, polygonOffsetUnits: -n * 4 });
    flat(0, STRIP.rz, STRIP.rx * 2, STRIP.rw, new THREE.MeshLambertMaterial({ map: t, ...off(3) }), 0.06); const con = withDetail(new THREE.MeshLambertMaterial({ color: 0x8a8c88, ...off(2) }), 0.3, 0.5); flat(-70, 507, 250, 27, con, 0.045); flat(-60, 492, 9, 26, con, 0.04);
    MT = 'metal'; for (const hx of [-160, -122, -84]) { // arched hangars, open to the south
      const w = 14, d = 20, z = 484, n = 14, a0 = [], col = 0x6f7a62; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI; a0.push([hx - Math.cos(a) * w, Math.sin(a) * 9.5 + y]); } const P = [], quad = (a, b, e, f) => P.push(...a, ...b, ...e, ...a, ...e, ...f); for (let i = 0; i < n; i++) { const [xa, ya] = a0[i], [xb, yb] = a0[i + 1], z0 = z - d / 2, z1 = z + d / 2; quad([xa, ya, z1], [xb, yb, z1], [xb, yb, z0], [xa, ya, z0]); quad([xb * 0.985 + hx * 0.015, yb - 0.25, z1], [xa * 0.985 + hx * 0.015, ya - 0.25, z1], [xa * 0.985 + hx * 0.015, ya - 0.25, z0], [xb * 0.985 + hx * 0.015, yb - 0.25, z0]); quad([hx, y, z0], [xb, yb, z0], [xa, ya, z0], [hx, y, z0]); quad([hx, y, z0 + 0.2], [xa, ya, z0 + 0.2], [xb, yb, z0 + 0.2], [hx, y, z0 + 0.2]); L.push(q(vrod([xa, ya, z1], [xb, yb, z1], 0.28), 0x4d5545)); if (i % 2) L.push(q(vrod([xa, ya + 0.05, z1], [xa, ya + 0.05, z0], 0.09), 0x5e6853)); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.computeVertexNormals(); L.push(q(g, col), q(vb(27, 0.05, 19, hx, y + 0.04, z), 0x7b7d78)); for (const s of [-1, 1]) { solid(hx + s * w - 0.9, hx + s * w + 0.9, y - 1, y + 4, z - d / 2, z + d / 2); solid(hx + s * (w - 2.2) - 1.2, hx + s * (w - 2.2) + 1.2, y + 3, y + 7, z - d / 2, z + d / 2); L.push(q(vcb(0.5, 6.2, 5, hx + s * (w - 1.4), y + 3, z + d / 2 + 2.6, 0.05), 0x56604c)); for (const k of [-6, 6]) cov(hx + s * (w + 1.7), z + k, 3); } solid(hx - w, hx + w, y - 1, y + 8, z - d / 2 - 0.3, z - d / 2 + 0.3); solid(hx - w * 0.7, hx + w * 0.7, y + 8, y + 9.6, z - d / 2, z + d / 2);
      for (let i = 0; i < 4; i++) { const x = hx - 9 + i * 1.1; L.push(q(vc(0.32, 0.95, x, y + 0.5, z - 7.5, 'y', 12), i % 2 ? 0x8c3a2c : 0x4d6377)); } L.push(q(vcb(2.6, 1, 1, hx + 7, y + 0.55, z - 7.6, 0.04), 0xb5852e)); }
    { const x = 40, z = 484; MT = 'stone'; L.push(q(vcb(6, 13, 6, x, y + 6.4, z, 0.1), 0xc8c3b4), q(vcb(8.6, 0.6, 8.6, x, y + 13.1, z, 0.1), 0x77787a), q(vcb(7.6, 2.7, 7.6, x, y + 14.7, z, 0.4), 0x2c4450), q(vcb(8.8, 0.5, 8.8, x, y + 16.3, z, 0.1), 0x77787a), q(vrod([x, y + 16, z], [x, y + 23, z], 0.07), 0xb9bcbc), q(vrod([x + 2, y + 16, z + 1], [x + 2, y + 20, z + 1], 0.05), 0xb9bcbc), q(vcb(12, 4, 8, x + 9, y + 1.9, z, 0.1), 0xb7b2a2), q(vcb(12.6, 0.4, 8.6, x + 9, y + 4.05, z, 0.05), 0x77787a), q(vcb(1.4, 2.2, 0.1, x + 9, y + 1.1, z + 4.03, 0.02), 0x47545c)); for (const i of [-4, -2, 2, 4]) L.push(q(vcb(1.1, 1.1, 0.1, x + 9 + i, y + 2.3, z + 4.03, 0.02), 0x2c3a44)); for (const s of [-1, 1]) for (const k of [-2.5, 0, 2.5]) L.push(q(vrod([x + s * 3.85, y + 13.4, z + k], [x + s * 3.95, y + 16, z + k], 0.08), 0x77787a), q(vrod([x + k, y + 13.4, z + s * 3.85], [x + k, y + 16, z + s * 3.95], 0.08), 0x77787a)); solid(x - 3, x + 3, y - 1, y + 16, z - 3, z + 3); solid(x + 3, x + 15, y - 1, y + 4.2, z - 4, z + 4); for (const [i, j] of [[-3.8, 0], [0, 4], [0, -4], [9, 5], [9, -5]]) cov(x + i, z + j, 3); }
    { const x = 78, z = 498; MT = 'metal'; L.push(q(vcb(2.4, 1.5, 5.4, x, y + 1.75, z - 0.6, 0.35), 0x5c6748), q(vcb(2.3, 1.7, 1.9, x, y + 1.55, z + 3.4, 0.2), 0x5c6748), q(vcb(2.05, 0.7, 0.1, x, y + 2.0, z + 4.33, 0.03), 0x1f2a30), q(vcb(2.0, 0.3, 8, x, y + 0.75, z + 0.6, 0.05), 0x2b2e2a), q(vcb(0.3, 0.3, 0.05, x + 0.6, y + 1.8, z - 3.32, 0.02), 0xc7b23f)); for (const s of [-1, 1]) for (const k of [-2.2, -1, 3.2]) L.push(q(vc(0.5, 0.35, x + s * 1.05, y + 0.5, z + k, 'x', 14), 0x1a1b1c)); solid(x - 1.2, x + 1.2, y - 1, y + 2.5, z - 3.3, z + 4.4); for (const s of [-1, 1]) cov(x + s * 1.9, z, 2); } // fuel truck
    for (const [x, z] of [[120, 512], [-215, 512]]) { L.push(q(vrod([x, y, z], [x, y + 6, z], 0.06), 0xd8d8d2)); for (let i = 0; i < 5; i++) L.push(q(vc(0.42 - i * 0.055, 0.62, x + 0.4 + i * 0.6, y + 5.8 - i * 0.07, z, 'x', 10, 0.42 - (i + 1) * 0.055), i % 2 ? 0xe6e2d6 : 0xd3562c)); } // windsocks
    for (let x = -STRIP.rx; x <= STRIP.rx; x += 47) for (const s of [-1, 1]) L.push(q(vc(0.09, 0.32, x, y + 0.16, STRIP.rz + s * (STRIP.rw / 2 + 1.2), 'y', 6), 0xe0a93a)); sandbags(-22, 497, 0); sandbags(18, 520, 1); sandbags(-190, 520, 1);
    const m = new THREE.Mesh(merge(L), new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = m.receiveShadow = true; scene.add(m);
  }

  // ---------- town ----------
  const walls = ['#d9cdb4', '#cdbb98', '#d3c6bb', '#c6a58a', '#bfc3b8', '#dcd6c8'], roofs = ['#9a6450', '#8d5c4a', '#85604f', '#6a6b6e'], shs = ['#4d6b58', '#4b5f77', '#7a3d33', '#5b4a3a', null], pick = a => a[Math.floor(rng() * a.length)];
  const style = () => ({ wall: pick(walls), roof: pick(roofs), trim: '#e9e4d6', sh: pick(shs), base: '#857d70' });
  const row = (along, from, to, off, f, skip) => { let p = from; while (p < to) { const w = pick([8, 8, 10, 10, 12]), c = Math.round(p + w / 2), cx = along === 'x' ? c : off, cz = along === 'x' ? off : c, d = 8; if (c + w / 2 > to) break; if (skip.some(([a, b]) => c + w / 2 > a && c - w / 2 < b)) { p += 2; continue; } if (!clash(cx, cz, w, d, f)) house(cx, cz, f, w, d, rng() < 0.6 ? 2 : 1, style()); p = c + w / 2 + pick([2, 3, 4]); } };
  { MT = 'stone'; const F = frame(0, -38, gy(0, -38) + 0.02, 0), st = '#b9b1a0'; print(F, 12, 22); corners(F, 12, 22); F.bx(-6, 6, -1.2, 0.12, -11, 11, '#8b8578', { walk: true }); // church
    const tall = c => ({ c, w: 1.2, y0: 1.5, y1: 5 }), tr = { c: '#d8d2c2' }; wall(F, 'x', -6, 6, 11 - T, 11, 0.12, 7, st, [{ c: 0.5, w: 2.4, y0: 0, y1: 3.2 }], tr, 1); wall(F, 'x', -6, 6, -11, -11 + T, 0.12, 7, st, [door(3.5)], tr, -1); for (const [p, q, o] of [[-6, -6 + T, -1], [6 - T, 6, 1]]) wall(F, 'z', -11 + T, 11 - T, p, q, 0.12, 7, st, [-7, -2.5, 2, 6.5].map(tall), tr, o);
    gable(frame(0, -38, gy(0, -38) + 0.02, 1), 22, 12, 7.12, 5.6, '#5a5b60', st); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) F.bx(s * 3 - 1.5, s * 3 + 1.5, 0.12, 0.95, -6 + i * 2.6, -5.6 + i * 2.6, '#6a4c32', true); F.bx(-1.3, 1.3, 0.12, 1.1, -9.2, -8.4, '#cfc8b8', true);
    const Q = frame(-9, -30, gy(0, -38), 0); print(Q, 6, 6); corners(Q, 6, 6); Q.bx(-3, 3, -1, 19, -3, 3, st, true); Q.bx(-3.2, 3.2, 12, 12.4, -3.2, 3.2, '#d8d2c2'); Q.bx(-3.3, 3.3, 19, 19.5, -3.3, 3.3, '#d8d2c2'); for (const s of [-1, 1]) { Q.bx(-0.8, 0.8, 14, 17.4, s * 3 - 0.03, s * 3 + 0.03, '#26282b'); Q.bx(s * 3 - 0.03, s * 3 + 0.03, 14, 17.4, -0.8, 0.8, '#26282b'); }
    const ap = Q.v(0, 30, 0), cs = [[-3.5, 3.5], [3.5, 3.5], [3.5, -3.5], [-3.5, -3.5]].map(c => Q.v(c[0], 19.5, c[1])); for (let i = 0; i < 4; i++) roofB.tri(cs[i], cs[(i + 1) % 4], ap, '#4f5358', [[0, 0], [3, 0], [1.5, 4]]); }
  house(2, 31, 2, 16, 10, 2, { wall: '#cbb894', roof: '#5e5f63', trim: '#efe9da', sh: '#4b5f77', base: '#857d70' }); // town hall
  const cross = [[-42, -26], [32, 48]]; row('x', -106, 104, -12, 0, [[-23, 23], cross[1]]); row('x', -106, 104, 12, 2, [[-23, 23], cross[0]]);
  row('z', -104, -22, 52, 3, []); row('z', -104, -22, 28, 1, [[-52, -24]]); row('z', 22, 104, -46, 1, []); row('z', 42, 104, -22, 3, []);
  for (const [x, z, f] of [[-78, -36, 0], [-60, -52, 1], [84, -34, 0], [82, 34, 2], [66, 44, 2], [-82, 38, 2]]) if (!clash(x, z, 10, 8, f)) house(x, z, f, 10, 8, 1 + (rng() < 0.4), style());
  for (const [a, b, c, d] of [[-100, -24, -66, -24], [-100, -24, -100, -60], [62, -26, 100, -26], [100, -26, 100, -66], [-104, 26, -64, 26], [60, 26, 104, 26], [104, 26, 104, 60], [-62, 60, -62, 96], [16, 44, 16, 80], [16, 80, -12, 80], [70, -50, 70, -90]]) lowWall(a, b, c, d);
  for (const [x, z, v, c] of [[-57, 2, 0, '#5b6a78'], [14, 9, 1, '#7a2f28'], [66, -2.2, 0, '#3f4a44'], [41, -58, 1, '#8a8a86'], [-35, 62, 1, '#6e6a52'], [-12, -14, 0, '#30363c'], [91, 2.4, 0, '#4a3f36']]) car(x, z, v, c);
  for (const [x, z, v] of [[-22, 1.5, 1], [24, -1.5, 1], [6, -12, 0], [-8, 12, 0], [40, -24, 0], [-34, 26, 0], [-88, 0, 1], [88, -1, 1], [44, -88, 0], [-30, 90, 0]]) sandbags(x, z, v);
  prop(4, 4 + 7, 3.2, 3.2, 0.9, '#a8a294'); for (let i = 0; i < 22; i++) { const x = Math.round((rng() - 0.5) * 190), z = Math.round((rng() - 0.5) * 190); if (Math.hypot(x, z) < 105 && roadD(x, z) > 1.5) prop(x, z, 1.1, 1.1, 1.1, pick(['#7a5c38', '#86663f', '#5c6a4c'])); }
  // ---------- farms, hamlet, outpost ----------
  for (const s of [SITES[1], SITES[2]]) { const { x, z } = s, o = s.n === 'west farm' ? 1 : -1; house(x - o * 16, z - 18, 0, 12, 8, 2, { ...style(), wall: '#c9b79a' }); barn(x + o * 18, z + 2, 0); barn(x - o * 18, z + 16, 1, 10, 14); lowWall(x - 30, z - 32, x + 30, z - 32); lowWall(x - 32, z - 30, x - 32, z + 6); lowWall(x + 32, z - 30, x + 32, z + 30); sandbags(x, z - 24, 0); sandbags(x + o * 3, z + 24, 0); car(x + o * 4, z - 8, 1, '#8c3b2c');
    const y = gy(x, z), q = []; for (let i = 0; i < 12; i++) q.push([Math.cos(i / 6 * Math.PI) * 2.2, -Math.sin(i / 6 * Math.PI) * 2.2]); const cx = x + o * 30, cz = z - 14; for (let i = 0; i < 12; i++) { const a = q[i], b = q[(i + 1) % 12]; B.quad([cx + a[0], y - 1, cz + a[1]], [cx + b[0], y - 1, cz + b[1]], [cx + b[0], y + 9, cz + b[1]], [cx + a[0], y + 9, cz + a[1]], '#a9adad'); B.tri([cx + a[0], y + 9, cz + a[1]], [cx + b[0], y + 9, cz + b[1]], [cx, y + 11, cz], '#8d9293'); } solid(cx - 1.9, cx + 1.9, y - 1, y + 10, cz - 1.9, cz + 1.9); }
  for (const [x, z, f, w] of [[-284, -276, 1, 10], [-256, -278, 0, 8], [-250, -242, 3, 10], [-286, -244, 1, 8], [-268, -302, 0, 12]]) house(x, z, f, w, 8, 1 + (rng() < 0.5), style()); lowWall(-300, -290, -300, -236); lowWall(-240, -290, -240, -256); sandbags(-268, -258, 0);
  { const con = { wall: '#8f938c', trim: '#7c807a', sh: null, base: '#7c807a', floor: '#7f827d', flat: true }; house(188, -302, 0, 8, 6, 1, con); house(214, -298, 3, 8, 6, 1, con); const y = gy(200, -290), c = '#b9bcbc'; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) B.box(200 + i - 0.09, 200 + i + 0.09, y - 1, y + 34, -290 + j - 0.09, -290 + j + 0.09, c); for (let h = 2; h < 34; h += 2.5) { B.box(199, 201, y + h, y + h + 0.09, -291.05, -290.95, h % 5 ? c : '#a8412f'); B.box(199, 201, y + h, y + h + 0.09, -289.05, -288.95, c); B.box(198.95, 199.05, y + h, y + h + 0.09, -291, -289, c); B.box(200.95, 201.05, y + h, y + h + 0.09, -291, -289, h % 5 ? c : '#a8412f'); } solid(198.9, 201.1, y - 1, y + 3, -291.1, -288.9);
    for (const [x, z, v] of [[186, -276, 0], [198, -272, 0], [212, -277, 0], [178, -290, 1], [178, -302, 1], [226, -288, 1], [194, -314, 0], [208, -313, 0]]) sandbags(x, z, v); for (const [x, z] of [[206, -284], [193, -289], [204, -304]]) prop(x, z, 1.4, 1.4, 1.2, '#5c6a4c'); }
  // hay bales out in the cut fields
  for (const f of FIELDS) if (f[4] === 'barley' || f[4] === 'pasture') for (let i = 0; i < 7; i++) { const x = Math.round(f[0] + (rng() - 0.5) * (f[2] - 16)), z = Math.round(f[1] + (rng() - 0.5) * (f[3] - 16)); if (siteD(x, z) > 4 && roadD(x, z) > 3) prop(x, z, 1.5, 1.3, 1.25, '#b99a50'); }

  airfield();
  const rock = []; const loose = (x, z) => { MT = 'stone'; if (siteD(x, z) < 6 || roadD(x, z) < 3 || clash(x, z, 4, 4, 0)) return; const y = gy(x, z), t = rng();
    if (t < 0.55) { const s = 0.8 + rng() * 0.55; rock.push({ x, y: y + 0.25, z, s, sy: s * 0.95, r: rng() * 6, c: pick(['#8d897e', '#7f7c73', '#979183']) }); solid(x - s, x + s, y - 1, y + s * 1.05, z - s, z + s); for (const [i, j] of [[s + 0.7, 0], [-s - 0.7, 0], [0, s + 0.7], [0, -s - 0.7]]) cov(x + i, z + j, 1); }
    else { MT = t < 0.8 ? 'wood' : 'dirt'; const v = rng() < 0.5, L = 2.4 + rng(), h = t < 0.8 ? 0.75 : 1, c = t < 0.8 ? '#6d5941' : '#7d7050', w = t < 0.8 ? 0.35 : 0.7; const q = v ? [x - w, x + w, z - L, z + L] : [x - L, x + L, z - w, z + w]; B.box(q[0], q[1], y - 0.4, y + h, q[2], q[3], c); solid(q[0], q[1], y - 1, y + Math.max(h, 0.85), q[2], q[3]); for (const s of [-1, 1]) for (const k of [-1.3, 0, 1.3]) cov(v ? x + s * (w + 0.7) : x + k, v ? z + k : z + s * (w + 0.7), 1); } };
  for (let i = 0; i < 330; i++) loose((rng() - 0.5) * 1060, (rng() - 0.5) * 1060); for (const s of SITES.slice(1)) for (let i = 0; i < 26; i++) { const a = rng() * 6.283, r = s.r + 8 + rng() * 95; loose(s.x + Math.cos(a) * r, s.z + Math.sin(a) * r); } for (let i = 0; i < 46; i++) { const a = rng() * 6.283, r = 128 + rng() * 80; loose(Math.cos(a) * r, Math.sin(a) * r); }
  // ---------- hedgerows, trees ----------
  MT = 'leaf';
  const bush = [], oak = [], pine = [], veg = new Uint8Array(120 * 120), greens = ['#6b7d46', '#77874c', '#637542', '#828c52'], darks = ['#4c6446', '#465d42', '#556c4a'];
  const tree = (l, x, z, s, c) => { if (siteD(x, z) < 2 && l !== oak || stripD(x, z) < 6 || roadD(x, z) < 2.2 || clash(x, z, 2, 2, 0, 1)) return; l.push({ x, y: gy(x, z) - 0.15, z, s, sy: s * (0.88 + rng() * 0.3), r: rng() * 6.3, c }); trees.push({ x, z, r: 0.34 * s }); };
  for (const [x, z, w, d] of FIELDS) for (const [ax, az, bx, bz] of [[x - w / 2, z - d / 2, x + w / 2, z - d / 2], [x - w / 2, z + d / 2, x + w / 2, z + d / 2], [x - w / 2, z - d / 2, x - w / 2, z + d / 2], [x + w / 2, z - d / 2, x + w / 2, z + d / 2]]) {
    if (rng() < 0.22) continue; const v = ax === bx, L = v ? bz - az : bx - ax, n = Math.floor(L / 4), gap = Math.floor(rng() * n), stone = rng() < 0.25; if (stone) { v ? lowWall(ax, az + 2, ax, az + L * 0.6) : lowWall(ax + 2, az, ax + L * 0.6, az); continue; }
    for (let i = 0; i < n; i++) { if (Math.abs(i - gap) < 2 || i % 11 === 5) continue; const X = v ? ax : ax + i * 4 + 2, Z = v ? az + i * 4 + 2 : az; if (roadD(X, Z) < 4 || siteD(X, Z) < 3 || clash(X, Z, 5, 5, 0)) continue; const y = gy(X, Z), h = 1.5; solid(v ? X - 0.6 : X - 2, v ? X + 0.6 : X + 2, y - 1, y + h, v ? Z - 2 : Z - 0.6, v ? Z + 2 : Z + 0.6); for (const q of [-1.2, 1.2]) cov(v ? X + q : X, v ? Z : Z + q, h); for (let j = 0; j < 4; j++) { const o = -1.6 + j * 1.05; bush.push({ x: v ? X + (rng() - 0.5) * 0.4 : X + o, y: y + 0.55, z: v ? Z + o : Z + (rng() - 0.5) * 0.4, s: 0.95 + rng() * 0.3, sy: 1 + rng() * 0.35, r: rng() * 6, c: pick(greens) }); } if (i % 4 === 1 && rng() < 0.6) tree(oak, v ? X + 1.4 : X, v ? Z : Z + 1.4, 0.9 + rng() * 0.6, pick(greens)); }
  }
  for (const [x, z, a, b] of WOODS) { const n = Math.floor(Math.PI * a * b / (hq ? 85 : 150)); for (let i = 0; i < n; i++) { const t = rng() * 6.283, r = Math.sqrt(rng()), X = x + Math.cos(t) * r * a, Z = z + Math.sin(t) * r * b; if (Math.max(Math.abs(X), Math.abs(Z)) > 585 || inField(X, Z, -3)) continue; rng() < 0.45 ? tree(pine, X, Z, 1.1 + rng() * 0.7, pick(darks)) : tree(oak, X, Z, 0.9 + rng() * 0.6, pick(greens)); if (rng() < 0.3 && roadD(X, Z) > 3) bush.push({ x: X + 2, y: gy(X + 2, Z) + 0.25, z: Z, s: 0.6 + rng() * 0.5, r: rng() * 6, c: pick(greens) }); }
    for (let j = 0; j < 120; j++) for (let i = 0; i < 120; i++) if (Math.hypot((i * 10 - 595 - x) / a, (j * 10 - 595 - z) / b) < 0.95) veg[j * 120 + i] = 1; }
  for (let i = 0; i < 26; i++) { const x = (rng() - 0.5) * 220, z = (rng() - 0.5) * 220; if (Math.hypot(x, z) < 118) tree(oak, x, z, 0.8 + rng() * 0.4, pick(greens)); }
  for (let i = 0; i < 150; i++) { const x = (rng() - 0.5) * 1100, z = (rng() - 0.5) * 1100; if (!inField(x, z, -2) && siteD(x, z) > 5) tree(oak, x, z, 0.8 + rng() * 0.7, pick(greens)); }
  const blob = (cx, cy, cz, r, l) => { const q = new THREE.IcosahedronGeometry(r, l).toNonIndexed(), p = q.attributes.position, n = q.attributes.normal; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), h = Math.hypot(x, y, z), f = 1 + 0.16 * Math.sin(x * 9 + y * 7 + z * 11 + cx * 5); n.setXYZ(i, x / h, y / h, z / h); p.setXYZ(i, cx + x * f, cy + y * 0.86 * f, cz + z * f); } return q; };
  const shape = (blobs, trunk) => { const P = [], Nn = [], C = [], c = new THREE.Color(), yy = blobs.length ? Math.max(...blobs.map(b => b[1] + b[3])) : 1; for (const b of blobs) { const q = blob(...b, b[4] || 0), p = q.attributes.position, n = q.attributes.normal; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); Nn.push(n.getX(i), n.getY(i), n.getZ(i)); const s = 0.5 + 0.62 * clamp((p.getY(i) - b[1] + b[3]) / (2 * b[3]), 0, 1) * (0.7 + 0.3 * p.getY(i) / yy); C.push(s, s, s); } } for (const q of trunk) { const p = q.attributes.position, n = q.attributes.normal, w = q.userData.c; c.set(w || '#8a7a68'); for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); Nn.push(n.getX(i), n.getY(i), n.getZ(i)); C.push(c.r, c.g, c.b); } } const g = new THREE.BufferGeometry(), f = (k, a) => g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(a), 3)); f('position', P); f('normal', Nn); f('color', C); return g; };
  const cyl = (r0, r1, h) => { const q = new THREE.CylinderGeometry(r0, r1, h, 5, 1, true).toNonIndexed(); q.translate(0, h / 2, 0); return q; }, cone = (r, h, y, s) => { const q = new THREE.ConeGeometry(r, h, 7, 1, true).toNonIndexed(); q.translate(0, y + h / 2, 0); q.userData.c = '#' + new THREE.Color(s, s, s).getHexString(); return q; };
  const leaf = new THREE.MeshLambertMaterial({ vertexColors: true });
  const lods = [chunked(shape([[0, 6, 0, 2.2, 1], [1.7, 4.4, 0.6, 1.75], [-1.5, 4.8, 1.0, 1.8], [0.2, 4.1, -1.7, 1.7], [-1, 3.6, -0.6, 1.3], [0.6, 3.5, 1.7, 1.3]], [cyl(0.2, 0.36, 3.8)]), leaf, oak, 120, true, shape([[0, 5.7, 0, 2.5], [1.5, 4.3, 0.2, 1.95], [-1.3, 4.5, 0.5, 2]], [cyl(0.2, 0.36, 3.8)]))]; scene.add(lods[0], chunked(shape([], [cyl(0.14, 0.26, 2.4), cone(1.9, 3.4, 1.5, 0.62), cone(1.5, 3, 3.5, 0.8), cone(1.05, 2.8, 5.3, 1)]), leaf, pine, 200), chunked(shape([[0, 0, 0, 1]], []), leaf, bush, 200, hq));

  { const q = new THREE.DodecahedronGeometry(1, 0); q.scale(1.15, 0.85, 1.05); const n = q.attributes.position.count; q.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3)); scene.add(chunked(q, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), rock, 200)); }
  // roof tiles: rows drawn into a small repeating picture
  const rt = document.createElement('canvas'); rt.width = rt.height = 128; const r = rt.getContext('2d'); r.fillStyle = '#d9d9d9'; r.fillRect(0, 0, 128, 128); for (let j = 0; j < 8; j++) for (let i = -1; i < 8; i++) { const x = i * 16 + (j % 2) * 8, y = j * 16, v = 196 + Math.floor(rng() * 60); r.fillStyle = `rgb(${v},${v},${v})`; r.fillRect(x + 0.5, y, 15, 15); r.fillStyle = 'rgba(0,0,0,.42)'; r.fillRect(x, y + 13.5, 16, 2.5); r.fillStyle = 'rgba(0,0,0,.2)'; r.fillRect(x, y, 1, 16); }
  const rtx = new THREE.CanvasTexture(rt); rtx.wrapS = rtx.wrapT = THREE.RepeatWrapping; rtx.colorSpace = THREE.SRGBColorSpace; rtx.anisotropy = 4;
  scene.add(split(B.mesh(wallDetail(new THREE.MeshLambertMaterial({ vertexColors: true }), 0.5, 0.26)), 110), split(roofB.mesh(new THREE.MeshLambertMaterial({ vertexColors: true, map: rtx })), 100));

  const pm = wallDetail(new THREE.MeshLambertMaterial({ vertexColors: true }), 0.5, 0.26), parts = [[near, 48, 50], [fine, 24, 27]].map(([G, cell, far]) => { fine.k[0] = near.k[0] = 1; const g = split(G.mesh(pm), cell); g.far = far * (hq ? 1 : 0.7); for (const m of g.children) m.castShadow = false; scene.add(g); return g; }); const leaves = new NearLeaves(scene, { oak, pine, bush }, hq);
  const nearUpdate = (p, dir, t) => { leaves.time.value = t; leaves.update(p, dir); for (const g of parts) for (const m of g.children) { const s = m.geometry.boundingSphere; m.visible = Math.hypot(s.center.x - p.x, s.center.z - p.z) < g.far + s.radius * 0.6; } };

  // ---------- grass and crops around the player ----------
  const colAt = (x, z) => { const i = (clamp(Math.floor(px(z)), 0, K - 1) * K + clamp(Math.floor(px(x)), 0, K - 1)) * 4; return [pix[i], pix[i + 1], pix[i + 2]]; };
  const C = 8, R = hq ? 5 : 3, PER = hq ? 70 : 45, max = (2 * R + 1) ** 2 * PER, tg = new Builder(), th = [];
  for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.3, x = Math.cos(a * 2.3) * 0.36, z = Math.sin(a * 3.1) * 0.36, w = 0.02, h = 0.17 + (i % 3) * 0.08, lx = Math.cos(a) * 0.1, lz = Math.sin(a) * 0.1; tg.tri([x - Math.cos(a) * w, 0, z - Math.sin(a) * w], [x + Math.cos(a) * w, 0, z + Math.sin(a) * w], [x + lx, h, z + lz], '#ffffff'); th.push(0.72, 0.72, 1.3); }
  const gg = tg.geo(), gn = gg.attributes.normal, gc = gg.attributes.color; for (let i = 0; i < gn.count; i++) { gn.setXYZ(i, 0, 1, 0); gc.setXYZ(i, th[i], th[i], th[i]); }
  const bladeMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); // lit like the ground from both sides
  bladeMat.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); };
  const grass = new THREE.InstancedMesh(gg, bladeMat, max); grass.frustumCulled = false; grass.receiveShadow = hq; grass.count = 0; scene.add(grass);
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), v3 = new THREE.Vector3(), s3 = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), cc = new THREE.Color(); let gx = 1e9, gz = 1e9;
  function update(p) {
    const ci = Math.floor(p.x / C), cj = Math.floor(p.z / C); if (ci === gx && cj === gz) return; gx = ci; gz = cj; let n = 0; const mx = (ci + 0.5) * C, mz = (cj + 0.5) * C, far = (R + 0.5) * C;
    for (let j = cj - R; j <= cj + R; j++) for (let i = ci - R; i <= ci + R; i++) { const rr = mulberry((i + 500) * 1009 + (j + 500) * 9176);
      for (let t = 0; t < PER; t++) { const x = (i + rr()) * C, z = (j + rr()) * C, a = rr() * 6.28, b = rr(), d = Math.hypot(x - mx, z - mz) / far; if (d > 1 || Math.abs(x) > 595 || Math.abs(z) > 595) continue; const f = inField(x, z), c = colAt(x, z); if (Math.abs(z - STRIP.rz) < STRIP.rw / 2 + 0.5 || (z > 493 && z < 521 && x > -196 && x < 56) || c[0] - c[2] < 24 || (c[1] < c[0] - 4 && !(f && f[4] !== 'plow'))) continue; if (f && f[4] === 'plow' || (siteD(x, z) < 0 && c[1] < c[0]) || W.inside(v3.set(x, gy(x, z) + 0.1, z))) continue;
        const crop = f && f[4] !== 'pasture', s = (crop ? 1.5 : 1) * (0.75 + b * 0.6) * (1 - smooth(0.72, 1, d)); if (s < 0.1) continue; m4.compose(v3.set(x, gy(x, z) - 0.03, z), q4.setFromAxisAngle(up, a), s3.set(s, s * (crop ? 1.35 : 1), s)); grass.setMatrixAt(n, m4); cc.setRGB(c[0] / 255 * 1.06, c[1] / 255 * 1.08, c[2] / 255, THREE.SRGBColorSpace); grass.setColorAt(n, cc); n++; } }
    grass.count = n; grass.instanceMatrix.needsUpdate = true; if (grass.instanceColor) grass.instanceColor.needsUpdate = true;
  }
  scene.add(new THREE.AmbientLight(0xfff6e8, 0.75)); // keeps rooms readable
  W.buildNav();
  const ground = (x, z) => { if (roadD(x, z) < 0 || Math.abs(z - STRIP.rz) < STRIP.rw / 2) return 'road'; const c = colAt(x, z); return c[0] - c[2] < 24 ? 'road' : c[1] > c[0] - 4 ? 'grass' : 'dirt'; };
  return { hf, grass, leaves, ground, wind: t => { leaves.time.value = t; }, nearUpdate, lod: p => lodUpdate(lods, p), roads: ROADS, size: S, terrain, world: W, coverPts: cover, trees, veg: { g: veg, n: 120, c: 10 }, prints, img: cv, update, fog: [1.6, 1.75] };
}
