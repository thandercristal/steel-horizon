// The big country: 2.4 km of farmland with nine places 500 to 900 m apart, for wars with real drives in between. Built by valley.js from this list.
// x to the east, z to the south. The town lies in the middle, your base and the airfield in the south, the enemy's base in the north.
import { mulberry } from './noise.js';

export const COUNTRY = {
  S: 2400, seg: [330, 250], K: 3072, M: 768, loose: 900, lone: 420, oz: 600, fog: [1.6, 1.6], // size, ground squares, pixels of the ground picture, loose cover, single trees, how far south the airfield lies, how far you see
  STRIP: { x0: -600, x1: 600, z0: 1070, z1: 1200, rz: 1136, rw: 34, rx: 565 },
  SITES: [{ n: 'town', x: 0, z: 0, r: 122, b: 60 }, { n: 'south farm', t: 'farm', o: 1, x: -460, z: 600, r: 42, b: 40 }, { n: 'west farm', t: 'farm', o: -1, x: -820, z: 50, r: 42, b: 40 }, { n: 'north farm', t: 'farm', o: 1, x: 620, z: -960, r: 42, b: 40 },
    { n: 'mill village', t: 'village', x: 440, z: 520, r: 100, b: 55, v: false }, { n: 'east village', t: 'village', x: 940, z: -520, r: 100, b: 55, v: true }, { n: 'depot', t: 'depot', x: 820, z: 90, r: 48, b: 40 }, { n: 'hamlet', t: 'hamlet', x: -500, z: -540, r: 42, b: 45 }, { n: 'outpost', t: 'outpost', x: 300, z: -600, r: 30, b: 45 }],
  // and small farmhouses beside the roads
  CROFTS: [[-4, 511, 0], [-620, -363, 1], [161, -295, 3], [-625, 26, 2], [359, 51, 2], [1060, -248, 1], [-235, -873, 3], [664, 346, 1], [-641, 247, 0], [236, 742, 0]],
  ROADS: [ // [width, points]; the narrow ones are farm tracks
    [6.4, [[-1240, 10], [-1000, -20], [-760, -30], [-480, 30], [-260, 10], [-122, 0], [122, 0], [260, 0], [470, 50], [700, 20], [820, 10], [1030, -20], [1240, 0]]],
    [5.2, [[40, 0], [40, -112], [90, -240], [190, -380], [260, -500], [360, -555], [470, -690], [545, -820], [540, -905], [480, -1000], [300, -1060], [0, -1050], [-20, -1080]]],
    [5.2, [[-34, 0], [-34, 112], [-80, 260], [-60, 440], [0, 600], [20, 760], [0, 900], [-60, 1000], [-60, 1100]]],
    [5.2, [[-760, -30], [-760, -160], [-690, -320], [-590, -440], [-492, -520], [-400, -485], [-220, -520], [0, -560], [140, -540], [260, -500]]],
    [5.2, [[-400, -485], [-390, -640], [-330, -800], [-180, -980], [-20, -1080]]],
    [5.2, [[0, 900], [-160, 860], [-320, 740], [-395, 660], [-380, 540], [-420, 440], [-600, 330], [-720, 200], [-750, 90], [-760, -30]]],
    [5.2, [[0, 900], [190, 830], [320, 690], [345, 600], [345, 520], [535, 520], [600, 420], [680, 250], [700, 130], [700, 20]]],
    [5.2, [[1030, -20], [1060, -160], [1010, -320], [940, -420], [940, -620], [850, -720], [740, -820], [695, -905], [700, -1010], [580, -1060], [480, -1000]]],
    [5.2, [[360, -555], [540, -560], [740, -540], [940, -520]]], [5.2, [[-380, 540], [-240, 470], [-60, 440]]], [5.2, [[345, 520], [240, 430], [230, 220], [260, 0]]],
    [3.6, [[-390, 610], [-440, 606]]], [3.6, [[-752, 60], [-800, 60]]], [3.6, [[820, 10], [820, 70]]], [3.6, [[540, -905], [600, -945]]], [3.6, [[360, -555], [318, -585]]],
    [3.6, [[-260, 10], [-300, -120], [-280, -300], [-220, -520]]], [3.6, [[1010, -320], [860, -300], [700, -330], [540, -560]]], [3.6, [[-1000, -20], [-1020, 200], [-900, 330], [-600, 330]]]],
  WOODS: [ // center, half length, half width
    [-1000, -430, 150, 180], [-170, -270, 90, 80], [-960, 520, 130, 130], [-640, 900, 170, 100], [210, -840, 120, 80], [-720, -900, 200, 130], [1060, 330, 90, 170], [740, 780, 190, 120], [90, 330, 70, 90], [-300, 220, 90, 80],
    [560, -290, 110, 90], [1070, -900, 90, 170], [-60, -760, 120, 80], [330, 930, 110, 60], [-560, 160, 60, 60], [470, 250, 80, 60], [-220, 700, 90, 60], [300, -690, 60, 40]],
  hills: [[[140, -660], [470, -590], 110, 24], [[-1020, 330], [-760, 480], 120, 16], [[600, -260], [900, -190], 110, 13], [[-720, -800], [-320, -720], 120, 12], [[560, 700], [840, 830], 120, 14]], // from, to, width, height
};

