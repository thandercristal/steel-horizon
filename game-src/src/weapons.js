// Guns and classes. The models you hold are in viewguns.js.

// rof: seconds between shots. ads/hip: spread in radians aimed / from the hip. kick: recoil. fov: view when aiming. grow: how much a soldier's body counts as bigger per metre with aim help
export const GUNS = {
  rifle: { name: 'Rifle', mag: 30, res: 600, rof: 0.092, dmg: 34, ads: 0.0016, hip: 0.018, kick: 1, fov: 30, reload: 2.5, move: 1, vol: 1, pitch: 1 },
  carbine: { name: 'Carbine', mag: 30, res: 540, rof: 0.08, dmg: 28, ads: 0.0024, hip: 0.013, kick: 0.75, fov: 38, reload: 2.3, move: 1.06, vol: 0.85, pitch: 1.2 },
  mg: { name: 'Machine gun', mag: 100, res: 1000, rof: 0.075, dmg: 32, ads: 0.004, hip: 0.03, kick: 0.95, fov: 38, reload: 4.6, move: 0.84, vol: 1.1, pitch: 0.82, brace: true },
  dmr: { name: 'Marksman rifle', mag: 10, res: 150, rof: 0.4, dmg: 78, ads: 0.0003, hip: 0.035, kick: 3.6, fov: 12.5, reload: 2.7, move: 0.95, vol: 1.3, pitch: 0.7, scope: true },
  pistol: { name: 'Pistol', mag: 12, res: 120, rof: 0.17, dmg: 30, ads: 0.004, hip: 0.012, kick: 1.3, fov: 50, reload: 1.7, move: 1.08, vol: 0.6, pitch: 1.5 },
  launcher: { name: 'Rocket launcher', mag: 1, res: 6, rof: 0.6, dmg: 0, ads: 0.002, hip: 0.012, kick: 3, fov: 42, reload: 3.2, move: 0.86, vol: 1, pitch: 1, rocket: true },
};
export const CLASSES = {
  rifleman: { name: 'Rifleman', icon: 'fire', guns: ['rifle', 'pistol'], nades: 3 },
  gunner: { name: 'Gunner', icon: 'mg', guns: ['mg', 'pistol'], nades: 1 },
  medic: { name: 'Medic', icon: 'revive', guns: ['carbine', 'pistol'], nades: 3, smoke: true },
  marksman: { name: 'Marksman', icon: 'aim', guns: ['dmr', 'pistol'], nades: 1 },
  rocketeer: { name: 'Rocketeer', icon: 'msl', guns: ['carbine', 'launcher'], nades: 1 },
};
// how the AI uses its gun. err: aim error, burst/gap: length and pause of bursts, supp: how much near misses scare
export const ROLES = {
  rifleman: { mag: 30, reload: 2.6, err: 1, dmg: 1, burst: 1, gap: 1, supp: 0.14 },
  gunner: { mag: 100, reload: 5, err: 1.35, dmg: 0.85, burst: 2.6, gap: 0.6, supp: 0.24 },
  medic: { mag: 30, reload: 2.3, err: 1.1, dmg: 0.85, burst: 1, gap: 1.1, supp: 0.12 },
  marksman: { mag: 10, reload: 3, err: 0.45, dmg: 2, burst: 0, gap: 3.4, supp: 0.2 },
  rocketeer: { mag: 30, reload: 2.3, err: 1.15, dmg: 0.85, burst: 1, gap: 1.1, supp: 0.14 },
};
export const SQUAD_ROLES = [['rifleman', 'gunner', 'medic', 'rifleman'], ['rifleman', 'gunner', 'marksman', 'rifleman'], ['rifleman', 'medic', 'rocketeer', 'gunner']];

