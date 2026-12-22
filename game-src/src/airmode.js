import * as THREE from 'three';
import { Terrain, makeSky, addLights, makeTrees } from './world.js';
import { makeNoise, mulberry } from './noise.js';
import { makeJet, setFlame, makeMissile, makeBuilding } from './models.js';
import { FX, Tracers } from './fx.js';

const G = 9.81, KTS = 1.94384;
const RUNWAY = { x: -1800, z: 1200, len: 2600, wid: 45, h: 40 };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _q = new THREE.Quaternion(), _qi = new THREE.Quaternion();
const AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0), AZ = new THREE.Vector3(0, 0, 1);

// ======================= Aircraft =======================
export class Aircraft {
  constructor(mode, scheme, isPlayer, team = isPlayer ? 0 : 1) {
    this.mode = mode; this.isPlayer = isPlayer; this.team = team;
    this.mesh = (mode.makeJet || makeJet)(scheme); mode.scene.add(this.mesh);
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3(); this.q = new THREE.Quaternion();
    this.fwd = new THREE.Vector3(); this.up = new THREE.Vector3(); this.right = new THREE.Vector3();
    this.inp = { pitch: 0, roll: 0, yaw: 0, throttle: 0.75 };
    this.reset();
  }
  reset() {
    this.hp = 100; this.alive = true; this.dead = false; this.deadT = 0; this.grounded = false;
    this.missiles = 6; this.flares = 30; this.ammo = 510; this.gunT = 0; this.flareT = 0;
    this.g = 1; this.stall = false; this.spin = new THREE.Vector3();
    this.mesh.visible = true; this.mesh.userData.missiles.forEach(m => m.visible = true);
    this.lastHitBy = null; this.smokeT = 0; if (this.mode.load) this.mode.load(this);
  }
  place(p, heading, speed) {
    this.pos.copy(p); this.q.setFromAxisAngle(AY, heading);
    this.updateAxes(); this.vel.copy(this.fwd).multiplyScalar(speed);
    this.mesh.position.copy(this.pos); this.mesh.quaternion.copy(this.q);
  }
  updateAxes() { this.fwd.set(0, 0, -1).applyQuaternion(this.q); this.up.set(0, 1, 0).applyQuaternion(this.q); this.right.set(1, 0, 0).applyQuaternion(this.q); }
  get speed() { return this.vel.length(); }
  groundAt(x, z) { return Math.max(this.mode.terrain.height(x, z), 0); }

