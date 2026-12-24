// Operation: you make the plan on the map (target, landing spot, the road of the armor, the air strike, where the attack helicopter circles), press Go, and then you are inside it.
// It is one fight of the war (war.js) with helicopters around it, always at night. The armor drives as a convoy of the war.
import * as THREE from 'three';
import { War } from './war.js';
import { Heli } from './heli.js';
import { CABIN } from './helimodel.js';
import { planMap } from './plan.js';
import { Tunnels } from './tunnels.js';
import { active } from './squadai.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = (a, b) => a + Math.random() * (b - a), _v = V(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _q = new THREE.Quaternion(), smooth = t => t * t * (3 - 2 * t);
const KEY = 'sh-ops', STEP = 2.5, GAP = 14, ROAD = 950; // how much road the armor drives at most, metres
export const savedOps = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(s) ? s : []; } catch (e) { return []; } };
const store = L => { try { localStorage.setItem(KEY, JSON.stringify(L)); } catch (e) { } };
const the = q => /farm|Town|Hamlet|Depot|hill|village|Quarry|houses/.test(q.name) ? 'the ' + q.name.toLowerCase() : q.name;

export class Operation extends War {
  constructor(M) {
    super(M, null); M.op = this; M.helis = []; this.planning = true; this.T = 0; this.lz = null; this.did = {}; this.lookY = 0; this.lookP = 0; this.nv = true; this.nk = 0; this.out = 0; this.lost = 0; this.stats0 = { hit: 0 };
    const S = M.scene; this.fogC = S.fog.color.clone(); this.fogN = new THREE.Color(0x0b2412); for (const o of S.children) if (o.isAmbientLight) { o.intensity = 0.16; o.color.set(0xaebfe0); } // the lamp that keeps rooms readable by day would turn the night into a grey evening
  }

