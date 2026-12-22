// Menus, settings, messages and HUDs (plain DOM over the 3D canvas)
const el = (tag, cls, parent, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; (parent || document.body).appendChild(e); return e; };

export class UI {
  constructor(root, game) {
    this.root = root; this.game = game;
    this.msg = el('div', 'msg', root);
    this.feed = el('div', 'feed', root);
    this.hit = el('div', 'hitmark', root, '<i></i><i></i><i></i><i></i>');
    this.dmg = el('div', 'dmgdir', root);
    this.rotate = el('div', 'rotate', root, '<div>⟲</div>Turn your phone sideways');
    this.msgT = 0;
  }

  // ---------- menus ----------
  mainMenu(version) {
    version = this.version = version || this.version;
    this.clearMenus();
    const m = this.menu = el('div', 'menu', this.root);
    el('div', 'title', m, 'STEEL <b>HORIZON</b>');
    el('div', 'subtitle', m, 'combat sandbox');
    const cards = el('div', 'cards', m);
    const card = (cls, name, desc, fn) => { const c = el('div', 'card ' + cls, cards, `<div class="cname">${name}</div><div class="cdesc">${desc}</div>`); c.onclick = fn; };
    card('air', 'Air Combat', 'Set up a dogfight: how many jets, how good, with or without wingmen.', () => this.setup('air'));
    card('free', 'Free Flight', 'Take off from the airfield and fly anywhere. No enemies.', () => this.game.start('free'));
    card('ground', 'Ground Combat', 'Set up a battle: army sizes, reinforcements, enemy skill, time of day.', () => this.setup('ground'));
    const row = el('div', 'menurow', m);
    el('div', 'mbtn', row, 'Settings').onclick = () => this.settings(() => this.mainMenu(version));
    el('div', 'mbtn', row, 'How to play').onclick = () => this.help(() => this.mainMenu(version));
    el('div', 'version', m, version);
  }
  clearMenus() { if (this.menu) { this.menu.remove(); this.menu = null; } }

  // ---------- battle setup ----------
  setup(kind) {
    this.clearMenus();
    const G = this.game, key = kind + 'Setup', S = G.settings[key] = Object.assign({}, G.settings[key]);
    const m = this.menu = el('div', 'menu panel setup ' + kind, this.root);
    const top = el('div', 'shead', m);
    el('div', 'mbtn', top, 'Back').onclick = () => this.mainMenu();
    el('div', 'ptitle', top, kind === 'ground' ? 'Ground battle' : 'Air battle');
    el('div', 'mbtn go', top, 'Start battle').onclick = () => G.start(kind);
    const versus = el('div', 'versus', m), grid = el('div', 'sgrid', m);
    const draw = () => {
      const us = (kind === 'ground' ? S.friends : S.wingmen) + 1, them = S.enemies;
      versus.innerHTML = `<b>${us}</b><div class="vbar"><i style="flex:${us}"></i><i style="flex:${them}"></i></div><b>${them}</b>`;
      grid.innerHTML = '';
      const row = (label, k, opts) => {
        el('div', 'slabel', grid, label); const g = el('div', 'seg', grid);
        for (const [v, t] of opts) el('div', 'segb' + (S[k] === v ? ' on' : ''), g, t).onclick = () => { S[k] = v; G.saveSettings(); draw(); };
      };
      row('Type', 'type', [['battle', 'One battle'], ['waves', 'Endless waves']]);
      if (kind === 'ground') {
        row('Your side', 'friends', [[0, 'Alone'], [3, '3'], [7, '7'], [11, '11'], [15, '15']]);
        row(S.type === 'waves' ? 'Wave size' : 'Enemies', 'enemies', [[6, '6'], [12, '12'], [18, '18'], [24, '24']]);
        if (S.type === 'battle') row('Reinforcements', 'tickets', [[0, 'None'], [1, 'Some'], [3, 'Many']]);
        row('Enemy skill', 'skill', [['easy', 'Easy'], ['normal', 'Normal'], ['hard', 'Hard']]);
        row('Conditions', 'time', [['day', 'Day'], ['sunset', 'Sunset'], ['fog', 'Fog']]);
      } else {
        row('Wingmen', 'wingmen', [[0, 'None'], [1, '1'], [2, '2'], [4, '4']]);
        row('Enemy jets', 'enemies', [[1, '1'], [2, '2'], [3, '3'], [5, '5'], [8, '8']]);
        row('Enemy skill', 'skill', [['easy', 'Easy'], ['normal', 'Normal'], ['hard', 'Hard']]);
      }
    };
    draw();
  }
  endScreen(won, stats, again, change, quit) {
    this.clearMenus();
    const m = this.menu = el('div', 'menu panel small', this.root);
    el('div', 'endtitle ' + (won ? 'good' : 'bad'), m, won ? 'Victory' : 'Defeat');
    el('div', 'stats', m, stats.map(([k, v]) => `<div><b>${v}</b><span>${k}</span></div>`).join(''));
    const r = el('div', 'menurow', m);
    el('div', 'mbtn go', r, 'Play again').onclick = again;
    el('div', 'mbtn', r, 'Change setup').onclick = change;
    el('div', 'mbtn', r, 'Main menu').onclick = quit;
  }

