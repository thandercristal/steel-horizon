// Power test. Plays a real battle at 30 pictures a second and switches one thing off at a time, while the app reads how much power the battery gives away.
// This counts everything: the picture, the page with the buttons on top of it, the sound, the thinking and the screen itself. Needs app version 2 (Android.power).
const el = (c, p, t = '') => { const e = document.createElement('div'); e.className = c; e.innerHTML = t; p.appendChild(e); return e; }, wait = ms => new Promise(r => setTimeout(r, ms)), avg = a => a.reduce((x, y) => x + y, 0) / (a.length || 1);
const LAST = 'sh-power', STEPS = [['base', 'the full game'], ['draw', 'without the 3D picture'], ['hud', 'without buttons and text'], ['sound', 'without sound'], ['base', 'the full game'], ['think', 'with everybody standing still'], ['half', 'with half the sharpness'], ['shadow', 'without shadows'], ['base', 'the full game'], ['hz', 'with the screen at 60 Hz'], ['idle', 'with everything stopped'], ['base', 'the full game']];
// the same for an operation: with the night vision and the helicopters as steps of their own
const STEPS2 = [['base', 'the full game'], ['draw', 'without the 3D picture'], ['sound', 'without sound'], ['base', 'the full game'], ['heli', 'without helicopters'], ['nv', 'without night vision'], ['base', 'the full game'], ['think', 'with everybody standing still'], ['half', 'with half the sharpness'], ['base', 'the full game'], ['shadow', 'without shadows'], ['hud', 'without buttons and text'], ['idle', 'with everything stopped'], ['base', 'the full game']];
const ROWS = [['draw', '3D picture, all of it'], ['half', 'of that: sharpness'], ['shadow', 'of that: shadows'], ['nv', 'of that: night vision'], ['heli', 'Helicopters, picture and sound'], ['hud', 'Buttons, map and text'], ['sound', 'Sound'], ['think', 'Soldiers thinking'], ['hz', 'Screen at 120 instead of 60 Hz'], ['idle', 'The whole game together']];
export const canPower = () => !!(window.Android && Android.power);
// "microamps,millivolts,tenths of a degree,plugged in,screen hz"
function read() { const [a, v, t, plug, hz] = Android.power().split(',').map(Number), mA = Math.abs(a) > 20000 ? Math.abs(a) / 1000 : Math.abs(a); return { w: mA * v / 1e6, a, t: t / 10, plug, hz }; }