  // ---------- the plan ----------
  // everything between the target and our base is ours, the rest is theirs
  own(q) { const C = this.cq, b = C.base[0]; for (const p of C.points) { p.owner = p === q || flat(p.pos, b) > flat(q.pos, b) - 150 ? 1 : 0; p.p = p.owner ? -1 : 1; } C.flags(); if (C.line.make) C.line.dirty = true; }
  // a clear, dry, level place for a helicopter near x, z. r: how much room it needs
  spot(x, z, r = 15, far = 150) {
    const M = this.M, N = M.vnav, H = M.terrain, ok = (x, z) => { if (Math.abs(x) > M.half - 60 || Math.abs(z) > M.halfZ - 60 || (M.map.dry && !M.map.dry(x, z, 1))) return false; for (let i = -r; i <= r; i += 3) for (let j = -r; j <= r; j += 3) if (i * i + j * j <= r * r && N.no[N.at(x + i, z + j)]) return false; let a = 1e9, b = -1e9; for (let i = 0; i < 9; i++) { const w = i * 0.785, q = i < 8 ? Math.min(9, r) : 0, y = H.height(x + Math.sin(w) * q, z + Math.cos(w) * q); a = Math.min(a, y); b = Math.max(b, y); } return b - a < 1.7; };
    for (let d = 0; d <= far; d += 7) { const n = d ? Math.ceil(d * 0.9) : 1; for (let i = 0; i < n; i++) { const w = i / n * 6.283, X = x + Math.sin(w) * d, Z = z + Math.cos(w) * d; if (ok(X, Z)) return V(X, 0, Z); } } return null;
  }
  // a sensible plan for this target, so that you can just press Go
  fresh(q) {
    this.own(q); const b = this.cq.base[0], a0 = Math.atan2(b.x - q.x, b.z - q.z); let lz = null, bs = 1e9; for (const s of [0.8, -0.8, 1.15, -1.15, 0.45, -0.45, 1.5, -1.5]) for (const r of [300, 370]) { const p = this.spot(q.x + Math.sin(a0 + s) * r, q.z + Math.cos(a0 + s) * r, 15, 60); if (!p) continue; const d = flat(p, q); let v = Math.abs(d - 310) + Math.abs(s) * 20; for (const o of this.cq.points) if (o !== q && o.owner === 1 && flat(o, p) < 260) v += 200; if (this.M.map.side && this.M.map.side(p) !== this.M.map.side(q)) v += 120; if (v < bs) { bs = v; lz = p; } } if (!lz) lz = this.spot(q.x + Math.sin(a0) * 330, q.z + Math.cos(a0) * 330, 13, 260) || V(b.x, 0, b.z);
    const l = flat(lz, q) || 1; return { target: q.id, lz: { x: lz.x, z: lz.z }, humvee: true, road: [], armor: 'land', strike: { kind: 'bomb', x: q.x - (lz.x - q.x) / l * 6, z: q.z - (lz.z - q.z) / l * 6, dx: (lz.z - q.z) / l, dz: -(lz.x - q.x) / l, when: 'before' }, patrol: { on: true, x: q.x, z: q.z } };
  }
  // the way of the armor through the points you tapped → {R: a point every 2.5 m, to: where everybody gets out}
  roadOf(P) {
    const q = this.point(P.target), via = P.road.map(p => V(p.x, 0, p.z)), from = this.cq.base[0], to = this.M.motor.stop(q.pos, via.length ? via[via.length - 1] : from, 0) || q.pos, R = []; let a = from; for (const b of [...via, to]) { const r = this.route(a, b); if (!r) return null; R.push(...(R.length ? r.slice(1) : r)); a = r[r.length - 1]; } if (flat(R[R.length - 1], to) > 30) return null; return { R: R.slice(Math.max(0, R.length - Math.round(ROAD / STEP))), to: R[R.length - 1].clone() };
  }
  // where the helicopters come from: far away, over our own land if that works, and never across an enemy place
  approach(lz, far = 1450) {
    const M = this.M, C = this.cq, b = C.base[0], e = M.half - 45, ez = M.halfZ - 45, a0 = Math.atan2(b.x - lz.x, b.z - lz.z); let best = null, bs = 1e9; for (let i = 0; i < 24; i++) { const a = a0 + i / 24 * 6.283, s = Math.sin(a), c = Math.cos(a), r = Math.min(far, s ? (Math.sign(s) * e - lz.x) / s : 1e9, c ? (Math.sign(c) * ez - lz.z) / c : 1e9); if (r < 380) continue; let v = (far - r) * 0.5 + Math.abs(Math.atan2(Math.sin(a - a0), Math.cos(a - a0))) * 130; for (const q of C.points) if (q.owner === 1) for (let k = 40; k < r; k += 40) { const d = Math.hypot(lz.x + s * k - q.x, lz.z + c * k - q.z); if (d < 230) { v += (230 - d) * 0.6; } } if (v < bs) { bs = v; best = V(lz.x + s * r, 0, lz.z + c * r); } } return best || V(b.x, 0, b.z);
  }
  open() {
    const M = this.M, S = M.setup, C = this.cq; M.input.setLayout('none'); M.rally = null; /* here a helicopter brings you back */ let P = S.plan && this.point(S.plan.target) ? S.plan : null; if (P) this.own(this.point(P.target)); else P = this.fresh(this.point('D')); M.enemyLeft = 1;
    M.mapUi = planMap(M.game.ui, { plan: P, map: M.map, half: M.half, points: () => C.points, base: C.base[0], front: C.line, fresh: id => this.fresh(this.point(id)), spot: (x, z) => this.spot(x, z), road: p => this.roadOf(p), from: lz => this.approach(lz), size: { bomb: [104, 34], gun: [70, 12] }, list: savedOps, store: (i, p) => { const L = savedOps(); L[i] = { name: this.point(p.target).name, at: Date.now(), plan: JSON.parse(JSON.stringify(p)) }; store(L.slice(0, 3)); }, own: id => this.own(this.point(id)), back: () => M.game.quit(), go: p => this.launch(p) }); M.mapUi.radio = false;
  }