  physics(dt) {
    const I = this.inp, sp = Math.max(this.speed, 0.1);
    const eff = clamp((sp - 45) / 70, 0, 1);
    this.stall = !this.grounded && sp < 58;
    let pitch = I.pitch, roll = I.roll, yaw = I.yaw;
    if (this.dead) { pitch = 0.2; roll = this.spin.x; yaw = 0.3; }
    // angular rates
    // fly-by-wire style: stick commands g-load (full stick ≈ 9.5 G), capped by low-speed pitch rate
    const pr = this.grounded ? pitch * 1.2 : pitch * Math.min(1.4 * (0.3 + 0.7 * eff), 9.5 * G / sp);
    const rr = -roll * 3.3 * (0.35 + 0.65 * eff);
    const yr = -yaw * 0.4 * (0.3 + 0.7 * eff);
    if (this.grounded) {
      _q.setFromAxisAngle(AY, (-roll * 0.5 + -yaw * 0.4) * clamp(sp / 30, 0, 1) * dt); this.q.premultiply(_q);
      if (pitch > 0 && sp > 70) { _q.setFromAxisAngle(AX, pr * 0.5 * dt); this.q.multiply(_q); }
    } else {
      _q.setFromAxisAngle(AX, pr * dt); this.q.multiply(_q);
      _q.setFromAxisAngle(AZ, rr * dt); this.q.multiply(_q);
      _q.setFromAxisAngle(AY, yr * dt); this.q.multiply(_q);
    }
    // weathervane: nose drifts toward the flight path (strong when slow → stall nose-drop)
    this.updateAxes();
    if (!this.grounded) {
      const vdir = _v.copy(this.vel).divideScalar(sp);
      const wv = (this.stall ? 1.6 : 0.25) * dt;
      _q.setFromUnitVectors(this.fwd, vdir); _qi.identity().slerp(_q, clamp(wv, 0, 1));
      this.q.premultiply(_qi);
    }
    this.q.normalize(); this.updateAxes();

    // forces
    const ab = I.throttle > 0.92 && !this.dead;
    const thrust = this.dead ? 0 : (Math.min(I.throttle, 0.92) / 0.92) * 6.8 + (ab ? 5.2 : 0);
    const drag = (this.mode.dragK || 7.4e-5) * sp * sp * (this.grounded && I.throttle < 0.05 ? 3 : 1);
    const before = _v2.copy(this.vel);
    this.vel.addScaledVector(this.fwd, thrust * dt);
    this.vel.addScaledVector(_v.copy(this.vel).normalize(), -drag * dt);
    if (!this.grounded) {
      this.vel.y -= G * dt;
      // baseline lift (auto-trim): wings hold ~1 G of the up-axis when fast enough
      if (!this.dead) this.vel.addScaledVector(this.up, G * Math.max(0, this.up.y) * eff * eff * dt);
    }
    // lift: rotate velocity toward the nose
    const sp2 = this.vel.length();
    if (sp2 > 1 && !this.grounded) {
      const vdir = _v.copy(this.vel).divideScalar(sp2);
      const ang = Math.acos(clamp(vdir.dot(this.fwd), -1, 1));
      const rate = (this.dead ? 0.2 : 3.2) * eff * eff + 0.05;
      const turn = Math.min(ang, ang * (1 - Math.exp(-rate * dt)));
      if (ang > 1e-5) {
        _v3.crossVectors(vdir, this.fwd).normalize();
        _q.setFromAxisAngle(_v3, turn);
        this.vel.applyQuaternion(_q);
        this.vel.multiplyScalar(1 - turn * 0.12); // induced drag
      }
    }
    // g-load felt
    const acc = before.sub(this.vel).multiplyScalar(-1 / dt); acc.y += G;
    this.g += (acc.dot(this.up) / G - this.g) * clamp(dt * 6, 0, 1);

    // ground handling
    if (this.grounded) {
      // stay on runway plane, wheels roll along the nose direction
      const s = this.vel.dot(this.fwd);
      const brake = I.throttle < 0.05 ? 6 : 0.4;
      const ns = Math.max(0, s - Math.sign(s) * brake * dt);
      this.vel.copy(this.fwd).multiplyScalar(ns); this.vel.y = Math.max(0, this.vel.y);
      // flatten roll/pitch-down
      const e = new THREE.Euler().setFromQuaternion(this.q, 'YXZ');
      e.z *= Math.exp(-6 * dt); if (e.x < 0) e.x = 0;
      this.q.setFromEuler(e);
      if (e.x > 0.06 && ns > 75) { this.grounded = false; }
    }
    this.pos.addScaledVector(this.vel, dt);

    // collision with ground / water
    const gh = this.groundAt(this.pos.x, this.pos.z), gear = 1.7;
    if (this.pos.y < gh + gear) {
      const onRw = this.mode.onStrip ? this.mode.onStrip(this.pos.x, this.pos.z) || (this.grounded && sp < 25) : Math.abs(this.pos.x - RUNWAY.x) < RUNWAY.wid / 2 + 5 && Math.abs(this.pos.z - RUNWAY.z) < RUNWAY.len / 2;
      const e = new THREE.Euler().setFromQuaternion(this.q, 'YXZ');
      if (!this.dead && onRw && this.vel.y > -7 && Math.abs(e.z) < 0.4 && e.x > -0.08 && e.x < 0.4) {
        this.pos.y = gh + gear; if (!this.grounded) this.mode.onLand(this); this.grounded = true; this.vel.y = 0;
      } else {
        this.pos.y = gh + gear; this.crash();
      }
    }
    this.mesh.position.copy(this.pos); this.mesh.quaternion.copy(this.q);
    setFlame(this.mesh, this.dead ? 0 : I.throttle, ab, this.mode.time);
    this.ab = ab;

    // damage smoke
    this.smokeT -= dt;
    if ((this.hp < 55 || this.dead) && this.smokeT <= 0) {
      this.smokeT = this.dead ? 0.03 : 0.06;
      _v.copy(this.fwd).multiplyScalar(6).negate().add(this.pos);
      this.mode.fx.trailSmoke(_v, this.dead ? 6 : 3.5, this.dead ? 0.8 : 0.45, this.dead ? 0.15 : 0.35);
      if (this.dead || this.hp < 25) this.mode.fx.trailFire(_v, this.dead ? 5 : 3);
    }
  }
  damage(n, by) {
    if (this.dead) return;
    this.hp -= n; this.lastHitBy = by;
    if (this.isPlayer) window.buzz && window.buzz(n > 30 ? 250 : 30);
    if (this.hp <= 0) this.kill(by);
  }
  kill(by) {
    if (this.dead) return;
    this.hp = 0; this.dead = true; this.spin.x = (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random() * 0.8);
    this.mode.fx.explosion(this.pos, 1.2, this.vel, { cam: this.mode.camera.position });
    this.mode.audio.explosion(this.pos, 1.6);
    this.mode.onKill(this, by);
  }
  crash() {
    if (!this.alive) return;
    this.alive = false; this.dead = true; this.mesh.visible = false;
    this.vel.set(0, 0, 0);
    this.mode.fx.explosion(this.pos, 2.0, null, { ground: true, cam: this.mode.camera.position });
    this.mode.audio.explosion(this.pos, 2.2);
    if (this.hp > 0) { this.hp = 0; this.mode.onKill(this, this.lastHitBy); }
    this.mode.onCrash(this);
  }
  fireGun(dt) {
    this.gunT -= dt;
    if (this.gunT > 0 || this.ammo <= 0 || this.dead) return false;
    this.gunT = 0.05; this.ammo = Math.max(0, this.ammo - 5);
    const spread = 0.004;
    _v.copy(this.fwd).add(_v2.set((Math.random() - 0.5) * spread, (Math.random() - 0.5) * spread, (Math.random() - 0.5) * spread)).normalize();
    const muzzle = _v2.copy(this.pos).addScaledVector(this.fwd, 8).addScaledVector(this.right, 0.9);
    this.mode.bullets.push({ pos: muzzle.clone(), prev: muzzle.clone(), vel: _v.clone().multiplyScalar(1050).add(this.vel), life: 2.2, owner: this, tracer: true, len: 26 });
    this.mode.fx.muzzle(muzzle, 2.5);
    return true;
  }
  fireMissile(target) {
    if (this.missiles <= 0 || this.dead) return false;
    this.missiles--;
    const vis = this.mesh.userData.missiles[this.missiles]; if (vis) vis.visible = false;
    const m = new Missile(this.mode, this, target);
    m.pos.copy(vis ? vis.getWorldPosition(_v) : this.pos).addScaledVector(this.up, -0.6);
    m.vel.copy(this.vel).addScaledVector(this.up, -6);
    this.mode.missiles.push(m);
    this.mode.audio.launch();
    return true;
  }
  dropFlares() {
    if (this.flares <= 0 || this.dead || this.flareT > 0) return;
    this.flareT = 0.35; this.flares -= 2;
    for (const s of [-1, 1]) {
      const f = { pos: this.pos.clone().addScaledVector(this.fwd, -6), vel: this.vel.clone().multiplyScalar(0.6).addScaledVector(this.right, s * 22).addScaledVector(this.up, -14), life: 3.5, owner: this, isFlare: true };
      this.mode.flares.push(f);
      // each flare may seduce missiles chasing this aircraft
      for (const m of this.mode.missiles) if (m.target === this && m.pos.distanceTo(this.pos) < 3500 && Math.random() < 0.42) m.target = f;
    }
    this.mode.audio.flare();
  }
}