  settings(back) {
    this.clearMenus();
    const S = this.game.settings;
    const m = this.menu = el('div', 'menu panel', this.root);
    el('div', 'ptitle', m, 'Settings');
    const grid = el('div', 'sgrid', m);
    const choice = (label, key, opts) => {
      el('div', 'slabel', grid, label);
      const g = el('div', 'seg', grid);
      for (const [v, t] of opts) { const b = el('div', 'segb' + (S[key] === v ? ' on' : ''), g, t); b.onclick = () => { S[key] = v; this.game.saveSettings(); [...g.children].forEach(c => c.classList.remove('on')); b.classList.add('on'); }; }
    };
    const slider = (label, key, min, max, step, fmt) => {
      el('div', 'slabel', grid, label);
      const w = el('div', 'srange', grid);
      const r = el('input', '', w); r.type = 'range'; r.min = min; r.max = max; r.step = step; r.value = S[key];
      const v = el('span', '', w, fmt(S[key]));
      r.oninput = () => { S[key] = parseFloat(r.value); v.textContent = fmt(S[key]); this.game.saveSettings(); };
    };
    choice('Jet steering', 'control', [['joystick', 'Joystick'], ['tilt', 'Tilt phone']]);
    choice('Jet pitch', 'invert', [[false, 'Push up = nose down'], [true, 'Push up = nose up']]);
    slider('Sensitivity', 'sensitivity', 0.5, 1.6, 0.05, v => Math.round(v * 100) + '%');
    slider('Recoil', 'recoil', 0, 1.5, 0.05, v => Math.round(v * 100) + '%');
    choice('Aim button (ground)', 'holdAim', [[false, 'Tap to toggle'], [true, 'Hold']]);
    choice('Graphics', 'quality', [['low', 'Smooth (low)'], ['high', 'Pretty (high)']]);
    slider('Volume', 'volume', 0, 1, 0.05, v => Math.round(v * 100) + '%');
    el('div', 'mbtn wide', m, 'Back').onclick = back;
  }

  help(back) {
    this.clearMenus();
    const m = this.menu = el('div', 'menu panel', this.root);
    el('div', 'ptitle', m, 'How to play');
    el('div', 'helptext', m, `
      <h3>Jets</h3>
      <p><b>Left stick</b> (or tilt) steers: sideways rolls, up/down pitches. <b>Right slider</b> is throttle; the top of it is <b>afterburner</b>.</p>
      <p><b>GUN</b> fires the cannon — aim the small cross at a target. Keep a target inside the circle until the tone goes solid and the box turns red, then press <b>MSL</b>. Missile warning? Press <b>FLR</b> and turn hard.</p>
      <p>Slow down too much and you'll <b>stall</b> — push the nose down to recover. In Free Flight you start on the runway: full throttle, then gently pull up at about 160 knots. You can land on the runway too.</p>
      <p><b>CAM</b> switches chase / cockpit / far view. <b>TGT</b> picks the next target. In tilt mode, <b>LEVEL</b> sets the current phone angle as straight-and-level.</p>
      <h3>Ground</h3>
      <p><b>Left stick</b> moves (push it all the way forward to sprint). <b>Drag the right side</b> to look. <b>FIRE</b> shoots, and you can drag it while holding to keep steering your aim (there's a second one on the left), <b>AIM</b> aims down the sights, <b>R</b> reloads, <b>NADE</b> throws a grenade.</p>
      <p>Enemies move as squads: one team covers while the other advances, they flank stalled fights and throw grenades. Stay low behind walls and listen — you hear distant shots late, and close rounds crack past you.</p>
      <h3>Your squad</h3>
      <p>Orders are at the top left: <b>FOLLOW</b> (stay with you), <b>HOLD</b> (dig in where you're standing) or <b>MOVE</b> (go where you're aiming). They call out contacts with direction and distance, and spotted enemies get a red marker.</p>
      <p><b>Wounded:</b> a soldier can go down instead of dying. Squadmates run over and patch each other — and you — up. Kneel next to a wounded squadmate and hold <b>REVIVE</b>. If you're down, wait for a medic or tap <b>Give up</b> to respawn.</p>`);
    el('div', 'mbtn wide', m, 'Back').onclick = back;
  }