  // ---------- it starts ----------
  launch(P) {
    const M = this.M, C = this.cq, S = M.setup, q = this.point(P.target); this.plan = P; M.game.settings.groundSetup.plan = JSON.parse(JSON.stringify(P)); M.game.saveSettings(); M.closeMap(); this.planning = false; this.own(q); this.order({ kind: 'take', q }); this.op.stay = true; this.set('air'); C.tickets[0] = 60; C.tickets[1] = Math.round(S.enemies * (M.map.dry2 ? 1.5 : 1.1)); /* how many still come to help them */ this.prev = null; this.origin = C.base[0];
    this.lz = V(P.lz.x, 0, P.lz.z); this.from = this.approach(this.lz); const start = this.from, yaw = Math.atan2(-(this.lz.x - start.x), -(this.lz.z - start.z)); M.spawnPlayer(M.world.place(V(start.x, 0, start.z))); M.crew.mode = 'follow'; M.crew.greet = 0; M.friends.order = 'follow';
    // you, your squad and four more in the first one
    const H = this.ride(start, yaw); for (let i = 0; i < M.alphaSize; i++) M.spawnUnit(0, start, 0.7); for (const u of M.friends.alive()) H.mount(u); let n = S.friends - M.alphaSize; const add = k => { const had = M.squads.length; M.spawnForce(0, k, start); return M.squads.slice(had); }; if (n >= 4) { n -= 4; for (const s of add(4)) for (const u of s.alive()) H.mount(u); }
    this.armor(P, n, add); this.enemies(S.enemies);
    if (M.map.dry2) { M.tun = this.tun = new Tunnels(M, this); this.tun.start(q); } this.first = true; this.carT = P.humvee ? 22 : -1; if (P.patrol.on) this.gunship(start.clone().add(V(Math.cos(yaw) * 70, 0, -Math.sin(yaw) * 70)), yaw); this.setNV(true); M.game.ui.message(`Operation ${q.name}`, 4); H.say('Lights out. Next stop: ' + the(q) + '.');
  }
  ride(start, yaw) {
    const M = this.M, p = M.player, H = new Heli(M, 'yasur', start, yaw, 'Your helicopter'); M.helis.push(H); this.mine = H; H.carries = true; H.land(this.lz); p.vehicle = H; p.seat = 'ride'; H.seats.ride = p; this.lookY = 0.5; this.lookP = -0.03; this.out = 0; this.warnT = 0; M.adsToggle = false; M.ads = 0; M.reloadT = 0; M.crouching = false;
    H.onLand = () => { H.outT = 0; M.fx.shake = Math.max(M.fx.shake, 0.35); if (H.broken) { H.say('Everybody out, get away from it!'); } else H.say('Go, go, go!'); if (!this.did.land) { this.did.land = M.time; this.event('land'); } if (!this.at) this.at = V(H.pos.x, 0, H.pos.z); };
    H.onHurt = () => H.say('We are taking hits! Hold on!'); H.onDown = () => { this.lost++; const f = V(H.pos.x + H.vel.x * 3.5, 0, H.pos.z + H.vel.z * 3.5), at = flat(H.pos, this.lz) < 160 ? this.lz : this.spot(f.x, f.z, 12, 200) || this.lz; H.K.acc = 7; H.land(at); }; return H;
  }
  // the second one brings the Humvee
  carrier() {
    const M = this.M, v = M.vehicles.find(q => q.mine && q.kind === 'humvee' && !q.dead); if (!v) return; const L = this.lz, w = Math.atan2(this.from.x - L.x, this.from.z - L.z); let to = null; for (const [a, r] of [[0, 42], [0.7, 42], [-0.7, 42], [1.3, 45], [-1.3, 45], [0.3, 60], [-0.3, 60], [2, 50], [-2, 50]]) { const p = this.spot(L.x + Math.sin(w + a) * r, L.z + Math.cos(w + a) * r, 8, 0); if (p && flat(p, L) > 34) { to = p; break; } } to = to || this.spot(L.x + Math.sin(w) * 55, L.z + Math.cos(w) * 55, 8, 90); if (!to) return;
    const H = new Heli(M, 'yasur', this.from, Math.atan2(-(to.x - this.from.x), -(to.z - this.from.z)), 'The second helicopter'); M.helis.push(H); H.hang(v); v.halt(); v.hold = false; H.land(to); H.onDrop = () => { if (H.broken) return; H.say('Humvee is on the ground. Good luck.'); H.leave(this.from); }; H.onDown = up => { this.lost++; if (up) { const f = this.spot(H.pos.x + H.vel.x * 3, H.pos.z + H.vel.z * 3, 10, 150) || to; H.land(f); H.onDrop = () => { H.land(f); }; } };
  }
  gunship(at, yaw) {
    const M = this.M, P = this.plan.patrol, H = new Heli(M, 'peten', at, yaw, 'The attack helicopter'); M.helis.push(H); this.pet = H; H.home = this.from.clone(); H.patrol(this.petAt || P); H.onHurt = () => { if (H.st === 'patrol') { H.say('We are hit, breaking off. Back when it is fixed.'); this.petGo(H); } }; H.onDown = () => { this.lost++; this.petT = Infinity; };
  }
  petGo(H) { H.leave(this.from); H.busy = true; this.pet = null; this.petT = this.M.time + 95; }
  // told by you, over the radio
  petTo(p) { const H = this.pet; if (!H || H.st === 'crash' || H.dead) { this.say(this.petT < 1e9 ? `The attack helicopter is rearming, ${Math.max(1, Math.ceil(this.petT - this.M.time))} seconds.` : 'There is no attack helicopter up.'); return; } this.petAt = V(p.x, 0, p.z); H.patrol(this.petAt); H.called = false; H.say('Copy, moving over there.'); }
  hasPet() { return !!this.pet && !this.pet.dead && this.pet.st === 'patrol'; }

