// Light + atmosphere for "Level kedalaman laut": the colour of the sea changes CONTINUOUSLY with the cup's depth (ATMOS(f) per frame): turquoise surface -> L1 cyan -> L2 blue -> L3 near-black navy -> L4 plum -> L5 teal-black,
// the sun fades out with depth (the cup's own lamp becomes the key light), deck shots are bright air, the cabins and the foam interior are warm rooms. The Tod machinery is unused (V5 forces 'day'); no street fx.
import type {Tod, Atmos} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
import {zoneAt, shotAt} from './stage';
export const TOD: [number, Tod][] = Object.entries(SHOT_REAL as Record<string, number>).sort((a, b) => a[1] - b[1]).map(([, t]) => [t, 'day'] as [number, Tod]);
export const INTERIOR = {shots: [] as string[], centre: [200, 0] as [number, number], pool: [200, 0, 1] as [number, number, number],
  lamp: [200, 3.6, 1] as [number, number, number], lampPt: [200, 3.3, 1.4] as [number, number, number], cool: [200, 2.2, 5] as [number, number, number], warm: [200, 2.8, 1.2] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const OPTS = {noStreetFx: true, sunX: [-400, 400] as [number, number], sunZ: [-400, 400] as [number, number]};
// depth (real m) -> palette. bg / fog colour, fog near / far (m), multipliers of sun / sky / ambient / rim, light + character tints
type Pal = {d: number; bg: string; near: number; far: number; sun: number; sky: number; amb: number; rim: number; tint: string; sunC: string; skyC: string; gndC: string};
const PAL: Pal[] = [
  {d: 0, bg: '#27b5c7', near: 18, far: 140, sun: 1.0, sky: 1.15, amb: 1.0, rim: 1.0, tint: '#f6ffff', sunC: '#fff6e0', skyC: '#bff4ff', gndC: '#1f8fa0'},
  {d: 200, bg: '#1c8fb5', near: 14, far: 105, sun: 0.7, sky: 1.0, amb: 0.95, rim: 0.9, tint: '#e6f7ff', sunC: '#bfe9ff', skyC: '#7fd0f0', gndC: '#14688a'},
  {d: 1000, bg: '#1b4f8a', near: 10, far: 84, sun: 0.22, sky: 0.9, amb: 1.05, rim: 0.7, tint: '#d2e4ff', sunC: '#7fb0ff', skyC: '#4f86d8', gndC: '#102a55'},
  {d: 2000, bg: '#0f1d3a', near: 8, far: 62, sun: 0.04, sky: 0.9, amb: 1.15, rim: 0.55, tint: '#bccdf2', sunC: '#6f90e0', skyC: '#3a5aa8', gndC: '#0a1430'},
  {d: 4000, bg: '#241638', near: 8, far: 60, sun: 0.0, sky: 0.95, amb: 1.2, rim: 0.5, tint: '#d2c3ec', sunC: '#8f70c8', skyC: '#5a3f9a', gndC: '#180e2a'},
  {d: 5200, bg: '#241638', near: 8, far: 60, sun: 0.0, sky: 0.95, amb: 1.2, rim: 0.5, tint: '#d2c3ec', sunC: '#8f70c8', skyC: '#5a3f9a', gndC: '#180e2a'},
  {d: 6500, bg: '#0b2b33', near: 9, far: 66, sun: 0.0, sky: 0.98, amb: 1.2, rim: 0.55, tint: '#bfe3e6', sunC: '#5fb8c0', skyC: '#3a8a94', gndC: '#082026'},
  {d: 10935, bg: '#0b2b33', near: 9, far: 68, sun: 0.0, sky: 1.0, amb: 1.2, rim: 0.55, tint: '#bfe3e6', sunC: '#5fb8c0', skyC: '#3a8a94', gndC: '#082026'},
];
const mixC = (a: string, b: string, k: number) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16), ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k);
  return '#' + ((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0'); };
export function ATMOS(f: number): Atmos {
  const ts = f / 30, z = zoneAt(ts);
  if (z.z === 'air') return {bg: '#8ecdf2', fog: {color: '#bfe3f2', near: 60, far: 300}, tint: '#fffdf9'};
  if (z.z === 'cabin' || z.z === 'foam' || z.z === 'ctrl') return {bg: '#0a141c', fog: {color: '#0a141c', near: 40, far: 120}, sun: 0.2, sky: 0.95, amb: 1.25, rim: 0.4, ambCol: '#ffe8c8', skyCol: '#ffe2b8', groundCol: '#6a5038', sunCol: '#ffe0b0', tint: '#fff6ea'};
  let i = 0; while (i + 1 < PAL.length - 1 && PAL[i + 1].d <= z.d) i++;
  const a = PAL[i], b = PAL[i + 1], k = Math.min(1, Math.max(0, (z.d - a.d) / (b.d - a.d))), m = (x: number, y: number) => x + (y - x) * k;
  const bg = mixC(a.bg, b.bg, k), g = shotAt(f).name === 'g' ? 1.9 : 1;   // the Titanic shot: a longer view so the wreck can be seen
  return {bg, fog: {color: bg, near: m(a.near, b.near) * g, far: m(a.far, b.far) * g}, sun: m(a.sun, b.sun), sky: m(a.sky, b.sky), amb: m(a.amb, b.amb), rim: m(a.rim, b.rim), tint: mixC(a.tint, b.tint, k),
    sunCol: mixC(a.sunC, b.sunC, k), skyCol: mixC(a.skyC, b.skyC, k), groundCol: mixC(a.gndC, b.gndC, k), ambCol: mixC(a.skyC, b.skyC, k)};
}
