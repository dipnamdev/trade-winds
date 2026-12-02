import { geoMercator, geoPath, geoGraticule10, type GeoProjection } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import landTopo from 'world-atlas/land-50m.json';
import type { Chapter, LonLat } from './data/types';

export const MAP_W = 1400;
export const MAP_H = 1080;

export interface ChapterMap {
  project: (p: LonLat) => [number, number];
  landPath: string;
  graticulePath: string;
}

const land = (() => {
  const topo = landTopo as unknown as Topology<{ land: GeometryCollection }>;
  return feature(topo, topo.objects.land);
})();

export function buildMap(ch: Chapter): ChapterMap {
  const [lon0, lon1] = ch.bounds.lon;
  const [lat0, lat1] = ch.bounds.lat;
  const proj: GeoProjection = geoMercator().fitExtent(
    [[20, 120], [MAP_W - 20, MAP_H - 20]], // top band reserved for the HUD
    { type: 'MultiPoint', coordinates: [[lon0, lat0], [lon1, lat1]] },
  );
  proj.clipExtent([[-40, -40], [MAP_W + 40, MAP_H + 40]]);
  const path = geoPath(proj);
  return {
    project: (p) => proj(p) as [number, number],
    landPath: path(land) ?? '',
    graticulePath: path(geoGraticule10()) ?? '',
  };
}

/** Smooth path through points (Catmull-Rom converted to cubic Béziers). */
export function smoothPath(pts: [number, number][], tension = 0.5): string {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const t = tension / 3;
    const c1 = [p1[0] + (p2[0] - p0[0]) * t, p1[1] + (p2[1] - p0[1]) * t];
    const c2 = [p2[0] - (p3[0] - p1[0]) * t, p2[1] - (p3[1] - p1[1]) * t];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

export type Season = 'NE' | 'SW';

/** Does the monsoon of this season push a ship from a to b? */
export function fairWind(a: LonLat, b: LonLat, season: Season): boolean {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  // NE monsoon blows toward the south-west, SW monsoon toward the north-east.
  const w = season === 'NE' ? [-Math.SQRT1_2, -Math.SQRT1_2] : [Math.SQRT1_2, Math.SQRT1_2];
  return (dx * w[0] + dy * w[1]) / len > 0.2;
}