export class PowerTest {
  constructor(G, done, op = false) {
    this.op = op; this.steps = op ? STEPS2 : STEPS; this.G = G; this.done = done; this.stop = false; this.off = ''; this.keep = JSON.parse(JSON.stringify(G.settings.groundSetup)); G.testing = true; G.renderer.setAnimationLoop(null); this.S = window.__powerS || [15, 30]; // seconds to settle, seconds to measure
    const h = this.h = el('pwr', document.body); this.note = el('', h, 'Starting'); const x = el('px', h, 'Stop'); x.onclick = () => { this.stop = true; }; this.hide = () => { if (document.hidden) this.stop = true; }; document.addEventListener('visibilitychange', this.hide);
    this.run().catch(e => { this.err = String(e && e.message || e); }).then(() => this.end());
  }
  frame(t) {
    const G = this.G, gap = 1000 / 30; if (t < G.next - 1.5) return; G.next = Math.max(t, (G.next || 0) + gap); if (G.next - t < gap * 0.5) G.next += gap; const m = this.m, p = m.player; this.n = (this.n || 0) + 1;
    p.hp = 100; p.dead = p.downed = false; m.supp = 0; const k = this.n / 30; p.yaw = (this.yaw || 0) + Math.sin(k * 0.25) * 0.9; p.pitch = this.op ? 0.05 : 0; if (this.op) this.keepUp(m); // looking slowly from side to side
    if (this.off !== 'think') { m.update(1 / 30); G.input.endFrame(); } if (this.off !== 'draw') { if (this.off !== 'shadow') m.shadowTick(G.renderer); G.renderer.render(m.scene, m.camera); } G.ui.tick(1 / 30);
  }
  // the same operation from beginning to end: nobody wins, and the attack helicopter never goes home
  keepUp(m) { const O = m.op, H = O.pet; m.cq.tickets[0] = m.cq.tickets[1] = 900; m.over = false; O.t = 20; O.quietT = O.held = 0; O.op.q.owner = 1; O.op.q.p = -1; O.carT = O.rollT = 0; if (H) { H.hp = H.K.hp; H.ammo = 200; } }
  set(k) {
    const G = this.G, R = G.renderer, A = G.audio.ctx; this.off = k; if (this.op && this.m.op) { this.m.op.nv = k !== 'nv'; this.m.op.still = k === 'heli'; for (const H of this.m.helis) H.mesh.visible = k !== 'heli'; } document.body.classList.toggle('nohud', k === 'hud'); if (A) k === 'sound' || k === 'idle' ? A.suspend() : A.resume();
    const hq = G.settings.quality === 'high', r = Math.min(devicePixelRatio || 1, hq ? 1.4 : 1) * (k === 'half' ? 0.5 : 1); if (Math.abs(R.getPixelRatio() - r) > 0.01) R.setPixelRatio(r); if (hq) { R.shadowMap.autoUpdate = false; const L = this.m.lights.sun; if (L.castShadow !== (k !== 'shadow')) { L.castShadow = k !== 'shadow'; this.m.shKey = ''; } }
    if (Android.hz) Android.hz(k === 'hz' ? 60 : 0); G.next = 0; R.setAnimationLoop(k === 'idle' ? null : t => this.frame(t));
  }
  async run() {
    const G = this.G; let q = read(); if (!q.a) throw new Error('This phone does not tell how much power it uses'); if (q.plug) throw new Error('Take the phone off the charger first');
    this.note.textContent = 'Loading the battle'; G.start('ground', this.op ? Object.assign({}, this.keep, { type: 'op', plan: null, of: 19, oe: 22, skill: 'normal', cls: 'gunner' }) : { type: 'conquest', cmap: 'valley', cf: 30, ce: 30, ct: 900, veh: 2, jets: 2, skill: 'normal', time: 'sunset', cls: 'gunner' }); const old = G.mode; G.mode = null; if (old) old.dispose(); while (!G.mode || !G.mode.started) { await wait(40); if (this.stop) return; } G.renderer.setAnimationLoop(null);
    const m = this.m = G.mode, p = m.player; if (this.op) m.op.launch(m.op.fresh(m.op.point('D'))); else { m.closeMap(); m.cq.deploy(null); } for (let i = 0; i < (this.op ? 48 : 20); i++) { for (let k = 0; k < 60; k++) { p.hp = 100; if (this.op) { p.dead = p.downed = false; this.keepUp(m); if (i < 40) m.op.carT = 0; } m.update(1 / 30); G.input.endFrame(); } await wait(0); if (this.stop) return; }
    if (this.op) { const q = m.op.op.q, L = m.op.lz, d = Math.hypot(L.x - q.x, L.z - q.z), s = 150 / d; p.pos.set(q.x + (L.x - q.x) * s, 0, q.z + (L.z - q.z) * s); this.yaw = Math.atan2(p.pos.x - q.x, p.pos.z - q.z); if (!m.op.pet || m.op.pet.dead) { m.op.gunship(m.op.from, 0); } } else p.pos.set(-20, 0, 210); m.world.place(p.pos); p.pos.y = m.terrain.height(p.pos.x, p.pos.z); this.t0 = q.t; this.res = []; const [a, b] = this.S, total = this.steps.length * (a + b); let gone = 0;
    for (const [k, label] of this.steps) {
      if (k === 'shadow' && G.settings.quality !== 'high') { gone += a + b; continue; }
      this.set(k); const n0 = this.n || 0, at = performance.now(), W = []; let hz = 0;
      while (performance.now() - at < (a + b) * 1000) { await wait(500); if (this.stop) return; const s = (performance.now() - at) / 1000, left = Math.max(0, Math.round(total - gone - s)); this.note.textContent = `${label[0].toUpperCase() + label.slice(1)}. ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')} left, do not touch the screen`; q = read(); if (q.plug) throw new Error('The phone was plugged in, so the test stopped'); if (s > a) { W.push(q.w); hz = q.hz; } }
      gone += a + b; W.sort((x, y) => x - y); const c = Math.floor(W.length * 0.15), mid = W.slice(c, W.length - c); this.res.push({ k, w: avg(mid), hz, t: q.t, fps: ((this.n || 0) - n0) / (a + b) });
    }
    this.ok = true;
  }
  end() {
    const G = this.G; document.removeEventListener('visibilitychange', this.hide); G.renderer.setAnimationLoop(null); try { if (this.m) this.set(''); if (window.Android && Android.hz) Android.hz(0); } catch (e) { } G.renderer.setAnimationLoop(null); document.body.classList.remove('nohud', 'ingame'); G.settings.groundSetup = this.keep; if (G.mode) { G.mode.dispose(); G.mode = null; } G.testing = false; G.applyQuality(); G.next = 0; G.last = performance.now(); this.h.remove(); G.menuScene(); G.renderer.setAnimationLoop(t => G.frame(t));
    if (this.ok) { const out = this.report(); try { localStorage.setItem(LAST + (this.op ? '-op' : ''), JSON.stringify(out)); } catch (e) { } showPower(out, () => this.done(null)); } else this.done(this.err || null);
  }
  // every step against the full game just before and just after it, so a phone that warms up on the way does not matter
  report() {
    const R = this.res, base = R.map((r, i) => r.k === 'base' ? i : -1).filter(i => i >= 0), at = i => { const a = base.filter(b => b < i).pop(), b = base.find(q => q > i); return R[a].w + (R[b].w - R[a].w) * (i - a) / (b - a); }, all = avg(base.map(i => R[i].w)), cut = {}; R.forEach((r, i) => { if (r.k !== 'base') cut[r.k] = at(i) - r.w; });
    const b = base.map(i => R[i].w), g = this.G.renderer.getContext(); return { all, cut, idle: R.find(r => r.k === 'idle').w, bases: b, noise: Math.max(...b.slice(1).map((v, i) => Math.abs(v - b[i]))) / 2, t0: this.t0, t1: R[R.length - 1].t, hz: R[0].hz, hz2: (R.find(r => r.k === 'hz') || R[0]).hz, op: this.op, war: this.op && lastPower() && lastPower().all, fps: R[0].fps, px: g.drawingBufferWidth + ' x ' + g.drawingBufferHeight, scr: Math.round(innerWidth * devicePixelRatio) + ' x ' + Math.round(innerHeight * devicePixelRatio), v: this.G.version || '' };
  }
}
export const lastPower = op => { try { return JSON.parse(localStorage.getItem(LAST + (op ? '-op' : ''))); } catch (e) { return null; } };
export function showPower(o, done) {
  const f = v => v.toFixed(2), top = Math.max(0.1, ...Object.values(o.cut)), h = el('heat out', document.body); el('heatt', h, (o.op ? 'Operation power test' : 'Power test') + ', done. Take a screenshot of this');
  el('heatr', h, `<table><tr><th>What it uses</th><th>Watts</th><th>Part of all</th></tr><tr class="all"><td>Everything, screen and phone too</td><td class="n">${f(o.all)}</td><td class="n">100%</td></tr>${ROWS.filter(([k]) => o.cut[k] !== undefined).map(([k, t]) => { const v = o.cut[k]; return `<tr${t.startsWith('of') ? ' class="sub"' : ''}><td>${t}</td><td class="n">${f(v)}<i style="width:${Math.max(0, v) / top * 60}%"></i></td><td class="n">${Math.round(v / o.all * 100)}%</td></tr>`; }).join('')}<tr><td>Phone and screen with the game stopped</td><td class="n">${f(o.idle)}</td><td class="n">${Math.round(o.idle / o.all * 100)}%</td></tr></table>`);
  el('heats', h, `Anything below ${f(Math.max(0.05, o.noise))} W may be chance. Full game: ${o.bases.map(f).join(' ')} W. Battery ${o.t0} to ${o.t1} °C. Screen ${Math.round(o.hz)} and ${Math.round(o.hz2)} Hz, ${o.fps.toFixed(0)} pictures a second, ${o.px} on ${o.scr}.${o.war ? ` The farm battle used ${f(o.war)} W.` : ''} ${o.v}`); const b = el('cta', h, 'Done'); b.onclick = () => { h.remove(); done && done(); };
}

