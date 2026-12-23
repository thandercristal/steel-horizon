// Israeli markings: the air force roundel (blue star on a white disc) and the white V that the army paints on its vehicles.
import * as THREE from 'three';
const PI = Math.PI, BLUE = 0x1c4fb4, WHITE = 0xf0f0ec;
// ax: the way it faces ('x', 'y' or 'z'), s: +1 or -1 along it. t: how thick it stands out
export function roundel(x, y, z, ax, s, r, t = 0.012) {
  const L = [], put = (g, c) => { if (ax === 'x') g.rotateY(PI / 2); else if (ax === 'y') g.rotateX(PI / 2); g.translate(x, y, z); L.push({ geo: g, color: c }); }, disc = new THREE.CylinderGeometry(r, r, t, 24); disc.rotateX(PI / 2); put(disc, WHITE);
  for (const up of [1, -1]) for (let i = 0; i < 3; i++) { const a = PI / 2 * up + i / 3 * PI * 2, b = a + PI * 2 / 3, q = r * 0.84, x0 = Math.cos(a) * q, y0 = Math.sin(a) * q, x1 = Math.cos(b) * q, y1 = Math.sin(b) * q, g = new THREE.BoxGeometry(Math.hypot(x1 - x0, y1 - y0) + r * 0.08, r * 0.15, t * 1.9); g.rotateZ(Math.atan2(y1 - y0, x1 - x0)); g.translate((x0 + x1) / 2, (y0 + y1) / 2, 0); put(g, BLUE); } void s; return L;
}
// a V on the side of a vehicle. turn: which way it points
export function chevron(x, y, z, r, turn = 0, lean = 0) { return [-1, 1].map(s => { const g = new THREE.BoxGeometry(0.02, r * 1.5, r * 0.32); g.translate(0, r * 0.75, 0); g.rotateX(s * 0.52); g.translate(0, -r * 0.6, 0); g.rotateX(turn); if (lean) g.rotateZ(lean); g.translate(x, y, z); return { geo: g, color: WHITE }; }); }
