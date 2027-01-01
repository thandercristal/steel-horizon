# Steel Horizon plan
Goal: Ravenfield's sandbox structure with Squad's grounded feel. Offline, single player, must run well on a Galaxy S25+.

- [x] v0.1 demo: air combat, free flight, ground combat
- [x] v0.2 combat feel: 3D sound, suppression, explosions, soldiers, rifle
- [x] v0.3 squad AI: fireteams, flanking, callouts, wounded/revive, orders
- [x] v0.4 your battle: battle setup, draggable fire, recoil fix, orders always visible
- [x] v0.5 UI redesign: new menus, HUD and touch buttons (icons), movable/resizable buttons
- [x] v0.6 new map (valley.js): European countryside, 1.2 km; roads, fields, treelines, ridges, a town with enterable buildings. The current village stays as a small map
- [x] v0.6.1 infantry AI rebuilt: covered routes, short dashes, peek/lean/prone, covering fire, one objective per squad
- [x] v0.6.2 buildings: AI uses stairs and upper windows, holds houses, clears them with grenades; Move order onto a house
- [x] v0.6.3 AI: clear line of fire, own targets, engage on sight, scanning, burst control, morale, search, hearing, squads flanking together, smoke
- [x] v0.7 conquest: capture points, two armies, spawn at points you hold, map screen, 40-60 AI
- [x] (v0.8) fairer aim: AI is too accurate (feels like aimbot), and hitting far targets is too hard for the player
- [x] v0.7.1 60 FPS limit with a setting
- [x] v0.8 weapons and classes: MG, marksman, launcher, medic, pistol; AI roles
- [x] v0.8.1 squad enemy markers, rocket impact marker
- [x] v0.8.2 open-air sound, wind after pause, more ammo
- [x] v0.9 vehicles: transport truck/jeep with gun, then an armored vehicle
- [x] v0.9.1 both vehicles at your spawn, detailed vehicle models
- [x] v0.9.2 detailed soldiers
- [x] v0.9.3 vehicle explosions, wrecks, smoke columns
- [x] v0.9.4 runs cooler: 40 FPS default, map drawn in squares, simple far trees
- [x] v0.9.5 up close: new guns, hands and reloads; hit reactions and falls; impacts by surface; ammunition points; burning wrecks hurt; orders to one man, squad smoke; new battle sounds and shouts; detailed houses and leaves near you
- [x] v0.9.6-0.9.9 old sounds back (no bolt clack), soft footsteps, bullets follow the sight, heavy vehicle guns, stock out of view when aiming
- [x] v1.0 bodycam feel, from the soldier's EYES (not the chest): gun moves before the view, weight when turning/stopping, steps, landing, breathing, hits. Setting: Off / Light / Full
- [x] v1.1 combined arms: jets in the battle, airfield, ground attack, walk up and fly
- [x] v1.2 radio: call an air strike on the map (bombs or gun run), jets only visit now and then
- [ ] small: better parked cars
- [ ] later: night, rain, more maps, more jets, battle editor

## v1.3 Austrian valley (37): done
- `alps.js`: 4.1 x 1.7 km valley, river with four bridges and a ford, no lakes, 11 places, about 90,000 trees that look the same near and far. Trunks stop bullets and hide people.
- `frontline.js`: blue and red land with a front line on every Conquest map; only places next to your own land can be taken (`links` in `conquest.js`).
- `hider.js`: leaves out houses and forest squares nobody can see, on both big maps. Far soldiers think in bigger steps.
- `kit.js`: houses, airfield and grass shared by both big maps. Short battles: Forest and Alps.
- Waiting for a yes from the player: Israeli army as a choice, night and rain, more jets, battle editor.

## v1.3.1 Mountain pass (38): done
- The 4 km valley heated the phone. `alps.js` is now a 1.4 x 1 km pass with two wooded spurs that close the view: 6 places, about 19,000 trees, simple mountains behind. Draws about a third less than Farm country.
- River banks: nobody stands in deep water any more.

## v1.4 On the move (39): done
- `ways.js`: far routes along woods and walls, round open fields and enemy places; squads avoid the way another one just took. Worked out over several frames.
- `trucks.js`: 2 trucks a side (3 with many vehicles) carry squads; the player can call one and pick the destination on the map. Also the rally point.
- `squadai.js`: formations by ground (line in woods, wedge in fields, both sides of a road, file along hedges), pace by danger, open ground crossed one half at a time, smoke when shot at.
- Fixed: men stuck on bridge walls, squads restarting their walk, waiting behind a parked vehicle, your vehicles not turning with you (two lines of `crew.js` were commented out by accident).

