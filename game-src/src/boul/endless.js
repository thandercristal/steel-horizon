// Boulevard: endless mode. Wave after wave, each one harder, in one of the three cities. After each wave one upgrade, then a short break
// in which the next crowd is already on its way. What is lost stays lost, so in the end every city falls. The number of waves is the score.
import { W, H } from './city.js';
import { S, K } from './crowd.js';
import { clock } from './box.js';
import { RAMPS } from './kaplan.js';
import { ways } from './ways.js';
import { clamp } from './solid.js';
import { march, up, side, direct, heat, SIDE, ENTRY, FROM, PERKS, P0, T0, C0, pick, rnd, mixUp, N } from './campaign.js';
const R = Math.random, DARK = [0x1b1d20, 0x23272e, 0x2b2f36];
export const CITY = {
  paris: { n: 'Paris', d: 'They come from every street, and they want the shops around the big square.', g: 'Protect the marked shops. You lose at 8 smashed ones, or when nobody trusts you anymore.', L: 8 },
  tlv: { n: 'Tel Aviv', d: 'They want the junction, and some of them want the Ayalon.', g: 'Hold the marked junction. You lose when it is theirs, when the highway was blocked for 2:00 in all, or when nobody trusts you anymore.', L: 1 },
  cap: { n: 'The house on the hill', d: 'They want to get inside, and there are three stairs.', g: 'You lose when 100 people got inside, or when nobody trusts you anymore.', L: 100 },
};
// ---------- what one can choose after a wave ----------
export const list = a => a.map((t, i) => i ? t.replace('the ', '') : t).join(', ').replace(/, ([^,]*)$/, ' and $1');
const fresh = n => { for (const u of n.units) if (u.k === 'line') { u.stam = u.nerve = 1; u.brokeT = 0; } };
const lineUp = n => { const k = n.units.filter(u => u.k === 'line').length, u = n.newLine(k); n.newTeam(u, k); };
export const PICKS = { // name, what it does, how often, icon, on(n), when it can be offered
  line: ['One more line', '40 more officers, with their own arrest team.', 4, 'line', lineUp, n => n.units.filter(u => u.k === 'line').length < 11],
  team: ['Another arrest team', 'It isn’t tied to a line, so you can send it anywhere.', 2, 'arrest', n => n.newFree()],
  tank: [PERKS.tank[0], PERKS.tank[1], 2, 'water', n => PERKS.tank[4](n.spec), n => n.trucks().length],
  shield: [PERKS.shield[0], PERKS.shield[1], 3, 'hold', n => PERKS.shield[4](n.spec)],
  boots: [PERKS.boots[0], PERKS.boots[1], 1, 'move', n => PERKS.boots[4](n.spec)],
  voice: [PERKS.voice[0], PERKS.voice[1], 1, 'speak', n => PERKS.voice[4](n.spec)],
  medic: [PERKS.medic[0], PERKS.medic[1], 1, 'med', n => PERKS.medic[4](n.spec)],
  gas: ['Six more tear gas', 'For the moments when nothing else helps.', 9, 'gas', n => { n.gasLeft += 6; }, n => n.spec.gas > 0],
  fence: ['60 m more barriers', 'Put a line right behind them.', 4, 'fence', n => { n.fenceLeft += 60; }, n => n.fenceLeft !== undefined && n.fenceLeft < 200],
  rest: ['A night’s sleep', 'Every officer is fresh again, and trust goes up by 8.', 9, 'home', n => { fresh(n); n.trust = Math.min(100, n.trust + 8); }],
  fix: ['Repair crews', '', 9, 'all', n => n.wv.fix(n), n => n.wv.lost(n) > n.wv.L * 0.25],
};
const FIX = { paris: 'Three of the smashed shops are open again.', tlv: 'You win back a good part of the junction, and 0:40 for the Ayalon.', cap: 'The doors are repaired, and 25 of those inside are led out.' };
export const text = (k, id) => k === 'fix' ? FIX[id] : PICKS[k][1];
export const offer3 = n => mixUp(Object.keys(PICKS).filter(k => (n.wv.got[k] || 0) < PICKS[k][2] && (!PICKS[k][5] || PICKS[k][5](n)))).slice(0, 3);
export function choose(n, k) { n.wv.got[k] = (n.wv.got[k] || 0) + 1; PICKS[k][4](n); n.wv.offer = null; next(n); }
// ---------- the waves ----------
// each kind changes one thing about the evening. from: the first wave it can come in
const KIND = {
  crowd: { t: 'A big crowd', from: 1 }, calm: { t: 'Families and singers', x: 'Force costs more trust', from: 2, size: 1.15, mood: -0.16, bad: 0.4, fam: 0.22, start: n => { n.film = 90; } },
  runners: { t: 'Small, fast groups', x: 'They come from many sides', from: 2, size: 0.62, many: 3, speed: 1.35, mood: 0.12, bad: 1.8 }, masks: { t: 'The group in black', x: 'They hide in the crowd', from: 3, size: 0.85, black: 2 },
  dark: { t: 'Lights out', x: 'The street lights don’t work', from: 3, size: 0.95, start: n => { n.dark = 80; } }, rage: { t: 'Furious people', x: 'Fewer of them, but nobody is calm', from: 4, size: 0.66, mood: 0.24, bad: 2 },
  big: { t: 'The big one', x: 'Everybody comes at once', from: 99, size: 1.45, black: 1, many: 1 },
};
// how angry they come and how angry they get: at first, and more with every wave
const HARD = { paris: [0.17, 0.03, 0.08, 0.06], tlv: [0.27, 0.032, 0.26, 0.07], cap: [0.32, 0.032, 0.4, 0.05] };
// the next crowd is already part of the way when the upgrade page closes, so nobody sees it appear
const next = n => { // the break
  const v = n.wv; v.w++; const w = v.w, big = w % 5 === 0, L = Object.keys(KIND).filter(k => KIND[k].from <= w && k !== v.last); v.kind = big ? 'big' : w === 1 ? 'crowd' : pick(L); v.last = v.kind; const Q = KIND[v.kind]; v.ph = 'break'; v.t = 0; v.brk = w === 1 ? 1 : 26; v.len = Math.min(115, 88 + w * 3); v.dirs = Math.min(4, (w > 1) + (w > 4) + (w > 8) + 1 + (Q.many || 0));
  const [m0, m1, f0, f1] = HARD[n.goalCity], qm = (Q.mood || 0) * (n.goalCity === 'paris' && Q.mood > 0 ? 0.55 : 1); v.mood = clamp(m0 + w * m1 + qm, 0.08, 0.62); v.bad = Math.min(0.2, (0.03 + w * 0.0075) * (Q.bad || 1)); v.F = clamp(f0 + w * f1 + qm, 0.05, 0.8); const C = n.crowd, room = 4150 - C.live, size = Math.min(room, Math.min(2700, 520 + w * (n.goalCity === 'paris' ? 200 : 240)) * (Q.size || 1) * n.spec.k);
  n.spec.push = 0.75 + w * 0.06; n.spec.tough = (n.spec.tough || 1) * (1 + w * 0.15) / (1 + (w - 1) * 0.15); /* lines wear out sooner with every wave */ n.spec.black1 = 1 + (w > 7); n.spec.blackN = n.blocs.length + (w > 5 ? 1 : 0); n.spec.bsize = [14 + w * 2, 20 + w * 2.4].map(q => Math.min(44, q)); n.spec.rough = clamp(0.2 + w * 0.09, 0, 1);
  if (n.core) n.spec.pane = Math.min(2.4, 0.4 + w * 0.12); /* how fast a window breaks */ if (size > 60) v.send(n, size, Q, w); if (w > 1) n.say(`Wave ${w}: ${Q.t.toLowerCase()}. They come from ${list(v.names)}`, ...(v.at || []), { lv: 2, sec: 24, key: 'wave' });
};
const begin = n => { const v = n.wv, Q = KIND[v.kind]; v.ph = 'wave'; v.t = 0; v.top = Math.max(v.top || 0, v.w); if (Q.start) Q.start(n); const b = (Q.black || 0) + (v.w > 6 && R() < 0.4 ? 1 : 0); for (let i = 0; i < b; i++) n.addBloc(N(rnd(...n.spec.bsize) * n.spec.k), rnd(6, 34)); };
// the wave is over: most go home, those who already fight need a moment longer
const done = n => { const C = n.crowd, v = n.wv; for (const b of n.blocs) if (b.st !== 'over') { if (b.st !== 'none' && b.st !== 'hide') n.dress(b, false); for (const m of b.men) C.bl[m] = 0; b.men = []; b.st = 'over'; } for (const g of C.groups) { g.state = 'home'; g.wait.length = 0; } n.rush1 = null; for (let i = 0; i < C.n; i++) if (C.on[i] && !C.kind[i] && C.st[i] !== S.DOWN && C.st[i] !== S.HELD) { C.st[i] = S.HOME; C.anger[i] *= 0.45; if (C.role[i] === 1) C.role[i] = 0; } for (const u of n.units) if (u.k === 'line') { u.stam = Math.min(1, u.stam + 0.4); u.nerve = Math.min(1, u.nerve + 0.4); } for (const c of n.trucks()) c.tank = Math.min(1, c.tank + 0.5); n.trust = Math.min(100, n.trust + 3); v.won = v.w; v.ph = 'pick'; v.offer = offer3(n); n.sfx('cheer', n.city.cx, n.city.cy, 0.4); };
// people on their way home who are out of sight need not walk all the way
const thin = n => { const C = n.crowd, e = n.eye; for (let i = 0; i < C.n; i++) if (C.on[i] && !C.kind[i] && C.st[i] === S.HOME && (!e || C.x[i] < e[0] || C.x[i] > e[2] || C.y[i] < e[1] || C.y[i] > e[3]) && R() < 0.12) { C.gone(i); n.wentHome++; } };