for (const [x, z, f] of COUNTRY.CROFTS) COUNTRY.SITES.push({ n: 'croft', t: 'croft', x, z, f, r: 17, b: 24 });

// fields wherever there is room: not on roads, in villages or in the woods
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export function makeFields(C) {
  const rng = mulberry(5), L = [], crops = C.dry ? ['olive', 'olive', 'olive', 'wheat', 'plow', 'olive', 'pasture', 'pasture'] : ['wheat', 'wheat', 'barley', 'barley', 'plow', 'rape', 'pasture', 'pasture'];
  const seg = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); };
  const road = (x, z) => { let m = 1e9; for (const [w, p] of C.ROADS) for (let i = 1; i < p.length; i++) m = Math.min(m, seg(x, z, p[i - 1], p[i]) - w / 2); return m; };
  for (let k = 0; k < 5200 && L.length < 92; k++) {
    const big = k < 3000, w = Math.round(big ? 110 + rng() * 110 : 70 + rng() * 60), d = Math.round(big ? 90 + rng() * 90 : 60 + rng() * 50), x = Math.round((rng() - 0.5) * (C.S - 150 - w)), z = Math.round((rng() - 0.5) * (C.S - 150 - d)), c = crops[Math.floor(rng() * crops.length)];
    if (z + d / 2 > C.STRIP.z0 - 90 || L.some(f => Math.abs(f[0] - x) < (f[2] + w) / 2 + 9 && Math.abs(f[1] - z) < (f[3] + d) / 2 + 9)) continue;
    if (C.SITES.some(s => Math.hypot(Math.max(0, Math.abs(s.x - x) - w / 2), Math.max(0, Math.abs(s.z - z) - d / 2)) < s.r + 8)) continue;
    let ok = true; for (let i = 0; i <= w && ok; i += 9) for (let j = 0; j <= d && ok; j += 9) { const X = x - w / 2 + i, Z = z - d / 2 + j; if (road(X, Z) < 6 || C.WOODS.some(f => Math.hypot((X - f[0]) / f[2], (Z - f[1]) / f[3]) < 0.92)) ok = false; } if (ok) L.push([x, z, w, d, c]);
  }
  return L;
}