  // ---------- the armor ----------
  armor(P, n, add) {
    const M = this.M, W = P.way || this.roadOf(P), V2 = M.vehicles.filter(v => v.team === 0 && !v.dead), apc = V2.filter(v => v.kind === 'apc'), hum = V2.filter(v => v.kind === 'humvee'), T = V2.filter(v => v.kind === 'truck').slice(0, 2), list = [apc.find(v => v.mine), ...T, apc.find(v => !v.mine), hum.find(v => !v.mine), P.humvee ? null : hum.find(v => v.mine)].filter(Boolean); if (!W || W.R.length * STEP < 110) { this.at = null; add(n); return; }
    const R = W.R, last = Math.min(R.length - 8, Math.round((list.length * GAP + 6) / STEP)), slots = list.map((v, i) => R[Math.max(1, last - Math.round(i * GAP / STEP))]), c = this.conv = { list, slots, R, to: W.to, crew: [], left: false, out: false, at: 0 }; this.stopAt = W.to;
    list.forEach((v, i) => { v.ci = R.indexOf(slots[i]); v.csT = 0; v.boss = null; v.hold = true; v.conv = c; v.halt(); this.put(v, i); if (v.kind === 'truck') v.job = { v, conv: true, me: false, ph: 'load', to: W.to, at: slots[i], t: 0, sqs: [], sq: null, hp: v.hp }; }); let k = 0; for (const s of n > 0 ? add(n) : []) { const v = T[k++ % T.length], J = v.job; s.lift = J; J.sqs.push(s); J.sq = J.sq || s; for (const u of s.alive()) M.motor.mount(v, u); }
  }
  roll() { const c = this.conv; if (!c || c.left || !c.list.some(v => !v.dead)) return; c.left = true; this.set('convoy'); for (const v of c.list) { v.path = null; if (v.job) { v.job.ph = 'drive'; v.job.hp = v.hp; } } this.say('Armor is moving.'); }
  arrive() { const c = this.conv, was = this.ph; if (!this.did.armor) { this.did.armor = this.M.time; this.event('armor'); } const at = this.at; super.arrive(); if (this.stopAt) this.at = this.stopAt; else this.at = at; if (c && was === 'convoy') this.say(c.list.some(v => !v.dead) ? 'Armor is in position, infantry is getting out.' : 'We lost the armor on the road!'); }
  can(q) { return !!this.op && q === this.op.q && this.ph !== 'none' && this.ph !== 'secure'; }
  shut(team, q) { return team === 1 && !!this.op && q === this.op.q; }
  target(sq) { return this.op ? this.op.q : null; }
  gather() { if (this.did.land) super.gather(); }

  // most of them in the place itself, the others in small groups around it. Nobody on your landing spot
  enemies(n) {
    const M = this.M, q = this.op.q, L = this.lz; let i = 0; while (n > 0) { const k = Math.min(4, n); n -= k; const inn = i % 5 < 3; i++; let p = null; for (let j = 0; j < 40 && !p; j++) { const a = rnd(0, 6.283), r = inn ? rnd(4, q.r) : rnd(q.r + 70, q.r + 230), t = V(q.x + Math.sin(a) * r, 0, q.z + Math.cos(a) * r); if (Math.abs(t.x) > M.half - 50 || Math.abs(t.z) > M.halfZ - 50 || flat(t, L) < Math.min(150, flat(q, L) * 0.6) || (M.map.dry && !M.map.dry(t.x, t.z, 1))) continue; p = t; } if (p) M.spawnForce(1, k, M.world.place(p)); }
    const E = M.vehicles.filter(v => v.team === 1 && v.kind !== 'truck'), N = M.vnav; E.forEach((v, j) => { if (j > (M.setup.skill === 'easy' ? 0 : 1)) { v.clear(); v.gone = true; return; } const a = Math.atan2(q.x - L.x, q.z - L.z) + (j ? 0.8 : -0.8), p = N.pos(N.free(V(q.x + Math.sin(a) * q.r, 0, q.z + Math.cos(a) * q.r))); v.pos.set(p.x, 0, p.z); v.yaw = Math.atan2(p.x - L.x, p.z - L.z); v.home = p.clone(); v.path = null; v.place(1); }); M.vehicles = M.vehicles.filter(v => !v.gone);
  }