## v1.4.1 Heat test (40): done
- `heat.js`, Settings > "If your phone gets warm": plays both big maps by itself, leaves out one part at a time and shows milliseconds per picture. The mountain pass still runs hotter than Farm country on the phone although it draws fewer triangles, so triangles are not what to look at. Next: fix what the player's screenshot shows; if it stays hotter, drop the map.

## v1.4.2 Runs cooler (41)
- `farwar.js`: squads far from the player and unseen fight as a group with dice; they become full soldiers before he can see them.
- Vehicles: simple shapes when far, not drawn behind houses, bigger steps when unseen (`v.unseen`; `v.gone` means "remove it", never reuse that name).
- Far soldiers are boxes beyond about 115 m, unseen ones are not posed. Far gunshots are rendered once and played back.
- Trees, pines and bushes have simpler far shapes. Fewer HUD changes. The phone rests between pictures; "30, coolest" frame limit.
- Measured on a PC, 30 v 30 on Farm country: about 25% less thinking work and 25 to 45% fewer shapes. Heat itself can only be tested on the phone.

## v1.4.3 Cooler still (42)
- `joined.js`: houses and ground squares are drawn with one order (multi draw, with a fallback); far trees and bushes are copied into one list per shape. Pixel comparison with version 41 on Farm country: no difference.
- The shadow picture is kept until something near the player moves (`shadowTick`); the light moves in 6 m steps; far vehicles cast only hull and turret.
- Frame limit "Smart": 30 when calm, 40 while aiming, shooting, being shot at, in a gunner seat or flying (`lively`). It replaces a saved 30 or 40 once (`cooled: 2`).

## v1.4.4 Power test (43), needs the new app (shell 2)
- `power.js`: plays a battle at 30 pictures a second, switches one part off at a time and reads the battery's current and voltage (`Android.power()`), so the page layer, sound and screen are counted too. `Android.hz(n)` asks for a screen refresh rate.
- Particle buffers only send what is in use (before: about 190 KB for every picture, also with no smoke). The canvas is opaque now, so it is not mixed with the page behind it.
- Known from the code check: the page puts several full-screen layers over the 3D picture at the phone's full sharpness. To be decided after the power test.

## v1.4.5 Power recorder (44)
- `PowerLog` in `power.js` writes down watts, temperature, pictures per second, work per picture and finger use for every second of a conquest battle; Settings shows the last battle.
- First power test (S25+, "Smoother", 30 pictures a second, hands off): 1.75 W in all, the battery cooled from 32.2 to 31 °C. The single rows are noise: the shadow step changed nothing at that setting and still showed 0.20 W. The steps are longer now and that step is left out.

## v1.4.6 Cooler fingers (45)
- First recorded battle (S25+, version 44, Smoother, smart, cold room): 2.66 W, battery 26 to 34.1 °C in 13 minutes. Finger on the screen 2.88 W, no finger 1.87 W.
- Cause found: joystick and dragged buttons were moved on every finger event, so the whole page was put on the screen again between the game's pictures (59 instead of 30 a second in the test, more on a 120 Hz screen). `later`/`flush` in `input.js` now show them with the next picture.
- No CSS transitions or blinking animations in the battle HUD any more (each kept the screen refreshing); crosshair, joystick and ammunition have layers of their own.

## v1.5 War (46)
- New battle type `war` (`war.js`), selected once by itself: one order at a time (take or hold a place), then regroup, trucks, convoy to the next place. Only the place that is fought over can change hands. Saved in `sh-war` before every fight; "Continue the war" in the battle setup.
- Convoy: `search` finds all driving ways at once over several pictures and picks the drop-off by real driving distance; `drive` keeps the column, `detour` goes around anything parked on the way. You ride (and can shoot your own gun), or take the wheel; staying behind to guard is allowed.
- Friendly Humvee and armored vehicle fight on their own (`crew.js` modes `auto` and `attack`), in conquest too. Seven orders in the menu.
- The player's gun code moved to `weapons()` so it also works in the back of a truck.
- Tested by machine: every route on both maps, also with a vehicle parked in the way; a round takes about 3 to 5 minutes.