const SEND = {
  paris(n, m, Q, w) { const v = this, A = mixUp([0, 1, 2, 3, 4, 5, 6]).slice(0, v.dirs), c = n.city; v.names = A.map(a => SIDE[a]); v.at = [c.exits[A[0]].x, c.exits[A[0]].y]; const s = split(A.length); A.forEach((a, i) => n.crowd.group(march(c, a, undefined, m * s[i], { mood: v.mood, bad: v.bad, fam: Q.fam ?? Math.max(0, 0.12 - w * 0.02), s: w === 1 ? 70 : 35, speed: (w === 1 ? 1.15 : 1.7) * (Q.speed || 1), first: 0, chant: 1, ...(Q.many === 3 ? { coats: DARK, name: 'A group' } : {}) }))); },
  tlv(n, m, Q, w) { const v = this, JW = [[[5, 190], [150, 190], [232, 181], [264, 181], [285, 190]], [[285, H - 5], [285, 260], [285, 192]], [[W - 5, 190], [330, 190], [288, 190]]], nm = ['the west', 'the south', 'the east'], A = mixUp([0, 1, 2]).slice(0, Math.min(3, v.dirs)); if (w === 1) A[0] = 0; v.names = A.map(a => nm[a]); v.at = JW[A[0]][0]; const s = split(A.length); A.forEach((a, i) => n.crowd.group({ n: N(m * s[i]), name: 'The crowd from ' + nm[a], route: JW[a].map(p => p.slice()), width: 13, mood: v.mood, fam: Q.fam ?? Math.max(0, 0.12 - w * 0.02), bad: v.bad, speed: (w === 1 ? 1.5 : 1.75) * (Q.speed || 1), stay: 1e9, coats: pick([DARK, [0x1f4fa0, 0x2a62b8], [0xa32420, 0xb8342a]]), tint: 0.35, flags: 0.2, spread: 13 + Math.sqrt(m * s[i]) * 0.35, s: w === 1 ? [205, 110, 100][a] : [140, 50, 40][a], chant: 1 })); v.sideT = []; for (let i = 0; i < Math.min(5, 1 + (w >> 2) + (Q.many === 3 ? 2 : 0)); i++) v.sideT.push(rnd(6, v.len - 45) | 0); v.brkT = []; for (let i = 0; i < Math.min(7, 3 + (w >> 1)); i++) v.brkT.push(rnd(16, v.len - 14) | 0); n.spec.brk = 130 + w * 18; },
  cap(n, m, Q, w) { const v = this, A = mixUp(['mall', 'sw', 'se', 'w', 'e', 'lw', 'le']).slice(0, v.dirs), s = split(A.length); v.names = [...new Set(A.map(a => FROM[a]))]; v.at = ENTRY[A[0]][0]; n.spec.climb = w > 4 ? 1 : 0; A.forEach((a, i) => n.crowd.group(up(a, m * s[i], { mood: v.mood + 0.05, bad: v.bad + 0.02, fam: Q.fam ?? 0.01, s: w === 1 ? 80 : 105, speed: (w === 1 ? 1.4 : 1.8) * (Q.speed || 1), chant: 1, first: 0 }))); },
};
// Tel Aviv, from the third wave on: whole crowds leave the junction and walk to the bridge, right up to whoever stands there
const toBridge = (n, w) => { let k = 0; for (const g of n.crowd.groups) if (g.state === 'stay' && !g.sit && g.alive > 60 && !g.toB) { const e = g.route[g.route.length - 1]; g.toB = 1; g.next = [e.slice(), [312, 190], [340, 190], [363, 190 + rnd(-6, 6)]]; g.stayT = 0; g.turns = 1; k++; if (w < 6) break; } if (k) { n.say('The crowd is moving to the bridge', 330, 190, { lv: 3, sec: 16 }); } };
const split = k => [[1], [0.6, 0.4], [0.45, 0.32, 0.23], [0.36, 0.26, 0.21, 0.17], [0.3, 0.22, 0.18, 0.16, 0.14]][k - 1] || Array(k).fill(1 / k);
const TWS = { paris: ['fire', 'split', 'flare', 'faint', 'rush', 'ring', 'black', 'film', 'dark', 'rain'], tlv: ['break', 'rush', 'bins', 'rage', 'smoke', 'film', 'black', 'song', 'break'], cap: ['rush', 'fire', 'black', 'ring', 'split', 'dark', 'wind', 'faint'] };
const ZONE = [285, 190, 21];
// how much of the junction is theirs, and those who were stopped in front of a line try again
const junction = (n, v) => { const C = n.crowd; let k = 0; C.near2(...ZONE, a => { if (!C.kind[a] && C.st[a] !== S.HELD && C.st[a] !== S.HOME) k++; }); const lim = 60; v.zk = clamp(v.zk + (k > lim ? 0.011 * Math.min(2.4, k / lim) : -0.006), 0, 1); if (k > lim) n.say('They are taking the junction', ZONE[0], ZONE[1], { key: 'zone', lv: 3 }); if (v.ph === 'wave') for (const g of C.groups) if (g.state === 'stay' && g.wait.length < 20 && !g.sit && !g.toB && (g.try = (g.try ?? rnd(6, 26)) - 1) < 0) { g.try = rnd(16, 34); const e = g.route[g.route.length - 1]; if (Math.hypot(e[0] - ZONE[0], e[1] - ZONE[1]) > 9) { g.next = [e.slice(), [ZONE[0] + rnd(-6, 6), ZONE[1] + rnd(-6, 6)]]; g.stayT = 0; g.turns = 1; } } };
export function endSpec(id, c, size) {
  const I = CITY[id], st = { id: 'wave', t: 0, k: 0, txt: '', res: null, city: id }; let N1 = null; st.fin = why => { if (st.res) return; st.res = { win: true, w: N1.wv.won || 0, v: N1.wv.won || 0, why }; N1.finish(); };
  const v = { w: 0, won: 0, got: {}, L: I.L, last: '', send: SEND[id], names: [], ph: 'break', t: 0,
    lost: id === 'paris' ? n => n.city.shops.reduce((k, s) => k + (s.core && s.broke ? 1 : 0), 0) : id === 'tlv' ? n => Math.max(n.blockS / 120, n.wv.zk) : n => n.inside, zk: 0,
    fix: id === 'paris' ? n => { for (const s of n.city.shops.filter(s => s.core && s.broke).slice(0, 3)) { s.hp = 1; s.broke = 0; s.shut = 0; } } : id === 'tlv' ? n => { n.blockS = Math.max(0, n.blockS - 40); n.wv.zk = Math.max(0, n.wv.zk - 0.4); } : n => { n.inside = Math.max(0, n.inside - 25); for (const s of n.city.shops) { s.hp = 1; s.broke = 0; } } };
  const base = { paris: { ...P0, squads: 6, snatch: 1, vans: 4, cannon: 1, cannons: 1, gas: 4, trust: 72, fire: 0.6 }, tlv: { ...T0, squads: 7, cannons: 1, fence: 120, trust: 72, ways: 1, rough: 0.3, zone: ZONE, events: { amb: 0 } }, cap: { ...C0, squads: 7, snatch: 1, cannons: 1, fence: 110, gas: 5, trust: 72, climb: 0 } }[id];
  return Object.assign(base, { id: 'e:' + id, wv: 1, name: 'Endless', len: 1e9, endless: true, k: size, goal: st, first: 34, setup(n) { N1 = n; n.wv = v; n.goalCity = id; if (id === 'paris') { n.core = 1; for (const s of c.shops) s.core = Math.hypot(s.x - c.cx, s.y - c.cy) < 75 ? 1 : 0; } next(n); }, tick(n) {
    if (st.res) return; st.t++; if (n.ways) n.ways.look(); else if (id === 'tlv') n.ways = ways(n); v.t++; if (id === 'tlv') { junction(n, v); st.zk = v.zk; } const w = v.w, lost = v.lost(n);
    if (v.ph === 'break') { thin(n); n.evT = Math.max(n.evT, 8); if (v.t >= v.brk) begin(n); } else if (v.ph === 'wave') { heat(n, v.F + v.t * 0.0006); if (v.sideT && v.sideT.includes(v.t)) side(n); if (v.brkT && v.brkT.includes(v.t)) n.ev_break(); if (id === 'tlv' && w > 2 && (v.t === 14 || v.t === 48)) toBridge(n, w); if (v.t % 3 === 0) thin(n); direct(n, st, TWS[id]); if (v.t >= v.len) done(n); }
    st.k = clamp(Math.max(lost / v.L, (30 - n.trust) / 24), 0, 1); const T = id === 'paris' ? `${lost} of ${v.L} shops lost` : id === 'tlv' ? `junction ${Math.round(v.zk * 100)}% lost` : `${n.inside} of ${v.L} inside`; st.txt = v.ph === 'pick' ? `Wave <em>${w}</em> held, ${T}` : v.ph === 'wave' ? `Wave <em>${w}</em>, ${clock(Math.max(0, v.len - v.t))} left, ${T}` : `Wave <em>${w}</em> in ${clock(Math.max(0, v.brk - v.t))}, ${T}`;
    if (lost >= v.L) st.fin({ paris: 'The shopping streets are lost', tlv: n.blockS >= 120 ? 'The Ayalon belongs to them' : 'The junction is theirs', cap: 'The house has fallen' }[id]); else if (n.trust < 6) st.fin('The city has lost its trust in the police');
  } });
}
export const kindOf = v => KIND[v.kind];
