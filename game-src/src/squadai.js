// Squad-level tactics: shared contacts, bounding overwatch, flanking, suppressive fire, casualty care, callouts.
import * as THREE from 'three';
import { poseSoldier } from './models.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
export const active = u => u && !u.dead && !u.downed;
function turnTo(a, b, k) { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + clamp(d, -k, k); }
const flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

const FOLLOW_SLOTS = [[-3.5, 5], [3.5, 5.5], [0, 9], [-6, 10], [6, 10.5], [0, 14]];
const WEDGE = [[0, 0], [-5, 5], [5, 5], [-10, 10], [10, 10], [0, 9]];

export class Squad {
  // auto: fights on its own (every enemy squad, and friendly squads other than yours)
  constructor(mode, team, name, auto = team === 1) {
    this.mode = mode; this.team = team; this.name = name; this.auto = auto;
    this.members = []; this.contacts = new Map();
    this.order = auto ? 'assault' : 'follow'; this.anchor = new THREE.Vector3();
    this.boundTeam = 'A'; this.boundT = 0; this.contactT = 0; this.flank = null; this.thinkT = 0;
    this.threat = null; this.replanT = 0;
  }
  add(u) { u.squad = this; u.ft = this.members.length % 2 === 0 ? 'A' : 'B'; this.members.push(u); }
  alive() { return this.members.filter(active); }
  leader() { return this.alive()[0] || null; }
  centroid(out) { const a = this.alive(); out.set(0, 0, 0); if (!a.length) return out; for (const u of a) out.add(u.pos); return out.divideScalar(a.length); }

  report(enemy, by) {
    const now = this.mode.time;
    let c = this.contacts.get(enemy);
    if (!c) {
      c = { unit: enemy, pos: enemy.pos.clone(), t: now, first: now };
      this.contacts.set(enemy, c);
      if (!this.auto) this.mode.callContact(by, enemy);
    }
    c.pos.copy(enemy.pos); c.t = now;
  }

