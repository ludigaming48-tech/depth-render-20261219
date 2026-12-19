// Light for "Pasir Basah": everything is bright open-air daylight (valley, quarry, haul, tomb courtyard, beach) or bright lab light. The golden Tod is avoided on purpose
// (it renders the sand road dark purple); no street lamps, no light shafts, no origin point light (OPTS.noStreetFx); the sun shadow follows the camera over the whole world.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
export const TOD: [number, Tod][] = Object.entries(SHOT_REAL as Record<string, number>).sort((a, b) => a[1] - b[1]).map(([, t]) => [t, 'day'] as [number, Tod]);
export const INTERIOR = {shots: [] as string[], centre: [140, 0] as [number, number], pool: [140, 0, 0.4] as [number, number, number],
  lamp: [140, 2.9, 0.3] as [number, number, number], lampPt: [140, 2.7, 0.6] as [number, number, number], cool: [140, 2.2, 3] as [number, number, number], warm: [140, 2.8, 0.8] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const OPTS = {noStreetFx: true, sunX: [-400, 400] as [number, number], sunZ: [-400, 400] as [number, number]};
