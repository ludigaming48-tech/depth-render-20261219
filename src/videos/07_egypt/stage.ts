// Staging for "Pasir Basah" v1: Djehutihotep's colossus (Egypt, c. 1900 BC) and the 2014 Amsterdam sand experiment - 15 shots, 7 places
// (hook at the colossus, Nile valley, quarry, haul line, tomb mural, physics lab, inside the sand, beach). Every action is timed to a narration word;
// walks <= 1.1 m/s; the props act out the story (water jar and stream, dry-sand wall growing at the sledge, wet strip, gauge needle, bar chart, sandcastle).
import {TOTAL, shotAt, T, SHOT_REAL, ease, cl, pop, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {QUARRY_C, TOMB_C, LAB_C, GRAIN_C, BEACH_C, type DThings, type Item} from '../../engine/kits/desert/desertGeom';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; desert: DThings};
const lin = (a: number, b: number, t: number) => a + (b - a) * cl(t);
/** x of the sledge's front hitch for a sledge centre x */
export const HITCH = (sx: number) => sx + 2.4;
/** world helpers per zone */
export const Q = (x: number, y: number, z: number): V3 => [QUARRY_C[0] + x, y, QUARRY_C[1] + z];
export const TB = (x: number, y: number, z: number): V3 => [TOMB_C[0] + x, y, TOMB_C[1] + z];
export const LB = (x: number, y: number, z: number): V3 => [LAB_C[0] + x, y, LAB_C[1] + z];
export const GR = (x: number, y: number, z: number): V3 => [GRAIN_C[0] + x, y, GRAIN_C[1] + z];
export const BC = (x: number, y: number, z: number): V3 => [BEACH_C[0] + x, y, BEACH_C[1] + z];
/** the hook pourer stands 1.3 m in front of the sledge's nose */
export const HOOK_P: V3 = [3.7, 0, 0.2];
export const HOOK_G: V3 = [HOOK_P[0] + 0.45, 0.98, HOOK_P[2] - 0.35];
/** haul line: sledge centre x per shot (a function of the local second); the crew keeps its place relative to the sledge */
export const SXAT = (shot: string, sec: number): number => {
  const ws = (w: string, n = 1) => T(shot, w, n) - SHOT_REAL[shot];
  switch (shot) {
    case 'a': return 0;
    case 'b': return -4 + 0.5 * sec;
    case 'd': return 0 + 0.1 * sec;
    case 'e': return 1.0 + 0.4 * sec;
    case 'f': return 0;
    case 'g': return 1.0 * Math.max(0, sec - 0.9);
    case 'm': return 1.0 * Math.max(0, sec - ws('menumpuk') + 0.9);
  }
  return 0;
};
/** the pourer's x in the haul scenes: inside the rope V, 2.6 m ahead of the hitch (grows with the walk in g) */
export const CREW_END = 11.8;   // x of the last rope hand, from the hitch, for a crew of ten
export const PXAT = (shot: string, sec: number): number => HITCH(SXAT(shot, sec)) + (shot === 'g' ? CREW_END + 1.4 + 0.9 * Math.min(sec, 1.0) : CREW_END + 2.4);
const PULLERS = ['puller', 'puller2', 'puller3'] as const;
type CrewOpt = {n: number; act: (i: number, side: number) => {act: any; expr: any}; pace?: number; view?: 'front' | 'side' | 'back'; sweat?: boolean; walk?: boolean; sag?: number; xs?: number};
/** two files of pullers either side of the rope V; returns the people, the two ropes and the x of the last hand */
function crew(lf: number, sx: number, o: CrewOpt) {
  const P: PersonP[] = [], hitch = HITCH(sx), rows = Math.ceil(o.n / 2), xEnd = hitch + 5.6 + (rows - 1) * 1.45 + 0.4, ropes: {a: V3; b: V3; sag?: number}[] = [];
  for (const side of [1, -1]) ropes.push({a: [hitch - 0.1, 0.8, side * 0.3], b: [xEnd, 1.0, side * 1.3], sag: o.sag ?? 0.08});
  for (let i = 0; i < o.n; i++) {
    const side = i % 2 === 0 ? 1 : -1, row = Math.floor(i / 2), x = hitch + 5.6 + row * 1.45 + (side < 0 ? 0.35 : 0), z = side * (1.5 + 0.06 * ((i * 7) % 3));
    const t = cl((x + 0.15 - (hitch - 0.1)) / (xEnd - (hitch - 0.1))), g: V3 = [x + 0.15, 0.8 + 0.2 * t, side * (0.3 + 1.0 * t)];
    const a = o.act(i, side);
    P.push({who: PULLERS[(row + 2 * (i % 2)) % 3], p: [x, 0, z], ...seq(lf, [[0, a.act, a.expr]]), dir: 1, pace: o.walk ? (o.pace ?? 1) : undefined, sweat: o.sweat, view: o.view, grab: {p: g}, bg: i > 5});
  }
  return {P, ropes, xEnd};
}
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, sec = lf / 30, P: PersonP[] = [], I: Item[] = [];
  const D: DThings = {sky: 'egypt'}, TH: Things = {};
  const ws = (word: string, n = 1) => T(s.name, word, n) - SHOT_REAL[s.name], w = (word: string, n = 1) => Math.round(ws(word, n) * 30);
  const clock = 10 + f / 30 / 120;
  const puddle = (x: number, z: number, r: number) => ({x0: x - r, x1: x + r, z, w: 2 * r});
  switch (s.name) {
    // ---------- 1 hook: the man pours water on the sand, right in front of the 58-tonne statue ----------
    case 'a': { const pr = ease((sec - ws('menuang')) / 0.5), G = HOOK_G, pz = HOOK_P[2];
      D.haul = {x: 0, pile: 0, dust: 0};
      D.wet = [puddle(G[0] + 0.14, G[2], 0.1 + 0.32 * cl((sec - ws('menuang')) / 2.5))];
      D.pour = {from: [G[0] + 0.1, G[1] - 0.12, G[2]], to: [G[0] + 0.14, 0.02, G[2]], on: pr};
      I.push({k: 'jar', p: G, t: pr * 1.1});
      P.push({who: 'pourer', p: HOOK_P, ...seq(lf, [[0, 'lever', 'proud']]), eff: 0.25 + 0.35 * pr, grab: {p: G}});
      P.push({who: 'waterboy', p: [3.2, 0, pz + 0.95], ...seq(lf, [[0, 'peek', 'neutral'], [w('patung') - 4, 'cheer', 'surprised']]), dir: -1});
      P.push({who: 'overseer', p: [2.8, 0, pz - 1.5], ...seq(lf, [[0, 'cross', 'proud']]), dir: -1});
      break; }
    // ---------- 2 Nile valley: the long caravan far away ----------
    case 'b': { const sx = SXAT('b', sec); D.haul = {x: sx, pile: 0.1, dust: 0.3};
      const c = crew(lf, sx, {n: 16, act: () => ({act: 'pull', expr: 'tired'}), walk: true, pace: 0.5, sweat: true}); P.push(...c.P); D.haul.ropes = c.ropes;
      P.push({who: 'overseer', p: [HITCH(sx) + 6, 0, -3.2], ...seq(lf, [[0, 'walk', 'neutral']]), pace: 0.5, dir: 1, bg: true});
      break; }
    // ---------- 3 the quarry: the governor orders the colossus ----------
    case 'c': { D.quarryStatue = true; const st = (ws('patung') + 0.15) * 30;
      D.chips = {p: Q(1.1, 1.5, 0.5), t: (sec % 0.9) - 0.0};
      I.push({k: 'chisel', hold: {who: 'puller3', h: 'L'}, ry: -1.2, rz: 0.2});
      P.push({who: 'noble', p: Q(-1.3, 0, 3.1), ...seq(lf, [[0, 'present', 'proud'], [Math.round(st), 'point', 'smug']]), gaze: Q(0, 3.0, 0.2), pointUp: sec > ws('patung')});
      P.push({who: 'overseer', p: Q(1.4, 0, 3.0), ...seq(lf, [[0, 'cross', 'neutral'], [w('hampir') - 3, 'point', 'proud']]), dir: -1});
      P.push({who: 'puller3', p: Q(1.75, 0, 0.5), ...seq(lf, [[0, 'install', 'tired']]), dir: -1, view: 'side', sweat: true});
      P.push({who: 'puller2', p: Q(-2.1, 0, 1.6), ...seq(lf, [[0, 'bounce', 'neutral']]), dir: 1, view: 'side', bg: true});
      break; }
    // ---------- 4 the haul: ten men lean into the ropes, the sledge barely moves ----------
    case 'd': { const sx = SXAT('d', sec), pile = 0.15 + 0.2 * cl(sec / 5);
      D.haul = {x: sx, pile, dust: 0.5};
      const c = crew(lf, sx, {n: 10, act: (i) => ({act: 'brace', expr: ['tired', 'angry', 'worried', 'sad'][i % 4]}), view: 'front', sweat: true, sag: 0.04}); P.push(...c.P); D.haul.ropes = c.ropes;
      P.push({who: 'overseer', p: [HITCH(sx) + 2.5, 0, -3.1], ...seq(lf, [[0, 'point', 'angry']]), dir: 1, view: 'front'});
      break; }
    // ---------- 5 the tomb mural, then the real crew of sixteen ----------
    case 'e': { const sx = SXAT('e', sec); D.haul = {x: sx, pile: 0.2, dust: 0.4};
      const c = crew(lf, sx, {n: 16, act: (i) => ({act: 'pull', expr: ['tired', 'neutral', 'angry', 'worried'][i % 4]}), walk: true, pace: 0.4, sweat: true, sag: 0.05}); P.push(...c.P); D.haul.ropes = c.ropes;
      P.push({who: 'overseer', p: [HITCH(sx) + 7, 0, -3.1], ...seq(lf, [[0, 'walk', 'angry']]), pace: 0.4, dir: 1, bg: true});
      break; }
    // ---------- 6 dry sand piles up in front of the sledge like a wall ----------
    case 'f': { const pile = ease((sec - ws('menumpuk')) / 1.8), slip = pile > 0.5 ? 1 : 0, c0 = ws('tembok');
      D.haul = {x: 0, pile: 0.1 + 0.9 * pile, dust: 0.7 * pile, slip};
      const c = crew(lf, 0, {n: 10, act: (i) => ({act: sec > c0 && i > 5 ? 'tired' : 'brace', expr: sec > c0 ? 'sad' : ['angry', 'tired', 'worried'][i % 3]}), view: 'front', sweat: true, sag: 0.04}); P.push(...c.P); D.haul.ropes = c.ropes;
      P.push({who: 'overseer', p: [HITCH(0) + 2.5, 0, -3.1], ...seq(lf, [[0, 'point', 'angry'], [Math.round(c0 * 30), 'argue', 'angry']]), dir: 1, view: 'front'});
      break; }
    // ---------- 7 one man walks ahead and pours: the wet strip grows, the wall melts, the sledge glides ----------
    case 'g': { const sx = SXAT('g', sec), px = PXAT('g', sec), G: V3 = [px + 0.5, 0.85, 0.05], mp = ws('menuang'), on = ease((sec - mp) / 0.4), moving = sec > 0.9;
      D.haul = {x: sx, pile: 1 - ease((sec - mp - 0.1) / 1.3), dust: 0.2};
      D.wet = [{x0: HITCH(0) + 0.5, x1: px - 0.1, z: 0, w: 1.5 * ease((sec - ws('menuang') + 0.3) / 0.6)}];
      D.pour = {from: [G[0] + 0.1, G[1] - 0.12, G[2]], to: [G[0] + 0.25, 0.02, G[2]], on};
      I.push({k: 'jar', p: G, t: on * 1.1});
      const c = crew(lf, sx, {n: 10, act: () => ({act: moving ? 'pull' : 'brace', expr: moving ? 'happy' : 'tired'}), walk: moving, pace: 0.9, view: moving ? undefined : 'front', sag: moving ? 0.08 : 0.05}); P.push(...c.P); D.haul.ropes = c.ropes;
      P.push({who: 'pourer', p: [px, 0, 0], ...seq(lf, [[0, 'walk', 'proud'], [Math.round(mp * 30), 'lever', 'proud']]), pace: 0.9, dir: 1, eff: 0.5 * on, grab: sec > mp ? {p: G} : undefined});
      P.push({who: 'waterboy', p: [px - 1.2, 0, -0.1], ...seq(lf, [[0, 'walk', 'happy']]), pace: 0.9, dir: 1});
      break; }
    // ---------- 8 the tomb: experts say it was only a ritual ----------
    case 'h': { const r0 = ws('ritual');
      for (const [i, x, z] of [[0, -0.6, 1.5], [1, 1.3, 1.0], [2, 3.2, 1.6]] as [number, number, number][])
        P.push({who: 'archaeo', p: TB(x, 0, z), ...seq(lf, [[0, i === 1 ? 'think' : 'cross', 'neutral'], [Math.round((r0 + i * 0.12) * 30) - 4, 'shrug', 'smug']]), dir: i === 2 ? -1 : 1, view: 'front', gaze: 'cam'});
      I.push({k: 'brush', hold: {who: 'archaeo', h: 'R'}, rz: 0.3});
      break; }
    // ---------- 9 the lab: the Amsterdam physicists ----------
    case 'i': { D.sky = 'plain'; D.lab = {gauge: 0.05, sx: -0.7, wet: 0, pile: 0, chart: 0, motor: 0};
      P.push({who: 'drsci', p: LB(-0.2, 0, 1.0), ...seq(lf, [[0, 'idle', 'proud'], [w('Universitas') - 4, 'present', 'proud']]), dir: 1, view: 'front', gaze: 'cam'});
      P.push({who: 'prof', p: LB(-2.7, 0, 1.4), ...seq(lf, [[0, 'nod', 'neutral'], [w('mengujinya') - 4, 'point', 'proud']]), dir: 1, view: 'front'});
      break; }
    // ---------- 10 a mini sledge on a tray of sand, pulled by a string ----------
    case 'j': { D.sky = 'plain'; const g = cl(sec / 3.2);
      D.lab = {gauge: 0.15 + 0.8 * ease((sec - 0.8) / 1.0), sx: lin(-0.7, 0.2, g), wet: 0, pile: 0.1 + 0.55 * g, chart: 0, motor: 1};
      P.push({who: 'drsci', p: LB(-0.2, 0, 1.0), ...seq(lf, [[0, 'think', 'neutral'], [w('menarik') - 3, 'point', 'proud']]), dir: 1, view: 'front', gaze: LB(0.7, 1.5, 1.85)});
      P.push({who: 'prof', p: LB(-2.7, 0, 1.4), ...seq(lf, [[0, 'nod', 'neutral']]), dir: 1, view: 'front'});
      break; }
    // ---------- 11 dry: heavy pull. wet: the force drops by almost half ----------
    case 'k': { D.sky = 'plain'; const dry = ws('basah'), sp = ease((sec - dry - 0.2) / 0.5), wet = ease((sec - dry - 0.3) / 1.3), fall = ws('turun');
      D.lab = {gauge: 0.95 - 0.45 * ease((sec - fall + 0.4) / 0.9), sx: sec < dry ? lin(-0.7, -0.15, sec / dry) : lin(-0.15, 0.4, (sec - dry - 0.4) / 2.2), wet, pile: sec < dry ? 0.35 + 0.65 * cl(sec / dry) : 1 - 0.9 * wet, chart: cl((sec - ws('gaya')) / 2.2), motor: 1, mist: sp * (1 - ease((sec - dry - 1.6) / 0.3))};
      const G = LB(-0.68, 1.12, 1.35);
      I.push({k: 'spray', p: G, ry: 0, t: sp * (1 - ease((sec - dry - 1.6) / 0.3))});
      P.push({who: 'drsci', p: LB(-0.2, 0, 1.0), ...seq(lf, [[0, 'brace', 'worried'], [Math.round((dry - 0.1) * 30), 'lever', 'proud'], [Math.round(fall * 30), 'eureka', 'happy']]), dir: 1, view: 'front', eff: 0.4, grab: sec > dry - 0.1 && sec < dry + 1.9 ? {p: G} : undefined, sweat: sec < dry});
      P.push({who: 'prof', p: LB(-2.7, 0, 1.4), ...seq(lf, [[0, 'nod', 'neutral'], [Math.round(fall * 30), 'point', 'proud']]), dir: 1, view: 'front'});
      break; }
    // ---------- 12 inside the sand: water glues the grains ----------
    case 'l': { D.sky = 'plain'; D.grains = {wet: ease((sec - ws('Air')) / 2.8), t: sec}; break; }
    // ---------- 13 no more piling: the tray sledge glides, then the colossus glides ----------
    case 'm': { D.sky = 'egypt'; const sx = SXAT('m', sec), px = PXAT('m', sec), mm = ws('menumpuk');
      D.lab = {gauge: 0.5, sx: lin(-0.7, 0.5, sec / Math.max(0.5, mm)), wet: 0.65, pile: 0, chart: 1, motor: 1};
      D.haul = {x: sx, pile: 0, dust: 0.05};
      D.wet = [{x0: HITCH(0) + 0.5, x1: px - 0.1, z: 0, w: 1.5}, {x0: -3, x1: HITCH(0) + 0.5, z: 0, w: 1.5}];
      const c = crew(lf, sx, {n: 10, act: () => ({act: 'pull', expr: 'happy'}), walk: true, pace: 1.0, sag: 0.08}); P.push(...c.P); D.haul.ropes = c.ropes;
      P.push({who: 'pourer', p: [px, 0, 0], ...seq(lf, [[0, 'walk', 'proud']]), pace: 1.0, dir: 1});
      P.push({who: 'waterboy', p: [px - 1.2, 0, -0.1], ...seq(lf, [[0, 'walk', 'happy']]), pace: 1.0, dir: 1});
      P.push({who: 'drsci', p: LB(-0.2, 0, 1.0), ...seq(lf, [[0, 'cheer', 'happy']]), dir: 1, view: 'front'});
      break; }
    // ---------- 14 did the Egyptians know? only a guess, but the painting fits ----------
    case 'n': { const g = ws('dugaan'), p = ws('lukisannya'), wk = ws('cocok.');
      P.push({who: 'archaeo', p: TB(0.8, 0, 1.3), ...seq(lf, [[0, 'think', 'worried'], [Math.round(g * 30) - 4, 'shrug', 'smug'], [Math.round(p * 30) - 4, 'point', 'proud'], [Math.round(wk * 30) - 2, 'wink', 'proud']]), dir: 1, view: 'front', gaze: sec > p - 0.1 && sec < wk - 0.1 ? TB(-2.8, 1.3, -3.4) : 'cam'});
      I.push({k: 'incense', p: TB(-2.6, 1.05, -2.4)});
      break; }
    // ---------- 15 the sandcastle gag ----------
    case 'o': { D.sky = 'plain'; const ci = ws('istana'), di = ws('berdiri'), wt = ws('basah');
      D.beach = {castle: ease((sec - ci + 0.1) / 0.5), dryPile: ease((sec - di) / 0.8), splash: sec > wt ? 1 : 0};
      P.push({who: 'beachkid', p: BC(-3.2, 0, 2.4), ...seq(lf, [[0, 'idle', 'happy'], [Math.round(ci * 30), 'proud', 'proud'], [Math.round(di * 30), 'shrug', 'worried'], [Math.round(wt * 30) - 2, 'cheer', 'happy']]), dir: 1, view: 'front', gaze: 'cam'});
      I.push({k: 'bucket', hold: {who: 'beachkid', h: 'R'}, t: sec > wt ? ease((sec - wt) / 0.3) : 0});
      I.push({k: 'shovel', hold: {who: 'beachkid', h: 'L'}});
      break; }
  }
  if (I.length) D.items = I;
  if (Object.keys(TH).length === 0) (TH as any).table = undefined;
  autoGaze(P, []);
  void pop;
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: TH, clock, nStoryCars: 0, desert: D};
}
