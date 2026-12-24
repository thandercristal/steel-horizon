import { aiUpdate as squadBrain } from './squadai.js';
import { poseFall, flinch, chooseFall } from './falls.js';
import { Bank } from './soundbank.js';
import { makeStrikeJet } from './jetmodel.js';
import * as THREE from 'three';
import './cheapshade.js';
import { makeSoldier, poseSoldier, soldierDetail } from './models.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { UI } from './ui.js';
import { AirMode, AIR_DEFAULT } from './airmode.js';
import { GroundMode, GROUND_DEFAULT } from './groundmode.js';
import { CommandMode } from './cmd/mode.js';
import { HeatTest } from './heat.js';
import { PowerTest, PowerLog } from './power.js';

const VERSION = typeof __VERSION__ !== 'undefined' ? __VERSION__ : 'dev';
const DEFAULTS = { control: 'joystick', invert: false, sensitivity: 1, holdAim: false, quality: 'high', volume: 0.8, mono: false, soft: true, invertLook: false, recoil: 1, feel: 'light', fps: 'smart', cooled: 2, aimHelp: true, ff: false, btnOpacity: 1, layouts: {}, groundSetup: GROUND_DEFAULT, airSetup: AIR_DEFAULT };

class Game {
  constructor() {
    this.settings = Object.assign({}, DEFAULTS);
    try { Object.assign(this.settings, JSON.parse(localStorage.getItem('sh-settings') || '{}')); const o = JSON.parse(localStorage.getItem('sh-settings') || '{}'); if (!(o.cooled >= 2)) { if (!o.cooled || o.fps === 30 || o.fps === 40) this.settings.fps = 'smart'; this.settings.cooled = 2; } if (!(o.war >= 2)) { this.settings.war = 2; this.settings.groundSetup = Object.assign({}, this.settings.groundSetup, { type: 'war', cmap: 'country', veh: Math.max(1, this.settings.groundSetup.veh ?? 1) }); } } catch (e) { } // once, after the phone got too hot
    const root = document.getElementById('app');
    { // a picture without see-through parts: the phone need not mix it with the page behind it
      const canvas = document.createElement('canvas'), o = { alpha: false, depth: true, stencil: false, antialias: this.settings.quality === 'high' }, context = canvas.getContext('webgl2', o);
      this.renderer = new THREE.WebGLRenderer(context ? { canvas, context } : { antialias: o.antialias }); }
    { // the phone may rest between two pictures: the next one is asked for just before it is due, not 120 times a second
      let id = 0; const R = this.renderer; R.setAnimationLoop = f => { const me = ++id; if (!f) return; const run = t => { if (me !== id) return; f(t); const w = (this.next || 0) - performance.now() - 7; if (w > 5) setTimeout(() => requestAnimationFrame(run), w); else requestAnimationFrame(run); }; requestAnimationFrame(run); }; }
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    root.appendChild(this.renderer.domElement);
    this.audio = new Audio(); this.audio.setVolume(this.settings.volume); this.audio.setMono(this.settings.mono); this.audio.setSoft(this.settings.soft);
    this.ui = new UI(root, this);
    this.input = new Input(root); this.input.applyLayout(this.settings.layouts); document.documentElement.style.setProperty('--bo', this.settings.btnOpacity);
    this.mode = null; this.paused = false; this.version = VERSION; this.log = new PowerLog(this);
    this.menuScene();
    addEventListener('resize', () => this.resize()); this.resize();
    document.addEventListener('visibilitychange', () => { if (document.hidden && this.mode && !this.paused && !this.testing) this.pause(); if (this.audio.ctx) document.hidden ? this.audio.ctx.suspend() : this.audio.ctx.resume(); });
    // Android back button (from the app shell)
    window.onAndroidBack = () => { if (this.testing) return true; if (this.mode) { this.paused ? this.quit() : this.pause(); return true; } return false; };
    this.last = performance.now();
    this.renderer.setAnimationLoop(t => this.frame(t));
    window.__game = this; window.__ai = squadBrain; window.__mk = makeSoldier; window.__pose = poseSoldier; window.__det = soldierDetail; window.__fall = poseFall; window.__fl = flinch; window.__cf = chooseFall; window.__Bank = Bank; window.__jet = makeStrikeJet;
  }
  saveSettings() {
    localStorage.setItem('sh-settings', JSON.stringify(this.settings));
    this.audio.setVolume(this.settings.volume); this.audio.setMono(this.settings.mono); this.audio.setSoft(this.settings.soft);
    document.documentElement.style.setProperty('--bo', this.settings.btnOpacity);
    this.applyQuality();
    if (this.mode instanceof AirMode || (this.mode && this.mode.air && this.mode.air.flying)) this.input.setTilt(this.settings.control === 'tilt');
  }
  applyQuality() {
    const hq = this.settings.quality === 'high';
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, hq ? 1.4 : 1));
    this.renderer.shadowMap.enabled = hq;
    this.resize();
  }
  menuScene() {
    // slow fly-by backdrop behind the menu
    this.ui.mainMenu(VERSION);
    this.input.setLayout('none');
    this.backdrop = new AirMode(this, { combat: false, backdrop: true });
    this.input.setLayout('none');
    this.backdrop.hud.remove(); this.audio.silence();
    this.ui.message('', 0);
    this.applyQuality();
  }
  powerTest(done, op) { this.version = VERSION; return new PowerTest(this, done, op); }
  heatTest(done) { this.version = VERSION; return new HeatTest(this, done); }
  // setup: only for the heat test, the player's own choice stays as it is
  start(kind, setup = null) {
    this.audio.start(); this.audio.setVolume(this.settings.volume); this.audio.setMono(this.settings.mono); this.audio.setSoft(this.settings.soft);
    try { document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => { }); screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => { }); } catch (e) { }
    this.ui.clearMenus(); this.ui.loading(true);
    setTimeout(() => {
      if (this.backdrop) { this.backdrop.dispose(); this.backdrop = null; }
      if (this.mode) { this.mode.dispose(); this.mode = null; }
      this.kind = kind;
      this.mode = kind === 'cmd' ? new CommandMode(this) : kind === 'ground' ? new GroundMode(this, setup || this.settings.groundSetup) : new AirMode(this, { combat: kind === 'air', runway: kind === 'free', setup: this.settings.airSetup });
      this.paused = false; this.ui.loading(false); this.resize();
      document.body.classList.add('ingame');
    }, 30);
  }
  pause() {
    if (!this.mode || this.paused) return;
    this.paused = true; this.audio.silence(); this.input.setLayout('none');
    this.ui.pauseMenu(() => this.resume(), () => this.quit());
  }
  endBattle(won, stats) {
    if (!this.mode || this.paused) return;
    this.paused = true; this.audio.silence(); this.input.setLayout('none');
    const kind = this.kind;
    this.ui.endScreen(won, stats, () => this.start(kind), () => { this.quit(); this.ui.setup(kind); }, () => this.quit());
  }
  resume() {
    this.ui.clearMenus(); this.paused = false;
    if (this.mode.cmdLog) this.mode.resume(); else if (this.mode instanceof GroundMode) this.mode.resume(); else this.input.setLayout('jet');
    if (this.mode.cmdLog) { } else if (this.mode instanceof AirMode) this.audio.engineOn(); else this.audio.windOn(0.06);
    this.last = performance.now();
  }
  quit() {
    if (window.__updateReady && window.Android && Android.reload) { Android.reload(); return; }
    this.log.save(); this.ui.clearMenus(); this.mode.dispose(); this.mode = null; this.paused = false;
    document.body.classList.remove('ingame');
    this.menuScene();
  }
  resize() {
    const w = innerWidth, h = innerHeight;
    this.renderer.setSize(w, h);
    const m = this.mode || this.backdrop; if (m) m.resize(w, h);
  }
  frame(t) {
    // frame limit: half the frames is half the heat on a 120 Hz screen. A paused picture hardly needs any.
    const gap = this.mode && this.paused ? 150 : !this.mode ? 1000 / 30 : this.settings.fps === 120 ? 0 : 1000 / (this.settings.fps === 'smart' ? (this.mode.lively === false ? 30 : 40) : this.settings.fps);
    if (gap) { if (t < this.next - 1.5) return; this.next = Math.max(t, (this.next || 0) + gap); if (this.next - t < gap * 0.5) this.next += gap; }
    let dt = Math.min(0.05, (t - this.last) / 1000); this.last = t;
    const m = this.mode, c0 = performance.now();
    if (m && !this.paused) {
      const steps = m.draw ? 1 : dt > (m instanceof GroundMode && !(m.air && m.air.flying) ? 0.037 : 1 / 50) ? 2 : 1; // at 40 pictures a second one step of thinking is enough
      for (let i = 0; i < steps; i++) m.update(dt / steps);
      this.input.endFrame();
      if (m.draw) m.draw(); else if (!m.mapUi) { if (m.shadowTick) m.shadowTick(this.renderer); this.renderer.render(m.scene, m.camera); } // nothing to draw behind the big map
      if (m instanceof GroundMode || m.cmdLog) this.log.tick(m, c0, performance.now() - c0);
    } else if (!m && this.backdrop) {
      this.backdropFly(dt);
      this.renderer.render(this.backdrop.scene, this.backdrop.camera);
    } else if (m && !m.draw) this.renderer.render(m.scene, m.camera);
    this.ui.tick(dt);
  }
  backdropFly(dt) {
    const b = this.backdrop, p = b.player;
    b.time += dt;
    p.inp.throttle = 0.7; p.inp.pitch = 0.02 + Math.sin(b.time * 0.3) * 0.05; p.inp.roll = Math.sin(b.time * 0.2) * 0.12;
    if (p.pos.y < 900) p.inp.pitch = 0.3;
    p.physics(dt);
    if (Math.hypot(p.pos.x, p.pos.z) > 5000 || !p.alive) { p.alive = true; b.spawnPlayer(); }
    const cam = b.camera, ang = b.time * 0.12;
    cam.position.copy(p.pos).add(new THREE.Vector3(Math.sin(ang) * 30, 7 + Math.sin(ang * 0.7) * 4, Math.cos(ang) * 30));
    cam.up.set(0, 1, 0); cam.lookAt(p.pos); cam.setViewOffset(innerWidth, innerHeight, -innerWidth * 0.24, 0, innerWidth, innerHeight); cam.fov = 42; cam.updateProjectionMatrix();
    b.fx.update(dt);
  }
}

window.buzz = ms => { try { if (window.Android && Android.vibrate) Android.vibrate(ms); else if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { } };
new Game();
