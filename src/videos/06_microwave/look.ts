// Light for "Oven microwave": the street shots (b1, b2) are daylight, the Radarange delivery (i) is golden hour, every other shot is an interior (warm practical light).
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {SHOT_REAL} from './timeline';
const GOLD = ['i'], ROOM = ['a', 'c', 'd', 'e', 'f', 'g', 'h', 'j', 'k', 'l', 'm'];
export const TOD: [number, Tod][] = Object.entries(SHOT_REAL as Record<string, number>).sort((a, b) => a[1] - b[1]).map(([n, t]) => [t, ROOM.includes(n) ? 'workshop' : GOLD.includes(n) ? 'golden' : 'day'] as [number, Tod]);
export const INTERIOR = {shots: ROOM, centre: [160, 0] as [number, number], pool: [160, 0, 0.4] as [number, number, number],
  lamp: [160, 2.9, 0.3] as [number, number, number], lampPt: [160, 2.7, 0.6] as [number, number, number], cool: [160, 2.2, 3] as [number, number, number], warm: [160, 2.8, 0.8] as [number, number, number]};
export const MOOD = (_f: number) => 0;
void shotAt;