// ======================= Missile =======================
class Missile {
  constructor(mode, owner, target) {
    this.mode = mode; this.owner = owner; this.target = target;
    this.pos = new THREE.Vector3(); this.vel = new THREE.Vector3();
    this.life = 14; this.burn = 3.2; this.minD = 1e9; this.armed = 0.35;
    this.mesh = makeMissile(); mode.scene.add(this.mesh);
  }
  update(dt) {
    this.life -= dt; this.armed -= dt;
    const sp = this.vel.length(), dir = _v.copy(this.vel).divideScalar(Math.max(sp, 1));
    if (this.burn > 0) { this.burn -= dt; this.vel.addScaledVector(dir, 260 * dt); }
    this.vel.addScaledVector(dir, -2.2e-4 * sp * sp * dt);
    this.vel.y -= G * dt * 0.3;
    const T = this.target;
    if (T && (T.isFlare ? T.life > 0 : !T.dead)) {
      const r = _v2.copy(T.pos).sub(this.pos), dist = r.length();
      // seeker field of view
      if (dir.dot(r) / dist < Math.cos(1.1)) this.target = null;
      else if (this.armed < 0.15) {
        const rel = _v3.copy(T.vel).sub(this.vel);
        const omega = new THREE.Vector3().crossVectors(r, rel).divideScalar(Math.max(dist * dist, 1));
        const a = new THREE.Vector3().crossVectors(omega, this.vel).multiplyScalar(4.2); // proportional navigation
        // pure lateral acceleration, g-limited
        a.addScaledVector(dir, -a.dot(dir));
        const amax = 38 * G; if (a.length() > amax) a.setLength(amax);
        this.vel.addScaledVector(a, dt);
        // proximity fuse
        if (!T.isFlare) {
          if (dist < this.minD) this.minD = dist;
          if (dist < 12 || (dist > this.minD + 2 && this.minD < 26)) return this.detonate(T, Math.min(dist, this.minD));
        } else if (dist < 10) return this.detonate(null, 99);
      }
    }
    this.pos.addScaledVector(this.vel, dt);
    this.mesh.position.copy(this.pos);
    this.mesh.quaternion.setFromUnitVectors(_v2.set(0, 0, -1), _v.copy(this.vel).normalize());
    if (this.burn > 0) { this.mode.fx.trailSmoke(this.pos, 1.8, 0.55, 0.92); this.mode.fx.trailFire(this.pos, 1.6); }
    if (this.pos.y < Math.max(this.mode.terrain.height(this.pos.x, this.pos.z), 0) || this.life <= 0) return this.detonate(null, 99);
    return true;
  }
  detonate(T, d) {
    this.mode.fx.explosion(this.pos, 0.6, null, { cam: this.mode.camera.position });
    this.mode.audio.explosion(this.pos, 0.9);
    if (T && !T.dead) { if (T.vehicle) T.damage(900, this.owner.mine ? this.mode.M.player : null, null, false, true); else T.damage(d < 10 ? 110 : 75, this.owner); }
    this.mode.scene.remove(this.mesh);
    return false;
  }
}

