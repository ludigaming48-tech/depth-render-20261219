// Staging for "Tiang barber" v4: five places (street, barber room, guild hall, the bank block, golden-hour street), held props, many cuts.
import {TOTAL, shotAt, W, ease, cl, pop, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {ROOM_C, type BarberThings, type Item} from '../../engine/kits/downtown/barber';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; barber: BarberThings};
export const POLE: V3 = [-18.6, 0, 4.9];
const Z = 6.3;
const R = (x: number, y: number, z: number): V3 => [ROOM_C[0] + x, y, ROOM_C[1] + z];
const CHAIR = R(-0.4, 0, -0.75), SIT = R(-0.4, 0, -0.5), BARB = R(0.75, 0, -0.15), BASIN = R(0.6, 0, 0.75);
const lx = (a: number, b: number, t: number) => a + (b - a) * ease(t);
const STREET = ['c4', 'e1', 'e2', 'e3', 'e4', 'f4', 'g2', 'g3', 'g5', 'h1', 'h2', 'i1', 'i2', 'i3', 'i4'];
const POLE_ON = ['e2', 'e3', 'e4', 'f4', 'g2', 'g5', 'h1', 'h2', 'i1', 'i2', 'i3', 'i4'];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = s.t, P: PersonP[] = [], B: BarberThings = {}, I: Item[] = [];
  const w = (word: string) => W(s.name, word);
  const razor = (rz = 0): Item => ({k: 'razor', hold: {who: 'goldman', h: 'R'}, rz});
  const room = (fill = 0, drops = false) => { B.room = 'barber'; B.chair = {p: CHAIR}; B.basin = {p: BASIN, fill, k: 1};
    if (drops) for (let i = 0; i < 2; i++) { const u = ((lf / 14) + i * 0.5) % 1; I.push({k: 'drop', p: [BASIN[0] + (i ? 0.03 : -0.03), 1.05 - 0.78 * u * u, BASIN[2]], pop: lf > 2 ? 1 : 0}); } };
  switch (s.name) {
    // ---------- 1 hook ----------
    case 'a1': room(); P.push({who: 'oldman', p: SIT, sit: true, ...seq(lf, [[0, 'idle', 'happy']])}); P.push({who: 'goldman', p: BARB, ...seq(lf, [[0, 'present', 'proud']])}); I.push(razor(0.15)); break;
    case 'a2': room(0.15 + cl(lf / 60) * 0.4); P.push({who: 'oldman', p: SIT, sit: true, ...seq(lf, [[0, 'idle', 'worried'], [w('darahmu') - 6, 'shrug', 'shock']])}); P.push({who: 'goldman', p: BARB, ...seq(lf, [[0, 'cross', 'smug']])}); I.push(razor(0.4)); break;
    // ---------- 2 the church bans surgery ----------
    case 'b1': B.room = 'hall'; I.push({k: 'scroll', p: R(0, 1.35, 0.3), text: ['ABAD', 'KE-12'], w: 0.85, h: 0.85, face: false, pop: pop(lf / 10)}); break;
    case 'b2': B.room = 'hall';
      P.push({who: 'preacher', p: R(0, 0, -1.5), ...seq(lf, [[0, 'point', 'angry'], [w('melarang'), 'cross', 'angry'], [w('operasi.') - 4, 'bounce', 'angry']])});
      P.push({who: 'teacher', p: R(-1.25, 0, 0.7), ...seq(lf, [[0, 'idle', 'neutral'], [w('melarang'), 'slump', 'worried']])});
      P.push({who: 'banker', p: R(1.25, 0, 0.7), ...seq(lf, [[0, 'idle', 'neutral'], [w('melarang') + 5, 'slump', 'worried']])});
      I.push({k: 'scroll', hold: {who: 'preacher', h: 'R'}, text: ['DILARANG', 'OPERASI!'], w: 0.5, h: 0.62, fg: '#b3322a'}); break;
    case 'b3': room(); P.push({who: 'goldman', p: R(0.2, 0, 0.1), ...seq(lf, [[0, 'present', 'smug']]), gaze: 'cam'}); I.push(razor(Math.sin(lf * 0.35) * 0.5)); break;
    case 'b4': room(); P.push({who: 'goldman', p: R(0.2, 0, 0.1), ...seq(lf, [[0, 'present', 'smug'], [4, 'proud', 'proud']]), gaze: 'cam'}); I.push(razor(0.2)); break;
    // ---------- 3 what barbers did ----------
    case 'c1': room(); P.push({who: 'oldman', p: SIT, sit: true, ...seq(lf, [[0, 'idle', 'closed']])}); P.push({who: 'goldman', p: BARB, ...seq(lf, [[0, 'talk', 'proud']])}); I.push(razor(0.3 + Math.sin(lf * 0.4) * 0.25)); break;
    case 'c2': { room(); const u = cl((lf - w('gigi')) / 14);
      P.push({who: 'youngman', p: SIT, sit: true, ...seq(lf, [[0, 'idle', 'worried'], [w('gigi') - 8, 'shrug', 'shock']])}); P.push({who: 'goldman', p: BARB, ...seq(lf, [[0, 'pull', 'grin']])});
      I.push({k: 'pliers', hold: {who: 'goldman', h: 'R'}, rz: 0.2});
      I.push({k: 'tooth', p: [SIT[0] + 0.15 * u, 1.3 + 0.8 * Math.sin(u * Math.PI), SIT[2] + 0.2 + 1.6 * u], rz: u * 6, pop: u > 0 ? 1 : 0}); break; }
    case 'c3': room(); P.push({who: 'woman', p: SIT, sit: true, ...seq(lf, [[0, 'idle', 'worried'], [w('luka.') - 3, 'wave', 'happy']])}); P.push({who: 'goldman', p: BARB, ...seq(lf, [[0, 'present', 'proud']])});
      I.push({k: 'bandage', hold: {who: 'woman', h: 'L'}, pop: pop(lf / 8)}); break;
    case 'c4': P.push({who: 'goldman', p: [-17.2, 0, 5.6], ...seq(lf, [[0, 'wave', 'proud']]), gaze: 'cam'});
      P.push({who: 'man', p: [lx(-22, -18.5, t), 0, 6.0], act: 'walk', expr: 'happy'}); P.push({who: 'woman', p: [lx(-23.6, -19.9, t), 0, 6.55], act: 'walk', expr: 'neutral'}); P.push({who: 'youngman', p: [lx(-25.2, -21.3, t), 0, 6.1], act: 'walk', expr: 'worried'}); break;
    case 'c5': room(0.2 + cl(lf / 40) * 0.65, true); break;
    case 'c6': room(); B.chair = {p: CHAIR};
      I.push({k: 'sign', p: R(0.05, 1.8, -3.08), text: ['DARAH BURUK', '= SAKIT'], w: 1.25, h: 0.9, face: false, bg: '#efe3c4', fg: '#b3322a'});
      P.push({who: 'teacher', p: R(-1.2, 0, -1.9), ...seq(lf, [[0, 'point', 'smug'], [w('percaya'), 'present', 'smug']])}); P.push({who: 'oldman', p: R(1.0, 0, -1.3), ...seq(lf, [[0, 'think', 'worried'], [w('buruk.') - 6, 'shrug', 'shock']])}); break;
    // ---------- 4 the staff and the basin ----------
    case 'd1': room(); P.push({who: 'oldman', p: R(0.3, 0, 0.3), ...seq(lf, [[0, 'idle', 'worried']]), gaze: 'cam'}); P.push({who: 'goldman', p: R(1.5, 0, 0.1), ...seq(lf, [[0, 'present', 'proud']])}); I.push({k: 'staff', hold: {who: 'oldman', h: 'R'}}); break;
    case 'd2': room(); P.push({who: 'oldman', p: R(0.3, 0, 0.3), ...seq(lf, [[0, 'idle', 'worried'], [w('menonjol.') - 8, 'flex', 'shock']]), gaze: 'cam'}); P.push({who: 'goldman', p: R(1.5, 0, 0.1), ...seq(lf, [[0, 'point', 'smug']])});
      I.push({k: 'staff', hold: {who: 'oldman', h: 'R'}}); I.push({k: 'bandage', hold: {who: 'oldman', h: 'L'}, pop: pop(lf / 8)}); break;
    case 'd3': room(); P.push({who: 'oldman', p: R(0.3, 0, 0.3), ...seq(lf, [[0, 'idle', 'worried'], [w('sayatan.') - 2, 'shrug', 'shock']]), gaze: 'cam'}); P.push({who: 'goldman', p: R(1.5, 0, 0.1), ...seq(lf, [[0, 'cross', 'grin']])});
      I.push({k: 'staff', hold: {who: 'oldman', h: 'R'}}); I.push({k: 'razor', hold: {who: 'goldman', h: 'R'}, rz: 0.6}); break;
    case 'd4': room(0.3 + cl(lf / 40) * 0.55, true); P.push({who: 'oldman', p: R(-0.4, 0, 0.3), ...seq(lf, [[0, 'slump', 'shock']])}); I.push({k: 'staff', hold: {who: 'oldman', h: 'R'}}); break;
    // ---------- 5 the pole ----------
    case 'e1': { const wk = t < 0.75; P.push({who: 'goldman', p: [lx(-17.3, -19.6, t / 0.8), 0, lx(5.0, 5.8, t / 0.8)], ...(wk ? {act: 'walk' as const, expr: 'proud' as const} : seq(lf, [[0, 'proud', 'proud']]))});
      I.push({k: 'staff', hold: {who: 'goldman', h: 'R'}, pop: t < 0.9 ? 1 : 0}); B.pole = {p: POLE, k: t < 0.8 ? 0 : pop((t - 0.8) / 0.12)}; break; }
    case 'e2': break;
    case 'e3': P.push({who: 'man', p: [-20.7, 0, Z], ...seq(lf, [[0, 'point', 'happy']]), gaze: [POLE[0], 1.5, POLE[2]]}); P.push({who: 'woman', p: [-19.5, 0, Z + 0.15], ...seq(lf, [[0, 'wave', 'happy']]), gaze: [POLE[0], 1.5, POLE[2]]});
      P.push({who: 'youngman', p: [-18.2, 0, Z + 0.1], ...seq(lf, [[0, 'cheer', 'happy']]), gaze: [POLE[0], 1.5, POLE[2]]}); break;
    case 'e4': P.push({who: 'goldman', p: [-20.0, 0, Z], ...seq(lf, [[0, 'cheer', 'proud']]), gaze: 'cam'}); I.push({k: 'sign', p: [-20.0, 2.38, Z - 0.05], text: ['TUKANG', 'BEDAH'], w: 0.95, h: 0.55, face: false, bg: '#efe3c4', fg: '#b3322a', pop: pop(lf / 10)}); break;
    // ---------- 6 the 1540 union ----------
    case 'f1': B.room = 'hall'; I.push({k: 'scroll', p: R(0, 1.35, 0.3), text: ['1540'], w: 0.85, h: 0.85, face: false, seal: pop((t - 0.78) / 0.12)}); I.push({k: 'stamp', p: R(0.32, 1.02 + 1.1 * (1 - ease((t - 0.4) / 0.38)), 0.36), rz: 0.2, pop: 1}); break;
    case 'f2': B.room = 'hall'; P.push({who: 'banker', p: R(0, 0, -1.5), ...seq(lf, [[0, 'bounce', 'proud']])}); I.push({k: 'stamp', hold: {who: 'banker', h: 'R'}});
      P.push({who: 'goldman', p: R(-0.75, 0, 0.7), ...seq(lf, [[0, 'present', 'happy']])}); P.push({who: 'nurse', p: R(0.75, 0, 0.7), ...seq(lf, [[0, 'present', 'happy']])}); break;
    case 'f3': B.room = 'hall'; I.push({k: 'sign', p: R(0, 1.55, 0.3), text: ['200', 'TAHUN'], w: 1.5, h: 0.95, face: false, bg: '#efe3c4', fg: '#b3322a', pop: pop(lf / 10)}); break;
    case 'f4': P.push({who: 'goldman', p: [-17.8 + 0.06 * Math.sin(lf * 0.9), 0, 5.2], ...seq(lf, [[0, 'push', 'worried'], [w('pintu.') - 6, 'cross', 'angry']])}); P.push({who: 'nurse', p: [-16.8 - 0.06 * Math.sin(lf * 0.9), 0, 5.2], ...seq(lf, [[0, 'push', 'worried'], [w('pintu.') - 6, 'cross', 'angry']])}); break;
    // ---------- 7 the 1745 split ----------
    case 'g1': B.room = 'hall'; I.push({k: 'scroll', p: R(0, 1.35, 0.3), text: ['1745'], w: 0.85, h: 0.85, face: false}); break;
    case 'g2': P.push({who: 'nurse', p: [lx(-11.0, -7.9, t), 0, 6.2], act: 'walk', expr: 'angry'}); P.push({who: 'banker', p: [lx(-11.9, -8.8, t), 0, 6.7], act: 'walk', expr: 'angry'});
      I.push({k: 'bag', hold: {who: 'nurse', h: 'R'}}); break;
    case 'g3': { const u = t / 0.5; P.push({who: 'nurse', p: [lx(18.4, 19.9, u), 0, 6.0], ...(u < 1 ? {act: 'walk' as const, expr: 'happy' as const} : seq(lf, [[0, 'proud', 'proud']]))});
      P.push({who: 'banker', p: [lx(17.0, 21.2, u), 0, 6.5], ...(u < 1 ? {act: 'walk' as const, expr: 'happy' as const} : seq(lf, [[0, 'wave', 'happy']]))});
      I.push({k: 'sign', p: [20.5, 2.55, 4.4], text: ['PERKUMPULAN', 'AHLI BEDAH'], w: 2.0, h: 0.7, face: false, bg: '#efe3c4', fg: '#2f6f9a', pop: pop((lf - 14) / 10)}); break; }
    case 'g4': room(); B.chair = {p: CHAIR}; P.push({who: 'goldman', p: R(0.1, 0, 0.1), ...seq(lf, [[0, 'shrug', 'worried'], [w('membedah.') - 4, 'slump', 'worried']]), gaze: 'cam'});
      I.push(t < 0.5 ? razor(0.2) : {k: 'razor', p: R(-1.55, 1.0, -2.55), rz: 1.3, face: false}); break;
    case 'g5': P.push({who: 'goldman', p: [-20.3, 0, Z], ...seq(lf, [[0, 'shrug', 'smug']]), gaze: 'cam'}); break;
    // ---------- 8 the debate ----------
    case 'h1': P.push({who: 'teacher', p: [-20.6, 0, Z], ...seq(lf, [[0, 'point', 'smug'], [w('berdebat.') - 10, 'cross', 'angry']])}); P.push({who: 'oldman', p: [-19.4, 0, Z + 0.1], ...seq(lf, [[0, 'cross', 'angry'], [w('berdebat.') - 10, 'point', 'angry']])});
      P.push({who: 'banker', p: [-18.2, 0, Z], ...seq(lf, [[0, 'shrug', 'worried'], [w('berdebat.') - 10, 'point', 'smug']])});
      [-20.6, -19.4, -18.2].forEach((x, i) => I.push({k: 'sign', p: [x, 2.1, Z], text: ['?'], w: 0.34, h: 0.34, bg: '#f2c23a', pop: pop((lf - 8 - i * 8) / 8)})); break;
    case 'h2': break;
    // ---------- 9 today ----------
    case 'i1': P.push({who: 'goldman', p: [-17.3, 0, 5.5], ...seq(lf, [[0, 'wave', 'smug']]), gaze: 'cam'}); P.push({who: 'man', p: [lx(-26, -13.5, t), 0, 6.9], act: 'walk', expr: 'neutral'}); P.push({who: 'woman', p: [lx(-13.5, -24.5, t), 0, 6.5], act: 'walk', expr: 'happy'}); break;
    case 'i2': break;
    case 'i3': P.push({who: 'goldman', p: [-20.0, 0, Z], ...seq(lf, [[0, 'point', 'smug']]), gaze: [-18.1, 1.7, 5.0]}); I.push({k: 'sign', p: [-18.05, 1.55, 5.05], text: ['OPERASI'], w: 0.85, h: 0.32, face: false, bg: '#efe3c4', fg: '#b3322a', pop: pop(lf / 8)}); break;
    case 'i4': P.push({who: 'goldman', p: [-20.0, 0, Z], ...seq(lf, [[0, 'shrug', 'smug']]), gaze: 'cam'}); I.push({k: 'sign', p: [-18.05, 1.55, 5.05], text: t * s.len > w('siapa') ? ['HANYA', 'CUKUR'] : ['OPERASI'], w: 0.85, h: 0.32, face: false, bg: '#efe3c4', fg: t * s.len > w('siapa') ? '#2f6f9a' : '#b3322a'}); break;
  }
  if (POLE_ON.includes(s.name) || s.name === 'e1') { const spin = s.name === 'i2' ? f * 0.022 : f * 0.006; const base = B.pole?.k; B.pole = {p: POLE, k: s.name === 'e1' ? base : s.name === 'h2' ? 1 + 0.12 * Math.max(0, Math.sin(lf * 0.5)) * Math.exp(-lf / 14) : 1, spin}; }
  if (I.length) B.items = I;
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10 + f / 30 / 120, nStoryCars: 0, barber: B};
}