## v1.5.1 Quiet after the win (47)
- War: when a fight is won, enemy squads near the place leave (`withdraw`, `squad.leave`) and stop fighting on the way.
- New squads only appear where the player cannot see them, enemies at least 250 m from him and 230 m from the convoy (`hidden`, `appear` in `conquest.js`); otherwise they come a little later.
- Next, on the player's word: a big Farm country of about 2.5 x 2.5 km.

## v1.6 Big country (48)
- `country.js`: a 2.4 km farm map with nine places 500 to 900 m apart, tree-lined roads, two villages, a depot and ten farmhouses. `buildValley(scene, hq, C)` builds either country; the 1.2 km one is unchanged (hash check).
- Nothing beyond the fog is drawn (`far` in `joined.js`); small rocks only within 190 m.
- War on big maps: enemies come in behind the place that is fought over (`stage`), unseen squads far away are moved to the fight while the convoy drives (`gather`). Orders prefer places about 700 m away.
- Tested by machine: twelve long convoy routes without a stuck truck, a 17 minute war, jets.
- Next (approved): more kinds of orders and big moments, a livelier convoy, a card after each round. Not wanted: soldiers that grow with the war.

## v1.7 Night raid (49)
- New mode `raid`: seeded walled compounds (`compound.js`, reachability flood fill), mission/light/noise/hatches/night vision (`raid.js`), unaware guards (`guards.js`), entry team that walks in file and clears houses (`team.js`), militant and hostage models (`militant.js`).
- Israeli look for the blue side everywhere: olive uniforms, floppy helmet covers, flag on the sleeve, Hebrew names. Voices still English.
- Step 2 (not built): real tunnels the player can enter. First find out whether the raid is fun.

## v1.8 Operation (build 50)
- New mode Operation (`op.js`, extends the war): plan on the map (`plan.js`: target, landing, armor road, air strike, attack helicopter, three saved plans), always at night on the big country map.
- Helicopters (`heli.js`, `helimodel.js`): the Sea Stallion carries you and nine men in a cabin you sit in, a second one brings the Humvee on a cable, an attack helicopter circles and shoots. Hit hard, a carrier comes down in an emergency landing. After a death another helicopter brings you in.
- Armor drives your road as a convoy of the war. Events: strike before landing / at landing / with the armor.
- New jet and helicopter sounds (endless loops in `jetrec.js`, JET_LOOPS), setting "Sudden loud sounds" (softer by default).
- Israeli markings (`marks.js`): roundels on jets and helicopters, white V on the vehicles, sand grey paint.
- Later: a real Israeli map, tunnels you can walk in.

## v1.8.1 (build 51)
- Operation got the phone hot. New "Operation power test" in Settings: same idea as the power test, with helicopters and night vision as steps of their own. Nothing in the game itself changed yet.

## v1.8.2 (build 52)
- Operation is locked in the menu with a page that says why (it makes phones too hot). Holding the line for three seconds opens it for testing.
- Heat, part one: tree lists were rebuilt twice in every picture during the helicopter ride, shadows were drawn that nobody sees from inside, the cabin was drawn after the world behind it. All gone.
- The recorder "Power while you play" keeps battles from ten seconds on.

## v1.9 Dry hills and tunnels (build 53)
- New map `israel` (`israel.js`, built by `valley.js` with `C.dry`): limestone hills, olive groves behind terrace walls, white villages with flat roofs, water tanks and solar panels, cypresses, a quarry. In Operation (default), War and Conquest.
- Tunnels under every target of an operation on that map (`tunnels.js`), new ones each time: hatches in houses and yards, corridors, rooms, a weapons store. Climb down with your squad, set charges, get out within 45 seconds. Fighters come up through hatches until you block or blow them.
- The tunnels stand in the north-east corner of the map (UNDER), roofed; climbing is a move in the dark.
- Operation stays locked until the heat is measured on a real phone.