// ======================= AI pilot =======================
export class Pilot {
  constructor(ac, skill) { this.d = new THREE.Vector3(); this.t1 = new THREE.Vector3(); this.t2 = new THREE.Vector3(); this.t3 = new THREE.Vector3(); this.ac = ac; this.skill = skill; this.lock = 0; this.mslCd = 6 + Math.random() * 6; this.jinkT = 0; this.jink = 0; this.target = null; this.reTarget = 0; }
  update(dt, mode) {
    const a = this.ac, I = a.inp;
    if (a.dead) return;
    this.reTarget -= dt;
    if (!this.target || this.target.dead || this.reTarget <= 0) {
      this.reTarget = 4;
      let best = null, bd = 1e9;
      for (const o of mode.planes) if (o.team !== a.team && !o.dead && !o.parked) { const d = o.pos.distanceTo(a.pos); if (d < bd) { bd = d; best = o; } }
      this.target = best;
    }
    const T = this.target, t1 = this.t1, t2 = this.t2, t3 = this.t3;
    const desired = this.d.set(0, 0.15, 0).add(a.fwd).normalize();
    let throttle = 0.85, wantFire = false; const pl = this.plan ? this.plan(dt, mode, desired) : null; if (pl) { throttle = pl.throttle; wantFire = !!pl.fire; }
    if (T && !pl) {
      const toT = t1.copy(T.pos).sub(a.pos), dist = toT.length();
      const tof = dist / (a.speed + 1050);
      const lead = t2.copy(T.pos).addScaledVector(T.vel, tof * 0.95).sub(a.pos);
      desired.copy(dist < 1600 ? lead : toT).normalize();
      const ang = Math.acos(clamp(a.fwd.dot(desired), -1, 1));
      throttle = dist > 1800 || a.speed < 190 ? 1 : 0.88;
      if (dist < 950 && ang < 0.05 * (1.2 - this.skill * 0.4) && dist > 60) wantFire = true;
      const offBore = Math.acos(clamp(a.fwd.dot(toT.normalize()), -1, 1));
      if (dist > 700 && dist < 3800 && offBore < 0.35) this.lock += dt; else this.lock = Math.max(0, this.lock - dt * 2);
      this.mslCd -= dt;
      if (this.lock > 2.2 && this.mslCd <= 0 && a.missiles > 4 - Math.round(this.skill * 2)) { a.fireMissile(T); this.mslCd = 14 + Math.random() * 10; this.lock = 0; }
    }
    // threatened by a missile -> flares + break turn
    let threat = null;
    for (const m of mode.missiles) if (m.target === a && m.pos.distanceTo(a.pos) < 2200) { threat = m; break; }
    if (threat) {
      if (Math.random() < dt * (1.5 + this.skill * 2)) a.dropFlares();
      const away = t1.copy(a.pos).sub(threat.pos).normalize();
      desired.crossVectors(away, AY).normalize(); if (desired.dot(a.fwd) < 0) desired.negate();
      desired.y -= 0.1; desired.normalize(); throttle = 1; wantFire = false;
    }
    // someone on my six -> jink
    this.jinkT -= dt;
    if (this.jinkT <= 0) { this.jinkT = 1.5 + Math.random() * 2; this.jink = (Math.random() - 0.5) * 2; }
    if (T && !threat && !pl) {
      const fromT = t1.copy(a.pos).sub(T.pos);
      if (fromT.length() < 1500 && T.fwd.dot(fromT.normalize()) > 0.9 && a.fwd.dot(T.fwd) > 0.3) { desired.addScaledVector(a.right, this.jink * 0.8).normalize(); throttle = 1; }
    }
    // terrain avoidance
    const fl = this.low ? 85 : mode.floor || 420, look = t3.copy(a.pos).addScaledVector(a.vel, mode.floor ? this.low ? 1.6 : 3 : 5);
    const clear = Math.min(a.pos.y - a.groundAt(a.pos.x, a.pos.z), look.y - a.groundAt(look.x, look.z));
    if (clear < fl || (!mode.floor && a.pos.y < 250)) { desired.y = Math.max(desired.y, 0.6 * (1 - clear / fl) + 0.25); desired.normalize(); }
    if (a.pos.y > (mode.ceiling || 5500)) { desired.y = Math.min(desired.y, -0.2); desired.normalize(); }
    const R = Math.hypot(a.pos.x, a.pos.z);
    if (R > (mode.range || 6500)) { desired.x -= a.pos.x / R; desired.z -= a.pos.z / R; desired.normalize(); }

    // bank-to-turn steering
    _qi.copy(a.q).invert();
    const loc = _v2.copy(desired).applyQuaternion(_qi);
    const rollErr = Math.atan2(loc.x, Math.max(loc.y, -0.2) + 0.05);
    const k = 0.6 + this.skill * 0.6;
    I.roll += (clamp(rollErr * 2.2, -1, 1) - I.roll) * clamp(dt * 5 * k, 0, 1);
    const pitchErr = Math.atan2(loc.y, -loc.z);
    I.pitch += (clamp(pitchErr * 3 + (Math.abs(rollErr) < 0.6 ? 0.1 : 0), -0.4, 1) - I.pitch) * clamp(dt * 5 * k, 0, 1);
    I.yaw = clamp(loc.x * 2, -1, 1) * 0.5;
    I.throttle = throttle;
    if (wantFire && a.fireGun(dt) && (this.gs = (this.gs || 0) + 1) % 2 === 0 && a.pos.distanceTo(mode.camera.position) < 2500) mode.audio.cannon(a.pos);
  }
}