  // ---------- things happen when they are planned ----------
  event(k) { const P = this.plan; if (P.strike.kind !== 'none' && P.strike.when === k) this.strike(); if (P.armor === k) this.roll(); if (k === 'land' && P.armor === 'late') this.rollT = this.M.time + 60; }
  strike() { const s = this.plan.strike; if (this.did.strike) return; this.did.strike = this.M.time; this.M.air.request(s.kind, s.x, s.z, s.dx, s.dz); }
  step(dt) {
    const M = this.M, P = M.player; this.T += dt; this.setNV(this.nv, true); if (M.over && !this.mine) { /* keep them flying */ }
    if (this.still) M.audio.helis([]); else { for (const H of M.helis) { if (H.dead) { H.burning(dt); continue; } H.update(dt); if (H.st === 'down') this.unload(H, dt); if (H.gone) H.remove(); } M.helis = M.helis.filter(H => !H.gone); this.sounds(); } { const r = this.riding(); if (r !== this.inB) { this.inB = r; document.body.classList.toggle('inheli', r); } if (r) M.input.layouts.ground.classList.toggle('nowhere', P.vehicle.st !== 'land' || P.vehicle.broken === true); }
    if (M.over) return; if (this.tun) this.tun.tick(dt); const H = this.mine; if (!this.did.start && this.T > 1.2) { this.did.start = true; if (this.plan.armor === 'now') this.roll(); } if (!this.did.near && H && H.st === 'land' && flat(H.pos, this.lz) < 720) { this.did.near = true; this.event('before'); } if (this.rollT && M.time > this.rollT) { this.rollT = 0; this.roll(); } if (this.carT > 0 && (this.carT -= dt) <= 0) this.carrier();
    if (this.ph === 'convoy' && !this.did.armorNear && this.conv && (this.conv.R.length - this.lead().ci) * STEP < 330) { this.did.armorNear = true; this.event('armorNear'); }
    if (H && P.vehicle === H && !H.broken && !this.did['ramp' + H.uid] && H.ramp > 0.05) { this.did['ramp' + (H.uid = H.uid || M.time)] = true; H.say('Ramp is opening, get ready!'); }
    const G = this.pet; if (G && G.st === 'patrol' && G.ammo <= 0) { G.say('Out of ammunition, going home to rearm.'); this.petGo(G); } if (!this.pet && this.petT < M.time && this.plan.patrol.on) { this.petT = Infinity; const a = this.approach(this.op.q, 900); this.gunship(a, Math.atan2(-(this.op.q.x - a.x), -(this.op.q.z - a.z))); this.pet.say('Back over you with full ammunition.'); }
    if ((this.ph === 'air' || this.ph === 'convoy') && this.did.land) { const q = this.op.q; this.held = q.owner === 0 && q.p >= 0.99 && !q.n[1] ? (this.held || 0) + dt : 0; if (this.held > 6) this.over(true); }
    if (this.did.land && this.ph !== 'secure' && this.cq.tickets[1] <= 0 && M.units.filter(u => u.team === 1 && active(u) && !(this.tun && this.tun.on(u.pos))).length < 4) this.over(true);
  }
  // everybody runs down the ramp, then it goes home
  unload(H, dt) {
    const M = this.M, P = M.player; H.outT = (H.outT || 0) + dt; if (H.ramp > 0.75 && (H.dropT = (H.dropT || 0) - dt) <= 0 && H.riders.length) { H.dropT = 0.38; H.drop(H, H.riders[H.riders.length - 1]); } if (P.vehicle === H || H.riders.length) { H.idle = 0; return; } H.carries = false; H.idle = (H.idle || 0) + dt; if (H.broken) { if (H === this.mine && H.idle > 3) { this.mine = null; if (active(P) && !P.vehicle && flat(P.pos, this.op.q) > 400) M.motor.call(); } return; } if (H.idle > 3.5) { H.say('Lifting off. Good luck down there.'); H.leave(this.from); if (H === this.mine) this.mine = null; }
  }