  think(dt) {
    const M = this.mode, now = M.time, alive = this.alive();
    for (const [e, c] of this.contacts) if (!active(e) || now - c.t > 25) this.contacts.delete(e);
    if (!alive.length) return;
    const cen = this.centroid(new THREE.Vector3());
    // primary threat: freshest-nearest contact
    let best = null, bs = 1e9;
    for (const c of this.contacts.values()) { const s = flat(c.pos, cen) + (now - c.t) * 6; if (s < bs) { bs = s; best = c; } }
    this.threat = best;

    // casualty care: one medic per downed squadmate (the player counts for the friendly squad)
    const patients = this.members.filter(u => u.downed && !u.dead);
    if (!this.auto && M.player.downed && !M.player.dead) patients.push(M.player);
    for (const pt of patients) {
      if (pt.medic && active(pt.medic) && pt.medic.order && pt.medic.order.type === 'revive') continue;
      let med = null, md = 70;
      for (const u of alive) { if (u.order && u.order.type === 'revive') continue; const d = flat(u.pos, pt.pos); if (d < md) { md = d; med = u; } }
      if (med) { pt.medic = med; med.order = { type: 'revive', target: pt }; if (this.team === 0) M.callout(med, pt === M.player ? "Hang on, I'm coming to you!" : `Man down! I've got ${pt.name}.`); }
    }

    // last survivors (or a wave dragging on) stop camping and push in
    if (this.team === 1 && ((alive.length === 1 && M.enemyLeft <= 3) || M.time - (M.waveStart || 0) > 150)) {
      const tgt = active(M.player) ? M.player.pos : (best ? best.pos : null);
      if (tgt) for (const u of alive) if (!u.order || u.order.type !== 'revive') { if (!u.order || u.order.type !== 'goto' || flat(u.order.point, tgt) > 10) u.order = { type: 'goto', point: tgt.clone() }; }
      if (tgt) return;
    }
    if (best) {
      this.contactT += dt;
      const dist = flat(cen, best.pos);
      const advancing = this.auto ? dist > (M.enemyLeft <= 3 ? 12 : 28) : this.order === 'move' && flat(cen, this.anchor) > 8;
      // ---- flanking: if the fight stalls, team B swings around
      if (!this.flank && this.contactT > 14 && alive.length >= 3 && (this.auto || this.order === 'move') && dist > 25 && dist < 160 && Math.random() < 0.35) {
        const dir = _a.copy(best.pos).sub(cen).setY(0).normalize();
        const side = Math.random() < 0.5 ? 1 : -1, perp = _b.set(-dir.z * side, 0, dir.x * side);
        const p = best.pos.clone().addScaledVector(perp, 32).addScaledVector(dir, -8);
        this.flank = { side, point: p, t: 0 };
        if (this.team === 0) M.callout(alive.find(u => u.ft === 'B') || alive[0], `Flanking ${side > 0 ? 'right' : 'left'}!`);
      }
      if (this.flank) { this.flank.t += dt; if (this.flank.t > 30) this.flank = null; }
      // ---- bounding overwatch
      this.boundT += dt;
      const movers = alive.filter(u => u.ft === this.boundTeam && !(this.flank && u.ft === 'B') && !(u.order && u.order.type === 'revive'));
      const moversDone = movers.every(u => u.order && u.order.type === 'cover' && flat(u.pos, u.order.point) < 1.2);
      if (advancing && (moversDone || this.boundT > 9)) {
        this.boundTeam = this.boundTeam === 'A' ? 'B' : 'A'; this.boundT = 0;
        const next = alive.filter(u => u.ft === this.boundTeam && !(this.flank && u.ft === 'B'));
        if (this.team === 0 && next.length && Math.random() < 0.6) M.callout(next[0], Math.random() < 0.5 ? 'Moving!' : 'Covering, move up!');
        for (const u of next) { if (u.order && u.order.type === 'revive') continue; const c = M.findCover(u, best.unit, true); u.order = c ? { type: 'cover', point: c.p, cover: c } : { type: 'goto', point: stepToward(u.pos, best.pos, 12) }; }
      }
      for (const u of alive) {
        if (u.order && u.order.type === 'revive') continue;
        if (this.flank && u.ft === 'B') {
          if (flat(u.pos, this.flank.point) > 4) u.order = { type: 'flank', point: this.flank.point };
          else { const c = M.findCover(u, best.unit, true); u.order = c ? { type: 'cover', point: c.p, cover: c } : { type: 'overwatch' }; }
          continue;
        }
        if (advancing) {
          if (u.ft === this.boundTeam) {
            if (!u.order || (u.order.type !== 'cover' && u.order.type !== 'goto')) { const c = M.findCover(u, best.unit, true); u.order = c ? { type: 'cover', point: c.p, cover: c } : { type: 'goto', point: stepToward(u.pos, best.pos, 12) }; }
          } else if (!u.order || u.order.type === 'form' || u.order.type === 'goto' || u.order.type === 'flank') u.order = { type: 'overwatch' };
        }
        else if (!u.order || u.order.type === 'form' || u.order.type === 'goto' || (u.order.type === 'cover' && u.supp > 0.6 && u.order.cover && !M.coverGood(u.order.cover, best.unit))) {
          // hold: take cover near the anchor (player / hold point / our position)
          const c = M.findCover(u, best.unit, false, this.auto ? null : this.anchorFor(u));
          u.order = c ? { type: 'cover', point: c.p, cover: c } : { type: 'overwatch' };
        }
      }
    } else {
      this.contactT = 0; this.flank = null;
      // ---- no contact: move in formation
      if (this.auto) {
        this.replanT -= dt;
        if (this.replanT <= 0) {
          this.replanT = 10 + Math.random() * 6;
          const foes = M.foesOf(this.team), f = foes.length ? foes[Math.floor(Math.random() * foes.length)].pos : _a.set(0, 0, 0);
          this.anchor.set(f.x + (Math.random() - 0.5) * 50, 0, f.z + (Math.random() - 0.5) * 50);
        }
      } else if (this.order === 'follow') this.anchor.copy(M.player.pos);
      const lead = alive[0];
      const fwd = !this.auto && this.order === 'follow' ? M.player.yaw : Math.atan2(-(this.anchor.x - (lead ? lead.pos.x : 0)), -(this.anchor.z - (lead ? lead.pos.z : 0)));
      alive.forEach((u, i) => {
        if (u.order && u.order.type === 'revive') return;
        const slot = (this.auto ? WEDGE : FOLLOW_SLOTS)[i % 6];
        const s = Math.sin(fwd), c = Math.cos(fwd);
        const base = !this.auto || i === 0 ? this.anchor : lead.pos;
        const ox = slot[0] * c + slot[1] * s, oz = -slot[0] * s + slot[1] * c;
        const target = this.auto && i === 0 ? this.anchor : new THREE.Vector3(base.x + ox, 0, base.z + oz);
        u.order = { type: 'form', point: target.clone ? target.clone() : target };
      });
    }
  }
}

