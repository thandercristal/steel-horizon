import * as THREE from 'three';
import { Terrain, makeSky, addLights, makeTrees, mergeColored } from './world.js';
import { makeNoise, mulberry } from './noise.js';
import { makeSoldier, poseSoldier, makeViewRifle, makeBuilding } from './models.js';
import { FX, Tracers } from './fx.js';
import { Squad, aiUpdate as squadBrain, active } from './squadai.js';
const NAMES = ['Cole', 'Ramirez', 'Novak', 'Hayes', 'Brooks', 'Ortiz', 'Kowalski', 'Reyes', 'Mason', 'Silva'];

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _L = new THREE.Vector3();
const MAP = 640, HALF = MAP / 2, BASE = 12;

// ----- ray helpers -----
function rayBox(o, d, b, maxT) { // slab test, returns t or -1
  let t0 = 0, t1 = maxT;
  for (const [oa, da, mn, mx] of [[o.x, d.x, b.x0, b.x1], [o.y, d.y, b.y0, b.y1], [o.z, d.z, b.z0, b.z1]]) {
    if (Math.abs(da) < 1e-9) { if (oa < mn || oa > mx) return -1; continue; }
    let a = (mn - oa) / da, c = (mx - oa) / da; if (a > c) { const t = a; a = c; c = t; }
    if (a > t0) t0 = a; if (c < t1) t1 = c; if (t0 > t1) return -1;
  }
  return t0;
}
function raySphere(o, d, c, r, maxT) {
  const ox = o.x - c.x, oy = o.y - c.y, oz = o.z - c.z;
  const b = ox * d.x + oy * d.y + oz * d.z, cc = ox * ox + oy * oy + oz * oz - r * r, disc = b * b - cc;
  if (disc < 0) return -1; const t = -b - Math.sqrt(disc); return t >= 0 && t <= maxT ? t : -1;
}

// ======================= Soldier (AI or player body) =======================
class Unit {
  constructor(mode, team, ai = true) {
    this.mode = mode; this.team = team; this.ai = ai;
    this.pos = new THREE.Vector3(); this.yaw = 0; this.pitch = 0; this.hp = 100; this.dead = false; this.deadT = 0;
    this.crouch = 0; this.stride = 0; this.moveAmt = 0; this.vel = new THREE.Vector3();
    if (ai) { this.mesh = makeSoldier(team === 0 ? 'blue' : 'red'); mode.scene.add(this.mesh); }
    // AI brain
    this.state = 'move'; this.goal = new THREE.Vector3(); this.target = null; this.seen = 0; this.react = 0;
    this.fireT = 0; this.burst = 0; this.burstGap = 0; this.supp = 0; this.thinkT = Math.random() * 0.3;
    this.cover = null; this.coverT = 0; this.skill = 0.5; this.lastSeenPos = new THREE.Vector3(); this.stuckT = 0;
    this.mag = 30; this.reloadT = 0;
  }
  eye(out) { return out.set(this.pos.x, this.pos.y + 1.55 - this.crouch * 0.5, this.pos.z); }
  chest(out) { return out.set(this.pos.x, this.pos.y + 1.2 - this.crouch * 0.45, this.pos.z); }
  hitParts() { // spheres: [center, radius, damage multiplier]
    const c = this.crouch, p = this.pos;
    if (this.downed) return [[new THREE.Vector3(p.x, p.y + 0.25, p.z), 0.55, 1]];
    return [
      [new THREE.Vector3(p.x, p.y + 1.62 - c * 0.5, p.z), 0.14, 3.0],
      [new THREE.Vector3(p.x, p.y + 1.3 - c * 0.45, p.z), 0.27, 1],
      [new THREE.Vector3(p.x, p.y + 0.95 - c * 0.38, p.z), 0.25, 0.9],
      [new THREE.Vector3(p.x, p.y + 0.5 - c * 0.25, p.z), 0.22, 0.6],
    ];
  }
  damage(n, from, dir, head = false) {
    if (this.dead) return;
    if (this.downed) { if (n >= 8) this.mode.kill(this, from); return; }
    this.hp -= n; this.supp = Math.min(1, this.supp + 0.5);
    if (from && this.ai && !active(this.target) && from.team !== this.team) { this.target = from; this.seen = 1; this.react = 0.2; if (this.squad) this.squad.report(from, this); }
    if (this.hp <= 0) {
      // wounded instead of killed? (not from headshots or huge blasts)
      const chance = this.ai ? 0.55 : (this.mode.units.some(u => u.team === 0 && active(u)) ? 0.75 : 0);
      if (!head && n < 120 && Math.random() < chance) this.mode.down(this, from);
      else this.mode.kill(this, from);
    } else if (!this.ai) this.mode.onPlayerHurt(dir);
  }
}

