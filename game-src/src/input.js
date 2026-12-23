// Touch controls (virtual stick, look pad, buttons, throttle slider), tilt steering, and keyboard for desktop testing.
import { ICON } from './icons.js';
const el = (tag, cls, parent, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; (parent || document.body).appendChild(e); return e; };

// What a finger moves on the screen is only shown together with the next game picture. Shown at once, every finger move made the phone put the whole screen together again.
const later = new Map(), show = (e, t) => later.set(e, t), now = (e, t) => { later.delete(e); e.style.transform = t; };
const flush = () => { if (later.size) { for (const [e, t] of later) e.style.transform = t; later.clear(); } };

class Stick {
  constructor(parent, zoneCls) {
    this.zone = el('div', 'zone ' + zoneCls, parent);
    this.base = el('div', 'stick-base', this.zone);
    this.knob = el('div', 'stick-knob', this.base);
    this.x = 0; this.y = 0; this.id = null; this.r = 60;
    const z = this.zone;
    z.addEventListener('pointerdown', e => {
      if (this.id !== null) return;
      this.id = e.pointerId; z.setPointerCapture(e.pointerId);
      const rect = z.getBoundingClientRect();
      this.cx = e.clientX; this.cy = e.clientY;
      this.base.style.left = (e.clientX - rect.left) + 'px'; this.base.style.top = (e.clientY - rect.top) + 'px';
      this.base.classList.add('active'); this.move(e);
    });
    z.addEventListener('pointermove', e => { if (e.pointerId === this.id) this.move(e); });
    const end = e => { if (e.pointerId !== this.id) return; this.id = null; this.x = this.y = 0; now(this.knob, ''); this.base.classList.remove('active'); this.base.style.left = ''; this.base.style.top = ''; };
    z.addEventListener('pointerup', end); z.addEventListener('pointercancel', end);
  }
  move(e) {
    let dx = e.clientX - this.cx, dy = e.clientY - this.cy;
    const d = Math.hypot(dx, dy);
    if (d > this.r) { dx *= this.r / d; dy *= this.r / d; }
    this.x = dx / this.r; this.y = dy / this.r;
    const k = 1 / (this.scale || 1); show(this.knob, `translate(${dx * k}px, ${dy * k}px)`);
  }
}

class Button {
  // look: optional {dx, dy} accumulator. When given, dragging the held button also turns the view.
  constructor(parent, cls, label, look = null) {
    this.e = el('div', 'btn ' + cls, parent, label);
    this.down = false; this.pressed = false; this.id = null;
    this.e.addEventListener('pointerdown', ev => { ev.stopPropagation(); this.id = ev.pointerId; this.e.setPointerCapture(ev.pointerId); this.down = true; this.pressed = true; this.e.classList.add('on'); this.sx = this.px = ev.clientX; this.sy = this.py = ev.clientY; });
    if (look) this.e.addEventListener('pointermove', ev => {
      if (ev.pointerId !== this.id) return;
      look.dx += ev.clientX - this.px; look.dy += ev.clientY - this.py; this.px = ev.clientX; this.py = ev.clientY;
      // the button leans toward the finger so you can feel the drag
      const dx = ev.clientX - this.sx, dy = ev.clientY - this.sy, d = Math.hypot(dx, dy) || 1, k = Math.min(d, 34) / d;
      show(this.e, `translate(${dx * k}px, ${dy * k}px)`);
    });
    const up = ev => { if (ev.pointerId !== this.id) return; this.down = false; this.id = null; this.e.classList.remove('on'); if (look) now(this.e, ''); };
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) this.e.addEventListener(n, up);
  }
  icon(n) { if (this._i !== n) { this._i = n; const v = this.e.querySelector('svg'); if (v) v.outerHTML = ICON[n]; } }
  // seconds left until it can be used again, 0 = ready
  wait(n) { if (this._w === n) return; this._w = n; if (!this.em) this.em = el('em', '', this.e); this.em.textContent = n; this.em.style.display = n ? '' : 'none'; this.e.classList.toggle('empty', n > 0); }
  count(n) { if (this._n === n) return; this._n = n; if (!this.em) this.em = el('em', '', this.e); this.em.textContent = n; this.e.classList.toggle('empty', n <= 0); }
}

class Slider {
  constructor(parent, cls) {
    this.e = el('div', 'slider ' + cls, parent);
    this.fill = el('div', 'slider-fill', this.e);
    this.thumb = el('div', 'slider-thumb', this.e);
    this.lab = el('div', 'slider-label', this.e);
    this.value = 0.6; this.id = null;
    const set = ev => { const r = this.e.getBoundingClientRect(); this.value = Math.min(1, Math.max(0, 1 - (ev.clientY - r.top) / r.height)); this.draw(); };
    this.e.addEventListener('pointerdown', ev => { ev.stopPropagation(); this.id = ev.pointerId; this.e.setPointerCapture(ev.pointerId); set(ev); });
    this.e.addEventListener('pointermove', ev => { if (ev.pointerId === this.id) set(ev); });
    const up = ev => { if (ev.pointerId === this.id) this.id = null; };
    this.e.addEventListener('pointerup', up); this.e.addEventListener('pointercancel', up);
    this.draw();
  }
  draw() {
    const p = this.value * 100;
    this.fill.style.height = p + '%'; this.thumb.style.bottom = `calc(${p}% - 14px)`;
    this.e.classList.toggle('ab', this.value > 0.92);
    this.lab.textContent = this.value > 0.92 ? 'AB' : Math.round(this.value * 100) + '%';
  }
}

