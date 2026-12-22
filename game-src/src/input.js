// Touch controls (virtual stick, look pad, buttons, throttle slider), tilt steering, and keyboard for desktop testing.
const el = (tag, cls, parent, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; (parent || document.body).appendChild(e); return e; };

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
    const end = e => { if (e.pointerId !== this.id) return; this.id = null; this.x = this.y = 0; this.knob.style.transform = ''; this.base.classList.remove('active'); this.base.style.left = ''; this.base.style.top = ''; };
    z.addEventListener('pointerup', end); z.addEventListener('pointercancel', end);
  }
  move(e) {
    let dx = e.clientX - this.cx, dy = e.clientY - this.cy;
    const d = Math.hypot(dx, dy);
    if (d > this.r) { dx *= this.r / d; dy *= this.r / d; }
    this.x = dx / this.r; this.y = dy / this.r;
    this.knob.style.transform = `translate(${dx}px, ${dy}px)`;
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
      this.e.style.transform = `translate(${dx * k}px, ${dy * k}px)`;
    });
    const up = ev => { if (ev.pointerId !== this.id) return; this.down = false; this.id = null; this.e.classList.remove('on'); if (look) this.e.style.transform = ''; };
    for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) this.e.addEventListener(n, up);
  }
  label(t) { if (this._l !== t) { this._l = t; this.e.innerHTML = t; } }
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
    this.jb = {
      gun: new Button(J, 'gun big', 'GUN'),
      msl: new Button(J, 'msl', 'MSL'),
      flr: new Button(J, 'flr', 'FLR'),
      cam: new Button(J, 'cam small', 'CAM'),
      tgt: new Button(J, 'tgt small', 'TGT'),
      pause: new Button(J, 'pause small', '❚❚'),
      recal: new Button(J, 'recal small', 'LEVEL'),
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
    this.gb = {
      fire: new Button(G, 'fire big', 'FIRE', this.look),
      fire2: new Button(G, 'fire2', 'FIRE', this.look),
      ads: new Button(G, 'ads', 'AIM', this.look),
      reload: new Button(G, 'reload', 'R'),
      crouch: new Button(G, 'crouch', 'CROUCH'),
      nade: new Button(G, 'nade', 'NADE'),
      pause: new Button(G, 'pause small', '❚❚'),
      oFollow: new Button(G, 'order o1', 'FOLLOW'),
      oHold: new Button(G, 'order o2', 'HOLD'),
      oMove: new Button(G, 'order o3', 'MOVE'),
      revive: new Button(G, 'revive2', 'HOLD TO<br>REVIVE'),
      giveup: new Button(G, 'giveup small', 'Give up & respawn'),
    };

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

  setLayout(name) {
    this.mode = name;
    // let go of everything, so nothing stays held through a pause
    for (const set of [this.jb, this.gb]) for (const k in set) { const b = set[k]; b.down = b.pressed = false; b.id = null; b.e.classList.remove('on'); b.e.style.transform = ''; }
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
  endFrame() { for (const set of [this.jb, this.gb]) for (const k in set) set[k].pressed = false; }
}
