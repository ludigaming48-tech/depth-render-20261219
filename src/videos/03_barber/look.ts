// Light for "Tiang barber v4": interiors (barber room, guild hall) are warm practical-lit; the final street is golden hour.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
export const ROOM_SHOTS = ['a1', 'a2', 'b1', 'b2', 'b3', 'b4', 'c1', 'c2', 'c3', 'c5', 'c6', 'd1', 'd2', 'd3', 'd4', 'f1', 'f2', 'f3', 'g1', 'g4'];
const kind = (n: string): Tod => ROOM_SHOTS.includes(n) ? 'workshop' : n.startsWith('i') ? 'golden' : 'day';
export const TOD: [number, Tod][] = Object.entries(SHOT_REAL as Record<string, number>).sort((a, b) => a[1] - b[1]).map(([n, t]) => [t, kind(n)] as [number, Tod]);
export const INTERIOR = {shots: ROOM_SHOTS, centre: [160, 0] as [number, number], pool: [160, 0, 0.4] as [number, number, number],
  lamp: [160, 2.9, 0.3] as [number, number, number], lampPt: [160, 2.7, 0.6] as [number, number, number], cool: [160, 2.2, 3] as [number, number, number], warm: [160, 2.8, 0.8] as [number, number, number]};
export const MOOD = (_f: number) => 0;