// ======================= Air combat mode =======================
const SKILL = { easy: 0.1, normal: 0.35, hard: 0.7 };
export const AIR_DEFAULT = { type: 'battle', wingmen: 1, enemies: 3, skill: 'normal' };
export class AirMode {
  constructor(game, opts) {
    this.game = game; this.opts = opts; this.setup = Object.assign({}, AIR_DEFAULT, opts.setup); this.audio = game.audio; this.input = game.input;
    this.time = 0;
    const scene = this.scene = new THREE.Scene();
    const hq = game.settings.quality === 'high';
    this.camera = new THREE.PerspectiveCamera(65, 1, 1, 60000);
    const sunDir = new THREE.Vector3(0.45, 0.55, -0.35).normalize();
    scene.add(makeSky(0x3d7bd6, 0xbad3ec, sunDir));
    scene.fog = new THREE.Fog(0xbad3ec, 2500, hq ? 26000 : 18000);
    addLights(scene, sunDir, 2.6);

    // terrain
    const N = makeNoise(7);
    const hf = (x, z) => {
      const n = N.fbm(x / 2600, z / 2600, 5), m = N.ridged(x / 1700 + 5, z / 1700 + 5, 4);
      let h = n * 650 + 150 + Math.max(0, n + 0.2) * m * 1250;
      h -= smooth(5200, 7600, Math.hypot(x, z)) * 900;
      // flatten the airfield
      const dx = Math.max(0, Math.abs(x - RUNWAY.x) - 160), dz = Math.max(0, Math.abs(z - RUNWAY.z) - RUNWAY.len / 2 - 250);
      const f = smooth(0, 600, Math.hypot(dx, dz));
      return RUNWAY.h * (1 - f) + h * f;
    };
    const cf = (c, x, y, z, ny) => {
      const v = N.noise(x / 90, z / 90) * 0.04;
      if (y < 6) c.setRGB(0.76 + v, 0.7 + v, 0.52);
      else if (ny < 0.78 || y > 900) c.setRGB(0.42 + v, 0.4 + v, 0.37 + v);
      else c.setRGB(0.25 + v + y * 0.00008, 0.4 + v - y * 0.0001, 0.18 + v);
      if (y > 1150 && ny > 0.7) c.setRGB(0.92, 0.94, 0.97);
    };
    this.terrain = new Terrain({ size: 16000, segments: hq ? 256 : 180, heightFn: hf, colorFn: cf });
    scene.add(this.terrain.mesh);
    const water = new THREE.Mesh(new THREE.PlaneGeometry(80000, 80000), new THREE.MeshPhongMaterial({ color: 0x2e6c96, shininess: 80, specular: 0x88aacc, transparent: true, opacity: 0.92 }));
    water.rotation.x = -Math.PI / 2; water.position.y = 0.5; scene.add(water);
    // forests
    const rng = mulberry(3);
    const trees = makeTrees(hq ? 4000 : 2000, r => {
      const x = (r() - 0.5) * 12000, z = (r() - 0.5) * 12000, y = this.terrain.height(x, z);
      if (y < 15 || y > 700 || Math.abs(x - RUNWAY.x) < 300 && Math.abs(z - RUNWAY.z) < 1700) return null;
      return N.fbm(x / 900, z / 900, 3) > 0.05 ? { x, y, z } : null;
    }, rng, [3, 5.5]);
    scene.add(trees.group);
    this.buildAirfield();

    this.fx = new FX(scene); this.fx.setGround((x, z) => Math.max(this.terrain.height(x, z), 0));
    this.tracers = new Tracers(300, 0xffd27a, 0.35); scene.add(this.tracers.mesh);
    this.bullets = []; this.missiles = []; this.flares = []; this.planes = [];
    this.flareMesh = new THREE.Group(); scene.add(this.flareMesh);

    this.player = new Aircraft(this, 'player', true);
    this.planes.push(this.player);
    this.pilots = [];
    this.wave = 0; this.kills = 0; this.waveT = 0; this.respawnT = 0;
    this.camMode = 0; this.camPos = new THREE.Vector3(); this.camInit = false;
    this.lockT = 0; this.lockTarget = null; this.selIdx = 0; this.selTarget = null;

    this.spawnPlayer();
    this.hud = game.ui.airHud();
    game.input.setLayout('jet');
    game.input.setTilt(game.settings.control === 'tilt');
    this.audio.engineOn();
    if (opts.combat) { this.nextWave(); }
    else if (!opts.backdrop) this.game.ui.message(opts.runway ? 'Full throttle, then pull up gently' : 'Free flight', 4);
  }

  buildAirfield() {
    const c = document.createElement('canvas'); c.width = 64; c.height = 1024;
    const g = c.getContext('2d'); g.fillStyle = '#3b3d40'; g.fillRect(0, 0, 64, 1024);
    g.fillStyle = '#e8e8e0'; for (let y = 0; y < 1024; y += 64) g.fillRect(30, y, 4, 34);
    g.fillRect(2, 0, 3, 1024); g.fillRect(59, 0, 3, 1024);
    for (let i = 0; i < 6; i++) { g.fillRect(8 + i * 8, 6, 5, 40); g.fillRect(8 + i * 8, 978, 5, 40); }
    const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4;
    const rw = new THREE.Mesh(new THREE.PlaneGeometry(RUNWAY.wid, RUNWAY.len), new THREE.MeshLambertMaterial({ map: tex }));
    rw.rotation.x = -Math.PI / 2; rw.position.set(RUNWAY.x, RUNWAY.h + 0.15, RUNWAY.z); this.scene.add(rw);
    const apron = new THREE.Mesh(new THREE.PlaneGeometry(160, 500), new THREE.MeshLambertMaterial({ color: 0x55585c }));
    apron.rotation.x = -Math.PI / 2; apron.position.set(RUNWAY.x + 130, RUNWAY.h + 0.1, RUNWAY.z); this.scene.add(apron);
    for (let i = 0; i < 4; i++) { const h = makeBuilding(40, 30, 12, 0x8d9296, 0x6c7176); h.position.set(RUNWAY.x + 210, RUNWAY.h, RUNWAY.z - 180 + i * 120); h.rotation.y = Math.PI / 2; this.scene.add(h); }
    const tower = makeBuilding(8, 8, 26, 0xc9c6bd, 0x55595e); tower.position.set(RUNWAY.x + 120, RUNWAY.h, RUNWAY.z + 320); this.scene.add(tower);
  }

