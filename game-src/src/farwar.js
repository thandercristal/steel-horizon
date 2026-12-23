// The part of the battle you cannot see. Squads that are far from you and only have other far squads to fight are not worked out man by man: every second the game looks whether two
// squads can see each other and rolls for hits, by numbers, distance, cover and how good the men are. They still march, take cover, lose people and take places, so the front stays real.
// As soon as you come near, look at them through a scope, or they get mixed up with you or your squad, everybody thinks for himself again. Your own squad always does.
import * as THREE from 'three';
import { active } from './squadai.js';
const flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => v < a ? a : v > b ? b : v, any = l => l[Math.floor(Math.random() * l.length)], _a = new THREE.Vector3(), _b = new THREE.Vector3(), _d = new THREE.Vector3();
const IN = 205, OUT = 235, SEE = 185, HIT = 0.034; // metres to you where it changes, how far squads see, chance of a hit per man and second on open ground close by

export class FarWar {
  constructor(M) { this.M = M; this.t = 0; this.on = true; this.hits = 0; }
  tick(dt) {
    const M = this.M; if ((this.t -= dt) <= 0) { this.t = 0.5; this.sort(); }
    for (const q of M.squads) { if (!q.farOn) continue; if (q.volley > 0 && (q.volT -= dt) <= 0) { q.volley--; q.volT = 0.11; if (q.volAt) M.audio.gunshot(q.volAt, 1); } if ((q.farT = (q.farT || Math.random()) - dt) <= 0) { q.farT = 1; this.fight(q); } }
  }
  // which squads can be left to the dice
  sort() {
    const M = this.M, P = M.player.pos, C = M.camera, zoom = C.fov < 42; if (zoom) C.getWorldDirection(_d);
    for (const q of M.squads) {
      const al = q.alive(); q.cand = false; if (!this.on || !q.auto || !al.length) continue; let d = 1e9; for (const u of al) d = Math.min(d, flat(u.pos, P)); if (d < (q.farOn ? IN : OUT)) continue; q.mid = q.centroid(q.mid || new THREE.Vector3());
      if (zoom) { _a.copy(q.mid).sub(C.position); const l = _a.length(); if (l < 650 && _a.dot(_d) / l > 0.96) continue; } q.cand = true;
    }
    for (const q of M.squads) { if (!q.cand) { q.farOn = false; continue; } let ok = true; for (const o of M.squads) if (o.team !== q.team && !o.cand && o.alive().some(u => flat(u.pos, q.mid) < 200)) { ok = false; break; } if (ok && !q.farOn) q.farT = Math.random(); q.farOn = ok; }
  }
  fight(q) {
    const M = this.M, al = q.alive().filter(u => !u.ride && !u.reviving); if (!al.length) return; q.centroid(q.mid); let best = null, bd = SEE;
    for (const o of M.squads) if (o.team !== q.team && o.farOn && o.mid) { const d = flat(o.mid, q.mid) - (o === q.vs ? 20 : 0); if (d < bd) { bd = d; best = o; } } if (!best) { q.vs = null; return; }
    const foes = best.alive().filter(u => !u.ride); if (!foes.length) return; let t = null, by = null; for (let i = 0; i < 3 && !t; i++) { const a = any(al), b = any(foes); if (M.los(a.eye(_a), b.chest(_b)) || M.los(_a, b.eye(_b))) { t = b; by = a; } }
    if (!t) { if (q.vs && M.time - q.vsT > 4) q.vs = null; return; } if (q.vs !== best) { q.vs = best; q.react = M.time + rnd(0.4, 2); } q.vsT = M.time; q.report(t, by); if (M.time < q.react) return;
    const d = flat(by.pos, t.pos), far = clamp(1.3 - d / 150, 0.16, 1); let fired = 0;
    for (const u of al) {
      if (u.reloadT > 0 || (u.mv && Math.hypot(u.mv.x, u.mv.z) > 4) || u.supp > 0.8) continue; fired++; const v = any(foes); if (!active(v)) continue; const o = v.order, run = v.mv && Math.hypot(v.mv.x, v.mv.z) > 2, hid = M.world.houseAt(v.pos) ? 0.4 : run ? 1.1 : o && o.type === 'cover' ? 0.55 : v.prone > 0.5 ? 0.6 : 0.9;
      v.supp = Math.min(1, v.supp + 0.09); if (Math.random() > HIT * far * hid * (0.6 + u.skill * 0.8) * (u.role === 'gunner' ? 1.5 : u.role === 'marksman' ? 1 + d / 160 : 1) * (1 - u.supp * 0.6)) continue;
      const r = Math.random(); _d.set(v.pos.x - u.pos.x, 0, v.pos.z - u.pos.z).normalize(); this.hits++; v.damage(r < 0.14 ? 130 : 46 + u.skill * 8 + (r > 0.6 ? 45 : 0), u, _d.clone(), r < 0.14, r < 0.14 ? 'head' : r > 0.6 ? 'chest' : 'belly');
    }
    if (fired) { q.volley = 2 + Math.floor(Math.random() * 5); q.volT = Math.random() * 0.4; q.volAt = by.eye(new THREE.Vector3()); if (Math.random() < 0.7) { const p = by.eye(_a), k = _b.copy(t.pos).setY(t.pos.y + 1).sub(p), l = k.length(); k.divideScalar(l); M.shots.push({ pos: p.clone(), vel: k.clone().multiplyScalar(420), life: l / 420, tracer: true, len: 3 }); } }
  }
}