## v2.0 Commander (build 54)
- New mode Commander (`src/cmd/`): a 2D battle seen from straight above. Plan it like in Arma's editor (units of both sides, ways with points, "goes on when" rules, calls), press Play on the same screen, pause, half to four times speed, new orders while it runs, saved missions (`sh-cmd` in localStorage).
- Own drawing (`gl.js`): one sheet of pictures (`art.js`, photographed from the 3D models at the start), three draw calls a picture, a small light picture at a fifth of the size. The ground is worked out once (`ground.js`). While planning, the picture is only redrawn when something changes.
- `map.js` land on a grid of one metre, `sim.js` the soldiers, `view.js` what is drawn, `fx.js` smoke and light, `mode.js` everything to tap, `missions.js` the example.
- The recorder "Power while you play" also records this mode.
- Next (promised): tunnels in this mode.

## v2.0.1 Human soldiers (build 55)
- Commander: legs and upper body are separate pictures (legs turn where he goes, chest and rifle where he looks), 16 steps a stride, falls in five pictures. Weight in the movement: slow start, curves, lying, kneeling and standing one after the other.
- Fights: each man reacts after his own moment, runs to cover, ducks and looks out, watches the enemy most dangerous to him, dashes on in turns. Formations are loose and dissolve under fire.
- Garden walls, crates and stones (`yards` in map.js) so that there is cover.

## v2.1 The town (build 56)
- Commander: the village is now a town of about 450 houses in nine parts that can be taken (`ZONES` in map.js), with a market, an old town of lanes, and houses that can fall.
- Tunnels (`tunnels()` in map.js): a second land under the first, new for every battle. Enemy squads can live there, come up behind you and go down again. Entrances are found, blown up or searched.
- Merkava with Trophy (`tank.js`), vehicles that support squads, enemies at windows, roadside bombs, grenades, fire at the last known place, civilians who run and hide.
- Sound (`sound.js`): every shot and blast is worked out once and then played back, at most 26 voices, no delay by distance while the camera moves, a soft limiter at the very end (`lim` in audio.js) for all modes. Measured: about a sixth of the work of before.
- Three ready missions: Take the town, The market, Tunnel hunt. Plans from build 54/55 do not fit the new map; the current plan starts from the example.

## Build 57: Boulevard, a second game in the same app
- The first screen (`src/pick`) asks which game to play. Only the picked one is loaded: `game.js` + `jetrec.js` or `boul.js`.
- Boulevard lives in `src/boul` and shares no code with Steel Horizon. Own WebGL 2 drawing (`gl.js`, `view.js`), own settings (`blvd` in localStorage).
- `city.js` map (round square, eight avenues, one ring street), `crowd.js` people, `night.js` police, fires, events and score, `nights.js` the nights, `people.js` people photographed from solid shapes at the start, `sound.js` all sounds made at the start.
- Balance is checked by playing whole nights without a picture: ignoring everything scores low, brute force scores lowest.
- Not checked yet: heat, sound and fun on a real phone.

## Build 58: Boulevard, the police line
- `tactics.js`: the group in black (hide, gather, attack in volleys, disappear), things that fly (stones, bottles, paint, flares, fireworks), charging, surrounding, pulling a hurt officer out, marches that turn into another street, songs that begin and die out, shutters, news helicopter.
- 40 officers in a squad, two rows, 8 squads. Calm people keep 5 to 9 m away from the shields (`keep` in `crowd.js`).
- New officer in `people.js`; clear shield and visor are drawn last with material GLASS.
- Nine songs, three kinds of angry shouting, three drum patterns. Nights that connect was turned down.

## Build 60, v3.2 Tel Aviv
- Boulevard has two cities, chosen in its menu (saved in `blvd`.city). Paris is unchanged.
- `telaviv.js` map, buildings, tiles, ground. `kaplan.js` the night (class Kaplan extends Night) and NIGHTS_TA: Saturday night, To the Ayalon, The long night, One night, Sandbox.
- New: barriers, carrying people who sit, highway traffic, train, ramps, groups that try other ways, bonfires, ambulance with "Make way", motorcycles, stage, three police corps (blue, Border Police, Yasam), Hebrew signs, own songs and drums.
- No real politicians, parties or slogans.
- Tests: tlv.py (fingers), tlvfuzz.py (random presses), balta.mjs (balance).
- Open: heat, sound and fun can only be judged on the phone.

