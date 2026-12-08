// Route metadata. Hold positions are generated at build time by
// tools/gen-routes.mjs (validated climbable for both climbers) and stored in
// routes-data.js.

export const PALETTE = {
  ochre: '#d6a43e',
  terracotta: '#d47b42',
  coral: '#c9705c',
  mineral: '#6f92bd',
  moss: '#7d8f4c',
  chalk: '#e9e4da',
};

// `dot`: the colour of an outdoor route in the list (indoor routes use their tape)
export const LOCATIONS = [
  { id: 'gym', name: 'The Gym', sub: 'Indoor · morning light' },
  { id: 'crag', name: 'Lakeside', sub: 'Outdoor · granite slab', dot: '#b8ab93' },
  { id: 'canyon', name: 'Red Canyon', sub: 'Outdoor · sandstone at sunset', dot: '#c98f68' },
];

const H = { jug: 0, edge: 0, crimp: 0, sloper: 0, pinch: 0, pocket: 0 };
const mix = (o) => ({ ...H, ...o });

export const ROUTES = [
  {
    id: '1-1', pump: 0.8, loc: 'gym', name: 'First Light', grade: '5.6', color: 'ochre', seed: 1101,
    x: -7.2, top: 5.9, stepMin: 0.32, stepMax: 0.5, lateral: 0.3, wander: 0.25, wanderFreq: 0.7,
    footGap: 1.30, holds: mix({ jug: 1 }), extras: 4, tutorial: true,
  },
  {
    id: '1-2', pump: 1.1, loc: 'gym', name: 'Settle', grade: '5.8', color: 'mineral', seed: 1207,
    x: -3.2, top: 8.1, stepMin: 0.36, stepMax: 0.56, lateral: 0.35, wander: 0.35, wanderFreq: 0.55,
    footGap: 1.35, holds: mix({ jug: 0.55, edge: 0.35, pinch: 0.1 }), extras: 5,
  },
  {
    id: '1-3', pump: 1.3, loc: 'gym', name: 'Quiet Hands', grade: '5.9', color: 'terracotta', seed: 1319,
    x: 0.8, top: 8.3, stepMin: 0.4, stepMax: 0.6, lateral: 0.42, wander: 0.45, wanderFreq: 0.5,
    footGap: 1.40, holds: mix({ jug: 0.25, edge: 0.35, sloper: 0.2, pinch: 0.2 }), extras: 5,
  },
  {
    id: '1-4', pump: 1.4, loc: 'gym', name: 'Small Hours', grade: '5.10a', color: 'coral', seed: 1423,
    x: 4.8, top: 8.4, stepMin: 0.44, stepMax: 0.64, lateral: 0.48, wander: 0.5, wanderFreq: 0.6,
    footGap: 1.45, holds: mix({ jug: 0.12, edge: 0.3, crimp: 0.33, sloper: 0.15, pocket: 0.1 }), extras: 6,
  },
  {
    id: '2-1', pump: 1.1, loc: 'crag', name: 'Lakeside', grade: '5.8', color: 'ochre', seed: 2111,
    x: 0.4, top: 9.6, stepMin: 0.36, stepMax: 0.56, lateral: 0.38, wander: 0.4, wanderFreq: 0.45,
    footGap: 1.35, holds: mix({ jug: 0.45, edge: 0.4, sloper: 0.15 }), extras: 6,
  },
  {
    id: '2-2', pump: 1.3, loc: 'crag', name: 'Long Shadow', grade: '5.9', color: 'ochre', seed: 2203,
    x: 4.4, top: 10.2, stepMin: 0.4, stepMax: 0.6, lateral: 0.45, wander: 0.55, wanderFreq: 0.4,
    footGap: 1.40, holds: mix({ jug: 0.2, edge: 0.35, sloper: 0.3, pinch: 0.15 }), extras: 6,
  },
  {
    id: '2-3', pump: 1.42, loc: 'crag', name: 'Stillwater', grade: '5.10b', color: 'ochre', seed: 2309,
    x: 8.6, top: 10.6, stepMin: 0.44, stepMax: 0.64, lateral: 0.5, wander: 0.6, wanderFreq: 0.5,
    footGap: 1.45, holds: mix({ jug: 0.1, edge: 0.3, crimp: 0.3, sloper: 0.15, pocket: 0.15 }), extras: 7,
  },
  {
    id: '3-1', pump: 0.95, loc: 'canyon', name: 'Warm Stone', grade: '5.7', color: 'ochre', seed: 3107,
    x: 0.7, top: 7.9, stepMin: 0.34, stepMax: 0.52, lateral: 0.32, wander: 0.3, wanderFreq: 0.6,
    footGap: 1.32, holds: mix({ jug: 0.7, edge: 0.3 }), extras: 5,
  },
  {
    id: '3-2', pump: 1.2, loc: 'canyon', name: 'Ember', grade: '5.9', color: 'ochre', seed: 3211,
    x: 4.6, top: 9.4, stepMin: 0.4, stepMax: 0.6, lateral: 0.42, wander: 0.45, wanderFreq: 0.5,
    footGap: 1.40, holds: mix({ jug: 0.25, edge: 0.4, pocket: 0.2, sloper: 0.15 }), extras: 6,
  },
  {
    id: '3-3', pump: 1.35, loc: 'canyon', name: 'Afterglow', grade: '5.10a', color: 'ochre', seed: 3307,
    x: 8.6, top: 10.2, stepMin: 0.42, stepMax: 0.62, lateral: 0.46, wander: 0.5, wanderFreq: 0.45,
    footGap: 1.42, holds: mix({ jug: 0.15, edge: 0.35, crimp: 0.2, pocket: 0.2, sloper: 0.1 }), extras: 6,
  },
  {
    id: '3-4', pump: 1.5, loc: 'canyon', name: 'Last Light', grade: '5.10c', color: 'ochre', seed: 3413,
    x: 12.6, top: 10.8, stepMin: 0.46, stepMax: 0.66, lateral: 0.52, wander: 0.6, wanderFreq: 0.5,
    footGap: 1.48, holds: mix({ jug: 0.08, edge: 0.3, crimp: 0.32, sloper: 0.15, pocket: 0.15 }), extras: 7,
  },
];

// A background route the gym regular climbs up and down on.
export const NPC_ROUTE = {
  id: 'npc', loc: 'gym', name: '', grade: '', color: 'moss', seed: 9101,
  x: 8.7, top: 6.6, stepMin: 0.34, stepMax: 0.5, lateral: 0.3, wander: 0.2, wanderFreq: 0.6,
  footGap: 1.30, holds: mix({ jug: 0.6, edge: 0.4 }), extras: 3,
};

// Grades are the Yosemite scale climbers use: 5.6 is easy, and the higher the
// number after the dot (then the letter, a to d) the harder. A plain word for
// each, for anyone who hasn't met the numbers.
export function gradeLevel(grade) {
  const m = /^5\.(\d+)([a-d]?)$/.exec(grade || '');
  if (!m) return '';
  const n = +m[1] + (m[2] ? 'abcd'.indexOf(m[2]) * 0.25 : 0);
  return n <= 7 ? 'Easy' : n < 10 ? 'Medium' : n <= 10.25 ? 'Hard' : 'Very hard';
}

export const routeById = (id) => ROUTES.find((r) => r.id === id);
// the route after this one, or null after the last
export const nextRoute = (id) => {
  const i = ROUTES.findIndex((r) => r.id === id);
  return ROUTES[i + 1] || null;
};
