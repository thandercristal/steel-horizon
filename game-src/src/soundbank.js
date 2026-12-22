// The sounds of the battlefield, worked out as real recordings are built up: the pressure wave of the shot, the body of the blast, the gun's own metal,
// the slap back from the ground and tree lines, and what the air does to it all over distance. Made once into buffers, so playing them costs almost nothing.
const TAU = Math.PI * 2; let sd = 77; const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647, N = () => R() * 2 - 1;
class Tape { // one sound being built
  constructor(sr, sec) { this.sr = sr; this.d = new Float32Array(Math.ceil(sr * sec)); }
  // blast wave: jump up, fall through zero, slow return. T = length of the push in seconds
  wave(at, T, g) { const d = this.d, s = this.sr, a = Math.floor(at * s), n = Math.floor(T * s * 5); for (let i = 0; i < n && a + i < d.length; i++) { const t = i / s / T; d[a + i] += g * (1 - t) * Math.exp(-1.1 * t); } }
  // filtered noise with a sharp start: lp/hp corner frequencies, sweeping lp towards lp2; dec: time to fall to 1/e
  hiss(at, dec, g, lp, hp = 20, lp2 = lp, att = 0.0006, curve = 1) {
    const d = this.d, s = this.sr, a = Math.floor(at * s), n = Math.min(d.length - a, Math.floor(dec * 6.5 * s)); let x = 0, y = 0, h = 0, px = 0, k = 0, m = 0, e = 0; const nh = Math.exp(-TAU * hp / s);
    for (let i = 0; i < n; i++) { const t = i / s; if (i % 16 === 0) { k = 1 - Math.exp(-TAU * Math.min(lp2 + (lp - lp2) * Math.exp(-t / dec * 1.3), s * 0.45) / s); m = Math.min(4, 0.9 / Math.sqrt(k)); } if (i % 4 === 0) e = Math.exp(-Math.pow(t / dec, curve)) * m; x += (N() - x) * k; y += (x - y) * k; h = nh * (h + y - px); px = y; d[a + i] += h * g * (t < att ? t / att : 1) * e; }
  }
  // a tone that sinks from f0 to f1 and dies away: the thump in the chest
  thump(at, f0, f1, dec, g) { const d = this.d, s = this.sr, a = Math.floor(at * s), n = Math.min(d.length - a, Math.floor(dec * 6 * s)); let p = 0; for (let i = 0; i < n; i++) { const t = i / s; p += TAU * (f1 + (f0 - f1) * Math.exp(-t / dec * 2.2)) / s; d[a + i] += Math.sin(p) * g * Math.exp(-t / dec) * Math.min(1, t / 0.0015); } }
  // struck metal, wood...: modes [frequency, decay, strength]
  ring(at, modes, g) { const d = this.d, s = this.sr, a = Math.floor(at * s); for (const [f, dec, k] of modes) { const n = Math.min(d.length - a, Math.floor(dec * 6 * s)), w = TAU * f * (0.985 + R() * 0.03) / s, ph = R() * 6; for (let i = 0; i < n; i++) d[a + i] += Math.sin(ph + w * i) * g * k * Math.exp(-i / s / dec); } }
  // the open country answering: scattered slaps from ground, walls and woods, each duller than the last
  echoes(g, len, dull, list) { const src = this.d.slice(0, Math.floor(this.sr * 0.09)), d = this.d, s = this.sr; for (const [t, k] of list) { const a = Math.floor(t * (0.9 + R() * 0.2) * s), c = 1 - Math.exp(-TAU * dull / (1 + t * 3) / s); let x = 0; for (let i = 0; i < src.length && a + i < d.length; i++) { x += (src[i] - x) * c; d[a + i] += x * k * g; } } this.hiss(0.02, len, g * 0.2, dull, 60, dull * 0.22, 0.05, 0.8); }
  lowpass(f) { const d = this.d, k = 1 - Math.exp(-TAU * f / this.sr); let x = 0, y = 0; for (let i = 0; i < d.length; i++) { x += (d[i] - x) * k; y += (x - y) * k; d[i] = y; } return this; }
  // loud, dense, never above 1; short fade at the end. hp: nothing below this, since a phone's speaker can't play it and it only eats up the loudness
  done(ctx, drive = 1.6, peak = 0.9, hp = 60) { const d = this.d, hk = 1 - Math.exp(-TAU * hp / this.sr); let m = 0, dc = 0, d2 = 0; for (let i = 0; i < d.length; i++) { dc += (d[i] - dc) * hk; d[i] -= dc; d2 += (d[i] - d2) * hk; d[i] -= d2; m = Math.max(m, Math.abs(d[i])); } const n = Math.tanh(drive), f = Math.floor(this.sr * 0.03); let q = 0; for (let i = 0; i < d.length; i++) { d[i] = Math.tanh(d[i] / m * drive) / n * peak; if (i > d.length - f) d[i] *= (d.length - i) / f; q = Math.max(q, Math.abs(d[i])); } const b = ctx.createBuffer(1, d.length, this.sr); b.copyToChannel(d, 0); return b; }
}
// T: blast length (ms), th: thump [from, to, decay], bark: decay of the middle, br: brightness, act: how loud the mechanism is, tail: length of the answer
const GUN = {
  rifle: { T: 0.75, th: [150, 58, 0.05], bark: 0.03, br: 6800, act: 1, tail: 0.34 }, carbine: { T: 0.55, th: [185, 75, 0.036], bark: 0.022, br: 5200, act: 1.35, tail: 0.24, soft: 0.6 }, mg: { T: 0.85, th: [135, 52, 0.055], bark: 0.034, br: 6200, act: 1.5, tail: 0.36 },
  dmr: { T: 1.25, th: [118, 42, 0.085], bark: 0.05, br: 7200, act: 0.8, tail: 0.6 }, pistol: { T: 0.45, th: [230, 95, 0.028], bark: 0.02, br: 7000, act: 1.1, tail: 0.2 }, heavy: { T: 1.7, th: [98, 36, 0.1], bark: 0.062, br: 5600, act: 1.2, tail: 0.62 }, cannon: { T: 2.6, th: [82, 29, 0.14], bark: 0.085, br: 4600, act: 0.9, tail: 0.8 } };