  spawnPlayer() {
    const p = this.player; p.reset(); p.grounded = false;
    if (this.opts.runway && !this.opts.combat) {
      p.place(new THREE.Vector3(RUNWAY.x, RUNWAY.h + 1.7, RUNWAY.z + RUNWAY.len / 2 - 120), 0, 0);
      p.grounded = true; p.inp.throttle = 0; this.input.throttle.value = 0;
    } else {
      p.place(new THREE.Vector3(RUNWAY.x, 1400, RUNWAY.z + 1500), 0, 220);
      p.inp.throttle = 0.8; this.input.throttle.value = 0.8;
    }
    this.input.throttle.draw();
    p.mesh.userData.missiles.forEach(m => m.visible = true);
    this.camInit = false;
  }

  nextWave() {
    this.wave++;
    const S = this.setup, waves = S.type === 'waves', n = Math.min(waves ? S.enemies + this.wave - 1 : S.enemies, 10);
    this.game.ui.message(waves ? `Wave ${this.wave}, ${n} bandits` : `${1 + S.wingmen} against ${n}`, 3.5);
    // wingmen join (or rejoin) on your sides
    const have = this.planes.filter(a => a.team === 0 && !a.isPlayer && !a.dead).length;
    for (let i = have; i < S.wingmen; i++) {
      const w = new Aircraft(this, 'player', false, 0), P = this.player, side = i % 2 ? -1 : 1;
      w.place(P.pos.clone().addScaledVector(P.right, side * (70 + 50 * (i >> 1))).addScaledVector(P.fwd, -60), 0, 220);
      w.q.copy(P.q); w.updateAxes(); w.vel.copy(w.fwd).multiplyScalar(220);
      this.planes.push(w); this.pilots.push(new Pilot(w, 0.55));
    }
    for (let i = 0; i < n; i++) {
      const ac = new Aircraft(this, 'enemy', false);
      const ang = Math.random() * Math.PI * 2, d = 5500 + Math.random() * 1500;
      const pos = new THREE.Vector3(this.player.pos.x + Math.sin(ang) * d, 1300 + Math.random() * 1800, this.player.pos.z + Math.cos(ang) * d);
      pos.x = clamp(pos.x, -6000, 6000); pos.z = clamp(pos.z, -6000, 6000);
      const head = Math.atan2(-(this.player.pos.x - pos.x), -(this.player.pos.z - pos.z));
      ac.place(pos, head, 230);
      this.planes.push(ac);
      this.pilots.push(new Pilot(ac, clamp(SKILL[S.skill] + (waves ? this.wave * 0.06 : 0) + Math.random() * 0.2, 0, 1)));
    }
    // rearm
    const p = this.player; if (!p.dead) { p.missiles = 6; p.flares = 30; p.ammo = 510; p.hp = Math.max(p.hp, 100); p.mesh.userData.missiles.forEach(m => m.visible = true); }
  }

  onKill(ac, by) {
    if (ac === this.player) { this.deaths = (this.deaths || 0) + 1; this.game.ui.message('Shot down', 3, 'bad'); this.respawnT = 3.5; }
    else if (by === this.player) { this.kills++; this.game.ui.message('Splash one', 2, 'good'); this.audio.beep(1400, 0.15, 0.15); }
  }
  onCrash(ac) { if (ac === this.player && this.respawnT <= 0) { this.game.ui.message('Crashed', 3, 'bad'); this.respawnT = 3.5; } }
  onLand(ac) { if (ac === this.player && !this._landedMsg) { this.game.ui.message('Touchdown', 2, 'good'); this._landedMsg = true; setTimeout(() => this._landedMsg = false, 8000); } }

  // ----- player controls
  controls(dt) {
    const inp = this.input, p = this.player, S = this.game.settings;
    inp.update();
    let pitch, roll;
    if (S.control === 'tilt' && inp.tilt.ok) { roll = inp.tilt.roll; pitch = inp.tilt.pitch; }
    else { roll = inp.jStick.x; pitch = inp.jStick.y; }
    // keyboard fallback
    if (inp.key('KeyA')) roll = -1; if (inp.key('KeyD')) roll = 1;
    if (inp.key('KeyW')) pitch = -1; if (inp.key('KeyS')) pitch = 1;
    if (S.invert) pitch = -pitch;
    const curve = v => Math.sign(v) * Math.pow(Math.abs(v), 1.4);
    const sens = S.sensitivity;
    p.inp.roll = clamp(curve(roll) * sens, -1, 1);
    p.inp.pitch = clamp(curve(pitch) * sens, -1, 1);
    p.inp.yaw = 0;
    if (inp.key('KeyQ')) p.inp.yaw = -1; if (inp.key('KeyE')) p.inp.yaw = 1;
    if (inp.key('ShiftLeft')) inp.throttle.value = Math.min(1, inp.throttle.value + dt * 0.5), inp.throttle.draw();
    if (inp.key('ControlLeft')) inp.throttle.value = Math.max(0, inp.throttle.value - dt * 0.5), inp.throttle.draw();
    p.inp.throttle = inp.throttle.value;
    const B = inp.jb;
    if ((B.gun.down || inp.key('Space')) && p.fireGun(dt)) this.audio.cannon();
    if (B.msl.pressed || inp.key('KeyF') && !this._kf) {
      const t = this.lockTarget && this.lockT >= 1 ? this.lockTarget : null;
      if (p.fireMissile(t)) this.game.ui.message(t ? 'Fox two' : 'Fired without a lock', 1.2);
    }
    this._kf = inp.key('KeyF');
    if (B.flr.down || inp.key('KeyR')) p.dropFlares();
    if (B.cam.pressed || (inp.key('KeyC') && !this._kc)) this.camMode = (this.camMode + 1) % 3;
    this._kc = inp.key('KeyC');
    if (B.tgt.pressed) this.cycleTarget();
    if (B.recal.pressed) { inp.calibrate(); this.game.ui.message('This is level now', 1); }
    if (B.pause.pressed) this.game.pause();
  }

