// Your own two vehicles. In a conquest or a war they fight on their own ('auto') next to everybody else, until you want something else: attack a spot, follow you, push, wait or fall back. Told to follow, they roll along with you at your speed, each at its own place (Humvee behind you on the left,
// armored vehicle further back on the right), never at your heels and never in your line of fire. When you stop they pull in behind something that hides the hull and turn to
// face the danger. When it gets hot the armored vehicle comes up level with you and the Humvee hangs back.
import * as THREE from 'three';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
// places: [to the right, behind you] in metres
const SPOT = { calm: { humvee: [-6, 10], apc: [6.5, 15] }, hot: { humvee: [-9, 19], apc: [9, 0] }, ride: { humvee: [0, 15], apc: [0, 16] } };
export class Crew {
  constructor(M) { this.M = M; this.mode = M.cq ? 'auto' : 'wait'; this.at = null; this.head = 0; this.vx = this.vz = 0; this.still = 0; this.greet = 7; }
  get list() { return this.M.vehicles.filter(v => v.mine && !v.dead); }
  set(mode) {
    const L = this.list; if (!L.length) return; this.mode = mode; for (const v of L) { v.boss = null; v.halt(); v.roll = false; v.park = v.spot = null; v.turns = 0; }
    const v = L[0], d = v.pos.distanceTo(this.M.player.pos); v.say(mode === 'auto' ? 'Copy, we fight alongside you.' : mode === 'attack' ? 'Copy, attacking there.' : mode === 'follow' ? (d > 45 ? `On our way, ${Math.round(d / 10) * 10} meters out.` : 'Rolling with you.') : mode === 'home' ? 'Copy, falling back.' : 'Copy, waiting here.'); this.head = this.M.player.yaw;
  }
  tick(dt) {
    const P = this.M.player, k = clamp(dt * 1.6, 0, 1); this.vx += (P.vel.x - this.vx) * k; this.vz += (P.vel.z - this.vz) * k; this.sp = Math.hypot(this.vx, this.vz); this.still = this.sp < 0.4 ? this.still + dt : 0;
    const F = this.M.friends, t = F.threat; this.hot = !!t && this.M.time - F.alarm < 12 && flat(t.pos, P.pos) < 220; const to = this.hot ? Math.atan2(P.pos.x - t.pos.x, P.pos.z - t.pos.z) : this.sp > 1.1 ? Math.atan2(-this.vx, -this.vz) : this.look > 2.5 ? P.yaw : this.head; this.look = this.still > 1 && Math.abs(wrap(P.yaw - this.head)) > 0.9 ? (this.look || 0) + dt : this.look > 2.5 && Math.abs(wrap(P.yaw - this.head)) > 0.15 ? this.look : 0; // standing and watching another way for a while counts too
    this.head += clamp(wrap(to - this.head), -0.9 * dt, 0.9 * dt); // your direction, without your looking around
    if (this.greet > 0 && (this.greet -= dt) <= 0 && (this.mode === 'wait' || this.mode === 'auto') && this.list.length) this.list[0].say(this.M.cq ? 'We are with you. Tell us if you want something else.' : 'Parked and ready. Call us when you need us.');
  }
  danger(p) { const g = this.M.friends.guess(40)[0]; return g ? g.eye : V(p.x, p.y + 1.5, p.z - 60); }
  // where this one belongs right now
  spot(v) {
    const M = this.M, P = M.player, S = SPOT[P.vehicle ? 'ride' : this.hot ? 'hot' : 'calm'][v.kind] || [0, 14], s = Math.sin(this.head), c = Math.cos(this.head), n = M.vnav; let p = V(P.pos.x + S[0] * c + S[1] * s, 0, P.pos.z - S[0] * s + S[1] * c);
    if (n.no[n.at(p.x, p.z)]) { let b = null, bd = 1e9; for (const [x, z] of [[S[0] * 0.3, S[1] + 5], [-S[0] * 0.6, S[1] + 6], [0, S[1] + 10], [S[0], S[1] + 8]]) { const q = V(P.pos.x + x * c + z * s, 0, P.pos.z - x * s + z * c), d = flat(q, p) + flat(q, v.pos) * 0.2; if (!n.no[n.at(q.x, q.z)] && d < bd) { bd = d; b = q; } } p = b || n.pos(n.free(p)); } return p;
  }
  // you have stopped: a place close by where the hull is hidden and the gun can still shoot
  cover(v) {
    const M = this.M, P = M.player, n = M.vnav, e = this.danger(v.pos), h = q => { const y = M.terrain.height(q.x, q.z), a = M.los(e, V(q.x, y + 0.9, q.z)), b = M.los(e, V(q.x, y + v.K.H + 0.6, q.z)); return a ? 0 : b ? 9 : 5; }, fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw); let best = null, bs = h(v.pos) + 3.5;
    for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283 + (i % 3), r = 5 + (i % 3) * 5, q = V(v.pos.x + Math.sin(a) * r, 0, v.pos.z + Math.cos(a) * r); if (n.no[n.at(q.x, q.z)] || !n.clear(v.pos, q)) continue; const dx = q.x - P.pos.x, dz = q.z - P.pos.z, d = Math.hypot(dx, dz), f = dx * fx + dz * fz, l = Math.abs(dx * -fz + dz * fx); if (d < 7.5 || d > 30 || (f > 0 && l < 5 + f * 0.25) || M.vehicles.some(o => o !== v && flat(o.pos, q) < 9)) continue; const s = h(q) - r * 0.22; if (s > bs) { bs = s; best = q; } } return best;
  }
  // back and forth, like anybody turning a heavy car round
  face(v, dt, yaw) { const a = wrap(yaw - v.yaw); if (Math.abs(a) < 0.3 || (v.turns || 0) > 7) return; v.tt = (v.tt || 0) - dt; if (v.tt <= 0) { v.tt = 1.7; v.turns = (v.turns || 0) + 1; v.fwd = !v.fwd; } if (v.tt < 0.35) return; const w = v.fwd ? 1.7 : -1.7; v.want = w; v.wantTurn = Math.sign(a) * Math.sign(w); }
  // falling back: to the base, in the war to where the trucks let you out
  back(v) { const w = this.M.war; if (!w || !w.at) return v.home; const k = this.list.indexOf(v); if (!v.bk || flat(v.bk0, w.at) > 5) { v.bk0 = w.at.clone(); v.bk = this.M.vnav.pos(this.M.vnav.free(V(w.at.x + (k ? 11 : -11), 0, w.at.z))); } return v.bk; }
  // on their own: to a place with a good view of what is fought over, far enough to be safe from rockets. After a while to another one, and closer when it is ours
  fight(v, dt) {
    const M = this.M, C = M.cq; let q = null; if (this.mode === 'attack') q = { pos: this.at, r: 0 }; else if (C) q = M.war ? (M.war.op && { pos: M.war.op.q.pos, r: M.war.op.q.r, ours: M.war.op.q.owner === 0 }) : { pos: C.front(0, M.player.pos), r: 30 }; else { const t = M.friends.threat; q = t ? { pos: t.pos, r: 20 } : null; } if (!q || !q.pos) return null;
    if (!v.fp || (v.fpT = (v.fpT || 0) - dt) <= 0 || !v.fq || flat(v.fq, q.pos) > 6 || v.fo !== !!q.ours) { v.fpT = 28 + Math.random() * 22; v.fq = V(q.pos.x, 0, q.pos.z); v.fo = !!q.ours; v.fp = this.post(v, q) || v.fp; } const g = v.fp; if (!g) return null; const d = flat(v.pos, g); if (v.kind === 'truck') return null;
    if (d < 5) { const e = this.foe(v, q); this.face(v, dt, Math.atan2(v.pos.x - e.x, v.pos.z - e.z)); return null; } v.turns = 0; const seen = v.seen && v.target; if (seen && d < 70 && (v.stopT = (v.stopT || 0) + dt) < 7) return null; if (!seen || v.stopT > 12) v.stopT = 0; else v.stopT += dt; return { goal: g, pace: d > 60 && !(v.hotT > M.time) ? v.K.max * 0.6 : 4.5 }; // stops for a moment to shoot
  }
  foe(v, q) { return v.target && v.target.pos && !v.target.dead ? v.target.pos : q.ours && this.M.cq ? this.M.cq.base[1] : q.pos; }
  post(v, q) {
    const M = this.M, N = M.vnav, from = M.war && M.war.at ? M.war.at : M.player.pos, H = (p, h) => V(p.x, M.terrain.height(p.x, p.z) + h, p.z), aim = H(q.pos, 1.6); let b = null, bs = 1e9; const near = this.mode === 'attack' ? 0 : q.ours ? q.r * 0.4 : q.r + 14, far = this.mode === 'attack' ? 16 : q.ours ? q.r + 12 : q.r + 48;
    for (let i = 0; i < 40; i++) { const a = Math.random() * 6.283, r = near + Math.random() * (far - near), p = V(q.pos.x + Math.sin(a) * r, 0, q.pos.z + Math.cos(a) * r); if (N.no[N.at(p.x, p.z)] || M.vehicles.some(o => o !== v && !o.dead && (flat(o.pos, p) < 9 || (o.fp && o.mine && flat(o.fp, p) < 12)))) continue; let s = flat(p, v.pos) * 0.3 + flat(p, from) * (q.ours ? 0.1 : 0.55) + Math.random() * 14; if (this.mode !== 'attack' && !M.los(H(p, v.K.H + 0.5), aim)) s += 60; if (s < bs) { bs = s; b = p; } } return b;
  }
  // → {goal, pace} or null: stand
  order(v, dt) {
    const M = this.M, P = M.player, K = v.K; if (this.mode === 'wait' || this.mode === 'stay') return null; if (this.mode === 'home') { const H = this.back(v); if (!H || flat(v.pos, H) < 6) { this.face(v, dt, v.homeYaw || 0); return null; } return { goal: H, pace: K.max * 0.55 }; }
    if (this.mode === 'auto' || this.mode === 'attack') return P.vehicle === v && v.driver ? null : this.fight(v, dt);
    if (P.dead || P.vehicle === v || (P.vehicle && P.vehicle.jet)) return null; if ((v.spotT = (v.spotT || 0) - dt) <= 0 || !v.spot) { v.spotT = 0.35; v.spot = this.spot(v); }
    const walking = this.still < 0.8, D = flat(v.pos, v.spot), dp = v.dist(P.pos), q = v.local(v.spot);
    if (walking && this.sp > 0.8) { v.park = null; v.parked = false; v.turns = 0; }
    { const x = v.pos.x - P.pos.x, z = v.pos.z - P.pos.z, f = -x * Math.sin(P.yaw) - z * Math.cos(P.yaw), l = Math.abs(x * Math.cos(P.yaw) - z * Math.sin(P.yaw)); v.block = f > 0 && f < 40 && l < 3.6 ? (v.block || 0) + dt : 0; } // how long it has been standing in front of your rifle
    if (this.look > 2.5 && v.block > 1) { v.parked = false; v.park = null; }
    if (this.still > 3 && this.look <= 2.5 && !v.parked && D < 14 && !v.roll) { v.parked = true; v.park = this.cover(v); v.turns = 0; }
    if (v.park) { if (flat(v.pos, v.park) > 2.6 && (v.parkT = (v.parkT || 0) + dt) < 14) return { goal: v.park, pace: 3.2 }; v.park = null; v.parkT = 0; }
    if (v.parked && D < 26) { v.roll = false; const e = this.danger(v.pos); this.face(v, dt, Math.atan2(v.pos.x - e.x, v.pos.z - e.z)); return null; }
    // you walk towards it, or the place is behind it but close: let you pass instead of turning round on the spot
    if (dp < 16 && this.sp > 0.8 && this.vx * (v.pos.x - P.pos.x) + this.vz * (v.pos.z - P.pos.z) > this.sp * dp * 0.4) { v.roll = false; if (v.block > 0.6 && dp < 12) { const c = this.vz / this.sp, s = -this.vx / this.sp, x = v.pos.x - P.pos.x, z = v.pos.z - P.pos.z, side = x * c + z * s >= 0 ? 1 : -1, g = V(v.pos.x + c * side * 7 + this.vx * (q.z > 0 ? 0.6 : -0.6), 0, v.pos.z + s * side * 7 + this.vz * (q.z > 0 ? 0.6 : -0.6)); return { goal: M.vnav.pos(M.vnav.free(g)), pace: 4 }; } return null; } // in your way: pulls over to the side
    if (q.z > 1 && dp < 22 && D < 24 && !(v.block > 1.5)) { v.roll = false; return null; }
    v.roll = v.roll ? D > (walking ? 1.6 : 3) : D > (walking ? 4 : 7); if (!v.roll) return null; const cap = dp < 12 ? 5.8 : this.hot ? 6 : K.max * (dp > 40 ? 0.75 : 0.6); return { goal: v.spot, pace: clamp((walking ? this.sp : 0) + (D - 1.5) * 0.42, 1, cap), live: true };
  }
}