const METAL = [[2150, 0.006, 0.7], [3420, 0.005, 1], [5180, 0.004, 0.8], [7300, 0.003, 0.5]];
const MAKE = {
  // band 0: in your own hands, 1: near, 2: across the fields, 3: far away
  shot(ctx, k, band) {
    const G = GUN[k], sr = band > 2 ? 16000 : band > 1 ? 24000 : ctx.sampleRate, s = G.soft || 1, t = new Tape(sr, (band ? 0.55 : 0.4) + G.tail * (1.5 + band * 0.7));
    if (band < 2) { t.wave(0, G.T / 1000, 1.5 * s); t.wave(0.0031 + R() * 0.0012, G.T / 1000 * 1.25, -0.5 * s); t.hiss(0, 0.0045, 1.1 * s, G.br * 1.6, 1500); t.hiss(0.0003, G.bark * 0.5, 1.5, G.br, 420, 1700); t.hiss(0.0008, G.bark * 1.1, 1.7, 2300, 240, 620, 0.0009); t.thump(0, G.th[0] * 1.7, G.th[1] * 2, G.th[2] * 0.62, band ? 0.42 : 0.6); t.hiss(0.004, G.bark * 1.9, band ? 0.5 : 0.62, 760, 150, 330, 0.003);
      const a = G.act * (band ? 0.09 : 0.24); t.ring(0.021 + R() * 0.004, METAL, a * 0.7); t.hiss(0.021, 0.004, a * 0.8, 9000, 2500); t.ring(0.047 + R() * 0.006, METAL, a); t.hiss(0.048, 0.006, a, 8000, 1800); // bolt back, bolt home
      t.echoes(band ? 0.42 : 0.26, G.tail * 0.42, band ? 1500 : 1900, [[0.038, 0.5], [0.085, 0.42], [0.15, 0.34], [0.24, 0.3], [0.37, 0.2]]); return t.done(ctx, band ? 2.1 : 2.6, 0.92, band ? 120 : 95); }
    // at a distance the crack is gone: a dull knock, smeared by the air, and the landscape rolling on after it
    const f = band === 2 ? 2700 : 1150; t.hiss(0, band === 2 ? 0.015 : 0.032, 2, f, 190, f * 0.4, band === 2 ? 0.0012 : 0.006); t.thump(0, G.th[0] * 1.5, G.th[1] * 1.9, G.th[2] * 0.9, band === 2 ? 0.4 : 0.42); t.hiss(0.01, G.bark * 2.4, 0.95, f * 0.55, 160, 340, 0.006); t.echoes(band === 2 ? 0.75 : 1.1, G.tail * (band === 2 ? 0.75 : 1.15), band === 2 ? 900 : 480, [[0.06, 0.5], [0.13, 0.55], [0.23, 0.42], [0.36, 0.4], [0.55, 0.28], [0.8, 0.2]]); return t.lowpass(f * 1.6).done(ctx, 1.7, 0.9, 130);
  },
  boom(ctx, k, band) { // explosions. band 1: close, 2: some way off, 3: thunder on the horizon
    const big = k === 'big' ? 1.7 : k === 'small' ? 0.6 : 1, sr = band > 2 ? 12000 : band > 1 ? 24000 : ctx.sampleRate, t = new Tape(sr, 1.9 + 1.5 * big + band * 0.4);
    if (band === 1) { t.wave(0, 0.004 * big, 1.9); t.wave(0.007, 0.006 * big, -0.7); t.hiss(0, 0.012, 1.3, 9000, 700); t.hiss(0.001, 0.09 * big, 1.35, 3800, 60, 500, 0.001); t.thump(0, 170 / big ** 0.3, 62, 0.2 * big, 0.85); t.thump(0.02, 70, 40, 0.42 * big, 0.5); t.hiss(0.004, 0.16 * big, 1.7, 1900, 170, 420, 0.004); t.hiss(0.03, 0.42 * big, 1.5, 1100, 110, 260, 0.02, 0.85); for (let i = 0; i < 34 * big; i++) { const a = 0.12 + R() ** 1.5 * (1.1 + big * 0.6); t.hiss(a, 0.004 + R() * 0.012, 0.05 + R() * 0.14, 2200 + R() * 5000, 700); } for (let i = 0; i < 9; i++) t.hiss(0.35 + R() * 1.1, 0.02 + R() * 0.03, 0.1 + R() * 0.12, 700 + R() * 900, 90); // earth and splinters raining down
      t.echoes(0.3, 0.55 * big, 900, [[0.12, 0.5], [0.27, 0.4], [0.46, 0.35], [0.7, 0.25]]); return t.done(ctx, 3, 0.95, 60); }
    const f = band === 2 ? 1200 : 480; t.hiss(0, 0.05 * big, 1.9, f * 1.8, 110, f * 0.5, band === 2 ? 0.003 : 0.02); t.thump(0, 130, 58, 0.24 * big, 0.6); t.hiss(0.03, 0.5 * big, 1.6, f * 0.7, 95, f * 0.2, 0.03, 0.8); for (let i = 0; i < 6; i++) t.hiss(0.15 + i * 0.2 + R() * 0.15, 0.2 + R() * 0.15, (0.95 - i * 0.12) * (0.6 + R() * 0.6), f * 0.55, 95, f * 0.18, 0.05); return t.lowpass(f * 1.7).done(ctx, 2, 0.92, 75);
  },
  // a bullet going past: a whip crack, then the tearing sound of the air closing behind it
  crack(ctx, k) { const t = new Tape(ctx.sampleRate, 0.4); if (k === 'near') { t.wave(0, 0.00016, 1.6); t.wave(0.00034, 0.00018, -1.5); t.hiss(0, 0.0035, 1.2, 14000, 3000); t.hiss(0.0006, 0.02, 0.35, 7000, 1800, 2500); t.hiss(0.004, 0.05, 0.16, 5200, 1500, 1200, 0.004); t.wave(0.0042, 0.0003, -0.5); t.hiss(0.0042, 0.004, 0.4, 7000, 1500); } else { t.hiss(0, 0.055, 0.5, 6500, 2400, 1700, 0.018); t.ring(0.0, [[2600 + R() * 900, 0.04, 0.12]], 0.5); } return t.done(ctx, 1.4); },
  whine(ctx) { const sr = ctx.sampleRate, t = new Tape(sr, 0.75), d = t.d; let p = 0; const f0 = 3300 + R() * 1500, w = 24 + R() * 22; for (let i = 0; i < d.length; i++) { const s = i / sr; p += TAU * (f0 * Math.exp(-s * 1.7) + 90 * Math.sin(s * TAU * w)) / sr; d[i] = (Math.sin(p) + 0.35 * Math.sin(p * 2.01)) * Math.exp(-s * 5.5) * Math.min(1, s / 0.006) * (0.75 + 0.25 * Math.sin(s * TAU * w)); } t.hiss(0, 0.02, 0.5, 6000, 1500); return t.done(ctx, 1); }, // ricochet
  hit(ctx, m) {
    const t = new Tape(ctx.sampleRate, 0.5);
    if (m === 'metal') { const b = 700 + R() * 500; t.hiss(0, 0.003, 0.9, 12000, 1500); t.ring(0, [[b, 0.05, 0.6], [b * 2.32, 0.07, 0.8], [b * 3.9, 0.045, 0.7], [b * 5.6, 0.03, 0.5], [b * 8.1, 0.018, 0.3]], 0.8); }
    else if (m === 'wood' || m === 'bark') { t.hiss(0, 0.004, 0.8, 5000, 500); t.ring(0, [[310 + R() * 120, 0.018, 1], [760 + R() * 200, 0.012, 0.8], [1500, 0.006, 0.5]], 0.9); for (let i = 0; i < 5; i++) t.hiss(0.006 + R() * 0.05, 0.003, 0.25, 6000, 1500); }
    else if (m === 'stone' || m === 'plaster' || m === 'road' || m === 'wall') { t.hiss(0, 0.004, 1.2, 9000, 900); t.hiss(0.001, 0.022, 0.6, 3200, 350, 900); t.thump(0, 260, 120, 0.012, 0.5); for (let i = 0; i < 9; i++) t.hiss(0.03 + R() * 0.28, 0.002 + R() * 0.004, 0.08 + R() * 0.12, 5000 + R() * 4000, 1800); } // chips pattering down
    else if (m === 'unit') { t.thump(0, 190, 70, 0.03, 1); t.hiss(0, 0.014, 0.8, 1300, 120, 400); t.hiss(0.002, 0.03, 0.3, 700, 80); }
    else if (m === 'leaf' || m === 'hay') { t.hiss(0, 0.03, 0.5, 7000, 1800, 3000, 0.002); for (let i = 0; i < 7; i++) t.hiss(R() * 0.09, 0.005, 0.3, 8000, 2500); }
    else { t.thump(0, 170, 62, 0.028, 0.9); t.hiss(0, 0.012, 0.9, 2600, 140, 600); t.hiss(0.01, 0.07, 0.35, 1700, 200, 500, 0.01); for (let i = 0; i < 6; i++) t.hiss(0.06 + R() * 0.2, 0.004, 0.09, 3000, 500); } // earth
    return t.done(ctx, 1.5, 0.9, 110);
  },
  step(ctx, m) { const t = new Tape(ctx.sampleRate, 0.24), v = 0.8 + R() * 0.4; if (m === 'wood') { t.thump(0, 150 * v, 70, 0.03, 0.9); t.hiss(0, 0.01, 0.4, 1500, 150); t.ring(0.0, [[240 * v, 0.03, 0.4]], 0.5); t.hiss(0.055, 0.012, 0.25, 2500, 400); } else if (m === 'road') { t.hiss(0, 0.007, 0.8, 3600, 250); t.thump(0, 120 * v, 60, 0.018, 0.6); t.hiss(0.05, 0.022, 0.4, 4500, 900, 2000, 0.006); } else { t.hiss(0, 0.03, 0.5, 3000 * v, 300, 1200, 0.008); t.thump(0, 95 * v, 50, 0.022, 0.5); for (let i = 0; i < 6; i++) t.hiss(0.01 + R() * 0.09, 0.008, 0.18, 6500, 1700); } return t.done(ctx, 1.3, 0.9, 170); },
  // handling the gun: out = magazine leaves, in = magazine locks, bolt = snaps shut, cover, dry = empty click, swap = sling and cloth
  gear(ctx, k) {
    const t = new Tape(ctx.sampleRate, 0.4); const cl = (a, g, f = 1) => { t.hiss(a, 0.003, g, 9000, 1400); t.ring(a, METAL.map(([q, d, s]) => [q * f, d * 1.6, s]), g * 0.55); };
    if (k === 'out') { cl(0, 0.6, 0.8); t.hiss(0.03, 0.05, 0.28, 3800, 700, 1800, 0.02); cl(0.1, 0.35, 0.6); t.thump(0.1, 230, 130, 0.012, 0.3); } else if (k === 'in') { t.hiss(0, 0.03, 0.2, 3200, 600, 2000, 0.012); cl(0.055, 0.5, 0.6); t.thump(0.055, 250, 110, 0.02, 0.8); t.ring(0.055, [[640, 0.012, 0.8], [1180, 0.01, 0.6]], 0.6); cl(0.085, 0.7, 1.05); } else if (k === 'bolt') { cl(0, 0.45, 0.9); t.hiss(0.012, 0.03, 0.25, 5000, 900, 2500, 0.008); cl(0.055, 1, 0.75); t.thump(0.055, 300, 140, 0.014, 0.6); t.ring(0.057, [[1450, 0.014, 0.8], [2700, 0.012, 0.7]], 0.6); } else if (k === 'cover') { cl(0, 0.5, 0.5); t.thump(0.0, 210, 100, 0.03, 0.8); t.ring(0, [[520, 0.03, 0.7], [910, 0.025, 0.6]], 0.6); } else if (k === 'dry') { cl(0, 0.8, 1.2); } else { t.hiss(0, 0.05, 0.3, 2600, 300, 1200, 0.03); t.hiss(0.09, 0.04, 0.25, 3000, 400, 1200, 0.02); cl(0.17, 0.3, 0.7); } return t.done(ctx, 1.2, 0.8);
  },
  rocket(ctx) { const t = new Tape(ctx.sampleRate, 1.7); t.wave(0, 0.0032, 1.6); t.hiss(0, 0.02, 1.2, 8000, 500); t.thump(0, 105, 34, 0.13, 1.3); t.hiss(0.01, 0.38, 0.95, 5200, 160, 900, 0.012, 1.1); t.hiss(0.06, 0.5, 0.3, 2600, 500, 700, 0.12); t.echoes(0.25, 0.4, 1200, [[0.1, 0.5], [0.22, 0.4], [0.4, 0.3]]); return t.done(ctx, 2.4, 0.95, 95); },
};
// every sound exists in a few takes, so no two in a row are the same
export class Bank {
  constructor(ctx) { this.ctx = ctx; this.b = new Map(); this.q = []; }
  get(kind, a, b = 0) { const k = kind + a + b, max = kind === 'boom' || kind === 'rocket' ? 2 : 4; let l = this.b.get(k); if (!l) this.b.set(k, l = []); if (!l.length) l.push(MAKE[kind](this.ctx, a, b)); if (!l.w && l.length < max) { l.w = true; this.q.push([kind, a, b, l, max]); this.work(); } return l[Math.floor(Math.random() * l.length)]; }
  // the other takes are made in quiet moments, one at a time
  work() { if (this.on) return; this.on = true; const go = () => { const j = this.q[0]; if (!j) { this.on = false; return; } const [kind, a, b, l, max] = j; l.push(MAKE[kind](this.ctx, a, b)); if (l.length >= max) this.q.shift(); else this.q.push(this.q.shift()); setTimeout(go, 45); }; setTimeout(go, 30); }
  // everything a battle needs, made while you are still in the menus
  warm() { const J = []; for (const b of [0, 1, 2, 3]) for (const k of ['rifle', 'mg', 'carbine', 'dmr', 'pistol', 'heavy', 'cannon']) if (b || k !== 'cannon') J.push(['shot', k, b]); for (const b of [1, 2, 3]) for (const k of ['mid', 'big', 'small']) J.push(['boom', k, b]); for (const k of ['near', 'far']) J.push(['crack', k, 0]); for (const m of ['grass', 'plaster', 'unit', 'metal', 'wood']) J.push(['hit', m, 0]); for (const m of ['grass', 'road', 'wood']) J.push(['step', m, 0]); for (const m of ['out', 'in', 'bolt', 'cover', 'dry', 'swap']) J.push(['gear', m, 0]); J.push(['whine', 0, 0], ['rocket', 0, 0]); const go = () => { const j = J.shift(); if (!j) return; this.get(...j); setTimeout(go, 25); }; go(); }
}