  // ---------- you, inside the helicopter ----------
  seat(dt) {
    const M = this.M, p = M.player, H = p.vehicle, I = M.input, B = I.gb, look = I.consumeLook(), sens = 0.0042 * M.game.settings.sensitivity; p.pos.copy(H.pos); p.vel.copy(H.vel); p.crouch = 0; M.supp = 0; p.hp = Math.min(100, p.hp + dt * 5); this.lookY -= look.dx * sens; this.lookP = clamp(this.lookP - look.dy * sens, -1.1, 1.1); if (I.key('ArrowLeft')) this.lookY += dt * 2; if (I.key('ArrowRight')) this.lookY -= dt * 2;
    if (B.pause.pressed) { M.game.pause(); return; } const ready = H.st === 'down' && H.ramp > 0.7; M.input.layouts.ground.classList.toggle('canenter', ready && !this.out); if (ready && !this.out && (B.enter.pressed || I.key('KeyE') || I.gStick.y < -0.5 || I.key('KeyW') || H.outT > 5)) this.out = 0.001; if (!this.out && B.seat.pressed && H.st === 'land' && !H.broken) this.where();
    if (this.out) { this.out += dt / 1.9; this.lookY += Math.atan2(Math.sin(Math.PI - this.lookY), Math.cos(Math.PI - this.lookY)) * Math.min(1, dt * 5); this.lookP *= 1 - Math.min(1, dt * 3); if (this.out >= 1) { const o = H.out(0, 0, CABIN.door[1] - 0.2, V()); p.vehicle = null; H.seats.ride = null; p.pos.set(o.x, 0, o.z); M.world.place(p.pos); p.pos.y = M.terrain.height(p.pos.x, p.pos.z); p.vel.set(-Math.sin(H.yaw + Math.PI) * 3, 0, -Math.cos(H.yaw + Math.PI) * 3); p.vy = 0; p.yaw = H.yaw + this.lookY; p.pitch = this.lookP; this.out = 0; M._gy = M._gp = undefined; I.layouts.ground.classList.remove('invehicle', 'riding'); } else if (Math.floor(this.out * 5) !== this.stp) { this.stp = Math.floor(this.out * 5); M.audio.step(null, 'wood', 0.12); } }
    p.yaw = H.yaw + this.lookY; p.pitch = this.lookP;
  }
  // true = it has set the camera
  view(dt) {
    const M = this.M, p = M.player, H = p.vehicle, c = M.camera; if (!H || !H.heli || p.dead) return false; const t = M.time, o = this.out, m = CABIN.me, shake = (H.st === 'down' ? 0.25 : 0.5 + H.slap) * 0.0055, land = M.fx.shake * 0.04, P = [m[0], m[1], m[2]]; if (o) { const k = smooth(clamp(o / 0.22, 0, 1)), w = clamp((o - 0.12) / 0.88, 0, 1), z = 2.02 + (CABIN.door[1] - 2.02) * w * w * (3 - 2 * w); P[0] = m[0] * (1 - k); P[2] = z; const f = z < 5.2 ? CABIN.floor : CABIN.floor * clamp(1 - (z - 5.2) / 2.9, 0, 1); P[1] = m[1] * (1 - k) + (f + 1.62) * k + Math.abs(Math.sin(o * 13)) * 0.04; }
    H.out(P[0] + Math.sin(t * 40.3) * shake, P[1] + Math.sin(t * 40.3 + 1) * shake + Math.sin(t * 2.1) * 0.006 - land * Math.random(), P[2], c.position); _q.setFromEuler(_e.set(this.lookP + Math.sin(t * 33) * shake * 0.25, this.lookY, Math.sin(t * 0.9) * 0.004)); c.quaternion.copy(H.q).multiply(_q); c.fov = 74; c.updateProjectionMatrix(); c.updateMatrixWorld(); M.viewRifle.visible = false; M.feel.update(dt, M, 'off');
    const L = M.lights.sun; L.target.position.copy(H.pos); L.position.copy(H.pos).addScaledVector(M.sunDir, 150); M.fx.setScale(innerHeight, c.fov); M.audio.setListener(c.position, c.getWorldDirection(_v)); return true;
  }
  riding() { const v = this.M.player.vehicle; return !!v && !!v.heli; }
  high() { return this.riding() && this.mine && this.M.player.vehicle.agl > 12; }
  // another landing spot, by radio
  where() {
    const M = this.M, p = M.player, C = this.cq; if (M.mapUi) return; M.audio.radio(); M.input.setLayout('none'); M.mapUi = M.game.ui.mapScreen({ map: M.map, front: C.line, ride: true, land: true, view: C.view, state: () => ({ points: C.points.map(q => ({ id: q.id, name: q.name, x: q.x, z: q.z, r: q.r, owner: q.owner, p: q.p, ok: true, fight: false })), base: C.base[0], tickets: C.tickets, wait: 0, me: { x: p.pos.x, z: p.pos.z, yaw: p.yaw }, units: M.blips().map(u => ({ x: u.pos.x, z: u.pos.z, team: u.team, v: u.vehicle })) }), done: to => { M.closeMap(); if (to) this.divert(to); } }); M.mapUi.radio = true;
  }
  divert(to) { const H = this.mine; if (!H || H.st !== 'land' || H.broken) return; const q = this.op.q; let p = V(to.x, 0, to.z); if (flat(p, q) < 90) { const l = flat(p, q) || 1; p = V(q.x + (p.x - q.x) / l * 110, 0, q.z + (p.z - q.z) / l * 110); } const s = this.spot(p.x, p.z, 14, 180); if (!s) { H.say('No place to land there.'); return; } if (flat(H.pos, this.lz) < 90) { H.say('Too late, we are landing.'); return; } this.lz = s; H.land(s); H.ramp = Math.min(H.ramp, 0.3); H.say(`Copy, new landing spot, ${Math.round(flat(H.pos, s) / 50) * 50} meters.`); }