  pauseMenu(resume, quit) {
    this.clearMenus();
    const m = this.menu = el('div', 'menu panel small', this.root);
    el('div', 'ptitle', m, 'Paused');
    el('div', 'mbtn wide', m, 'Resume').onclick = resume;
    el('div', 'mbtn wide', m, 'Settings').onclick = () => this.settings(() => this.pauseMenu(resume, quit));
    el('div', 'mbtn wide dim', m, 'Quit to menu').onclick = quit;
  }

  loading(on) { if (on) { this.load = el('div', 'loading', this.root, '<div class="spin"></div>Loading…'); } else if (this.load) { this.load.remove(); this.load = null; } }

  // ---------- transient ----------
  message(text, dur = 2, kind = '') { this.msg.textContent = text; this.msg.className = 'msg show ' + kind; this.msgT = dur; }
  callout(text) { const e = el('div', 'kf radio', this.feed, text); setTimeout(() => e.remove(), 4500); while (this.feed.children.length > 3) this.feed.firstChild.remove(); }
  killfeed(text) { const e = el('div', 'kf', this.feed, text); setTimeout(() => e.remove(), 4000); while (this.feed.children.length > 3) this.feed.firstChild.remove(); }
  hitmark(head) { this.hit.className = 'hitmark show' + (head ? ' head' : ''); clearTimeout(this._ht); this._ht = setTimeout(() => this.hit.className = 'hitmark', 120); }
  damageDir(dir, yaw) {
    const a = Math.atan2(dir.x, dir.z) - yaw; // direction the bullet travelled
    this.dmg.style.transform = `translate(-50%,-50%) rotate(${-a * 180 / Math.PI}deg)`;
    this.dmg.classList.add('show'); clearTimeout(this._dt); this._dt = setTimeout(() => this.dmg.classList.remove('show'), 700);
  }
  tick(dt) { if (this.msgT > 0) { this.msgT -= dt; if (this.msgT <= 0) this.msg.className = 'msg'; } }

  // ---------- radar canvas helper ----------
  makeRadar(parent, range) {
    const c = el('canvas', 'radar', parent); c.width = c.height = 220;
    const g = c.getContext('2d');
    return (blips, heading, colors) => {
      g.clearRect(0, 0, 220, 220);
      g.fillStyle = 'rgba(8,16,24,0.45)'; g.beginPath(); g.arc(110, 110, 108, 0, 7); g.fill();
      g.strokeStyle = 'rgba(160,230,200,0.35)'; g.lineWidth = 2;
      for (const r of [36, 72, 106]) { g.beginPath(); g.arc(110, 110, r, 0, 7); g.stroke(); }
      g.beginPath(); g.moveTo(110, 4); g.lineTo(110, 216); g.moveTo(4, 110); g.lineTo(216, 110); g.stroke();
      const s = Math.sin(heading), co = Math.cos(heading);
      for (const b of blips) {
        // rotate into heading-up frame
        const x = b.dx * co - b.dz * s, z = b.dx * s + b.dz * co;
        let px = x / range * 106, py = z / range * 106; const d = Math.hypot(px, py);
        if (d > 104) { px *= 104 / d; py *= 104 / d; }
        g.fillStyle = colors[b.team]; g.beginPath(); g.arc(110 + px, 110 + py, b.team === 2 ? 5 : 7, 0, 7); g.fill();
      }
      g.fillStyle = '#e8fff4'; g.beginPath(); g.moveTo(110, 98); g.lineTo(102, 118); g.lineTo(118, 118); g.fill();
    };
  }

