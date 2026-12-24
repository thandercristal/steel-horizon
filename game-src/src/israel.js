// The dry hills: 2.4 km of an Israeli landscape. Limestone ridges, olive groves behind terrace walls, white villages with flat roofs, a quarry and a hill with antennas.
// Built by valley.js like the big country, with C.dry for everything that looks different here.
// x to the east, z to the south. The town lies in the middle, your base and the airfield in the south. The corner in the far north-east is set aside for the tunnels (tunnels.js).
import { COUNTRY } from './country.js';
const flip = p => p.map(([x, z]) => [z > 950 || (Math.abs(x) < 45 && Math.abs(z) <= 112) ? x : -x, z]);
export const UNDER = { x: 1092, z: -1092, r: 66 };
export const ISRAEL = {
  S: 2400, dry: true, seg: [330, 250], K: 3072, M: 768, loose: 1000, lone: 300, oz: 600, fog: [1.6, 1.9], amp: 34, STRIP: COUNTRY.STRIP,
  SITES: [{ n: 'town', x: 0, z: 0, r: 122, b: 60 }, { n: 'olive farm', t: 'farm', o: -1, x: 460, z: 600, r: 42, b: 40 }, { n: 'east farm', t: 'farm', o: 1, x: 820, z: 50, r: 42, b: 40 }, { n: 'spring farm', t: 'farm', o: -1, x: -620, z: -960, r: 42, b: 40 },
    { n: 'lower village', t: 'village', x: -440, z: 520, r: 100, b: 55, v: false }, { n: 'upper village', t: 'village', x: -940, z: -520, r: 100, b: 55, v: true }, { n: 'quarry', t: 'depot', x: -820, z: 90, r: 48, b: 40 }, { n: 'ridge houses', t: 'hamlet', x: 500, z: -540, r: 42, b: 45 }, { n: 'antenna hill', t: 'outpost', x: -300, z: -600, r: 30, b: 45 },
    { n: 'under', x: UNDER.x, z: UNDER.z, r: UNDER.r, b: 30 }],
  CROFTS: COUNTRY.CROFTS.map(([x, z, f]) => [-x, z, f % 2 ? 4 - f : f]),
  ROADS: COUNTRY.ROADS.map(([w, p]) => [w, flip(p)]),
  WOODS: [[1000, -430, 130, 150], [960, 520, 110, 110], [640, 900, 150, 80], [-210, -840, 110, 70], [-1060, 330, 80, 150], [-740, 780, 170, 100], [300, 220, 80, 70], [60, -760, 110, 70], [-560, -290, 90, 80]], // planted pines, thin
  hills: [[[-140, -660], [-470, -590], 110, 36], [[1020, 330], [760, 480], 120, 34], [[-600, -260], [-900, -190], 110, 28], [[720, -800], [320, -720], 120, 30], [[-560, 700], [-840, 830], 120, 26], [[180, 300], [330, 380], 90, 20], [[-250, -260], [-120, -330], 80, 18], [[260, -220], [420, -300], 90, 20], [[-640, 330], [-420, 260], 100, 20]],
};
for (const [x, z, f] of ISRAEL.CROFTS) ISRAEL.SITES.push({ n: 'croft', t: 'croft', x, z, f, r: 17, b: 24 });
