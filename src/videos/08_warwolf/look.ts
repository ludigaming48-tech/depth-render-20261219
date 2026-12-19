// Light for "Warwolf": an overcast Scottish day. The golden Tod is avoided on purpose; no street lamps / light shafts / origin point light (OPTS.noStreetFx);
// the sun shadow follows the camera over the whole world. The interiors (war tent, scriptorium) are lit by the same sun (their walls do not cast shadows) plus
// warm point lights placed by the kit, so INTERIOR stays empty.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
export const TOD: [number, Tod][] = Object.entries(SHOT_REAL as Record<string, number>).sort((a, b) => a[1] - b[1]).map(([, t]) => [t, 'day'] as [number, Tod]);
export const INTERIOR = {shots: [] as string[], centre: [200, 0] as [number, number], pool: [200, 0, 1] as [number, number, number],
  lamp: [200, 3.6, 1] as [number, number, number], lampPt: [200, 3.3, 1.4] as [number, number, number], cool: [200, 2.2, 5] as [number, number, number], warm: [200, 2.8, 1.2] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const OPTS = {noStreetFx: true, sunX: [-400, 400] as [number, number], sunZ: [-400, 400] as [number, number]};