  cycleTarget() {
    const ens = this.planes.filter(o => o.team !== 0 && !o.dead);
    if (!ens.length) return;
    this.selIdx = (this.selIdx + 1) % ens.length; this.selTarget = ens[this.selIdx]; this.lockT = 0;
  }

  updateLock(dt) {
    const p = this.player;
    if (p.dead) { this.lockT = 0; this.lockTarget = null; return; }
    // candidate: selected target if in seeker cone, else best in cone
    let cand = null, best = 0.94;
    const cone = Math.cos(0.33);
    const consider = o => {
      if (o.dead || o.team === 0) return;
      const d = _v.copy(o.pos).sub(p.pos), dist = d.length();
      if (dist > 5000 || dist < 250) return;
      const c = p.fwd.dot(d.divideScalar(dist));
      if (c > cone && (c > best || o === this.selTarget)) { best = o === this.selTarget ? 2 : c; cand = o; }
    };
    for (const o of this.planes) consider(o);
    if (cand !== this.lockTarget) { this.lockTarget = cand; this.lockT = 0; }
    if (cand) this.lockT += dt;
    this.audio.tone('seek', !!cand && this.lockT < 1 && p.missiles > 0);
    this.audio.tone('lock', !!cand && this.lockT >= 1 && p.missiles > 0);
    const warn = this.missiles.some(m => m.target === p && m.owner !== p && m.pos.distanceTo(p.pos) < 4000);
    this.audio.tone('warn', warn && !p.dead);
    this.missileWarn = warn;
  }

