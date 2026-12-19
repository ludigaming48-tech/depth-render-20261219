// Staging for "Tiang barber" (barber pole story): everything happens on the sidewalk in front of the BARBER SHOP (x -20..-14.6, facade z 4.12).
import {TOTAL, shotAt, W, ease, cl, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {BarberThings} from '../../engine/kits/downtown/barber';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; barber: BarberThings};
export const POLE: V3 = [-18.6, 0, 4.9];
const Z = 6.3;   // sidewalk line where the cast stands
const lerpx = (a: number, b: number, t: number) => a + (b - a) * ease(t);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], B: BarberThings = {};
  const w = (word: string) => W(s.name, word);
  const afterPole = ['pole', 'union', 'split', 'debate', 'end'].includes(s.name);
  switch (s.name) {
    case 'hook':
      P.push({who: 'goldman', p: [-20.7, 0, Z], ...seq(lf, [[0, 'present', 'smug'], [w('mencukur'), 'proud', 'grin'], [w('mengambil'), 'present', 'smirk']]), gaze: 'cam'});
      P.push({who: 'oldman', p: [-19.5, 0, Z + 0.2], ...seq(lf, [[0, 'idle', 'happy'], [w('mengambil'), 'idle', 'worried'], [w('darahmu'), 'shrug', 'shock']])});
      break;
    case 'church':
      P.push({who: 'preacher', p: [-21.4, 0, Z], ...seq(lf, [[0, 'idle', 'neutral'], [w('Gereja'), 'point', 'angry'], [w('Siapa'), 'cross', 'angry']])});
      P.push({who: 'goldman', p: [-19.6, 0, Z + 0.1], ...seq(lf, [[0, 'idle', 'worried'], [w('Siapa'), 'think', 'neutral'], [w('Tukang') - 4, 'proud', 'proud']])});
      break;
    case 'services':
      P.push({who: 'goldman', p: [-20.2, 0, Z], ...seq(lf, [[0, 'present', 'grin'], [w('Mencabut'), 'present', 'smirk'], [w('Dokter'), 'talk', 'neutral']])});
      P.push({who: 'oldman', p: [-21.4, 0, Z + 0.15], ...seq(lf, [[0, 'idle', 'closed'], [w('Mencabut'), 'idle', 'neutral']])});
      P.push({who: 'youngman', p: [-19.0, 0, Z + 0.2], ...seq(lf, [[0, 'idle', 'neutral'], [w('Mencabut') - 3, 'slump', 'worried'], [w('darah.'), 'shrug', 'shock']])});
      break;
    case 'staff':
      P.push({who: 'oldman', p: [-20.0, 0, Z], ...seq(lf, [[0, 'present', 'worried'], [w('sayatan.'), 'present', 'shock']]), gaze: 'cam'});
      P.push({who: 'goldman', p: [-21.3, 0, Z + 0.1], ...seq(lf, [[0, 'talk', 'neutral'], [w('sayatan.'), 'proud', 'smirk']])});
      B.staff = {p: [-19.5, 0, Z - 0.1], tilt: 0, k: cl(lf / 8)};
      B.basin = {p: [-20.0, 0, Z + 0.75], fill: cl((lf - w('sayatan.')) / 40) * 0.8, k: cl(lf / 8)};
      break;
    case 'pole':
      P.push({who: 'goldman', p: [-19.7, 0, Z - 0.1], ...seq(lf, [[0, 'idle', 'neutral'], [w('Merah'), 'present', 'proud']])});
      B.staff = lf < w('tongkat') + 4 ? {p: [-19.5, 0, Z - 0.1], tilt: 0} : undefined;
      break;
    case 'union':
      P.push({who: 'nurse', p: [-21.1, 0, Z], ...seq(lf, [[0, 'idle', 'neutral'], [w('Lebih'), 'idle', 'smug']])});
      P.push({who: 'goldman', p: [-20.2, 0, Z - 0.05], ...seq(lf, [[0, 'idle', 'neutral'], [w('menyatukan'), 'present', 'happy']])});
      P.push({who: 'banker', p: [-19.3, 0, Z], ...seq(lf, [[0, 'idle', 'smug'], [w('Inggris') - 3, 'present', 'proud']])});
      break;
    case 'split': {
      const go = cl((lf - w('para')) / 90);
      P.push({who: 'nurse', p: [lerpx(-21.1, -25.6, go), 0, Z], ...(go > 0 && go < 1 ? {act: 'walk' as const, expr: 'neutral' as const} : {act: 'idle' as const, expr: 'neutral' as const})});
      P.push({who: 'banker', p: [lerpx(-19.3, -14.4, go), 0, Z + 0.1], ...(go > 0 && go < 1 ? {act: 'walk' as const, expr: 'neutral' as const} : {act: 'idle' as const, expr: 'neutral' as const})});
      P.push({who: 'goldman', p: [-20.2, 0, Z - 0.05], ...seq(lf, [[0, 'idle', 'worried'], [w('Para'), 'shrug', 'neutral'], [w('Tapi'), 'proud', 'smug']])});
      break; }
    case 'debate':
      P.push({who: 'teacher', p: [-21.0, 0, Z], ...seq(lf, [[0, 'think', 'neutral'], [w('Tapi'), 'point', 'smug']])});
      P.push({who: 'oldman', p: [-19.4, 0, Z + 0.1], ...seq(lf, [[0, 'shrug', 'worried'], [w('Tapi'), 'idle', 'smirk']])});
      break;
    case 'end':
      P.push({who: 'goldman', p: [-19.5, 0, Z - 0.1], ...seq(lf, [[0, 'idle', 'smug'], [w('mengiklankan'), 'shrug', 'smirk']])});
      P.push({who: 'oldman', p: [-21.3, 0, Z + 0.1], act: 'idle', expr: 'happy'});
      break;
  }
  if (afterPole) B.pole = {p: POLE, k: s.name === 'pole' ? ease((lf - w('tongkat')) / 10) : 1, spin: f * 0.006};
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10 + f / 30 / 120, nStoryCars: 0, barber: B};
}
