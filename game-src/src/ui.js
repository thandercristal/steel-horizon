// Menus, settings, messages and HUDs (plain DOM over the 3D canvas). Look: see style.css. Icons: icons.js.
import { savedWar } from './war.js';
import { canPower, lastPower, showPower, lastLog, showLog } from './power.js';
import { ICON } from './icons.js';
const el = (tag, cls, parent, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; (parent || document.body).appendChild(e); return e; };
const pct = v => Math.round(v * 100) + '%';
const setCls = (e, v) => { if (e._c !== v) { e._c = v; e.className = v; } }, setSty = (e, k, v) => { const q = '_s' + k; if (e[q] !== v) { e[q] = v; e.style[k] = v; } }, setAt = (e, x, y) => { const t = `translate(${Math.round(x * 2) / 2}px,${Math.round(y * 2) / 2}px)`; if (e._t !== t) { e._t = t; e.style.transform = t; } }, far5 = d => d > 60 ? Math.round(d / 10) * 10 : d; // only touch the screen when something really changed
const setText = (e, v) => { if (e._v !== v) { e._v = v; e.textContent = v; } };
const PLACE = { town: 'town', farms: 'farmland', ridge: 'ridge', village: 'desert village', pines: 'pine forest', alpvillage: 'alpine village' };
const RAIDJOB = { any: 'random job', hostage: 'hostage', docs: 'documents', cache: 'weapons store' };
const TIME = { day: 'daylight', sunset: 'sunset', fog: 'fog' };

const CMAP = { israel: 'dry hills', country: 'big country', alps: 'mountain pass', valley: 'farm country', town: 'town' };
export class UI {
  constructor(root, game) {
    this.root = root; this.game = game;
    this.msg = el('div', 'msg', root);
    this.feed = el('div', 'feed', root);
    this.hit = el('div', 'hitmark', root, '<i></i><i></i><i></i><i></i>');
    this.dmg = el('div', 'dmgdir', root);
    this.rotate = el('div', 'rotate', root, 'Turn your phone<br>sideways');
    this.msgT = 0;
  }
  clearMenus() { document.body.classList.remove('panel'); if (this.menu) { this.menu.remove(); this.menu = null; } }
  // a grey panel on the left; the live world stays visible beside it
  plate(size = '', dim = false) { this.clearMenus(); document.body.classList.add('panel'); this.menu = el('div', 'menu' + (dim ? ' dim' : ''), this.root); return el('div', 'plate ' + size, this.menu); }
  head(p, text, back) { const h = el('div', 'head', p); if (back) el('i', '', h, ICON.back).onclick = back; const t = el('span', '', h, text); if (back) t.onclick = back; return h; }

  mainMenu(version) {
    version = this.version = version || this.version;
    const S = this.game.settings, g = S.groundSetup, a = S.airSetup, p = this.plate();
    el('div', 'title', p, 'Steel Horizon');
    const mode = (name, desc, fn) => { el('div', 'mode', p, `<b>${name}</b><span>${desc}</span>`).onclick = fn; };
    mode('Commander', 'New. Plan a battle, watch it from above', () => this.game.start('cmd'));
    const w = savedWar(); { /* locked while it makes phones hot. Holding the line for three seconds opens it anyway, for testing */ const go = () => { g.type0 = g.type === 'raid' || g.type === 'op' ? g.type0 : g.type; g.type = 'op'; this.setup('ground'); }, m = el('div', 'mode locked', p, '<b>Operation</b><span>Locked for now, it makes phones too hot</span>'); let t = 0, held = false; m.addEventListener('pointerdown', () => { held = false; t = setTimeout(() => { held = true; go(); }, 3000); }); for (const e of ['pointerup', 'pointercancel', 'pointerleave']) m.addEventListener(e, () => clearTimeout(t)); m.onclick = () => { if (!held) this.lockedNote(); }; } mode('Night raid', `${(g.rf ?? 4) + 1} of you, ${RAIDJOB[g.job || 'any']}`, () => { g.type0 = g.type === 'raid' || g.type === 'op' ? g.type0 : g.type; g.type = 'raid'; this.setup('ground'); });
    mode('Ground battle', g.type === 'raid' || g.type === 'op' ? 'War, conquest, battles and waves' : g.type === 'war' ? `War, ${(g.cf ?? 19) + 1} against ${g.ce ?? 20}, ${w ? `${CMAP[w.cmap] || CMAP.valley}, round ${w.round}` : CMAP[g.cmap] || CMAP.valley}` : g.type === 'conquest' ? `Conquest, ${(g.cf ?? 19) + 1} against ${g.ce ?? 20}, ${CMAP[g.cmap] || CMAP.valley}` : `${g.friends + 1} against ${g.enemies}, ${PLACE[g.map] || PLACE.town}, ${TIME[g.time]}${g.type === 'waves' ? ', endless waves' : ''}`, () => { if (g.type === 'raid' || g.type === 'op') g.type = g.type0 || 'war'; this.setup('ground'); });
    const duo = el('div', 'duo', p), half = (name, desc, fn) => { el('div', 'mode', duo, `<b>${name}</b><span>${desc}</span>`).onclick = fn; };
    half('Air battle', `${a.wingmen + 1} against ${a.enemies}${a.type === 'waves' ? ', endless waves' : ''}`, () => this.setup('air'));
    half('Free flight', 'Go anywhere', () => this.game.start('free'));
    const l = el('div', 'links', p), home = () => this.mainMenu();
    el('div', 'link', l, 'Settings').onclick = () => this.settings(home);
    el('div', 'link', l, 'Buttons').onclick = () => this.editPick(home);
    el('div', 'link', l, 'How to play').onclick = () => this.help(home);
    el('div', 'link', l, 'Other game').onclick = () => { location.hash = ''; location.reload(); };
    el('div', 'version', this.menu, version);
  }

  lockedNote() { const p = this.plate(), back = () => this.mainMenu(); this.head(p, 'Operation is locked', back); el('div', 'locknote', p, 'This mode is new, and right now it makes phones much too hot. Nothing is wrong with your phone.<br><br>It opens again as soon as that is fixed. Everything else works as always.'); el('div', 'cta start', this.menu, 'OK').onclick = back; }

  opt(box, label, opts, get, set) {
    const r = el('div', 'opt', box); el('label', '', r, label); const g = el('div', 'seg', r);
    for (const [v, t] of opts) { const b = el('div', get() === v ? 'on' : '', g, t); b.onclick = () => { set(v); [...g.children].forEach(c => c.className = ''); b.className = 'on'; }; }
  }