  update(dt) {
    this.time += dt;
    this.controls(dt);
    for (const pl of this.pilots) pl.update(dt, this);
    for (const a of this.planes) if (a.alive) a.physics(dt);
    // bullets
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      b.prev.copy(b.pos); b.vel.y -= G * dt; b.pos.addScaledVector(b.vel, dt); b.life -= dt;
      let hit = false;
      for (const a of this.planes) {
        if (a === b.owner || !a.alive || a.team === b.owner.team) continue;
        // segment-sphere test
        const ab = _v.copy(b.pos).sub(b.prev), ap = _v2.copy(a.pos).sub(b.prev);
        const t = clamp(ap.dot(ab) / Math.max(ab.lengthSq(), 1e-6), 0, 1);
        if (_v3.copy(b.prev).addScaledVector(ab, t).distanceToSquared(a.pos) < 7.5 * 7.5) {
          a.damage(7, b.owner); hit = true; this.fx.spark(_v3);
          if (b.owner === this.player) { this.audio.hit(); this.game.ui.hitmark(); }
          break;
        }
      }
      if (!hit && b.pos.y < Math.max(this.terrain.height(b.pos.x, b.pos.z), 0)) { hit = true; this.fx.dust(b.pos, 6); }
      if (hit || b.life <= 0) this.bullets.splice(i, 1);
    }
    this.tracers.sync(this.bullets);
    // missiles
    this.missiles = this.missiles.filter(m => m.update(dt));
    // flares
    for (const f of this.flares) { f.life -= dt; f.vel.y -= G * dt * 0.5; f.vel.multiplyScalar(1 - dt * 0.6); f.pos.addScaledVector(f.vel, dt); this.fx.flareGlow(f.pos); }
    this.flares = this.flares.filter(f => f.life > 0);
    for (const a of this.planes) a.flareT -= dt;
    // clean up destroyed enemies
    for (let i = this.planes.length - 1; i >= 0; i--) {
      const a = this.planes[i];
      if (a.isPlayer) continue;
      if (!a.alive) { a.deadT += dt; if (a.deadT > 2) { this.scene.remove(a.mesh); this.planes.splice(i, 1); this.pilots = this.pilots.filter(p => p.ac !== a); } }
    }
    this.updateLock(dt);
    // waves
    if (this.opts.combat && this.setup.type === 'battle') {
      if (!this.planes.some(a => a.team === 1 && !a.dead)) {
        if (!this.waveT) this.game.ui.message('Victory', 3, 'good');
        this.waveT += dt;
        if (this.waveT > 3) { this.game.endBattle(true, [['Your kills', this.kills], ['Times shot down', this.deaths || 0], ['Wingmen left', this.planes.filter(a => a.team === 0 && !a.isPlayer && !a.dead).length], ['Time', Math.floor(this.time / 60) + ':' + String(Math.floor(this.time % 60)).padStart(2, '0')]]); return; }
      }
    } else if (this.opts.combat && !this.planes.some(a => a.team === 1)) {
      this.waveT += dt; if (this.waveT > 4) { this.waveT = 0; this.nextWave(); }
    }
    // player respawn
    if (this.respawnT > 0) { this.respawnT -= dt; if (this.respawnT <= 0) { if (!this.player.alive) { this.player.mesh.visible = true; } this.player.alive = true; this.spawnPlayer(); } }
    this.audio.engine(this.player.dead ? 0 : this.player.inp.throttle, this.player.ab, this.player.speed);
    this.fx.update(dt);
    this.updateCamera(dt);
    this.drawHud();
  }

  updateCamera(dt) {
    const p = this.player, cam = this.camera;
    if (this.camMode === 1) {
      cam.position.copy(p.pos).addScaledVector(p.up, 0.95).addScaledVector(p.fwd, -3.6);
      cam.quaternion.copy(p.q); cam.fov = 75; p.mesh.visible = false;
    } else {
      if (p.alive) p.mesh.visible = true;
      const dist = this.camMode === 2 ? 60 : 24, h = this.camMode === 2 ? 14 : 5.5;
      const target = _v.copy(p.pos).addScaledVector(p.fwd, -dist).addScaledVector(p.up, h);
      if (!this.camInit) { this.camPos.copy(target); this.camInit = true; }
      this.camPos.lerp(target, clamp(dt * 9, 0, 1));
      cam.position.copy(this.camPos);
      cam.up.copy(p.up);
      cam.lookAt(_v2.copy(p.pos).addScaledVector(p.fwd, 40).addScaledVector(p.up, 2));
      cam.fov = 65 + clamp((p.speed - 200) / 25, 0, 10);
      // camera never goes below ground
      const gh = Math.max(this.terrain.height(cam.position.x, cam.position.z), 0) + 2;
      if (cam.position.y < gh) cam.position.y = gh;
    }
    const sh = this.fx.shake * 0.6; if (sh > 0.01) cam.position.add(_v.set((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh));
    cam.updateProjectionMatrix();
    this.audio.setListener(cam.position, cam.getWorldDirection(_v3));
    // jets roaring past
    for (const a of this.planes) {
      if (a === p || !a.alive) continue;
      const d = a.pos.distanceTo(cam.position); a.flyCd = (a.flyCd || 0) - dt;
      if (d < 160 && a.flyCd <= 0 && _v.copy(a.vel).sub(p.vel).length() > 90) { a.flyCd = 4; this.audio.flyby(a.pos, 1 - d / 200); }
    }
  }

  project(p, out) {
    _v.copy(p).project(this.camera);
    const behind = _v.z > 1;
    out.x = (_v.x * 0.5 + 0.5) * innerWidth; out.y = (-_v.y * 0.5 + 0.5) * innerHeight; out.behind = behind;
    return out;
  }

  drawHud() {
    const H = this.hud, p = this.player;
    const e = new THREE.Euler().setFromQuaternion(p.q, 'YXZ');
    const hdg = ((-e.y * 180 / Math.PI) % 360 + 360) % 360;
    H.set({
      speed: Math.round(p.speed * KTS), alt: Math.round(p.pos.y), hdg: Math.round(hdg),
      g: p.g.toFixed(1), thr: p.inp.throttle, ab: p.ab,
      ammo: p.ammo, msl: p.missiles, flr: p.flares, hp: Math.max(0, p.hp),
      kills: this.kills, wave: this.opts.combat && this.setup.type === 'waves' ? this.wave : 0,
      left: this.opts.combat && this.setup.type === 'battle' ? this.planes.filter(a => a.team === 1 && !a.dead).length : -1,
      stall: p.stall && !p.dead, pullup: !p.dead && !p.grounded && (p.pos.y - p.groundAt(p.pos.x, p.pos.z) < 250 && p.vel.y < -25 || p.pos.y - p.groundAt(p.pos.x, p.pos.z) + p.vel.y * 4 < 0),
      warn: this.missileWarn, cockpit: this.camMode === 1,
    });
    const cd = this.camera.getWorldDirection(_v3), ce = new THREE.Euler().setFromQuaternion(this.camera.quaternion, 'YXZ'); H.ladder(ce.z, Math.asin(clamp(cd.y, -1, 1)) * 57.296, innerHeight / this.camera.fov);
    // pipper & flight-path marker
    const o = {};
    this.project(_v2.copy(p.pos).addScaledVector(p.fwd, 600), o); H.pipper(o);
    this.project(_v2.copy(p.pos).addScaledVector(p.vel, 3), o); H.fpm(o);
    // target boxes
    const boxes = [];
    for (const a of this.planes) {
      if (a.team === 0 || !a.alive) continue;
      this.project(a.pos, o);
      boxes.push({ x: o.x, y: o.y, behind: o.behind, dist: a.pos.distanceTo(p.pos), lock: a === this.lockTarget ? (this.lockT >= 1 ? 2 : 1) : 0, sel: a === this.selTarget, dead: a.dead });
    }
    H.targets(boxes);
    // radar
    H.radar(this.planes.filter(a => a.alive && a !== p).map(a => ({ dx: a.pos.x - p.pos.x, dz: a.pos.z - p.pos.z, team: a.team })).concat(this.missiles.filter(m => m.target === p).map(m => ({ dx: m.pos.x - p.pos.x, dz: m.pos.z - p.pos.z, team: 2 }))), e.y);
  }

  resize(w, h) { this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.fx.setScale(h, this.camera.fov); }
  dispose() {
    this.audio.silence();
    this.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); } });
    this.hud.remove();
  }
}
