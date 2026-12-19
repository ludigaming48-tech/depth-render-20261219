// Staging for "Tiang barber" v5: 18 sentence-level shots. Walks <= ~1.3 m/s, looping acts (shave, slam, tug, wrap, grip, argue, bump) phase-locked to the words.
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
const lx = (a: number, b: number, t: number) => a + (b - a) * ease(t);
const lin = (a: number, b: number, t: number) => a + (b - a) * cl(t);
const POLE_ON = ['i', 'k', 'm2', 'n', 'o'];
// barber-room stations (customer chair x, customer sits at chair, barber stands 0.62 to the screen-right of the customer)
const ST = (x: number) => ({chair: R(x, 0, -0.75), sit: R(x, 0, -0.5), barb: R(x + 0.62, 0, -0.5)});
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = s.t, sec = lf / 30, P: PersonP[] = [], B: BarberThings = {}, I: Item[] = [];
  const w = (word: string) => W(s.name, word);
  const razor = (rz = 0, who = 'goldman'): Item => ({k: 'razor', hold: {who: who as any, h: 'R'}, rz});
  const room = (fill = 0) => { B.room = 'barber'; B.basin = {p: R(2.1, 0, 0.9), fill, k: 1}; };
  const drops = (at: V3, lf0: number) => { for (let i = 0; i < 2; i++) { const u = (((lf - lf0) / 14) + i * 0.5) % 1; if (lf >= lf0) I.push({k: 'drop', p: [at[0] + (i ? 0.03 : -0.03), at[1] + 0.2 - 0.9 * u * u, at[2]], pop: 1}); } };
  switch (s.name) {
    // ---------- 1 hook: the barber shaves... and his razor is also the surgeon's tool ----------
    case 'a': { const k = ST(-0.4); room(0.1 + cl((lf - w('darahmu')) / 50) * 0.3); B.chair = {p: k.chair};
      P.push({who: 'oldman', p: k.sit, sit: true, ...seq(lf, [[0, 'idle', 'happy'], [w('mengambil') - 4, 'recoil', 'shock']])});
      P.push({who: 'goldman', p: k.barb, ...seq(lf, [[0, 'shave', 'proud'], [w('mengambil') - 4, 'slash', 'grin']])}); I.push(razor(0.2));
      if (lf > w('darahmu')) drops(R(2.1, 1.05, 0.9), w('darahmu')); break; }
    // ---------- 2 the church ban ----------
    case 'b': B.room = 'hall';
      P.push({who: 'preacher', p: R(0, 0, -1.55), ...seq(lf, [[0, 'point', 'angry'], [w('melarang') - 4, 'slam', 'angry']])});
      P.push({who: 'teacher', p: R(-1.9, 0, 0.5), ...seq(lf, [[0, 'nod', 'neutral'], [w('melarang') + 12, 'recoil', 'worried']])});
      P.push({who: 'banker', p: R(1.9, 0, 0.5), ...seq(lf, [[0, 'nod', 'neutral'], [w('melarang') + 14, 'recoil', 'worried']])});
      P.push({who: 'oldman', p: R(1.2, 0, 1.3), ...seq(lf, [[0, 'nod', 'neutral'], [w('melarang') + 16, 'recoil', 'worried']])});
      I.push({k: 'scroll', hold: {who: 'preacher', h: 'L'}, text: ['DILARANG', 'OPERASI!'], w: 0.5, h: 0.62, fg: '#b3322a', pop: lf > w('melarang') ? 1 : 0}); break;
    // ---------- 3 who knows how to hold a blade? ----------
    case 'c': room(); B.chair = {p: R(-1.7, 0, -0.75)};
      P.push({who: 'goldman', p: R(0.3, 0, 0.5), ...seq(lf, [[0, 'think', 'neutral'], [w('Tukang') - 3, 'slash', 'proud']]), gaze: 'cam'}); I.push(razor(lf > w('Tukang') ? 0.9 : 0.1 + 0.4 * Math.sin(lf * 0.3)));
      P.push({who: 'oldman', p: R(-1.7, 0, -0.5), sit: true, ...seq(lf, [[0, 'idle', 'worried'], [w('Tukang') + 10, 'recoil', 'shock']])}); break;
    // ---------- 4 what barbers did: three stations ----------
    case 'd': { const a = ST(-2.3), b = ST(0.15), c = ST(2.6); room(); B.chairs = [a.chair, b.chair, c.chair];
      P.push({who: 'oldman', p: a.sit, sit: true, ...seq(lf, [[0, 'idle', 'happy']])}); P.push({who: 'goldman', p: a.barb, ...seq(lf, [[0, 'shave', 'proud']])}); I.push(razor(0.2));
      const u = cl((lf - w('gigi') - 4) / 16);
      P.push({who: 'youngman', p: b.sit, sit: true, ...seq(lf, [[0, 'idle', 'neutral'], [w('Mencabut') - 4, 'recoil', 'shock']])}); P.push({who: 'nurse', p: b.barb, ...seq(lf, [[0, 'idle', 'grin'], [w('Mencabut') - 4, 'tug', 'grin']])});
      I.push({k: 'pliers', hold: {who: 'nurse', h: 'R'}, rz: 0.2});
      if (u > 0) I.push({k: 'tooth', p: [b.sit[0] + 0.25 * u, 1.35 + 0.8 * Math.sin(u * Math.PI), b.sit[2] + 0.3 + 1.8 * u], rz: u * 6, pop: 1});
      P.push({who: 'woman', p: c.sit, sit: true, ...seq(lf, [[0, 'idle', 'worried'], [w('Mengobati') + 4, 'idle', 'happy']])}); P.push({who: 'banker', p: c.barb, ...seq(lf, [[0, 'idle', 'proud'], [w('Mengobati') - 4, 'wrap', 'proud']])});
      I.push({k: 'bandage', hold: {who: 'woman', h: 'L'}, pop: lf > w('Mengobati') ? pop((lf - w('Mengobati')) / 8) : 0}); break; }
    // ---------- 5 the most popular treatment: bloodletting ----------
    case 'e': { const fill = 0.25 + cl(lf / 70) * 0.6; room(fill); B.chair = {p: R(-1.0, 0, -0.75)};
      P.push({who: 'oldman', p: R(-1.0, 0, -0.5), sit: true, ...seq(lf, [[0, 'idle', 'worried'], [w('darah') - 6, 'recoil', 'shock']])}); P.push({who: 'goldman', p: R(-0.38, 0, -0.5), ...seq(lf, [[0, 'wrap', 'proud']])});
      I.push({k: 'staff', hold: {who: 'oldman', h: 'R'}}); drops(R(2.1, 1.05, 0.9), 8);
      B.basin = {p: R(0.6, 0, 0.55), fill, k: 1}; drops(R(0.6, 1.05, 0.55), 6); break; }
    // ---------- 6 doctors believed in bad blood (university hall) ----------
    case 'f': B.room = 'hall';
      I.push({k: 'sign', p: R(0, 1.9, -2.95), text: ['DARAH BURUK', '= SAKIT'], w: 1.9, h: 1.05, face: false, bg: '#efe3c4', fg: '#b3322a', pop: pop(lf / 10)});
      P.push({who: 'teacher', p: R(0, 0, -1.55), ...seq(lf, [[0, 'point', 'smug'], [w('buruk.') - 14, 'argue', 'smug']])});
      P.push({who: 'woman', p: R(-1.3, 0, 0.9), ...seq(lf, [[0, 'nod', 'neutral']])}); P.push({who: 'youngman', p: R(1.3, 0, 0.9), ...seq(lf, [[0, 'nod', 'neutral']])}); break;
    // ---------- 7 grip the staff, veins pop ----------
    case 'g': { room(); const k = ST(-0.6); B.chair = {p: k.chair};
      P.push({who: 'oldman', p: k.sit, sit: true, ...seq(lf, [[0, 'idle', 'worried'], [w('menggenggam') - 4, 'grip', 'worried'], [w('menonjol.') - 6, 'grip', 'shock']])}); I.push({k: 'staff', hold: {who: 'oldman', h: 'R'}});
      P.push({who: 'goldman', p: k.barb, ...seq(lf, [[0, 'idle', 'smug'], [w('urat') - 6, 'wrap', 'smug']])});
      I.push({k: 'bandage', hold: {who: 'oldman', h: 'L'}, pop: lf > w('urat') ? pop((lf - w('urat')) / 8) : 0}); break; }
    // ---------- 8 one cut, blood into the basin ----------
    case 'h': { const k = ST(-0.9), cut = w('sayatan.') - 8; room(0.25 + cl((lf - 30) / 40) * 0.5); B.chair = {p: k.chair}; B.basin = {p: R(-0.1, 0, -0.3), fill: 0.25 + cl((lf - 30) / 40) * 0.5, k: 1};
      P.push({who: 'oldman', p: k.sit, sit: true, ...seq(lf, [[0, 'grip', 'worried'], [cut + 8, 'recoil', 'shock']])}); I.push({k: 'staff', hold: {who: 'oldman', h: 'R'}});
      P.push({who: 'goldman', p: k.barb, ...seq(lf, [[0, 'idle', 'smug'], [cut, 'slash', 'grin']])}); I.push(razor(lf > cut + 8 ? 1.0 : 0.3));
      if (lf > cut + 10) drops(R(-0.1, 1.0, -0.3), cut + 10); break; }
    // ---------- 9 the pole is born: the barber carries the staff out; townsfolk gather ----------
    case 'i': { const wk = sec < 2.3, u = sec / 2.3;
      P.push({who: 'goldman', p: [lx(-16.9, -19.9, u), 0, lx(5.0, 5.7, u)], ...(wk ? {act: 'walk' as const, expr: 'proud' as const} : seq(lf, [[0, 'wave', 'proud'], [w('tahu:') - 4, 'cheer', 'proud']])), ...(wk ? {pace: 0.85} : {})});
      I.push({k: 'staff', hold: {who: 'goldman', h: 'R'}, pop: sec < 2.3 ? 1 : 0}); B.pole = {p: POLE, k: sec < 2.3 ? 0 : pop((sec - 2.3) / 0.4)};
      const crowd: [string, number, number, number][] = [['man', -25.5, -21.3, 6.1], ['woman', -26.8, -22.6, 6.6], ['youngman', -28.0, -24.0, 6.2]];
      crowd.forEach(([who, a, b, z], i) => { const g = cl((sec - 0.4 - i * 0.2) / 3.4), end = sec > 3.8 + i * 0.2;
        P.push({who: who as any, p: [lin(a, b, g), 0, z], ...(g < 1 ? {act: 'walk' as const, expr: 'neutral' as const, pace: 0.8} : seq(lf, [[0, 'idle', 'happy'], [w('semua') + i * 5, i === 1 ? 'cheer' : 'point', 'happy']])), ...(g >= 1 ? {gaze: [POLE[0], 1.5, POLE[2]] as V3} : {})}); void end; });
      I.push({k: 'sign', p: [-19.9, 2.38, 5.7], text: ['TUKANG', 'BEDAH'], w: 0.95, h: 0.55, face: false, bg: '#efe3c4', fg: '#b3322a', pop: lf > w('bedah.') - 6 ? pop((lf - w('bedah.') + 6) / 10) : 0}); break; }
    // ---------- 10 1540 ----------
    case 'j1': B.room = 'hall';
      I.push({k: 'scroll', p: R(0, 1.45, 0.4), text: ['1540'], w: 1.0, h: 1.0, face: false, seal: pop((sec - 1.1) / 0.3)});
      I.push({k: 'stamp', p: R(0.32, 1.0 + 1.3 * (1 - ease((sec - 0.5) / 0.65)), 0.46), rz: 0.2, pop: 1}); break;
    case 'j2': { B.room = 'hall'; const g = cl(sec / 2.2), hit = w('serikat.') - 4;
      P.push({who: 'banker', p: R(0, 0, -1.55), ...seq(lf, [[0, 'idle', 'proud'], [hit - 20, 'slam', 'proud']])}); I.push({k: 'stamp', hold: {who: 'banker', h: 'R'}});
      P.push({who: 'goldman', p: [lin(ROOM_C[0] - 2.1, ROOM_C[0] - 0.55, g), 0, ROOM_C[1] + 1.3], ...(g < 1 ? {act: 'walk' as const, expr: 'neutral' as const, pace: 0.85} : {...seq(lf, [[0, 'shake', 'happy']]), dir: 1 as const})});
      P.push({who: 'nurse', p: [lin(ROOM_C[0] + 2.1, ROOM_C[0] + 0.55, g), 0, ROOM_C[1] + 1.3], ...(g < 1 ? {act: 'walk' as const, expr: 'neutral' as const, pace: 0.85, dir: -1 as const} : {...seq(lf, [[0, 'shake', 'happy']]), dir: -1 as const})}); break; }
    // ---------- 11 200 years sharing one door ----------
    case 'k': P.push({who: 'goldman', p: [-18.0, 0, 5.2], ...seq(lf, [[0, 'bump', 'angry']]), dir: 1}); P.push({who: 'nurse', p: [-16.9, 0, 5.2], ...seq(lf, [[0, 'bump', 'angry']]), dir: -1}); break;
    // ---------- 12 1745: the surgeons leave ----------
    case 'l1': B.room = 'hall';
      I.push({k: 'scroll', p: R(0, 1.45, 0.4), text: ['1745'], w: 1.0, h: 1.0, face: false, seal: pop((sec - 1.4) / 0.3)}); break;
    case 'l2': { const g = cl(sec / 1.6), bank = sec > 1.75, g2 = cl((sec - 1.8) / 1.3);
      if (!bank) { P.push({who: 'nurse', p: [lx(-10.8, -9.4, g), 0, 6.2], act: 'walk', expr: 'angry', dir: 1, pace: 0.9}); P.push({who: 'banker', p: [lx(-11.6, -10.2, g), 0, 6.7], act: 'walk', expr: 'angry', dir: 1, pace: 0.9}); I.push({k: 'bag', hold: {who: 'nurse', h: 'R'}}); I.push({k: 'bag', hold: {who: 'banker', h: 'R'}}); }
      else { P.push({who: 'nurse', p: [lin(19.0, 19.9, g2), 0, 6.0], ...(g2 < 1 ? {act: 'walk' as const, expr: 'happy' as const, pace: 0.85} : seq(lf, [[0, 'proud', 'proud']]))});
        P.push({who: 'banker', p: [lin(19.4, 21.0, g2), 0, 6.5], ...(g2 < 1 ? {act: 'walk' as const, expr: 'happy' as const, pace: 0.85} : seq(lf, [[0, 'cheer', 'happy']]))});
        I.push({k: 'sign', p: [20.5, 2.55, 4.4], text: ['PERKUMPULAN', 'AHLI BEDAH'], w: 2.0, h: 0.7, face: false, bg: '#efe3c4', fg: '#2f6f9a', pop: pop((sec - 1.9) / 0.3)}); } break; }
    // ---------- 13 barbers stop surgery; the pole stays ----------
    case 'm1': { const k = ST(0.0); room(); B.chair = {p: k.chair};
      P.push({who: 'goldman', p: R(0.3, 0, 0.3), ...seq(lf, [[0, 'idle', 'worried'], [w('berhenti') - 2, 'slump', 'worried']]), gaze: 'cam'});
      const put = cl((lf - w('membedah.') + 6) / 14); I.push(lf < w('membedah.') - 6 ? razor(0.3) : {k: 'razor', p: [ROOM_C[0] + lin(0.55, -1.55, put) * 0 + (-0.2 - 1.35 * ease(put)), 1.35 - 0.35 * ease(put), ROOM_C[1] + 0.3 - 2.85 * ease(put)], rz: 1.3 * ease(put), face: false}); break; }
    case 'm2': P.push({who: 'goldman', p: [-20.0, 0, Z], ...seq(lf, [[0, 'cross', 'smug'], [w('pernah') - 4, 'slam', 'angry']]), gaze: [POLE[0], 1.5, POLE[2]]}); break;
    // ---------- 14 historians argue; the staff is real ----------
    case 'n': { const q = w('berdebat.') - 30;
      P.push({who: 'teacher', p: [-21.9, 0, Z], ...seq(lf, [[0, 'argue', 'angry']]), dir: 1}); P.push({who: 'oldman', p: [-20.7, 0, Z + 0.1], ...seq(lf, [[0, 'argue', 'angry']]), dir: -1});
      P.push({who: 'banker', p: [-19.6, 0, Z], ...seq(lf, [[0, 'shrug', 'worried'], [w('Tapi') - 4, 'cross', 'smug']])}); void q; break; }
    // ---------- 15 today ----------
    case 'o': { const g = cl(sec / 5.0), k = sec > w('lagi') / 30 + 0.1;
      P.push({who: 'goldman', p: [-20.3, 0, Z], ...seq(lf, [[0, 'proud', 'smug'], [w('mengiklankan') - 4, 'point', 'smug'], [w('siapa') - 6, 'shrug', 'smug']]), gaze: lf < w('siapa') ? [-18.1, 1.7, 5.0] : 'cam'});
      P.push({who: 'man', p: [lin(-27.0, -22.0, g), 0, 7.0], act: 'walk', expr: 'neutral', pace: 0.85}); P.push({who: 'woman', p: [lin(-12.5, -17.5, g), 0, 6.8], act: 'walk', expr: 'happy', pace: 0.85, dir: -1});
      I.push({k: 'sign', p: [-18.05, 1.55, 5.05], text: k ? ['HANYA', 'CUKUR'] : ['OPERASI'], w: 0.85, h: k ? 0.4 : 0.32, face: false, bg: '#efe3c4', fg: k ? '#2f6f9a' : '#b3322a', pop: lf > w('operasi') - 6 ? pop((lf - w('operasi') + 6) / 8) : 0}); break; }
  }
  if (POLE_ON.includes(s.name)) { const spin = s.name === 'o' ? f * 0.022 : f * 0.006; const base = B.pole?.k; B.pole = {p: POLE, k: s.name === 'i' ? base : 1, spin}; }
  if (I.length) B.items = I;
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10 + f / 30 / 120, nStoryCars: 0, barber: B};
}