export class Input {
  constructor(root) {
    this.root = el('div', 'controls', root);
    this.layouts = {};
    this.keys = new Set();
    this.tilt = { roll: 0, pitch: 0, ok: false };
    this.calib = null; this.grav = null;
    this.look = { dx: 0, dy: 0 };
    this.mode = 'none';
    this.useTilt = false;

    // ---- jet layout
    const J = this.layouts.jet = el('div', 'layout jet', this.root);
    this.jStick = new Stick(J, 'left');
    this.throttle = new Slider(J, 'throttle');
    this.items = { jet: [{ key: 'stick', name: 'Joystick', e: this.jStick.base, stick: this.jStick }, { key: 'throttle', name: 'Throttle', e: this.throttle.e }], ground: [] };
    const jb = (key, cls, icon, name) => { const b = new Button(J, cls, ICON[icon] || name); this.items.jet.push({ key, name, e: b.e }); return b; };
    this.jb = {
      gun: jb('gun', 'gun big', 'gun', 'Cannon'), msl: jb('msl', 'msl', 'msl', 'Missile'), flr: jb('flr', 'flr', 'flr', 'Flares'), bomb: jb('bomb', 'bomb', 'bomb', 'Bomb'), eject: jb('eject', 'eject word', 'eject', 'Eject'),
      cam: jb('cam', 'cam sq', 'cam', 'Camera'), tgt: jb('tgt', 'tgt sq', 'tgt', 'Next target'), pause: jb('pause', 'pause sq', 'pause', 'Pause'), recal: jb('recal', 'recal sq', 'level', 'Set level'),
    };

    // ---- ground layout
    const G = this.layouts.ground = el('div', 'layout ground', this.root);
    this.gStick = new Stick(G, 'left');
    const pad = this.lookPad = el('div', 'zone right', G);
    let lid = null, lx = 0, ly = 0;
    pad.addEventListener('pointerdown', e => { if (lid !== null) return; lid = e.pointerId; pad.setPointerCapture(e.pointerId); lx = e.clientX; ly = e.clientY; });
    pad.addEventListener('pointermove', e => { if (e.pointerId !== lid) return; this.look.dx += e.clientX - lx; this.look.dy += e.clientY - ly; lx = e.clientX; ly = e.clientY; });
    const lup = e => { if (e.pointerId === lid) lid = null; };
    pad.addEventListener('pointerup', lup); pad.addEventListener('pointercancel', lup);
    this.items.ground.push({ key: 'stick', name: 'Joystick', e: this.gStick.base, stick: this.gStick });
    const gb = (key, cls, icon, name, look) => { const b = new Button(G, cls, ICON[icon] || icon, look); this.items.ground.push({ key, name, e: b.e }); return b; };
    this.gb = {
      fire: gb('fire', 'fire big', 'fire', 'Fire', this.look), fire2: gb('fire2', 'fire2', 'fire', 'Left fire', this.look), ads: gb('ads', 'ads', 'aim', 'Aim', this.look),
      reload: gb('reload', 'reload', 'reload', 'Reload'), swap: gb('swap', 'swap', 'swap', 'Change gun'), crouch: gb('crouch', 'crouch', 'crouch', 'Crouch'), nade: gb('nade', 'nade', 'nade', 'Grenade'),
      pause: gb('pause', 'pause sq', 'pause', 'Pause'), oFollow: gb('o1', 'order sq o1', 'follow', 'Follow me'), oHold: gb('o2', 'order sq o2', 'hold', 'Hold here'), oMove: gb('o3', 'order sq o3', 'move', 'Move there'), push: gb('push', 'order sq o4', 'veh', 'Vehicles'), oSmoke: gb('o5', 'order sq o5', 'smoke', 'Squad smoke'), radio: gb('radio', 'radio sq', 'radio', 'Radio, air strike'), nv: gb('nv', 'nv sq', 'nv', 'Night vision'), enter: gb('enter', 'enter word', 'Get in', 'Get in'), seat: gb('seat', 'seat word', 'Drive', 'Change seat'),
      map: new Button(G, 'mapbtn', ''), revive: gb('revive', 'revive2', 'revive', 'Revive'), giveup: gb('giveup', 'giveup word', 'Give up and respawn', 'Give up'),
    };

    // what the vehicles should do
    this.vehMenu = el('div', 'vehmenu', G, '<b data-k="auto">Fight on your own</b><b data-k="attack">Attack there</b><b data-k="follow">Cover me</b><b data-k="push">Push with me</b><b data-k="stay">Wait here</b><b data-k="home">Fall back</b><b data-k="truck">Call a truck</b><b data-k="heli">Helicopter there</b>'); this.vehTap = null; this.vehMenu.addEventListener('pointerdown', e => { const n = e.target.closest('b'); if (!n) return; e.stopPropagation(); this.vehTap = n.dataset.k; });

    // the names of your squad, tappable
    this.names = el('div', 'roster', G); this.nameTap = null; this.names.addEventListener('pointerdown', e => { const n = e.target.closest('.rm'); if (!n) return; e.stopPropagation(); this.nameTap = n.dataset.n; });

    // ---- keyboard (desktop testing)
    addEventListener('keydown', e => this.keys.add(e.code));
    addEventListener('keyup', e => this.keys.delete(e.code));
    addEventListener('mousemove', e => { if (document.pointerLockElement) { this.look.dx += e.movementX; this.look.dy += e.movementY; } });

    // ---- tilt
    addEventListener('devicemotion', e => {
      const g = e.accelerationIncludingGravity; if (!g || g.x === null) return;
      this.grav = [g.x, g.y, g.z]; this.tilt.ok = true;
    });
    this.setLayout('none');
  }

