// Checks the shipped routes against the body model as it is now, without
// regenerating them: every route's known sequence must still go, move by
// move, for both climbers, and a calm climber must still get up it without
// slipping. Run after changing src/climb/body.js: node tools/check-routes.mjs
import { makeGymWall, makeCragWall, makeCanyonWall } from '../src/climb/walls.js';
import { ROUTES, NPC_ROUTE } from '../src/climb/routes-def.js';
import { ROUTE_DATA } from '../src/climb/routes-data.js';
import { simulateGrip } from '../src/climb/generate.js';
import { makeDims, contactsFor, settlePose, tryMove } from '../src/climb/body.js';

const walls = { gym: makeGymWall(7), crag: makeCragWall(31), canyon: makeCanyonWall(53) };
let failed = false;
const stats = { tilt: 0, n: 0, lean: [0, 0, 0, 0], lowHand: 0 };
for (const def of [...ROUTES, NPC_ROUTE]) {
  const route = def === NPC_ROUTE ? ROUTE_DATA.npc : ROUTE_DATA.routes[def.id];
  const wall = walls[def.loc];
  const notes = [];
  for (const scale of [1.0, 1.06]) {
    const dims = makeDims(scale);
    const assign = { ...route.start };
    let pose = settlePose(dims, wall, contactsFor(dims, assign, route.holds), { x: route.holds[route.start.LF].x + 0.2, y: 0.9, th: 0 });
    if (!pose.ok) notes.push(`${scale}: start not feasible`);
    route.beta.forEach(([limb, hid], i) => {
      const r = tryMove(dims, wall, route.holds, assign, limb, hid, pose);
      if (!r.ok) { notes.push(`${scale}: move ${i} ${limb}->${hid} ${r.reason}`); assign[limb] = hid; pose = r.pose || pose; return; }
      assign[limb] = hid; pose = r.pose;
      stats.n++; stats.tilt = Math.max(stats.tilt, Math.abs(pose.th));
      [0.3, 0.45, 0.6, 0.8].forEach((v, k) => { if (Math.abs(pose.th) > v) stats.lean[k]++; });
      for (const l of ['LH', 'RH']) if (route.holds[assign[l]].y - pose.y < 0.2 * scale) stats.lowHand++;
    });
    const sim = simulateGrip(route, wall, scale, def.pump || 1);
    if (!sim.ok) notes.push(`${scale}: grip ${sim.reason}`);
  }
  if (notes.length) failed = true;
  console.log(`${def.id.padEnd(4)} ${notes.length ? 'FAILED ' + notes.join('; ') : 'ok'}`);
}
console.log(`steepest lean ${stats.tilt.toFixed(2)} rad over ${stats.n} moves; leaning past 0.3/0.45/0.6/0.8 rad: ${stats.lean.join('/')}; hands at hip height or lower: ${stats.lowHand}`);
if (failed) process.exit(1);