  // ---------- jet HUD ----------
  airHud() {
    const h = el('div', 'hud air', this.root);
    h.innerHTML = `
      <div class="tape left"><div class="tl">SPD</div><div class="tv" data-k="speed">0</div><div class="tu">KTS</div></div>
      <div class="tape right"><div class="tl">ALT</div><div class="tv" data-k="alt">0</div><div class="tu">M</div></div>
      <div class="hdg"><span data-k="hdg">000</span></div>
      <div class="gbox">G <span data-k="g">1.0</span></div>
      <div class="hpbar"><div class="hpfill" data-k="hpfill"></div></div>
      <div class="weap"><div><b>GUN</b> <span data-k="ammo">0</span></div><div><b>MSL</b> <span data-k="msl">0</span></div><div><b>FLR</b> <span data-k="flr">0</span></div></div>
      <div class="score" data-k="score"></div>
      <div class="warn" data-k="warnbox"></div>
      <div class="pipper" data-k="pipper"></div>
      <div class="fpm" data-k="fpm"><i></i></div>
      <div class="seeker" data-k="seeker"></div>`;
    const q = k => h.querySelector(`[data-k="${k}"]`);
    const K = { speed: q('speed'), alt: q('alt'), hdg: q('hdg'), g: q('g'), ammo: q('ammo'), msl: q('msl'), flr: q('flr'), score: q('score'), warn: q('warnbox'), hp: q('hpfill') };
    const pip = q('pipper'), fpm = q('fpm');
    const radar = this.makeRadar(h, 6000);
    const pool = [];
    let last = {};
    const setText = (e, v) => { if (e._v !== v) { e._v = v; e.textContent = v; } };
    return {
      set: s => {
        setText(K.speed, s.speed); setText(K.alt, s.alt); setText(K.hdg, String(s.hdg).padStart(3, '0')); setText(K.g, s.g);
        setText(K.ammo, s.ammo); setText(K.msl, s.msl); setText(K.flr, s.flr);
        setText(K.score, (s.wave ? `WAVE ${s.wave} · ` : s.left >= 0 ? `BANDITS ${s.left} · ` : '') + `KILLS ${s.kills}`);
        K.hp.style.width = s.hp + '%'; K.hp.style.background = s.hp > 50 ? '#7dffb2' : s.hp > 25 ? '#ffd166' : '#ff5a5a';
        const w = s.warn ? 'MISSILE' : s.pullup ? 'PULL UP' : s.stall ? 'STALL' : '';
        setText(K.warn, w); K.warn.className = 'warn' + (w ? ' on' : '');
        h.classList.toggle('cockpit', s.cockpit);
        last = s;
      },
      pipper: o => { pip.style.display = o.behind ? 'none' : ''; pip.style.transform = `translate(${o.x}px,${o.y}px)`; },
      fpm: o => { fpm.style.display = o.behind ? 'none' : ''; fpm.style.transform = `translate(${o.x}px,${o.y}px)`; },
      targets: list => {
        while (pool.length < list.length) pool.push(el('div', 'tbox', h, '<span></span>'));
        pool.forEach((b, i) => {
          const t = list[i];
          if (!t) { b.style.display = 'none'; return; }
          b.style.display = '';
          let x = t.x, y = t.y, off = t.behind || x < 0 || y < 0 || x > innerWidth || y > innerHeight;
          if (off) { // clamp to screen edge as an arrow
            let dx = x - innerWidth / 2, dy = y - innerHeight / 2; if (t.behind) { dx = -dx; dy = -dy; }
            const k = Math.min((innerWidth / 2 - 40) / Math.abs(dx || 1), (innerHeight / 2 - 40) / Math.abs(dy || 1));
            x = innerWidth / 2 + dx * k; y = innerHeight / 2 + dy * k;
          }
          b.className = 'tbox' + (off ? ' off' : '') + (t.lock === 2 ? ' locked' : t.lock === 1 ? ' seek' : '') + (t.sel ? ' sel' : '') + (t.dead ? ' dead' : '');
          b.style.transform = `translate(${x}px,${y}px)`;
          const txt = (t.dist / 1000).toFixed(1) + 'km'; const sp = b.firstChild; if (sp._v !== txt) { sp._v = txt; sp.textContent = txt; }
        });
      },
      radar: (blips, heading) => radar(blips, heading, ['#7dd3ff', '#ff5a5a', '#ffd166']),
      remove: () => h.remove(),
    };
  }