function stepToward(from, to, d) { const v = _c.copy(to).sub(from).setY(0); const L = v.length(); return from.clone().addScaledVector(v.normalize(), Math.min(d, Math.max(0, L - 15))); }

// Formation anchor for friendlies (near the player or hold/move point)
Squad.prototype.anchorFor = function () { return this.order === 'follow' ? this.mode.player.pos : this.anchor; };

// ======================= per-soldier brain =======================
export function aiUpdate(M, u, dt) {
  if (u.dead) { u.deadT += dt; poseSoldier(u.mesh, 0, 0, 0, 0, u.deadT * 2.5); return; }
  if (u.downed) { downedUpdate(M, u, dt); return; }
  u.supp = Math.max(0, u.supp - dt * 0.35);
  const sq = u.squad, eye = u.eye(new THREE.Vector3());
  u.thinkT -= dt;
  if (u.thinkT <= 0) {
    u.thinkT = 0.25 + Math.random() * 0.15;
    let best = null, bd = 1e9;
    const fwdX = -Math.sin(u.yaw), fwdZ = -Math.cos(u.yaw);
    for (const o of M.foesOf(u.team)) {
      const dx = o.pos.x - u.pos.x, dz = o.pos.z - u.pos.z, d = Math.hypot(dx, dz);
      if (d > 230) continue;
      const known = sq && sq.contacts.has(o);
      const inFov = (dx * fwdX + dz * fwdZ) / d > -0.25 || d < 12 || known;
      if (!inFov || d > 200 * (o.crouch > 0.5 ? 0.65 : 1)) continue;
      if (M.los(eye, o.chest(_a)) && d < bd) { bd = d; best = o; }
    }
    if (best) {
      if (best !== u.target) { u.target = best; u.react = 0.3 + (1 - u.skill) * 0.8 + Math.random() * 0.3; }
      u.seen = 1; if (sq) sq.report(best, u);
    } else { u.seen = Math.max(-10, u.seen - 0.25); if (u.target && !active(u.target)) u.target = null; }
    if (sq) sq.thinkT -= 0.3;
  }
  if (sq && sq.thinkT <= 0) { sq.thinkT = 0.5; sq.think(0.5); }

  // ---- movement from orders
  const o = u.order || { type: 'overwatch' };
  let goal = null, run = false, tol = 0.8;
  if (o.type === 'revive') {
    const pt = o.target;
    if (!pt.downed || pt.dead) { u.order = null; }
    else if (flat(u.pos, pt.pos) > 1.1) { goal = pt.pos; run = true; tol = 1.0; }
    else {
      u.reviving = pt; pt.beingRevived = true; pt.reviveT = (pt.reviveT || 0) + dt;
      u.yaw = turnTo(u.yaw, Math.atan2(-(pt.pos.x - u.pos.x), -(pt.pos.z - u.pos.z)), dt * 5);
      if (pt.reviveT >= 4) { M.revive(pt, u); u.order = null; u.reviving = null; }
    }
  } else if (o.point) {
    goal = o.point; const d = flat(u.pos, goal);
    run = o.type === 'flank' || (o.type !== 'form' && d > 5) || (o.type === 'form' && d > 14);
    if (o.type === 'form' && d < 2.5) goal = null;
  }
  if (o.type !== 'revive' && u.reviving) { u.reviving.beingRevived = false; u.reviving = null; }
  let moving = 0; u.vel.set(0, 0, 0);
  if (goal) {
    let dx = goal.x - u.pos.x, dz = goal.z - u.pos.z, d = Math.hypot(dx, dz);
    if (d > tol) {
      u.navT = (u.navT || 0) - dt;
      // route: straight when it's open, otherwise around walls and through doors (two searches per frame at most, shared)
      const W = M.world, moved = !u.navGoal || Math.hypot(u.navGoal.x - goal.x, u.navGoal.z - goal.z) > 2.5;
      if ((u.navT <= 0 || (moved && u.navT < 0.6)) && W.budget > 0) { u.navT = 1.2 + Math.random() * 0.6; u.navGoal = { x: goal.x, z: goal.z }; u.route = W.path(u.pos, goal); if (u.route) W.budget--; }
      while (u.route && u.route.length && flat(u.pos, u.route[0]) < 0.45) u.route.shift();
      u.way = u.route && u.route.length ? u.route[0] : null;
      if (u.way) { dx = u.way.x - u.pos.x; dz = u.way.z - u.pos.z; d = Math.hypot(dx, dz) || 1; }
      const sp = run ? 4.9 : 2.7;
      const before = _b.copy(u.pos);
      u.pos.x += dx / d * sp * dt; u.pos.z += dz / d * sp * dt;
      M.collide(u.pos);
      const prog = Math.hypot(u.pos.x - before.x, u.pos.z - before.z);
      u.vel.set(u.pos.x - before.x, 0, u.pos.z - before.z).divideScalar(dt);
      moving = prog / dt;
      if (prog < sp * dt * 0.3) { u.stuckT += dt; if (u.stuckT > 1.2) { u.pos.x += (Math.random() - 0.5) * 0.8; u.pos.z += (Math.random() - 0.5) * 0.8; M.collide(u.pos); if (u.stuckT > 3) { u.stuckT = 0; u.order = null; u.route = null; u.navT = 0; } } } else u.stuckT = 0;
      if (!(u.target && u.seen > 0 && !run)) u.yaw = turnTo(u.yaw, Math.atan2(-dx, -dz), dt * 6);
    }
  }
  u.moveAmt += (clamp(moving / 4.5, 0, 1) - u.moveAmt) * clamp(dt * 8, 0, 1);
  u.stride += moving * dt * 2.3;

  // ---- combat
  const hasLos = u.target && active(u.target) && u.seen > 0;
  const threat = sq && sq.threat;
  const inCover = o.type === 'cover' && o.point && flat(u.pos, o.point) < 1.2;
  const wantCrouch = (inCover || (o.type === 'overwatch' && u.supp > 0.25) || !!u.reviving) && moving < 0.5;
  u.crouch += ((wantCrouch ? 1 : 0) - u.crouch) * clamp(dt * 6, 0, 1);
  if (u.reloadT > 0) {
    u.reloadT -= dt; if (u.reloadT <= 0) u.mag = 30;
  } else if (!u.reviving && !run) {
    let aimAt = null, suppressive = false;
    if (hasLos) aimAt = u.target.chest(new THREE.Vector3());
    else if (threat && M.time - threat.t < 8 && (o.type === 'overwatch' || inCover) && flat(u.pos, threat.pos) < 160) { aimAt = threat.pos.clone().setY(threat.pos.y + 1.1); suppressive = true; }
    if (aimAt) {
      const dx = aimAt.x - u.pos.x, dz = aimAt.z - u.pos.z, d = Math.hypot(dx, dz);
      u.yaw = turnTo(u.yaw, Math.atan2(-dx, -dz), dt * 5);
      u.pitch = Math.atan2(aimAt.y - eye.y, d);
      u.react -= dt;
      if (u.react <= 0 || suppressive) {
        u.fireT -= dt;
        if (u.burst > 0 && u.fireT <= 0) {
          u.burst--; u.fireT = suppressive ? 0.16 : 0.11; u.mag--;
          u.crouch = Math.min(u.crouch, 0.35); // peek over cover to shoot
          const tgt = hasLos ? u.target : null;
          const err = 0.004 + (1 - u.skill) * 0.012 + u.supp * 0.014 + (moving > 1 ? 0.012 : 0) + (tgt && Math.hypot(tgt.vel.x, tgt.vel.z) > 2 ? 0.007 : 0)
            + (tgt === M.player && M.player.crouch > 0.5 ? 0.004 : 0) + d * 0.00005 + (suppressive ? 0.03 : 0);
          const from = u.eye(new THREE.Vector3());
          const dir = aimAt.sub(from).normalize(); dir.x += gauss() * err; dir.y += gauss() * err * 0.8; dir.z += gauss() * err; dir.normalize();
          M.shoot(u, from, dir, tgt === M.player ? 9 + u.skill * 9 : 16 + u.skill * 8, Math.random() < 0.5);
          M.audio.gunshot(from);
          M.fx.muzzle(u.mesh.userData.muzzle.getWorldPosition(new THREE.Vector3()), 0.35, dir);
          if (u.mag <= 0) { u.reloadT = 2.6; u.burst = 0; if (u.team === 0 && Math.random() < 0.5) M.callout(u, 'Reloading!'); }
        } else if (u.burst <= 0) {
          u.burstGap -= dt;
          if (u.burstGap <= 0) { u.burst = suppressive ? 3 + Math.floor(Math.random() * 4) : 2 + Math.floor(Math.random() * 4); u.burstGap = (suppressive ? 1.4 : 0.6) + Math.random() * 1.2 + u.supp * 1.5; }
        }
      }
      // grenade a target hiding close by
      if (!u.nadeUsed && threat && !hasLos && d > 10 && d < 28 && Math.random() < dt * 0.06) {
        u.nadeUsed = true; M.throwNade(u.eye(new THREE.Vector3()), _a.set(dx, 0, dz).normalize().setY(0.38).normalize(), u);
        if (u.team === 0) M.callout(u, 'Frag out!');
      }
    }
  }
  u.ready = (u.ready || 0) + (((threat || hasLos) ? 1 : 0) - (u.ready || 0)) * clamp(dt * 5, 0, 1);
  u.mesh.position.copy(u.pos); u.mesh.rotation.y = u.yaw;
  poseSoldier(u.mesh, u.stride, u.moveAmt, u.crouch, hasLos || threat ? u.pitch : 0, 0, u.ready);
}

function downedUpdate(M, u, dt) {
  if (!u.beingRevived) u.bleed -= dt;
  u.beingRevived = false; // re-set each frame by a medic who's working on them
  if (u.bleed <= 0) { M.kill(u, u.downedBy); return; }
  u.mesh.position.copy(u.pos); u.mesh.rotation.y = u.yaw;
  // lying, weakly moving
  poseSoldier(u.mesh, 0, 0, 0, 0, 1, 0);
  u.mesh.userData.parts.aim.rotation.x = -0.9 + Math.sin(M.time * 2 + u.pos.x) * 0.15;
}