  // ---------- battle setup ----------
  setup(kind) {
    const G = this.game, key = kind + 'Setup', S = G.settings[key] = Object.assign(kind === 'ground' ? { veh: 1, jets: 1, cls: 'rifleman', cmap: 'valley', cf: 19, ce: 20, ct: 200 } : {}, G.settings[key]), ground = kind === 'ground', raid = ground && S.type === 'raid', op = ground && S.type === 'op'; if (op) { S.omap ??= 'israel'; S.of ??= 19; S.oe ??= 22; } if (raid) for (const [k, v] of [['rf', 4], ['rn', 15], ['job', 'any'], ['place', 'new']]) if (S[k] === undefined) S[k] = v; if (raid && S.place === 'new') S.place = 'new';
    const p = this.plate('wide'); this.menu.classList.add(kind);
    this.head(p, op ? 'Operation' : raid ? 'Night raid' : ground ? 'Ground battle' : 'Air battle', () => this.mainMenu());
    const box = el('div', 'opts', p), field = el('div', 'field', this.menu), go = el('div', 'cta start', this.menu, 'Start battle'), old = ground ? savedWar() : null, more = old ? el('div', 'cta again', this.menu, `Continue, round ${old.round}`) : null; go.onclick = () => G.start(kind);
    if (more) more.onclick = () => G.start(kind, Object.assign({}, old.setup, { cls: S.cls, time: S.time, resume: old }));
    const cta = () => { const w = ground && S.type === 'war'; if (w && S.veh < 1) S.veh = 1; if (w && S.cmap === 'town') S.cmap = 'valley'; go.textContent = op ? 'Plan it on the map' : raid ? 'Start the raid' : w ? 'Start a new war' : 'Start battle'; go.classList.toggle('quiet', !!more && w); if (more) more.style.display = w ? '' : 'none'; };
    const ranks = (n, extra, me) => { let h = ''; const ic = ground ? ICON.soldier : ICON.jet; for (let i = 0; i < n; i++) h += `<i class="${me && i === n - 1 ? 'me' : ''}">${ic}</i>`; for (let i = 0; i < extra; i++) h += `<i class="res0">${ic}</i>`; return h; };
    const army = (cls, n, res, who) => `<div class="army ${cls}"><b>${n}<small>${who}${res ? `, ${res} in reserve` : ''}</small></b><div class="ranks">${ranks(n, Math.min(res, ground ? 48 - n : 0), cls === 'us')}</div></div>`;
    const draw = () => {
      if (op) { field.innerHTML = army('them', S.oe, 0, 'enemies, and fresh ones on the way') + army('us', S.of + 1, 0, 'with you'); return; }
      if (raid) { field.innerHTML = `<div class="army them"><b>${S.rn}<small>militants, who don't know you are coming</small></b><div class="ranks">${ranks(S.rn, 0, false)}</div></div>` + army('us', S.rf + 1, 0, 'with you'); return; }
      if (ground && (S.type === 'conquest' || S.type === 'war')) { field.innerHTML = army('them', S.ce, 0, `enemies, ${S.ct} strength`) + army('us', S.cf + 1, 0, `with you, ${S.ct} strength`); return; }
      const us = (ground ? S.friends : S.wingmen), k = ground && S.type === 'battle' ? S.tickets : 0;
      field.innerHTML = army('them', S.enemies, S.enemies * k, S.type === 'waves' ? 'in the first waves' : 'enemies') + army('us', us + 1, us * k, us ? 'with you' : 'just you');
    };
    const row = (label, k, opts) => this.opt(box, label, opts, () => S[k], v => { const t = k === 'type' || k === 'map'; S[k] = v; G.saveSettings(); if (t) { cta(); fill(); } draw(); });
    const fill = () => {
      box.innerHTML = '';
      if (op) { row('Where', 'omap', [['israel', 'Israel, dry hills'], ['country', 'Green country']]); row('Your side', 'of', [[14, '15'], [19, '20'], [24, '25']]); row('Enemies', 'oe', [[16, '16'], [22, '22'], [28, '28'], [34, '34']]); row('Your class', 'cls', [['rifleman', 'Rifle'], ['gunner', 'Gunner'], ['medic', 'Medic'], ['marksman', 'Marks'], ['rocketeer', 'Rocket']]); row('Enemy skill', 'skill', [['easy', 'Easy'], ['normal', 'Normal'], ['hard', 'Hard']]); return; }
      if (raid) {
        row('Job', 'job', [['any', 'Random'], ['hostage', 'Hostage'], ['docs', 'Documents'], ['cache', 'Weapons']]); row('Your team', 'rf', [[2, '3'], [3, '4'], [4, '5'], [5, '6']]); row('Militants', 'rn', [[10, '10'], [12, '12'], [15, '15'], [18, '18']]);
        row('Your class', 'cls', [['rifleman', 'Rifle'], ['gunner', 'Gunner'], ['medic', 'Medic'], ['marksman', 'Marks']]); row('Militants are', 'skill', [['easy', 'Easy'], ['normal', 'Normal'], ['hard', 'Hard']]);
        this.opt(box, 'Compound', [['new', 'New every time'], ['same', S.seed ? 'Again no. ' + S.seed : 'The last one'], ['pick', 'Type a number']], () => S.place, v => { S.place = v; G.saveSettings(); num.style.display = v === 'pick' ? '' : 'none'; }); const num = el('input', 'num', box); num.type = 'number'; num.inputMode = 'numeric'; num.placeholder = '1000 to 9999'; num.style.display = S.place === 'pick' ? '' : 'none'; if (S.seed) num.value = S.seed; num.oninput = () => { const v = Math.floor(+num.value); if (v >= 1000 && v <= 9999) { S.seed = v; G.saveSettings(); } }; if (S.cls === 'rocketeer') S.cls = 'rifleman'; return;
      }
      const war = ground && S.type === 'war', cq = war || (ground && S.type === 'conquest'); if (ground) row('Battle type', 'type', [['war', 'War'], ['conquest', 'Conquest'], ['battle', 'One battle'], ['waves', 'Waves']]);
      if (cq) { row('Where', 'cmap', [['israel', 'Israel'], ['country', 'Big country'], ['alps', 'Mountain pass'], ['valley', 'Farm country'], ...(war ? [] : [['town', 'Town']])]); row('Your side', 'cf', [[14, '15'], [19, '20'], [24, '25'], [29, '30']]); row('Enemies', 'ce', [[15, '15'], [20, '20'], [25, '25'], [30, '30']]); row('Length', 'ct', [[100, 'Short'], [200, 'Normal'], [400, 'Long']]); }
      if (ground && !cq) row('Where', 'map', [['town', 'Town'], ['farms', 'Farms'], ['ridge', 'Ridge'], ['pines', 'Forest'], ['alpvillage', 'Alps'], ['village', 'Desert']]);
      if (!ground) row('Battle type', 'type', [['battle', 'One battle'], ['waves', 'Endless waves']]);
      if (cq) { /* rows above */ } else if (ground) {
        row('Your side', 'friends', [[0, 'Alone'], [3, '3'], [7, '7'], [11, '11'], [15, '15']]);
        row(S.type === 'waves' ? 'Wave size' : 'Enemies', 'enemies', [[6, '6'], [12, '12'], [18, '18'], [24, '24']]);
        if (S.type === 'battle') row('Reserves', 'tickets', [[0, 'None'], [1, 'Some'], [3, 'Many']]);
      } else {
        row('Wingmen', 'wingmen', [[0, 'None'], [1, '1'], [2, '2'], [4, '4']]);
        row('Enemy jets', 'enemies', [[1, '1'], [2, '2'], [3, '3'], [5, '5'], [8, '8']]);
      }
      if (ground) row('Your class', 'cls', [['rifleman', 'Rifle'], ['gunner', 'Gunner'], ['medic', 'Medic'], ['marksman', 'Marks'], ['rocketeer', 'Rocket']]);
      if (ground && S.type !== 'waves' && (cq || S.map !== 'village')) row('Vehicles', 'veh', [...(war ? [] : [[0, 'None']]), [1, 'Some'], [2, 'Many']]);
      if (ground && S.type !== 'waves' && (cq || S.map !== 'village')) row('Jets', 'jets', [[0, 'None'], [3, 'On call'], [1, 'Some'], [2, 'Many']]);
      row('Enemy skill', 'skill', [['easy', 'Easy'], ['normal', 'Normal'], ['hard', 'Hard']]);
      if (ground) row('Conditions', 'time', [['day', 'Day'], ['sunset', 'Sunset'], ['fog', 'Fog']]);
    };
    fill(); draw(); cta();
  }

  endScreen(won, stats, again, change, quit) {
    const p = this.plate('', true);
    el('div', 'res ' + (won ? '' : 'bad'), p, won ? 'Victory' : 'Defeat');
    for (const [k, v] of stats) el('div', 'stat', p, `<span>${k}</span><b>${v}</b>`);
    const l = el('div', 'links', p); el('div', 'link', l, 'Change setup').onclick = change; el('div', 'link', l, 'Main menu').onclick = quit;
    el('div', 'cta start', this.menu, 'Play again').onclick = again;
  }

