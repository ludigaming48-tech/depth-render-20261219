// Light for "Lampu lalu lintas": day by default; shot d is an interior (warm practical light); f2 is a blue NIGHT (lamp glow); dusk (golden) for h, i, j and the last shot.
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {SHOT_REAL} from './timeline';
const GOLD = ['h', 'i', 'j', 'o'], ROOM = ['d'];
export const TOD: [number, Tod][] = Object.entries(SHOT_REAL as Record<string, number>).sort((a, b) => a[1] - b[1]).map(([n, t]) => [t, ROOM.includes(n) ? 'workshop' : GOLD.includes(n) ? 'golden' : 'day'] as [number, Tod]);
export const INTERIOR = {shots: ROOM, centre: [160, 0] as [number, number], pool: [160, 0, 0.4] as [number, number, number],
  lamp: [160, 2.9, 0.3] as [number, number, number], lampPt: [160, 2.7, 0.6] as [number, number, number], cool: [160, 2.2, 3] as [number, number, number], warm: [160, 2.8, 0.8] as [number, number, number]};
export const MOOD = (f: number) => (shotAt(f).name === 'f2' ? 0.9 : 0);