## Build 61, v3.3 Dark night
- New look for both cities: very dark night, cast shadows from lamps, moon shadows baked into the ground, tone curve, round cars (near and far versions), leaf-by-leaf trees, full roofs and streets, towers on the right corner (north of Kaplan) and much taller.
- People: `Solid.blend()` melts joints together; T-shirts with sleeves, hands, shoes, patterns, lit side.
- Tel Aviv nights: calm early, families leave, young crowd late (`late1`, `dNight`): rushes, squeezing through, barriers pulled away, bins on the road, friends freed, police cars surrounded, eggs and flares. The long night starts at 23:30.
- Officers walk through their own barriers (`costP`). Settings: Night (dark/medium/bright), Graphics (light/full).
- The ground itself was left clean on purpose: no cracks or stains (user turned that down).

## Build 63
Boots for every officer (sound.js steps, app.js boots), charge returns to the drawn line (tactics.js, night.js), orange wall lines while drawing (view.js edges/walls), vehicles steer smoothly and are interpolated (night.js wheels, view.js draw).

## Build 64: v3.5 Learn and plan (Boulevard)
- `more.js`: lesson for both cities (18 and 21 steps, each waits for the real action; `lessonSteps`, `learnSpec`), planning before every night (`plan1`, `planTools`, `settle`, setups kept in `o.plans[id]` and `[id]-last`), a tip for each warning (`TIPS`).
- `signs.js`: arrows along the way of marching groups, red ring and arrows for the group in black, strength bars above lines (the lower of nerve and stamina), gold guide of the lesson, marked circle of the goal.
- `box.js`: sandbox for both cities (replaces NIGHTS.sandbox and NIGHTS_TA.t_box). Goals: hold, shops or road, black or clear, home. Best results in `o.best['g:city:goal']`.
- Tests: learn.py and plan.py (paris | tlv). Plain shirts are still not published.

## Build 65: v3.6 Arrest teams (Boulevard)
- Every line has its own arrest team of 7 (`u.host`, `L.team`, `post`, `ready`, `booked`, `escorts` in night.js) right behind it, plus the 2 free teams at the base. After a grab two men walk the prisoner to the base; a team with fewer than 3 men left is not ready. Orange mark on the ground = ready (signs.js).
- Not built, only suggested: longer warning of groups in black, no group in the first mission, shop shutters, camera team that marks people, gas preview.

## Build 66: v3.7 Water trucks (Boulevard)
- night.js: `doors`/`aside` (a line opens for vehicles and arrest teams), `C.pass` (colleagues on their way are not pushed), three trucks with a tank each, `stand` (spot behind the own line), `arc`, `spray/keepOn/follow/halt/post2`, trucks keep apart in `wheels`.
- app.js: `waterTools`, `waterAt`, one line of a linked group is selected first (`this.all`), warnings let touches through while a tool is active. Trucks can be placed while planning and are saved in setups.
- Test: tests/water.py (paris | tlv).

## Build 67: v3.8 Going in (Boulevard)
- raid.js: Charge and then a tap on a group sends the line in (`raid`, `dRaid`, `dRaidTeam`, `endRaid`), up to 6 arrested at once. `soaked`: after about 2 to 4 s in the jet somebody gives up for good. `beaten`: an attack that loses 45% of its people, or 3 or more in one raid, counts; two of those end the group. `avoid`: calm people keep away from an active group.
- Surround refuses in a dense crowd. Tank lasts about 77 s (was 32). Lesson has two more steps. Test: tests/raid.py.

## Build 68 to 70: v4.0 Campaign (Boulevard)
(The player does not want to know the levels in advance: no level names or descriptions in messages, commits or here.)
- campaign.js: `LEVELS` (go(c,k,st) returns a Night spec; `st.fin(win, stars, why)`), `direct` (the director: picks a twist every 40 to 60 s, helps when the player is losing), `PERKS`, `campSpec`. campui.js: level list, upgrades, results. capital.js: third place, `Capital` (city kind `cap`), `groundCap`, `Fort` (Night with doors and barriers).
- `o.camp` {at, stars, perks, offer, fail}; `o.play` = level to open after the page reloads for another city. After two lost tries a level gives one more line, after four two.
- Test: tests/campfuzz.py seconds (whole way through the pages), tests/camp.py level seconds (pictures), camp.mjs level idle|bot|log times (balance).
- Build 71 (easier level 1) was taken back at his request. Build 72 = 70 with 7 lines instead of 5 in level 1.

