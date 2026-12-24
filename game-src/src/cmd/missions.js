// Commander: the first mission, already planned, so that you see how everything fits together. Change what you like.
export const STARTER = () => ({ name: 'Night on the village', time: 'night', see: 'all', end: 'enemies', list: [
  { id: 1, k: 'yasur', side: 0, name: "Yas'ur 1", x: 452, y: 930, a: 0, wps: [{ x: 296, y: 604, act: 'land', speed: 'run' }, { x: 330, y: 1010, act: 'home', speed: 'run' }] },
  { id: 2, k: 'men', side: 0, name: 'Alpha', n: 8, x: 448, y: 948, a: 0, in: 1, fire: 'return', wps: [{ x: 372, y: 548, act: 'move', speed: 'slow', form: 'wedge', wait: { t: 'call', ch: 1 } }, { x: 455, y: 500, act: 'attack', speed: 'walk', form: 'line' }, { x: 545, y: 440, act: 'attack', speed: 'walk', form: 'wedge' }] },
  { id: 3, k: 'apc', side: 0, name: 'Namer 1', x: 510, y: 890, a: 0, go: { t: 'obj', id: 2, e: 0 }, wps: [{ x: 512, y: 620, act: 'move', speed: 'walk', wait: { t: 'call', ch: 1 } }, { x: 512, y: 520, act: 'drop', speed: 'walk' }] },
  { id: 4, k: 'men', side: 0, name: 'Bravo', n: 8, x: 520, y: 900, a: 0, in: 3, wps: [{ x: 560, y: 520, act: 'attack', speed: 'walk', form: 'line' }, { x: 600, y: 440, act: 'attack', speed: 'walk', form: 'wedge' }] },
  { id: 5, k: 'peten', side: 0, name: 'Peten 1', x: 580, y: 930, a: 0, go: { t: 'call', ch: 1 }, wps: [{ x: 512, y: 452, act: 'circle', speed: 'run' }] },
  { id: 6, k: 'strike', side: 0, name: 'Jet 1', kind: 'bomb', x: 512, y: 405, a: 1.57, go: { t: 'call', ch: 1 }, wps: [] },
  { id: 10, k: 'men', side: 1, name: 'Red', n: 2, x: 498, y: 540, a: 3.14, wps: [] }, { id: 11, k: 'men', side: 1, name: 'Black', n: 2, x: 418, y: 462, a: 4.7, wps: [] },
  { id: 12, k: 'men', side: 1, name: 'Grey', n: 3, x: 470, y: 452, a: 1.57, wps: [{ x: 600, y: 452, act: 'move', speed: 'walk', form: 'column' }, { x: 584, y: 514, act: 'move', speed: 'walk', form: 'column' }, { x: 444, y: 514, act: 'move', speed: 'walk', form: 'column' }, { x: 444, y: 456, act: 'patrol', speed: 'walk', form: 'column' }] },
  { id: 13, k: 'men', side: 1, name: 'White', n: 6, x: 540, y: 482, a: 3.1, wps: [] }, { id: 14, k: 'men', side: 1, name: 'Green', n: 6, x: 520, y: 402, a: 3.1, wps: [] },
  { id: 15, k: 'truck', side: 1, name: 'Truck 1', x: 512, y: 170, a: 3.14, go: { t: 'shot' }, wps: [{ x: 512, y: 372, act: 'drop', speed: 'run' }] }, { id: 16, k: 'men', side: 1, name: 'Brown', n: 8, x: 520, y: 176, a: 3.14, in: 15, wps: [{ x: 512, y: 470, act: 'attack', speed: 'run', form: 'line' }] },
] });
