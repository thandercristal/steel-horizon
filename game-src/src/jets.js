// Jets in the ground battle: the land beyond the battle map, your jets on the runway, flying them (guns, bombs, missiles, landing to rearm, ejecting),
// and the jets of both sides that come in on their own. Flight, missiles and dogfighting are shared with the air battles (airmode.js).
import * as THREE from 'three';
import { Aircraft, Pilot } from './airmode.js';
import { makeStrikeJet, bombMesh } from './jetmodel.js';
import { Terrain } from './world.js';
import { withDetail } from './build.js';
import { split } from './cheapshade.js';
import { Tracers } from './fx.js';
import { active } from './squadai.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = (a, b) => a + Math.random() * (b - a), flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), G = 9.81, KTS = 1.94384;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), _a = V(), _b = V(), _c = V(), _d = V(), FAR = 6600; let H2 = 600; /* half the size of the finely built ground */
export const JET = { missiles: 4, bombs: 6, ammo: 600, flares: 24 };

// ---------- the pilot of a jet that supports the ground troops ----------
class Strike extends Pilot {
  constructor(ac, skill, war) { super(ac, skill); this.war = war; this.st = 'in'; this.t = 0; this.passes = Math.random() < 0.6 ? 1 : 2; this.stay = rnd(55, 75); this.tgt = V(); this.drop = 0; this.side = Math.random() < 0.5 ? 1 : -1; this.mslCd = rnd(9, 16); }
  // where the most enemies are with none of ours near
  choose() {
    const M = this.war.M, a = this.ac, foes = M.units.filter(u => u.team !== a.team && active(u)).concat(M.vehicles.filter(v => v.team !== a.team && !v.dead)); if (a.team === 1 && active(M.player) && !M.player.vehicle) foes.push(M.player); const own = M.units.filter(u => u.team === a.team && active(u)); if (a.team === 0 && active(M.player) && !M.player.vehicle) own.push(M.player);
    let best = null, bs = 0; for (let i = 0; i < 14 && foes.length; i++) { const f = foes[Math.floor(Math.random() * foes.length)]; if (own.some(o => flat(o.pos, f.pos) < 38)) continue; let s = rnd(0, 1.2) + (f.vehicle ? 2.5 : 0); for (const o of foes) if (flat(o.pos, f.pos) < 15) s++; if (s > bs) { bs = s; best = f; } } return best;
  }
  // called by Pilot.update: fills `want` with where to point, and says how. null = fight in the air as usual
  plan(dt, W, want) {
    const a = this.ac, M = this.war.M, c = M.c; this.t -= dt; this.low = false; const alt = a.pos.y - W.terrain.height(a.pos.x, a.pos.z);
    if (this.war.ac && !this.war.ac.grounded) this.stay = Math.max(this.stay, 25); else this.stay -= dt; if (this.st !== 'home' && this.st !== 'run' && (this.stay <= 0 || (this.passes <= 0 && this.st === 'in' && !this.war.ac))) { this.st = 'home'; this.target = null; } // while you are up there yourself they stay to fight
    if (this.st === 'home' && W.valley) { const s = a.team ? 1 : -1; if (a.pos.x * s > 3000) a.left = true; want.set(s, clamp((M.terrain.height(a.pos.x, M.map.mid(a.pos.x)) + 560 - a.pos.y) / 900, -0.2, 0.35), clamp((M.map.mid(a.pos.x + s * 500) - a.pos.z) / 600, -0.8, 0.8)).normalize(); return { throttle: 0.8 }; }
    if (this.st === 'home') { const l = Math.hypot(a.pos.x - c.x, a.pos.z - c.z) || 1; if (l > 2650) a.left = true; want.set((a.pos.x - c.x) / l, clamp((M.terrain.height(c.x, c.z) + 620 - a.pos.y) / 900, -0.2, 0.35), (a.pos.z - c.z) / l).normalize(); return { throttle: 0.8 }; }
    if (this.st === 'air') { if (this.t <= 0 || !W.planes.some(o => o.team !== a.team && !o.dead && !o.parked)) { this.st = 'in'; this.t = rnd(3, 8); } else return null; }
    const to = (x, y, z) => want.set(x - a.pos.x, y - a.pos.y, z - a.pos.z).normalize(), H = M.terrain.height(c.x, c.z) + 430, vm = W.valley && M.map.mid;
    if (this.st === 'in') { // circling wide round the battle, looking for work
      const an = Math.atan2(a.pos.x - c.x, a.pos.z - c.z) + this.side * 0.5; to(c.x + Math.sin(an) * 1500, H, c.z + Math.cos(an) * 1500);
      if (vm) { const s = this.end || (this.end = a.team ? 1 : -1), X = s * 1750; if ((a.pos.x - X) * s > -260) this.end = -s; to(this.end * 2100, M.terrain.height(a.pos.x, vm(a.pos.x)) + 470, vm(clamp(a.pos.x + this.end * 500, -2600, 2600))); }
      if (this.t <= 0) { const foe = W.planes.find(o => o.team !== a.team && !o.dead && !o.parked && !o.grounded); if (foe && Math.random() < (foe.isPlayer ? 0.6 : 0.4)) { this.st = 'air'; this.t = rnd(18, 32); this.target = foe; return null; } const f = a.bombs > 0 || a.ammo > 60 ? this.choose() : null; if (f) { this.f = f; this.st = 'run'; this.lined = false; this.passes--; this.t = vm ? 60 : 34; this.warned = false; this.bombing = a.bombs > 0 && (Math.random() < 0.6 || a.ammo < 60); this.last = 1e9; this.n = 0; this.off = V(rnd(-1, 1), 0, rnd(-1, 1)).multiplyScalar(14 * (1.15 - this.skill)); } else { this.t = 5; this.stay -= 8; } }
      return { throttle: 0.72 };
    }
    if (this.st === 'run') {
      if (active(this.f) || (this.f.vehicle && !this.f.dead)) this.tgt.copy(this.f.pos); const D = flat(a.pos, this.tgt), ahead = _d.set(this.tgt.x - a.pos.x, 0, this.tgt.z - a.pos.z).normalize().dot(_c.set(a.fwd.x, 0, a.fwd.z).normalize());
      if (vm) { const dx = this.tgt.x - a.pos.x, s = Math.sign(a.vel.x) || 1; if (!this.lined && (dx * s < 1300 || Math.abs(a.pos.z - vm(a.pos.x)) > 420)) { const e = Math.abs(this.tgt.x - 2300 * -s) < 1500 ? s : -s, back = clamp(this.tgt.x - s * 1700, -3000, 3000); if (dx * s < 1300) { this.turn = this.turn || (Math.random() < 0.5 ? 1 : -1); to(back, H + 160, vm(back)); } else to(this.tgt.x, H, vm(a.pos.x + s * 300)); if (this.t < 4) this.leave(); return { throttle: 0.8 }; } this.lined = true; }
      if (D < 1250 && ahead < 0.8 && alt > 150) { to(a.pos.x + a.fwd.x * 900, H, a.pos.z + a.fwd.z * 900); return { throttle: 0.85 }; } // too close to turn in: get some distance first
      const warn = () => { if (!this.warned && a.team === 1 && active(M.player) && !M.player.vehicle && flat(this.tgt, M.player.pos) < 150) { this.warned = true; const f = M.friends.alive()[0]; if (f) M.callout(f, 'Enemy jet! Get down!'); } };
      if (D > 1500) to(this.tgt.x, H, this.tgt.z); else if (this.bombing) { // low and level over them, two bombs just before
        this.low = true; const e = _a.copy(this.tgt).add(this.off), hd = _c.set(e.x - a.pos.x, 0, e.z - a.pos.z).normalize(), Y = this.tgt.y + 190; want.set(hd.x, clamp((Y - a.pos.y) / 420, -0.32, 0.25), hd.z).normalize(); if (D < 1250) warn();
        const h = this.war.fall(a); if (h && D < 1300) { const ex = this.tgt.x + this.off.x - h.x, ez = this.tgt.z + this.off.z - h.z, v = Math.hypot(a.vel.x, a.vel.z), along = (ex * a.vel.x + ez * a.vel.z) / v, side = Math.abs(ex * a.vel.z - ez * a.vel.x) / v; this.drop -= dt; if (along < 9 && along > -40 && side < 26 && this.drop <= 0) { this.drop = 0.14; this.war.release(a); if (++this.n >= 2 || a.bombs <= 0) { this.leave(); return { throttle: 1 }; } } else if (along < -60) this.leave(); }
        return { throttle: a.speed > 165 ? 0.4 : 0.8 };
      } else { this.low = true; to(this.tgt.x, this.tgt.y + 1 + D * D * 3.7e-6, this.tgt.z); if (D < 1200) warn(); if (D < 430 || alt < 105) this.leave(); return { throttle: a.speed > 150 ? 0.3 : 0.7, fire: D < 950 && a.fwd.angleTo(want) < 0.02 }; }
      if (this.t <= 0) this.leave(); return { throttle: 0.75 };
    }
    // out: pull up hard and go
    want.set(a.fwd.x, 0.62, a.fwd.z).normalize(); if (this.t < 3.5) want.set(a.pos.x - c.x, (H - a.pos.y) * 0.8, a.pos.z - c.z).normalize(); if (vm) { const s = Math.sign(a.vel.x) || 1; want.set(s, this.t > 5 ? 0.45 : 0.15, (vm(a.pos.x + s * 500) - a.pos.z) / 500).normalize(); } if (this.t <= 0) { this.st = 'in'; this.t = rnd(14, 30); } return { throttle: 1 };
  }
  leave() { this.st = 'out'; this.t = 9; this.n = 0; this.last = 1e9; if (Math.random() < 0.6) this.ac.dropFlares(); }
}
Strike.prototype.n = 0; Strike.prototype.last = 1e9;
// a jet called over the radio: straight in along the line you drew, once, and home
export const RADIO = { delay: 5, away: 2250, wait: 150, waitMany: 90, bombs: 4, bombLen: 54, gunLen: 80 };
class OnCall extends Strike {
  constructor(ac, war, call) { super(ac, 0.9, war); this.call = call; this.st = 'call'; this.shot = 0; this.k = 0; this.stay = 200; }
  plan(dt, W, want) {
    if (this.st === 'home') return super.plan(dt, W, want); const a = this.ac, C = this.call, T = C.pos, d = C.dir; this.low = true; this.t -= dt;
    if (this.st === 'out') { want.set(a.fwd.x, 0.55, a.fwd.z).normalize(); if (this.t <= 0) this.st = 'home'; return { throttle: 1 }; }
    const rx = T.x - a.pos.x, rz = T.z - a.pos.z, along = rx * d.x + rz * d.z, side = rx * d.z - rz * d.x; // how far to go, and how far off the line
    if (along < -150) { this.done(C.kind === 'bomb' ? this.shot > 0 : this.k > 0); return { throttle: 1 }; }
    if (C.kind === 'bomb') {
      const s = clamp(side / 420, -0.5, 0.5); want.set(d.x + d.z * s, clamp((T.y + 185 - a.pos.y) / 420, -0.3, 0.25), d.z - d.x * s).normalize(); const h = this.war.fall(a); this.drop -= dt;
      if (h) { const l = (T.x - h.x) * d.x + (T.z - h.z) * d.z, at = RADIO.bombLen / 2 - this.shot * RADIO.bombLen / (RADIO.bombs - 1); if (l <= at && this.drop <= 0) { if (!this.shot) this.war.say('Bombs away!'); this.drop = 0.05; this.war.release(a); this.aimBomb(this.war.bombs[this.war.bombs.length - 1], this.shot); if (++this.shot >= RADIO.bombs) this.done(true); } }
      return { throttle: a.speed > 160 ? 0.4 : 0.75 };
    }
    const u = (this.k - 0.5) * RADIO.gunLen, x = T.x + d.x * u, z = T.z + d.z * u, D = Math.hypot(x - a.pos.x, z - a.pos.z), y = this.war.terrain.height(x, z); if (D > 1150) { const s = clamp(side / 420, -0.5, 0.5); want.set(d.x + d.z * s, clamp((T.y + 330 - a.pos.y) / 420, -0.3, 0.25), d.z - d.x * s).normalize(); return { throttle: 0.6 }; }
    want.set(x - a.pos.x, y + 0.5 + D * D * 3.7e-6 - a.pos.y, z - a.pos.z).normalize(); const on = this.k > 0 || (D < 960 && a.fwd.angleTo(want) < 0.016); if (on) { if (!this.k) this.war.say('Guns, guns, guns!'); this.k += dt / 2; if (this.k >= 1 || a.pos.y - y < 95) { this.done(true); return { throttle: 1 }; } } return { throttle: a.speed > 150 ? 0.3 : 0.6, fire: on };
  }
  // his hands are better than the autopilot's: every bomb and burst goes where the mark says, give or take a few metres
  update(dt, W) {
    const a = this.ac, B = this.war.bullets, n = B.length, C = this.call; super.update(dt, W); if (C.kind !== 'gun' || B.length === n) return; const b = B[n]; B.push(Object.assign({}, b, { pos: b.pos.clone(), prev: b.prev.clone(), vel: b.vel.clone(), tracer: false }));
    for (let i = n; i < B.length; i++) { const u = (this.k - 0.5) * RADIO.gunLen + rnd(-5, 5), q = rnd(-1, 1) * rnd(1, 6), x = C.pos.x + C.dir.x * u + C.dir.z * q, z = C.pos.z + C.dir.z * u - C.dir.x * q, v = B[i].vel, d = _a.set(x, this.war.terrain.height(x, z), z).sub(B[i].pos), t = d.length() / v.length(); d.y += G * t * t / 2; v.copy(d.normalize().multiplyScalar(v.length())); }
  }
  aimBomb(b, i) { const C = this.call, W = this.war.terrain, u = -RADIO.bombLen / 2 + i * RADIO.bombLen / (RADIO.bombs - 1) + rnd(-3, 3), q = rnd(-3.5, 3.5), x = C.pos.x + C.dir.x * u + C.dir.z * q, z = C.pos.z + C.dir.z * u - C.dir.x * q, h = b.pos.y - W.height(x, z), t = (b.vel.y + Math.sqrt(b.vel.y ** 2 + 2 * G * h)) / G; b.vel.x = (x - b.pos.x) / t; b.vel.z = (z - b.pos.z) / t; }
  done(ok) { this.st = 'out'; this.t = 5; this.ac.dropFlares(); this.call.over = this.war.M.time; if (ok) this.call.good = true; }
}

