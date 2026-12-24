// Commander: missions that are already planned, so that you see how everything fits together. Change what you like.
const W = (x, y, act, speed = 'walk', o = {}) => Object.assign({ x, y, act, speed, form: 'wedge' }, o), call = ch => ({ t: 'call', ch }), sq = (id, name, n, x, y, o = {}) => Object.assign({ id, k: 'men', side: 1, name, n, x, y, a: 3.1, wps: [] }, o);
export const STARTER = () => ({ name: 'Take the town', time: 'night', see: 'all', end: 'take', tun: 'few', civ: 'some', list: [
  // from the south: tanks in front, carriers behind them, squads on foot at the sides
  { id: 1, k: 'tank', side: 0, name: 'Merkava 1', x: 508, y: 770, a: 0, wps: [W(510, 712, 'move', 'walk', { wait: call(1) }), W(512, 560, 'support', 'slow')] },
  { id: 2, k: 'tank', side: 0, name: 'Merkava 2', x: 505, y: 790, a: 0, wps: [W(560, 716, 'move', 'walk', { wait: call(1) }), W(572, 560, 'support', 'slow')] },
  { id: 14, k: 'tank', side: 0, name: 'Merkava 3', x: 470, y: 780, a: 0, wps: [W(440, 720, 'move', 'walk', { wait: call(1) }), W(394, 560, 'support', 'slow')] },
  { id: 3, k: 'apc', side: 0, name: 'Namer 1', x: 502, y: 815, a: 0, go: { t: 'time', s: 5 }, wps: [W(511, 740, 'move', 'walk', { wait: call(1) }), W(512, 608, 'drop', 'walk'), W(512, 540, 'support', 'slow')] }, { id: 4, k: 'men', side: 0, name: 'Alpha', n: 8, x: 506, y: 820, a: 0, in: 3, wps: [W(512, 570, 'take', 'walk', { wait: call(2) }), W(512, 460, 'take')] },
  { id: 5, k: 'apc', side: 0, name: 'Namer 2', x: 500, y: 838, a: 0, go: { t: 'time', s: 9 }, wps: [W(530, 736, 'move', 'walk', { wait: call(1) }), W(572, 610, 'drop', 'walk'), W(632, 560, 'support', 'slow')] }, { id: 6, k: 'men', side: 0, name: 'Bravo', n: 8, x: 498, y: 842, a: 0, in: 5, wps: [W(631, 570, 'take', 'walk', { wait: call(2) }), W(631, 460, 'take')] },
  { id: 7, k: 'men', side: 0, name: 'Charlie', n: 9, x: 440, y: 770, a: 0, wps: [W(424, 712, 'move', 'slow', { wait: call(1) }), W(394, 570, 'take', 'walk', { wait: call(2) }), W(394, 460, 'take')] },
  { id: 15, k: 'men', side: 0, name: 'Foxtrot', n: 9, x: 474, y: 770, a: 0, wps: [W(466, 712, 'move', 'slow', { wait: call(1) }), W(480, 575, 'take', 'walk', { wait: call(2) }), W(500, 470, 'take')] },
  { id: 16, k: 'men', side: 0, name: 'Golf', n: 9, x: 600, y: 770, a: 0, wps: [W(606, 716, 'move', 'slow', { wait: call(1) }), W(620, 580, 'take', 'walk', { wait: call(2) }), W(640, 480, 'take')] },
  // from the north: by helicopter, behind them
  { id: 8, k: 'yasur', side: 0, name: "Yas'ur 1", x: 452, y: 930, a: 0, go: call(2), wps: [W(280, 700, 'move', 'run'), W(280, 290, 'land', 'run'), W(180, 1010, 'home', 'run')] }, { id: 9, k: 'men', side: 0, name: 'Delta', n: 8, x: 448, y: 948, a: 0, in: 8, wps: [W(394, 342, 'take'), W(500, 340, 'take')] }, { id: 10, k: 'men', side: 0, name: 'Echo', n: 8, x: 456, y: 950, a: 0, in: 8, wps: [W(370, 330, 'take'), W(512, 330, 'take'), W(631, 342, 'take')] },
  { id: 17, k: 'yasur', side: 0, name: "Yas'ur 2", x: 614, y: 972, a: 0, go: call(2), wps: [W(760, 700, 'move', 'run'), W(745, 330, 'land', 'run'), W(860, 1010, 'home', 'run')] }, { id: 18, k: 'men', side: 0, name: 'Hotel', n: 8, x: 610, y: 990, a: 0, in: 17, wps: [W(631, 342, 'take'), W(540, 340, 'take')] }, { id: 19, k: 'men', side: 0, name: 'India', n: 8, x: 618, y: 990, a: 0, in: 17, wps: [W(650, 360, 'take'), W(631, 452, 'take')] },
  { id: 11, k: 'peten', side: 0, name: 'Peten 1', x: 580, y: 930, a: 0, go: call(1), wps: [W(520, 560, 'circle', 'run', { wait: call(2) }), W(540, 400, 'circle', 'run')] },
  { id: 12, k: 'strike', side: 0, name: 'Jet 1', kind: 'bomb', x: 540, y: 585, a: 1.57, go: call(1), wps: [] }, { id: 13, k: 'strike', side: 0, name: 'Jet 2', kind: 'bomb', x: 420, y: 310, a: 1.57, go: call(2), wps: [] },
  // they hold every part of the town from inside the houses
  ...[[472, 590, 4], [548, 578, 5], [496, 532, 5], [608, 588, 4], [650, 540, 5], [362, 590, 4], [420, 540, 5], [360, 480, 5], [424, 424, 5], [484, 480, 5], [540, 424, 6], [600, 480, 5], [660, 420, 5], [380, 340, 5], [430, 310, 4], [484, 360, 5], [548, 320, 4], [600, 370, 5], [660, 320, 4]].map(([x, y, n], i) => sq(20 + i, ['Red', 'Black', 'Grey', 'White', 'Green', 'Brown', 'Gold', 'Silver', 'Blue', 'Pink', 'Orange', 'Violet', 'Copper', 'Iron', 'Amber', 'Jade', 'Coral', 'Ruby', 'Slate'][i], n, x, y)),
  sq(45, 'Sand', 4, 452, 480, { a: 1.6, wps: [W(572, 452, 'move'), W(572, 508, 'move'), W(452, 508, 'move'), W(452, 456, 'patrol')] }), sq(46, 'Smoke', 5, 520, 440, { tun: true }), sq(47, 'Ash', 5, 520, 440, { tun: true }), sq(48, 'Ember', 6, 520, 440, { tun: true }),
  { id: 50, k: 'truck', side: 1, name: 'Truck 1', x: 512, y: 200, a: 3.14, go: { t: 'obj', id: 4, e: 0 }, wps: [W(512, 330, 'drop', 'run')] }, sq(51, 'Rust', 10, 520, 196, { in: 50, wps: [W(512, 440, 'attack', 'run')] }),
  { id: 60, k: 'ied', side: 1, name: 'Bomb 1', x: 512, y: 524, a: 0, wps: [] }, { id: 61, k: 'ied', side: 1, name: 'Bomb 2', x: 572, y: 530, a: 0, wps: [] },
] });

