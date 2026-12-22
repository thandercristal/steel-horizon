// The view of a man who carries weight: seen from his eyes, not from a camera on his chest.
// The gun goes where you aim at once; the head follows a moment later, nods with every step, sinks when he lands, leans into turns, breathes, and is thrown about by hits and blasts.
// Whatever the head does, the gun keeps pointing where you aim, and the bullets follow the gun.
import * as THREE from 'three';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, D = Math.PI / 180;
export const FEEL = { off: 0, light: 0.5, full: 1 };
class Spring { // pulled back to its target, overshooting a little
  constructor(w, z) { this.w = w; this.z = z; this.x = 0; this.v = 0; this.to = 0; }
  step(dt) { this.v += ((this.to - this.x) * this.w * this.w - 2 * this.z * this.w * this.v) * dt; this.x += this.v * dt; }
}
export class Feel {
  constructor() {
    this.s = { nod: new Spring(11, 0.5), turn: new Spring(12, 0.55), roll: new Spring(9, 0.5), x: new Spring(10, 0.55), y: new Spring(12, 0.5), z: new Spring(10, 0.6), gx: new Spring(13, 0.6), gy: new Spring(13, 0.6) };
    this.q = new THREE.Quaternion(); this.aim = new THREE.Quaternion(); this.rel = new THREE.Quaternion(); this.e = new THREE.Euler(0, 0, 0, 'YXZ'); this.ex = 0; this.bp = 0; this.on = false; this.K = 0; this.reset(null);
  }
  reset(p) { this.live = false; if (p) { this.yaw = this.ly = p.yaw; this.pitch = p.pitch; } this.vy = this.vp = 0; for (const k in this.s) { this.s[k].x = this.s[k].v = this.s[k].to = 0; } this.pv = [0, 0]; this.fall = 0; this.vault = false; this.cr = false; }
  // ---------- things that happen to him. dir: which way it pushes, in the world
  local(p, dir) { const s = Math.sin(p.yaw), c = Math.cos(p.yaw); return [dir.x * c - dir.z * s, dir.x * s + dir.z * c]; }
  hurt(p, dir) { if (!this.live) return; const [x, z] = dir ? this.local(p, dir) : [Math.random() - 0.5, 0.7], K = this.K, S = this.s; S.turn.v -= x * 1.5 * K; S.nod.v += z * 1.15 * K; S.roll.v -= (x + (Math.random() - 0.5) * 0.7) * 1.7 * K; S.y.v -= 0.35 * K; S.gx.v -= x * 0.4 * K; S.gy.v += (0.2 + Math.random() * 0.25) * K; }
  blast(p, dir, a) { if (!this.live || a <= 0) return; const [x, z] = this.local(p, dir), K = this.K * Math.min(1, a), S = this.s, r = () => Math.random() - 0.5; S.turn.v += (-x * 1.6 + r() * 1.3) * K; S.nod.v += (z * 1.5 + r()) * K; S.roll.v += (-x * 1.8 + r() * 2.4) * K; S.y.v -= 0.9 * K; S.x.v += x * 0.7 * K; S.gx.v += r() * 0.7 * K; S.gy.v += r() * 0.7 * K; }
  shot(kick, ads) { if (!this.live) return; const K = this.K * (1 - ads * 0.45) * Math.min(2.2, kick), S = this.s; S.nod.v += 0.085 * K; S.roll.v += (Math.random() - 0.5) * 0.42 * K; S.z.v += 0.1 * K; }
  // m: the ground mode. Works out where the eyes are and look; fills aim (where the gun points) and rel (the same, seen from the head)
  update(dt, m, level) {
    const p = m.player, K = this.K = FEEL[level] === undefined ? 0.5 : FEEL[level], S = this.s; if (!K || p.vehicle || p.dead || p.downed) { if (this.on || this.live) this.reset(p); this.on = false; return false; }
    if (!this.live || Math.abs(p.yaw - this.ly) > 0.7) { this.reset(p); this.live = true; } this.on = true; const ads = m.ads, scoped = m.gun.d.scope ? clamp((ads - 0.3) / 0.5, 0, 1) : 0, calm = (1 - ads * 0.62) * (1 - scoped * 0.8), mv = Math.hypot(p.vel.x, p.vel.z), amp = clamp(mv / 4.6, 0, 1.15), dtt = Math.max(dt, 1e-3);
    // starting, stopping, changing direction: the head stays behind, then catches up
    { const [r, b] = this.local(p, { x: p.vel.x, z: p.vel.z }), dr = clamp(r - this.pv[0], -3, 3), df = clamp(-(b - this.pv[1]), -3, 3); this.pv = [r, b]; S.nod.v += df * 0.11 * K * calm; S.roll.v -= dr * 0.1 * K * calm; S.x.v -= dr * 0.11 * K; S.z.v += df * 0.11 * K; S.roll.to = (clamp((p.yaw - this.ly) / dtt * 0.014, -0.045, 0.045) - r * 0.0055) * K * calm; } this.ly = p.yaw;
    // landing, climbing, ducking
    if ((p.vy || 0) < this.fall) this.fall = p.vy; else if (!p.vy && this.fall < -2) { const f = Math.min(1.2, -this.fall / 8); S.y.v -= 1.7 * f * K; S.nod.v -= 1.15 * f * K; S.roll.v += (Math.random() < 0.5 ? -1 : 1) * 0.6 * f * K; this.fall = 0; } else if (!p.vy) this.fall = 0;
    if (!!p.vault !== this.vault) { this.vault = !!p.vault; if (this.vault) { S.nod.v -= 1.3 * K; S.roll.v += (Math.random() < 0.5 ? -1 : 1) * 1.2 * K; } else { S.y.v -= 0.8 * K; S.nod.v += 0.5 * K; } } if (m.crouching !== this.cr) { this.cr = m.crouching; S.nod.v += (this.cr ? -0.42 : 0.3) * K; S.roll.v += 0.25 * K; }
    // breath: heavier the longer he has been sprinting
    this.ex = clamp(this.ex + (m.sprinting && mv > 4 ? dt / 7 : -dt / 9), 0, 1); this.bp += dt * (1.5 + this.ex * 3.1); const br = Math.sin(this.bp), ex = this.ex;
    // steps: a dip on each foot, the weight going from side to side
    const ph = m.bob, st = Math.abs(Math.sin(ph)), side = Math.cos(ph), run = m.sprinting ? 1.45 : 1, A = amp * K * calm * run;
    for (let n = Math.max(1, Math.ceil(dt / 0.009)), h = dt / n, i = 0; i < n; i++) {
      for (const k in S) S[k].step(h);
      const w = (30 - 16 * K) * (1 + ads * 0.3), z = 1 - 0.26 * K; this.vy += ((p.yaw - this.yaw) * w * w - 2 * z * w * this.vy) * h; this.yaw += this.vy * h; this.vp += ((p.pitch - this.pitch) * w * w - 2 * z * w * this.vp) * h; this.pitch += this.vp * h;
    }
    const max = (6 * (1 - ads) + 1.8 * ads) * D * K * (1 - scoped) + 1e-5, cy = clamp(this.yaw, p.yaw - max, p.yaw + max), cp = clamp(this.pitch, p.pitch - max, p.pitch + max); if (cy !== this.yaw) { this.yaw = cy; this.vy *= 0.6; } if (cp !== this.pitch) { this.pitch = cp; this.vp *= 0.6; }
    const lim = (v, a) => clamp(v, -a, a), q = 1 - scoped * 0.85, nod = lim(S.nod.x, 0.13) * q + (0.003 + ex * 0.009) * br * K * calm - (st - 0.6) * 0.012 * A, turn = lim(S.turn.x, 0.13) * q + side * 0.004 * A, roll = lim(S.roll.x, 0.16) * q + side * 0.02 * A;
    this.pos = [lim(S.x.x, 0.09) + side * 0.032 * A, lim(S.y.x, 0.17) + (Math.pow(st, 0.75) - 0.6) * 0.085 * A + br * (0.006 + ex * 0.013) * K * calm, lim(S.z.x, 0.09)]; // right, up, back
    const sw = (0.0017 + ex * 0.006) * (0.5 + 0.5 * K) * (ads > 0.5 ? 0.6 : 1) * (m.crouching ? 0.6 : 1) * (1 + m.supp * 1.6) * (scoped > 0.5 ? 0.55 : 1), gx = Math.sin(this.bp * 0.5) * sw + lim(S.gx.x, 0.03), gy = br * sw * 0.8 + lim(S.gy.x, 0.03);
    this.view = this.e.set(this.pitch + nod, this.yaw + turn, roll).clone(); this.aim.setFromEuler(this.e.set(p.pitch + gy, p.yaw + gx, roll * 0.35)); return true;
  }
  // after the camera has its final turn
  settle(cam) { this.rel.copy(cam.quaternion).invert().multiply(this.aim); }
}