  settings(back) {
    const S = this.game.settings, p = this.plate('wide', !!this.game.mode), save = () => this.game.saveSettings();
    this.head(p, 'Settings', back);
    const box = el('div', 'opts', p);
    const pick = (label, key, opts) => this.opt(box, label, opts, () => S[key], v => { S[key] = v; save(); });
    const slide = (label, key, min, max) => {
      const r = el('div', 'opt', box); el('label', '', r, label); const w = el('div', 'rng', r), i = el('input', '', w); i.type = 'range'; i.min = min; i.max = max; i.step = 0.05; i.value = S[key];
      const t = el('span', '', w, pct(S[key])); i.oninput = () => { S[key] = parseFloat(i.value); t.textContent = pct(S[key]); save(); };
    };
    el('div', 'group', box, 'Aiming');
    slide('Sensitivity', 'sensitivity', 0.5, 1.6); slide('Recoil', 'recoil', 0, 1.5);
    pick('Aim help', 'aimHelp', [[true, 'On'], [false, 'Off']]);
    pick('Hurt your own men', 'ff', [[false, 'No'], [true, 'Yes, realistic']]);
    pick('Bodycam feel', 'feel', [['off', 'Off'], ['light', 'Light'], ['full', 'Full']]);
    pick('Aim button', 'holdAim', [[false, 'Tap to switch'], [true, 'Hold']]);
    el('div', 'group', box, 'Flying');
    pick('Steer with', 'control', [['joystick', 'Joystick'], ['tilt', 'Tilting the phone']]);
    pick('Stick up', 'invert', [[false, 'Nose down'], [true, 'Nose up']]);
    el('div', 'group', box, 'Screen and sound');
    slide('Button visibility', 'btnOpacity', 0.3, 1);
    pick('Graphics', 'quality', [['low', 'Smoother'], ['high', 'Better looking']]);
    pick('Frame limit', 'fps', [['smart', 'Smart, 30 to 40'], [30, '30, coolest'], [40, '40'], [60, '60'], [120, '120, hot']]);
    slide('Volume', 'volume', 0, 1);
    pick('Sudden loud sounds', 'soft', [[true, 'Softer'], [false, 'Full']]);
    pick('Speakers', 'mono', [[false, 'Stereo'], [true, 'Mono, one speaker']]);
    if (!this.game.mode) { el('div', 'group', box, 'If your phone gets warm'); const r = el('div', 'opt', box); el('label', '', r, 'Heat test, 2 minutes'); const b = el('div', 'seg', r), k = el('div', '', b, 'Start and put the phone down'); k.onclick = () => this.game.heatTest(() => this.settings(back));
      const r2 = el('div', 'opt', box); el('label', '', r2, 'Power test, 9 minutes'); const b2 = el('div', 'seg', r2), k2 = el('div', '', b2, canPower() ? 'Start and put the phone down' : 'Needs the new app'), l = lastPower(); if (canPower()) k2.onclick = () => this.game.powerTest(e => { this.settings(back); if (e) this.message(e, 5); }); if (l) { const k3 = el('div', '', b2, 'Last result'); k3.onclick = () => { this.clearMenus(); showPower(l, () => this.settings(back)); }; }
      const r3 = el('div', 'opt', box); el('label', '', r3, 'Operation power test, 11 minutes'); const b3 = el('div', 'seg', r3), k5 = el('div', '', b3, canPower() ? 'Start and put the phone down' : 'Needs the new app'), l3 = lastPower(true); if (canPower()) k5.onclick = () => this.game.powerTest(e => { this.settings(back); if (e) this.message(e, 5); }, true); if (l3) { const k6 = el('div', '', b3, 'Last result'); k6.onclick = () => { this.clearMenus(); showPower(l3, () => this.settings(back)); }; }
      const L = lastLog(); if (canPower()) { const r4 = el('div', 'opt', box); el('label', '', r4, 'Power while you play'); const b4 = el('div', 'seg', r4), k4 = el('div', '', b4, L ? 'Show my last battle' : 'Play a battle first'); if (L) k4.onclick = () => { this.clearMenus(); showLog(L, () => this.settings(back)); }; } }
  }

  help(back) {
    const p = this.plate('full'); this.head(p, 'How to play', back);
    const li = (i, t) => `<p><i>${ICON[i]}</i><span>${t}</span></p>`;
    el('div', 'help', p, `<h3>On the ground</h3>
      <p>Move with the left stick and push it all the way up to sprint. Drag anywhere on the right to look around. Keep walking into a low wall or a window to climb over it. Houses are open: go in, use the stairs, shoot from the windows.</p>
      ${li('fire', 'Shoot. Keep holding and drag down to fight the recoil. There is a second one on the left.')}${li('aim', 'Aim down the sight. Much more accurate than firing from the hip.')}${li('crouch', 'Crouch. Smaller target, steadier gun, and it hides you behind low walls.')}${li('reload', 'Reload.')}${li('nade', 'Throw a grenade.')}
      ${li('swap', 'Change to your second gun and back.')}<p>Red arrows are enemies your squad can see right now. A red diamond is where they last saw one. With the rocket launcher, the yellow circle is where the rocket will hit, and the ring on the ground is how far it kills.</p>
      <h3>Bodycam feel</h3><p>Your gun moves first and your head follows, with weight in every step, stop, turn and landing. Shots always go where the sight points. Sprinting for long makes you breathe hard and the gun sway more, so give yourself a few seconds before a far shot. Choose Off, Light or Full in Settings.</p>
      <h3>Classes</h3><p>Rifleman: rifle and three grenades, good at everything. Gunner: a machine gun with 100 rounds, steady when you crouch, slow on his feet. Medic: patches people up fast, heals faster, throws smoke. Marksman: scoped rifle for far targets, one hit in the chest is almost enough. Rocketeer: seven rockets for windows and groups. You choose in the battle setup, and in Conquest every time you go back in.</p>
      <h3>Your squad</h3>${li('follow', 'Follow you.')}${li('hold', 'Stay and defend where you are standing.')}${li('move', 'Go to the spot you are aiming at.')}${li('smoke', 'Two or three of them throw smoke where you are aiming. Ready again after 25 seconds.')}<p>To send one man only, tap his name at the top, aim, and tap Move. He takes cover there and stays. Tap his name and Follow to get him back.</p>${li('revive', 'Hold next to a wounded squadmate to patch him up. If you go down, one of them comes for you.')}
      <h3>Ammunition</h3><p>Stand next to the ammunition boxes or one of your vehicles to fill up bullets, rockets and grenades. There are boxes at your base and at every point you hold: the yellow dots on the small map. Stay away from burning wrecks, the fire hurts. Once it is out they make good cover.</p>
      <h3>Commander</h3><p>You plan a whole battle on a map from above, press Play and watch it happen. Tap Add to place squads, vehicles, helicopters, jets and enemies. Tap a unit, then tap the map to give it a way to go. Tap a point of the way to choose what it does there and when it goes on: right away, on your call, at the first shot, after some time, or when another unit is ready. Drag anything to move it.</p>
      <p>While it runs you can pause, go slower or faster, and tap a squad to give it a new order. The yellow button at the top right gives the call that somebody waits for. Two fingers zoom from the whole map down to one room.</p>
      <p>To take the town, a part of it is yours when your men are in it and nearly all enemies there are gone. Tanks that support stay with whoever is fighting. Your men find tunnel entrances in houses; tap one to blow it up or send a squad down. People live in the town. Your men never shoot at them, but bombs and tank shells do not choose, so look before you call a jet.</p>
      <h3>Operation</h3><p>You make the plan, then you live it. On the map you choose the target, where your helicopter lands, the road of the armor, what the jet hits and where the attack helicopter circles. A good plan is already there, so you can just press Go. You ride in with your squad, run out down the ramp and take the target together with the armor. In the air, Where to picks another landing spot. On the ground, the vehicle menu sends the attack helicopter somewhere else. Up to three plans can be saved.</p>
      <h3>Night raid</h3><p>You and your men sneak up to a walled compound at night. Nobody inside knows you are there. Find the hostage, the documents or the weapons store in one of the houses marked ?, then get to the way out. You have one life. Every compound is new, and its number brings the same one back.</p>
      <p>Darkness hides you, lamps give you away: shoot them out. Crouching is slow, quiet and hard to see. A ? over a man means he noticed something, a ! means he is about to shout. Your guns have silencers, theirs don't. Your men hold their fire until you shoot or somebody sees you. A body left in the light gets found.</p>
      <p>Your men walk in a line exactly where you walked, also over the wall. Aim at a house and tap Move: they stack up at the door, go in one after the other and clear every room. Militants use hidden hatches to come up behind you. Find them under the rugs and in the well, and block them.</p>${li('nv', 'Night vision on and off.')}
      <h3>War</h3><p>You lead one squad in a big war. Your commander gives one order at a time, shown at the top: take a place, or hold it. After the fight the trucks come. Get on the one marked Truck and drive to the next place in a convoy, or stay and help guard the place you just took. In the truck you can ride and shoot, or tap Drive.</p><p>The front moves with every fight. A failed attack brings the enemy to you. It ends when one side holds everything or has no strength left. The war is saved before every fight: leave whenever you like, and tap Continue next time.</p>
      <h3>Conquest</h3><p>Stand near a flag to take the point. More soldiers there take it faster, and nobody can take it while both sides are equally strong. The numbers at the top are each army's strength: every loss costs 1, and the side with fewer points keeps losing more. At 0 it is over.</p><p>On the map, blue land is yours and red land is theirs. The front line between them moves every time a place changes hands. Only places next to your own land can be taken; faded ones are still behind their line.</p><p>Tap the small round map to open the big one. After you die, choose where to go back in: the base, or any point of yours with no enemies near it.</p><h3>Trucks and rally point</h3><p>Trucks bring squads to the front. To call one for you and your squad, tap the vehicle button and Call a truck. Get in, pick a place on the map, and your squad climbs on after you. If somebody shoots at it, everybody jumps out.</p><p>Your squad leaves a rally point by itself when you are near the fight and far from your own places. You can go back in there after you die, until enemies find it.</p>
      <h3>Jets</h3><p>Two jets stand on the runway beside your base. In Conquest you can go in right there: choose Airfield. Walk up, tap Get in, push the throttle all the way up and pull up gently when you are fast.</p>${li('bomb', 'Drop a bomb. The circle on the ground shows where it lands, and turns red over enemies.')}${li('gun', 'Cannon. The cross shows where it hits.')}${li('msl', 'Missile, for jets and vehicles. Keep one in the ring until it is locked.')}${li('flr', 'Flares, when a missile is after you.')}${li('cam', 'Change between the view from behind and from the seat.')}<p>Watch out for low flying near enemy vehicles, they shoot at you. To rearm and repair, land on the runway and stop. Eject any time and float down into the battle.</p>
      ${li('radio', 'Radio: call in a jet. Tap the spot on the map, drag to turn its direction, then choose bombs or a gun run. It arrives in about 20 seconds. Your own men are safe, you are not. Ready again after two and a half minutes.')}
      <h3>Vehicles</h3>${li('veh', 'Your Humvee and your armored vehicle fight on their own next to everybody else. Tap for more orders. Attack there: aim at a place first. Cover me: they roll along with you. Push with me: aim first, then walk behind the nearest one. Wait here: they stay. Fall back: they pull out of the fight.')}<p>A Humvee and an armored vehicle of your own stay near you. The push button sends the one closest to you. Stand next to a vehicle to get in: you start on the gun and can change to driving. Bullets hardly hurt a Humvee and do nothing to an armored vehicle, so use rockets.</p>
      <h3>In the air</h3>
      <p>The left stick (or tilting) steers. The slider on the right is the throttle, and past the yellow line is afterburner.</p>
      ${li('gun', 'Cannon. Put the circle a little ahead of the target.')}${li('msl', 'Missile. Keep a jet inside the dashed circle until the tone is steady, then fire.')}${li('flr', 'Flares. Drop them and turn hard when you get a missile warning.')}${li('tgt', 'Next target.')}${li('cam', 'Change the camera.')}${li('level', 'With tilt steering: makes the way you hold the phone now the new level.')}
      <p>To take off, go to full throttle and pull up gently at 160 knots. If you stall, push the nose down.</p>`);
  }