## Build 73: v4.1 Arrest teams (Boulevard)
- grab.js: `squad` (two rows, everyone has a place), `pair` (two men hold him, one on each arm), `cover` (small shields towards the crowd), `dGrab`, `escorts`. People of one team no longer pass through each other (`pass` holds the team number). A held person stands right next to the one who holds him (crowd.js, S.HELD). New poses mini, mrun, holdr, holdl, held in people.js.
- Test: tests/arrest.py paris|tlv (film strip), ar.mjs (turning, overlapping, distance of the suspect).

## Build 74: v4.2 Hunt and Square (Boulevard)
- hunt.js: `settling` (5 s still: a third less loss of nerve and energy, half as many injuries from throwing), `square` (6.8 m, shields on four sides, four walls in `sqWalls`, arrest team in the middle, guards shops only within 9 m), `hunt` (huntWay: 3 = groups of three from `trios`, 1 = `raid`). Groups of three catch 0 to 4, about 1.3 on average.
- Charge no longer starts a raid, that is Hunt now. Sound `scream`. Pose `lock` (kneeling behind the shield).
- Thrown things cost a line about a third less nerve everywhere.
- Campaign: tools and buttons unlock step by step (`tools`, `lock`, `nw` = the line "New" in the briefing), `black1` / `blackN` / `bsize` limit the groups in black. Checked with camp.mjs: doing nothing loses, a simple player wins about half or more.

## Build 75: v4.3 Clear the road (Boulevard, one campaign level)
- `convoy(n, c, to)`: the road has four parts (`vip.parts`, red from 20 people, green below 10), the cars wait for the player (`vip.run`) and stop before a red part. `giveUp`: people on the road leave when officers stand next to them. Clear parts nobody watches fill up again. app.js `roadTags`: labels and the button "Send the cars". Test: tests/l4.mjs none|Gg|LRG|VLRG times.

## Build 76: v4.4 Ways down (Boulevard)
- ways.js: `ways(N)` (spec `ways: 1`): five ways down to the highway, open or closed, found by a flood over the street cells with lines, barriers and vans as walls. `drawWays` (outline of the highway, arrows), app.js `wayTags` (labels). `onRoad` / `drawRoad`: a red ring on everybody on the lanes, on all Tel Aviv evenings. Test: tests/ways.mjs (which lines close what).

## Build 77: v4.5 Crowds that move (Boulevard)
- crowd.js `move`: people who want different ways slip past each other on the right (`by`: half the body width, never slower than 62%), also past those who sit, help or watch. `stk`: whoever got nowhere for 2 s squeezes through, not near police (`cop`), so lines hold as before. Way home: `costH`, around a crowd instead of through it.
- Campaign: one level counts people above the wall only from 10 m behind it, one level has a smaller crowd, because the crowds now arrive. Test: tests/jam.mjs level home(0|1) times (share of people who stand still though they want to walk), camp.mjs.

## Build 78: v4.6 Barriers (Boulevard)
- kaplan.js: a drawn row is split into pieces of 2 or 3 barriers (`addRow`), each with `off` (how far it was pushed), `hp`, `down`. The crowd pushes from either side (crowd.js `side`). `helper`: the line that stands within 6 m behind, it holds, pushes back and lifts fallen ones (3.4 s, needs room). `stepUp`: men of the first row walk to the barrier. Fallen ones with nobody near go away after 100 s (60% back). Model `fenceL`.
- Test: tests/bar.mjs 1|4|1L|4L|1F times, tests/bar.py (pictures).

## Build 79: v5.0 Also on PC (Boulevard)
- pc.js: `PC` (mouse and no Android shell), keys, `pcMove`, `escape`, `say` (Tap -> Click), `--ui` (size of the buttons by window), 60 pictures a second, sharpness "Highest". app.js `bind`: right button moves the map, also while the left one draws; the wheel zooms to the mouse.
- `toCode` / `fromCode`: the campaign as 12 letters and digits (at, stars, perks, open offer, check sum). `PK` only grows at the end.
- Played in the browser at https://thandercristal.github.io/steel-horizon/ once GitHub Pages is on (branch main, folder root). Tests: tests/pc.py [w h], tests/ph.py.

