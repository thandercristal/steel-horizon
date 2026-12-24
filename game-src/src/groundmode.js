import { War, endWar } from './war.js';
import { Raid, Team } from './raid.js';
import { Operation } from './op.js';
import { buildCompound, newSeed } from './compound.js';
import * as THREE from 'three';
import { makeSky, addLights } from './world.js';
import { buildVillage } from './village.js';
import { buildValley, PLACES } from './valley.js';
import { COUNTRY } from './country.js';
import { ISRAEL } from './israel.js';
import { makeSoldier } from './models.js';
import { chooseFall } from './falls.js';
import { Supplies } from './supplies.js';
import { Feel } from './feel.js';
import { AirWar, RADIO } from './jets.js';
import { Crew } from './crew.js';
import { Motor, Rally, MINE } from './trucks.js';
import { Ways } from './ways.js';
import { FarWar } from './farwar.js';
import { vehicleDetail } from './vehmodels.js';
import { buildAlps, ALPS } from './alps.js';
import { makeViewGun, poseGun, flashTex } from './viewguns.js';
import { FX, Tracers } from './fx.js';
import { GUNS, CLASSES, ROLES, SQUAD_ROLES } from './weapons.js';
import { Vehicle, VehicleNav } from './vehicles.js';
import { burntMaterial } from './vehmodels.js';
import { Conquest, FarSoldiers } from './conquest.js';
import { Squad, Tactics, aiUpdate as squadBrain, active } from './squadai.js';
const NAMES = ['Noam', 'Itay', 'Yonatan', 'Ori', 'Eitan', 'Amit', 'Roi', 'Omer', 'Guy', 'Daniel'];

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _L = new THREE.Vector3();
const _n = new THREE.Vector3();

// ----- ray helpers -----
function raySphere(o, d, c, r, maxT) {
  const ox = o.x - c.x, oy = o.y - c.y, oz = o.z - c.z;
  const b = ox * d.x + oy * d.y + oz * d.z, cc = ox * ox + oy * oy + oz * oz - r * r, disc = b * b - cc;
  if (disc < 0) return -1; const t = -b - Math.sqrt(disc); return t >= 0 && t <= maxT ? t : -1;
}

const LINES = [[/^Contact front/, 'front'], [/^Contact behind/, 'behind'], [/^Contact left/, 'left'], [/^Contact right/, 'right'], [/Reloading/, 'reload'], [/^Grenade/, 'grenade'], [/^Frag/, 'frag'], [/I'm hit/, 'hit'], [/^Medic/, 'medic'], [/^Man down/, 'down'], [/cover me/, 'cover'], [/going round|^Going/, 'flank'], [/^Moving up/, 'up'], [/^Moving to|^On my way|^Hang on|take that house/, 'onway'], [/[Ss]moke (out|!)|Popping smoke/, 'smoke'], [/^Roger|^Coming back/, 'roger'], [/holding|Staying|windows/, 'hold'], [/^Copy/, 'copy'], [/House clear/, 'clear'], [/^Go, go/, 'go'], [/^Thanks/, 'thanks'], [/^Rocket/, 'rocket'], [/pulling back/, 'back'], [/Stack up/, 'stack']];
// ======================= Soldier (AI or player body) =======================
class Unit {
  constructor(mode, team, ai = true, role = 'rifleman') {
    this.mode = mode; this.team = team; this.ai = ai;
    this.pos = new THREE.Vector3(); this.yaw = 0; this.pitch = 0; this.hp = 100; this.dead = false; this.deadT = 0;
    this.crouch = 0; this.prone = 0; this.stride = 0; this.hide = this.show = 0; this.moveAmt = 0; this.vel = new THREE.Vector3();
    if (ai) { this.mesh = makeSoldier(team === 0 ? 'blue' : mode.setup.type === 'raid' || mode.setup.op ? 'mil' : 'red', role); mode.scene.add(this.mesh); }
    // AI brain
    this.state = 'move'; this.goal = new THREE.Vector3(); this.target = null; this.seen = 0; this.react = 0;
    this.fireT = 0; this.burst = 0; this.burstGap = 0; this.supp = 0; this.thinkT = Math.random() * 0.3;
    this.cover = null; this.coverT = 0; this.skill = 0.5; this.lastSeenPos = new THREE.Vector3(); this.stuckT = 0;
    this.role = role; this.W = ROLES[role] || ROLES.rifleman; this.mag = this.W.mag; this.reloadT = 0; this.rockets = role === 'rocketeer' ? 3 : 0;
  }
  gap(goal) { return this.mode.world.gap(this.pos, goal); }
  eye(out) { return out.set(this.pos.x, this.pos.y + (1.55 - this.crouch * 0.5) * (1 - this.prone) + 0.42 * this.prone, this.pos.z); }
  chest(out) { return out.set(this.pos.x, this.pos.y + (1.2 - this.crouch * 0.45) * (1 - this.prone) + 0.28 * this.prone, this.pos.z); }
  hitParts() { // spheres: [center, radius, damage multiplier]
    const c = this.crouch, p = this.pos;
    if (this.prone > 0.5) { const s = Math.sin(this.yaw), k = Math.cos(this.yaw), q = (d, y, r, m) => [new THREE.Vector3(p.x - s * d, p.y + y, p.z - k * d), r, m]; return [q(0.12, 0.36, 0.14, 3), q(-0.25, 0.22, 0.22, 1), q(-0.75, 0.18, 0.2, 0.7)]; }
    if (this.downed) return [[new THREE.Vector3(p.x, p.y + 0.25, p.z), 0.55, 1]];
    return [
      [new THREE.Vector3(p.x, p.y + 1.62 - c * 0.5, p.z), 0.14, 3.0],
      [new THREE.Vector3(p.x, p.y + 1.3 - c * 0.45, p.z), 0.27, 1],
      [new THREE.Vector3(p.x, p.y + 0.95 - c * 0.38, p.z), 0.25, 0.9],
      [new THREE.Vector3(p.x, p.y + 0.5 - c * 0.25, p.z), 0.22, 0.6],
    ];
  }
  damage(n, from, dir, head = false, part = null, power = 1) {
    if (this.dead || (this.ride && this.ride.heli) || (!this.ai && this.vehicle && this.vehicle.heli)) return;
    if (dir) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); this.hit = { x: dir.x * c - dir.z * s, z: dir.x * s + dir.z * c, part: part || (head ? 'head' : 'chest'), dir: new THREE.Vector3(dir.x, 0, dir.z), power }; } // which way it pushes him, seen from himself
    if (this.downed) { if (n >= 8) this.mode.kill(this, from); return; }
    this.hp -= n; this.supp = Math.min(1, this.supp + 0.5);
    if (from && this.ai && !active(this.target) && from.team !== this.team) { this.target = from; this.seen = 1; this.react = 0.2; if (this.squad) this.squad.report(from, this); }
    if (this.hp <= 0) {
      // wounded instead of killed? (not from headshots or huge blasts)
      const chance = this.ai ? 0.55 : (this.mode.units.some(u => u.team === 0 && active(u)) ? 0.75 : 0);
      if (!head && n < 120 && Math.random() < chance) this.mode.down(this, from);
      else this.mode.kill(this, from);
    } else if (!this.ai) this.mode.onPlayerHurt(dir); else if (this.hit && n > 4) { this.fl = 1; this.burst = 0; this.burstGap = Math.max(this.burstGap, 0.25); if (this.hit.part === 'legs') this.limp = 3; } // it spoils his aim, and a hit in the leg slows him down
  }
}

// light and air per time of day: sky top, horizon/fog, fog near/far, sun direction, sun color, sun power, ambient power
const TIMES = {
  day: { top: 0x3f7fd0, hor: 0xc9d9e6, near: 120, far: 700, sun: [0.5, 0.75, 0.3], col: 0xfff1dc, pow: 2.4, amb: 1.1 },
  sunset: { top: 0x47598f, hor: 0xeeb088, near: 90, far: 620, sun: [-0.8, 0.26, -0.35], col: 0xffb070, pow: 2.5, amb: 0.85 },
  night: { top: 0x04070f, hor: 0x0a111d, near: 25, far: 170, sun: [-0.45, 0.62, 0.5], col: 0xa9c0ee, pow: 0.34, amb: 0.2 },
  fog: { top: 0x9fabb3, hor: 0xb9c1c5, near: 25, far: 230, sun: [0.3, 0.9, 0.2], col: 0xe9eef2, pow: 1.1, amb: 1.5 },
};
const SKILL = { easy: 0.12, normal: 0.38, hard: 0.7 };
export const GROUND_DEFAULT = { type: 'battle', friends: 7, enemies: 12, tickets: 1, skill: 'normal', time: 'day', map: 'town', veh: 1, jets: 1, cls: 'rifleman', cmap: 'valley', cf: 19, ce: 20, ct: 200, rf: 4, rn: 15, job: 'any', place: 'new' };

export class GroundMode {
  constructor(game, setup) {
    this.setup = Object.assign({}, GROUND_DEFAULT, setup);
    this.war = null; if (this.setup.type === 'war') Object.assign(this.setup, { type: 'conquest', war: true, veh: Math.max(1, this.setup.veh), cmap: ['alps', 'country', 'israel'].includes(this.setup.cmap) ? this.setup.cmap : 'valley' });
    if (this.setup.type === 'op') { const S = this.setup; Object.assign(S, { type: 'conquest', op: true, war: true, cmap: S.omap === 'country' ? 'country' : 'israel', time: 'night', veh: 2, jets: 3, cf: S.of ?? 19, ce: S.oe ?? 22, ct: S.oe > 26 ? 75 : 60 }); }
    if (this.setup.type === 'conquest') Object.assign(this.setup, { map: 'town', friends: this.setup.cf, enemies: this.setup.ce });
    const RAID = this.setup.type === 'raid'; if (RAID) { const S = this.setup; Object.assign(S, { time: 'night', veh: 0, jets: 0, map: 'compound', friends: S.rf, enemies: S.rn }); S.seed = S.place !== 'new' && S.seed ? S.seed : newSeed(); game.settings.groundSetup.seed = S.seed; game.saveSettings(); }
    this.game = game; this.audio = game.audio; this.input = game.input; this.time = 0;
    const hq = game.settings.quality === 'high';
    const scene = this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(72, 1, 0.05, 2500);
    const T = TIMES[this.setup.time] || TIMES.day, sunDir = new THREE.Vector3(...T.sun).normalize();
    scene.add(this.sky = makeSky(T.top, T.hor, sunDir));
    scene.fog = new THREE.Fog(T.hor, T.near, T.far);
    this.lights = addLights(scene, sunDir, T.pow, hq ? { size: 2048, range: 70 } : null);
    this.lights.sun.color.set(T.col); this.lights.hemi.intensity = T.amb;
    this.sunDir = sunDir;

    // ----- map: a = the map, c = where on it the fighting happens
    const big = this.setup.map !== 'village', alps = this.setup.type === 'conquest' ? this.setup.cmap === 'alps' : !!ALPS[this.setup.map], a = this.map = RAID ? buildCompound(scene, hq, this.setup.seed) : !big ? buildVillage(scene, hq) : alps ? buildAlps(scene, hq) : buildValley(scene, hq, this.setup.type === 'conquest' && this.setup.cmap === 'country' ? COUNTRY : this.setup.type === 'conquest' && this.setup.cmap === 'israel' ? ISRAEL : undefined);
    this.c = RAID ? { x: 0, z: 0, r: 40 } : !big ? { x: 0, z: 0, r: 105 } : alps ? ALPS[this.setup.map] || ALPS.alpvillage : PLACES[this.setup.map] || PLACES.town; if (a.viewFar) this.camera.far = a.viewFar;
    this.terrain = a.terrain; this.world = a.world; this.coverPts = a.coverPts; this.trees = a.trees; this.half = a.size / 2; this.halfZ = (a.sizeZ || a.size) / 2;
    { const f = a.fogMul && a.fogMul[this.setup.time] || a.fog; scene.fog.near *= f[0]; scene.fog.far *= f[1]; }
    this.tac = new Tactics(this);
    this.treeGrid = new Map();
    for (const t of this.trees) { const k = Math.floor(t.x / 20) + ',' + Math.floor(t.z / 20); if (!this.treeGrid.has(k)) this.treeGrid.set(k, []); this.treeGrid.get(k).push(t); }

    this.fx = new FX(scene); this.fx.setGround((x, z) => this.terrain.height(x, z));
    this.supp = 0; this.sway = 0;
    this.audio.windOn(0.06);
    this.tracers = new Tracers(120, 0xffcf70, 0.03); scene.add(this.tracers.mesh);
    this.shots = []; this.nades = []; this.smokes = []; this.rockets = []; this.vehicles = []; this.vBudget = 1; this.assignT = 0; this.wreckMat = burntMaterial;
    this.units = []; this.squads = []; this.markers = []; this.callT = 0; this.nameI = 0;
    this.vnav = big && this.setup.veh > 0 && this.setup.type !== 'waves' ? new VehicleNav(this) : null;
    this.cq = this.setup.type === 'conquest' ? new Conquest(this) : null; this.far = new FarSoldiers(scene, 64, this.setup.op ? 'mil' : 'red'); this.frame = 0;
    this.friends = RAID ? new Team(this) : new Squad(this, 0, 'Alpha'); this.squads.push(this.friends); this.supplies = new Supplies(this); this.picked = null; this.smokeAt = 0; this.feel = new Feel(); this.air = null; this.crew = new Crew(this);
    this.playerRevT = 0; this.climb = 0; this.enemyLeft = 0; this.over = false;

    // player
    this.player = new Unit(this, 0, false);
    { const m = this; for (const k of ['ammo', 'reserve']) Object.defineProperty(this.player, k, { get() { return m.gun ? m.gun[k] : 0; }, set(v) { if (m.gun) m.gun[k] = v; } }); } // the player's ammo is that of the gun in his hands
    scene.add(this.camera); if (this.vnav) { const w = this.warm = new THREE.Mesh(new THREE.BoxGeometry(0.001, 0.001, 0.001), burntMaterial()); w.position.z = -0.3; w.frustumCulled = false; this.camera.add(w); } // gets the burnt look ready while loading, so the first explosion doesn't stutter
    this.views = {}; this.switchT = 0; this.ownRev = 3; this.equip();
    this.ads = 0; this.recoil = 0; this.recoilYaw = 0; this.fireT = 0; this.reloadT = 0; this.bob = 0;
    this.hurtT = 0; this.regenT = 0; this.respawnT = 0;
    this.wave = 0; this.kills = 0; this.waveT = 0;
    if (big && this.setup.jets > 0 && this.setup.type !== 'waves') { this.air = new AirWar(this); this.supplies.field(); }
    const S = this.setup; this.alphaSize = Math.min(S.friends, 5);
    if (this.cq) { // both armies move out while you choose where to come in
      this.player.dead = true; this.player.pos.copy(this.cq.base[0]); this.player.pos.y = this.terrain.height(this.player.pos.x, this.player.pos.z);
      this.hud = game.ui.groundHud(); game.input.setLayout('ground'); if (this.vnav && this.half > 400) { this.ways = new Ways(this); this.rally = new Rally(this); if (this.setup.veh > 0) this.motor = new Motor(this, this.setup.veh > 1 ? 3 : 2); } if (S.op) { this.spawnVehicles(); this.started = true; new Operation(this).open(); return; } if (S.war) { this.spawnVehicles(); this.started = true; new War(this, S.resume || null).begin(S.resume || null); return; } this.cq.start(); this.spawnVehicles(); this.started = true; this.openMap(true); return;
    }
    if (RAID) { this.hud = game.ui.groundHud(); game.input.setLayout('ground'); this.raid = new Raid(this); this.raid.begin(); this.started = true; return; }
    this.spawnPlayer();
    for (let i = 0; i < this.alphaSize; i++) this.spawnUnit(0, _v.set(this.player.pos.x + (i - 1) * 3, 0, this.player.pos.z + 4), 0.7);
    this.spawnForce(0, S.friends - this.alphaSize);
    this.hud = game.ui.groundHud();
    game.input.setLayout('ground');
    if (S.type === 'battle') {
      this.ticketsLeft = [S.friends * S.tickets, S.enemies * S.tickets]; this.reinT = 6; this.waveStart = 0;
      this.spawnForce(1, S.enemies); this.spawnVehicles();
      game.ui.message(`${S.friends + 1} against ${S.enemies}`, 3.5);
    } else this.nextWave();
    this.started = true;
  }

