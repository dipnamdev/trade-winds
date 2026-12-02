// Checks every sea lane in a chapter against Natural Earth land: reports
// sample points that fall on land (other than near the two end points).
import { readFileSync } from 'node:fs';
import { geoContains, geoInterpolate, geoDistance } from 'd3-geo';
import { feature } from 'topojson-client';
import ts from 'typescript';

const topo = JSON.parse(readFileSync('node_modules/world-atlas/land-50m.json', 'utf8'));
const land = feature(topo, topo.objects.land);
const src = ts.transpileModule(readFileSync('src/data/jade.ts', 'utf8'), { compilerOptions: { module: 99 } }).outputText;
const { JADE } = await import('data:text/javascript,' + encodeURIComponent(src));
const site = Object.fromEntries(JADE.sites.map(s => [s.id, s]));
const good = Object.fromEntries(JADE.goods.map(g => [g.id, g]));
const R = 6371;
let bad = 0;
for (const s of JADE.sites) console.log(`site ${s.id.padEnd(9)} on land: ${geoContains(land, s.at)}`);
for (const t of JADE.trades) {
  const pts = [site[good[t.good].from].at, ...t.via, site[t.to].at];
  const a = pts[0], z = pts[pts.length - 1];
  for (let i = 0; i < pts.length - 1; i++) {
    if (t.portage && i >= t.portage[0] && i < t.portage[1]) continue;
    const f = geoInterpolate(pts[i], pts[i + 1]);
    for (let k = 0; k <= 40; k++) {
      const p = f(k / 40);
      const nearEnd = Math.min(geoDistance(p, a), geoDistance(p, z)) * R < 160;
      if (!nearEnd && geoContains(land, p)) { console.log(`  ${t.id} seg ${i} crosses land at ${p.map(v => v.toFixed(2))}`); bad++; break; }
    }
  }
  for (const v of t.via) if (geoContains(land, v)) { console.log(`  ${t.id} waypoint on land: ${v}`); bad++; }
}
console.log(bad ? `${bad} problems` : 'all sea lanes clear');