// ---------- the recorder: every second of a real battle ----------
// The battery's own meter is slow and jumpy, so single seconds mean little. Averages over minutes do.
const LOG = 'sh-powerlog'; let touches = 0, down = 0; for (const [t, d] of [['pointerdown', 1], ['pointerup', -1], ['pointercancel', -1]]) addEventListener(t, () => { down = Math.max(0, down + d); }, true); addEventListener('pointermove', () => { touches++; }, true);
export class PowerLog {
  constructor(G) { this.G = G; this.m = null; }
  // called for every picture. ms: how long our own code worked on it
  tick(m, now, ms) {
    if (!canPower() || this.G.testing || !(m.cq || m.raid || m.running) || (m.op && m.op.planning)) return; if (m !== this.m) { this.m = m; this.at = now; this.R = []; this.n = this.ms = this.live = this.fing = 0; touches = 0; }
    this.n++; this.ms += ms; if (m.lively) this.live++; if (down) this.fing++; const s = (now - this.at) / 1000; if (s < 1) return; this.at = now;
    if (s < 2) { let q; try { q = read(); } catch (e) { return; } const A = m.air && m.air.flying; this.R.push([+q.w.toFixed(3), q.t, q.plug, Math.round(this.n / s), +(this.ms / this.n).toFixed(1), +(this.fing / this.n).toFixed(2), +(this.live / this.n).toFixed(2), A ? 2 : m.player.vehicle ? 1 : 0, Math.round(touches / s), Math.round(q.hz)]); }
    this.n = this.ms = this.live = this.fing = 0; touches = 0; if (this.R.length % 5 === 0) this.save(); if (this.R.length > 3600) this.R.shift();
  }
  save() { if (this.R && this.R.length >= 10) try { localStorage.setItem(LOG, JSON.stringify({ R: this.R, q: this.G.settings.quality, f: this.G.settings.fps, v: this.G.version || '' })); } catch (e) { } }
}
export const lastLog = () => { try { return JSON.parse(localStorage.getItem(LOG)); } catch (e) { return null; } };
export function showLog(o, done) {
  const f = (v, n = 2) => v === null ? '-' : v.toFixed(n), h = el('heat out tight', document.body), R = o.R.filter(r => !r[2] && r[0] > 0), col = (L, i) => L.length ? avg(L.map(r => r[i])) : null; el('heatt', h, 'Your last battle. Take a screenshot of this');
  const row = (t, L, cls = '') => !L.length ? '' : `<tr class="${cls}"><td>${t}</td><td class="n">${L.length < 60 ? Math.round(L.length) + ' s' : (L.length / 60).toFixed(1) + ' min'}</td><td class="n">${f(col(L, 0))}</td><td class="n">${f(col(L, 3), 0)}</td><td class="n">${f(col(L, 4), 1)}</td><td class="n">${f(L.length ? L[L.length - 1][1] : null, 1)}</td></tr>`, parts = [], k = Math.max(1, Math.ceil(R.length / 60 / 4)); for (let i = 0; i < R.length; i += k * 60) { const L = R.slice(i, i + k * 60); if (L.length > 20 || !i) parts.push(row(`Minute ${Math.round(i / 60) + 1}${k > 1 ? ' to ' + (Math.round(i / 60) + k) : ''}`, L)); }
  el('heatr', h, `<table><tr><th>When</th><th>How long</th><th>Watts</th><th>Pictures</th><th>Work, ms</th><th>°C</th></tr>${row('Whole battle', R, 'all')}${parts.join('')}${row('Finger on the screen', R.filter(r => r[5] > 0.6))}${row('No finger', R.filter(r => r[5] < 0.1))}${row('Fighting', R.filter(r => r[6] > 0.6))}${row('Calm', R.filter(r => r[6] < 0.1))}${row('In a vehicle', R.filter(r => r[7] === 1))}${row('Flying', R.filter(r => r[7] === 2))}</table>`);
  let ch = 0; for (let i = 1; i < R.length; i++) if (Math.abs(R[i][0] - R[i - 1][0]) > 0.02) ch++; const T = o.R.length - R.length;
  el('heats', h, `${o.q === 'high' ? 'Better looking' : 'Smoother'}, frame limit ${o.f}. Screen ${f(col(R, 9), 0)} Hz, ${f(col(R, 8), 0)} finger moves a second. Started at ${R.length ? R[0][1] : '-'} °C. Meter changed ${ch} of ${R.length} times.${T ? ' ' + T + ' s left out, on the charger.' : ''} ${o.v}`); const b = el('cta', h, 'Done'); b.onclick = () => { h.remove(); done && done(); };
}
