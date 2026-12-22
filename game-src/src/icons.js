// All icons, drawn on a 24x24 grid. Solid shapes use fill, line shapes use stroke (set per icon).
const L = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const F = d => `<svg viewBox="0 0 24 24" fill="currentColor">${d}</svg>`;
export const ICON = {
  fire: F('<path d="M8.6 17.2V11c0-3.6 1.5-6.8 3.4-9.2 1.900 2.400 3.400 5.600 3.400 9.200v6.200z"/><path d="M8.600 18.800h6.800V21a1 1 0 0 1-1 1H9.600a1 1 0 0 1-1-1z"/>'),
  aim: L('<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>'),
  reload: L('<path d="M20 12a8 8 0 1 1-2.600-5.900"/><path d="M20.300 2.600v4.600h-4.600"/><path d="M10 9h4l.6 6.500h-4z" fill="currentColor" stroke-width="1"/>'),
  crouch: F('<circle cx="10" cy="5.200" r="2.500"/><path d="M8.300 8.700h4.200l1.400 3.200h4.600v2.200h-6l-.7-1.500-.5 2.700 4.400 1.200c.7.200 1.100.700 1.100 1.400V22h-2.500v-3.100l-5.200-.8L7 22H4.200l2.300-5.600z"/>'),
  stand: F('<circle cx="12" cy="4" r="2.500"/><path d="M9.200 7.300h5.600l.6 7h-1.700L13.300 22h-2.600l-.4-7.700H8.600z"/>'),
  nade: F('<path d="M12 9c3.500 0 6 2.700 6 6.300S15.500 22 12 22s-6-3.100-6-6.700S8.500 9 12 9z"/><path d="M10 5h4.500l4.300 3.300-1.300 1.800-4-2.700H10z"/><path d="M6.800 2.600a2.700 2.700 0 1 0 .01 0zm0 1.700a1 1 0 1 1-.01 0z" fill-rule="evenodd"/>'),
  pause: F('<rect x="6" y="4.500" width="4.200" height="15" rx=".8"/><rect x="13.800" y="4.500" width="4.200" height="15" rx=".8"/>'),
  follow: L('<path d="M5 13l7-7 7 7M5 20l7-7 7 7"/>'),
  hold: L('<path d="M12 3l7.500 2.600v5.800c0 4.600-3 7.900-7.500 9.600-4.500-1.700-7.500-5-7.500-9.600V5.600z"/>'),
  move: F('<path d="M5 2.500h2.200V22H5z"/><path d="M8.300 3.500h11.200L16.600 8l2.900 4.500H8.300z"/>'),
  revive: F('<path d="M9.300 3h5.400v6.300H21v5.400h-6.300V21H9.300v-6.300H3V9.300h6.300z"/>'),
  msl: F('<path d="M12 1.500c1.500 1.600 2.200 3.500 2.200 5.500v3.300l3.300 3v2.200l-3.300-1v3.300l2.300 2v2l-3.300-.8h-2.400l-3.300.8v-2l2.300-2v-3.300l-3.300 1v-2.200l3.300-3V7c0-2 .7-3.900 2.200-5.500z"/>'),
  flr: L('<path d="M12 2.500v5M12 16.500v5M2.500 12h5M16.500 12h5M5.300 5.300l3.200 3.200M15.500 15.500l3.200 3.200M18.700 5.300l-3.200 3.200M8.500 15.500l-3.200 3.200"/>'),
  gun: F('<path d="M3 10.300h12V8.800h2.200v1.500H22v3.400h-4.800v1.500H15v-1.500H3z"/><path d="M3 5.500h8v2.200H3zM3 16.300h8v2.200H3z"/>'),
  cam: L('<path d="M3 8h4l1.700-2.800h6.600L17 8h4v11H3z"/><circle cx="12" cy="13" r="3.300"/>'),
  tgt: L('<path d="M4 8.500V4h4.500M15.500 4H20v4.500M20 15.500V20h-4.500M8.500 20H4v-4.500"/><path d="M12 9l3 3-3 3-3-3z" fill="currentColor"/>'),
  level: L('<path d="M2.500 12h5.500l2 3h4l2-3h5.500"/><path d="M12 5v3"/>'),
  back: L('<path d="M15 4l-8 8 8 8"/>'),
  soldier: '<svg viewBox="0 0 14 30" fill="currentColor"><path d="M4 5.200C4 3 5.200 1.600 7 1.600S10 3 10 5.200zM5 5.800h4v1.600a2 2 0 0 1-4 0zM3.200 9.800h7.600l.9 5.800-1.700.3v2.800L10.500 29H7.900L7 20.500 6.100 29H3.500L4 18.700v-2.800l-1.700-.3z"/><path d="M1 14.300l11.600-3.200.4 1.400L1.400 15.700z"/></svg>',
  jet: '<svg viewBox="0 0 30 34" fill="currentColor"><path d="M15 1c1.200 2.300 1.700 5 1.800 8.500L28 19.500v3l-10.900-2.700-.3 6 4.200 3.700V32L15 30.500 9 32v-2.500l4.200-3.700-.3-6L2 22.500v-3L13.200 9.500C13.300 6 13.800 3.300 15 1z"/></svg>',
};