  pauseMenu(resume, quit) {
    const p = this.plate('', true), back = () => this.pauseMenu(resume, quit);
    el('div', 'title', p, 'Paused'); const c = el('div', 'cmds', p);
    el('div', 'cta', c, 'Resume').onclick = resume;
    el('div', 'link', c, 'Settings').onclick = () => this.settings(back);
    el('div', 'link', c, 'Move buttons').onclick = () => this.edit(this.game.kind === 'ground' ? 'ground' : 'jet', back);
    el('div', 'link', c, 'Quit to main menu').onclick = quit;
  }

  // ---------- button editor: drag any button, change its size ----------
  editPick(back) {
    const p = this.plate(); this.head(p, 'Move buttons', back);
    for (const [k, n, d] of [['ground', 'On the ground', 'Fire, aim, crouch, squad orders'], ['jet', 'In the air', 'Cannon, missiles, flares, throttle']]) el('div', 'mode', p, `<b>${n}</b><span>${d}</span>`).onclick = () => this.edit(k, () => this.editPick(back));
  }
  edit(layout, back) {
    this.clearMenus(); document.body.classList.add('panel');
    const inp = this.game.input, S = this.game.settings, m = this.menu = el('div', 'editor', this.root);
    inp.setLayout(layout); inp.root.classList.add('editing');
    const items = inp.items[layout], bar = el('div', 'edbar', m), nm = el('div', 'nm', bar, 'Drag a button'); let cur = null;
    const store = () => S.layouts[layout] = S.layouts[layout] || {};
    const size = k => { if (!cur) return; const r = cur.e.getBoundingClientRect(), o = store()[cur.key] = Object.assign({ x: (r.x + r.width / 2) / innerWidth, y: (r.y + r.height / 2) / innerHeight, s: 1 }, store()[cur.key]); o.s = Math.min(1.8, Math.max(0.6, +(o.s + k).toFixed(2))); inp.applyLayout(S.layouts); };
    el('div', '', bar, 'Smaller').onclick = () => size(-0.1); el('div', '', bar, 'Bigger').onclick = () => size(0.1);
    el('div', '', bar, 'Reset all').onclick = () => { S.layouts[layout] = {}; inp.applyLayout(S.layouts); };
    el('div', 'ok', bar, 'Done').onclick = () => { if (cur) cur.e.classList.remove('sel'); inp.root.classList.remove('editing'); inp.setLayout('none'); this.game.saveSettings(); back(); };
    let id = null, ox = 0, oy = 0;
    m.addEventListener('pointerdown', e => {
      if (e.target !== m || id !== null) return;
      let best = null, bd = 1e9;
      for (const it of items) { const r = it.e.getBoundingClientRect(); if (!r.width) continue; const cx = r.x + r.width / 2, cy = r.y + r.height / 2, inside = Math.abs(e.clientX - cx) < r.width / 2 + 10 && Math.abs(e.clientY - cy) < r.height / 2 + 10, d = Math.hypot(e.clientX - cx, e.clientY - cy); if (inside && d < bd) { bd = d; best = it; ox = cx - e.clientX; oy = cy - e.clientY; } }
      if (!best) return; if (cur) cur.e.classList.remove('sel'); cur = best; cur.e.classList.add('sel'); nm.textContent = cur.name; id = e.pointerId; m.setPointerCapture(id);
    });
    m.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return;
      const r = cur.e.getBoundingClientRect(), hw = r.width / 2, hh = r.height / 2, c = (v, a, b) => Math.max(a, Math.min(b, v));
      const o = store()[cur.key] = Object.assign({ s: 1 }, store()[cur.key]); o.x = c(e.clientX + ox, hw, innerWidth - hw) / innerWidth; o.y = c(e.clientY + oy, hh, innerHeight - hh) / innerHeight; inp.applyLayout(S.layouts);
    });
    const up = e => { if (e.pointerId === id) id = null; }; m.addEventListener('pointerup', up); m.addEventListener('pointercancel', up);
  }

  loading(on) { if (on) this.load = el('div', 'loading', this.root, 'Loading'); else if (this.load) { this.load.remove(); this.load = null; } }

  // ---------- transient ----------
  message(text, dur = 2, kind = '') { this.msg.textContent = text; this.msg.className = 'msg show ' + kind; this.msgT = dur; }
  callout(text) { const i = text.indexOf(':'), e = el('div', 'kf', this.feed, `<b>${text.slice(0, i)}</b> ${text.slice(i + 1)}`); this.trim(e); }
  killfeed(text) { this.trim(el('div', 'kf', this.feed, text)); }
  trim(e) { setTimeout(() => e.remove(), 4000); while (this.feed.children.length > 2) this.feed.firstChild.remove(); }
  hitmark(head) { this.hit.className = 'hitmark show' + (head ? ' head' : ''); clearTimeout(this._ht); this._ht = setTimeout(() => this.hit.className = 'hitmark', 120); }
  damageDir(dir, yaw) {
    const a = Math.atan2(dir.x, dir.z) - yaw; // direction the bullet travelled
    this.dmg.style.transform = `translate(-50%,-50%) rotate(${-a * 180 / Math.PI}deg)`;
    this.dmg.classList.add('show'); clearTimeout(this._dt); this._dt = setTimeout(() => this.dmg.classList.remove('show'), 700);
  }
  tick(dt) { if (this.msgT > 0) { this.msgT -= dt; if (this.msgT <= 0) this.msg.className = 'msg'; } }

  // ---------- minimap ----------
  // blips: {dx, dz, team}. walls: optional boxes {x0,x1,z0,z1} drawn around pos.
  makeRadar(parent, range) {
    const c = el('canvas', 'radar', parent), N = 280, C = N / 2, R = C - 4; c.width = c.height = N;
    const g = c.getContext('2d'), col = ['#8cc8f5', '#ff8068', '#f6b91a'];
    return (blips, heading, map, pos, pts, front, strip) => {
      g.clearRect(0, 0, N, N); g.save(); g.beginPath(); g.arc(C, C, R, 0, 7); g.clip();
      g.fillStyle = 'rgba(16,22,25,0.55)'; g.fillRect(0, 0, N, N);
      const k = R / range;
      if (map) {
        g.save(); g.translate(C, C); g.rotate(heading); g.scale(k, k); const w = range * 1.05, im = map.img;
        if (im) { const q = im.width / map.size; g.globalAlpha = 0.8; g.drawImage(im, (pos.x - w + map.size / 2) * q, (pos.z - w + (map.sizeZ || map.size) / 2) * q, 2 * w * q, 2 * w * q, -w, -w, 2 * w, 2 * w); g.globalAlpha = 1; }
        g.fillStyle = im ? 'rgba(238,241,238,0.88)' : 'rgba(238,241,238,0.38)';
        for (const b of map.prints) { const x = b.x0 - pos.x, z = b.z0 - pos.z; if (Math.abs(x) < range * 1.2 && Math.abs(z) < range * 1.2) g.fillRect(x, z, b.x1 - b.x0, b.z1 - b.z0); }
        if (front && front.line) front.line(g, x => x - pos.x, z => z - pos.z, 2.6 / k, { x: pos.x, z: pos.z, r: range * 1.4 });
        g.restore();
      } else { g.strokeStyle = 'rgba(185,255,206,0.3)'; g.lineWidth = 2; for (const r of [0.33, 0.67]) { g.beginPath(); g.arc(C, C, R * r, 0, 7); g.stroke(); } }
      g.fillStyle = 'rgba(238,241,238,0.1)'; g.beginPath(); g.moveTo(C, C); g.arc(C, C, R, -Math.PI / 2 - 0.62, -Math.PI / 2 + 0.62); g.fill();
      const s = Math.sin(heading), co = Math.cos(heading);
      if (pts) for (const q of pts) { // capture points: a ring on the ground, or a letter on the rim when far
        const dx = q.x - pos.x, dz = q.z - pos.z; let x = (dx * co - dz * s) * k, z = (dx * s + dz * co) * k; const d = Math.hypot(x, z), m = R - 17; g.strokeStyle = g.fillStyle = q.owner === 0 ? col[0] : q.owner === 1 ? col[1] : '#eef1ee'; if (d < m + q.r * k) { g.lineWidth = 3; g.beginPath(); g.arc(C + x, C + z, q.r * k, 0, 7); g.stroke(); } if (d > m) { x *= m / d; z *= m / d; }
        g.beginPath(); g.arc(C + x, C + z, 15, 0, 7); g.fill(); g.fillStyle = '#182024'; g.font = '800 24px "Barlow Condensed", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q.id, C + x, C + z + 1);
      }
      if (strip) { const x = (strip.x * co - strip.z * s) * k, z = (strip.x * s + strip.z * co) * k, a = (strip.rx || 565) * k; g.strokeStyle = '#eef1ee'; g.lineWidth = 7; g.beginPath(); g.moveTo(C + x - co * a, C + z - s * a); g.lineTo(C + x + co * a, C + z + s * a); g.stroke(); }
      for (const b of blips) {
        let x = (b.dx * co - b.dz * s) * k, z = (b.dx * s + b.dz * co) * k; const d = Math.hypot(x, z), m = R - 10; if (d > m) { x *= m / d; z *= m / d; }
        g.fillStyle = col[b.team]; if (b.v) g.fillRect(C + x - 11, C + z - 8, 22, 16); else { g.beginPath(); g.arc(C + x, C + z, b.team === 2 ? 6 : 8, 0, 7); g.fill(); }
      }
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(C, C - 13); g.lineTo(C - 9, C + 10); g.lineTo(C, C + 5); g.lineTo(C + 9, C + 10); g.fill();
      g.restore(); g.strokeStyle = 'rgba(238,241,238,0.5)'; g.lineWidth = 3; g.beginPath(); g.arc(C, C, R, 0, 7); g.stroke();
    };
  }

  // ---------- map screen ----------
  // o: {map, view, spawn, state() → {points, base, me, units, tickets, wait}, done(id)}
  mapScreen(o) {
    const h = el('div', 'mapscr', this.root), box = el('div', 'mapbox', h), c = el('canvas', '', box), g = c.getContext('2d'), side = el('div', 'mapside', h), vz = Math.min(o.view, (o.map.sizeZ || o.map.size) / 2 - 12), flat = vz < o.view, N = c.width = flat ? 920 : 760, k = N / (2 * o.view), NZ = c.height = Math.round(2 * vz * k), X = v => (v + o.view) * k, Z = v => (v + vz) * k; document.body.classList.add('mapopen'); if (flat) { h.classList.add('flat'); box.style.width = 100 * o.view / vz + 'vh'; }
    el('div', 'maph', side, o.spawn ? 'Where do you go in?' : o.ride ? 'Where to?' : 'Battle map'); const list = el('div', 'maplist', side), foot = el('div', 'mapfoot', side), go = el('div', 'cta', foot, o.spawn ? 'Go' : o.ride ? 'Not now' : 'Back to the fight'), rows = {}, pins = {}, col = ['#8cc8f5', '#ff8068', '#eef1ee']; let sel = null, last = 0, T = null;
    const s0 = o.state(), pick = id => { if (o.ride) { const q = s0.points.find(p => p.id === id); T = { x: q.x, z: q.z }; sel = id; draw(true); return; } if (!o.spawn) return; const q = s0.points.find(p => p.id === id); if (id === 'rally' && !(o.state().rally || {}).ok) return; if (q && !o.state().points.find(p => p.id === id).ok) return; sel = id; draw(true); };
    const all = o.spawn ? [{ id: 'base', name: 'Base', x: s0.base.x, z: s0.base.z }, ...(s0.rally ? [{ id: 'rally', name: 'Rally point', x: s0.rally.x, z: s0.rally.z }] : []), ...(s0.air ? [{ id: 'air', name: 'Airfield, jets', x: s0.air.x, z: s0.air.z }] : []), ...s0.points] : s0.points;
    for (const q of all) { const r = rows[q.id] = el('div', 'maprow', list, `<b>${q.id.length > 1 ? '' : q.id}</b><span>${q.name}</span><em></em>`); r.onclick = () => pick(q.id); const p = pins[q.id] = el('div', 'pin', box, q.id === 'base' ? 'Base' : q.id === 'air' ? 'Jets' : q.id === 'rally' ? 'Rally' : q.id); p.style.left = X(q.x) / N * 100 + '%'; p.style.top = Z(q.z) / NZ * 100 + '%'; p.onclick = () => pick(q.id); }
    if (o.spawn && o.cls) { const r = el('div', 'clsrow', foot), b = {}, mark = () => { for (const k in b) b[k].className = o.cls.get() === k ? 'on' : ''; }; for (const k in o.cls.list) { b[k] = el('div', '', r, `<i>${ICON[o.cls.list[k].icon]}</i>${o.cls.list[k].name}`); b[k].onclick = () => { o.cls.set(k); mark(); }; } mark(); }
    go.onclick = () => o.done(o.ride ? T : sel); if (o.ride) c.addEventListener('pointerdown', e => { const r = c.getBoundingClientRect(); T = { x: (e.clientX - r.left) / r.width * 2 * o.view - o.view, z: (e.clientY - r.top) / r.height * 2 * vz - vz }; sel = null; draw(true); });
    const bg = document.createElement('canvas'); bg.width = N; bg.height = NZ; { const b = bg.getContext('2d'), im = o.map.img, q = im.width / o.map.size; b.drawImage(im, (o.map.size / 2 - o.view) * q, ((o.map.sizeZ || o.map.size) / 2 - vz) * q, 2 * o.view * q, 2 * vz * q, 0, 0, N, NZ); b.fillStyle = 'rgba(238,241,238,.9)'; for (const w of o.map.prints) b.fillRect(X(w.x0), Z(w.z0), Math.max(1.5, (w.x1 - w.x0) * k), Math.max(1.5, (w.z1 - w.z0) * k)); }
    const draw = force => {
      const now = performance.now(); if (!force && now - last < 200) return; last = now; const s = o.state(); g.drawImage(bg, 0, 0); if (o.front) { o.front.land(g, X, Z, k); o.front.line(g, X, Z, 3.2); }
      for (const q of s.points) { g.lineWidth = 4; g.strokeStyle = col[q.owner < 0 ? 2 : q.owner]; g.beginPath(); g.arc(X(q.x), Z(q.z), q.r * k, 0, 7); g.stroke(); g.globalAlpha = 0.22; g.fillStyle = g.strokeStyle; g.fill(); g.globalAlpha = 1; }
      for (const u of s.units) { g.fillStyle = col[u.team]; g.strokeStyle = '#182024'; g.lineWidth = 1.5; g.beginPath(); if (u.v) g.rect(X(u.x) - 9, Z(u.z) - 6, 18, 12); else g.arc(X(u.x), Z(u.z), 5.5, 0, 7); g.fill(); g.stroke(); }
      if (s.me) { g.save(); g.translate(X(s.me.x), Z(s.me.z)); g.rotate(-s.me.yaw); g.fillStyle = '#f6b91a'; g.strokeStyle = '#182024'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -15); g.lineTo(-10, 11); g.lineTo(0, 6); g.lineTo(10, 11); g.closePath(); g.fill(); g.stroke(); g.restore(); }
      if (o.spawn && (!sel || (sel === 'rally' ? !(s.rally && s.rally.ok) : sel !== 'base' && sel !== 'air' && !s.points.find(p => p.id === sel).ok))) { if (!sel && s.rally && s.rally.ok) sel = 'rally'; else { const ok = s.points.filter(p => p.ok); sel = ok.length ? ok.sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z))[0].id : 'base'; } }
      for (const q of all) { const p = s.points.find(v => v.id === q.id), ow = p ? p.owner : 0, st = q.id === 'rally' ? !s.rally ? 'Gone' : s.rally.ok ? 'Near the fight' : 'Enemies near' : !p ? 'Always free' : p.fight ? 'Fighting' : p.lock && !o.spawn ? 'Behind their line' : p.owner === 0 ? (o.spawn && !p.ok ? 'Enemies near' : 'Ours') : p.owner === 1 ? 'Enemy' : 'Nobody'; const cls = ' o' + ow + ((o.spawn || o.ride) && sel === q.id ? ' sel' : '') + (o.spawn && (p ? !p.ok : q.id === 'rally' && !(s.rally && s.rally.ok)) ? ' no' : '') + (p && p.lock ? ' lk' : ''); rows[q.id].className = 'maprow' + cls; setText(rows[q.id].lastChild, st); pins[q.id].className = 'pin' + cls; }
      if (T) { g.strokeStyle = '#182024'; g.fillStyle = '#f6b91a'; g.lineWidth = 3; g.beginPath(); g.arc(X(T.x), Z(T.z), 11, 0, 7); g.fill(); g.stroke(); } if (o.ride) setText(go, T ? o.land ? 'Land there' : 'Drive there' : 'Not now');
      if (o.spawn) { setText(go, s.wait > 0 ? 'Go in ' + Math.ceil(s.wait) : 'Go'); go.classList.toggle('wait', s.wait > 0); }
    };
    draw(true); return { tick: () => draw(false), remove: () => { document.body.classList.remove('mapopen'); h.remove(); } };
  }

  // ---------- radio: where and how the jet should hit ----------
  // o: {map, me(), units(), points(), kind, size: {bomb: [length, width], gun: ...}, done({kind, x, z, dx, dz} | null)}
  strikeMap(o) {
    const h = el('div', 'mapscr strike', this.root), box = el('div', 'mapbox', h), c = el('canvas', '', box), g = c.getContext('2d'), side = el('div', 'mapside', h), N = c.width = c.height = 760, col = ['#8cc8f5', '#ff8068', '#eef1ee'], half = o.map.size / 2, hz = (o.map.sizeZ || o.map.size) / 2; document.body.classList.add('mapopen');
    el('div', 'maph', side, 'Air strike'); const kinds = el('div', 'skinds', side), K = { bomb: ['bomb', 'Bombs', 'Four in a row. For houses, groups and vehicles.'], gun: ['gun', 'Gun run', 'A long burst along a line. For men in the open.'] }, kb = {}, note = el('div', 'snote', side), foot = el('div', 'mapfoot', side), go = el('div', 'cta', foot, 'Call it in'), zoom = el('div', 'cta quiet', foot, 'Whole map'), no = el('div', 'cta quiet', foot, 'Cancel');
    let kind = o.kind, wide = false, T = null, dir = null, set = false, last = 0, cx, cz, v, k; const m0 = o.me();
    const frame = () => { v = wide ? hz : Math.min(hz, 210); const a = T || { x: m0.x - Math.sin(m0.yaw) * 90, z: m0.z - Math.cos(m0.yaw) * 90 }, l = half - v, lz = hz - v; cx = Math.max(-l, Math.min(l, a.x)); cz = Math.max(-lz, Math.min(lz, a.z)); k = N / (2 * v); bgDraw(); };
    const X = x => (x - cx + v) * k, Z = z => (z - cz + v) * k, bg = document.createElement('canvas'); bg.width = bg.height = N; const b = bg.getContext('2d');
    const bgDraw = () => { const im = o.map.img, q = im.width / o.map.size; b.drawImage(im, (half + cx - v) * q, (hz + cz - v) * q, 2 * v * q, 2 * v * q, 0, 0, N, N); b.fillStyle = 'rgba(238,241,238,.9)'; for (const w of o.map.prints) b.fillRect(X(w.x0), Z(w.z0), Math.max(1.5, (w.x1 - w.x0) * k), Math.max(1.5, (w.z1 - w.z0) * k)); };
    for (const n in K) { const e = kb[n] = el('div', '', kinds, `<i>${ICON[K[n][0]]}</i><div><b>${K[n][1]}</b><span>${K[n][2]}</span></div>`); e.onclick = () => { kind = n; draw(true); }; }
    zoom.onclick = () => { wide = !wide; setText(zoom, wide ? 'Closer' : 'Whole map'); frame(); draw(true); }; no.onclick = () => o.done(null); go.onclick = () => { if (T && !(o.blocked && o.blocked(kind, T, dir))) o.done({ kind, x: T.x, z: T.z, dx: dir.x, dz: dir.z }); };
    const turn = d => { if (!o.along) return d; const z = Math.max(-0.18, Math.min(0.18, d.z / Math.max(0.2, Math.abs(d.x)))), x = Math.sign(d.x) || 1, l = Math.hypot(x, z); return { x: x / l, z: z / l }; }; // between mountains a jet can only come up or down the valley
    let d0 = null; const at = e => { const r = c.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * 2 * v + cx - v, z: (e.clientY - r.top) / r.height * 2 * v + cz - v, px: e.clientX, py: e.clientY }; };
    c.addEventListener('pointerdown', e => { if (d0) return; d0 = at(e); d0.id = e.pointerId; try { c.setPointerCapture(e.pointerId); } catch (x) { } T = { x: Math.max(-half + 5, Math.min(half - 5, d0.x)), z: Math.max(-hz + 5, Math.min(hz - 5, d0.z)) }; if (!set) { const m = o.me(), x = T.x - m.x, z = T.z - m.z, l = Math.hypot(x, z) || 1; dir = turn({ x: z / l, z: -x / l }); if (o.along) dir = turn({ x: Math.cos(m.yaw) >= 0 ? 1 : -1, z: 0 }); } draw(true); }); // to begin with: across your view, so nothing falls short on you
    c.addEventListener('pointermove', e => { if (!d0 || e.pointerId !== d0.id) return; const p = at(e), l = Math.hypot(p.px - d0.px, p.py - d0.py); if (l > 16) { set = true; const x = p.x - d0.x, z = p.z - d0.z, q = Math.hypot(x, z); dir = turn({ x: x / q, z: z / q }); draw(true); } }); const up = e => { if (d0 && e.pointerId === d0.id) d0 = null; }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    // metres from the edge of the stretch that is hit
    const away = (p, s) => { const x = p.x - T.x, z = p.z - T.z, a = Math.abs(x * dir.x + z * dir.z) - s[0] / 2, q = Math.abs(x * dir.z - z * dir.x) - s[1] / 2; return Math.hypot(Math.max(0, a), Math.max(0, q)); };
    const draw = force => {
      const now = performance.now(); if (!force && now - last < 200) return; last = now; g.drawImage(bg, 0, 0); if (o.front) o.front.line(g, X, Z, 3.2); const m = o.me(), U = o.units(), s = o.size[kind];
      for (const q of o.points()) { g.lineWidth = 3; g.strokeStyle = col[q.owner < 0 ? 2 : q.owner]; g.beginPath(); g.arc(X(q.x), Z(q.z), q.r * k, 0, 7); g.stroke(); g.font = '800 30px "Barlow Condensed"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = g.strokeStyle; g.fillText(q.id, X(q.x), Z(q.z) - q.r * k + 22); }
      if (T) { g.save(); g.translate(X(T.x), Z(T.z)); g.rotate(Math.atan2(dir.z, dir.x)); const L = s[0] * k, W = Math.max(14, s[1] * k); g.fillStyle = 'rgba(246,185,26,.38)'; g.strokeStyle = '#f6b91a'; g.lineWidth = 3; g.fillRect(-L / 2, -W / 2, L, W); g.strokeRect(-L / 2, -W / 2, L, W); g.setLineDash([12, 9]); g.beginPath(); g.moveTo(-L / 2 - 170, 0); g.lineTo(-L / 2, 0); g.stroke(); g.setLineDash([]); g.beginPath(); g.moveTo(L / 2 + 8, -17); g.lineTo(L / 2 + 36, 0); g.lineTo(L / 2 + 8, 17); g.closePath(); g.fillStyle = '#f6b91a'; g.fill(); g.restore(); }
      for (const u of U) { g.fillStyle = col[u.team]; g.strokeStyle = '#182024'; g.lineWidth = 1.5; g.beginPath(); if (u.v) g.rect(X(u.x) - 10, Z(u.z) - 7, 20, 14); else g.arc(X(u.x), Z(u.z), 7, 0, 7); g.fill(); g.stroke(); }
      g.save(); g.translate(X(m.x), Z(m.z)); g.rotate(-m.yaw); g.fillStyle = '#f6b91a'; g.strokeStyle = '#182024'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -17); g.lineTo(-11, 12); g.lineTo(0, 6); g.lineTo(11, 12); g.closePath(); g.fill(); g.stroke(); g.restore();
      for (const n in kb) kb[n].className = n === kind ? 'on' : ''; const wall = T && o.blocked && o.blocked(kind, T, dir); go.classList.toggle('wait', !T || wall); let t = o.along ? 'Tap the spot to hit. The jet flies along the valley; drag left or right to choose from which end.' : 'Tap the spot to hit. Drag to turn the direction the jet flies.', bad = false; if (T) { const d = Math.round(away(m, s)), n = U.filter(u => u.team === 1 && away(u, s) < 4).length; bad = d < 28; t = bad ? `Danger close! You are ${d < 1 ? 'inside it' : d + ' m from it'}.` : `${Math.round(Math.hypot(T.x - m.x, T.z - m.z))} m from you. ${n ? n + (n === 1 ? ' known enemy' : ' known enemies') + ' there.' : 'No known enemies there.'}`; } if (wall) { bad = true; t = o.blocked(kind, T, { x: -dir.x, z: -dir.z }) ? 'A mountain is in the way there. ' + (kind === 'gun' && !o.blocked('bomb', T, dir) ? 'Bombs would work.' : 'Pick another spot.') : 'A mountain is in the way. Drag the other way to turn the jet around.'; } setText(note, t); note.className = 'snote' + (bad ? ' bad' : '');
    };
    frame(); draw(true); return { tick: () => draw(false), remove: () => { document.body.classList.remove('mapopen'); h.remove(); } };
  }

  // ---------- jet HUD ----------
  // war: over the ground battle, with bombs, marks on the ground and the way home
  airHud(war = false) {
    const h = el('div', 'hud air', this.root); let lad = '<s class="hz" style="top:0"></s>';
    for (let d = 10; d <= 80; d += 10) lad += `<s data-d="${d}" data-y="${-d}"></s><s class="neg" data-d="-${d}" data-y="${d}"></s>`;
    h.innerHTML = `<div class="ladder"><div data-k="lad">${lad}</div></div><div class="seeker"></div>
      <div class="tape left"><b data-k="speed"></b><span>knots</span><span data-k="g"></span></div><div class="tape right"><b data-k="alt"></b><span>metres</span></div>
      <div class="hdg" data-k="hdg"></div><div class="bar" data-k="hpb"><i data-k="hp"></i></div><div class="bandits" data-k="ban"></div><div class="kills" data-k="kills"></div>
      <div class="warnbox" data-k="warn"></div><div class="pipper" data-k="pip"></div><div class="fpm" data-k="fpm"><i></i></div><div class="ccip" data-k="ccip"></div>`;
    const K = {}; h.querySelectorAll('[data-k]').forEach(e => K[e.dataset.k] = e);
    const radar = this.makeRadar(h, war ? 1500 : 6000), pool = [], spots = [], ptm = [], J = this.game.input.layouts.jet; J.classList.toggle('war', war); const B = this.game.input.jb, marks = [...K.lad.querySelectorAll('[data-y]')]; let ppd = 0;
    const at = (e, o) => { e.style.display = o.behind ? 'none' : ''; e.style.transform = `translate(${o.x}px,${o.y}px)`; };
    return {
      set: s => {
        h.classList.toggle('bl', performance.now() % 400 < 200); // blinking by hand, in step with the game's pictures
        setText(K.speed, s.speed); setText(K.alt, s.alt); setText(K.hdg, String(s.hdg).padStart(3, '0')); setText(K.g, s.g + ' G');
        B.gun.count(s.ammo); B.msl.count(s.msl); B.flr.count(s.flr); if (war) B.bomb.count(s.bomb);
        setText(K.kills, s.kills ? s.kills + (s.kills === 1 ? ' kill' : ' kills') : ''); setText(K.ban, s.wave ? 'Wave ' + s.wave : s.left > 0 ? s.left + (s.left === 1 ? ' bandit left' : ' bandits left') : s.info || '');
        K.hp.style.width = s.hp + '%'; K.hpb.className = 'bar' + (s.hp < 40 ? ' low' : '');
        const w = s.eject ? 'Eject' : s.rearm > 0 ? 'Rearming ' + Math.round(s.rearm * 100) + '%' : s.warn ? 'Missile' : s.pullup ? 'Pull up' : s.stall ? 'Stall' : ''; setText(K.warn, w); K.warn.className = 'warnbox' + (w ? ' on' : '') + (s.rearm > 0 ? ' ok' : '');
      },
      ladder: (roll, pitch, px) => { if (Math.abs(px - ppd) > 0.05) { ppd = px; for (const e of marks) e.style.top = e.dataset.y * px + 'px'; } K.lad.style.transform = `rotate(${roll}rad) translateY(${pitch * px}px)`; },
      pipper: o => at(K.pip, o), fpm: o => at(K.fpm, o),
      ccip: o => { K.ccip.style.display = !o || o.behind ? 'none' : ''; if (o) { K.ccip.className = 'ccip' + (o.foe ? ' foe' : ''); K.ccip.style.transform = `translate(${o.x}px,${o.y}px)`; } },
      spots: l => { while (spots.length < l.length) spots.push(el('div', 'spot', h)); spots.forEach((e, i) => { const t = l[i]; e.style.display = t ? '' : 'none'; if (t) e.style.transform = `translate(${t.x}px,${t.y}px)`; }); },
      points: l => { while (ptm.length < l.length) ptm.push(el('div', 'ptm', h, '<b></b><span></span>')); ptm.forEach((m, i) => { const t = l[i], hide = !t || t.behind; m.style.display = hide ? 'none' : ''; if (hide) return; m.className = 'ptm o' + t.owner + (t.id === 'R' ? ' rw' : ''); m.style.transform = `translate(${t.x}px,${t.y}px)`; setText(m.firstChild, t.id === 'R' ? 'Runway' : t.id); setText(m.lastChild, (t.d / 1000).toFixed(1) + ' km'); }); },
      targets: list => {
        while (pool.length < list.length) pool.push(el('div', 'tbox', h, '<span></span>'));
        pool.forEach((b, i) => {
          const t = list[i]; if (!t) { b.style.display = 'none'; return; }
          b.style.display = ''; let x = t.x, y = t.y; const W = innerWidth, H = innerHeight, off = t.behind || x < 0 || y < 0 || x > W || y > H;
          if (off) { // ride an oval around the middle, pointing at the target
            let dx = x - W / 2, dy = y - H / 2; if (t.behind) { dx = -dx; dy = -dy; } const a = Math.atan2(dy, dx); x = W / 2 + Math.cos(a) * H * 0.58; y = H / 2 + Math.sin(a) * H * 0.34; b.style.setProperty('--a', a + Math.PI / 2 + 'rad');
          }
          if (off && t.ground) { b.style.display = 'none'; return; } b.className = 'tbox' + (t.ground ? ' gnd' : '') + (off ? ' off' : '') + (t.lock === 2 ? ' locked' : t.lock === 1 ? ' seek' : '') + (t.sel ? ' sel' : '') + (t.dead ? ' dead' : '');
          b.style.transform = `translate(${x}px,${y}px)`; setText(b.firstChild, t.ground && !t.lock ? '' : (t.dist / 1000).toFixed(1) + ' km');
        });
      },
      radar, remove: () => { h.remove(); J.classList.remove('war'); },
    };
  }

  // ---------- ground HUD ----------
  groundHud() {
    const h = el('div', 'hud gnd', this.root); let sh = '';
    for (let d = -360; d <= 720; d += 15) { const n = ((d % 360) + 360) % 360, l = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' }[n]; sh += `<span class="${l ? 'cdl' : n % 45 ? 'tk' : ''}">${l || (n % 45 ? '' : n)}</span>`; }
    h.innerHTML = `<div class="vignette" data-k="vig"></div><div class="suppfx" data-k="sup"></div>
      <div class="xhair" data-k="x"><i class="t"></i><i class="b"></i><i class="l"></i><i class="r"></i><i class="dot"></i></div>
      <div class="compass"><div class="cstrip" data-k="strip">${sh}</div><div class="cmark"></div></div>
      <div class="force" data-k="force"><span class="u" data-k="us"></span><div><i data-k="ub"></i><i data-k="tb"></i></div><span class="t" data-k="them"></span></div>
      <div class="pts" data-k="pts"></div><div class="goal" data-k="goal"><b data-k="ga"></b><span data-k="gb"></span></div><div class="capb" data-k="cap"><span data-k="capt"></span><div class="bar"><i data-k="capf"></i></div></div>
      <div class="hint" data-k="hint"></div><div class="kills" data-k="kills"></div>
      <div class="imp" data-k="imp"><i></i><span data-k="impd"></span></div><div class="scope" data-k="scope"></div>
      <div class="vitals"><em data-k="gun"></em><div class="row"><b data-k="ammo"></b><small data-k="res"></small></div><div class="bar" data-k="hpb"><i data-k="hp"></i></div></div>
      <div class="relbar bar" data-k="rel"><i data-k="relf"></i></div>
      <div class="downbox" data-k="down"><b data-k="dt"></b><span data-k="ds"></span></div>`;
    const K = {}; h.querySelectorAll('[data-k]').forEach(e => K[e.dataset.k] = e); K.ros = this.game.input.names; K.ros.innerHTML = ''; K.ros._h = '';
    const radar = this.makeRadar(h, 110), pool = [], ptm = [], B = this.game.input.gb;
    return {
      set: s => {
        h.classList.toggle('bl', performance.now() % 900 < 450); if (s.raid && !h._rd) { h._rd = true; h.classList.add('raid'); }
        setSty(K.x, 'display', (s.car ? s.car.seat !== 'gun' : s.ads || s.rocket) || s.dead || s.downed ? 'none' : '');
        const V = s.car; setText(K.ammo, V ? V.mag : s.ammo); setText(K.res, V ? '' : s.reserve); setCls(K.ammo, !V && s.ammo <= 6 ? 'low' : '');
        setText(K.gun, V ? V.gun : s.gun); K.scope.style.display = s.scope ? '' : 'none'; if (h._sc !== s.scope) { h._sc = s.scope; h.classList.toggle('scoped', !!s.scope); K.ros.style.display = s.scope ? 'none' : ''; } setText(K.hint, s.car || s.downed || s.dead ? '' : s.hint); B.nade.count(s.nades); B.nade.icon(s.smoke ? 'smoke' : 'nade'); B.crouch.icon(s.crouch ? 'stand' : 'crouch'); B.ads.e.classList.toggle('cur', s.ads);
        { const q = V ? V.hp : s.hp; setSty(K.hp, 'width', Math.round(q) + '%'); setCls(K.hpb, 'bar' + (q < 35 ? ' low' : '') + (V ? ' car' : '')); }
        setCls(K.force, 'force' + (s.battle ? '' : ' wv'));
        if (s.battle) { setText(K.us, s.battle.us); setText(K.them, s.battle.them); setSty(K.ub, 'flex', s.battle.us); setSty(K.tb, 'flex', s.battle.them); } else { setText(K.us, 'Wave ' + s.wave); setText(K.them, s.enemies + ' left'); }
        setText(K.kills, s.kills ? s.kills + (s.kills === 1 ? ' kill' : ' kills') : ''); B.map.e.style.display = s.cq ? '' : 'none';
        if (s.cq) { const ph = s.cq.points.map(q => `<b class="o${q.owner}${q.n[0] && q.n[1] ? ' hot' : ''}${q.free && !q.free[0] ? ' lk' : ''}">${q.id}</b>`).join(''); if (K.pts._h !== ph) { K.pts._h = ph; K.pts.innerHTML = ph; K.pts.classList.toggle('many', s.cq.points.length > 7); } }
        const q = s.cq && s.cq.here; K.cap.style.display = q && !(q.owner === 0 && q.p >= 1) ? '' : 'none'; if (q) { const n = q.n; setText(K.capt, q.free && !q.free[0] ? `${s.war ? 'Not our target now' : q.name + ' is behind their line. Take a place next to it first'}` : n[0] && n[1] ? (n[0] > n[1] ? `Pushing them out of ${q.name}` : n[0] < n[1] ? `Outnumbered at ${q.name}` : `Fighting over ${q.name}`) : `Taking ${q.name}`); K.capf.style.width = Math.abs(q.p) * 100 + '%'; K.capf.style.background = q.p < 0 ? 'var(--them)' : 'var(--us)'; }
        const pr = V ? V.rel : s.revProg > 0 ? s.revProg : s.reload > 0 ? s.reload : s.filling; K.rel.style.display = pr > 0 ? '' : 'none'; if (pr > 0) K.relf.style.width = pr * 100 + '%';
        { const v = s.dead ? 0.85 : s.downed ? 0.75 : Math.round(Math.max(0, (60 - s.hp) / 60) * 8) / 10, u = Math.round(Math.min(0.9, s.supp * 1.1) * 10) / 10; setSty(K.vig, 'opacity', v); setSty(K.vig, 'visibility', v ? 'visible' : 'hidden'); setSty(K.sup, 'opacity', u); setSty(K.sup, 'visibility', u ? 'visible' : 'hidden'); } // whole-screen layers: gone when not needed
        K.down.style.display = s.downed ? '' : 'none';
        if (s.downed) { setText(K.dt, 'Wounded, ' + s.bleed + ' s'); setText(K.ds, s.beingRevived ? 'You are being patched up' : 'Hold on, a squadmate is coming'); }
        const rh = s.roster.map(r => `<div class="rm ${r.state}${r.on ? ' on' : ''}${r.post ? ' post' : ''}" data-n="${r.name}">${r.name}</div>`).join(''); if (K.ros._h !== rh) { K.ros._h = rh; K.ros.innerHTML = rh; }
      },
      quick: (xh, spread, heading) => { const s = Math.round(Math.min(60, spread)); if (h._sp !== s) { h._sp = s; K.x.style.setProperty('--s', s + 'px'); } const t = xh ? `translate(${xh[0].toFixed(1)}px,${xh[1].toFixed(1)}px)` : ''; if (h._xh !== t) { h._xh = t; K.x.style.transform = t; } setSty(K.strip, 'transform', `translateX(${Math.round(-(heading + 360) * (40 / 15) * 2) / 2}px)`); },
      goal: (a, b) => { if (!h._war) { h._war = true; h.classList.add('war'); document.body.classList.add('atwar'); } setText(K.ga, a); setText(K.gb, b); },
      show: v => { h.style.display = v ? '' : 'none'; },
      radar,
      impact: o => { K.imp.style.display = o ? '' : 'none'; if (!o) return; K.imp.style.transform = `translate(${o.x}px,${o.y}px)`; K.imp.className = 'imp' + (o.foe ? ' foe' : '') + (o.near ? ' near' : ''); setText(K.impd, o.near ? 'Too close' : o.d + ' m'); },
      points: list => { while (ptm.length < list.length) ptm.push(el('div', 'ptm', h, '<b></b><span></span>')); ptm.forEach((m, i) => { const t = list[i], hide = !t || t.behind || t.d < 25 || t.x < -60 || t.x > innerWidth + 60; setSty(m, 'display', hide ? 'none' : ''); if (hide) return; setCls(m, 'ptm o' + t.owner); setAt(m, t.x, t.y); setText(m.firstChild, t.id); setText(m.lastChild, far5(t.d) + ' m'); }); },
      markers: list => {
        while (pool.length < list.length) pool.push(el('div', 'cmk', h, '<span></span>'));
        pool.forEach((m, i) => { const t = list[i]; if (!t || t.behind || t.x < -60 || t.x > innerWidth + 60) { setSty(m, 'display', 'none'); return; } setSty(m, 'display', ''); setSty(m, 'opacity', Math.round(t.a * 10) / 10); setCls(m, 'cmk' + (t.order ? ' ord' : '') + (t.old ? ' old' : '')); setAt(m, t.x, t.y); setText(m.firstChild, t.mute ? '' : (t.n ? t.n + ' ' : '') + far5(t.d) + ' m'); });
      },
      remove: () => { document.body.classList.remove('atwar'); h.remove(); },
    };
  }
}