  // ---------- killed: another helicopter brings you in with fresh men ----------
  dead(dt) {
    const M = this.M; if (M.over || (M.respawnT -= dt) > 0) return; const q = this.op.q, foe = p => M.units.some(u => u.team === 1 && active(u) && flat(u.pos, p) < 140); let to = this.lz; if (foe(to) || flat(to, q) > 420 || M.helis.some(H => (H.st === 'down' || H.dead) && flat(H.pos, to) < 24)) { let b = null, bs = 1e9; const a0 = Math.atan2(this.from.x - q.x, this.from.z - q.z); for (let i = 0; i < 16; i++) { const a = a0 + i / 16 * 6.283, r = 190 + (i % 3) * 60, s = this.spot(q.x + Math.sin(a) * r, q.z + Math.cos(a) * r, 14, 40); if (!s || M.helis.some(H => flat(H.pos, s) < 26 && (H.dead || H.st === 'down'))) continue; const v = (foe(s) ? 400 : 0) + flat(s, q) * 0.5 + Math.abs(Math.atan2(Math.sin(a - a0), Math.cos(a - a0))) * 60; if (v < bs) { bs = v; b = s; } } if (b) to = b; }
    this.lz = to; const a = this.approach(to, 780), yaw = Math.atan2(-(to.x - a.x), -(to.z - a.z)); M.spawnPlayer(V(a.x, 0, a.z)); const H = this.ride(a, yaw), n = M.alphaSize - M.friends.alive().length; M.friends.members = M.friends.members.filter(u => !u.dead); for (let i = 0; i < n; i++) { const u = M.spawnUnit(0, a, 0.7); H.mount(u); } H.say('Bringing you back in.');
  }

