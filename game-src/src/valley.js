// Valley: a 1.2 km European countryside map. A town with a church, two farms, a hamlet and a radio outpost on a ridge,
// joined by roads and split by fields, hedgerows and woods. Every house can be entered (doors, window openings, stairs).
import * as THREE from 'three';
import { Terrain } from './world.js';
import { makeNoise, mulberry } from './noise.js';
import { BoxWorld } from './boxworld.js';
import { FarTrees } from './joined.js';
import { withDetail, chunked, lodUpdate } from './build.js';
import { Hider } from './hider.js';
import { makeKit, makeGrass, makeAirfield, plantShapes } from './kit.js';
import { NearLeaves } from './leaves.js';
import { split } from './cheapshade.js';
import { makeFields, countryPlaces, avenues } from './country.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const SITES0 = [ // flat ground for buildings: center, flat radius, blend radius
  { n: 'town', x: 0, z: 0, r: 122, b: 60 }, { n: 'west farm', t: 'farm', o: 1, x: -330, z: 160, r: 42, b: 40 }, { n: 'east farm', t: 'farm', o: -1, x: 300, z: 230, r: 42, b: 40 },
  { n: 'hamlet', t: 'hamlet', x: -270, z: -260, r: 40, b: 40 }, { n: 'outpost', t: 'outpost', x: 200, z: -290, r: 30, b: 45 }];
// the airfield south of your base: level ground, and the runway along x
const STRIP0 = { x0: -600, x1: 600, z0: 470, z1: 600, rz: 536, rw: 34, rx: 565 };
export const PLACES = { town: { x: 0, z: 0, r: 135 }, farms: { x: -330, z: 160, r: 105 }, ridge: { x: 200, z: -290, r: 105 } };
const ROADS0 = [ // [width, points]
  [6.4, [[-620, 70], [-480, 95], [-390, 95], [-300, 88], [-210, 40], [-122, 0], [122, 0], [200, -8], [290, 60], [360, 150], [470, 180], [620, 160]]],
  [5.2, [[40, 0], [40, -112], [70, -190], [150, -245], [200, -262], [290, -330], [330, -450], [350, -620]]],
  [5.2, [[-34, 0], [-34, 112], [-60, 200], [-40, 330], [-80, 440], [-60, 500]]],
  [3.6, [[-390, 95], [-345, 125], [-335, 165]]], [3.6, [[360, 150], [325, 190], [305, 225]]], [3.6, [[40, -112], [-60, -175], [-170, -205], [-262, -240], [-330, -330], [-400, -480]]]];
const FIELDS0 = [ // center, size, crop
  [-215, -75, 150, 100, 'wheat'], [-430, 5, 170, 110, 'plow'], [-195, 185, 140, 130, 'barley'], [-445, 300, 170, 120, 'wheat'], [-250, 330, 160, 110, 'rape'], [165, 130, 130, 120, 'wheat'], [455, 60, 170, 110, 'rape'],
  [450, 310, 150, 140, 'plow'], [210, 375, 200, 110, 'barley'], [45, 235, 120, 120, 'pasture'], [-110, -300, 110, 110, 'plow'], [-430, -140, 150, 120, 'barley'], [-60, -120, 100, 76, 'pasture'], [330, -80, 150, 90, 'pasture'], [60, 420, 90, 110, 'wheat']];
const WOODS0 = [[-440, -430, 150, 100], [430, -440, 150, 110], [90, -430, 130, 85], [500, -150, 80, 110], [-535, 190, 50, 90], [285, -215, 60, 40], [110, -300, 40, 60]];
const DRY = { olive: '#a68f66', wheat: '#c4ae7a', plow: '#9b7d58', pasture: '#a39a6a' }, CROP = { wheat: '#b8a066', plow: '#7a6248', barley: '#98a066', rape: '#bdb04a', pasture: '#7c8a52' };

const SMALL = { S: 1200, seg: [260, 200], K: 2048, M: 512, SITES: SITES0, STRIP: STRIP0, ROADS: ROADS0, FIELDS: FIELDS0, WOODS: WOODS0, hills: [[[60, -400], [330, -230], 95, 30], [[-560, 230], [-430, 420], 90, 13]], loose: 330, lone: 150, oz: 0, fog: [1.6, 1.75] };