  // ----- spawning
  // ----- map screen: where to come in after a death, or just a look at the battle
  openMap(spawn = false) {
    if (this.mapUi || !this.cq) return; this.input.setLayout('none');
    this.mapUi = this.game.ui.mapScreen({ map: this.map, front: this.cq.line, view: this.map.sizeZ !== undefined && this.map.sizeZ < this.map.size ? this.cq.view : this.cq.view > 600 ? this.cq.view : this.air && this.cq.view > 300 ? 590 : this.air ? 560 : this.cq.view, spawn, state: () => ({ points: this.cq.points.map(q => ({ id: q.id, name: q.name, x: q.x, z: q.z, r: q.r, owner: q.owner, p: q.p, ok: this.cq.canSpawn(0, q), lock: q.owner !== 0 && !this.cq.open(0, q), fight: q.n[0] > 0 && q.n[1] > 0 })), base: this.cq.base[0], air: this.air && { x: this.map.park, z: this.map.strip.rz }, rally: this.rally && this.rally.at && { x: this.rally.at.x, z: this.rally.at.z, ok: this.rally.ok() }, tickets: this.cq.tickets, wait: Math.max(0, this.respawnT), me: active(this.player) ? { x: this.player.pos.x, z: this.player.pos.z, yaw: this.player.yaw } : null, units: this.blips().map(u => ({ x: u.pos.x, z: u.pos.z, team: u.team, v: u.vehicle })) }),
      cls: { list: CLASSES, get: () => this.setup.cls, set: k => { this.setup.cls = this.game.settings.groundSetup.cls = k; this.game.saveSettings(); } },
      done: id => { if (spawn && this.respawnT > 0) return; this.closeMap(); if (spawn) this.cq.deploy(id === 'air' || id === 'rally' ? id : this.cq.points.find(q => q.id === id) || null); } });
  }
  // the radio: the same map, closer, to place an air strike
  openRadio() {
    if (this.mapUi || !this.air) return; const A = this.air, p = this.player; if (A.radioWait > 0) { this.audio.radio(); this.game.ui.callout(`Viper: Rearming, ready in ${A.radioWait} seconds.`); return; } this.audio.radio(); this.input.setLayout('none');
    this.mapUi = this.game.ui.strikeMap({ map: this.map, front: this.cq && this.cq.line, along: !!this.map.alps, blocked: (k, t, d) => A.blocked(k, t.x, t.z, d), me: () => ({ x: p.pos.x, z: p.pos.z, yaw: p.yaw }), kind: this.lastCall || 'bomb', points: () => this.cq ? this.cq.points : [], units: () => this.blips().map(u => ({ x: u.pos.x, z: u.pos.z, team: u.team, v: u.vehicle })), size: { bomb: [RADIO.bombLen + 26, 34], gun: [RADIO.gunLen + 8, 12] },
      done: r => { this.closeMap(); if (r && !p.dead && !p.downed) { this.lastCall = r.kind; A.request(r.kind, r.x, r.z, r.dx, r.dz); } } }); this.mapUi.radio = true;
  }
  // in the truck: where should it go?
  openRide() {
    if (this.mapUi || !this.motor || !this.motor.mine) return; this.input.setLayout('none'); const p = this.player;
    this.mapUi = this.game.ui.mapScreen({ map: this.map, front: this.cq.line, ride: true, view: this.map.sizeZ < this.map.size ? this.cq.view : this.cq.view > 600 ? this.cq.view : this.cq.view > 300 ? 590 : this.cq.view, state: () => ({ points: this.cq.points.map(q => ({ id: q.id, name: q.name, x: q.x, z: q.z, r: q.r, owner: q.owner, p: q.p, ok: true, lock: q.owner !== 0 && !this.cq.open(0, q), fight: q.n[0] > 0 && q.n[1] > 0 })), base: this.cq.base[0], tickets: this.cq.tickets, wait: 0, me: { x: p.pos.x, z: p.pos.z, yaw: p.yaw }, units: this.blips().map(u => ({ x: u.pos.x, z: u.pos.z, team: u.team, v: u.vehicle })) }), done: to => { this.closeMap(); if (to) this.motor.send(to); } }); this.mapUi.radio = true;
  }
  closeMap() { if (!this.mapUi) return; this.mapUi.remove(); this.mapUi = null; if (!this.game.paused) this.input.setLayout(this.air && this.air.flying ? 'jet' : 'ground'); }
  spawnPlayer(at = null) {
    const p = this.player; if (this.air && this.air.flying) this.air.exit(null); p.chute = 0; p.vehicle = null; p.hp = 100; p.dead = false; p.downed = false; p.crouch = 0; p.bleed = 0; p.reviveT = 0;
    // safest spot on a ring around the village (farthest from living enemies)
    const C = this.c, ring = C.r; let best = new THREE.Vector3(C.x, 0, C.z + ring), bd = -1;
    const enemies = (this.units || []).filter(u => u.team === 1 && !u.dead);
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2, c = new THREE.Vector3(C.x + Math.sin(a) * ring, 0, C.z + Math.cos(a) * ring);
      const d = enemies.length ? Math.min(...enemies.map(u => u.pos.distanceTo(_v.set(c.x, u.pos.y, c.z)))) : (i === 0 ? 1e9 : 0);
      if (d > bd) { bd = d; best = c; }
    }
    if (at) best = at; this.world.place(p.pos.set(best.x, 0, best.z)); p.pos.y = this.terrain.height(p.pos.x, p.pos.z); p.vy = 0; p.vault = null;
    p.yaw = Math.atan2(p.pos.x - C.x, p.pos.z - C.z); p.pitch = 0; // face the village
    if (this.started) { // squad regroups with you
      const friends = this.friends.members.filter(u => !u.dead).length;
      for (let i = friends; i < (this.setup.type === 'waves' ? Math.min(2, this.alphaSize) : 0); i++) this.spawnUnit(0, _v.set(p.pos.x + (i - 0.5) * 4, 0, p.pos.z + 3), 0.7);
      this.friends.order = 'follow';
    }
    this.equip();
  }
  // ----- vehicles
  spawnVehicles() {
    if (!this.vnav) return; const l = this.setup.veh > 1 ? ['humvee', 'apc', 'humvee', 'apc'] : ['humvee', 'apc'];
    for (const t of [0, 1]) l.forEach((k, i) => this.addVehicle(k, t, t === 0 && i < 2, i));
  }
  addVehicle(kind, team, mine, i = 0) {
    const far = kind === 'truck'; let b; if (this.cq) b = this.cq.base[team]; else { const a = team ? Math.PI : 0, r = this.c.r + (team ? 45 : 5); b = new THREE.Vector3(this.c.x + Math.sin(a) * r, 0, this.c.z + Math.cos(a) * r); } if (mine && active(this.player)) b = this.player.pos;
    const p = this.vnav.pos(this.vnav.free(new THREE.Vector3(b.x + (far ? (i - 1) * 14 : i % 2 ? 11 : -9), 0, b.z + (far ? team ? 26 : -26 : i > 1 ? 13 : 3)))), c = this.cq ? this.cq.front(team, p) : this.c, v = new Vehicle(this, kind, team, p, Math.atan2(p.x - c.x, p.z - c.z)); v.mine = mine; v.home = p.clone(); v.homeYaw = v.yaw; this.vehicles.push(v); if (mine && !this.friends.veh) this.friends.veh = v; return v;
  }
  vehicleLost(v) { if (this.friends.veh === v) this.friends.veh = null; if (this.op) this.cq.tickets[v.team] = Math.max(0, this.cq.tickets[v.team] - 3); else if (this.cq) { this.cq.tickets[v.team] = Math.max(0, this.cq.tickets[v.team] - 3); (this.vQueue = this.vQueue || []).push({ kind: v.kind, team: v.team, mine: v.mine, at: this.time + (this.war && v.kind === 'truck' ? 30 : 75) }); } }
  vehiclesUpdate(dt) {
    this.vBudget = 1; if (!this.vehicles.length && !this.vQueue) return; this.crew.tick(dt); if (this.motor) this.motor.update(dt); { const C = this.camera, cd = C.getWorldDirection(_v2), dx = cd.x, dz = cd.z, z = 72 / C.fov; this.vFrame = (this.vFrame || 0) + 1; for (let i = 0; i < this.vehicles.length; i++) { const v = this.vehicles[i], x = v.pos.x - C.position.x, zz = v.pos.z - C.position.z, d2 = x * x + zz * zz; v.lag = (v.lag || 0) + dt; /* one that you cannot see moves in bigger steps */
      const n = v.slung ? 0 : v === this.player.vehicle || d2 < 8100 ? 1 : v.unseen >= 4 || x * dx + zz * dz < 0 ? 4 : d2 > 40000 * z * z ? 2 : 1; if (!n) { v.lag = 0; continue; } if ((this.vFrame + i) % n) continue; v.update(Math.min(v.lag, 0.12)); v.lag = 0; } }
    if ((this.assignT -= dt) <= 0) { // every crew works with one squad
      this.assignT = 3; for (const v of this.vehicles) if (v.dead && v.deadT > 95 && v.pos.distanceTo(this.player.pos) > 25) { v.clear(); v.gone = true; } this.vehicles = this.vehicles.filter(v => !v.gone);
      for (const v of this.vehicles) { if (v.kind === 'truck') continue; if (v.dead || v.mine || v.boss || v.conv) { if (v.sq) { v.sq.veh = null; v.sq = null; } continue; } if (v.sq && v.sq.alive().length && this.squads.includes(v.sq)) { v.sq.veh = v; continue; } let b = null, bd = 1e9; for (const q of this.squads) { if (q.team !== v.team || !q.auto || (q.veh && !q.veh.dead && q.veh !== v) || q.alive().length < 2) continue; const d = q.centroid(new THREE.Vector3()).distanceTo(v.pos) + (q.support ? 80 : 0); if (d < bd) { bd = d; b = q; } } v.sq = b; if (b) b.veh = v; }
      if (this.vQueue) { for (const q of this.vQueue) if (q.at < this.time && this.cq.tickets[q.team] > 0) { q.done = true; const v = this.addVehicle(q.kind, q.team, false, q.kind === 'truck' ? Math.floor(Math.random() * 3) : q.kind === 'apc' ? 1 : 0); v.mine = q.mine; if (q.mine && !this.friends.veh) this.friends.veh = v; if (q.team === 0) this.game.ui.killfeed(`A new ${v.name.toLowerCase()} is on its way`); } this.vQueue = this.vQueue.filter(q => !q.done); }
    }
    this.audio.fires(this.vehicles.filter(v => v.dead && v.heat > 0.05).map(v => ({ id: v, p: v.pos, d: v.pos.distanceTo(this.camera.position), k: v.heat })).filter(e => e.d < 70).sort((a, b) => a.d - b.d).slice(0, 2));
    this.audio.engines(this.vehicles.filter(v => !v.dead).map(v => ({ id: v, p: v.pos, d: v.pos.distanceTo(this.camera.position), k: Math.abs(v.speed) / v.K.max, big: v.kind === 'apc' })).filter(e => e.d < 130).sort((a, b) => a.d - b.d).slice(0, 2));
  }
  nearVehicle(r) { let b = null, bd = r; for (const v of this.vehicles) if (!v.dead && v.team === 0 && v.kind !== 'truck') { const d = v.dist(this.player.pos) - (v.mine ? 4 : 0); if (d < bd) { bd = d; b = v; } } return b; }
  enterVehicle(v, seat = 'gun') { if (v.jet) { this.air.enter(v); return; } if (v.kind === 'truck') { seat = 'ride'; this.rideAsk = 0.8; } const p = this.player; p.vehicle = v; p.seat = seat; v.seats[seat] = p; if (seat === 'gun') p.yaw = v.yaw + v.tYaw; else p.yaw = v.yaw; p.pitch = -0.05; this.adsToggle = false; this.ads = 0; this.reloadT = 0; this.crouching = false; this.audio.click(); }
  leaveVehicle(blown = false) {
    const p = this.player, v = p.vehicle; if (!v) return; v.seats[p.seat] = null; p.vehicle = null; let at = null; for (const [x, z] of [[-1, 0], [1, 0], [0, 1], [-1, 1], [1, 1], [0, -1]]) { const q = v.out(x * (v.K.W / 2 + 0.7), z * (v.K.L / 2 + 0.8)); q.y = this.terrain.height(q.x, q.z); if (this.world.room(q.x, q.z, q.y, 0.35)) { at = q; break; } }
    p.pos.copy(at || v.pos); p.pos.y = this.terrain.height(p.pos.x, p.pos.z); p.vel.set(0, 0, 0); p.vy = 0; p.pitch = clamp(p.pitch, -0.5, 0.5); this.input.layouts.ground.classList.remove('invehicle'); if (blown && !p.dead) p.damage(65, v.by && v.by.team === 1 ? v.by : null, null);
  }
  // you point, the nearest crew drives there at walking pace with you behind it
  orderPush(anew = false) {
    const v = this.nearVehicle(45); if (!v) return; const F = this.friends; if (!anew && v.boss && v.goal) { v.halt(); v.say('Holding here.'); return; }
    const o = this.camera.getWorldPosition(new THREE.Vector3()), d = this.aimDir(), h = this.raycast(o, d, 300, v), t = h.type ? Math.max(8, h.t - 2) : 70, pt = new THREE.Vector3(o.x + d.x * t, 0, o.z + d.z * t); pt.y = this.terrain.height(pt.x, pt.z);
    if (v.sq) { v.sq.veh = null; v.sq = null; } v.push(this.vnav.pos(this.vnav.free(pt)), 'player'); F.veh = v; F.order = 'follow'; F.house = F.breach = null; for (const u of F.alive()) if (u.order && u.order.type !== 'revive') u.order = null;
    v.say(`Moving up ${Math.round(v.pos.distanceTo(pt) / 10) * 10} meters, stay behind us!`); this.markers.push({ unit: null, pos: pt.clone(), t: 3, order: true });
  }
  vehicleSeat(dt) { // sitting in one
    if (this.player.vehicle.heli) { this.op.seat(dt); return; } if (this.player.vehicle.jet) { this.air.seat(dt); return; }
    const p = this.player, v = p.vehicle, inp = this.input, B = inp.gb, S = this.game.settings, U = v.K.gun, ride = p.seat === 'ride'; if (ride && this.rideAsk > 0 && (this.rideAsk -= dt) <= 0 && !v.job.to) this.openRide(); const look = inp.consumeLook(); p.pos.copy(v.pos); p.vel.copy(v.vel); p.crouch = 0; this.supp = Math.min(this.supp, 0.3);
    const gun = p.seat === 'gun', want = gun && (S.holdAim ? B.ads.down : this.adsToggle); if (!ride) { if (B.ads.pressed && !S.holdAim) this.adsToggle = !this.adsToggle; this.ads += ((want ? 1 : 0) - this.ads) * clamp(dt * 12, 0, 1); }
    const sens = 0.0042 * S.sensitivity * (this.ads > 0.5 ? 0.45 : 1); p.yaw -= look.dx * sens; p.pitch = clamp(p.pitch - look.dy * sens, gun ? -0.4 : -0.7, 0.6); if (inp.key('ArrowLeft')) p.yaw += dt * 2; if (inp.key('ArrowRight')) p.yaw -= dt * 2; if (!gun) p.yaw += v.yaw - (this._vy === undefined ? v.yaw : this._vy); this._vy = v.yaw;
    if (ride) { B.nade.pressed = false; this.weapons(dt, Math.min(2.5, Math.abs(v.speed) * 0.3), false, v); } // from the back of the truck with your own gun
    if (gun && (B.fire.down || B.fire2.down || inp.key('Space')) && v.fireT <= 0 && v.reloadT <= 0) { const o = v.eye(new THREE.Vector3()), dir = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(v.tPitch, v.yaw + v.tYaw, 0, 'YXZ')); dir.x += gauss() * 0.0022; dir.y += gauss() * 0.0018; dir.z += gauss() * 0.0022; v.fire(dir.normalize(), U.dmg, p); p.pitch += 0.003 * S.recoil; this.fx.shake = Math.min(0.6, this.fx.shake + 0.12); }
    if (!ride && B.reload.pressed && v.mag < U.mag && v.reloadT <= 0) v.reloadT = U.reload; if (B.seat.pressed && v.job && v.job.conv) { const s = ride ? 'drive' : 'ride'; v.seats[p.seat] = null; this.enterVehicle(v, s); if (s === 'drive') { p.seat = 'drive'; v.seats.ride = null; v.seats.drive = p; this.rideAsk = 0; } this._vy = v.yaw; } else if (B.seat.pressed && ride) this.openRide(); else if (B.seat.pressed) { const s = gun ? 'drive' : 'gun'; v.seats[p.seat] = null; this.enterVehicle(v, s); this._vy = v.yaw; } if (B.enter.pressed || inp.key('KeyE') && !this._ke) this.leaveVehicle(); this._ke = inp.key('KeyE');
    this.hurtT += dt; if (this.hurtT > 6 && p.hp < 100) p.hp = Math.min(100, p.hp + dt * 6); if (B.pause.pressed) this.game.pause();
  }
  // ----- your class and guns
  equip() {
    const C = this.cls = CLASSES[this.setup.cls] || CLASSES.rifleman; this.guns = C.guns.map(k => ({ k, d: GUNS[k], ammo: GUNS[k].mag, reserve: GUNS[k].res })); this.player.nades = C.nades; this.ownRev = this.setup.cls === 'medic' ? 1.2 : 3; this.reloadT = 0; this.switchT = 0; this.show(0);
  }
  show(i) { // take gun i in hand
    this.cur = i; this.gun = this.guns[i]; const k = this.gun.k; if (this.viewRifle) this.camera.remove(this.viewRifle);
    if (!this.views[k]) { this.views[k] = makeViewGun(k); this.views[k].scale.setScalar(0.85); } this.viewRifle = this.views[k]; this.camera.add(this.viewRifle); this.reloadT = 0; this.recoil = 0; this.climb = 0; this.adsToggle = false; this.ads = 0;
  }
  swap() { if (this.switchT > 0) return; this.switchT = 0.5; this.swapped = false; this.reloadT = 0; this.adsToggle = false; this.audio.gear('swap', 0.45); }
  // the role a squad is missing
  roleFor(sq, team) { if (this.setup.type === 'raid') return team === 2 ? 'hostage' : team === 0 ? ['rifleman', 'gunner', 'medic', 'rifleman', 'marksman'][this.friends.members.length % 5] : sq.kit[sq.members.length % sq.kit.length]; if (!sq || sq === this.friends) { const l = ['rifleman', 'gunner', 'medic', 'marksman', 'rocketeer'], have = this.friends.members.filter(u => !u.dead).map(u => u.role); return l.find(r => !have.includes(r)) || 'rifleman'; } sq.kit = sq.kit || SQUAD_ROLES[Math.floor(Math.random() * SQUAD_ROLES.length)]; return sq.kit[sq.members.length % 4]; }
  spawnUnit(team, at, skill, squad) {
    const u = new Unit(this, team, true, this.roleFor(squad || null, team));
    (squad || (team === 0 ? this.friends : null))?.add(u);
    if (team === 0) u.name = NAMES[this.nameI++ % NAMES.length];
    this.world.place(u.pos.set(at.x, 0, at.z)); u.pos.y = this.terrain.height(u.pos.x, u.pos.z); u.skill = skill; u.yaw = Math.atan2(u.pos.x - this.c.x, u.pos.z - this.c.z);
    u.goal.copy(u.pos); this.units.push(u); return u;
  }
  // n soldiers in squads of four, arriving from their side of the map (enemy north, yours south)
  spawnForce(team, n, at = null) {
    if (n <= 0) return;
    const skill = team === 0 ? 0.6 : SKILL[this.setup.skill] + this.wave * 0.04, names = ['Bravo', 'Charlie', 'Delta', 'Echo'];
    for (let s = 0; s * 4 < n; s++) {
      const ang = (team === 0 ? 0 : Math.PI) + (Math.random() - 0.5) * 2, r = this.c.r + (team === 0 ? 15 : 60);
      const bx = at ? at.x : this.c.x + Math.sin(ang) * r, bz = at ? at.z : this.c.z + Math.cos(ang) * r;
      const sq = new Squad(this, team, team === 0 ? names[at ? (this.sqN = (this.sqN || 0) + 1) % 4 : s % 4] : 'Hostile ' + (s + 1), true); this.squads.push(sq);
      sq.anchor.set(this.c.x + (Math.random() - 0.5) * 60, 0, this.c.z + (Math.random() - 0.5) * 60); sq.replanT = 12;
      for (let i = 0; i < Math.min(4, n - s * 4); i++)
        this.spawnUnit(team, _v.set(bx + (Math.random() - 0.5) * 10, 0, bz + (Math.random() - 0.5) * 10), clamp(skill + Math.random() * 0.2, 0, 0.95), sq);
    }
    this.waveStart = this.time;
  }
  // battle mode: feed reinforcements while tickets last, then decide the winner
  battleUpdate(dt) {
    const T = this.ticketsLeft, S = this.setup, p = this.player;
    this.reinT -= dt;
    if (this.reinT <= 0) {
      this.reinT = 4;
      for (const team of [0, 1]) {
        const want = team === 0 ? S.friends : S.enemies, have = this.units.filter(u => u.team === team && !u.dead).length;
        let n = Math.min(want - have, T[team]);
        if (n <= 0 || (n < 4 && n < T[team] && have > want * 0.5)) continue; // come in groups, not one by one
        n = Math.min(n, 8); T[team] -= n;
        if (team === 0) { // refill your own squad first
          let k = Math.min(n, this.alphaSize - this.friends.members.filter(u => !u.dead).length); n -= Math.max(0, k);
          for (; k > 0; k--) this.spawnUnit(0, _v.set(this.c.x + (Math.random() - 0.5) * 24, 0, this.c.z + this.c.r + 15), 0.7);
        }
        this.spawnForce(team, n);
        this.game.ui.killfeed(team === 0 ? 'Friendly reinforcements arrived' : 'Enemy reinforcements spotted');
      }
      this.squads = this.squads.filter(q => q === this.friends || q.members.some(u => !u.dead));
      this.friends.members = this.friends.members.filter(u => !u.dead);
    }
    if (this.enemyLeft === 0 && T[1] <= 0) this.finish(true);
  }
  finish(won) {
    if (this.over) return;
    if (this.war && !this.op) endWar(); this.closeMap(); this.over = true; this.overT = 2.5; this.won = won;
    this.game.ui.message(won ? 'Victory' : 'Defeat', 3, won ? 'good' : 'bad');
  }
  nextWave() {
    this.wave++; this.waveStart = this.time;
    const n = Math.min(Math.round(this.setup.enemies * (0.5 + this.wave * 0.25)), 30);
    this.game.ui.message(`Wave ${this.wave}, ${n} enemies coming`, 3.5);
    this.spawnForce(1, n);
    // reinforce friendlies
    const alpha = this.friends.members.filter(u => !u.dead).length;
    this.spawnForce(0, this.setup.friends - this.alphaSize - this.units.filter(u => u.team === 0 && !u.dead && u.squad !== this.friends).length);
    for (let i = alpha; i < this.alphaSize; i++) this.spawnUnit(0, _v.set(this.player.pos.x + (Math.random() - 0.5) * 8, 0, this.player.pos.z + 4), 0.7);
    this.squads = this.squads.filter(q => q === this.friends || q.members.some(u => !u.dead));
    this.friends.members = this.friends.members.filter(u => !u.dead);
    const p = this.player; if (!p.dead) { for (const g of this.guns) g.reserve = Math.max(g.reserve, Math.ceil(g.d.res * 0.7)); p.nades = Math.max(p.nades, 2); }
  }

  // ----- world queries
  groundY(x, z) { return this.terrain.height(x, z); }
  // first obstacle hit along a ray: returns {t, type, unit, part}
  raycast(o, d, maxT, ignore) {
    let best = { t: maxT, type: null };
    { const t = this.world.ray(o, d, maxT); if (t >= 0) best = { t, type: 'wall', box: this.world.hitBox }; }
    // trees (vertical cylinders, coarse)
    const TK = this.map.trunks, steps = TK ? -1 : Math.ceil(maxT / 20); if (TK) { const t = TK.ray(o, d, best.t); if (t >= 0 && t < best.t) best = { t, type: 'wall', tree: TK.hit }; }
    for (let s = 0; s <= steps; s++) {
      const x = o.x + d.x * s * 20, z = o.z + d.z * s * 20;
      const list = this.treeGrid.get(Math.floor(x / 20) + ',' + Math.floor(z / 20)); if (!list) continue;
      for (const tr of list) { const t = raySphere(o, d, _v3.set(tr.x, this.groundY(tr.x, tr.z) + 1.2, tr.z), tr.r + 0.1, best.t); if (t >= 0 && t < best.t) best = { t, type: 'wall', tree: tr }; }
    }
    const all = this.player.dead ? this.units : this.units.concat([this.player]);
    for (const u of all) {
      if (u === ignore || u.dead || u.vehicle || (this.spare && u.team === 0)) continue; // your own rounds pass your men by, unless you want it otherwise
      const mx = o.x + d.x * best.t / 2, mz = o.z + d.z * best.t / 2;
      if (Math.abs(u.pos.x - mx) > Math.abs(d.x) * best.t / 2 + 2 || Math.abs(u.pos.z - mz) > Math.abs(d.z) * best.t / 2 + 2) continue;
      const grow = ignore === this.player && this.game.settings.aimHelp ? Math.min(0.32, u.pos.distanceTo(o) * 0.0021) : 0;
      for (const [c, r, mul] of u.hitParts()) { const t = raySphere(o, d, c, r + (mul < 2 ? grow : grow * 0.25), best.t); if (t >= 0 && t < best.t) best = { t, type: 'unit', unit: u, mul }; }
    }
    for (const v of this.vehicles) { if (v === ignore) continue; const t = v.ray(o, d, best.t); if (t >= 0 && t < best.t) best = { t, type: 'vehicle', unit: v, mul: 1 }; }
    if (this.op) for (const v of this.helis) { if (v === ignore || v.dead) continue; const t = v.ray(o, d, best.t); if (t >= 0 && t < best.t) best = { t, type: 'vehicle', unit: v, mul: 1 }; }
    // terrain march
    for (let t = 0.5; t < best.t; t += 1.5) {
      const y = o.y + d.y * t; if (y < this.groundY(o.x + d.x * t, o.z + d.z * t)) { best = { t, type: 'ground' }; break; }
    }
    return best;
  }
  los(a, b) { const d = _L.copy(b).sub(a), L = d.length(); if (L < 0.7) return true; d.divideScalar(L); return !this.raycastStatic(a, d, L - 0.6); }
  raycastStatic(o, d, maxT) {
    if (this.world.ray(o, d, maxT, true) >= 0) return true; if (this.map.trunks && this.map.trunks.ray(o, d, maxT, true) >= 0) return true;
    if (!this.seeSmoke) for (const s of this.smokes) { const k = clamp((s.pos.x - o.x) * d.x + (s.pos.y + 1.4 - o.y) * d.y + (s.pos.z - o.z) * d.z, 0, maxT), x = o.x + d.x * k - s.pos.x, y = o.y + d.y * k - s.pos.y - 1.4, z = o.z + d.z * k - s.pos.z; if (x * x + y * y + z * z < s.r * s.r) return true; } // smoke screens hide people, bullets still go through
    for (const v of this.vehicles) { const ex = o.x + d.x * (maxT + 0.6) - v.pos.x, ez = o.z + d.z * (maxT + 0.6) - v.pos.z, sx = o.x - v.pos.x, sz = o.z - v.pos.z; if (ex * ex + ez * ez < 1.2 || (sx * sx + sz * sz < 0.5 && o.y > v.pos.y + v.K.H)) continue; if (v.ray(o, d, maxT) >= 0) return true; } // a vehicle hides whoever is behind it
    const V = this.map.veg; let leaves = 0;
    for (let t = 2; t < maxT; t += 3) {
      const x = o.x + d.x * t, z = o.z + d.z * t, up = o.y + d.y * t - this.groundY(x, z); if (up < 0.2) return true;
      if (V && up < 7 && V.g[Math.floor((z + this.halfZ) / V.c) * V.n + Math.floor((x + this.half) / V.c)] && (leaves += 3) > (this.map.trunks ? 60 : 42)) return true; // woods hide people
    }
    return false;
  }
  collide(pos, r = 0.35) {
    this.world.collide(pos, r);
    const list = this.treeGrid.get(Math.floor(pos.x / 20) + ',' + Math.floor(pos.z / 20));
    if (list) for (const t of list) { const dx = pos.x - t.x, dz = pos.z - t.z, d = Math.hypot(dx, dz), m = t.r + r; if (d < m && d > 1e-4) { pos.x = t.x + dx / d * m; pos.z = t.z + dz / d * m; } }
    for (const v of this.vehicles) if ((v.pos.x - pos.x) ** 2 + (v.pos.z - pos.z) ** 2 < 30) v.shove(pos, r);
    if (this.op) this.op.shove(pos, r); this.supplies.shove(pos, r); if (this.air) this.air.shove(pos, r); const m = this.half > 400 ? 35 : 5, e = this.half - m, ez = this.halfZ - m; pos.x = clamp(pos.x, -e, e); pos.z = clamp(pos.z, -ez, ez); if (this.map.river) this.map.river(pos, r);
    pos.y = this.world.surface(pos.x, pos.z, pos.y);
  }

  // ----- shooting (hitscan + visual tracer)
  // src: the vehicle whose gun this is
  shoot(shooter, origin, dir, dmg, tracer, src = null) {
    this.spare = shooter === this.player && !this.game.settings.ff; const hit = this.raycast(origin, dir, 400, src || shooter); this.spare = false; if (shooter === this.player) this.shotAt = this.time; shooter.shotT = this.time;
    const end = _v.copy(origin).addScaledVector(dir, hit.t);
    if (tracer) this.shots.push({ pos: origin.clone().addScaledVector(dir, 2), vel: dir.clone().multiplyScalar(420), life: hit.t / 420, tracer: true, len: src ? 8 : 3 });
    if (hit.type === 'unit') {
      const u = hit.unit;
      if (!(shooter.ai && (u.team === shooter.team || u.host))) u.damage(dmg * hit.mul, shooter, dir, hit.mul > 2, hit.mul > 2 ? 'head' : hit.mul < 0.8 ? 'legs' : hit.mul < 1 ? 'belly' : 'chest');
      if (end.distanceToSquared(this.camera.position) < 22500) this.fx.blood(end, dir); this.audio.impact(end, 'unit');
      if (shooter === this.player) { this.audio.hit(); this.game.ui.hitmark(hit.mul > 2); }
    } else if (hit.type === 'vehicle') { const v = hit.unit; if (v.team !== shooter.team) { v.damage(src ? src.K.gun.veh : dmg, shooter, dir, false, !!src); if (shooter === this.player && (src || v.K.small)) this.game.ui.hitmark(false); } this.bulletHit(end, dir, hit, false);
    } else if (hit.type) this.bulletHit(end, dir, hit, true);
    if (src && src.K.gun.splash && hit.type) { this.fx.explosion(end, 0.13, null, { ground: true, cam: this.camera.position }); this.audio.explosion(end, 0.25); const R = src.K.gun.splash; for (const u of this.units.concat([this.player])) if (!u.dead && !u.vehicle && u.team !== shooter.team && u !== hit.unit) { const d = u.pos.distanceTo(end); if (d < R) u.damage(Math.round((u.ai ? 60 : 22) * (1 - d / R)), shooter, dir); } }
    // everyone nearby hears the shot: enemies of the shooter turn toward it
    if (this.raid) this.raid.shot(shooter, origin, end, hit); else for (const u of this.units) {
      if (!active(u) || u.team === shooter.team || !u.squad || u.squad.contacts.has(shooter)) continue;
      const d = u.pos.distanceTo(origin);
      if (d < 140 && Math.random() < 0.5) { // heard it: a rough position goes on the squad's picture
        const c = { unit: shooter, pos: new THREE.Vector3(origin.x + (Math.random() - 0.5) * d * 0.15, origin.y, origin.z + (Math.random() - 0.5) * d * 0.15), t: this.time, first: this.time, eye: new THREE.Vector3(origin.x, origin.y, origin.z) }; u.squad.alarm = this.time;
        u.squad.contacts.set(shooter, c);
      }
    }
    // near-miss suppression / whiz
    const all = this.units.concat([this.player]);
    for (const u of all) {
      if (u === shooter || u.dead || u.team === shooter.team) continue;
      const e = u.eye(_v2), t = clamp(_v3.copy(e).sub(origin).dot(dir), 0, hit.t);
      if (_v3.copy(origin).addScaledVector(dir, t).distanceTo(e) < 2.2) {
        u.supp = Math.min(1, u.supp + (u.ai ? (shooter.ai ? shooter.W.supp : this.gun.k === 'mg' ? 0.24 : 0.14) : 0.25));
        if (u === this.player) {
          const miss = _v3.copy(origin).addScaledVector(dir, t);
          this.audio.crack(this.audio.where(miss).pan, miss.distanceTo(e)); this.supp = Math.min(1, this.supp + 0.22);
        }
        if (u.ai && !active(u.target) && u.squad && active(shooter)) u.squad.report(shooter, u);
      }
    }
  }

  // what a bullet does where it strikes: dust, chips, sparks, a hole, and the sound, by what it hit
  bulletHit(p, dir, hit, hole) {
    const c = this.camera.position, d2 = p.distanceToSquared(c); if (d2 > 48400) return; const n = _n.set(0, 1, 0); let mat;
    if (hit.type === 'vehicle') { mat = 'metal'; n.copy(dir).negate(); n.y += 0.3; n.normalize(); } else if (hit.tree) { mat = 'bark'; n.set(p.x - hit.tree.x, 0.1, p.z - hit.tree.z).normalize(); }
    else if (hit.box) { const b = hit.box; mat = b.m || 'plaster'; let m = 1e9; for (const [v, x, y, z] of [[p.x - b.x0, -1, 0, 0], [b.x1 - p.x, 1, 0, 0], [p.z - b.z0, 0, 0, -1], [b.z1 - p.z, 0, 0, 1], [b.y1 - p.y, 0, 1, 0], [p.y - b.y0, 0, -1, 0]]) if (Math.abs(v) < m) { m = Math.abs(v); n.set(x, y, z); } }
    else mat = this.map.ground ? this.map.ground(p.x, p.z) : 'grass';
    this.fx.impact(p, n, dir, mat, Math.sqrt(d2)); if (hole && d2 < 3600 && mat !== 'leaf' && hit.type === 'wall') this.fx.hole(p, n, mat); this.audio.impact(p, mat);
  }
  throwNade(from, dir, owner, vel = null, t = 3.0) {
    const n = { pos: from.clone(), vel: vel || dir.clone().multiplyScalar(17).add(new THREE.Vector3(0, 4, 0)), t, owner };
    n.mesh = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshLambertMaterial({ color: 0x3b4a2c })); this.scene.add(n.mesh);
    this.nades.push(n); return n;
  }
  // a smoke grenade that lands at `to`
  throwSmoke(u, to) { const f = u.eye(new THREE.Vector3()), k = 1.5, v = new THREE.Vector3((to.x - f.x) / k, (this.groundY(to.x, to.z) - f.y) / k + 9.81 * k / 2, (to.z - f.z) / k); this.throwNade(f, v, u, v, 2.1).smoke = true; }
  // a rocket: flies almost straight, bursts on the first thing it meets
  fireRocket(owner, from, dir) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.4, 8).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x6b6248 })); m.position.copy(from); m.lookAt(from.clone().sub(dir)); this.scene.add(m); this.rockets.push({ pos: from.clone(), vel: dir.clone().multiplyScalar(82), t: 0, owner, m, e: 0 }); this.audio.launchAt(from, owner === this.player); this.fx.muzzle(from, 0.9, dir);
  }
  // where the crosshair belongs on the screen, from its middle: over what the gun points at
  crossAt() { if (!this.feel.on) return null; const v = _v.set(0, 0, -1).applyQuaternion(this.feel.rel), t = innerHeight / 2 / Math.tan(this.camera.fov * Math.PI / 360); return [v.x / -v.z * t, -v.y / -v.z * t]; }
  // where your shot goes: straight from your eye through the red dot (or the front sight), wherever the gun has swayed to. From the hip and through the scope it is the middle of the screen
  aimDir(out = new THREE.Vector3()) {
    const c = this.camera, R = this.viewRifle, D = R && R.userData; c.getWorldDirection(out); if (this.feel.on && !(this.gun.d.scope && this.ads > 0.8)) out.set(0, 0, -1).applyQuaternion(this.feel.aim); if (!D || !D.aim || this.ads < 0.6 || this.gun.d.scope || this.player.vehicle) return out; const k = clamp((this.ads - 0.6) / 0.35, 0, 1); D.aim.getWorldPosition(_n).sub(c.getWorldPosition(_L)).normalize(); return out.lerp(_n, k).normalize();
  }
  // where a rocket fired right now would hit
  rocketHit() {
    const o = this.camera.getWorldPosition(new THREE.Vector3()), v = this.aimDir().multiplyScalar(82); o.addScaledVector(v, 0.6 / 82); const at = t => new THREE.Vector3(o.x + v.x * t, o.y + v.y * t - 1.1 * t * t, o.z + v.z * t); let a = o;
    for (let t = 0.1; t <= 5; t += 0.1) { const b = at(t), d = _L.copy(b).sub(a).clone(), L = d.length(); d.divideScalar(L); const h = this.raycast(a, d, L, this.player); if (h.type) return { pos: a.clone().addScaledVector(d, h.t), type: h.type, unit: h.unit }; a = b; } return null;
  }
  rocketMark() {
    const p = this.player, on = !p.vehicle && this.gun.d.rocket && this.switchT <= 0 && !p.dead && !p.downed && !this.over, h = on ? this.rocketHit() : null;
    if (!this.blastRing) { const g = new THREE.RingGeometry(3.85, 4.4, 40); g.rotateX(-Math.PI / 2); this.blastRing = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xf6b91a, transparent: true, opacity: 0.6, depthWrite: false, depthTest: false, side: THREE.DoubleSide, fog: false })); this.blastRing.renderOrder = 6; this.blastRing.frustumCulled = false; this.scene.add(this.blastRing); }
    const R = this.blastRing; R.visible = !!h && h.type !== 'wall'; if (h) { const e = 2, x = h.pos.x, z = h.pos.z; R.position.set(x, this.groundY(x, z) + 0.2, z); const n = _v.set(this.groundY(x - e, z) - this.groundY(x + e, z), 2 * e, this.groundY(x, z - e) - this.groundY(x, z + e)).normalize(); R.quaternion.setFromUnitVectors(_v2.set(0, 1, 0), n); }
    if (!h) { this.hud.impact(null); return; } _v.copy(h.pos).project(this.camera); this.hud.impact({ x: (_v.x * 0.5 + 0.5) * innerWidth, y: (-_v.y * 0.5 + 0.5) * innerHeight, d: Math.round(h.pos.distanceTo(p.pos)), foe: h.unit && h.unit.team === 1, near: h.pos.distanceTo(p.pos) < 9 });
  }
  rocketUpdate(dt) {
    for (const r of this.rockets) { r.t += dt; r.vel.y -= 2.2 * dt; const L = r.vel.length() * dt, d = _L.copy(r.vel).normalize().clone(), h = this.raycast(r.pos, d, L, r.owner); r.pos.addScaledVector(d, h.t); r.m.position.copy(r.pos); if ((r.e -= dt) <= 0) { r.e = 0.02; this.fx.trailSmoke(r.pos, 0.35, 0.5, 0.8); this.fx.trailFire(r.pos, 0.5); }
      if (h.type || r.t > 5) { r.dead = true; this.scene.remove(r.m); if (h.type) this.explode(r.pos.addScaledVector(d, -0.25), r.owner, 1.5); } }
    this.rockets = this.rockets.filter(r => !r.dead);
  }
  explode(p, owner, power = 1) {
    this.seeSmoke = true;
    this.fx.explosion(p, 0.45 * Math.sqrt(power), null, { ground: true, cam: this.camera.position });
    this.audio.explosion(p, 0.7 * Math.sqrt(power));
    const dc = p.distanceTo(this.camera.position); { const R = 16 + 10 * power; if (dc < R) this.feel.blast(this.player, _v.copy(this.camera.position).sub(p).normalize(), (1 - dc / R) * (0.7 + power * 0.4)); } if (dc < 25) this.supp = Math.min(1, this.supp + (25 - dc) / 15);
    for (const v of this.op ? this.vehicles.concat(this.helis) : this.vehicles) if (!v.dead && !(owner && owner.team === v.team && owner !== this.player)) { const d = v.dist(p); if (d < 3.5) v.damage(power > 1 ? 520 * (1 - d / 5) : 75 * (1 - d / 3.5), owner, null, false, true); }
    for (const u of this.units.concat([this.player])) {
      if (u.dead || u.vehicle || (owner === this.player && u.team === 0 && u !== owner && !this.game.settings.ff)) continue;
      const d = (u.downed ? _v.copy(u.pos).setY(u.pos.y + 0.3) : u.chest(_v)).distanceTo(p);
      if (d < 9 && this.los(_v2.copy(p).setY(p.y + 0.4), u.chest(_v3))) u.damage(Math.round(160 * power * (1 - d / 9) ** 1.3), owner, _v.copy(u.pos).sub(p).normalize(), false, 'blast', power * (1.15 - d / 9));
      else if (d < 20) u.supp = 1;
    }
    this.seeSmoke = false;
  }

  kill(u, by) {
    if (u.dead) return; if (by) this.lastHit = this.time;
    if (this.cq) this.cq.onDeath(u); const wasDown = u.downed; u.dead = true; u.downed = false; u.hp = 0;
    if (u.ai) { u.deadT = 0; u.rested = false; if (!wasDown || !u.fall) this.topple(u); }
    this.onDeath(u, by, wasDown);
  }
  // choose how he falls. Explosions throw him
  topple(u) {
    const h = u.hit || { x: 0, z: 1, part: 'chest' }, blast = h.part === 'blast', v = Math.hypot(u.vel.x, u.vel.z); u.fall = u.prone > 0.5 ? { lie: 'face1', kind: 'stiff', T: 0.12 } : chooseFall(h.part, h.x, h.z, v, blast); u.fallT = 0; u.slope = null; u.air = 0; u.rested = false; u.fl = 0; u.rise = 0;
    u.kv = blast ? new THREE.Vector3(h.dir.x * 6 * h.power, 2.5 + 3 * Math.min(1.4, h.power), h.dir.z * 6 * h.power) : v > 2 ? new THREE.Vector3(u.vel.x * 0.75, 0, u.vel.z * 0.75) : null;
  }
  down(u, by) {
    this.lastHit = this.time; if (u.ai) this.topple(u);
    u.downed = true; u.hp = 0; u.bleed = u.ai ? (u.team === 1 ? 22 : 40) : 35; u.reviveT = 0; u.downedBy = by; u.medic = null;
    if (u.order && u.order.type === 'revive' && u.order.target) u.order.target.medic = null;
    u.order = null; u.target = null; if (u.cover) { u.cover.taken = null; u.cover = null; }
    if (u === this.player) { this.game.ui.message('', 0); this.audio.hurt(); this.audio.deafen(0.6); this.crouching = false; this.ads = 0; this.adsToggle = false; return; }
    if (by === this.player && u.team === 1) { this.kills++; u.credited = true; this.game.ui.killfeed('Enemy wounded'); }
    this.callout(u, Math.random() < 0.5 ? "I'm hit! I'm hit!" : 'Medic! I need a medic!');
  }
  revive(pt, by) {
    pt.downed = false; pt.hp = 40; pt.reviveT = 0; pt.medic = null; pt.bleed = 0; if (pt.ai) { pt.rise = 1.1; pt.crouch = 0.6; pt.kv = null; }
    if (pt === this.player) { this.game.ui.message('Back on your feet', 2.5, 'good'); return; }
    if (pt.team === 0 && by === this.player) this.callout(pt, 'Thanks, I owe you one.');
    else if (pt.team === 0) this.callout(by, `${pt.name} is back up!`);
  }
  foesOf(team) {
    const F = this.foes || (this.foes = [null, null]); if (F[team] && this.foesT === this.time) return F[team]; if (this.foesT !== this.time) { F[0] = F[1] = null; this.foesT = this.time; }
    const list = F[team] = this.units.filter(o => o.team !== team && o.team < 2 && active(o) && !(o.ride && o.ride.heli));
    if (team === 1 && active(this.player) && !this.player.vehicle) list.push(this.player);
    for (const v of this.vehicles) if (v.team !== team && !v.dead && !v.slung) list.push(v); if (this.op && team === 1) for (const v of this.helis) if (!v.dead && !v.broken) list.push(v);
    return list;
  }
  bearing(p) {
    const P = this.player, dx = p.x - P.pos.x, dz = p.z - P.pos.z;
    let a = Math.atan2(-dx, -dz) - P.yaw; while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2;
    const deg = a * 180 / Math.PI, d = Math.round(Math.hypot(dx, dz) / 10) * 10;
    const dir = Math.abs(deg) < 25 ? 'front' : Math.abs(deg) > 150 ? 'behind' : deg > 0 ? (deg < 70 ? 'front-left' : 'left') : (deg > -70 ? 'front-right' : 'right');
    return { dir, d: Math.max(10, d) };
  }
  floorAt(p) { return this.world.houseAt(p) ? 'wood' : this.map.ground && this.map.ground(p.x, p.z) === 'road' ? 'road' : 'grass'; }
  // the soldier says it out loud: heard from where he stands when he is near, over the radio when he is one of yours and further off
  shout(u, key) {
    if (!u || u.vehicle || u.dead) return; if (u.vo === undefined) u.vo = Math.floor(Math.random() * 1000); const d = u.pos.distanceTo(this.camera.position), mine = u.squad === this.friends; if (key === 'reload' && Math.random() < 0.4) key = 'mag'; if (d < (mine ? 45 : 70)) this.audio.say(u.team, u.vo, key, u.eye(new THREE.Vector3())); else if (mine) { this.audio.radio(); this.audio.say(0, u.vo, key, null); }
  }
  callout(u, text) {
    if (!u) return; for (const [r, k] of LINES) if (r.test(text)) { this.shout(u, k); break; } if (u.squad !== this.friends) return;
    this.game.ui.callout((u.name || 'Squad') + ': ' + text);
  }
  callContact(by, enemy) {
    if (this.time - this.callT < 2.5) return;
    this.callT = this.time;
    const b = this.bearing(enemy.pos); if (this.raid && this.raid.quiet(enemy)) { this.callout(by, `One ${b.dir}, ${b.d} meters. He hasn't seen us.`); return; }
    const n = [...this.friends.contacts.values()].filter(c => this.time - c.t < 3).length;
    this.callout(by, `Contact ${b.dir}, ${b.d} meters${n > 1 ? `, ${n} hostiles` : ''}!`);
  }
  onDeath(u, by, wasDown) {
    if (u === this.player) { this.game.ui.message(wasDown ? 'Bled out' : 'Killed', 3.5, 'bad'); this.respawnT = 4; this.audio.hurt(); this.audio.deafen(0.8); }
    else {
      if (by === this.player && !u.credited) { if (u.team === 1) this.kills++; this.game.ui.killfeed(u.team === 1 ? 'Enemy killed' : 'Friendly fire!'); }
      else if (u.team === 1 && !wasDown) this.game.ui.killfeed('Squad got one');
      if (u.host) return; if (u.squad === this.friends) this.game.ui.killfeed(`${u.name} was killed`);
      if (u.cover) { u.cover.taken = null; u.cover = null; }
    }
  }
  onPlayerHurt(dir) { this.feel.hurt(this.player, dir); window.buzz && window.buzz(40); this.audio.hurt(); this.supp = Math.min(1, this.supp + 0.35); this.hurtT = 0; this.regenT = 0; if (dir) this.game.ui.damageDir(dir, this.player.yaw); }

  // ======================= player =======================
  playerUpdate(dt) {
    const p = this.player, inp = this.input, S = this.game.settings, B = inp.gb;
    if (p.dead) {
      if (this.over) return;
      if (this.setup.type === 'battle' && this.ticketsLeft[0] <= 0) { // nobody left to send: take over a man still standing
        const left = this.friends.alive().concat(this.units.filter(u => u.team === 0 && active(u) && u.squad !== this.friends));
        if (!left.length) { this.finish(false); return; }
        this.respawnT -= dt; if (this.respawnT > 0) return;
        const u = left[0], at = u.pos.clone(), yaw = u.yaw; if (u.cover) u.cover.taken = null;
        u.dead = true; this.scene.remove(u.mesh); this.units.splice(this.units.indexOf(u), 1); u.squad.members.splice(u.squad.members.indexOf(u), 1);
        this.spawnPlayer(); p.pos.copy(at); p.yaw = yaw; this.game.ui.message('You took over for ' + (u.name || 'a soldier'), 2.5); return;
      }
      if (this.raid) return; if (this.op) { this.op.dead(dt); return; } if (this.cq) { this.respawnT -= dt; if (this.respawnT < 2.6) this.openMap(true); return; }
      this.respawnT -= dt; if (this.respawnT <= 0) { if (this.setup.type === 'battle') this.ticketsLeft[0]--; this.spawnPlayer(); }
      return;
    }
    const L = inp.layouts.ground; if (this.cq && (B.map.pressed || inp.key('KeyM'))) this.openMap(); if (this.air) { if (B.radio.pressed || (inp.key('KeyN') && !this._kn)) this.openRadio(); this._kn = inp.key('KeyN'); const w = this.air.radioWait; B.radio.wait(w); } L.classList.toggle('hasair', !!this.air); L.classList.toggle('raiding', !!this.raid); if (this.op) { L.classList.add('oping'); if ((B.nv.pressed || (inp.key('KeyV') && !this._kv)) && !p.dead) { this.op.setNV(!this.op.nv); this.audio.click(); } this._kv = inp.key('KeyV'); } else L.classList.remove('oping');
    // squad orders
    const F = this.friends, lead = F.alive()[0];
    const one = this.pickSoldier(B); if (one) { /* that order was for one man */ } else {
    if (B.oFollow.pressed) { F.order = 'follow'; F.house = F.breach = null; for (const u of F.alive()) if (u.order && u.order.type !== 'revive') u.order = null; this.callout(lead, 'Roger, on you.'); }
    if (B.oHold.pressed) { F.order = 'hold'; F.anchor.copy(p.pos); F.breach = null; F.house = this.world.houseAt(p.pos); for (const u of F.alive()) if (u.order && u.order.type !== 'revive') u.order = null; this.callout(lead, F.house ? 'Copy, taking the windows.' : 'Copy, holding here.'); }
    if (B.oMove.pressed) {
      const o = this.camera.getWorldPosition(new THREE.Vector3()), d = this.aimDir();
      const hit = this.raycast(o, d, 250, p);
      const H = this.world.houseAt({ x: o.x + d.x * (hit.t + 0.3), z: o.z + d.z * (hit.t + 0.3) }, 0.5), pt = o.addScaledVector(d, Math.min(hit.t, 250) - 1.5);
      F.order = 'move'; F.anchor.set(pt.x, 0, pt.z); F.breach = null; F.house = H; if (H) F.anchor.set(H.mid.x, 0, H.mid.z);
      for (const u of F.alive()) if (u.order && u.order.type !== 'revive') u.order = null;
      const b = this.bearing(pt); this.callout(lead, H ? `Copy, we're taking that house, ${b.d} meters.` : `Moving to position, ${b.d} meters.`);
      this.markers.push({ unit: null, pos: pt.clone(), t: 3, order: true });
    }
    if (B.oFollow.pressed || B.oHold.pressed || B.oMove.pressed) { for (const u of F.members) u.post = null; F.cmd = (F.cmd || 0) + 1; } }
    if (B.oSmoke.pressed || (inp.key('KeyZ') && !this._kz)) this.orderSmoke(); this._kz = inp.key('KeyZ'); B.oSmoke.e.classList.toggle('empty', this.time < this.smokeAt);
    for (const [b, k] of [[B.oFollow, 'follow'], [B.oHold, 'hold'], [B.oMove, 'move']]) b.e.classList.toggle('cur', this.friends.order === k);
    L.classList.toggle('nosquad', this.alphaSize === 0);
    const nv = this.vehicles.length && !p.downed ? this.nearVehicle(45) : null, mt = this.motor && !p.downed && this.motor.mine, tv = mt && mt.job.ph === 'load' && mt.dist(p.pos) < 3.2 ? mt : this.war && !p.downed ? this.war.door(p.pos) : null, trucks = !!this.motor; const own = this.crew.list.length > 0 || trucks; L.classList.toggle('hasveh', !!nv || own); B.push.e.classList.toggle('cur', !!(nv && nv.boss && nv.goal)); if (nv && inp.key('KeyX') && !this._kx) this.orderPush(); if (B.push.pressed) { if (own) this.vmT = this.vmT > this.time ? 0 : this.time + 6; else if (nv) this.orderPush(); } if (inp.vehTap) { const k = inp.vehTap; inp.vehTap = null; this.vmT = 0; if (k === 'truck') this.motor.call(); else if (k === 'heli') { const o = this.camera.position, d = this.aimDir(), h = this.raycast(this.camera.getWorldPosition(new THREE.Vector3()), d, 400, p), t = h.type ? h.t : 250; if (this.op) { const a = new THREE.Vector3(o.x + d.x * t, 0, o.z + d.z * t); a.y = this.terrain.height(a.x, a.z); this.op.petTo(a); this.markers.push({ unit: null, pos: a, t: 3, order: true }); } } else if (k === 'attack') { const h = this.raycast(this.camera.getWorldPosition(new THREE.Vector3()), this.aimDir(), 400, p), o = this.camera.position, d = this.aimDir(), t = h.type ? Math.max(8, h.t - 3) : 160, a = this.vnav.pos(this.vnav.free(new THREE.Vector3(o.x + d.x * t, 0, o.z + d.z * t))); this.crew.set('attack'); this.crew.at = a; for (const v of this.crew.list) v.fp = null; this.markers.push({ unit: null, pos: a.clone().setY(this.terrain.height(a.x, a.z)), t: 3, order: true }); } else if (k === 'push') { if (nv) this.orderPush(true); else { const c = this.crew.list[0]; if (c) c.say('Too far away to push for you. Tell us to follow first.'); } } else this.crew.set(k); } L.classList.toggle('vmenu', own && this.vmT > this.time); inp.vehMenu.classList.toggle('notruck', !trucks); inp.vehMenu.classList.toggle('noheli', !this.op); inp.vehMenu.dataset.cur = nv && nv.boss && nv.goal ? 'push' : this.crew.mode === 'wait' ? 'stay' : this.crew.mode; this._kx = inp.key('KeyX');
    const job = this.raid && !p.downed ? this.raid.use(dt, B) : null; if (this.raid) { L.classList.toggle('canenter', !!job); if (job && B.enter._t !== job) { B.enter._t = job; B.enter.e.firstChild.textContent = job; } }
    const door = this.raid ? null : p.vehicle || (tv && tv.kind === 'truck' && Math.abs(tv.speed) < 1 ? tv : null) || (nv && nv.dist(p.pos) < 2.4 && Math.abs(nv.speed) < 3.5 ? nv : null) || (this.air && !p.downed && !p.chute ? this.air.near(p.pos) : null); if (!this.raid) L.classList.toggle('canenter', !!door); L.classList.toggle('invehicle', !!p.vehicle); L.classList.toggle('riding', !!p.vehicle && p.seat === 'ride'); if (door) { const t = p.vehicle ? 'Get out' : 'Get in'; if (B.enter._t !== t) { B.enter._t = t; B.enter.e.firstChild.textContent = t; } const cv = p.vehicle && p.vehicle.job && p.vehicle.job.conv, s = cv ? (p.seat === 'ride' ? 'Drive' : 'Ride') : p.seat === 'ride' ? 'Where to' : p.seat === 'gun' ? 'Drive' : 'Use the gun'; if (B.seat._t !== s) { B.seat._t = s; B.seat.e.firstChild.textContent = s; } }
    if (this.tun) { if (this.tun.ladder(dt)) { L.classList.remove('canenter', 'hatch'); return; } const t = !p.vehicle && !p.downed && !door ? this.tun.use(dt, B) : null; if (t) { L.classList.add('canenter'); if (B.enter._t !== t) { B.enter._t = t; B.enter.e.firstChild.textContent = t; } if (B.seat._t !== 'Block it') { B.seat._t = 'Block it'; B.seat.e.firstChild.textContent = 'Block it'; } } L.classList.toggle('hatch', !!t && !this.tun.in); }
    if (p.vehicle) { this.vehicleSeat(dt); return; } if (door && (B.enter.pressed || (inp.key('KeyE') && !this._ke))) { this._ke = true; this.enterVehicle(door); return; } this._ke = inp.key('KeyE');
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
      if (this.playerRevT >= this.ownRev) { this.revive(pt, p); this.playerRevT = 0; }
    } else this.playerRevT = 0;
    // look
    const look = inp.consumeLook();
    const G = this.gun.d, sens = 0.0042 * S.sensitivity * (this.ads > 0.5 ? clamp(0.55 * G.fov / 42, 0.17, 0.62) * this.stick() : 1); // slower the further you are zoomed in
    p.yaw -= look.dx * sens; p.pitch -= look.dy * sens * (S.invertLook ? -1 : 1);
    if (inp.key('ArrowLeft')) p.yaw += dt * 2; if (inp.key('ArrowRight')) p.yaw -= dt * 2;
    if (inp.key('ArrowUp')) p.pitch += dt * 1.5; if (inp.key('ArrowDown')) p.pitch -= dt * 1.5;
    if (look.dy > 0) this.climb = Math.max(0, this.climb - look.dy * sens); // pulling down cancels climb, so it doesn't over-correct after
    p.pitch = clamp(p.pitch, -1.35, 1.35);
    // move
    let mx = inp.gStick.x, mz = inp.gStick.y;
    if (inp.key('KeyW')) mz = -1; if (inp.key('KeyS')) mz = 1; if (inp.key('KeyA')) mx = -1; if (inp.key('KeyD')) mx = 1;
    const mag = Math.min(1, Math.hypot(mx, mz));
    if (B.crouch.pressed || (inp.key('KeyC') && !this._kc)) this.crouching = !this.crouching; this._kc = inp.key('KeyC');
    const sprint = this.sprinting = mag > 0.92 && mz < -0.6 && this.ads < 0.2 && !this.crouching;
    const speed = (sprint ? 6.2 : this.crouching ? 2.0 : this.ads > 0.5 ? 2.4 : 3.8) * G.move;
    const s = Math.sin(p.yaw), c = Math.cos(p.yaw);
    const wx = (mx * c + mz * s) * speed, wz = (-mx * s + mz * c) * speed;
    p.vel.x += (wx - p.vel.x) * clamp(dt * 10, 0, 1); p.vel.z += (wz - p.vel.z) * clamp(dt * 10, 0, 1);
    if (p.vault) { // climbing over something low
      const v = p.vault; v.t += dt / (v.T || 0.55); const k = Math.min(1, v.t), e = k * k * (3 - 2 * k);
      p.pos.set(v.a.x + (v.b.x - v.a.x) * e, v.a.y + (v.b.y - v.a.y) * e + Math.sin(k * Math.PI) * v.h, v.a.z + (v.b.z - v.a.z) * e); if (k >= 1) { p.vault = null; p.vy = 0; }
    } else {
      const y0 = p.pos.y, x0 = p.pos.x, z0 = p.pos.z; p.pos.x += p.vel.x * dt; p.pos.z += p.vel.z * dt;
      this.collide(p.pos); const floor = p.pos.y;
      if (floor < y0 - 0.4 || p.vy < 0 || p.chute) { p.vy = (p.vy || 0) - 15 * dt; p.pos.y = Math.max(floor, y0 + p.vy * dt); if (p.pos.y <= floor) p.vy = 0; }
      else p.pos.y = y0 + (floor - y0) * clamp(dt * 16, 0, 1);
      // walking against a low wall or a window for a moment climbs over it
      const got = Math.hypot(p.pos.x - x0, p.pos.z - z0), sp = Math.hypot(wx, wz); this.pushT = mag > 0.6 && got < sp * dt * 0.45 ? (this.pushT || 0) + dt : 0;
      if (this.pushT > 0.16) { const v = this.canVault(p.pos, wx / sp, wz / sp); if (v) { p.vault = v; this.pushT = 0; this.audio.click(); } }
    }
    p.crouch += ((this.crouching ? 1 : 0) - p.crouch) * clamp(dt * 8, 0, 1);
    const moving = Math.hypot(p.vel.x, p.vel.z);
    const b0 = Math.floor(this.bob / Math.PI); this.bob += moving * dt * (sprint ? 1.6 : 1.9); if (Math.floor(this.bob / Math.PI) !== b0 && moving > 1.2 && !p.vault) this.audio.step(null, this.floorAt(p.pos), this.crouching ? 0.035 : sprint ? 0.12 : 0.075);
    this.weapons(dt, moving, sprint);
    // health regen (slow, after 6 s without damage)
    this.hurtT += dt; { const med = this.setup.cls === 'medic'; if (this.hurtT > (med ? 3 : 6) && p.hp < 100) p.hp = Math.min(100, p.hp + dt * (med ? 14 : 6)); }
    if (B.pause.pressed) this.game.pause();
  }
  // the gun in your hands. from: the truck you shoot from, so its own sides are not in the way
  weapons(dt, moving, sprint, from = null) {
    const p = this.player, inp = this.input, B = inp.gb, S = this.game.settings, G = this.gun.d;
    // aim
    const wantAds = B.ads.down || inp.key('KeyQ') || (this.adsToggle && !S.holdAim);
    if (B.ads.pressed && !S.holdAim) this.adsToggle = !this.adsToggle;
    const adsOn = S.holdAim ? (B.ads.down || inp.key('KeyQ')) : (this.adsToggle || inp.key('KeyQ'));
    this.ads += ((adsOn && this.reloadT <= 0 && this.switchT <= 0 && !sprint ? 1 : 0) - this.ads) * clamp(dt * 12, 0, 1);
    // change guns
    if (B.swap.pressed || (inp.key('KeyF') && !this._kf)) this.swap(); this._kf = inp.key('KeyF');
    if (this.switchT > 0) { this.switchT -= dt; if (this.switchT < 0.25 && !this.swapped) { this.swapped = true; const t = this.switchT; this.show(1 - this.cur); this.switchT = t; } }
    // reload
    if ((B.reload.pressed || inp.key('KeyR')) && p.ammo < G.mag && p.reserve > 0 && this.reloadT <= 0 && this.switchT <= 0) this.startReload();
    if (this.reloadT > 0) {
      const ph = 1 - this.reloadT / G.reload;
      const mgun = this.gun.k === 'mg'; if (this.reloadStage === 0 && ph > (mgun ? 0.09 : 0.15)) { this.reloadStage = 1; this.audio.gear(mgun ? 'cover' : 'out'); }
      if (mgun && this.reloadStage < 1.5 && ph > 0.28) { this.reloadStage = 1.5; this.audio.gear('out'); }
      if (this.reloadStage >= 1 && this.reloadStage < 2 && ph > (G.rocket ? 0.7 : 0.585)) { this.reloadStage = 2; this.audio.gear('in', 0.6); }
      if (this.reloadStage === 2 && ph > (mgun ? 0.76 : 0.8)) { this.reloadStage = 3; if (mgun) this.audio.gear('cover', 0.6); else if (this.dry && !G.rocket) this.audio.gear('bolt', 0.6); }
      if (mgun && this.reloadStage === 3 && ph > 0.9) { this.reloadStage = 4; this.audio.gear('bolt', 0.6); }
    }
    if (this.reloadT > 0) { this.reloadT -= dt; if (this.reloadT <= 0) { const take = Math.min(G.mag - p.ammo, p.reserve); p.ammo += take; p.reserve -= take; } }
    // fire
    this.fireT -= dt;
    const firing = B.fire.down || B.fire2.down || inp.key('Space');
    if (firing && this.fireT <= 0 && this.reloadT <= 0 && this.switchT <= 0 && !sprint) {
      if (p.ammo > 0) {
        this.fireT = G.rof; p.ammo--;
        const aim = this.ads > 0.5, brace = G.brace && this.crouching ? 0.45 : 1, spread = ((aim ? G.ads : G.hip) + moving * (aim ? 0.0006 : 0.004) + this.recoil * (aim ? 0.02 : 0.12)) * brace + this.supp * (aim ? 0.003 : 0.008), rk = G.rocket ? 0.12 : 1; // a rocket goes where its marker says
        const dir = this.aimDir(); dir.addScaledVector(_v.set(1, 0, 0).applyQuaternion(this.camera.quaternion), gauss() * spread * rk).addScaledVector(_v.set(0, 1, 0).applyQuaternion(this.camera.quaternion), gauss() * spread * rk).normalize();
        const o = this.camera.getWorldPosition(new THREE.Vector3());
        if (G.rocket) this.fireRocket(p, o.addScaledVector(dir, 0.6), dir); else this.shoot(p, o, dir, G.dmg, G.mag === 10 || (this.shotN = (this.shotN || 0) + 1) % 3 === 0, from);
        this.recoil += 0.035; this.feel.shot(G.kick * S.recoil, this.ads);
        // aim climb: about a third of a degree per shot. Most of it settles back once you let go of the trigger
        const kick = 0.0062 * G.kick * brace * S.recoil * (this.crouching ? 0.75 : 1) * (0.85 + Math.random() * 0.3);
        p.pitch += kick; this.climb += kick * 0.75; this.recoilYaw += (Math.random() - 0.5) * 0.0026 * G.kick * S.recoil;
        if (this.raid && !G.rocket) this.audio.hush(null, G.pitch); else if (!G.rocket) this.audio.myRifle(G.vol, G.pitch); this.flash = 0.032; this.cyc = 1; this.shotSeed = Math.random(); this.kickX = (Math.random() - 0.5) * G.kick;
        const VR = this.viewRifle.userData; if (!G.rocket) { const rt = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion); this.fx.casing(VR.port.getWorldPosition(new THREE.Vector3()), rt, G.scope ? 1.35 : this.gun.k === 'pistol' ? 0.75 : 1); } if (Math.random() < 0.5) { this.fx.c.setRGB(0.66, 0.66, 0.66); this.fx.smoke.emit(VR.muzzle.getWorldPosition(new THREE.Vector3()), dir.clone().multiplyScalar(1.5).setY(0.4), 0.7, 0.06, 0.5, this.fx.c, 0.2, 2, 0.3); }
        if (p.ammo === 0 && p.reserve > 0) this.startReload();
      } else if (this.fireT <= 0) { this.audio.gear('dry', 0.4); this.fireT = 0.3; if (p.reserve > 0) this.startReload(); }
    }
    // grenade
    if ((B.nade.pressed || (inp.key('KeyG') && !this._kg)) && p.nades > 0) {
      p.nades--; const dir = new THREE.Vector3(0, 0.25, -1).normalize().applyQuaternion(this.feel.on ? this.feel.aim : this.camera.quaternion);
      const n = this.throwNade(this.camera.getWorldPosition(new THREE.Vector3()), dir, p); if (this.cls.smoke) { n.smoke = true; n.t = 2.2; }
    }
    this._kg = inp.key('KeyG');
    // recoil recovery
    this.recoil *= Math.exp(-dt * 9);
    if (this.fireT < -0.04 && this.climb > 0) { const back = this.climb * (1 - Math.exp(-dt * 7)); p.pitch -= back; this.climb -= back; }
    p.yaw += this.recoilYaw; this.recoilYaw *= 0.6;
  }
  // tap a name in the list, then an order button: only that man goes, and stays there until you call him back
  pickSoldier(B) {
    const F = this.friends, tap = this.input.takeName(); if (tap) { const u = F.alive().find(q => q.name === tap); this.picked = u && u !== this.picked ? u : null; this.audio.click(); if (this.picked) this.game.ui.killfeed(`${u.name} is listening. Aim, then tap an order`); }
    const u = this.picked; if (!u) return false; if (!active(u) || u.squad !== F) { this.picked = null; return false; } const go = B.oMove.pressed, stay = B.oHold.pressed; if (!go && !stay && !B.oFollow.pressed) return false;
    this.picked = null; if (u.order && u.order.type !== 'revive') u.order = null; if (u.cover) { u.cover.taken = null; u.cover = null; } if (!go && !stay) { u.post = null; this.callout(u, 'Coming back to you.'); return true; }
    let pt = u.pos.clone(), H = this.world.houseAt(u.pos); if (go) { const o = this.camera.getWorldPosition(new THREE.Vector3()), d = this.aimDir(), h = this.raycast(o, d, 250, this.player); H = this.world.houseAt({ x: o.x + d.x * (h.t + 0.3), z: o.z + d.z * (h.t + 0.3) }, 0.5); pt = o.addScaledVector(d, Math.min(h.t, 250) - (h.type === 'wall' ? 1 : 0.2)); if (H) pt.set(H.mid.x, 0, H.mid.z); this.markers.push({ unit: null, pos: pt.clone().setY(this.groundY(pt.x, pt.z)), t: 3, order: true }); }
    u.post = { p: this.world.place(new THREE.Vector3(pt.x, 0, pt.z)), house: H, chk: 0 }; this.callout(u, stay ? 'Staying right here.' : H ? 'I\'ll take that house.' : `On my way, ${this.bearing(pt).d} meters.`); return true;
  }
  // two or three men throw smoke where you look, side by side
  orderSmoke() {
    const F = this.friends, wait = Math.ceil(this.smokeAt - this.time), P = this.player.pos; if (wait > 0) { this.callout(F.alive()[0], `No smoke ready, ${wait} seconds.`); return; } const o = this.camera.getWorldPosition(new THREE.Vector3()), d = this.aimDir(), L = Math.hypot(d.x, d.z) || 1, h = this.raycast(o, d, 60, this.player), t = clamp((h.type ? h.t : 60) * L, 9, 42), at = { x: P.x + d.x / L * t, z: P.z + d.z / L * t };
    const men = F.alive().filter(u => !this.world.houseAt(u.pos) && !(u.order && u.order.type === 'revive')).map(u => [Math.hypot(u.pos.x - at.x, u.pos.z - at.z), u]).filter(e => e[0] < 48).sort((a, b) => a[0] - b[0]).slice(0, 3).map(e => e[1]); if (!men.length) { this.callout(F.alive()[0], 'Nobody is close enough to throw.'); return; }
    this.smokeAt = this.time + 25; men.forEach((u, i) => { const s = (i - (men.length - 1) / 2) * 6.5; u.yaw = Math.atan2(u.pos.x - at.x, u.pos.z - at.z); this.throwSmoke(u, { x: at.x - d.z / L * s, z: at.z + d.x / L * s }); }); this.callout(men[0], 'Smoke out, get ready to move!'); this.markers.push({ unit: null, pos: new THREE.Vector3(at.x, this.groundY(at.x, at.z), at.z), t: 2.5, order: true });
  }
  canVault(p, dx, dz) {
    const W = this.world; let top = 0; if (Math.abs(dx) > Math.abs(dz)) { dz = 0; dx = Math.sign(dx); } else { dx = 0; dz = Math.sign(dz); }
    for (const b of W.near(p.x + dx * 0.6, p.z + dz * 0.6)) { const x = p.x + dx * 0.6, z = p.z + dz * 0.6; if (x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && b.y1 > p.y + 0.5 && b.y0 < p.y + 1) top = Math.max(top, b.y1 - p.y); }
    if (top < 0.5 || top > 1.35) return null;
    const o = new THREE.Vector3(p.x, p.y + top + 0.45, p.z), d = new THREE.Vector3(dx, 0, dz); if (W.ray(o, d, 1.9, true) >= 0) return null; // nothing in the way above it
    for (let k = 1.2; k <= 2.4; k += 0.3) { const x = p.x + dx * k, z = p.z + dz * k, y = W.surface(x, z, p.y + 0.3); if (W.room(x, z, y, 0.34) && Math.abs(y - p.y) < 1.2) return { a: p.clone(), b: new THREE.Vector3(x, y, z), t: 0, h: top * 0.72 }; }
    return null;
  }
  startReload() { if (this.reloadT > 0) return; this.dry = this.gun.ammo <= 0; this.reloadT = this.gun.d.reload; this.reloadStage = 0; }
  // aim help: the view turns a little slower while the sight is close to an enemy you can really see
  stick() {
    if (!this.game.settings.aimHelp) return 1; if ((this.stT = (this.stT || 0) - 1) > 0) return this.stV; this.stT = 4; this.stV = 1; const o = this.camera.position, d = this.aimDir(), lim = Math.tan(this.gun.d.fov * Math.PI / 360) * 0.12;
    for (const u of this.units) if (u.team === 1 && active(u)) { const q = u.chest(new THREE.Vector3()).sub(o), L = q.length(); if (L > 350) continue; q.divideScalar(L); const c = q.dot(d); if (c > 0.9 && Math.sqrt(1 - c * c) < lim + 0.5 / L && this.los(o, u.chest(_v2))) { this.stV = 0.55; break; } } return this.stV;
  }

  updateCamera(dt) {
    const p = this.player, cam = this.camera; if (this.op && this.op.view(dt)) return;
    if (this.air && this.air.flying) { this.air.view(dt); this.feel.update(dt, this, 'off'); const L = this.lights.sun, a = this.air.ac.pos; L.position.copy(a).addScaledVector(this.sunDir, 150); L.target.position.copy(a); this.fx.setScale(innerHeight, cam.fov); this.audio.setListener(cam.position, cam.getWorldDirection(_v)); return; }
    this.supp = Math.max(0, this.supp - dt * 0.28);
    const eyeH = p.dead ? 0.35 : p.downed ? 0.45 : 1.62 - p.crouch * 0.55;
    const bobY = Math.sin(this.bob * 2) * 0.035 * (1 - this.ads * 0.8), bobX = Math.cos(this.bob) * 0.025 * (1 - this.ads * 0.8);
    // shake from blasts + suppression tremor, breathing sway
    const sh = this.fx.shake * 0.05 + this.supp * 0.006, tt = this.time;
    const swayX = Math.sin(tt * 1.1) * 0.0025 * (1 + this.supp * 3) * (this.ads > 0.5 ? 0.6 : 1), swayY = Math.sin(tt * 1.7) * 0.002 * (1 + this.supp * 3);
    cam.position.set(p.pos.x + (Math.random() - 0.5) * sh, p.pos.y + eyeH + bobY + (Math.random() - 0.5) * sh, p.pos.z);
    cam.rotation.set(p.pitch + swayY + (Math.random() - 0.5) * sh * 0.5, p.yaw + swayX + (Math.random() - 0.5) * sh * 0.5, p.dead ? 0.6 : p.downed ? 0.35 + Math.sin(this.time * 0.8) * 0.05 : 0, 'YXZ');
    const F = this.feel, alive = F.update(dt, this, this.game.settings.feel); if (alive) { const s = Math.sin(p.yaw), c = Math.cos(p.yaw), [x, y, z] = F.pos, j = () => (Math.random() - 0.5) * sh * 0.55; cam.position.set(p.pos.x + x * c + z * s + j(), p.pos.y + eyeH + y + j(), p.pos.z - x * s + z * c); cam.rotation.set(F.view.x + j() * 0.5, F.view.y + j() * 0.5, F.view.z, 'YXZ'); F.settle(cam); }
    cam.fov = 72 - this.ads * (72 - this.gun.d.fov); cam.updateProjectionMatrix();
    if (p.vehicle && !p.dead) { // from the turret, or from behind when driving
      const v = p.vehicle; if (p.seat === 'ride') { const o = v.out(MINE[0], MINE[2]), y = v.pos.y + MINE[1] + 1.62, j = Math.min(1, Math.abs(v.speed) / 6), T = this.time; cam.position.set(o.x, y + Math.sin(T * 11) * 0.012 * j + Math.sin(T * 17.3) * 0.007 * j, o.z); cam.rotation.set(p.pitch + Math.sin(T * 9.1) * 0.003 * j, p.yaw, Math.sin(T * 6.7) * 0.005 * j, 'YXZ'); cam.fov = 72 - this.ads * (72 - this.gun.d.fov); } else if (p.seat === 'gun') { v.eye(cam.position); cam.position.y += 0.28; cam.rotation.set(v.tPitch + (Math.random() - 0.5) * sh * 0.4, v.yaw + v.tYaw, 0, 'YXZ'); cam.fov = 72 - this.ads * (72 - v.K.gun.fov); } else { const o = new THREE.Vector3(v.pos.x, v.pos.y + v.K.H + 1.1, v.pos.z), d = new THREE.Vector3(0, 0, 1).applyEuler(new THREE.Euler(p.pitch - 0.12, p.yaw, 0, 'YXZ')), w = this.world.ray(o, d, 9); cam.position.copy(o).addScaledVector(d, w >= 0 ? Math.max(1.5, w - 0.4) : 9); cam.position.y = Math.max(cam.position.y, this.terrain.height(cam.position.x, cam.position.z) + 0.6); cam.rotation.set(p.pitch - 0.12, p.yaw, 0, 'YXZ'); cam.fov = 72; } cam.updateProjectionMatrix();
    }
    // weapon: hip ↔ sights, recoil, reload choreography
    const R = this.viewRifle, ads = this.ads, sy = R.userData.sightY * 0.85;
    let dy = 0; if (this.switchT > 0) dy = -0.34 * (1 - Math.abs(this.switchT - 0.25) / 0.25); const G = this.gun.d;
    this.cyc = Math.max(0, (this.cyc || 0) - dt / Math.min(0.09, G.rof * 0.8)); this.flash = (this.flash || 0) - dt; this.kickX = (this.kickX || 0) * Math.exp(-dt * 14);
    const o = poseGun(R, { ads, ph: this.reloadT > 0 ? 1 - this.reloadT / G.reload : -1, dry: this.dry, cyc: Math.sin(Math.min(1, this.cyc) * Math.PI), empty: this.gun.ammo <= 0, flash: this.flash > 0, seed: this.shotSeed || 0 }), hip = 1 - ads, run = this.sprinting && this.reloadT <= 0 ? 1 : 0; this.runK = (this.runK || 0) + (run - (this.runK || 0)) * clamp(dt * 9, 0, 1); const rk = this.runK * hip;
    // without the bodycam feel the gun trails a little behind when you turn. It is carried across the chest while sprinting
    const bX = alive ? bobX * hip : bobX + swayX * 2, lz = alive ? 0 : 1, tw = lz * clamp(((this._gy === undefined ? p.yaw : this._gy) - p.yaw) * 0.9, -0.09, 0.09), tp = lz * clamp(((this._gp === undefined ? p.pitch : this._gp) - p.pitch) * 0.9, -0.07, 0.07), fo = 1 - Math.exp(-dt * 13); this._gy = (this._gy === undefined ? p.yaw : this._gy) + (p.yaw - (this._gy === undefined ? p.yaw : this._gy)) * fo; this._gp = (this._gp === undefined ? p.pitch : this._gp) + (p.pitch - (this._gp === undefined ? p.pitch : this._gp)) * fo;
    R.position.set(0.17 * hip + bX + o.x - rk * 0.07 - tw * 0.25 * hip, -0.165 * hip - sy * ads + dy + o.y - rk * 0.05 + tp * 0.2 * hip, (this.gun.k === 'pistol' ? -0.46 : -0.4) - ads * (this.gun.k === 'mg' ? 0.2 : 0.05) + this.recoil * 0.42 + o.z);
    R.rotation.set(this.recoil * (1.5 * hip + 0.12) + o.rx - rk * 0.22 - tp * 0.5 * hip, 0.045 * hip + o.ry + rk * 0.75 + tw * 0.6 * hip + this.kickX * 0.006 * hip, o.rz + rk * 0.2 + this.kickX * 0.012);
    if (alive) { R.position.y -= F.pos[1] * 0.45 * hip; R.position.x -= F.pos[0] * 0.5 * hip; R.position.applyQuaternion(F.rel); R.quaternion.premultiply(F.rel); } // the gun stays on what you aim at, whatever your head is doing
    R.visible = !p.dead && (!p.vehicle || p.seat === 'ride') && !p.downed && !(this.gun.d.scope && ads > 0.8);
    // shadow camera follows the player
    const L = this.lights.sun; L.target.position.set(Math.round(p.pos.x / 6) * 6, Math.round(p.pos.y / 6) * 6, Math.round(p.pos.z / 6) * 6); L.position.copy(L.target.position).addScaledVector(this.sunDir, 150); /* in steps, so a finished shadow picture stays good */
    this.fx.setScale(innerHeight, cam.fov);
    this.audio.setListener(cam.position, cam.getWorldDirection(_v));
  }

  // ragged fire at the muzzle for two or three frames
  bigFlash(p, dir, size) {
    const L = this.flashes || (this.flashes = [0, 1, 2, 3].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTex(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); s.visible = false; this.scene.add(s); return s; })), s = L[this.flashI = ((this.flashI || 0) + 1) % 4]; s.position.copy(p).addScaledVector(dir, size * 0.12); s.scale.setScalar(size * (0.8 + Math.random() * 0.45)); s.material.rotation = Math.random() * 6.283; s.visible = true; s.till = this.time + 0.055;
  }
  // a vehicle's big gun going off: you feel it in the ground, see the blast and the dust it kicks up. The nearer, the more
  heavyFire(v, eye, mz, dir) {
    const big = v.kind === 'apc', mine = v === this.player.vehicle, d = mine ? 0 : mz.distanceTo(this.camera.position), X = this.fx; this.audio.heavyGun(eye, big, mine); this.bigFlash(mz, dir, big ? 3.1 : 1.7); if (d > 160) return;
    const k = clamp(1 - d / (big ? 48 : 26), 0, 1); if (k > 0) { X.shake = Math.max(X.shake, Math.min(big ? 0.75 : 0.36, X.shake + (big ? 0.5 : 0.13) * k * k * (mine ? 0.5 : 1))); if (k > 0.45 && !(this.buzzT > this.time)) { this.buzzT = this.time + 0.2; window.buzz && window.buzz(big ? 32 : 12); } if (big && !mine && d < 9) this.audio.deafen(0.3 * (1 - d / 9)); }
    const s = big ? 1.5 : 0.8, c = X.c; for (let i = 0; i < (big ? 5 : 2); i++) { c.setRGB(1, 0.62 + Math.random() * 0.2, 0.26); X.fire.emit(_v3.copy(mz).addScaledVector(dir, 0.25 + i * 0.3 * s), _v2.copy(dir).multiplyScalar(8), 0.05, 0.5 * s, 0.25 * s, c, 0.45, 1); } // tongue of flame
    for (let i = 0; i < (big ? 4 : 1); i++) { c.setRGB(0.68, 0.66, 0.62); _v2.copy(dir).multiplyScalar(3 + Math.random() * 6 * s); _v2.x += (Math.random() - 0.5) * 2 * s; _v2.y += 0.5 + Math.random(); _v2.z += (Math.random() - 0.5) * 2 * s; X.smoke.emit(mz, _v2, 0.9 + Math.random() * 0.8, 0.3 * s, 1.7 * s, c, 0.4, 2.6, 0.3); }
    if (d < 90) { const g = this.groundY(mz.x, mz.z) + 0.1; if (mz.y - g < 5) for (let i = 0; i < (big ? 7 : 2); i++) { const a = Math.random() * 6.283, q = (1.5 + Math.random() * 3.5) * s; c.setRGB(0.58, 0.51, 0.39); X.smoke.emit(_v3.set(mz.x + dir.x * 1.5 + Math.cos(a) * 0.8, g, mz.z + dir.z * 1.5 + Math.sin(a) * 0.8), _v2.set(Math.cos(a) * q + dir.x * 2, 0.6 + Math.random() * 0.7, Math.sin(a) * q + dir.z * 2), 0.9 + Math.random() * 0.9, 0.5 * s, 2.5 * s, c, big ? 0.5 : 0.32, 2.2, 0.15); } } // dust jumping off the ground
  }
  // ======================= AI =======================
  update(dt) {
    if (this.op && this.op.planning) { this.input.update(); return; } this.time += dt;
    this.input.update(); this.world.budget = 2; this.tac.budget = 1;
    this.playerUpdate(dt); this.sky.position.copy(this.camera.position); this.vehiclesUpdate(dt); if (this.op) this.op.step(dt); if (this.ways) { this.ways.tick(); if (this.rally) this.rally.update(dt); } if (this.air) { this.air.update(dt); this.air.haze(dt); } const up = (this.air && this.air.flying && this.air.alt > 25) || (!!this.op && this.op.high()); if (!up) this.map.update(this.player.pos);
    if (this.cq) (this.farWar || (this.farWar = new FarWar(this))).tick(dt); this.vehicleView(); const cd = this.camera.getWorldDirection(this.camDir || (this.camDir = new THREE.Vector3())), CP = this.camera.position;
    // soldiers far from you think and move in bigger steps, and so do those behind your back unless they are after you
    if (this.map.lod && this.frame % 20 === 0) this.map.lod(this.camera.position); if (this.map.farTrees) this.map.farTrees(this.camera, cd, !!(this.air && this.air.flying)); if (this.map.hider) this.map.hider.tick(this.camera.position, up); if (this.map.nearUpdate) { this.map.wind(this.time); if (this.frame % 8 === 4 && !(up && this.wasUp)) { this.camera.getWorldDirection(_v); this.map.nearUpdate(up ? _v2.set(0, 0, 1e5) : this.camera.position, _v, this.time); this.wasUp = up; } } this.frame++; if (this.warm && this.frame > 30) this.warm.visible = false; /* drawn long enough to be ready; after that it is only a black speck in the middle of the view */ const P0 = this.player.pos; for (let i = 0; i < this.units.length; i++) { const u = this.units[i]; u.lag = (u.lag || 0) + dt; const d2 = (u.pos.x - P0.x) ** 2 + (u.pos.z - P0.z) ** 2; if (d2 < 3600 || (this.frame + i) % ((u.squad && u.squad.farOn) || d2 > 160000 ? 8 : d2 > 48400 ? 4 : (d2 > 14400 ? 3 : 2) + (u.gone > 1 && d2 > 8100 && u.target !== this.player ? 2 : u.squad !== this.friends && u.target !== this.player && (u.pos.x - CP.x) * cd.x + (u.pos.z - CP.z) * cd.z < 0 ? 2 : 0)) === 0) { squadBrain(this, u, u.lag); u.lag = 0; } }
    { const z = 72 / this.camera.fov; this.far.sync(this.units, this.camera.position, this.raid ? 500 : this.ads > 0.5 ? Math.max(130, 62 * z) : 75, (this.game.settings.quality === 'high' ? 38 : 24) * z, this, this.camera); }
    for (const m of this.markers) { m.t -= dt; if (active(m.unit)) m.pos.copy(m.unit.pos); }
    this.markers = this.markers.filter(m => m.t > 0 && active(m.unit));
    // remove old bodies
    this.units = this.units.filter(u => { if (u.dead && u.deadT > (this.raid ? 1e9 : this.cq ? 14 : 25)) { this.scene.remove(u.mesh); return false; } return true; });
    // grenades
    for (const n of this.nades) {
      n.t -= dt; n.vel.y -= 9.81 * dt; const prev = n.pos.clone(); n.pos.addScaledVector(n.vel, dt);
      const gy = this.world.surface(n.pos.x, n.pos.z, n.pos.y);
      if (n.pos.y < gy + 0.07) { n.pos.y = gy + 0.07; n.vel.y = Math.abs(n.vel.y) * 0.3; n.vel.x *= 0.6; n.vel.z *= 0.6; }
      if (this.world.inside(n.pos)) { n.pos.copy(prev); n.vel.x *= -0.4; n.vel.z *= -0.4; }
      n.mesh.position.copy(n.pos);
      if (n.t <= 0) { if (n.smoke) this.smokes.push({ pos: n.pos.clone(), t: 0, r: 0.5, e: 0 }); else if (n.bang) this.raid.flash(n.pos, n.owner); else { this.explode(n.pos, n.owner); if (this.raid) this.raid.noise(n.pos, 160, n.owner); } this.scene.remove(n.mesh); }
    }
    this.nades = this.nades.filter(n => n.t > 0);
    for (const s of this.smokes) { s.t += dt; s.r = 4.6 * clamp(s.t / 2, 0.1, 1) * clamp((19 - s.t) / 3, 0, 1); if (s.t < 15 && (s.e -= dt) <= 0) { s.e = 0.22; this.fx.smokeScreen(s.pos, 4.6 * clamp(s.t / 2, 0.3, 1)); } } this.smokes = this.smokes.filter(s => s.t < 19);
    this.rocketUpdate(dt); this.supplies.update(dt); if (this.flashes) for (const s of this.flashes) if (s.visible && this.time > s.till) s.visible = false;
    // tracers
    for (const s of this.shots) { s.pos.addScaledVector(s.vel, dt); s.life -= dt; }
    this.shots = this.shots.filter(s => s.life > 0);
    this.tracers.sync(this.shots);
    // waves
    const enemies = this.units.filter(u => u.team === 1 && active(u)).length;
    if (enemies === 0) for (const u of this.units) if (u.team === 1 && u.downed) this.kill(u, null);
    this.enemyLeft = enemies;
    if (this.raid && !this.over) this.raid.tick(dt);
    if (this.over) { this.overT -= dt; if (this.overT <= 0) { this.game.endBattle(this.won, this.raid ? this.raid.stats() : this.op ? this.op.result() : this.cq ? [...(this.war ? [['Fights won', this.war.won + ' of ' + (this.war.round - 1)]] : []), ['Your kills', this.kills], ['Points you held', this.cq.held(0) + ' of ' + this.cq.points.length], ['Your losses', this.cq.lost[0]], ['Enemy losses', this.cq.lost[1]], ['Time', Math.floor(this.time / 60) + ':' + String(Math.floor(this.time % 60)).padStart(2, '0')]] : [['Your kills', this.kills], ['Your side left', this.units.filter(u => u.team === 0 && active(u)).length + (active(this.player) ? 1 : 0)], ['Enemies left', enemies], ['Time', Math.floor(this.time / 60) + ':' + String(Math.floor(this.time % 60)).padStart(2, '0')]]); return; } }
    else if (this.raid) { /* above */ } else if (this.cq) this.cq.update(dt);
    else if (this.setup.type === 'battle') this.battleUpdate(dt);
    else if (enemies === 0) { this.waveT += dt; if (this.waveT > 5) { this.waveT = 0; this.nextWave(); } else if (this.waveT < dt * 1.5) this.game.ui.message('Clear. Next wave soon', 3, 'good'); }
    this.fx.update(dt);
    this.updateCamera(dt);
    this.drawHud(enemies);
  }

  // vehicles: simple shapes far away, nothing at all behind houses and hills, shadows only close by
  vehicleView() {
    const C = this.camera.position, z = 72 / this.camera.fov, n = this.vehicles.length; for (let i = 0; i < n; i++) { const v = this.vehicles[i], d = v.pos.distanceTo(C), s = d < 32 ? 2 : d < 75 ? 1 : 0; if (!v.dead) vehicleDetail(v.mesh, d > (v.mesh.userData.low ? 74 : 80) * z); if (v.castS !== s) { v.castS = s; const D = v.mesh.userData, a = D.body && D.body.children[0], b = D.tur && D.tur.children[0]; v.mesh.traverse(o => { if (o.isMesh) o.castShadow = s === 2 || (s === 1 && (!a || o === a || o === b)); }); /* further off only the hull and the turret */ }
      if (d < 60 || v === this.player.vehicle || C.y - v.pos.y > 90) { v.unseen = 0; v.mesh.visible = true; continue; } if ((this.frame + i) % 6) continue; let see = false; const k = (v.gk = ((v.gk || 0) + 1) % 5), a = v.K.L * 0.46, b = v.K.W * 0.46, p = [[0, 0], [b, -a], [-b, a], [-b, -a], [b, a]]; for (const q of [k, (k + 2) % 5]) { v.out(p[q][0], p[q][1], _v2); _v2.y = v.pos.y + v.K.H * (q ? 0.8 : 1.1); if (this.los(C, _v2)) { see = true; break; } } v.unseen = see ? 0 : (v.unseen || 0) + 1; v.mesh.visible = v.unseen < 4; }
  }
  // everybody of ours, and the enemies we can see right now
  blips() {
    const p = this.player, spotted = new Set(); for (const u of this.units) if (u.team === 0 && !u.dead && u.target && u.seen > 0) spotted.add(u.target);
    return this.units.concat(this.vehicles).filter(u => !u.dead && (u.team === 0 || (u.host && u.found) || spotted.has(u) || this.friends.contacts.has(u) || (!this.raid && !p.dead && (u.pos.x - p.pos.x) ** 2 + (u.pos.z - p.pos.z) ** 2 < 22500 && this.los(this.camera.position, u.chest(_v)))));
  }
  drawHud(enemies) {
    const p = this.player, cq = this.cq; if (this.mapUi && this.mapUi.radio && (p.dead || p.downed)) this.closeMap(); if (this.mapUi) { this.mapUi.tick(); return; } if (this.air && this.air.flying) { this.air.draw(); return; }
    const moving = Math.hypot(p.vel.x, p.vel.z);
    const car = p.vehicle && !p.dead && p.seat !== 'ride' ? p.vehicle : null;
    const sp = this.ads > 0.5 ? 0 : 14 + moving * 3 + this.recoil * 200, hk = (car ? 1 : 0) + (p.dead ? 2 : 0) + (p.downed ? 4 : 0) + (this.ads > 0.5 ? 8 : 0) + (this.ads > 0.8 ? 16 : 0) + (car ? p.seat : ''); this.hud.quick(this.crossAt(), sp, ((-p.yaw * 180 / Math.PI) % 360 + 360) % 360); // what moves with every picture
    if (hk !== this.hk || (this.hudN = (this.hudN || 0) + 1) % 4 === 0) { this.hk = hk; this.hud.set({ // and what is read: ten times a second
      car: car && { hp: Math.max(0, car.hp / car.K.hp * 100), name: car.name, mag: car.K.gun.none ? '' : car.mag, gun: p.seat === 'ride' ? 'Riding' : p.seat === 'gun' ? car.K.gun.name : 'Driving', rel: car.reloadT > 0 ? 1 - car.reloadT / car.K.gun.reload : 0, seat: p.seat },
      hp: Math.round(p.hp), ammo: p.ammo, reserve: p.reserve, nades: p.nades, reload: this.reloadT > 0 ? 1 - this.reloadT / this.gun.d.reload : 0, gun: this.gun.d.name, scope: this.gun.d.scope && this.ads > 0.8 && !p.dead && !p.downed, smoke: !!this.cls.smoke,
      rocket: !!this.gun.d.rocket, ads: this.ads > 0.5,
      raid: !!this.raid, wave: this.wave, enemies, kills: this.kills,
      war: !!this.war, cq: cq ? { points: cq.points, here: active(p) ? cq.points.find(q => Math.hypot(q.x - p.pos.x, q.z - p.pos.z) < q.r) : null } : null,
      battle: cq ? { us: cq.tickets[0], them: cq.tickets[1] + (this.op ? enemies : 0) } : this.setup.type === 'battle' ? { us: this.units.filter(u => u.team === 0 && active(u)).length + (active(p) ? 1 : 0) + this.ticketsLeft[0], them: enemies + this.ticketsLeft[1] } : null,
      crouch: this.crouching, dead: p.dead, supp: this.supp,
      downed: p.downed, bleed: Math.max(0, Math.ceil(p.bleed || 0)), beingRevived: !!(p.downed && p.medic && p.medic.reviving === p),
      revProg: this.raid && this.raid.prog > 0 ? this.raid.prog : this.tun && this.tun.prog > 0 ? this.tun.prog : this.playerRevT / this.ownRev,
      filling: this.supplies.near && this.supplies.t > 0 ? this.supplies.t / 0.8 : 0, hint: this.supplies.state || '',
      roster: this.friends.members.filter(u => !u.dead).map(u => ({ name: u.name, on: u === this.picked, post: !!u.post, state: u.downed ? 'down' : u.order && u.order.type === 'revive' ? 'medic' : 'ok' })),
      order: this.friends.order,
    }); }
    const near = cq && (this.war ? this.war.points() : cq.big ? cq.points.filter(q => { const d = Math.hypot(q.x - p.pos.x, q.z - p.pos.z); return d < 260 || (d < 1300 && cq.open(0, q) && (q.owner !== 0 || q.n[1] > 0)); })  : cq.points); // on the big map only the places that matter from here
    if ((this.radT = (this.radT || 0) + 1) % 4 === 1) { const blips = this.blips().map(u => ({ dx: u.pos.x - p.pos.x, dz: u.pos.z - p.pos.z, team: u.team, v: u.vehicle })); for (const d of this.supplies.list) if (this.supplies.ours(d) && Math.hypot(d.p.x - p.pos.x, d.p.z - p.pos.z) < 100) blips.push({ dx: d.p.x - p.pos.x, dz: d.p.z - p.pos.z, team: 2 });
    this.hud.radar(blips, p.yaw, this.map, p.pos, near, cq && cq.line); } // the small map: 15 times a second is plenty
    if (cq) this.hud.points(near.map(q => { _v.set(q.pos.x, q.pos.y + 9, q.pos.z).project(this.camera); return { id: q.id, owner: q.owner, x: (_v.x * 0.5 + 0.5) * innerWidth, y: (-_v.y * 0.5 + 0.5) * innerHeight, behind: _v.z > 1, d: Math.round(Math.hypot(q.x - p.pos.x, q.z - p.pos.z)) }; }));
    // contact markers over spotted enemies
    const o = [];
    for (const m of this.markers) {
      _v.copy(m.pos).setY(m.pos.y + (m.order ? 0.5 : 1.9)).project(this.camera);
      o.push({ x: (_v.x * 0.5 + 0.5) * innerWidth, y: (-_v.y * 0.5 + 0.5) * innerHeight, behind: _v.z > 1, d: Math.round(m.pos.distanceTo(p.pos)), a: Math.min(1, m.t), order: m.order });
    }
    if (this.raid && !p.dead) this.raid.marks((x, y, z, n, a = 1, order = true) => { _v.set(x, y, z).project(this.camera); o.push({ x: (_v.x * 0.5 + 0.5) * innerWidth, y: (-_v.y * 0.5 + 0.5) * innerHeight, behind: _v.z > 1, d: Math.round(Math.hypot(x - p.pos.x, z - p.pos.z)), a, order, n }); });
    { const q = this.air && !p.dead && this.air.mark(); if (q) { _v.set(q.pos.x, q.pos.y + 3, q.pos.z).project(this.camera); o.push({ x: (_v.x * 0.5 + 0.5) * innerWidth, y: (-_v.y * 0.5 + 0.5) * innerHeight, behind: _v.z > 1, d: Math.round(q.pos.distanceTo(p.pos)), a: 0.95, order: true, n: q.t > 0 ? 'Strike in ' + q.t + ' s,' : 'Strike' }); } }
    { const v = this.war && !p.dead && this.war.truck(); if (v) { _v.set(v.pos.x, v.pos.y + 3.2, v.pos.z).project(this.camera); o.push({ x: (_v.x * 0.5 + 0.5) * innerWidth, y: (-_v.y * 0.5 + 0.5) * innerHeight, behind: _v.z > 1, d: Math.round(v.pos.distanceTo(p.pos)), a: 1, order: true, n: 'Truck' }); } }
    { const q = p.dead || p.downed || p.vehicle ? null : this.supplies.marker(); if (q) { _v.set(q.x, q.y + 1.3, q.z).project(this.camera); o.push({ x: (_v.x * 0.5 + 0.5) * innerWidth, y: (-_v.y * 0.5 + 0.5) * innerHeight, behind: _v.z > 1, d: Math.round(q.distanceTo(p.pos)), a: 0.9, order: true, n: 'Ammo' }); } const u = this.picked; if (u) { _v.set(u.pos.x, u.pos.y + 2.1, u.pos.z).project(this.camera); o.push({ x: (_v.x * 0.5 + 0.5) * innerWidth, y: (-_v.y * 0.5 + 0.5) * innerHeight, behind: _v.z > 1, d: Math.round(u.pos.distanceTo(p.pos)), a: 1, order: true, n: u.name }); } }
    // every enemy your squad can see carries a marker that moves with him. Once they lose him it stays where he was last seen and fades
    if (!p.dead) { const l = []; for (const [u, c] of this.friends.contacts) { const age = this.time - (c.los || -99); if (!active(u) || age > 7) continue; const at = age < 0.7 ? u.pos : c.pos, h = age < 0.7 ? 2 - u.crouch * 0.5 - u.prone * 1.2 : 1.7; _v.copy(at).setY(at.y + h).project(this.camera); if (_v.z > 1) continue; l.push({ x: (_v.x * 0.5 + 0.5) * innerWidth, y: (-_v.y * 0.5 + 0.5) * innerHeight, n: u.vehicle ? u.name : '', d: Math.round(at.distanceTo(p.pos)), a: age < 0.7 ? 1 : Math.max(0.15, 0.8 - age / 9), old: age >= 0.7 }); }
      l.sort((a, b) => a.old - b.old || a.d - b.d); l.length = Math.min(l.length, 14); l.forEach((m, i) => { m.mute = l.slice(0, i).some(q => !q.mute && Math.abs(q.x - m.x) < 38 && Math.abs(q.y - m.y) < 18); }); o.push(...l); } // in a bunch only the nearest shows his distance
    this.hud.markers(o); this.rocketMark();
  }

  // the shadow picture is kept until something near you moves: every second picture for what is close, more rarely for what is further off, once a second when all is still
  shadowTick(R) {
    R.shadowMap.autoUpdate = false; if (this.op && this.op.riding() && this.shAt !== undefined && this.player.vehicle.agl > 4) return; /* from inside the cabin nobody sees them */ const fly = this.air && this.air.flying; if (this.map.farTrees) this.map.farTrees(this.camera, this.camera.getWorldDirection(_v2), !!fly); if (fly && this.air.alt > 90) return; // from up there nobody sees them
    const n = this.shN = (this.shN || 0) + 1; if (n % 2 === 0) return; const T = this.lights.sun.target.position, P = this.camera.position, key = T.x + ',' + T.y + ',' + T.z; let near = fly ? 0 : 1e9;
    if (!fly && key === this.shKey) {
      const cd = this.camDir, see = q => { const x = q.x - P.x, z = q.z - P.z, d = x * x + z * z; if (d < near && (d < 100 || !cd || x * cd.x + z * cd.z > 0)) near = d; };
      for (const u of this.units) if (u.mesh.visible && (u.dead ? u.deadT < 3 : u.vel.x || u.vel.z || u.target)) { const l = u.mesh.userData.lod; if (!l || l.on) see(u.pos); }
      for (const v of this.vehicles) if (v.castS && Math.abs(v.speed) > 0.1) see(v.pos);
    }
    const wait = fly || key !== this.shKey || near < 400 ? 2 : near < 1e8 ? 4 : 30; if (n - (this.shAt || -99) < wait) return; this.shAt = n; this.shKey = key; R.shadowMap.needsUpdate = true;
  }
  // pictures per second when the limit is "smart": more while you aim, shoot or get shot at
  get lively() { const p = this.player, B = this.input.gb; if (this.air && this.air.flying) return true; if (p.dead) return false; if (this.ads > 0.05 || B.fire.down || B.fire2.down || this.supp > 0.2 || this.hurtT < 3 || (p.vehicle && p.seat === 'gun')) this.liveT = this.time + 2.5; return this.time < (this.liveT || 0); }
  resize(w, h) { this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.fx.setScale(h, this.camera.fov); }
  resume() { if (this.mapUi) this.input.setLayout('none'); else if (this.air && this.air.flying) this.air.resume(); else this.input.setLayout('ground'); }
  dispose() {
    if (this.raid) this.raid.dispose(); if (this.op) { this.game.renderer.toneMappingExposure = 1.05; document.body.classList.remove('inheli'); if (this.tun) this.tun.dispose(); }
    if (this.air) this.air.dispose(); if (this.mapUi) { this.mapUi.remove(); this.mapUi = null; } this.audio.silence();
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); });
    this.hud.remove();
  }
}

function turnTo(a, b, k) { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + clamp(d, -k, k); }