// a short one: two parts of the town, three to four minutes
export const SHORT = () => ({ name: 'The market', time: 'dawn', see: 'all', end: 'take', tun: 'few', civ: 'some', list: [
  { id: 1, k: 'tank', side: 0, name: 'Merkava 1', x: 512, y: 660, a: 0, wps: [W(512, 560, 'support', 'slow')] },
  { id: 3, k: 'apc', side: 0, name: 'Namer 1', x: 512, y: 690, a: 0, go: { t: 'time', s: 4 }, wps: [W(512, 612, 'drop', 'walk'), W(512, 540, 'support', 'slow')] }, { id: 4, k: 'men', side: 0, name: 'Alpha', n: 8, x: 512, y: 700, a: 0, in: 3, wps: [W(512, 562, 'take', 'walk'), W(512, 452, 'take')] },
  { id: 5, k: 'men', side: 0, name: 'Bravo', n: 9, x: 470, y: 650, a: 0, wps: [W(480, 575, 'take'), W(480, 452, 'take')] }, { id: 6, k: 'men', side: 0, name: 'Charlie', n: 9, x: 556, y: 650, a: 0, wps: [W(545, 575, 'take'), W(548, 440, 'take')] },
  { id: 11, k: 'peten', side: 0, name: 'Peten 1', x: 614, y: 972, a: 0, go: { t: 'shot' }, wps: [W(512, 500, 'circle', 'run')] }, { id: 12, k: 'strike', side: 0, name: 'Jet 1', kind: 'bomb', x: 512, y: 420, a: 1.57, go: call(1), wps: [] },
  ...[[472, 590, 4], [548, 578, 5], [496, 532, 5], [484, 480, 5], [540, 424, 6], [472, 420, 4]].map(([x, y, n], i) => sq(20 + i, ['Red', 'Black', 'Grey', 'White', 'Green', 'Brown'][i], n, x, y)), sq(46, 'Smoke', 5, 520, 440, { tun: true }), { id: 60, k: 'ied', side: 1, name: 'Bomb 1', x: 512, y: 524, a: 0, wps: [] },
] });
// nothing but the way down
export const HUNT = () => ({ name: 'Tunnel hunt', time: 'night', see: 'mine', end: 'enemies', tun: 'few', intel: 2, civ: 'none', list: [
  { id: 1, k: 'yasur', side: 0, name: "Yas'ur 1", x: 452, y: 930, a: 0, wps: [W(280, 480, 'land', 'run'), W(200, 1010, 'home', 'run')] }, { id: 2, k: 'men', side: 0, name: 'Alpha', n: 9, x: 448, y: 948, a: 0, in: 1, wps: [W(362, 480, 'attack'), W(394, 562, 'attack'), W(452, 508, 'attack')] }, { id: 3, k: 'men', side: 0, name: 'Bravo', n: 9, x: 456, y: 950, a: 0, in: 1, wps: [W(362, 430, 'attack'), W(394, 342, 'attack'), W(500, 340, 'attack')] },
  { id: 4, k: 'peten', side: 0, name: 'Peten 1', x: 580, y: 930, a: 0, go: { t: 'shot' }, wps: [W(420, 440, 'circle', 'run')] },
  sq(20, 'Red', 3, 360, 480), sq(21, 'Black', 3, 424, 424), sq(22, 'Grey', 3, 420, 540), sq(46, 'Smoke', 5, 520, 440, { tun: true }), sq(47, 'Ash', 5, 520, 440, { tun: true }), sq(48, 'Ember', 5, 520, 440, { tun: true }),
] });