  // ---------- the night ----------
  setNV(on, quiet = false) {
    const M = this.M, A = M.air; this.nv = on; const up = this.high() ? 1 : 0; this.up = (this.up || 0) + (up - (this.up || 0)) * 0.04; const dn = this.tun && this.tun.in, n = dn ? 6 : on ? 70 + this.up * 90 : 26 + this.up * 40, f = dn ? on ? 75 : 45 : on ? 400 + this.up * 170 : 210 + this.up * 200; A.fog0[0] = n; A.fog0[1] = f; M.scene.fog.color.copy(on ? this.fogN : this.fogC); { const e = dn ? 100 : this.up > 0.02 || (M.air && M.air.flying) ? 660 : 480; if (M.camera.far !== e && !(M.air && M.air.flying)) { M.camera.far = e; M.camera.updateProjectionMatrix(); } } /* nothing to draw behind the dark */ if (!quiet) M.input.gb.nv.e.classList.toggle('cur', on); M.game.renderer.toneMappingExposure = on ? 105.5 + (this.nk = (this.nk + 0.137) % 1) * 0.02 : 1.25;
  }
  // how far somebody sees in the dark. Ours have night vision; a man who shoots, a car and a helicopter are noticed from further off
  sight(u, o, known) { if (this.tun && this.tun.on(u.pos)) return 45; let r = u.team === 1 ? 88 : 165; if (o.heli) r = u.team === 1 ? 190 : 340; else if (o.vehicle) r = u.team === 1 ? 170 : 230; if (o.shotT > this.M.time - 4) r = Math.max(r, u.team === 1 ? 165 : 215); return known ? r * 1.2 : r; }
  sounds() { const M = this.M; if (this.tun && this.tun.in) { M.audio.helis([]); return; } const c = M.camera.position, r = this.riding() ? M.player.vehicle : null; M.audio.helis(M.helis.filter(H => !H.dead).map(H => ({ id: H, p: H.pos, d: H.pos.distanceTo(c), kind: H.kind, slap: H.slap, low: clamp(1 - H.agl / 16, 0, 1), in: H === r, ramp: H.ramp, idle: H.st === 'down' })).filter(e => e.d < 1900).sort((a, b) => a.d - b.d).slice(0, r ? 2 : 3)); }
  shove(p, r) { for (const H of this.M.helis) if ((H.pos.x - p.x) ** 2 + (H.pos.z - p.z) ** 2 < 130) H.shove(p, r); }

  over(won) { const M = this.M; if (M.over || (won && this.tun && (this.tun.in || this.tun.bombT > 0))) return; /* not while you are still below */ const q = this.op.q; this.set('secure'); if (won) { if (q.owner === 0) q.p = 1; this.withdraw(q); this.say('Target taken. Good work, everybody.'); } else this.say('The attack has failed. Pull back.'); M.finish(won); }
  result() { const M = this.M, t = Math.floor(this.T); return [['Target', this.op.q.name], ['Your kills', M.kills], ['Lost', `${this.cq.lost[0]} of ours, ${this.cq.lost[1]} of theirs`], ['Helicopters lost', this.lost], ...(this.tun ? [['Tunnels', this.tun.gone ? 'Blown up' : 'Still there']] : []), ['Time', Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0')]]; }
  save() { }
  points() { return this.tun && this.tun.in ? [] : super.points(); }

  // ---------- what you see at the top ----------
  show(dt) {
    if ((this.uiT -= dt) > 0) return; this.uiT = 0.25; const M = this.M, P = M.player, h = M.hud, o = this.op; if (!h || !h.goal || !o) return; const m = (a, b) => Math.round(flat(a, b) / 10) * 10 + ' m'; let a = `Take ${the(o.q)}`, b = '';
    const tg = this.tun && !P.dead && this.tun.goal(); if (tg) { h.goal(...tg); return; } if (this.riding()) { const H = P.vehicle, d = flat(H.pos, H.to || this.lz); if (H.st === 'down') { a = 'Run out!'; b = 'Push the stick forward'; } else if (H.broken) { a = 'We are going down'; b = 'Hold on'; } else { a = H.ramp > 0.05 ? 'Get ready' : `Flying to ${the(o.q)}`; b = `Landing in ${Math.max(1, Math.round(d < 580 ? Math.sqrt(2 * d / 2.3) + 5 : (d - 580) / 50 + 27))} seconds`; } }
    else if (P.dead) { a = 'You are out'; b = 'Another helicopter is getting ready'; }
    else { const c = this.conv, left = Math.ceil(390 - this.t); b = this.ph === 'fight' && left < 100 && left > 0 ? `Command pulls us out in ${left} seconds` : this.ph === 'convoy' && c ? `Armor arrives in about ${Math.max(5, Math.round((c.R.length - 1 - this.lead().ci) * STEP / 9.5 / 5) * 5)} seconds` : this.ph === 'air' && c ? this.plan.armor === 'late' ? 'Armor leaves a minute after landing' : 'Armor is waiting' : `${this.cq.n1 = o.q.n[1]} ${o.q.n[1] === 1 ? 'enemy' : 'enemies'} left there`; b = m(o.q.pos, P.pos) + '. ' + b; } h.goal(a, b);
  }
}