export class GroundMode {
  constructor(game) {
    this.game = game; this.audio = game.audio; this.input = game.input; this.time = 0;
    const hq = game.settings.quality === 'high';
    const scene = this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(72, 1, 0.05, 2500);
    const sunDir = new THREE.Vector3(0.5, 0.75, 0.3).normalize();
    scene.add(makeSky(0x4a86d8, 0xcfdbe6, sunDir));
    scene.fog = new THREE.Fog(0xcfdbe6, 120, 700);
    this.lights = addLights(scene, sunDir, 2.4, hq ? { size: 2048, range: 70 } : null);
    this.sunDir = sunDir;

    const N = makeNoise(21);
    const hf = (x, z) => {
      let h = N.fbm(x / 220, z / 220, 4) * 16 + N.fbm(x / 60, z / 60, 2) * 1.5 + BASE;
      const r = Math.hypot(x, z);
      h = BASE + 0.5 + (h - BASE - 0.5) * smooth(70, 120, r); // flat village
      h += smooth(250, 320, Math.max(Math.abs(x), Math.abs(z))) * 25; // rim hills
      return h;
    };
    const cf = (c, x, y, z, ny) => {
      const v = N.noise(x / 12, z / 12) * 0.05, dirt = N.fbm(x / 40, z / 40, 2);
      if (Math.hypot(x, z) < 90 && dirt > -0.1) c.setRGB(0.52 + v, 0.45 + v, 0.33 + v);
      else if (ny < 0.85) c.setRGB(0.45 + v, 0.42 + v, 0.36 + v);
      else c.setRGB(0.32 + v + dirt * 0.05, 0.44 + v, 0.2 + v);
    };
    this.terrain = new Terrain({ size: MAP, segments: hq ? 220 : 160, heightFn: hf, colorFn: cf });
    scene.add(this.terrain.mesh);

    // ----- village & cover
    this.boxes = []; this.coverPts = [];
    const rng = mulberry(5);
    const addBox = (cx, cz, w, d, h, rot = 0) => {
      // only axis-aligned (rot 0 or 90°)
      if (rot) { const t = w; w = d; d = t; }
      const y = this.terrain.height(cx, cz);
      const b = { x0: cx - w / 2, x1: cx + w / 2, z0: cz - d / 2, z1: cz + d / 2, y0: y - 1, y1: y + h };
      this.boxes.push(b);
      // cover points around it
      for (const [px, pz] of [[cx - w / 2 - 0.7, cz], [cx + w / 2 + 0.7, cz], [cx, cz - d / 2 - 0.7], [cx, cz + d / 2 + 0.7],
        [cx - w / 2 - 0.7, cz - d / 2 + 0.8], [cx + w / 2 + 0.7, cz + d / 2 - 0.8], [cx - w / 2 + 0.8, cz + d / 2 + 0.7], [cx + w / 2 - 0.8, cz - d / 2 - 0.7]])
        this.coverPts.push({ p: new THREE.Vector3(px, this.terrain.height(px, pz), pz), h, taken: null });
      return { b, y };
    };
    const palette = [[0xd8cbb0, 0x8f6a4c], [0xc9c1b0, 0x6f6f6f], [0xbfae8e, 0x7d4b36], [0xe0d6c2, 0x5d6066]];
    const spots = [];
    for (let i = 0; i < 14; i++) {
      for (let t = 0; t < 30; t++) {
        const ang = rng() * Math.PI * 2, r = 12 + rng() * 62;
        const x = Math.round(Math.cos(ang) * r), z = Math.round(Math.sin(ang) * r);
        const w = 7 + Math.floor(rng() * 6), d = 6 + Math.floor(rng() * 5), h = rng() < 0.3 ? 6.4 : 3.4;
        if (spots.some(s => Math.abs(s.x - x) < (s.w + w) / 2 + 5 && Math.abs(s.z - z) < (s.d + d) / 2 + 5)) continue;
        spots.push({ x, z, w, d });
        const [wall, roof] = palette[Math.floor(rng() * palette.length)];
        const { y } = addBox(x, z, w, d, h);
        const m = makeBuilding(w, d, h, wall, roof); m.position.set(x, y - 0.6, z); scene.add(m);
        break;
      }
    }
    // low walls, sandbags, crates, wrecks
    const props = [];
    const prop = (x, z, w, d, h, color) => {
      if (spots.some(s => Math.abs(s.x - x) < (s.w + w) / 2 + 1 && Math.abs(s.z - z) < (s.d + d) / 2 + 1)) return;
      const { y } = addBox(x, z, w, d, h);
      const g = new THREE.BoxGeometry(w, h + 1, d); g.translate(x, y + (h - 1) / 2, z);
      props.push({ geo: g, color });
    };
    for (let i = 0; i < 26; i++) { const a = rng() * 6.28, r = 8 + rng() * 85; const horiz = rng() < 0.5; prop(Math.cos(a) * r, Math.sin(a) * r, horiz ? 5 + rng() * 4 : 0.5, horiz ? 0.5 : 5 + rng() * 4, 1.1, 0xa89d86); }
    for (let i = 0; i < 18; i++) { const a = rng() * 6.28, r = 10 + rng() * 110; prop(Math.cos(a) * r, Math.sin(a) * r, 1.2, 1.2, 1.2, 0x7a5c38); }
    for (let i = 0; i < 12; i++) { const a = rng() * 6.28, r = 20 + rng() * 140; const horiz = rng() < 0.5; prop(Math.cos(a) * r, Math.sin(a) * r, horiz ? 3.2 : 0.9, horiz ? 0.9 : 3.2, 0.95, 0x8b8160); }
    for (let i = 0; i < 5; i++) { const a = rng() * 6.28, r = 20 + rng() * 60; prop(Math.cos(a) * r, Math.sin(a) * r, 2.0, 4.4, 1.5, 0x3d3f3a); }
    if (props.length) { const pm = new THREE.Mesh(mergeColored(props), new THREE.MeshLambertMaterial({ vertexColors: true })); pm.castShadow = pm.receiveShadow = true; scene.add(pm); }
    // rocks & trees outside the village
    const rocks = [];
    for (let i = 0; i < 40; i++) {
      const x = (rng() - 0.5) * 560, z = (rng() - 0.5) * 560; if (Math.hypot(x, z) < 110) continue;
      const s = 0.8 + rng() * 1.6, y = this.terrain.height(x, z);
      const g = new THREE.DodecahedronGeometry(s, 0); g.scale(1.3, 0.8, 1.1); g.translate(x, y + s * 0.3, z);
      rocks.push({ geo: g, color: 0x7d7a72 });
      this.boxes.push({ x0: x - s, x1: x + s, z0: z - s, z1: z + s, y0: y - 1, y1: y + s * 0.9 });
      this.coverPts.push({ p: new THREE.Vector3(x + s + 0.6, y, z), h: s * 0.9, taken: null });
    }
    if (rocks.length) { const rm = new THREE.Mesh(mergeColored(rocks), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })); rm.castShadow = true; scene.add(rm); }
    const trees = makeTrees(hq ? 500 : 300, r => {
      const x = (r() - 0.5) * 600, z = (r() - 0.5) * 600; if (Math.hypot(x, z) < 110) return null;
      return { x, y: this.terrain.height(x, z), z };
    }, rng, [1, 1.8]);
    scene.add(trees.group); this.trees = trees.spots;
    this.treeGrid = new Map();
    for (const t of this.trees) { const k = Math.floor(t.x / 20) + ',' + Math.floor(t.z / 20); if (!this.treeGrid.has(k)) this.treeGrid.set(k, []); this.treeGrid.get(k).push(t); }

    this.fx = new FX(scene); this.fx.setGround((x, z) => this.terrain.height(x, z));
    this.supp = 0; this.sway = 0;
    this.audio.windOn(0.06);
    this.tracers = new Tracers(120, 0xffcf70, 0.03); scene.add(this.tracers.mesh);
    this.shots = []; this.nades = [];
    this.units = []; this.squads = []; this.markers = []; this.callT = 0; this.nameI = 0;
    this.friends = new Squad(this, 0, 'Alpha'); this.squads.push(this.friends);
    this.sqOpen = false; this.playerRevT = 0;

    // player
    this.player = new Unit(this, 0, false);
    this.player.ammo = 30; this.player.reserve = 210; this.player.nades = 3;
    this.viewRifle = makeViewRifle(); this.camera.add(this.viewRifle); scene.add(this.camera);
    this.viewRifle.scale.setScalar(0.85);
    this.ads = 0; this.recoil = 0; this.recoilYaw = 0; this.fireT = 0; this.reloadT = 0; this.bob = 0;
    this.hurtT = 0; this.regenT = 0; this.respawnT = 0;
    this.wave = 0; this.kills = 0; this.waveT = 0;
    this.spawnPlayer();
    for (let i = 0; i < 3; i++) this.spawnUnit(0, _v.set(this.player.pos.x + (i - 1) * 3, 0, this.player.pos.z + 4), 0.7);
    this.hud = game.ui.groundHud();
    game.input.setLayout('ground');
    this.nextWave();
    this.started = true;
  }

  // ----- spawning
  spawnPlayer() {
    const p = this.player; p.hp = 100; p.dead = false; p.downed = false; p.crouch = 0; p.bleed = 0; p.reviveT = 0;
    // safest spot on a ring around the village (farthest from living enemies)
    let best = new THREE.Vector3(0, 0, 100), bd = -1;
    const enemies = (this.units || []).filter(u => u.team === 1 && !u.dead);
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2, c = new THREE.Vector3(Math.sin(a) * 105, 0, Math.cos(a) * 105);
      const d = enemies.length ? Math.min(...enemies.map(u => u.pos.distanceTo(_v.set(c.x, u.pos.y, c.z)))) : (i === 0 ? 1e9 : 0);
      if (d > bd) { bd = d; best = c; }
    }
    p.pos.set(best.x, 0, best.z); p.pos.y = this.terrain.height(p.pos.x, p.pos.z);
    p.yaw = Math.atan2(p.pos.x, p.pos.z); p.pitch = 0; // face the village
    if (this.started) { // squad regroups with you
      const friends = this.units.filter(u => u.team === 0 && !u.dead).length;
      for (let i = friends; i < 2; i++) this.spawnUnit(0, _v.set(p.pos.x + (i - 0.5) * 4, 0, p.pos.z + 3), 0.7);
      this.friends.order = 'follow';
    }
    p.ammo = 30; p.reserve = 210; p.nades = 3; this.reloadT = 0;
  }
  spawnUnit(team, at, skill, squad) {
    const u = new Unit(this, team, true);
    (squad || (team === 0 ? this.friends : null))?.add(u);
    if (team === 0) u.name = NAMES[this.nameI++ % NAMES.length];
    u.pos.set(at.x, this.terrain.height(at.x, at.z), at.z); u.skill = skill; u.yaw = Math.atan2(-u.pos.x, -u.pos.z);
    u.goal.copy(u.pos); this.units.push(u); return u;
  }
  nextWave() {
    this.wave++; this.waveStart = this.time;
    const n = Math.min(4 + this.wave * 2, 16);
    this.game.ui.message(`WAVE ${this.wave} — ${n} HOSTILES INBOUND`, 3.5);
    const squads = Math.ceil(n / 4);
    for (let s = 0; s < squads; s++) {
      const ang = Math.PI + (Math.random() - 0.5) * 2.2;
      const base = new THREE.Vector3(Math.sin(ang) * 175, 0, Math.cos(ang) * 175);
      const sq = new Squad(this, 1, 'Hostile ' + (s + 1)); this.squads.push(sq);
      sq.anchor.set((Math.random() - 0.5) * 60, 0, (Math.random() - 0.5) * 60); sq.replanT = 12;
      for (let i = 0; i < Math.min(4, n - s * 4); i++) {
        this.spawnUnit(1, _v.set(base.x + (Math.random() - 0.5) * 10, 0, base.z + (Math.random() - 0.5) * 10), clamp(0.3 + this.wave * 0.08 + Math.random() * 0.2, 0, 0.95), sq);
      }
    }
    // reinforce friendlies
    const friends = this.units.filter(u => u.team === 0 && !u.dead).length;
    for (let i = friends; i < 3; i++) this.spawnUnit(0, _v.set(this.player.pos.x + (Math.random() - 0.5) * 8, 0, this.player.pos.z + 4), 0.7);
    this.squads = this.squads.filter(q => q === this.friends || q.members.some(u => !u.dead));
    this.friends.members = this.friends.members.filter(u => !u.dead);
    const p = this.player; if (!p.dead) { p.reserve = Math.max(p.reserve, 150); p.nades = Math.max(p.nades, 2); }
  }

  // ----- world queries
  groundY(x, z) { return this.terrain.height(x, z); }
  // first obstacle hit along a ray: returns {t, type, unit, part}
  raycast(o, d, maxT, ignore) {
    let best = { t: maxT, type: null };
    for (const b of this.boxes) { const t = rayBox(o, d, b, best.t); if (t >= 0 && t < best.t) best = { t, type: 'wall' }; }
    // trees (vertical cylinders, coarse)
    const steps = Math.ceil(maxT / 20);
    for (let s = 0; s <= steps; s++) {
      const x = o.x + d.x * s * 20, z = o.z + d.z * s * 20;
      const list = this.treeGrid.get(Math.floor(x / 20) + ',' + Math.floor(z / 20)); if (!list) continue;
      for (const tr of list) { const t = raySphere(o, d, _v3.set(tr.x, this.groundY(tr.x, tr.z) + 1.2, tr.z), tr.r + 0.1, best.t); if (t >= 0 && t < best.t) best = { t, type: 'wall' }; }
    }
    const all = this.player.dead ? this.units : this.units.concat([this.player]);
    for (const u of all) {
      if (u === ignore || u.dead) continue;
      const mx = o.x + d.x * best.t / 2, mz = o.z + d.z * best.t / 2;
      if (Math.abs(u.pos.x - mx) > Math.abs(d.x) * best.t / 2 + 2 || Math.abs(u.pos.z - mz) > Math.abs(d.z) * best.t / 2 + 2) continue;
      for (const [c, r, mul] of u.hitParts()) { const t = raySphere(o, d, c, r, best.t); if (t >= 0 && t < best.t) best = { t, type: 'unit', unit: u, mul }; }
    }
    // terrain march
    for (let t = 0.5; t < best.t; t += 1.5) {
      const y = o.y + d.y * t; if (y < this.groundY(o.x + d.x * t, o.z + d.z * t)) { best = { t, type: 'ground' }; break; }
    }
    return best;
  }
  los(a, b) { const d = _L.copy(b).sub(a), L = d.length(); if (L < 0.7) return true; d.divideScalar(L); return !this.raycastStatic(a, d, L - 0.6); }
  raycastStatic(o, d, maxT) {
    for (const b of this.boxes) { const t = rayBox(o, d, b, maxT); if (t >= 0 && t < maxT) return true; }
    for (let t = 2; t < maxT; t += 3) if (o.y + d.y * t < this.groundY(o.x + d.x * t, o.z + d.z * t) + 0.2) return true;
    return false;
  }
  collide(pos, r = 0.35) {
    for (const b of this.boxes) {
      if (pos.y + 0.3 > b.y1) continue; // can step over very low stuff only if on top
      const cx = clamp(pos.x, b.x0, b.x1), cz = clamp(pos.z, b.z0, b.z1);
      const dx = pos.x - cx, dz = pos.z - cz, d2 = dx * dx + dz * dz;
      if (d2 < r * r) {
        if (d2 > 1e-8) { const d = Math.sqrt(d2); pos.x = cx + dx / d * r; pos.z = cz + dz / d * r; }
        else { // inside: push to nearest side
          const opts = [[b.x0 - r - pos.x, 0], [b.x1 + r - pos.x, 0], [0, b.z0 - r - pos.z], [0, b.z1 + r - pos.z]].sort((a, c) => Math.abs(a[0] + a[1]) - Math.abs(c[0] + c[1]));
          pos.x += opts[0][0]; pos.z += opts[0][1];
        }
      }
    }
    const list = this.treeGrid.get(Math.floor(pos.x / 20) + ',' + Math.floor(pos.z / 20));
    if (list) for (const t of list) { const dx = pos.x - t.x, dz = pos.z - t.z, d = Math.hypot(dx, dz), m = t.r + r; if (d < m && d > 1e-4) { pos.x = t.x + dx / d * m; pos.z = t.z + dz / d * m; } }
    pos.x = clamp(pos.x, -HALF + 5, HALF - 5); pos.z = clamp(pos.z, -HALF + 5, HALF - 5);
    pos.y = this.groundY(pos.x, pos.z);
  }

  // ----- shooting (hitscan + visual tracer)
  shoot(shooter, origin, dir, dmg, tracer) {
    const hit = this.raycast(origin, dir, 400, shooter);
    const end = _v.copy(origin).addScaledVector(dir, hit.t);
    if (tracer) this.shots.push({ pos: origin.clone().addScaledVector(dir, 2), vel: dir.clone().multiplyScalar(420), life: hit.t / 420, tracer: true, len: 3 });
    if (hit.type === 'unit') {
      const u = hit.unit;
      u.damage(dmg * hit.mul, shooter, dir, hit.mul > 2);
      this.fx.blood(end); this.audio.impact(end, 'unit');
      if (shooter === this.player) { this.audio.hit(); this.game.ui.hitmark(hit.mul > 2); }
    } else if (hit.type) { this.fx.dust(end, 1, hit.type); if (hit.type === 'wall') this.fx.spark(end); this.audio.impact(end, hit.type); }
    // everyone nearby hears the shot: enemies of the shooter turn toward it
    for (const u of this.units) {
      if (!active(u) || u.team === shooter.team || !u.squad || u.squad.contacts.has(shooter)) continue;
      const d = u.pos.distanceTo(origin);
      if (d < 140 && Math.random() < 0.5) { // heard it: a rough position goes on the squad's picture
        const c = { unit: shooter, pos: new THREE.Vector3(origin.x + (Math.random() - 0.5) * d * 0.15, origin.y, origin.z + (Math.random() - 0.5) * d * 0.15), t: this.time, first: this.time };
        u.squad.contacts.set(shooter, c);
      }
    }
    // near-miss suppression / whiz
    const all = this.units.concat([this.player]);
    for (const u of all) {
      if (u === shooter || u.dead || u.team === shooter.team) continue;
      const e = u.eye(_v2), t = clamp(_v3.copy(e).sub(origin).dot(dir), 0, hit.t);
      if (_v3.copy(origin).addScaledVector(dir, t).distanceTo(e) < 2.2) {
        u.supp = Math.min(1, u.supp + 0.25);
        if (u === this.player) {
          const miss = _v3.copy(origin).addScaledVector(dir, t);
          this.audio.crack(this.audio.where(miss).pan, miss.distanceTo(e)); this.supp = Math.min(1, this.supp + 0.22);
        }
        if (u.ai && !active(u.target) && u.squad && active(shooter)) u.squad.report(shooter, u);
      }
    }
  }

  throwNade(from, dir, owner) {
    const n = { pos: from.clone(), vel: dir.clone().multiplyScalar(17).add(new THREE.Vector3(0, 4, 0)), t: 3.0, owner };
    n.mesh = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshLambertMaterial({ color: 0x3b4a2c })); this.scene.add(n.mesh);
    this.nades.push(n);
  }
  explode(p, owner) {
    this.fx.explosion(p, 0.45, null, { ground: true, cam: this.camera.position });
    this.audio.explosion(p, 0.7);
    const dc = p.distanceTo(this.camera.position); if (dc < 25) this.supp = Math.min(1, this.supp + (25 - dc) / 15);
    for (const u of this.units.concat([this.player])) {
      if (u.dead) continue;
      const d = (u.downed ? _v.copy(u.pos).setY(u.pos.y + 0.3) : u.chest(_v)).distanceTo(p);
      if (d < 9 && this.los(_v2.copy(p).setY(p.y + 0.4), u.chest(_v3))) u.damage(Math.round(160 * (1 - d / 9) ** 1.3), owner, _v.copy(u.pos).sub(p).normalize());
      else if (d < 20) u.supp = 1;
    }
  }

  kill(u, by) {
    if (u.dead) return;
    const wasDown = u.downed; u.dead = true; u.downed = false; u.hp = 0;
    if (u.ai) { u.deadT = wasDown ? 1 : 0; }
    this.onDeath(u, by, wasDown);
  }
  down(u, by) {
    u.downed = true; u.hp = 0; u.bleed = u.ai ? (u.team === 1 ? 22 : 40) : 35; u.reviveT = 0; u.downedBy = by; u.medic = null;
    if (u.order && u.order.type === 'revive' && u.order.target) u.order.target.medic = null;
    u.order = null; u.target = null; if (u.cover) { u.cover.taken = null; u.cover = null; }
    if (u === this.player) { this.game.ui.message("YOU'RE HIT — hold on, a medic is coming", 3, 'bad'); this.audio.hurt(); this.audio.deafen(0.6); this.crouching = false; this.ads = 0; this.adsToggle = false; return; }
    if (by === this.player && u.team === 1) { this.kills++; u.credited = true; this.game.ui.killfeed('Enemy wounded'); }
    if (u.team === 0) this.callout(u, Math.random() < 0.5 ? "I'm hit! I'm hit!" : 'Medic! I need a medic!');
  }
  revive(pt, by) {
    pt.downed = false; pt.hp = 40; pt.reviveT = 0; pt.medic = null; pt.bleed = 0;
    if (pt === this.player) { this.game.ui.message('Revived — get back in the fight', 2.5, 'good'); return; }
    if (pt.team === 0 && by === this.player) this.callout(pt, 'Thanks, I owe you one.');
    else if (pt.team === 0) this.callout(by, `${pt.name} is back up!`);
  }
  foesOf(team) {
    const list = this.units.filter(o => o.team !== team && active(o));
    if (team === 1 && active(this.player)) list.push(this.player);
    return list;
  }
  bearing(p) {
    const P = this.player, dx = p.x - P.pos.x, dz = p.z - P.pos.z;
    let a = Math.atan2(-dx, -dz) - P.yaw; while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2;
    const deg = a * 180 / Math.PI, d = Math.round(Math.hypot(dx, dz) / 10) * 10;
    const dir = Math.abs(deg) < 25 ? 'front' : Math.abs(deg) > 150 ? 'behind' : deg > 0 ? (deg < 70 ? 'front-left' : 'left') : (deg > -70 ? 'front-right' : 'right');
    return { dir, d: Math.max(10, d) };
  }
  callout(u, text) {
    if (!u || u.team !== 0) return;
    this.game.ui.callout((u.name || 'Squad') + ': ' + text);
    this.audio.radio && this.audio.radio();
  }
  callContact(by, enemy) {
    if (this.time - this.callT < 2.5) { this.markers.push({ unit: enemy, pos: enemy.pos.clone(), t: 4 }); return; }
    this.callT = this.time;
    const b = this.bearing(enemy.pos);
    const n = [...this.friends.contacts.values()].filter(c => this.time - c.t < 3).length;
    this.callout(by, `Contact ${b.dir}, ${b.d} meters${n > 1 ? `, ${n} hostiles` : ''}!`);
    this.markers.push({ unit: enemy, pos: enemy.pos.clone(), t: 4 });
  }
  onDeath(u, by, wasDown) {
    if (u === this.player) { this.game.ui.message(wasDown ? 'Bled out — respawning' : 'K.I.A. — respawning', 3.5, 'bad'); this.respawnT = 4; this.audio.hurt(); this.audio.deafen(0.8); }
    else {
      if (by === this.player && !u.credited) { this.kills++; this.game.ui.killfeed(u.team === 1 ? 'Enemy killed' : 'Friendly fire!'); }
      else if (u.team === 1 && !wasDown) this.game.ui.killfeed('Squad got one');
      if (u.team === 0 && u.name) this.game.ui.killfeed(`${u.name} is KIA`);
      if (u.cover) { u.cover.taken = null; u.cover = null; }
    }
  }
  onPlayerHurt(dir) { window.buzz && window.buzz(40); this.audio.hurt(); this.supp = Math.min(1, this.supp + 0.35); this.hurtT = 0; this.regenT = 0; if (dir) this.game.ui.damageDir(dir, this.player.yaw); }

  // ======================= player =======================
  playerUpdate(dt) {
    const p = this.player, inp = this.input, S = this.game.settings, B = inp.gb;
    if (p.dead) {
      this.respawnT -= dt; if (this.respawnT <= 0) this.spawnPlayer();
      return;
    }
    const L = inp.layouts.ground;
    // squad orders
    if (B.squad.pressed) this.sqOpen = !this.sqOpen;
    L.classList.toggle('sqopen', this.sqOpen && !p.downed);
    const F = this.friends, lead = F.alive()[0];
    if (B.oFollow.pressed) { F.order = 'follow'; this.sqOpen = false; for (const u of F.alive()) if (u.order && u.order.type !== 'revive') u.order = null; this.callout(lead, 'Roger, on you.'); }
    if (B.oHold.pressed) { F.order = 'hold'; F.anchor.copy(p.pos); this.sqOpen = false; for (const u of F.alive()) if (u.order && u.order.type !== 'revive') u.order = null; this.callout(lead, 'Copy, holding here.'); }
    if (B.oMove.pressed) {
      const o = this.camera.getWorldPosition(new THREE.Vector3()), d = this.camera.getWorldDirection(new THREE.Vector3());
      const hit = this.raycast(o, d, 250, p);
      const pt = o.addScaledVector(d, Math.min(hit.t, 250) - 1.5);
      F.order = 'move'; F.anchor.set(pt.x, 0, pt.z); this.sqOpen = false;
      for (const u of F.alive()) if (u.order && u.order.type !== 'revive') u.order = null;
      const b = this.bearing(pt); this.callout(lead, `Moving to position, ${b.d} meters.`);
      this.markers.push({ unit: null, pos: pt.clone(), t: 3, order: true });
    }
    // wounded: can't fight, bleeding out until a squadmate patches you up
    if (p.downed) {
      L.classList.add('downed'); L.classList.remove('canrevive');
      if (!p.beingRevived) p.bleed -= dt; p.beingRevived = false;
      p.vel.set(0, 0, 0); inp.consumeLook();
      if (B.giveup.pressed || p.bleed <= 0) this.kill(p, p.downedBy);
      return;
    }
    L.classList.remove('downed');
    // revive a wounded squadmate next to you
    let pt = null, pd = 2.4;
    for (const u of this.units) if (u.team === 0 && u.downed && !u.dead) { const d = Math.hypot(u.pos.x - p.pos.x, u.pos.z - p.pos.z); if (d < pd) { pd = d; pt = u; } }
    L.classList.toggle('canrevive', !!pt);
    if (pt && B.revive.down) {
      pt.beingRevived = true; this.playerRevT += dt; this.revTarget = pt;
      if (this.playerRevT >= 3) { this.revive(pt, p); this.playerRevT = 0; }
    } else this.playerRevT = 0;
    // look
    const look = inp.consumeLook();
    const sens = 0.0042 * S.sensitivity * (this.ads > 0.5 ? 0.55 : 1);
    p.yaw -= look.dx * sens; p.pitch -= look.dy * sens * (S.invertLook ? -1 : 1);
    if (inp.key('ArrowLeft')) p.yaw += dt * 2; if (inp.key('ArrowRight')) p.yaw -= dt * 2;
    if (inp.key('ArrowUp')) p.pitch += dt * 1.5; if (inp.key('ArrowDown')) p.pitch -= dt * 1.5;
    p.pitch = clamp(p.pitch, -1.35, 1.35);
    // move
    let mx = inp.gStick.x, mz = inp.gStick.y;
    if (inp.key('KeyW')) mz = -1; if (inp.key('KeyS')) mz = 1; if (inp.key('KeyA')) mx = -1; if (inp.key('KeyD')) mx = 1;
    const mag = Math.min(1, Math.hypot(mx, mz));
    if (B.crouch.pressed || (inp.key('KeyC') && !this._kc)) this.crouching = !this.crouching; this._kc = inp.key('KeyC');
    const sprint = mag > 0.92 && mz < -0.6 && this.ads < 0.2 && !this.crouching;
    const speed = sprint ? 6.2 : this.crouching ? 2.0 : this.ads > 0.5 ? 2.4 : 3.8;
    const s = Math.sin(p.yaw), c = Math.cos(p.yaw);
    const wx = (mx * c + mz * s) * speed, wz = (-mx * s + mz * c) * speed;
    p.vel.x += (wx - p.vel.x) * clamp(dt * 10, 0, 1); p.vel.z += (wz - p.vel.z) * clamp(dt * 10, 0, 1);
    p.pos.x += p.vel.x * dt; p.pos.z += p.vel.z * dt;
    this.collide(p.pos);
    p.crouch += ((this.crouching ? 1 : 0) - p.crouch) * clamp(dt * 8, 0, 1);
    const moving = Math.hypot(p.vel.x, p.vel.z);
    this.bob += moving * dt * (sprint ? 1.6 : 1.9);
    // aim
    const wantAds = B.ads.down || inp.key('KeyQ') || (this.adsToggle && !S.holdAim);
    if (B.ads.pressed && !S.holdAim) this.adsToggle = !this.adsToggle;
    const adsOn = S.holdAim ? (B.ads.down || inp.key('KeyQ')) : (this.adsToggle || inp.key('KeyQ'));
    this.ads += ((adsOn && this.reloadT <= 0 && !sprint ? 1 : 0) - this.ads) * clamp(dt * 12, 0, 1);
    // reload
    if ((B.reload.pressed || inp.key('KeyR')) && p.ammo < 30 && p.reserve > 0 && this.reloadT <= 0) this.startReload();
    if (this.reloadT > 0) {
      const ph = 1 - this.reloadT / 2.2;
      if (this.reloadStage === 0 && ph > 0.12) { this.reloadStage = 1; this.audio.mag(true); }
      if (this.reloadStage === 1 && ph > 0.62) { this.reloadStage = 2; this.audio.mag(false); }
      if (this.reloadStage === 2 && ph > 0.84) { this.reloadStage = 3; this.audio.click(); }
    }
    if (this.reloadT > 0) { this.reloadT -= dt; if (this.reloadT <= 0) { const take = Math.min(30 - p.ammo, p.reserve); p.ammo += take; p.reserve -= take; } }
    // fire
    this.fireT -= dt;
    const firing = B.fire.down || B.fire2.down || inp.key('Space');
    if (firing && this.fireT <= 0 && this.reloadT <= 0 && !sprint) {
      if (p.ammo > 0) {
        this.fireT = 0.092; p.ammo--;
        const spread = (this.ads > 0.5 ? 0.0025 : 0.022) + moving * 0.004 + this.recoil * 0.25 + this.supp * 0.008;
        const dir = new THREE.Vector3(gauss() * spread, gauss() * spread, -1).normalize().applyQuaternion(this.camera.quaternion);
        const o = this.camera.getWorldPosition(new THREE.Vector3());
        this.shoot(p, o, dir, 34, (this.shotN = (this.shotN || 0) + 1) % 3 === 0);
        this.recoil += 0.035; this.recoilYaw += (Math.random() - 0.5) * 0.01;
        this.audio.myRifle(); this.flash = 0.05;
        const mz2 = this.viewRifle.userData.muzzle.getWorldPosition(new THREE.Vector3()); this.fx.muzzle(mz2, 0.3, dir, false);
        if (p.ammo === 0 && p.reserve > 0) this.startReload();
      } else if (this.fireT <= 0) { this.audio.click(); this.fireT = 0.3; if (p.reserve > 0) this.startReload(); }
    }
    // grenade
    if ((B.nade.pressed || (inp.key('KeyG') && !this._kg)) && p.nades > 0) {
      p.nades--; const dir = new THREE.Vector3(0, 0.25, -1).normalize().applyQuaternion(this.camera.quaternion);
      this.throwNade(this.camera.getWorldPosition(new THREE.Vector3()), dir, p); this.game.ui.message('Grenade out!', 1);
    }
    this._kg = inp.key('KeyG');
    // recoil recovery
    p.pitch += this.recoil * dt * 14 * 0.5; this.recoil *= Math.exp(-dt * 9);
    p.yaw += this.recoilYaw; this.recoilYaw *= 0.6;
    // health regen (slow, after 6 s without damage)
    this.hurtT += dt; if (this.hurtT > 6 && p.hp < 100) p.hp = Math.min(100, p.hp + dt * 6);
    if (B.pause.pressed) this.game.pause();
  }
  startReload() { if (this.reloadT > 0) return; this.reloadT = 2.2; this.reloadStage = 0; }

  updateCamera(dt) {
    const p = this.player, cam = this.camera;
    this.supp = Math.max(0, this.supp - dt * 0.28);
    const eyeH = p.dead ? 0.35 : p.downed ? 0.45 : 1.62 - p.crouch * 0.55;
    const bobY = Math.sin(this.bob * 2) * 0.035 * (1 - this.ads * 0.8), bobX = Math.cos(this.bob) * 0.025 * (1 - this.ads * 0.8);
    // shake from blasts + suppression tremor, breathing sway
    const sh = this.fx.shake * 0.05 + this.supp * 0.006, tt = this.time;
    const swayX = Math.sin(tt * 1.1) * 0.0025 * (1 + this.supp * 3) * (this.ads > 0.5 ? 0.6 : 1), swayY = Math.sin(tt * 1.7) * 0.002 * (1 + this.supp * 3);
    cam.position.set(p.pos.x + (Math.random() - 0.5) * sh, p.pos.y + eyeH + bobY + (Math.random() - 0.5) * sh, p.pos.z);
    cam.rotation.set(p.pitch + swayY + (Math.random() - 0.5) * sh * 0.5, p.yaw + swayX + (Math.random() - 0.5) * sh * 0.5, p.dead ? 0.6 : p.downed ? 0.35 + Math.sin(this.time * 0.8) * 0.05 : 0, 'YXZ');
    cam.fov = 72 - this.ads * 30; cam.updateProjectionMatrix();
    // weapon: hip ↔ sights, recoil, reload choreography
    const R = this.viewRifle, ads = this.ads, sy = R.userData.sightY * 0.85;
    let rx = this.recoil * 2, rz = 0, dy = 0, mz = -0.09, my = -0.06;
    if (this.reloadT > 0) {
      const ph = 1 - this.reloadT / 2.2, inn = Math.min(1, ph / 0.15), out = Math.min(1, Math.max(0, (1 - ph) / 0.12)), k = Math.min(inn, out);
      rz = 0.55 * k; rx += -0.25 * k; dy = -0.06 * k;
      if (ph > 0.1 && ph < 0.62) my = -0.06 - Math.min(1, (ph - 0.1) / 0.12) * 0.35; // old mag out / new mag coming
      if (ph >= 0.45 && ph < 0.62) my = -0.41 + ((ph - 0.45) / 0.17) * 0.35;
    }
    R.position.set(0.19 * (1 - ads) + bobX + swayX * 2, -0.19 * (1 - ads) - sy * ads + dy, -0.38 + ads * 0.02 + this.recoil * 0.35);
    R.rotation.set(rx, 0.05 * (1 - ads), rz);
    R.userData.mag.position.set(0, my, mz);
    R.visible = !p.dead && !p.downed;
    // shadow camera follows the player
    const L = this.lights.sun; L.position.copy(p.pos).addScaledVector(this.sunDir, 150); L.target.position.copy(p.pos);
    this.fx.setScale(innerHeight, cam.fov);
    this.audio.setListener(cam.position, cam.getWorldDirection(_v));
  }

  // ======================= AI =======================
  coverGood(c, threat) { if (!c || !threat) return false; const e = threat.eye(_v); return !this.los(new THREE.Vector3(c.p.x, c.p.y + 0.9, c.p.z), e); }
  // forward: prefer cover that gets closer to the threat; anchor: stay within 16 m of it
  findCover(u, threat, forward = false, anchor = null) {
    let best = null, bs = 1e9;
    const te = threat.eye(new THREE.Vector3()), myD = u.pos.distanceTo(threat.pos);
    for (const c of this.coverPts) {
      if (c.taken && c.taken !== u && !c.taken.dead && !c.taken.downed) continue;
      const d = c.p.distanceTo(u.pos); if (d > (forward ? 30 : 22)) continue;
      const dt = c.p.distanceTo(threat.pos); if (dt < 8) continue;
      if (forward && dt > myD - 5) continue;
      if (anchor && c.p.distanceTo(anchor) > 16) continue;
      if (this.los(new THREE.Vector3(c.p.x, c.p.y + 0.9, c.p.z), te)) continue;
      const score = forward ? d * 0.6 + Math.abs(dt - Math.max(25, myD - 22)) * 0.4 : d + Math.abs(dt - 35) * 0.2;
      if (score < bs) { bs = score; best = c; }
    }
    if (best) { if (u.cover && u.cover !== best) u.cover.taken = null; best.taken = u; u.cover = best; }
    return best;
  }

  update(dt) {
    this.time += dt;
    this.input.update();
    this.playerUpdate(dt);
    for (const u of this.units) squadBrain(this, u, dt);
    for (const m of this.markers) { m.t -= dt; if (active(m.unit)) m.pos.copy(m.unit.pos); }
    this.markers = this.markers.filter(m => m.t > 0 && active(m.unit));
    // remove old bodies
    this.units = this.units.filter(u => { if (u.dead && u.deadT > 25) { this.scene.remove(u.mesh); return false; } return true; });
    // grenades
    for (const n of this.nades) {
      n.t -= dt; n.vel.y -= 9.81 * dt; const prev = n.pos.clone(); n.pos.addScaledVector(n.vel, dt);
      const gy = this.groundY(n.pos.x, n.pos.z);
      if (n.pos.y < gy + 0.07) { n.pos.y = gy + 0.07; n.vel.y = Math.abs(n.vel.y) * 0.3; n.vel.x *= 0.6; n.vel.z *= 0.6; }
      for (const b of this.boxes) if (n.pos.x > b.x0 && n.pos.x < b.x1 && n.pos.z > b.z0 && n.pos.z < b.z1 && n.pos.y < b.y1) { n.pos.copy(prev); n.vel.x *= -0.4; n.vel.z *= -0.4; }
      n.mesh.position.copy(n.pos);
      if (n.t <= 0) { this.explode(n.pos, n.owner); this.scene.remove(n.mesh); }
    }
    this.nades = this.nades.filter(n => n.t > 0);
    // tracers
    for (const s of this.shots) { s.pos.addScaledVector(s.vel, dt); s.life -= dt; }
    this.shots = this.shots.filter(s => s.life > 0);
    this.tracers.sync(this.shots);
    // waves
    const enemies = this.units.filter(u => u.team === 1 && active(u)).length;
    if (enemies === 0) for (const u of this.units) if (u.team === 1 && u.downed) this.kill(u, null);
    if (enemies === 0) { this.waveT += dt; if (this.waveT > 5) { this.waveT = 0; this.nextWave(); } else if (this.waveT < dt * 1.5) this.game.ui.message('AREA CLEAR — next wave soon', 3, 'good'); }
    this.fx.update(dt);
    this.updateCamera(dt);
    this.drawHud(enemies);
  }

  drawHud(enemies) {
    const p = this.player;
    const moving = Math.hypot(p.vel.x, p.vel.z);
    this.hud.set({
      hp: Math.round(p.hp), ammo: p.ammo, reserve: p.reserve, nades: p.nades, reloading: this.reloadT > 0,
      spread: this.ads > 0.5 ? 0 : 14 + moving * 3 + this.recoil * 200, ads: this.ads > 0.5,
      heading: ((-p.yaw * 180 / Math.PI) % 360 + 360) % 360, wave: this.wave, enemies, kills: this.kills,
      crouch: this.crouching, dead: p.dead, supp: this.supp,
      downed: p.downed, bleed: Math.max(0, Math.ceil(p.bleed || 0)), beingRevived: !!(p.downed && p.medic && p.medic.reviving === p),
      revProg: this.playerRevT / 3,
      roster: this.friends.members.filter(u => !u.dead).map(u => ({ name: u.name, state: u.downed ? 'down' : u.order && u.order.type === 'revive' ? 'medic' : 'ok' })),
      order: this.friends.order,
    });
    const blips = [];
    const spotted = new Set(); for (const u of this.units) if (u.team === 0 && !u.dead && u.target && u.seen > 0) spotted.add(u.target);
    for (const u of this.units) {
      if (u.dead) continue;
      if (u.team === 1 && !spotted.has(u) && !this.friends.contacts.has(u) && !(this.los(this.camera.position, u.chest(_v)) && u.pos.distanceTo(p.pos) < 150)) continue;
      blips.push({ dx: u.pos.x - p.pos.x, dz: u.pos.z - p.pos.z, team: u.team });
    }
    this.hud.radar(blips, p.yaw);
    // contact markers over spotted enemies
    const o = [];
    for (const m of this.markers) {
      _v.copy(m.pos).setY(m.pos.y + (m.order ? 0.5 : 1.9)).project(this.camera);
      o.push({ x: (_v.x * 0.5 + 0.5) * innerWidth, y: (-_v.y * 0.5 + 0.5) * innerHeight, behind: _v.z > 1, d: Math.round(m.pos.distanceTo(p.pos)), a: Math.min(1, m.t), order: m.order });
    }
    this.hud.markers(o);
  }

  resize(w, h) { this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.fx.setScale(h, this.camera.fov); }
  dispose() {
    this.audio.silence();
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); });
    this.hud.remove();
  }
}

function turnTo(a, b, k) { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + clamp(d, -k, k); }