export class AirWar {
  constructor(M) {
    this.M = M; this.scene = M.scene; this.fx = M.fx; this.audio = M.audio; this.input = M.input; this.game = M.game; this.time = 0; this.audio.jet.warm(); const hq = this.hq = M.game.settings.quality === 'high';
    // what the flight code asks of its world
    this.dragK = 2.15e-4; this.floor = 170; this.range = 2900; this.ceiling = 2400; this.bullets = []; this.missiles = []; this.flares = []; this.planes = []; this.pilots = []; this.bombs = []; this.queue = []; this.kills = 0;
    this.strip = M.map.strip; H2 = M.map.far ? 600 : M.half; this.valley = !!M.map.far; if (this.valley) { this.range = 3300; this.ceiling = 3000; } this.outer = M.map.far || this.land(M.map.hf); const inT = M.terrain, outT = this.outer; this.terrain = this.valley ? M.map.far : { height: (x, z) => Math.abs(x) <= H2 && Math.abs(z) <= H2 ? inT.height(x, z) : outT.height(x, z) };
    this.tracers = new Tracers(140, 0xffd27a, 0.16); this.scene.add(this.tracers.mesh); this.camPos = V(); this.camMode = 0; this.ac = null; this.lockT = 0; this.lockTarget = null; this.selTarget = null; this.alt = 0; this.fogK = 0; this.fog0 = [this.scene.fog.near, this.scene.fog.far]; this.fogFar = this.valley && M.setup.time !== 'fog' ? M.map.airFog : M.setup.time === 'fog' ? 1700 : M.setup.time === 'sunset' ? 5200 : 6400;
    for (const z of [-7.8, 7.8]) this.park(M.map.park, this.strip.rz + z); const S = { easy: 0.1, normal: 0.35, hard: 0.65 }[M.setup.skill]; this.many = M.setup.jets === 2; this.quiet = M.setup.jets === 3; this.next = this.quiet ? Infinity : this.many ? rnd(35, 60) : rnd(70, 110); this.radioAt = 0; this.calls = []; this.skill = [0.45, S];
  }
  get camera() { return this.M.camera; }
  get player() { return this.ac; }
  makeJet(s) { return makeStrikeJet(s); }
  load(a) { a.missiles = JET.missiles; a.bombs = JET.bombs; a.ammo = JET.ammo; a.flares = JET.flares; for (const m of a.mesh.userData.missiles) m.visible = true; for (const m of a.mesh.userData.bombs) m.visible = true; }
  onStrip(x, z) { const S = this.strip; return S.cx === undefined ? Math.abs(x) < S.x1 - 8 && z > S.z0 + 26 && z < S.z1 - 8 : x > S.x0 + 2 && x < S.x1 + 12 && z > S.z0 + 22 && z < S.z1 - 6; }
  get flying() { return !!this.ac; }