// C: which country. Without it the 1.2 km one above, see country.js for the big one
export function buildValley(scene, hq, C = SMALL) {
  if (!C.FIELDS) C.FIELDS = makeFields(C); const { S, SITES, STRIP, ROADS, FIELDS, WOODS, oz } = C, H2 = S / 2, big2 = S > 1500, stripD = (x, z, far = 0) => Math.hypot(Math.max(0, Math.abs(x) - 600 - far), Math.max(0, STRIP.z0 - z, z - STRIP.z1));
  const dry = !!C.dry, N = makeNoise(dry ? 131 : 77), rng = mulberry(11), segD = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); };
  const roadD = (x, z) => { let m = 1e9; for (const [w, p] of ROADS) for (let i = 1; i < p.length; i++) m = Math.min(m, segD(x, z, p[i - 1], p[i]) - w / 2); return m; };
  const big = (x, z) => C.hills.reduce((h, [a, b, w, t]) => h + t * Math.exp(-((segD(x, z, a, b) / w) ** 2)), 14 + N.fbm(x / 420, z / 420, 3) * (C.amp || 22)) + smooth(H2 - 120, H2, Math.max(Math.abs(x), Math.abs(z))) * 34;
  for (const s of SITES) s.y = big(s.x, s.z);
  STRIP.y = big(0, STRIP.z0 - 30) - 1; const hf = (x, z) => {
    let h = big(x, z) + N.fbm(x / 70, z / 70, 3) * 3.2 * smooth(2, 26, roadD(x, z));
    for (const s of SITES) h = s.y + (h - s.y) * smooth(s.r, s.r + s.b, Math.hypot(x - s.x, z - s.z)); return STRIP.y + (h - STRIP.y) * smooth(2, 62, stripD(x, z, 1900));
  };
  const terrain = new Terrain({ size: S, segments: C.seg[hq ? 0 : 1], heightFn: hf, colorFn: c => c.setRGB(1, 1, 1) }), gy = (x, z) => terrain.height(x, z);
  const W = new BoxWorld(S, gy), cover = [], prints = [], trees = [], cov = (x, z, h) => { const c = { p: new THREE.Vector3(x, gy(x, z), z), h, taken: null }; cover.push(c); return c; };
  const siteD = (x, z) => { let m = 1e9; for (const s of SITES) m = Math.min(m, Math.hypot(x - s.x, z - s.z) - s.r); return Math.min(m, stripD(x, z) - 1); };

  // ---------- ground picture: base colors, fields, roads ----------
  const K = C.K, k = K / S, cv = document.createElement('canvas'); cv.width = cv.height = K; const g = cv.getContext('2d', { willReadFrequently: true }), px = v => (v + H2) * k;
  { const M = C.M, im = g.createImageData(M, M), t = document.createElement('canvas'); t.width = t.height = M;
    for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const x = (i + 0.5) / M * S - H2, z = (j + 0.5) / M * S - H2, n = N.fbm(x / 60, z / 60, 3), sl = Math.hypot(gy(x + 3, z) - gy(x - 3, z), gy(x, z + 3) - gy(x, z - 3)) / 6, r = smooth(0.42, 0.65, sl), o = (j * M + i) * 4; let w = 0; for (const f of WOODS) w = Math.max(w, 1 - smooth(0.8, 1.15, Math.hypot((x - f[0]) / f[2], (z - f[1]) / f[3])));
      const R = 116 + n * 36, G = 121 + n * 22, B = 74 + n * 16; im.data[o] = (R + (124 - R) * r) * (1 - w * 0.32); im.data[o + 1] = (G + (116 - G) * r) * (1 - w * 0.34); im.data[o + 2] = (B + (98 - B) * r) * (1 - w * 0.2); im.data[o + 3] = 255; if (dry) { /* pale earth, limestone on the slopes, a little yellow grass in the hollows */ const e = 1 - w * 0.2, y = smooth(0.05, 0.45, N.fbm(x / 34 + 40, z / 34, 3)), a = smooth(0.13, 0.36, sl), q = N.fbm(x / 9, z / 9, 2) * 9; let u = 178 + n * 26 + q, g1 = 158 + n * 22 + q, b1 = 120 + n * 18 + q; u += (160 - u) * y; g1 += (153 - g1) * y; b1 += (104 - b1) * y; u += (203 - u) * a; g1 += (194 - g1) * a; b1 += (170 - b1) * a; im.data[o] = u * e; im.data[o + 1] = g1 * e; im.data[o + 2] = b1 * e; } }
    t.getContext('2d').putImageData(im, 0, 0); g.imageSmoothingQuality = 'high'; g.drawImage(t, 0, 0, K, K); }
  const inField = (x, z, m = 0) => FIELDS.find(f => Math.abs(x - f[0]) < f[2] / 2 - m && Math.abs(z - f[1]) < f[3] / 2 - m);
  for (const [x, z, w, d, c] of FIELDS) { const lx = px(x - w / 2), lz = px(z - d / 2); g.fillStyle = (dry ? DRY : CROP)[c]; g.globalAlpha = dry ? 0.72 : 0.93; g.fillRect(lx, lz, w * k, d * k); g.globalAlpha = 1;
    if (c !== 'pasture') { const v = w < d, n = Math.round((v ? w : d) / 2.2); for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? 'rgba(255,240,190,.09)' : 'rgba(40,25,5,.16)'; if (v) g.fillRect(lx + i * w * k / n, lz, w * k / n * 0.55, d * k); else g.fillRect(lx, lz + i * d * k / n, w * k, d * k / n * 0.55); } } }
  g.lineJoin = g.lineCap = 'round'; const line = (p, w, c, dash) => { g.strokeStyle = c; g.lineWidth = w * k; g.setLineDash(dash ? dash.map(v => v * k) : []); g.beginPath(); p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](px(q[0]), px(q[1]))); g.stroke(); };
  for (const [w, p] of ROADS) line(p, w + 3.4, 'rgba(128,112,82,.55)');
  g.fillStyle = dry ? '#b3a78f' : '#8f8a7e'; for (const s of SITES) if (s.n === 'town') { g.fillRect(px(-104), px(-7.5), 208 * k, 15 * k); g.fillRect(px(32), px(-104), 16 * k, 104 * k); g.fillRect(px(-42), 0 + px(0), 16 * k, 104 * k); g.fillRect(px(-21), px(-25), 42 * k, 48 * k); } else { const q = g.createRadialGradient(px(s.x), px(s.z), 4, px(s.x), px(s.z), s.r * k); q.addColorStop(0, 'rgba(133,115,84,.95)'); q.addColorStop(0.6, 'rgba(128,112,80,.6)'); q.addColorStop(1, 'rgba(120,110,70,0)'); g.fillStyle = q; g.fillRect(px(s.x - s.r), px(s.z - s.r), 2 * s.r * k, 2 * s.r * k); }
  for (const [w, p] of ROADS) if (w > 4) line(p, w, dry ? '#74716b' : '#5d5e5e'); else { line(p, w, '#8d7a58'); line(p, 0.8, '#7b8148'); }
  line(ROADS[0][1], 0.22, '#d9d6c6', [3, 4]);
  g.setLineDash([]); g.strokeStyle = 'rgba(70,66,58,.35)'; g.lineWidth = 1; for (let i = 0; i <= 21; i++) { g.beginPath(); g.moveTo(px(-21 + i * 2), px(4)); g.lineTo(px(-21 + i * 2), px(23)); g.moveTo(px(-21 + i * 2), px(-25)); g.lineTo(px(-21 + i * 2), px(-4)); g.stroke(); }
  const pix = g.getImageData(0, 0, K, K).data, tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  terrain.mesh.material.dispose(); terrain.mesh.material = withDetail(new THREE.MeshLambertMaterial({ map: tex }), 0.42, 0.42); terrain.mesh.renderOrder = 5; const soil = [split(terrain.mesh, 300)]; scene.add(...soil); // the ground is drawn last, so nothing is painted under houses and people

  // ---------- builders ----------
  const kit = makeKit({ gy, W, cover, prints, roadD, rng, cov }), { B, roofB, near, fine, solid, shade, frame, wall, gable, door, corners, print, clash, house, barn, lowWall, prop, sandbags, car, T } = kit;

  // ---------- airfield ----------
  const airfield = () => makeAirfield(kit, { scene, y: STRIP.y, S: STRIP, solid, cov, sandbags, rng, oz });

  // ---------- town ----------
  if (dry) kit.dry = true; const { pick, style } = kit;
  const row = (along, from, to, off, f, skip) => { let p = from; while (p < to) { const w = pick([8, 8, 10, 10, 12]), c = Math.round(p + w / 2), cx = along === 'x' ? c : off, cz = along === 'x' ? off : c, d = 8; if (c + w / 2 > to) break; if (skip.some(([a, b]) => c + w / 2 > a && c - w / 2 < b)) { p += 2; continue; } if (!clash(cx, cz, w, d, f)) house(cx, cz, f, w, d, rng() < 0.6 ? 2 : 1, style()); p = c + w / 2 + pick([2, 3, 4]); } };
  if (dry) { house(0, -36, 0, 16, 10, 2, style()); house(-12, -36, 0, 6, 8, 1, style()); } else { kit.MT = 'stone'; const F = frame(0, -38, gy(0, -38) + 0.02, 0), st = '#b9b1a0'; print(F, 12, 22); corners(F, 12, 22); F.bx(-6, 6, -1.2, 0.12, -11, 11, '#8b8578', { walk: true }); // church
    const tall = c => ({ c, w: 1.2, y0: 1.5, y1: 5 }), tr = { c: '#d8d2c2' }; wall(F, 'x', -6, 6, 11 - T, 11, 0.12, 7, st, [{ c: 0.5, w: 2.4, y0: 0, y1: 3.2 }], tr, 1); wall(F, 'x', -6, 6, -11, -11 + T, 0.12, 7, st, [door(3.5)], tr, -1); for (const [p, q, o] of [[-6, -6 + T, -1], [6 - T, 6, 1]]) wall(F, 'z', -11 + T, 11 - T, p, q, 0.12, 7, st, [-7, -2.5, 2, 6.5].map(tall), tr, o);
    gable(frame(0, -38, gy(0, -38) + 0.02, 1), 22, 12, 7.12, 5.6, '#5a5b60', st); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) F.bx(s * 3 - 1.5, s * 3 + 1.5, 0.12, 0.95, -6 + i * 2.6, -5.6 + i * 2.6, '#6a4c32', true); F.bx(-1.3, 1.3, 0.12, 1.1, -9.2, -8.4, '#cfc8b8', true);
    const Q = frame(-9, -30, gy(0, -38), 0); print(Q, 6, 6); corners(Q, 6, 6); Q.bx(-3, 3, -1, 19, -3, 3, st, true); Q.bx(-3.2, 3.2, 12, 12.4, -3.2, 3.2, '#d8d2c2'); Q.bx(-3.3, 3.3, 19, 19.5, -3.3, 3.3, '#d8d2c2'); for (const s of [-1, 1]) { Q.bx(-0.8, 0.8, 14, 17.4, s * 3 - 0.03, s * 3 + 0.03, '#26282b'); Q.bx(s * 3 - 0.03, s * 3 + 0.03, 14, 17.4, -0.8, 0.8, '#26282b'); }
    const ap = Q.v(0, 30, 0), cs = [[-3.5, 3.5], [3.5, 3.5], [3.5, -3.5], [-3.5, -3.5]].map(c => Q.v(c[0], 19.5, c[1])); for (let i = 0; i < 4; i++) roofB.tri(cs[i], cs[(i + 1) % 4], ap, '#4f5358', [[0, 0], [3, 0], [1.5, 4]]); }
  house(2, 31, 2, 16, 10, 2, { wall: '#cbb894', roof: '#5e5f63', trim: '#efe9da', sh: '#4b5f77', base: '#857d70', flat: dry }); // town hall
  const cross = [[-42, -26], [32, 48]]; row('x', -106, 104, -12, 0, [[-23, 23], cross[1]]); row('x', -106, 104, 12, 2, [[-23, 23], cross[0]]);
  row('z', -104, -22, 52, 3, []); row('z', -104, -22, 28, 1, [[-52, -24]]); row('z', 22, 104, -46, 1, []); row('z', 42, 104, -22, 3, []);
  for (const [x, z, f] of [[-78, -36, 0], [-60, -52, 1], [84, -34, 0], [82, 34, 2], [66, 44, 2], [-82, 38, 2]]) if (!clash(x, z, 10, 8, f)) house(x, z, f, 10, 8, 1 + (rng() < 0.4), style());
  for (const [a, b, c, d] of [[-100, -24, -66, -24], [-100, -24, -100, -60], [62, -26, 100, -26], [100, -26, 100, -66], [-104, 26, -64, 26], [60, 26, 104, 26], [104, 26, 104, 60], [-62, 60, -62, 96], [16, 44, 16, 80], [16, 80, -12, 80], [70, -50, 70, -90]]) lowWall(a, b, c, d);
  for (const [x, z, v, c] of [[-57, 2, 0, '#5b6a78'], [14, 9, 1, '#7a2f28'], [66, -2.2, 0, '#3f4a44'], [41, -58, 1, '#8a8a86'], [-35, 62, 1, '#6e6a52'], [-12, -14, 0, '#30363c'], [91, 2.4, 0, '#4a3f36']]) car(x, z, v, c);
  for (const [x, z, v] of [[-22, 1.5, 1], [24, -1.5, 1], [6, -12, 0], [-8, 12, 0], [40, -24, 0], [-34, 26, 0], [-88, 0, 1], [88, -1, 1], [44, -88, 0], [-30, 90, 0]]) sandbags(x, z, v);
  prop(4, 4 + 7, 3.2, 3.2, 0.9, '#a8a294'); for (let i = 0; i < 22; i++) { const x = Math.round((rng() - 0.5) * 190), z = Math.round((rng() - 0.5) * 190); if (Math.hypot(x, z) < 105 && roadD(x, z) > 1.5) prop(x, z, 1.1, 1.1, 1.1, pick(['#7a5c38', '#86663f', '#5c6a4c'])); }
  // ---------- farms, hamlet, outpost ----------
  for (const s of SITES.filter(q => q.t === 'farm')) { const { x, z, o } = s; house(x - o * 16, z - 18, 0, 12, 8, 2, { ...style(), wall: '#c9b79a' }); barn(x + o * 18, z + 2, 0); barn(x - o * 18, z + 16, 1, 10, 14); lowWall(x - 30, z - 32, x + 30, z - 32); lowWall(x - 32, z - 30, x - 32, z + 6); lowWall(x + 32, z - 30, x + 32, z + 30); sandbags(x, z - 24, 0); sandbags(x + o * 3, z + 24, 0); car(x + o * 4, z - 8, 1, '#8c3b2c');
    const y = gy(x, z), q = []; for (let i = 0; i < 12; i++) q.push([Math.cos(i / 6 * Math.PI) * 2.2, -Math.sin(i / 6 * Math.PI) * 2.2]); const cx = x + o * 30, cz = z - 14; for (let i = 0; i < 12; i++) { const a = q[i], b = q[(i + 1) % 12]; B.quad([cx + a[0], y - 1, cz + a[1]], [cx + b[0], y - 1, cz + b[1]], [cx + b[0], y + 9, cz + b[1]], [cx + a[0], y + 9, cz + a[1]], '#a9adad'); B.tri([cx + a[0], y + 9, cz + a[1]], [cx + b[0], y + 9, cz + b[1]], [cx, y + 11, cz], '#8d9293'); } solid(cx - 1.9, cx + 1.9, y - 1, y + 10, cz - 1.9, cz + 1.9); }
  for (const s of SITES.filter(q => q.t === 'hamlet')) { const hx = s.x + 270, hz = s.z + 260; for (const [x, z, f, w] of [[-284, -276, 1, 10], [-256, -278, 0, 8], [-250, -242, 3, 10], [-286, -244, 1, 8], [-268, -302, 0, 12]]) house(x + hx, z + hz, f, w, 8, 1 + (rng() < 0.5), style()); lowWall(-300 + hx, -290 + hz, -300 + hx, -236 + hz); lowWall(-240 + hx, -290 + hz, -240 + hx, -256 + hz); sandbags(-268 + hx, -258 + hz, 0); }
  for (const s0 of SITES.filter(q => q.t === 'outpost')) { const ox = s0.x - 200, oy = s0.z + 290, con = { wall: '#8f938c', trim: '#7c807a', sh: null, base: '#7c807a', floor: '#7f827d', flat: true }; house(188 + ox, -302 + oy, 0, 8, 6, 1, con); house(214 + ox, -298 + oy, 3, 8, 6, 1, con); const y = gy(200 + ox, -290 + oy), c = '#b9bcbc'; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) B.box(200 + i - 0.09 + ox, 200 + i + 0.09 + ox, y - 1, y + 34, -290 + j - 0.09 + oy, -290 + j + 0.09 + oy, c); for (let h = 2; h < 34; h += 2.5) { B.box(199 + ox, 201 + ox, y + h, y + h + 0.09, -291.05 + oy, -290.95 + oy, h % 5 ? c : '#a8412f'); B.box(199, 201, y + h, y + h + 0.09, -289.05, -288.95, c); B.box(198.95 + ox, 199.05 + ox, y + h, y + h + 0.09, -291 + oy, -289 + oy, c); B.box(200.95 + ox, 201.05 + ox, y + h, y + h + 0.09, -291 + oy, -289 + oy, h % 5 ? c : '#a8412f'); } solid(198.9 + ox, 201.1 + ox, y - 1, y + 3, -291.1 + oy, -288.9 + oy);
    for (const [x, z, v] of [[186, -276, 0], [198, -272, 0], [212, -277, 0], [178, -290, 1], [178, -302, 1], [226, -288, 1], [194, -314, 0], [208, -313, 0]]) sandbags(x + ox, z + oy, v); for (const [x, z] of [[206, -284], [193, -289], [204, -304]]) prop(x + ox, z + oy, 1.4, 1.4, 1.2, '#5c6a4c'); }
  if (big2) countryPlaces(C, { row, house, barn, lowWall, sandbags, car, prop, clash, style, pick, rng, roadD });
  // hay bales out in the cut fields
  if (!dry) for (const f of FIELDS) if (f[4] === 'barley' || f[4] === 'pasture') for (let i = 0; i < 7; i++) { const x = Math.round(f[0] + (rng() - 0.5) * (f[2] - 16)), z = Math.round(f[1] + (rng() - 0.5) * (f[3] - 16)); if (siteD(x, z) > 4 && roadD(x, z) > 3) prop(x, z, 1.5, 1.3, 1.25, '#b99a50'); }

  airfield();
  const rock = []; const loose = (x, z) => { kit.MT = 'stone'; if (siteD(x, z) < 6 || roadD(x, z) < 3 || clash(x, z, 4, 4, 0)) return; const y = gy(x, z), t = rng();
    if (t < (dry ? 0.86 : 0.55)) { const s = 0.8 + rng() * 0.55; rock.push({ x, y: y + 0.25, z, s, sy: s * 0.95, r: rng() * 6, c: pick(['#8d897e', '#7f7c73', '#979183']) }); solid(x - s, x + s, y - 1, y + s * 1.05, z - s, z + s); for (const [i, j] of [[s + 0.7, 0], [-s - 0.7, 0], [0, s + 0.7], [0, -s - 0.7]]) cov(x + i, z + j, 1); }
    else { kit.MT = t < 0.8 ? 'wood' : 'dirt'; const v = rng() < 0.5, L = 2.4 + rng(), h = t < 0.8 ? 0.75 : 1, c = t < 0.8 ? '#6d5941' : '#7d7050', w = t < 0.8 ? 0.35 : 0.7; const q = v ? [x - w, x + w, z - L, z + L] : [x - L, x + L, z - w, z + w]; B.box(q[0], q[1], y - 0.4, y + h, q[2], q[3], c); solid(q[0], q[1], y - 1, y + Math.max(h, 0.85), q[2], q[3]); for (const s of [-1, 1]) for (const k of [-1.3, 0, 1.3]) cov(v ? x + s * (w + 0.7) : x + k, v ? z + k : z + s * (w + 0.7), 1); } };
  for (let i = 0; i < C.loose; i++) loose((rng() - 0.5) * (S - 140), (rng() - 0.5) * (S - 140)); for (const s of SITES.slice(1)) for (let i = 0; i < 26; i++) { const a = rng() * 6.283, r = s.r + 8 + rng() * 95; loose(s.x + Math.cos(a) * r, s.z + Math.sin(a) * r); } for (let i = 0; i < 46; i++) { const a = rng() * 6.283, r = 128 + rng() * 80; loose(Math.cos(a) * r, Math.sin(a) * r); }
  // ---------- hedgerows, trees ----------
  kit.MT = 'leaf';
  const bush = [], oak = [], pine = [], VN = S / 10, veg = new Uint8Array(VN * VN), greens = dry ? ['#7d8563', '#889070', '#727b5a', '#8f9474'] : ['#6b7d46', '#77874c', '#637542', '#828c52'], darks = dry ? ['#56694a', '#4f6146', '#60704d'] : ['#4c6446', '#465d42', '#556c4a'];
  const tree = (l, x, z, s, c, slim = 0) => { if (dry && !slim && l === oak) s *= 0.6; /* olive trees */ if (siteD(x, z) < 2 && l !== oak || stripD(x, z) < 6 || roadD(x, z) < 2.2 || clash(x, z, 2, 2, 0, 1)) return; l.push({ x, y: gy(x, z) - 0.15, z, s: slim ? s * 0.42 : s, sy: s * (slim ? 1.15 + rng() * 0.25 : 0.88 + rng() * 0.3), r: rng() * 6.3, c }); trees.push({ x, z, r: 0.34 * s }); };
  for (const [x, z, w, d] of FIELDS) for (const [ax, az, bx, bz] of [[x - w / 2, z - d / 2, x + w / 2, z - d / 2], [x - w / 2, z + d / 2, x + w / 2, z + d / 2], [x - w / 2, z - d / 2, x - w / 2, z + d / 2], [x + w / 2, z - d / 2, x + w / 2, z + d / 2]]) {
    if (rng() < 0.22) continue; const v = ax === bx, L = v ? bz - az : bx - ax, n = Math.floor(L / 4), gap = Math.floor(rng() * n), stone = rng() < (dry ? 2 : 0.25); if (stone) { v ? lowWall(ax, az + 2, ax, az + L * 0.6) : lowWall(ax + 2, az, ax + L * 0.6, az); continue; }
    for (let i = 0; i < n; i++) { if (Math.abs(i - gap) < 2 || i % 11 === 5) continue; const X = v ? ax : ax + i * 4 + 2, Z = v ? az + i * 4 + 2 : az; if (roadD(X, Z) < 4 || siteD(X, Z) < 3 || clash(X, Z, 5, 5, 0)) continue; const y = gy(X, Z), h = 1.5; solid(v ? X - 0.6 : X - 2, v ? X + 0.6 : X + 2, y - 1, y + h, v ? Z - 2 : Z - 0.6, v ? Z + 2 : Z + 0.6); for (const q of [-1.2, 1.2]) cov(v ? X + q : X, v ? Z : Z + q, h); for (let j = 0; j < 4; j++) { const o = -1.6 + j * 1.05; bush.push({ x: v ? X + (rng() - 0.5) * 0.4 : X + o, y: y + 0.55, z: v ? Z + o : Z + (rng() - 0.5) * 0.4, s: 0.95 + rng() * 0.3, sy: 1 + rng() * 0.35, r: rng() * 6, c: pick(greens) }); } if (i % 4 === 1 && rng() < 0.6) tree(oak, v ? X + 1.4 : X, v ? Z : Z + 1.4, 0.9 + rng() * 0.6, pick(greens)); }
  }
  if (dry) for (const [x, z, w, d, c] of FIELDS) if (c === 'olive') for (let i = 5; i < w - 4; i += 9) for (let j = 5; j < d - 4; j += 9) if (rng() < 0.86) tree(oak, x - w / 2 + i + (rng() - 0.5) * 1.6, z - d / 2 + j + (rng() - 0.5) * 1.6, 0.85 + rng() * 0.45, pick(greens));
  for (const [x, z, a, b] of WOODS) { const n = Math.floor(Math.PI * a * b / (dry ? hq ? 130 : 220 : hq ? 85 : 150)); for (let i = 0; i < n; i++) { const t = rng() * 6.283, r = Math.sqrt(rng()), X = x + Math.cos(t) * r * a, Z = z + Math.sin(t) * r * b; if (Math.max(Math.abs(X), Math.abs(Z)) > H2 - 15 || inField(X, Z, -3)) continue; rng() < (dry ? 0.85 : 0.45) ? tree(pine, X, Z, 1.1 + rng() * 0.7, pick(darks)) : tree(oak, X, Z, 0.9 + rng() * 0.6, pick(greens)); if (rng() < 0.3 && roadD(X, Z) > 3) bush.push({ x: X + 2, y: gy(X + 2, Z) + 0.25, z: Z, s: 0.6 + rng() * 0.5, r: rng() * 6, c: pick(greens) }); }
    for (let j = 0; j < VN; j++) for (let i = 0; i < VN; i++) if (Math.hypot((i * 10 - H2 + 5 - x) / a, (j * 10 - H2 + 5 - z) / b) < 0.95) veg[j * VN + i] = 1; }
  for (let i = 0; i < 26; i++) { const x = (rng() - 0.5) * 220, z = (rng() - 0.5) * 220; if (Math.hypot(x, z) < 118) tree(oak, x, z, 0.8 + rng() * 0.4, pick(greens)); }
  for (let i = 0; i < C.lone; i++) { const x = (rng() - 0.5) * (S - 100), z = (rng() - 0.5) * (S - 100); if (!inField(x, z, -2) && siteD(x, z) > 5) tree(oak, x, z, 0.8 + rng() * 0.7, pick(greens)); }
  if (big2) avenues(C, rng, (x, z, s) => { if (siteD(x, z) > 2 && Math.abs(x) < H2 - 20 && Math.abs(z) < H2 - 20 && (!dry || rng() < 0.45)) dry ? tree(pine, x, z, s, pick(darks), 1) : tree(oak, x, z, s, pick(greens)); }); /* cypresses */
  if (dry) for (let i = 0; i < (hq ? 900 : 500); i++) { const x = (rng() - 0.5) * (S - 80), z = (rng() - 0.5) * (S - 80); if (inField(x, z, -2) || siteD(x, z) < 4 || roadD(x, z) < 3 || stripD(x, z) < 8) continue; const n = 1 + Math.floor(rng() * 4); for (let k = 0; k < n; k++) { const X = x + (rng() - 0.5) * 5, Z = z + (rng() - 0.5) * 5; bush.push({ x: X, y: gy(X, Z) + 0.15, z: Z, s: 0.4 + rng() * 0.55, r: rng() * 6, c: pick(['#7f8258', '#8f8a5c', '#6f7850', '#9a9168']) }); } } /* scrub */
  const { shape, cyl, cone } = plantShapes();
  const leaf = new THREE.MeshLambertMaterial({ vertexColors: true });
  // far off: a pine is two cones with five sides, a bush is a box without a floor, pulled in at the top
  const raw = (P, C) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); return g; }, flatCone = l => { const P = [], C = []; for (const [r, h, y, s] of l) for (let i = 0; i < 5; i++) { const a = i / 5 * 6.2832, b = (i + 1) / 5 * 6.2832; P.push(Math.sin(a) * r, y, Math.cos(a) * r, Math.sin(b) * r, y, Math.cos(b) * r, 0, y + h, 0); for (const k of [s * 0.8, s * 0.8, s]) C.push(k, k, k); } return raw(P, C); };
  const flatBush = () => { const P = [], C = [], a = [[-0.9, -0.9], [0.9, -0.9], [0.9, 0.9], [-0.9, 0.9]], b = a.map(q => q.map(v => v * 0.55)), v = (q, y) => { P.push(q[0], y, q[1]); const k = 0.52 + 0.3 * (y + 0.85); C.push(k, k, k); }; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; v(a[j], -0.8); v(a[i], -0.8); v(b[i], 0.8); v(a[j], -0.8); v(b[i], 0.8); v(b[j], 0.8); } v(b[0], 0.8); v(b[2], 0.8); v(b[1], 0.8); v(b[0], 0.8); v(b[3], 0.8); v(b[2], 0.8); return raw(P, C); };
  const c0 = scene.children.length;
  const lods = [chunked(shape([[0, 6, 0, 2.2, 1], [1.7, 4.4, 0.6, 1.75], [-1.5, 4.8, 1.0, 1.8], [0.2, 4.1, -1.7, 1.7], [-1, 3.6, -0.6, 1.3], [0.6, 3.5, 1.7, 1.3]], [cyl(0.2, 0.36, 3.8)]), leaf, oak, 120, true, shape([[0, 5.7, 0, 2.5], [1.5, 4.3, 0.2, 1.95], [-1.3, 4.5, 0.5, 2]], [cyl(0.2, 0.36, 3.8)]), shape([[0, 4.9, 0, 2.95]], []))]; lods.push(chunked(shape([], [cyl(0.14, 0.26, 2.4), cone(1.9, 3.4, 1.5, 0.62), cone(1.5, 3, 3.5, 0.8), cone(1.05, 2.8, 5.3, 1)]), leaf, pine, 150, true, flatCone([[1.9, 4.2, 1.5, 0.66], [1.35, 4.3, 3.8, 0.92]]), null, 130), chunked(shape([[0, 0, 0, 1]], []), leaf, bush, 120, hq, flatBush(), null, 95)); scene.add(...lods);

  let rocks; { const q = new THREE.DodecahedronGeometry(1, 0); q.scale(1.15, 0.85, 1.05); const n = q.attributes.position.count; q.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3)); rocks = chunked(q, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), rock, big2 ? 120 : 200); scene.add(rocks); }
  const woods = scene.children.slice(c0); // for the heat test: what belongs to what
  const parts = kit.finish(scene, hq), leaves = new NearLeaves(scene, { oak, pine, bush }, hq);
  const nearUpdate = (p, dir, t) => { leaves.time.value = t; leaves.update(p, dir); if (big2) for (const m of rocks.children) { const s = m.boundingSphere; m.visible = Math.hypot(s.center.x - p.x, s.center.z - p.z) < 190 + s.radius; } /* a stone further off is a speck */ for (const g of parts) for (const m of g.children) { const s = m.geometry.boundingSphere; m.visible = Math.hypot(s.center.x - p.x, s.center.z - p.z) < g.far + s.radius * 0.6; } };

  // ---------- grass and crops around the player ----------
  const colAt = (x, z) => { const i = (clamp(Math.floor(px(z)), 0, K - 1) * K + clamp(Math.floor(px(x)), 0, K - 1)) * 4; return [pix[i], pix[i + 1], pix[i + 2]]; };
  const { grass, update } = makeGrass(scene, { hq, gy, W, inField, colAt, half: H2 - 5, bare: (x, z, c, f) => Math.abs(z - STRIP.rz) < STRIP.rw / 2 + 0.5 || (z > 493 + oz && z < 521 + oz && x > -196 && x < 56) || c[0] - c[2] < 24 || (c[1] < c[0] - 4 && !(f && f[4] !== 'plow')) || (f && (f[4] === 'plow' || f[4] === 'olive')) || (siteD(x, z) < 0 && c[1] < c[0]) });
  scene.add(new THREE.AmbientLight(0xfff6e8, 0.75)); // keeps rooms readable
  W.buildNav();
  const ground = (x, z) => { if (roadD(x, z) < 0 || Math.abs(z - STRIP.rz) < STRIP.rw / 2) return 'road'; const c = colAt(x, z); return c[0] - c[2] < 24 ? 'road' : c[1] > c[0] - 4 ? 'grass' : 'dirt'; };
  const hider = new Hider({ gy, W }); for (const g of kit.big) for (const m of g.children) if (!m.userData.joined) hider.mesh(m);
  const farTrees = new FarTrees(lods); let shapes = true;
  return { dry2: dry, parts: { trees: [...woods, ...leaves.sets.map(q => q.im)], houses: [...kit.big, ...parts], ground: soil }, hider, hf, grass, leaves, ground, wind: t => { leaves.time.value = t; }, nearUpdate, lod: p => { if (lodUpdate(lods, p)) shapes = true; }, farTrees: (cam, dir, all) => { farTrees.far = all || !big2 ? 1e9 : scene.fog.far + 20; farTrees.tick(cam, dir, shapes, all); shapes = false; }, roads: ROADS, size: S, terrain, world: W, coverPts: cover, trees, veg: { g: veg, n: VN, c: 10 }, prints, img: cv, update, fog: C.fog, strip: STRIP, park: -70, airSpawn: { x: -62, z: 521 + oz, vx: 7, vz: 502 + oz }, airAmmo: { x: -34, z: 508 + oz } };
}