  // ---------- ground HUD ----------
  groundHud() {
    const h = el('div', 'hud ground', this.root);
    h.innerHTML = `
      <div class="xhair" data-k="x"><i class="t"></i><i class="b"></i><i class="l"></i><i class="r"></i><i class="dot"></i></div>
      <div class="compass"><div class="cstrip" data-k="strip"></div><div class="cmark"></div></div>
      <div class="ammo"><span data-k="ammo">30</span><small data-k="res">/ 210</small><div class="nades" data-k="nades"></div></div>
      <div class="ghp"><div class="ghpfill" data-k="hp"></div></div>
      <div class="score" data-k="score"></div>
      <div class="relmsg" data-k="reload">RELOADING</div>
      <div class="roster" data-k="roster"></div>
      <div class="downbox" data-k="down"><b>WOUNDED</b><span data-k="downtxt"></span></div>
      <div class="revbar" data-k="rev"><i data-k="revfill"></i><span>REVIVING</span></div>
      <div class="vignette" data-k="vig"></div><div class="suppfx" data-k="supp"></div>`;
    const q = k => h.querySelector(`[data-k="${k}"]`);
    const ROS = q('roster'), DOWN = q('down'), DTXT = q('downtxt'), REV = q('rev'), REVF = q('revfill'), mpool = [], SUP = q('supp'), X = q('x'), strip = q('strip'), ammo = q('ammo'), res = q('res'), nades = q('nades'), hp = q('hp'), score = q('score'), rel = q('reload'), vig = q('vig');
    // compass strip
    let sh = ''; for (let d = -360; d <= 720; d += 15) { const n = ((d % 360) + 360) % 360; const lab = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' }[n]; sh += `<span class="${lab ? 'cdl' : n % 45 === 0 ? 'mid' : ''}">${lab || (n % 45 === 0 ? n : '·')}</span>`; }
    strip.innerHTML = sh;
    const radar = this.makeRadar(h, 120);
    const setText = (e, v) => { if (e._v !== v) { e._v = v; e.textContent = v; } };
    return {
      set: s => {
        const sp = Math.min(60, s.spread);
        X.style.setProperty('--s', sp + 'px'); X.style.opacity = s.ads ? 0 : 1; X.style.display = s.dead || s.downed ? 'none' : '';
        strip.style.transform = `translateX(${-(s.heading + 360) * (40 / 15)}px)`;
        setText(ammo, s.ammo); setText(res, '/ ' + s.reserve); ammo.classList.toggle('low', s.ammo <= 6);
        setText(nades, '● '.repeat(s.nades).trim());
        hp.style.width = s.hp + '%'; hp.style.background = s.hp > 50 ? '#7dffb2' : s.hp > 25 ? '#ffd166' : '#ff5a5a';
        setText(score, s.battle ? `US ${s.battle.us} · ENEMY ${s.battle.them} · KILLS ${s.kills}` : `WAVE ${s.wave} · HOSTILES ${s.enemies} · KILLS ${s.kills}`);
        rel.style.opacity = s.reloading ? 1 : 0;
        vig.style.opacity = s.dead ? 0.85 : Math.max(0, (60 - s.hp) / 60) * 0.8;
        SUP.style.opacity = Math.min(0.9, s.supp * 1.1);
        DOWN.style.display = s.downed ? '' : 'none';
        if (s.downed) setText(DTXT, s.beingRevived ? 'Being patched up…' : `Bleeding out — ${s.bleed}s. Hang on, help is coming.`);
        if (s.downed) vig.style.opacity = 0.75;
        REV.style.display = s.revProg > 0 ? '' : 'none'; REVF.style.width = Math.round(s.revProg * 100) + '%';
        const rh = s.roster.map(r => `<div class="rm ${r.state}"><i></i>${r.name}${r.state === 'down' ? ' (wounded)' : r.state === 'medic' ? ' (medic)' : ''}</div>`).join('');
        if (ROS._h !== rh) { ROS._h = rh; ROS.innerHTML = rh; }
      },
      radar: (blips, yaw) => radar(blips, yaw, ['#7dd3ff', '#ff5a5a', '#ffd166']),
      markers: list => {
        while (mpool.length < list.length) mpool.push(el('div', 'cmk', h, '<span></span>'));
        mpool.forEach((m, i) => {
          const t = list[i]; if (!t || t.behind) { m.style.display = 'none'; return; }
          m.style.display = ''; m.style.opacity = t.a; m.className = 'cmk' + (t.order ? ' ord' : '');
          m.style.transform = `translate(${t.x}px,${t.y}px)`; const tx = t.d + 'm'; if (m.firstChild._v !== tx) { m.firstChild._v = tx; m.firstChild.textContent = tx; }
        });
      },
      remove: () => h.remove(),
    };
  }
}
