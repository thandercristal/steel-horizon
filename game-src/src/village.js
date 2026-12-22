// Village: the small desert-edge map from the first versions.
import * as THREE from 'three';
import { Terrain, makeTrees, mergeColored } from './world.js';
import { makeNoise, mulberry } from './noise.js';
import { makeBuilding } from './models.js';
import { BoxWorld } from './boxworld.js';
const MAP = 640, BASE = 12, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export function buildVillage(scene, hq) {
    const N = makeNoise(21);
    const hf = (x, z) => {
      let h = N.fbm(x / 220, z / 220, 4) * 16 + N.fbm(x / 60, z / 60, 2) * 1.5 + BASE;
      const r = Math.hypot(x, z);
      h = BASE + 0.5 + (h - BASE - 0.5) * smooth(70, 120, r); // flat village
      h += smooth(250, 320, Math.max(Math.abs(x), Math.abs(z))) * 25; // rim hills
      return h;
    };
    const cf = (c, x, y, z, ny) => {
      const v = N.noise(x / 12, z / 12) * 0.05, dirt = N.fbm(x / 40, z / 40, 2);
      if (Math.hypot(x, z) < 90 && dirt > -0.1) c.setRGB(0.52 + v, 0.45 + v, 0.33 + v);
      else if (ny < 0.85) c.setRGB(0.45 + v, 0.42 + v, 0.36 + v);
      else c.setRGB(0.32 + v + dirt * 0.05, 0.44 + v, 0.2 + v);
    };
    const terrain = new Terrain({ size: MAP, segments: hq ? 220 : 160, heightFn: hf, colorFn: cf });
    scene.add(terrain.mesh); const W = new BoxWorld(MAP, (x, z) => terrain.height(x, z));

    // ----- village & cover
    const coverPts = [];
    const rng = mulberry(5);
    const addBox = (cx, cz, w, d, h, rot = 0) => {
      // only axis-aligned (rot 0 or 90°)
      if (rot) { const t = w; w = d; d = t; }
      const y = terrain.height(cx, cz);
      const b = { x0: cx - w / 2, x1: cx + w / 2, z0: cz - d / 2, z1: cz + d / 2, y0: y - 1, y1: y + h };
      W.add(b);
      // cover points around it
      for (const [px, pz] of [[cx - w / 2 - 0.7, cz], [cx + w / 2 + 0.7, cz], [cx, cz - d / 2 - 0.7], [cx, cz + d / 2 + 0.7],
        [cx - w / 2 - 0.7, cz - d / 2 + 0.8], [cx + w / 2 + 0.7, cz + d / 2 - 0.8], [cx - w / 2 + 0.8, cz + d / 2 + 0.7], [cx + w / 2 - 0.8, cz - d / 2 - 0.7]])
        coverPts.push({ p: new THREE.Vector3(px, terrain.height(px, pz), pz), h, taken: null });
      return { b, y };
    };
    const palette = [[0xd8cbb0, 0x8f6a4c], [0xc9c1b0, 0x6f6f6f], [0xbfae8e, 0x7d4b36], [0xe0d6c2, 0x5d6066]];
    const spots = [];
    for (let i = 0; i < 14; i++) {
      for (let t = 0; t < 30; t++) {
        const ang = rng() * Math.PI * 2, r = 12 + rng() * 62;
        const x = Math.round(Math.cos(ang) * r), z = Math.round(Math.sin(ang) * r);
        const w = 7 + Math.floor(rng() * 6), d = 6 + Math.floor(rng() * 5), h = rng() < 0.3 ? 6.4 : 3.4;
        if (spots.some(s => Math.abs(s.x - x) < (s.w + w) / 2 + 5 && Math.abs(s.z - z) < (s.d + d) / 2 + 5)) continue;
        spots.push({ x, z, w, d });
        const [wall, roof] = palette[Math.floor(rng() * palette.length)];
        const { y } = addBox(x, z, w, d, h);
        const m = makeBuilding(w, d, h, wall, roof); m.position.set(x, y - 0.6, z); scene.add(m);
        break;
      }
    }
    // low walls, sandbags, crates, wrecks
    const props = [];
    const prop = (x, z, w, d, h, color) => {
      if (spots.some(s => Math.abs(s.x - x) < (s.w + w) / 2 + 1 && Math.abs(s.z - z) < (s.d + d) / 2 + 1)) return;
      const { y } = addBox(x, z, w, d, h);
      const g = new THREE.BoxGeometry(w, h + 1, d); g.translate(x, y + (h - 1) / 2, z);
      W.boxes[W.boxes.length - 1].m = { 0xa89d86: 'stone', 0x7a5c38: 'wood', 0x8b8160: 'sand', 0x3d3f3a: 'metal' }[color] || 'plaster'; props.push({ geo: g, color });
    };
    for (let i = 0; i < 26; i++) { const a = rng() * 6.28, r = 8 + rng() * 85; const horiz = rng() < 0.5; prop(Math.cos(a) * r, Math.sin(a) * r, horiz ? 5 + rng() * 4 : 0.5, horiz ? 0.5 : 5 + rng() * 4, 1.1, 0xa89d86); }
    for (let i = 0; i < 18; i++) { const a = rng() * 6.28, r = 10 + rng() * 110; prop(Math.cos(a) * r, Math.sin(a) * r, 1.2, 1.2, 1.2, 0x7a5c38); }
    for (let i = 0; i < 12; i++) { const a = rng() * 6.28, r = 20 + rng() * 140; const horiz = rng() < 0.5; prop(Math.cos(a) * r, Math.sin(a) * r, horiz ? 3.2 : 0.9, horiz ? 0.9 : 3.2, 0.95, 0x8b8160); }
    for (let i = 0; i < 5; i++) { const a = rng() * 6.28, r = 20 + rng() * 60; prop(Math.cos(a) * r, Math.sin(a) * r, 2.0, 4.4, 1.5, 0x3d3f3a); }
    if (props.length) { const pm = new THREE.Mesh(mergeColored(props), new THREE.MeshLambertMaterial({ vertexColors: true })); pm.castShadow = pm.receiveShadow = true; scene.add(pm); }
    // rocks & trees outside the village
    const rocks = [];
    for (let i = 0; i < 40; i++) {
      const x = (rng() - 0.5) * 560, z = (rng() - 0.5) * 560; if (Math.hypot(x, z) < 110) continue;
      const s = 0.8 + rng() * 1.6, y = terrain.height(x, z);
      const g = new THREE.DodecahedronGeometry(s, 0); g.scale(1.3, 0.8, 1.1); g.translate(x, y + s * 0.3, z);
      rocks.push({ geo: g, color: 0x7d7a72 });
      W.add({ x0: x - s, x1: x + s, z0: z - s, z1: z + s, y0: y - 1, y1: y + s * 0.9 });
      coverPts.push({ p: new THREE.Vector3(x + s + 0.6, y, z), h: s * 0.9, taken: null });
    }
    if (rocks.length) { const rm = new THREE.Mesh(mergeColored(rocks), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })); rm.castShadow = true; scene.add(rm); }
    const trees = makeTrees(hq ? 500 : 300, r => {
      const x = (r() - 0.5) * 600, z = (r() - 0.5) * 600; if (Math.hypot(x, z) < 110) return null;
      return { x, y: terrain.height(x, z), z };
    }, rng, [1, 1.8]);
    scene.add(trees.group); W.buildNav();
    return { size: MAP, terrain, world: W, coverPts, trees: trees.spots, veg: null, prints: W.boxes, img: null, update() { }, fog: [1, 1] };
}
