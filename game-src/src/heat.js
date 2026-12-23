// Heat test. Plays the mountain pass and the farm map by itself, draws the same views again and again with one thing left out each time, and shows what costs the phone the most.
// Every picture is waited for until the graphics chip has really finished it, so the time counts everything: shapes, colours, see-through water, layers behind each other.
const MAPS = { alps: ['Mountain pass', [[-480, 140, -1.4], [4, 140, 0], [400, 215, -1.5], [40, 40, 1], [236, 86, -1.2]]], valley: ['Farm country', [[-30, 385, 0], [0, 60, 0], [-300, 0, 1], [-20, 300, 0], [200, -250, 2]]] };
const PARTS = [['trees', 'Trees and bushes'], ['ground', 'Ground and mountains'], ['shadow', 'Shadows'], ['people', 'Soldiers and vehicles'], ['houses', 'Houses'], ['grass', 'Grass'], ['water', 'River'], ['half', 'Screen sharpness']]; // half: drawn with half as many dots each way
const el = (c, p, t = '') => { const e = document.createElement('div'); e.className = c; e.innerHTML = t; p.appendChild(e); return e; }, med = a => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1] || 0; }, next = () => new Promise(r => requestAnimationFrame(() => r()));

export class HeatTest {
  constructor(G, done) {
    this.G = G; this.done = done; this.stop = false; G.testing = true; this.keep = JSON.parse(JSON.stringify(G.settings.groundSetup)); G.renderer.setAnimationLoop(null); document.body.classList.add('heating');
    const h = this.h = el('heat', document.body); el('heatt', h, 'Heat test'); this.note = el('heatn', h, 'Starting'); this.bar = el('heatf', el('heatb', h)); const x = el('cta quiet', h, 'Stop'); x.onclick = () => { this.stop = true; }; this.hide = () => { if (document.hidden) this.stop = true; }; document.addEventListener('visibilitychange', this.hide);
    this.run().catch(e => { this.err = String(e && e.message || e); }).then(() => this.end());
  }
  say(t, k) { this.note.textContent = t; this.bar.style.width = Math.round(k * 100) + '%'; }
  // draw n pictures and wait until they are really finished → milliseconds for one. sh: also redraw the shadows every second picture, as in the game
  draw(m, n, sh = true) { const R = this.G.renderer, g = R.getContext(), px = this.px || (this.px = new Uint8Array(4)); R.shadowMap.autoUpdate = false; g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); const t = performance.now(); for (let i = 0; i < n; i++) { if (sh && i % 2 === 0) R.shadowMap.needsUpdate = true; R.render(m.scene, m.camera); } const c = performance.now(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); this.cpu = (c - t) / n; return (performance.now() - t) / n; }
  things(m, k) {
    const P = m.map.parts || {}; if (k === 'people') return [...m.units.map(u => u.mesh), ...m.vehicles.map(v => v.mesh), ...Object.values(m.far.set)]; if (k === 'grass') return [m.map.grass]; return P[k] || [];
  }
  without(m, k, f) {
    const G = this.G; if (k === 'half') { const r = G.renderer.getPixelRatio(); G.renderer.setPixelRatio(r / 2); this.draw(m, 2); const v = f(true); G.renderer.setPixelRatio(r); this.draw(m, 2); return v; } if (k === 'shadow') return f(false);
    const L = this.things(m, k).filter(o => o && o.visible); if (!L.length) return null; for (const o of L) o.visible = false; this.draw(m, 1); const v = f(true); for (const o of L) o.visible = true; return v;
  }
  async run() {
    const G = this.G, keys = Object.keys(MAPS); this.res = {}; let step = 0; const all = keys.length * (4 + MAPS.alps[1].length * 2 * (PARTS.length + 1));
    for (const id of keys) {
      const [name, views] = MAPS[id]; this.say(`Loading ${name}`, step / all); G.start('ground', { type: 'conquest', cmap: id, cf: 19, ce: 20, ct: 900, veh: 1, jets: 0, skill: 'normal', time: 'day', cls: 'rifleman' }); const old = G.mode; G.mode = null; if (old) old.dispose(); while (!G.mode || !G.mode.started) { await new Promise(r => setTimeout(r, 40)); if (this.stop) return; }
      const m = G.mode, p = m.player, live = n => { for (let i = 0; i < n; i++) { p.hp = 100; m.update(1 / 40); G.input.endFrame(); } }; m.closeMap(); m.cq.deploy(null); G.audio.silence(); const R = this.res[id] = { name, base: [], cpu: [], think: 0, trunk: null, cut: {} }; for (const [k] of PARTS) R.cut[k] = [];
      for (let i = 0; i < 12; i++) { this.say(`${name}: the battle begins`, (step + i / 12) / all); live(100); await next(); if (this.stop) return; } step++; // half a minute of battle before anything is measured
      const think = async () => { let t = 0, n = 0; for (let i = 0; i < 12; i++) { const a = performance.now(); live(20); t += performance.now() - a; n += 20; await next(); } return t / n; }; this.say(`${name}: soldiers thinking`, step / all); R.think = await think(); step++; if (this.stop) return;
      if (m.map.trunks) { const f = m.map.trunks.ray; m.map.trunks.ray = () => -1; const t = await think(); m.map.trunks.ray = f; const again = await think(); R.think = (R.think + again) / 2; R.trunk = Math.max(0, R.think - t); } step += 2;
      for (const [x, z, yaw] of views) {
        p.pos.set(x, 0, z); m.world.place(p.pos); p.pos.y = m.terrain.height(p.pos.x, p.pos.z); p.yaw = yaw; p.pitch = 0; p.dead = p.downed = false; live(8); p.yaw = yaw; p.pitch = 0; live(1); if (m.map.hider) for (let i = 0; i < 300; i++) m.map.hider.tick(m.camera.position, false); if (m.map.lod) m.map.lod(m.camera.position); this.draw(m, 3); await next();
        const n = window.__heatN || Math.max(4, Math.min(60, Math.round(220 / this.draw(m, 6)))), base = [], cut = {}; // about a fifth of a second for each
        for (let r = 0; r < 2; r++) { for (const [k, label] of PARTS) { this.say(`${name}: without ${label.toLowerCase()}`, step++ / all); base.push(this.draw(m, n)); R.cpu.push(this.cpu); const v = this.without(m, k, sh => this.draw(m, n, sh)); if (v !== null) (cut[k] || (cut[k] = [])).push([base[base.length - 1], v]); await next(); if (this.stop) return; } step++; }
        R.base.push(med(base)); for (const k in cut) R.cut[k].push(cut[k].reduce((s, [a, b]) => s + a - b, 0) / cut[k].length); // against the full picture just before it, so a phone that slows down while it warms up does not matter
      }
    }
    this.ok = true;
  }
  end() {
    const G = this.G; document.removeEventListener('visibilitychange', this.hide); G.settings.groundSetup = this.keep; if (G.mode) { G.mode.dispose(); G.mode = null; } G.testing = false; document.body.classList.remove('heating', 'ingame'); G.resize(); G.next = 0; G.last = performance.now(); this.h.remove(); G.menuScene(); G.renderer.setAnimationLoop(t => G.frame(t)); if (this.ok) this.show(); else this.done(this.err || null);
  }
  show() {
    const G = this.G, avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, A = this.res.alps, B = this.res.valley, f = v => v.toFixed(1), sum = R => avg(R.base) + R.think, g = G.renderer.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); let gpu = ''; try { gpu = g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER); } catch (e) { }
    const rows = PARTS.map(([k, t]) => [t, A.cut[k].length ? avg(A.cut[k]) : null, B.cut[k].length ? avg(B.cut[k]) : null]); rows.push(['Soldiers thinking', A.think, B.think]); if (A.trunk !== null) rows.push(['  of that, looking past trees', A.trunk, null]); const top = Math.max(1, ...rows.flatMap(r => [r[1] || 0, r[2] || 0])), worst = rows.filter(r => r[0][0] !== ' ').map(r => [r[0], (r[1] || 0) - (r[2] || 0)]).sort((a, b) => b[1] - a[1])[0];
    const h = el('heat out', document.body), c = v => v === null ? '<td class="n">-</td>' : `<td class="n">${f(v)}<i style="width:${Math.max(0, v) / top * 60}%"></i></td>`; el('heatt', h, 'Heat test, done. Take a screenshot of this');
    el('heatr', h, `<table><tr><th>Milliseconds for one picture</th><th>${A.name}</th><th>${B.name}</th></tr><tr class="all"><td>Everything together</td><td class="n">${f(sum(A))}</td><td class="n">${f(sum(B))}</td></tr>${rows.map(r => `<tr${r[0][0] === ' ' ? ' class="sub"' : ''}><td>${r[0]}</td>${c(r[1])}${c(r[2])}</tr>`).join('')}</table>`);
    el('heats', h, `${worst[1] > 0.3 ? `Biggest difference: ${worst[0].toLowerCase()}. ` : ''}Limit at ${G.settings.fps === 'smart' ? 40 : G.settings.fps} pictures a second: ${f(1000 / (G.settings.fps === 'smart' ? 40 : G.settings.fps))} ms. Sending: ${f(avg(A.cpu))} / ${f(avg(B.cpu))} ms. Views: ${A.base.map(f).join(' ')} / ${B.base.map(f).join(' ')}. ${G.settings.quality}, ${g.drawingBufferWidth} x ${g.drawingBufferHeight}. ${String(gpu).replace(/[<>&]/g, '').slice(0, 60)}. ${G.version || ''}`); const b = el('cta', h, 'Done'); b.onclick = () => { h.remove(); this.done(null); }; window.__heat = this.res;
  }
}