  // ---------- the country around the battle, simple and seen from the air ----------
  land(hf) {
    const SZ = 14400, T = new Terrain({ size: SZ, segments: 96, heightFn: (x, z) => { const r = Math.max(Math.abs(x), Math.abs(z)), k = clamp((r - 1500) / 2600, 0, 1); const h = hf(x, z), away = Math.max(0, Math.hypot(Math.max(0, Math.abs(x) - 2700), Math.max(0, Math.abs(z - this.strip.rz) - 200)) - 300) / 1500; return h + k * k * 260 * (0.5 + 0.5 * Math.sin(x / 1300 + 1) * Math.cos(z / 1700)) * Math.min(1, away); }, colorFn: (c, x, y, z) => { const v = 0.94 + 0.1 * Math.sin(x / 700) * Math.cos(z / 900); c.setRGB(v, v, v * 0.98); } });
    const g = T.mesh.geometry, P = g.attributes.position.array, I = [], src = g.index.array; for (let i = 0; i < src.length; i += 3) { const t = [src[i], src[i + 1], src[i + 2]]; if (t.every(k => Math.abs(P[k * 3]) <= H2 + 1 && Math.abs(P[k * 3 + 2]) <= H2 + 1)) continue; I.push(...t); } g.setIndex(I); const uv = new Float32Array(P.length / 3 * 2); for (let i = 0; i < uv.length / 2; i++) { uv[i * 2] = P[i * 3] / 2400; uv[i * 2 + 1] = -P[i * 3 + 2] / 2400; } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    // fields, hedges, lanes and copses, one picture repeated
    const N = 1024, cv = document.createElement('canvas'); cv.width = cv.height = N; const c = cv.getContext('2d'); let s = 99; const R = () => (s = (s * 16807) % 2147483647) / 2147483647, col = ['#7f8a52', '#8a9358', '#b3a064', '#98a066', '#7a6b4a', '#76834e', '#a89a5e', '#b5ad4e', '#6f7d49']; c.fillStyle = '#7c8850'; c.fillRect(0, 0, N, N);
    const cut = (x, y, w, h, d) => { if (d > 0 && (w > 150 || h > 150 || (R() < 0.72 && w > 60 && h > 60))) { const k = 0.32 + R() * 0.36; if (w > h) { cut(x, y, w * k, h, d - 1); cut(x + w * k, y, w * (1 - k), h, d - 1); } else { cut(x, y, w, h * k, d - 1); cut(x, y + h * k, w, h * (1 - k), d - 1); } return; } const f = col[Math.floor(R() * col.length)]; c.fillStyle = f; c.fillRect(x, y, w, h); if (R() < 0.6) { c.fillStyle = 'rgba(40,30,10,.10)'; const v = R() < 0.5; for (let i = 0; i < (v ? w : h); i += 4) v ? c.fillRect(x + i, y, 1.6, h) : c.fillRect(x, y + i, w, 1.6); } c.strokeStyle = 'rgba(58,74,36,.85)'; c.lineWidth = 2.6; if (R() < 0.8) c.strokeRect(x, y, w, h); }; cut(0, 0, N, N, 7);
    c.strokeStyle = '#a3946e'; c.lineWidth = 3; for (const a of [180, 640]) { c.beginPath(); c.moveTo(0, a); c.bezierCurveTo(300, a + 90, 700, a - 90, N, a); c.stroke(); c.beginPath(); c.moveTo(a + 90, 0); c.bezierCurveTo(a, 300, a + 180, 700, a + 90, N); c.stroke(); }
    for (let i = 0; i < 16; i++) { const x = R() * N, y = R() * N, r = 16 + R() * 44; for (let j = 0; j < r * 5; j++) { const a = R() * 6.283, d = Math.sqrt(R()) * r, v = R(); c.fillStyle = `rgb(${52 + v * 26 | 0},${70 + v * 28 | 0},${36 + v * 16 | 0})`; for (const ox of [0, N, -N]) for (const oy of [0, N, -N]) { const X = x + Math.cos(a) * d * 1.4 + ox, Y = y + Math.sin(a) * d + oy; if (X > -9 && Y > -9 && X < N + 9 && Y < N + 9) { c.beginPath(); c.arc(X, Y, 3 + v * 4, 0, 7); c.fill(); } } } }
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; T.mesh.material.dispose(); T.mesh.material = withDetail(new THREE.MeshLambertMaterial({ map: t, vertexColors: true }), 0.02, 0.35); T.mesh.receiveShadow = false; T.mesh.renderOrder = 5; const m = split(T.mesh, 1800); this.scene.add(m);
    // skirts hide the seam between the fine and the coarse ground
    { const q = [], n = 130, sk = (h, dy, out) => { for (let e = 0; e < 4; e++) for (let i = 0; i < n; i++) { const p = k => { const u = -H2 + k / n * 2 * H2, w = H2 * (1 + out); return e === 0 ? [u, w] : e === 1 ? [u, -w] : e === 2 ? [w, u] : [-w, u]; }, [a, b] = p(i), [d, f] = p(i + 1), y0 = h(a, b), y1 = h(d, f); q.push(a, y0 + dy, b, d, y1 + dy, f, d, y1 - 14, f, a, y0 + dy, b, d, y1 - 14, f, a, y0 - 14, b); } }; const lim = v => clamp(v, -H2, H2); sk((x, z) => this.M.terrain.height(lim(x), lim(z)), 0.02, 0); sk((x, z) => T.height(x, z), 0.02, 0.00002); const k = new THREE.BufferGeometry(); k.setAttribute('position', new THREE.BufferAttribute(new Float32Array(q), 3)); k.computeVertexNormals(); const nn = k.attributes.normal; for (let i = 0; i < nn.count; i++) nn.setXYZ(i, 0, 1, 0); const o = new THREE.Mesh(k, new THREE.MeshLambertMaterial({ color: 0x7d8650, side: THREE.DoubleSide })); o.renderOrder = 5; this.scene.add(o); }
    // woods and farms out there, only drawn while somebody flies
    const far = this.woods = new THREE.Group(); far.visible = false; this.scene.add(far); const blob = new THREE.IcosahedronGeometry(1, 0), n = this.hq ? 1500 : 800, im = new THREE.InstancedMesh(blob, new THREE.MeshLambertMaterial({ flatShading: true }), n), mx = new THREE.Matrix4(), qt = new THREE.Quaternion(), cc = new THREE.Color(); let k = 0; while (k < n) { const cx = (R() - 0.5) * 7600, cz = (R() - 0.5) * 7600, w = 20 + R() * 130, m0 = 8 + R() * 26; if (Math.max(Math.abs(cx), Math.abs(cz)) < H2 + 150 || (Math.abs(cz - this.strip.rz) < 330 && Math.abs(cx) < 2900)) continue; for (let i = 0; i < m0 && k < n; i++) { const x = cx + (R() - 0.5) * 2 * w, z = cz + (R() - 0.5) * 1.3 * w, r = 5 + R() * 6; if (Math.max(Math.abs(x), Math.abs(z)) < H2 + 20) continue; im.setMatrixAt(k, mx.compose(_a.set(x, T.height(x, z) + r * 0.45, z), qt.setFromAxisAngle(_b.set(0, 1, 0), R() * 6), _c.set(r, r * 0.8, r))); im.setColorAt(k++, cc.setHSL(0.23 + R() * 0.06, 0.32, 0.2 + R() * 0.09)); } } im.frustumCulled = false; far.add(im);
    const hs = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial(), 160), rf = new THREE.InstancedMesh(new THREE.ConeGeometry(0.78, 1, 4, 1).rotateY(Math.PI / 4), new THREE.MeshLambertMaterial({ flatShading: true }), 160); for (let i = 0, j = 0; i < 160 && j < 2000; j++) { const g0 = Math.floor(i / 9), ang = g0 * 2.4, rr = 1100 + (g0 * 397) % 2400, x = Math.cos(ang) * rr + (R() - 0.5) * 170, z = Math.sin(ang) * rr + (R() - 0.5) * 170; if (Math.max(Math.abs(x), Math.abs(z)) < H2 + 60 || (Math.abs(z - this.strip.rz) < 130 && Math.abs(x) < 2900)) { if (j % 20 === 19) i++; continue; } const y = T.height(x, z), w = 9 + R() * 7, d = 8 + R() * 3, h = 5 + R() * 3; qt.setFromAxisAngle(_b.set(0, 1, 0), Math.floor(R() * 4) * Math.PI / 2 + 0.1); hs.setMatrixAt(i, mx.compose(_a.set(x, y + h / 2 - 1, z), qt, _c.set(w, h, d))); hs.setColorAt(i, cc.set(['#d9cdb4', '#cdbb98', '#c6a58a', '#dcd6c8'][i % 4])); rf.setMatrixAt(i, mx.compose(_a.set(x, y + h + 1.2, z), qt, _c.set(w * 1.02, 4.4, d * 1.05))); rf.setColorAt(i, cc.set(['#9a6450', '#8d5c4a', '#6a6b6e'][i % 3])); i++; } hs.frustumCulled = rf.frustumCulled = false; far.add(hs, rf); return T;
  }

  // ---------- your jets on the runway ----------
  park(x, z) { const a = new Aircraft(this, 'player', false, 0); a.place(V(x, this.terrain.height(x, z) + 1.76, z), this.M.map.parkYaw ?? -Math.PI / 2, 0); a.grounded = true; a.parked = true; a.home = [x, z]; a.inp.throttle = 0; a.mesh.userData.gear.visible = true; a.seat = { jet: true, ac: a, vehicle: true, name: 'Jet', team: 0, seats: {} }; this.planes.push(a); return a; }
  near(p) { let b = null, bd = 5.2; for (const a of this.planes) if (a.parked && !a.dead) { const d = Math.min(flat(a.pos, p), Math.hypot(a.pos.x + a.fwd.x * 4 - p.x, a.pos.z + a.fwd.z * 4 - p.z)); if (d < bd && Math.abs(a.pos.y - p.y) < 4) { bd = d; b = a; } } return b && b.seat; }
  shove(p, r) { for (const a of this.planes) if (a.parked && (a.pos.x - p.x) ** 2 + (a.pos.z - p.z) ** 2 < 90) for (const k of [5, 3, 1, -1, -3, -5, -7]) { const dx = p.x - a.pos.x - a.fwd.x * k, dz = p.z - a.pos.z - a.fwd.z * k, d = Math.hypot(dx, dz), m = 0.95 + r; if (d < m && d > 1e-4 && p.y < a.pos.y + 1) { p.x += dx / d * (m - d); p.z += dz / d * (m - d); } } }
  enter(s) {
    const M = this.M, p = M.player, a = this.ac = s.ac; p.vehicle = s; p.seat = 'jet'; a.isPlayer = true; a.parked = false; a.inp.throttle = 0; a.inp.pitch = a.inp.roll = a.inp.yaw = 0; const inp = this.input; inp.throttle.value = 0; inp.throttle.draw(); inp.setLayout('jet'); inp.setTilt(M.game.settings.control === 'tilt'); M.hud.show(false); this.hud = M.game.ui.airHud(true); this.camInit = false; this.lockT = 0; this.rearmT = 0; this.audio.engineOn(); M.ads = 0; M.adsToggle = false; M.reloadT = 0;
    M.friends.auto = true; M.friends.obj = null; M.friends.path = null; M.friends.order = 'assault'; for (const u of M.friends.members) u.post = null; if (this.M.map.grass) this.M.map.grass.visible = true; M.game.ui.message('Full throttle, then pull up gently', 4);
  }
  // back to being a soldier. where: a spot, or null when he is dead
  exit(where) {
    const M = this.M, p = M.player, a = this.ac; if (!a) return; this.ac = null; a.isPlayer = false; a.mesh.visible = a.alive; this.look(a, false); p.vehicle = null; this.hud.remove(); this.hud = null; this.audio.engineOff(); for (const n of ['seek', 'lock', 'warn']) this.audio.tone(n, false); M.hud.show(true); if (!M.mapUi && !M.game.paused) this.input.setLayout('ground'); M.friends.auto = false; M.friends.order = 'follow'; M.friends.obj = null; M.friends.path = null;
    const C = this.camera; C.near = 0.05; C.far = M.map.viewFar || 2500; if (this.woods) this.woods.visible = false; if (M.map.grass) M.map.grass.visible = true; M.feel.reset(p); if (where) { p.pos.copy(where); p.vel.set(0, 0, 0); p.vy = 0; }
  }
  look(a, inside) { const U = a.mesh.userData; if (U.pit) U.pit.visible = inside; U.glass.visible = U.man.visible = U.frame.visible = !inside; }
  leave() { // Get out on the ground, eject in the air
    const a = this.ac, M = this.M, p = M.player; if (a.grounded && a.speed < 12 && !a.dead) { a.inp.throttle = 0; a.vel.set(0, 0, 0); a.parked = true; const w = V(a.pos.x - a.right.x * 2.4 + a.fwd.x * 3, 0, a.pos.z - a.right.z * 2.4 + a.fwd.z * 3); w.y = this.terrain.height(w.x, w.z); const y = Math.atan2(-a.fwd.x, -a.fwd.z); this.exit(w); p.yaw = y; p.pitch = 0; return; }
    if (a.grounded) { M.game.ui.message('Stop first', 1.5); return; } const w = a.pos.clone().addScaledVector(a.up, 4), v = a.vel.clone(), out = Math.abs(w.x) > M.half - 40 || Math.abs(w.z) > M.halfZ - 40, y = Math.atan2(-a.fwd.x, -a.fwd.z); if (!a.dead) { a.dead = true; a.hp = 0; a.spin.x = rnd(-0.4, 0.4); this.lost(a); } this.exit(w); this.audio.launch(); M.fx.smallBlast(w, 1); window.buzz && window.buzz(120);
    if (out) { const b = M.cq ? M.cq.base[0] : { x: M.c.x, z: M.c.z + M.c.r }; p.pos.set(b.x, 0, b.z); M.world.place(p.pos); p.pos.y = M.terrain.height(p.pos.x, p.pos.z); p.yaw = 0; M.game.ui.message('A helicopter picked you up and brought you back', 4); return; }
    p.yaw = y; p.pitch = -0.35; p.vel.set(v.x * 0.12, 0, v.z * 0.12); p.vy = 7; p.chute = 0.01; M.game.ui.message('Steer the parachute with the left stick', 3.5);
  }
  chute(dt) { // hanging under it, or not
    const M = this.M, p = M.player; if (!p.chute) { if (this.cloth) this.cloth.visible = false; return; } p.chute += dt; if (!this.cloth) { const g = this.cloth = new THREE.Group(), n = 20, geo = new THREE.SphereGeometry(4.2, n, 7, 0, 6.2832, 0, 1.25); geo.scale(1, 0.62, 1); const c = [], P = geo.attributes.position; for (let i = 0; i < P.count; i++) { const k = Math.floor(((Math.atan2(P.getX(i), P.getZ(i)) / 6.2832 + 1) % 1) * 10) % 2; c.push(...(k ? [0.72, 0.7, 0.62] : [0.42, 0.45, 0.3])); } geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(c), 3)); g.add(new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }))); const l = []; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; l.push(Math.sin(a) * 3.98, 0.85, Math.cos(a) * 3.98, Math.sin(a) * 0.25, -6.6, Math.cos(a) * 0.12); } const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(l), 3)); g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x2c2c28 }))); this.scene.add(g); }
    const k = clamp((p.chute - 0.7) / 0.6, 0, 1), C = this.cloth; C.visible = k > 0; C.scale.set(0.25 + k * 0.75, 1, 0.25 + k * 0.75); C.position.set(p.pos.x, p.pos.y + 8.3, p.pos.z); C.rotation.set(Math.sin(this.time * 1.1) * 0.06, 0, Math.cos(this.time * 0.9) * 0.06); if (k > 0) p.vy = Math.max(p.vy, -5.8 - (1 - k) * 12); const floor = M.world.surface(p.pos.x, p.pos.z, p.pos.y); if (p.dead || p.pos.y <= floor + 0.06 && p.chute > 1) { p.chute = 0; p.vy = 0; C.visible = false; }
  }

  // ---------- at the stick ----------
  seat(dt) {
    const inp = this.input, a = this.ac, M = this.M, p = M.player, S = M.game.settings, B = inp.jb; inp.consumeLook(); p.pos.copy(a.pos); p.vel.set(0, 0, 0); p.crouch = 0; M.supp = 0; M.crouching = false; if (a.dead) this.downT = (this.downT || 0) + dt; else this.downT = 0;
    let pitch = inp.jStick.y, roll = inp.jStick.x; if (S.control === 'tilt' && inp.tilt.ok) { roll = inp.tilt.roll; pitch = inp.tilt.pitch; } if (inp.key('KeyA')) roll = -1; if (inp.key('KeyD')) roll = 1; if (inp.key('KeyW')) pitch = -1; if (inp.key('KeyS')) pitch = 1; if (S.invert) pitch = -pitch;
    const cv = v => Math.sign(v) * Math.pow(Math.abs(v), 1.4); a.inp.roll = clamp(cv(roll) * S.sensitivity, -1, 1); a.inp.pitch = clamp(cv(pitch) * S.sensitivity, -1, 1); if (inp.key('ShiftLeft')) { inp.throttle.value = Math.min(1, inp.throttle.value + dt * 0.5); inp.throttle.draw(); } if (inp.key('ControlLeft')) { inp.throttle.value = Math.max(0, inp.throttle.value - dt * 0.5); inp.throttle.draw(); } a.inp.throttle = inp.throttle.value;
    // off the map: the jet turns itself round
    const R = this.valley ? Math.max(Math.abs(a.pos.x) * 0.92, Math.abs(a.pos.z) * 1.3) : Math.hypot(a.pos.x, a.pos.z); if (R > 3700 && !a.dead) { this.back = true; } if (this.back) { const l = _a.set(-a.pos.x, (this.terrain.height(0, 0) + 500 - a.pos.y) * 1.5, -a.pos.z).normalize(); if (R < 3100 || a.dead) this.back = false; else { const q = l.applyQuaternion(_q.copy(a.q).invert()), r = Math.atan2(q.x, Math.max(q.y, -0.2) + 0.05); a.inp.roll = clamp(r * 2, -1, 1); a.inp.pitch = clamp(Math.atan2(q.y, -q.z) * 3, -0.4, 0.8); if (!(this.backMsg > this.time)) { this.backMsg = this.time + 6; M.game.ui.message('Leaving the battle, turning back', 2.5); } } }
    if ((B.gun.down || inp.key('Space')) && !a.grounded && a.fireGun(dt)) { this.audio.cannon(null, 'own', this.camMode === 1); M.fx.shake = Math.min(0.35, M.fx.shake + 0.05); } if ((B.bomb.pressed || inp.key('KeyB') && !this._kb) && !a.grounded) this.release(a); this._kb = inp.key('KeyB');
    if (B.msl.pressed || inp.key('KeyF') && !this._kf) { const t = this.lockTarget && this.lockT >= 1 ? this.lockTarget : null; if (!t) M.game.ui.message('No lock yet. Keep a target in the ring', 1.4); else if (a.fireMissile(t)) M.game.ui.message(t.vehicle ? 'Missile away' : 'Fox two', 1.2); } this._kf = inp.key('KeyF'); if (B.flr.down || inp.key('KeyR')) a.dropFlares();
    if (B.cam.pressed || (inp.key('KeyC') && !this._kc)) { this.camMode = 1 - this.camMode; this.camInit = false; } this._kc = inp.key('KeyC'); if (B.tgt.pressed) this.cycle(); if (B.recal.pressed) inp.calibrate(); if (B.pause.pressed) { M.game.pause(); return; } if (B.eject.pressed || (inp.key('KeyE') && !M._ke)) { M._ke = true; this.leave(); return; } M._ke = inp.key('KeyE');
    const can = a.grounded && a.speed < 12; if (this._can !== can) { this._can = can; B.eject.e.firstChild.textContent = can ? 'Get out' : 'Eject'; }
    // standing still on the airfield: fuel, ammunition and repairs
    if (a.grounded && a.speed < 3 && this.onStrip(a.pos.x, a.pos.z) && (a.bombs < JET.bombs || a.missiles < JET.missiles || a.ammo < JET.ammo || a.hp < 100)) { this.rearmT += dt; if (this.rearmT > 4) { this.rearmT = 0; this.load(a); a.hp = 100; M.game.ui.message('Rearmed and repaired', 2, 'good'); this.audio.mag(false); } } else this.rearmT = 0;
  }
  cycle() { const l = this.foes(); if (!l.length) return; this.sel = ((this.sel || 0) + 1) % l.length; this.selTarget = l[this.sel]; this.lockT = 0; }
  // what your missiles can go for: jets in the air and vehicles on the ground
  foes() { return this.planes.filter(o => o.team === 1 && !o.dead).concat(this.M.vehicles.filter(v => v.team === 1 && !v.dead)); }
  lock(dt) {
    const a = this.ac; let c = null, best = 0; for (const o of a.dead || a.grounded ? [] : this.foes()) { const d = _a.copy(o.pos).sub(a.pos), L = d.length(); if (L > (o.vehicle ? 2300 : 3600) || L < 220) continue; const k = a.fwd.dot(d.divideScalar(L)); if (k < Math.cos(0.3)) continue; const s = o === this.selTarget ? 2 : k; if (s > best) { best = s; c = o; } } if (c !== this.lockTarget) { this.lockTarget = c; this.lockT = 0; } if (c) this.lockT += dt * (c.vehicle ? 0.8 : 1);
    const m = a.missiles > 0; this.audio.tone('seek', !!c && this.lockT < 1 && m); this.audio.tone('lock', !!c && this.lockT >= 1 && m); this.warn = this.missiles.some(q => q.target === a && q.owner !== a && q.pos.distanceTo(a.pos) < 3500); this.audio.tone('warn', this.warn && !a.dead);
  }

  // ---------- weapons ----------
  release(a) { if (a.bombs <= 0 || a.dead) return; a.bombs--; const v = a.mesh.userData.bombs[a.bombs], m = bombMesh(); if (v) { v.visible = false; v.getWorldPosition(m.position); } else m.position.copy(a.pos); this.scene.add(m); this.bombs.push({ m, pos: m.position, vel: a.vel.clone().addScaledVector(a.up, -3), owner: a, t: 0 }); if (a === this.ac) { this.audio.gear('cover'); window.buzz && window.buzz(18); } }
  // where a bomb dropped now would land
  fall(a) { const p = _a.copy(a.pos), v = _b.copy(a.vel).addScaledVector(a.up, -3), h = 0.08; for (let t = 0; t < 14; t += h) { p.addScaledVector(v, h); p.y -= G * h * h / 2; v.y -= G * h; if (p.y < this.terrain.height(p.x, p.z)) return p; } return null; }
  blast(p, a) {
    const M = this.M, by = a.team === 0 && (a.mine || a.called) ? M.player : null, R = 17, C = this.camera.position, g = p.clone(); g.y = this.terrain.height(p.x, p.z) + 0.3; M.fx.explosion(g, 1.55, null, { ground: true, cam: C }); for (let i = 0; i < 26; i++) { const k = i / 26, v = 0.2 + Math.random() * 0.14; M.fx.c.setRGB(v * 1.1, v * 0.95, v * 0.78); M.fx.smoke.emit(g, _a.set((Math.random() - 0.5) * 12, 14 + k * 46, (Math.random() - 0.5) * 12), 5 + Math.random() * 5, 5, 15 + Math.random() * 9, M.fx.c, 0.85, 1.25, 0.3); } M.fx.explosion(g.clone().setY(g.y + 2), 0.5, V(0, 12, 0), { cam: C }); for (let i = 0; i < 16; i++) { const an = i / 16 * 6.283; M.fx.c.setRGB(0.36, 0.3, 0.22); M.fx.smoke.emit(g, _a.set(Math.cos(an) * 11, 3 + Math.random() * 5, Math.sin(an) * 11), 3.5 + Math.random() * 3, 2, 9, M.fx.c, 0.7, 1.3, 0.4); } this.audio.bomb(g, 1, !!this.ac && this.camMode === 1);
    const dc = g.distanceTo(C); if (dc < 70 && !this.ac) { M.feel.blast(M.player, _a.copy(C).sub(g).normalize(), 1.7 * (1 - dc / 70)); window.buzz && window.buzz(dc < 35 ? 180 : 50); } M.seeSmoke = true;
    for (const u of M.units.concat(M.player.vehicle ? [] : [M.player])) { if (u.dead || (u.team === a.team && (!by || ((a.called || !M.game.settings.ff) && u !== M.player)))) continue; const d = flat(u.pos, g) + Math.max(0, Math.abs(u.pos.y - g.y) - 3); if (d < R && (d < 8 || M.los(_a.copy(g).setY(g.y + 1.4), u.chest(_b)))) u.damage(Math.round(260 * (1 - d / R) ** 1.15), by, _c.copy(u.pos).sub(g).setY(0).normalize(), false, 'blast', 1.7 * (1.05 - d / R)); else if (d < 40) u.supp = 1; } M.seeSmoke = false;
    for (const v of M.vehicles) if (!v.dead && (v.team !== a.team || (by && !a.called))) { const d = v.dist(g); if (d < 9) v.damage(1500 * (1 - d / 9), by, null, false, true); }
  }
  gunHit(b) {
    const M = this.M, call = b.owner.called, by = b.owner.team === 0 && (b.owner.mine || call) ? M.player : null, R = call ? 4.6 : 2.7, p = b.pos, d = p.distanceTo(this.camera.position); if (d < 1300) { M.fx.dust(p, this.ac ? 5 : 2.6); if (d < 260) M.fx.impact(p, _a.set(0, 1, 0), _b.copy(b.vel).normalize(), M.map.ground && Math.abs(p.x) < H2 && Math.abs(p.z) < H2 ? M.map.ground(p.x, p.z) : 'grass', d); this.audio.impact(p, 'ground'); }
    for (const u of M.units.concat(M.player.vehicle ? [] : [M.player])) if (!u.dead && (u.team !== b.owner.team || (call && u === M.player))) { const e = Math.hypot(u.pos.x - p.x, u.pos.y - p.y, u.pos.z - p.z); if (e < R) { u.damage(Math.round((call ? 105 : u.ai ? 78 : 42) * (1 - e / (R * 1.26))), by, _c.copy(b.vel).setY(0).normalize(), false, e < 1 ? 'chest' : 'blast', 0.5); if (by && b.owner === this.ac) { this.audio.hit(); M.game.ui.hitmark(false); } } else if (e < 9) u.supp = Math.min(1, u.supp + 0.3); }
    for (const v of M.vehicles) if (!v.dead && v.team !== b.owner.team && Math.abs(v.pos.y - p.y) < 4 && v.dist(p) < 1.3) { v.damage(v.kind === 'apc' ? 11 : 22, by, null, false, true); M.fx.spark(p); if (by && b.owner === this.ac) M.game.ui.hitmark(false); }
  }

  // ---------- what the shared flight code reports ----------
  onLand(a) { if (a === this.ac) this.M.game.ui.message('Touchdown. Stop to rearm', 2.5, 'good'); }
  onKill(a, by) { const M = this.M; if (a === this.ac) { M.game.ui.message('You are hit! Eject!', 4, 'bad'); window.buzz && window.buzz(250); } else if (a.mineBy || (by && by === this.ac)) { M.kills++; M.game.ui.message('Splash one', 2, 'good'); this.audio.beep(1400, 0.15, 0.15); } else M.game.ui.killfeed(a.team ? 'Enemy jet shot down' : 'We lost a jet'); this.lost(a); }
  onCrash(a) { this.blast(a.pos.clone(), a); if (a === this.ac) { this.exit(null); this.M.kill(this.M.player, null); } }
  lost(a) { if (a.gone) return; a.gone = true; const M = this.M; if (a.home) this.queue.push({ home: a.home, at: this.M.time + 40 }); if (M.cq) M.cq.tickets[a.team] = Math.max(0, M.cq.tickets[a.team] - 2); }

  // ---------- fire from the ground: machine guns and cannons on vehicles, at anything low enough ----------
  flak(dt) {
    if ((this.flT = (this.flT || 0) - dt) > 0) return; this.flT = 0.13; const M = this.M; for (const v of M.vehicles) { if (v.dead || v.gunner || (v.seen && Math.random() < 0.75)) continue; let T = null, bd = 720; for (const a of this.planes) if (a.team !== v.team && !a.dead && !a.grounded) { const d = a.pos.distanceTo(v.pos); if (d < bd && a.pos.y - v.pos.y > d * 0.06) { bd = d; T = a; } } if (!T) { v.aaT = 0; continue; }
      v.aaT = (v.aaT || 0) + 0.13; if (v.aaT < 0.7 || (v.aaT % 3.1) > 1.5 || (v.kind === 'apc' && Math.random() < 0.6)) continue; const e = v.eye(V()), t = bd / 780, q = T.pos.clone().addScaledVector(T.vel, t).sub(e), L = q.length(); q.divideScalar(L); const k = 0.02; q.x += (Math.random() - 0.5) * k; q.y += (Math.random() - 0.5) * k + 0.004; q.z += (Math.random() - 0.5) * k; const y = Math.atan2(-q.x, -q.z) - v.yaw; v.tYaw = Math.atan2(Math.sin(y), Math.cos(y)); v.tPitch = clamp(Math.asin(clamp(q.y, -1, 1)), -0.2, 0.9); M.heavyFire(v, e, v.mesh.userData.mz.getWorldPosition(V()), q); this.bullets.push({ pos: e.clone().addScaledVector(q, 3), prev: e.clone(), vel: q.multiplyScalar(780), life: 1.1, owner: { team: v.team, flak: true }, tracer: true, len: 13 });
      if (Math.random() < 0.085 * (1 - bd / 760) * (T.speed < 110 ? 1.5 : 1)) { T.damage(T.isPlayer ? 5 : 7, null); this.fx.spark(T.pos); if (T === this.ac) { this.audio.impact(this.camera.position, 'wall'); M.fx.shake = Math.min(0.5, M.fx.shake + 0.2); } } }
  }

  // ---------- the radio: you pick the spot and the direction, a jet does the rest ----------
  get radioWait() { return Math.max(0, Math.ceil(this.radioAt - this.M.time)); }
  say(t) { this.audio.radio(); this.M.game.ui.callout('Viper: ' + t); }
  // is a mountain in the way of a jet that comes in along this line?
  blocked(kind, x, z, d) {
    if (!this.valley) return false; const H = this.terrain, y = H.height(x, z); if (kind === 'gun') { for (let s = 90; s < 1500; s += 30) if (H.height(x - d.x * s, z - d.z * s) + 12 > y + 330 * Math.min(1, s / 1150)) return true; return false; }
    for (let s = -350; s < 1600; s += 40) if (H.height(x - d.x * s, z - d.z * s) + 30 > y + 185) return true; for (let s = 30; s < 200; s += 20) if (H.height(x - d.x * s, z - d.z * s) > y + 6 + s * 0.45) return true; return false;
  }
  request(kind, x, z, dx, dz) {
    const M = this.M; if (this.radioWait > 0) return false; if (this.valley) { dz = clamp(dz / Math.max(0.2, Math.abs(dx)), -0.18, 0.18); dx = Math.sign(dx) || 1; } const l = Math.hypot(dx, dz) || 1, C = { kind, pos: V(x, this.terrain.height(x, z), z), dir: V(dx / l, 0, dz / l), at: M.time + RADIO.delay, eta: M.time + RADIO.delay + (RADIO.away - (kind === 'gun' ? 850 : 0)) / 152 + (kind === 'gun' ? 0.8 : 0) }; this.calls.push(C); this.radioAt = M.time + (this.many ? RADIO.waitMany : RADIO.wait); this.ready = false; this.say(`Copy, ${kind === 'bomb' ? 'bombs' : 'gun run'} on your mark in ${Math.round(C.eta - M.time)} seconds.`); return true;
  }
  radio() {
    const T = this.M.time; if (this.ready === false && T >= this.radioAt) { this.ready = true; this.say('Back on station, ready for your call.'); }
    for (const C of this.calls) { if (!C.ac && T >= C.at) { const a = C.ac = new Aircraft(this, 'player', false, 0), x = C.pos.x - C.dir.x * RADIO.away, z = C.pos.z - C.dir.z * RADIO.away; a.place(V(x, C.pos.y + (C.kind === 'bomb' ? 185 : 330), z), Math.atan2(-C.dir.x, -C.dir.z), 150); a.inp.throttle = 0.6; a.mesh.userData.gear.visible = false; a.called = true; this.planes.push(a); this.pilots.push(new OnCall(a, this, C)); } if (C.ac && !C.over && (C.ac.dead || !C.ac.alive)) { C.over = T; this.say('Viper is hit, going down!'); } }
    this.calls = this.calls.filter(C => !C.over || T - C.over < 7);
  }
  // for the marker over the spot
  mark() { const T = this.M.time, C = this.calls.find(c => !c.over); return C && { pos: C.pos, t: Math.max(0, Math.ceil(C.eta - T)) }; }

  // jets are an event: a visit of about a minute, then the sky is quiet again for minutes. When you are flying somebody comes for you sooner
  visits() {
    const M = this.M, T = M.time, fly = this.ac && !this.ac.grounded && !this.ac.dead, up = this.planes.some(a => !a.parked && a !== this.ac && !a.dead); if (up) { this.busy = true; return; } if (this.busy) { this.busy = false; this.next = this.quiet ? Infinity : T + (this.many ? rnd(60, 100) : rnd(150, 240)); this.fnext = T + (this.many ? rnd(12, 25) : rnd(30, 50)); }
    if (fly && !this.wasFly) this.fnext = Math.max(this.fnext || 0, T + (this.many ? 12 : 25)); this.wasFly = fly; if (T < (fly ? Math.min(this.next, this.fnext) : this.next)) return; const k = Math.random(), n = this.many && Math.random() < 0.6 ? 2 : 1, foe = fly || k > 0.32, own = fly ? this.many && k < 0.5 : k < 0.32 || k > 0.78; for (let i = 0; i < n; i++) { if (foe) this.spawn(1); if (own) this.spawn(0); } this.next = this.quiet ? Infinity : T + 5;
  }
  spawn(t) {
    const M = this.M, a = new Aircraft(this, t ? 'enemy' : 'player', false, t), sx = this.valley ? t ? 3100 : -3100 : 0, x = this.valley ? sx : rnd(-900, 900), z = this.valley ? M.map.mid(sx) + rnd(-120, 120) : t ? -2900 : 2900; a.place(V(x, this.terrain.height(x, z) + 520, z), this.valley ? t ? Math.PI / 2 : -Math.PI / 2 : t ? Math.PI : 0, 170); a.mesh.userData.gear.visible = false; this.planes.push(a); this.pilots.push(new Strike(a, clamp(this.skill[t] + rnd(0, 0.2), 0, 1), this)); if (this.ac) M.game.ui.killfeed(t ? this.valley ? 'Enemy jet coming in from the east' : 'Enemy jet coming in from the north' : 'A friendly jet joins you');
  }
  update(dt) {
    const M = this.M; this.time = M.time; this.queue = this.queue.filter(q => { if (q.at > M.time) return true; if (q.home) { if (this.planes.some(a => a.grounded && flat(a.pos, { x: q.home[0], z: q.home[1] }) < 14)) { q.at = M.time + 10; return true; } this.park(...q.home); M.game.ui.killfeed('A new jet is ready on the runway'); return false; } return false; }); this.radio(); this.visits();
    for (const p of this.pilots) p.update(dt, this); if (this.ac) this.ac.mine = true;
    for (const a of this.planes) { a.flareT -= dt; if (a.parked) continue; if (a.alive) { a.physics(dt); if (a.alive && !a.grounded && a.pos.y - this.terrain.height(a.pos.x, a.pos.z) < 36 && M.world.inside(a.pos) ) a.crash(); } const h = a.pos.y - this.terrain.height(a.pos.x, a.pos.z); if (a.mesh.userData.gear) a.mesh.userData.gear.visible = a.grounded || (h < 60 && a.speed < 115 && this.onStrip(clamp(a.pos.x, this.strip.cx === undefined ? -580 : this.strip.x0 + 4, this.strip.cx === undefined ? 580 : this.strip.x1), a.pos.z)); }
    for (let i = this.bullets.length - 1; i >= 0; i--) { const b = this.bullets[i]; b.prev.copy(b.pos); b.vel.y -= G * dt; b.pos.addScaledVector(b.vel, dt); b.life -= dt; let hit = b.life <= 0; if (!hit && !b.owner.flak) { for (const a of this.planes) { if (a === b.owner || !a.alive || a.team === b.owner.team || a.parked) continue; const ab = _a.copy(b.pos).sub(b.prev), t = clamp(_b.copy(a.pos).sub(b.prev).dot(ab) / Math.max(ab.lengthSq(), 1e-6), 0, 1); if (_c.copy(b.prev).addScaledVector(ab, t).distanceToSquared(a.pos) < 49) { a.damage(7, b.owner); hit = true; this.fx.spark(_c); if (b.owner === this.ac) { this.audio.hit(); M.game.ui.hitmark(); } break; } }
        if (!hit && b.pos.y < this.terrain.height(b.pos.x, b.pos.z)) { const y0 = b.prev.y - this.terrain.height(b.prev.x, b.prev.z), y1 = b.pos.y - this.terrain.height(b.pos.x, b.pos.z); b.pos.lerpVectors(b.prev, b.pos, clamp(y0 / (y0 - y1 || 1), 0, 1)); hit = true; this.gunHit(b); } else if (!hit && b.pos.y - this.terrain.height(b.pos.x, b.pos.z) < 14 && M.world.inside(b.pos)) { hit = true; this.gunHit(b); } } if (hit) this.bullets.splice(i, 1); }
    this.tracers.sync(this.bullets); this.missiles = this.missiles.filter(m => m.update(dt));
    for (const b of this.bombs) { b.t += dt; b.pos.addScaledVector(b.vel, dt); b.pos.y -= G * dt * dt / 2; b.vel.y -= G * dt; b.m.quaternion.setFromUnitVectors(_a.set(0, 0, -1), _b.copy(b.vel).normalize()); if (b.pos.y < this.terrain.height(b.pos.x, b.pos.z) || (b.pos.y - this.terrain.height(b.pos.x, b.pos.z) < 22 && M.world.inside(b.pos)) || b.t > 20) { b.dead = true; this.scene.remove(b.m); this.blast(b.pos, b.owner); } } this.bombs = this.bombs.filter(b => !b.dead);
    for (const f of this.flares) { f.life -= dt; f.vel.y -= G * dt * 0.5; f.vel.multiplyScalar(1 - dt * 0.6); f.pos.addScaledVector(f.vel, dt); this.fx.flareGlow(f.pos); } this.flares = this.flares.filter(f => f.life > 0);
    this.planes = this.planes.filter(a => { if ((a.alive && !(a.left && !a.dead)) || a === this.ac) return true; this.scene.remove(a.mesh); this.pilots = this.pilots.filter(p => p.ac !== a); return false; });
    this.flak(dt); this.chute(dt); if (this.ac) { this.lock(dt); this.audio.engine(this.ac.dead ? 0 : this.ac.inp.throttle, this.ac.ab, this.ac.speed, this.camMode === 1 && !this.ac.dead); }
    // the roar of the others
    const c = this.camera.position; this.audio.jets(this.planes.filter(a => a !== this.ac && !a.parked && a.alive).map(a => ({ id: a, p: a.pos, d: a.pos.distanceTo(c), ab: a.ab && !a.dead, k: a.dead ? 0.15 : a.ab ? 1 : a.inp.throttle * 0.75 })).filter(e => e.d < 3300).sort((a, b) => a.d - b.d).slice(0, 3));
  }

  // ---------- the view and the instruments ----------
  view(dt) {
    const a = this.ac, C = this.camera, M = this.M, inside = this.camMode === 1 && !a.dead; this.look(a, inside); C.up.set(0, 1, 0);
    if (inside) { C.position.set(0, 1.36, -3.0).applyQuaternion(a.q).add(a.pos); C.quaternion.copy(a.q); C.fov = 74; C.near = 0.12; } else { const D = 21, t = _a.copy(a.pos).addScaledVector(a.fwd, -D).addScaledVector(a.up, 6.4); if (!this.camInit) { this.camPos.copy(t); this.camInit = true; } this.camPos.addScaledVector(a.vel, dt).lerp(t, clamp(dt * 7, 0, 1)); C.position.copy(this.camPos); C.up.copy(a.up); C.lookAt(_b.copy(a.pos).addScaledVector(a.fwd, 45).addScaledVector(a.up, 5.2)); C.up.set(0, 1, 0); C.fov = 66 + clamp((a.speed - 120) / 14, 0, 9); C.near = 0.6; const g = this.terrain.height(C.position.x, C.position.z) + 1.2; if (C.position.y < g) C.position.y = g; }
    const sh = M.fx.shake * 0.35 + (a.ab ? 0.02 : 0); if (sh > 0.004) { C.position.x += (Math.random() - 0.5) * sh; C.position.y += (Math.random() - 0.5) * sh; } C.far = 16000; M.sky.position.copy(C.position); C.updateProjectionMatrix(); C.updateMatrixWorld();
    this.alt = a.pos.y - this.terrain.height(a.pos.x, a.pos.z); if (this.woods) this.woods.visible = this.alt > 18; if (M.map.grass) M.map.grass.visible = this.alt < 25; M.viewRifle.visible = false;
  }
  // seen from high up the air is clearer than between the hedges
  haze(dt) { const f = this.scene.fog, k = this.ac ? clamp((this.alt - 4) / 90, 0, 1) : this.M.player.chute ? clamp((this.M.player.pos.y - this.M.terrain.height(this.M.player.pos.x, this.M.player.pos.z)) / 90, 0, 1) : 0; this.fogK += (k - this.fogK) * clamp(dt * 2.5, 0, 1); f.near = this.fog0[0] + (this.fogFar * 0.22 - this.fog0[0]) * this.fogK; f.far = this.fog0[1] + (this.fogFar - this.fog0[1]) * this.fogK; if (this.M.player.chute && this.woods) this.woods.visible = this.fogK > 0.2; }
  at(p, o) { _d.copy(p).project(this.camera); o.behind = _d.z > 1; o.x = (_d.x * 0.5 + 0.5) * innerWidth; o.y = (-_d.y * 0.5 + 0.5) * innerHeight; return o; }
  draw() {
    const H = this.hud, a = this.ac, M = this.M, e = new THREE.Euler().setFromQuaternion(a.q, 'YXZ'), cq = M.cq, o = {}, alt = this.alt; const T = M.ticketsLeft;
    H.set({ speed: Math.round(a.speed * KTS), alt: Math.round(alt), hdg: Math.round(((-e.y * 180 / Math.PI) % 360 + 360) % 360), g: a.g.toFixed(1), ammo: a.ammo, msl: a.missiles, flr: a.flares, bomb: a.bombs, hp: Math.max(0, a.hp), kills: M.kills, wave: 0, left: -1, info: cq ? `${cq.tickets[0]} against ${cq.tickets[1]}` : '', stall: a.stall && !a.dead && alt > 6, pullup: !a.dead && !a.grounded && (alt + a.vel.y * 3.2 < 0), warn: this.warn, eject: a.dead, rearm: this.rearmT / 4 });
    const cd = this.camera.getWorldDirection(_c), ce = new THREE.Euler().setFromQuaternion(this.camera.quaternion, 'YXZ'); H.ladder(ce.z, Math.asin(clamp(cd.y, -1, 1)) * 57.296, innerHeight / this.camera.fov);
    // the gun cross lies where the rounds land, or 700 m out in the air
    { let t = 60, hit = 0; for (; t < 1500; t += 20) { const y = a.pos.y + a.fwd.y * t - 4.905 * (t / 1150) ** 2, x = a.pos.x + a.fwd.x * t, z = a.pos.z + a.fwd.z * t; if (y < this.terrain.height(x, z)) { hit = 1; break; } } if (!hit) t = 700; H.pipper(this.at(_a.copy(a.pos).addScaledVector(a.fwd, t).setY(a.pos.y + a.fwd.y * t - 4.905 * (t / 1150) ** 2), o)); } H.fpm(this.at(_a.copy(a.pos).addScaledVector(a.vel, 3), o));
    const h = a.bombs > 0 && !a.grounded && !a.dead ? this.fall(a) : null; H.ccip(h ? Object.assign(this.at(h, {}), { foe: M.units.some(u => u.team === 1 && active(u) && flat(u.pos, h) < 12) || M.vehicles.some(v => v.team === 1 && !v.dead && flat(v.pos, h) < 7) }) : null);
    const L = []; for (const p of this.planes) if (p.team === 1 && p.alive) { this.at(p.pos, o); L.push({ x: o.x, y: o.y, behind: o.behind, dist: p.pos.distanceTo(a.pos), lock: p === this.lockTarget ? (this.lockT >= 1 ? 2 : 1) : 0, sel: p === this.selTarget, dead: p.dead }); }
    for (const v of M.vehicles) if (v.team === 1 && !v.dead) { this.at(_b.copy(v.pos).setY(v.pos.y + 1.5), o); L.push({ x: o.x, y: o.y, behind: o.behind, dist: v.pos.distanceTo(a.pos), lock: v === this.lockTarget ? (this.lockT >= 1 ? 2 : 1) : 0, sel: v === this.selTarget, ground: true }); } H.targets(L);
    // soldiers your side can see: small red marks, nearest first. The capture points and the runway
    const S = []; if ((this.seenT = (this.seenT || 0) + 1) % 12 === 1) { const s = new Set(); for (const q of M.squads) if (q.team === 0) for (const [u, c] of q.contacts) if (!u.vehicle && active(u) && M.time - c.t < 12) s.add(u); for (const u of M.units) if (u.team === 1 && active(u) && alt < 420 && u.pos.distanceTo(a.pos) < 850 && !M.world.houseAt(u.pos)) s.add(u); this.seenU = [...s]; } for (const u of this.seenU || []) if (active(u)) { this.at(_b.copy(u.pos).setY(u.pos.y + 1), o); if (!o.behind) S.push({ x: o.x, y: o.y, d: u.pos.distanceTo(a.pos) }); } S.sort((p, q) => p.d - q.d); S.length = Math.min(S.length, 26); H.spots(S);
    const P = []; if (cq) for (const q of cq.points) { this.at(_b.set(q.x, q.pos.y + 14, q.z), o); P.push({ id: q.id, owner: q.owner, x: o.x, y: o.y, behind: o.behind, d: flat(q.pos, a.pos) }); } const RX = this.strip.cx || 0, RZ = this.strip.rz; this.at(_b.set(RX, this.terrain.height(RX, RZ) + 10, RZ), o); if (alt > 10) P.push({ id: 'R', owner: 0, x: o.x, y: o.y, behind: o.behind, d: flat({ x: RX, z: RZ }, a.pos) }); H.points(P);
    H.radar(this.planes.filter(p => p.alive && p !== a && !p.parked).map(p => ({ dx: p.pos.x - a.pos.x, dz: p.pos.z - a.pos.z, team: p.team })).concat(M.vehicles.filter(v => !v.dead).map(v => ({ dx: v.pos.x - a.pos.x, dz: v.pos.z - a.pos.z, team: v.team, v: true })), this.missiles.filter(m => m.target === a).map(m => ({ dx: m.pos.x - a.pos.x, dz: m.pos.z - a.pos.z, team: 2 }))), e.y, null, null, null, { x: RX - a.pos.x, z: RZ - a.pos.z, rx: this.strip.rx });
  }
  resume() { this.input.setLayout('jet'); this.audio.engineOn(); }
  dispose() { if (this.hud) this.hud.remove(); }
}
const _q = new THREE.Quaternion();