// villages and the depot. K: the builders of valley.js
export function countryPlaces(C, { row, house, barn, lowWall, sandbags, car, prop, clash, style, pick, rng, roadD }) {
  // one street with houses on both sides, yards behind
  for (const s of C.SITES.filter(q => q.t === 'village')) {
    const A = s.v ? s.z : s.x, O = s.v ? s.x : s.z, at = (p, o) => s.v ? [O + o, p] : [p, O + o], ax = s.v ? 'z' : 'x', bag = (p, o, v) => { const [x, z] = at(p, o); sandbags(x, z, s.v ? 1 - v : v); }, wl = (p, o, q, r) => lowWall(...at(Math.min(p, q), Math.min(o, r)), ...at(Math.max(p, q), Math.max(o, r)));
    row(ax, A - 82, A + 84, O - 12, s.v ? 1 : 0, s.v ? [[A - 12, A + 12]] : []); row(ax, A - 82, A + 84, O + 12, s.v ? 3 : 2, []);
    for (const [p, o, f] of [[-58, -36, 0], [-20, 38, 2], [30, -38, 0], [62, 38, 2], [-66, 36, 2]]) { const [x, z] = at(A + p, o), F = s.v ? (f ? 3 : 1) : f; if (!clash(x, z, 10, 8, F)) house(x, z, F, 10, 8, 1 + (rng() < 0.4), style()); }
    { const [x, z] = at(A + 14, 42); if (!clash(x, z, 14, 14, 0)) barn(x, z, 0); }
    wl(A - 80, -26, A - 40, -26); wl(A + 40, 26, A + 82, 26); wl(A + 82, 26, A + 82, 54); wl(A - 80, 26, A - 80, 58); wl(A + 14, -26, A + 14, -56);
    bag(A - 60, 1.4, 1); bag(A + 20, -1.4, 1); bag(A + 74, 1.2, 1); bag(A - 30, -26, 0); bag(A + 50, 30, 0);
    for (const [p, o, c] of [[-12, 2.6, '#5b6a78'], [48, -2.8, '#7a2f28']]) { const [x, z] = at(A + p, o); car(x, z, s.v ? 1 : 0, c); }
    for (let i = 0; i < 12; i++) { const [x, z] = at(A + Math.round((rng() - 0.5) * 160), Math.round((rng() - 0.5) * 110)); if (roadD(x, z) > 1.5) prop(x, z, 1.1, 1.1, 1.1, pick(['#7a5c38', '#86663f', '#5c6a4c'])); }
  }
  for (const s of C.SITES.filter(q => q.t === 'croft')) { const { x, z, f } = s; house(x, z, f, 10, 8, 1 + (rng() < 0.6), style()); const o = f % 2 ? [0, 11] : [11, 0]; lowWall(x + o[0] - (f % 2 ? 6 : 0), z + o[1] - (f % 2 ? 0 : 6), x + o[0] + (f % 2 ? 6 : 0), z + o[1] + (f % 2 ? 0 : 6)); for (const [a, b] of [[-8, 7], [8, -7]]) if (roadD(x + a, z + b) > 2) prop(x + a, z + b, 1.2, 1.2, 1.1, pick(['#7a5c38', '#86663f', '#5c6a4c'])); }
  // barns around a yard full of crates
  for (const { x, z } of C.SITES.filter(q => q.t === 'depot')) {
    barn(x - 26, z + 8, 0); barn(x + 26, z + 8, 0); barn(x - 14, z + 34, 1, 10, 14); house(x + 16, z + 34, 2, 12, 8, 2, { ...style(), wall: '#b9b1a0' }); house(x - 30, z - 24, 0, 8, 6, 1, { ...style(), wall: '#c9b79a' });
    lowWall(x - 44, z - 34, x - 6, z - 34); lowWall(x + 6, z - 34, x + 44, z - 34); lowWall(x - 46, z - 32, x - 46, z + 40); lowWall(x + 46, z - 32, x + 46, z + 40);
    for (const [a, b, v] of [[-10, -28, 0], [10, -28, 0], [0, 4, 0], [-8, 20, 1], [30, -16, 1]]) sandbags(x + a, z + b, v);
    for (const [a, b, h] of [[-6, -6, 2.2], [-3.4, -6, 1.2], [6, -10, 1.2], [8.6, -10, 2.2], [8.6, -7.4, 1.2], [3, 12, 2.2], [32, -26, 1.2], [34.6, -26, 2.2]]) prop(x + a, z + b, 2.3, 2.3, h, pick(['#7a5c38', '#5c6a4c', '#86663f']));
  }
}

// rows of trees along the roads, in stretches. tree(x, z, size)
export function avenues(C, rng, tree) {
  for (const [w, p] of C.ROADS) { if (w < 5) continue; let on = 0, left = 0, gap = 13, next = 0, run = 0; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L, nz = (b[0] - a[0]) / L;
    for (let s = 0; s < L; s += 2, run += 2) { if (left <= 0) { left = 90 + rng() * 170; const q = rng(); on = q < 0.38 ? 3 : q < 0.6 ? 1 : q < 0.8 ? 2 : 0; gap = 11 + rng() * 7; } left -= 2; if (run < next) continue; next = run + gap * (0.85 + rng() * 0.3); const x = a[0] + (b[0] - a[0]) * s / L, z = a[1] + (b[1] - a[1]) * s / L, o = w / 2 + 3.4; if (on & 1 && rng() < 0.9) tree(x + nx * o, z + nz * o, 0.95 + rng() * 0.45); if (on & 2 && rng() < 0.9) tree(x - nx * o, z - nz * o, 0.95 + rng() * 0.45); } } }
}