## Build 80: v5.1 Endless (Boulevard)
- endless.js / endui.js: waves in `paris` (8 of the 21 marked shops around the square), `tlv` (marked junction and the Ayalon, 2:00), `cap` (100 inside). `HARD`: how angry per city, `KIND`: what a wave can be, every 5th is a big one, `PICKS`: upgrades after each wave. Best in `o.best['e:'+city]`. Play key `e:<city>`.
- behind.js: in a charge only the front row runs, the others stay (`stays`, a second wall). `dBehind`: the line's own arrest team takes those who got past, others who are alone go back through the line.
- Tests: tests/end.mjs <city> idle|bot|good <times>, tests/end.py <city> [pc]. Do not run long rounds of these again: one round is enough.

## Build 81: new crowd (Boulevard)
- `spill.js`: twice a second. Lines side by side are one front with bins of 3 m; blocked groups and rioters take places where it is emptier (`fill`, `C.gm` 1). Scouts (`gm` 2, at most 18) walk to the ends of a front; an end is open if people can pass 3.6 m from the last officer (`openEnd`); then others run through (`gm` 3) and become a group of their own.
- Groups of 8 to 25 walk around the block (`around`, only if `trace` finds a way without a line). Rioters push in waves (`waves`). A charge frightens people up to 15 m away (`fright`).
- `spec.sly` (0 to 1) is how clever the crowd is. Campaign levels rise from 0.3 to 0.9, sandbox and endless have 1.
- A blocked march waits 38 s (was 11) before it turns into another street.
- Tests: `spill.mjs`, `spillpic.py`. Method names in the mixins must be unique: `follow` is the water cannon.

## Build 82: Port Sorel, part 1 (Boulevard, Sandbox only)
- `sorel.js`: the town. One field (`shape`, a value for each square metre) says where people can walk; fences and rails follow its edge (`edgesOf`). Houses only stand next to a street or lane. `path(a, b, not)` finds a way around closed places. `tilesSO`, `groundSO`, `mesh` make the picture. Red and blue together in the ground mask is water (shader in `gl.js`).
- `port.js`: `Port` (night), the drawbridge (`bridge()`, up at most 150 s, then 120 s wait, only when nobody is on it), `reroute` for groups that are blocked, light of the lighthouse, drawing of the bridge.
- Part 2, agreed but not built: rioters take the control house and the bridge drops, a ship has to pass, ferry passengers, a football match to protect, endless mode here.
- Tests: `port.mjs` (without pictures), `port.py` (pictures).

## Build 83: night water
- `sea()` in `gl.js`: dark, long flat ripples; water pixels skip the rest of the ground shader (map draws 3 to 17 % faster than in 82). `streaks()` in `port.js`: lamp streaks on the water.
- Measured, offered, not built: skip fences, rocks and other small parts when zoomed far out (28k of 46k triangles), draw only visible houses in the mirror picture (all maps).

## Build 84: lighter graphics (Boulevard, all maps)
- Ground shader looks up only the materials that lie under a pixel. The mirror picture leaves out houses that cannot be seen in it. Port Sorel: below 5.2 pixels a metre fences are a painted line and small rocks are left out (`lod`, `far`).
- Measured with `cmp.py` (software drawing, 1.6 times sharpness): Paris 4 to 20 %, Tel Aviv 7 to 17 %, capital 11 to 23 %, Port Sorel 3 to 10 % less time. The first three look the same, pixel by pixel (difference below 10 of 255).

## Build 85: Arena Nord, part 1 (Boulevard, Sandbox only)
- New city `arena.js` (kind `are`), night and light in `match.js`. It borrows `f, town, grid, edgesOf, path, mesh` from `sorel.js`; the tools there were split out (`fields`, `big(M)`, `hedge`). Port Sorel keeps the same fingerprint.
- Stadium with a match that is played, station with trains, brewery, beer garden, park, car park, training ground. `land` 1.5 in the field means: no houses, a rail; 3: no houses, a fence.
- `sq()` gives points at equal distance on a rounded box: always use it for anything that goes around the stadium.
- Goals: hold the station (`ZONE`), shops, groups in black, get everyone home.
- Part 2 (agreed 2027-01-01, not built): two groups of fans that go after each other, and the away gate: the player decides when the away fans come out after the match, and they get angrier while they wait.
- After that, one at a time, Sandbox first: Santa Brisa, Hochwald, Neon Bay. The drawbridge that rioters can lower belongs to Port Sorel in Sandbox too. Campaign levels for the new maps come when all maps exist.
- Tests: `arena.mjs` (nights without pictures), `arena.py` (pictures), `arenaf.py` (phone-like, random orders), `cost.py` (drawing cost of all cities).