  // saved positions: center as a fraction of the screen, plus a size factor. No entry = the default from style.css
  applyLayout(all) {
    for (const k in this.items) for (const it of this.items[k]) {
      const o = (all[k] || {})[it.key], st = it.e.style;
      if (it.stick) { // the joystick only rests here; it still jumps to wherever your thumb lands
        const z = it.stick.zone.style; it.stick.r = 60 * (o ? o.s : 1);
        if (o) { z.setProperty('--sx', o.x * 100 + 'vw'); z.setProperty('--sy', o.y * 100 + 'vh'); z.setProperty('--ss', o.s); } else for (const v of ['--sx', '--sy', '--ss']) z.removeProperty(v);
        it.stick.scale = o ? o.s : 1;
      } else if (o) { st.left = o.x * 100 + '%'; st.top = o.y * 100 + '%'; st.right = st.bottom = 'auto'; st.translate = '-50% -50%'; st.scale = o.s; }
      else st.left = st.top = st.right = st.bottom = st.translate = st.scale = '';
    }
  }
  takeName() { const n = this.nameTap; this.nameTap = null; return n; }
  setLayout(name) {
    this.mode = name;
    // let go of everything, so nothing stays held through a pause
    for (const set of [this.jb, this.gb]) for (const k in set) { const b = set[k]; b.down = b.pressed = false; b.id = null; b.e.classList.remove('on'); now(b.e, ''); }
    this.look.dx = this.look.dy = 0;
    for (const k in this.layouts) this.layouts[k].style.display = k === name ? 'block' : 'none';
    this.layouts.jet.classList.toggle('tiltmode', this.useTilt);
  }
  setTilt(on) { this.useTilt = on; this.layouts.jet.classList.toggle('tiltmode', on); this.calibrate(); }

  // gravity in screen coordinates (x right, y up), handles landscape rotation
  screenGravity() {
    if (!this.grav) return null;
    const [gx, gy, gz] = this.grav;
    const a = ((screen.orientation && screen.orientation.angle) || window.orientation || 0) * Math.PI / 180;
    const sx = gx * Math.cos(a) - gy * Math.sin(a);
    const sy = gx * Math.sin(a) + gy * Math.cos(a);
    return [sx, sy, gz];
  }
  calibrate() { this.pollAndroid(); const g = this.screenGravity(); this.calib = g ? { roll: -Math.atan2(g[0], Math.hypot(g[1], g[2])), pitch: Math.atan2(g[1], g[2]) } : null; }
  pollAndroid() { if (window.Android && Android.gravity) { const g = Android.gravity().split(',').map(Number); if (g.length === 3 && !g.some(isNaN)) { this.grav = g; this.tilt.ok = true; } } }

  update() {
    // tilt → steering
    if (this.useTilt) {
      this.pollAndroid();
      const g = this.screenGravity();
      if (g) {
        if (!this.calib) this.calibrate();
        const roll = -Math.atan2(g[0], Math.hypot(g[1], g[2])) - this.calib.roll; // steer like a wheel
        const pitch = Math.atan2(g[1], g[2]) - this.calib.pitch;
        const dz = v => Math.abs(v) < 0.03 ? 0 : v - Math.sign(v) * 0.03;
        this.tilt.roll = Math.max(-1, Math.min(1, dz(roll) / 0.55));
        this.tilt.pitch = Math.max(-1, Math.min(1, dz(pitch) / 0.45));
      }
    }
  }
  key(c) { return this.keys.has(c); }
  consumeLook() { const l = { dx: this.look.dx, dy: this.look.dy }; this.look.dx = this.look.dy = 0; return l; }
  endFrame() { flush(); for (const set of [this.jb, this.gb]) for (const k in set) set[k].pressed = false; }
}
