// Staging for "Lampu lalu lintas pertama" v2: London 1868 gas semaphore (explodes) -> Cleveland 1914 electric signals. 16 shots, walks <= 1.2 m/s.
// v2: every action is timed to a narration word; the policeman's hand is GRABBED onto the lever knob (rig `grab`), the tower arms follow the lever,
// the blast is built from opaque puffs, every carriage has its own horse, shot d is an interior, shot k topples the tower.
import {TOTAL, shotAt, W, ease, cl, pop, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {BarberThings, Item} from '../../engine/kits/downtown/barber';
import type {SignalThings, Carriage} from '../../engine/kits/downtown/signal';
import {gasLeverTip, boothLeverTip} from '../../engine/kits/downtown/signalGeom';
const ROOM_C: [number, number] = [160, 0];   // = barber.tsx ROOM_C (kept here so the stage has no runtime kit import)
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; barber: BarberThings; signal: SignalThings};
export const TW: V3 = [2.5, 0, 9.4];            // the gas tower, on the parking lane (no parked cars in the story spaces)
export const BOOTH: V3 = [3.2, 0, 5.6];          // control booth on the sidewalk
export const COP: V3 = [TW[0] - 0.84, 0, TW[2] + 0.42];   // where the policeman stands to work the tower lever (lever knob is to his screen-right)
const SZ = 6.4;                                    // sidewalk row
const lin = (a: number, b: number, t: number) => a + (b - a) * cl(t);
const R = (x: number, y: number, z: number): V3 => [ROOM_C[0] + x, y, ROOM_C[1] + z];
/** lever position 0..1 over time: pulls down in `dn` s, holds `hold` s, returns in `dn` s; repeats every `per` s from t0 */
export const leverK = (sec: number, t0: number, per = 1.4, dn = 0.36, hold = 0.34) => { if (sec < t0) return 0; const u = (sec - t0) % per; return ease(u / dn) * (1 - ease((u - dn - hold) / dn)); };
export const BOOM_T: Record<string, number> = {a: 1.9, j: 0.3, o: 4.5};   // seconds into the shot at which a tower blows
export const FALL_T = 0.55, FALL_D = 0.95;                                 // shot k: the push starts, the tower is down
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, sec = lf / 30, P: PersonP[] = [], I: Item[] = [], B: BarberThings = {}, S: SignalThings = {}, T: Things = {}, CARS: CarP[] = [];
  const w = (word: string) => W(s.name, word), ws = (word: string) => W(s.name, word) / 30;
  let clock = 10 + f / 30 / 120;
  const tower = (o: Partial<NonNullable<SignalThings['gas']>> = {}) => { S.gas = {p: TW, arms: 1, lamp: 'off', ...o}; };
  /** carriage heading +x (dir 1) or -x (dir -1); the wheels roll with the ground, the horse trots only while it moves */
  const carr = (x: number, z: number, col: string, dir: 1 | -1 = 1, moving = true): Carriage => ({p: [x, 0, z], ry: dir > 0 ? 0 : Math.PI, col, spin: -dir * x * 2, trot: moving ? 1 : 0});
  switch (s.name) {
    // ---------- 1 hook: the tower blows up next to the policeman who is working its lever ----------
    case 'a': { const bt = BOOM_T.a, bf = Math.round(bt * 30), lv = sec < bt ? leverK(sec, 0.25, 1.25) : 0, u = cl((sec - bt) / 1.3), back = ease((sec - bt) / 0.35);
      tower({lamp: sec < bt ? 'r' : 'off', arms: 1 - (sec < bt ? leverK(sec - 0.12, 0.25, 1.25) : 0), lever: lv, boom: u > 0 ? u : 0});
      P.push({who: 'cop', p: [COP[0] - 0.8 * back, 0, COP[2]], ...seq(lf, [[0, 'lever', 'neutral'], [bf, 'stagger', 'shock'], [bf + 9, 'scream', 'shock']]), dir: 1, eff: lv, grab: sec < bt ? {p: gasLeverTip({p: TW, lever: lv})} : undefined}); break; }
    // ---------- 2 London 1868: carriages everywhere, people at the curb ----------
    case 'b': { const g = sec / 3.6; S.landmark = {p: [-46, 0, 5.5]};
      S.carriages = [carr(lin(-9, 10, g), 9.9, '#7a2f2a', 1), carr(lin(17, -4, g), 12.2, '#2f4f6a', -1), carr(lin(-18, 1, g * 0.85), 14.5, '#3f6a4a', 1)];
      P.push({who: 'man', p: [0.5, 0, 5.0], ...seq(lf, [[0, 'peek', 'neutral'], [w('kereta') - 4, 'point', 'worried']]), dir: 1});
      P.push({who: 'woman', p: [0.5, 0, 6.2], ...seq(lf, [[0, 'talk', 'neutral'], [w('penuh') - 4, 'recoil', 'worried']]), talk: sec < 1.6});
      P.push({who: 'grandma', p: [0.5, 0, 7.4], ...seq(lf, [[0, 'nod', 'neutral'], [w('kuda.') - 6, 'shrug', 'worried']])}); break; }
    case 'c': { const g = sec / 2.2, zm = 7.2 + 0.7 * cl(sec / 0.6) - 0.5 * ease((sec - 0.75) / 0.3);
      S.carriages = [carr(lin(-9, 12, g), 9.3, '#7a2f2a', 1)];
      P.push({who: 'man', p: [-0.2, 0, zm], ...seq(lf, [[0, 'walk', 'worried'], [17, 'idle', 'worried'], [w('terjebak') - 2, 'recoil', 'shock'], [w('pinggir') + 2, 'argue', 'angry']]), pace: 1.2, dir: 1});
      P.push({who: 'woman', p: [1.4, 0, 7.7], ...seq(lf, [[0, 'peek', 'worried'], [w('terjebak') - 3, 'recoil', 'shock'], [w('pinggir') + 4, 'reach', 'worried']])});
      P.push({who: 'grandma', p: [2.9, 0, 7.6], ...seq(lf, [[0, 'idle', 'worried'], [w('terjebak') - 2, 'recoil', 'shock'], [w('pinggir') + 2, 'argue', 'angry']]), dir: -1}); break; }
    // ---------- 3 John Peake Knight, railway manager, has the idea (interior) ----------
    case 'd': { B.room = 'hall'; B.chart = {text: ['SINYAL', 'REL']};
      P.push({who: 'banker', p: R(0.3, 0, 0.3), ...seq(lf, [[0, 'think', 'neutral'], [w('ide:') - 3, 'eureka', 'happy'], [w('pakai') - 2, 'point', 'proud'], [w('jalan') - 3, 'present', 'proud']]), gaze: 'cam'});
      if (sec > ws('ide:')) T.bulb = {p: R(0.3, 2.55, 0.3), k: pop((sec - ws('ide:')) / 0.3)};
      if (sec > ws('sinyal')) S.gas = {p: R(1.7, 0, 0.1), arms: 1, lamp: 'off', k: 0.2 * pop((sec - ws('sinyal')) / 0.35)}; break; }
    // ---------- 4 the tower: six metres, two red arms ----------
    case 'e': { const k = pop(sec / 0.6), up = ease((sec - ws('dua')) / 0.5); tower({arms: up, lamp: 'off', k, lever: 1 - up});
      P.push({who: 'cop', p: [TW[0] + 1.6, 0, TW[2] + 0.6], ...seq(lf, [[0, 'idle', 'neutral'], [w('setinggi') - 2, 'point', 'proud'], [w('dengan'), 'present', 'proud']]), dir: -1, pointUp: true}); break; }
    case 'f1': { const g = cl(sec / 1.6), cx = lin(-3.5, -0.5, 1 - (1 - g) * (1 - g)), up = ease((sec - ws('lengan') + 0.1) / 0.5), go = (sec - 1.5) / 1.2;
      tower({arms: up, lamp: 'off', lever: 1 - up}); S.carriages = [carr(cx, 11.9, '#7a2f2a', 1, g < 1)];
      P.push({who: 'man', p: [3.3, 0, 7.5 + 1.2 * cl(go)], ...seq(lf, [[0, 'peek', 'neutral'], [Math.round(1.5 * 30), 'walk', 'happy']]), pace: 1.15, dir: 1});
      P.push({who: 'woman', p: [4.5, 0, 7.5 + 1.2 * cl(go - 0.2)], ...seq(lf, [[0, 'talk', 'neutral'], [Math.round(1.7 * 30), 'walk', 'happy']]), pace: 1.15, dir: 1}); break; }
    case 'f2': { const sw = sec > ws('hijau.') - 0.3; tower({arms: 1, lamp: sw ? 'g' : 'r', lever: sw ? 1 : 0}); break; }
    // ---------- 5 the policeman works it ----------
    case 'g': { const lv = leverK(sec, 0.35, 1.2); tower({arms: 1 - leverK(sec - 0.12, 0.35, 1.2), lamp: 'off', lever: lv});
      P.push({who: 'cop', p: COP, ...seq(lf, [[0, 'lever', 'proud']]), dir: 1, eff: lv, grab: {p: gasLeverTip({p: TW, lever: lv})}}); break; }
    case 'h': { const on = sec > ws('dinyalakan.') - 0.05; tower({arms: 0, lamp: on ? 'g' : 'off', lever: 1});
      P.push({who: 'cop', p: [TW[0] + 3.4, 0, TW[2] + 0.4], ...seq(lf, [[0, 'point', 'proud'], [w('dinyalakan.') - 6, 'cheer', 'happy']]), pointUp: true, dir: -1});
      ([['man', -1.6, 'point'], ['woman', -0.6, 'think'], ['grandma', 0.4, 'nod'], ['kid', 1.3, 'bounce']] as [any, number, any][]).forEach(([who, x, a0], i) => P.push({who, p: [x, 0, SZ + (i % 2) * 0.25], ...seq(lf, [[0, a0, 'neutral'], [w('dinyalakan.') - 8 + i * 2, 'cheer', 'happy']]), gaze: [TW[0], 4, TW[2]], pointUp: true})); break; }
    // ---------- 6 January 1869: the gas main leaks, the hollow pole fills ----------
    case 'i': { const fill = cl((sec - 2.65) / 1.4); tower({arms: 1, lamp: 'r', lever: 0, leak: cl(sec / 1.2), fill});
      P.push({who: 'cop', p: [TW[0] - 1.5, 0, TW[2] + 0.5], ...seq(lf, [[0, 'idle', 'neutral'], [w('memenuhi') - 4, 'sniff', 'worried'], [w('berongga.') - 8, 'recoil', 'shock']]), dir: 1, gaze: [TW[0], 5, TW[2]]}); break; }
    case 'j': { const bt = BOOM_T.j, bf = Math.round(bt * 30), u = cl((sec - bt) / 1.5), back = ease((sec - bt) / 0.35);
      tower({lamp: 'r', arms: 1, lever: 0, fill: sec < bt ? 1 : 0, boom: u > 0 ? u : 0});
      P.push({who: 'cop', p: [COP[0] - 0.6 - 0.9 * back, 0, COP[2] + 0.1], ...seq(lf, [[0, 'idle', 'worried'], [bf, 'stagger', 'shock'], [bf + 9, 'scream', 'shock'], [w('terbakar') - 2, 'slump', 'shock']]), dir: 1, soot: sec > bt + 0.12}); break; }
    case 'k': { const fall = ease((sec - FALL_T) / FALL_D), tilt = fall * fall + (sec > FALL_T + FALL_D ? -0.03 * Math.exp(-(sec - FALL_T - FALL_D) * 8) * Math.sin((sec - FALL_T - FALL_D) * 30) : 0), a = tilt * 1.5;
      tower({arms: 1, lamp: 'off', boom: 1, lever: 0, tilt}); const hx = TW[0] + (-0.27 * Math.cos(a) + 1.15 * Math.sin(a)), hy = 0.27 * Math.sin(a) + 1.15 * Math.cos(a), push = 1 - cl((tilt - 0.08) / 0.12);
      P.push({who: 'mechanic', p: [TW[0] - 0.92, 0, TW[2] + 0.3], ...seq(lf, [[0, 'idle', 'neutral'], [Math.round((FALL_T - 0.15) * 30), 'brace', 'angry'], [Math.round((FALL_T + 0.45) * 30), 'shrug', 'neutral']]), dir: 1, grab: sec > FALL_T - 0.2 && push > 0 ? {p: [hx, hy, TW[2] + 0.12], q: [hx, hy - 0.04, TW[2] - 0.1], k: push} : undefined});
      P.push({who: 'cop', p: [TW[0] - 2.4, 0, TW[2] + 0.5], ...seq(lf, [[0, 'slump', 'worried']]), dir: 1, soot: true}); break; }
    // ---------- 7 fifty years of chaos ----------
    case 'l': { const g = cl(sec / 2.6), e1 = 1 - (1 - g) * (1 - g); clock = 10 + f / 30 * 0.4;   // people stand IN the road (z 13.8); jam and car are behind them, the camera shoots from the far side
      S.carriages = [carr(lin(-9, 2.4, e1), 10.9, '#7a2f2a', 1, g < 1), carr(lin(17, 8.3, e1), 10.9, '#2f4f6a', -1, g < 1)]; CARS.push({p: [lin(16, -14, sec / 3.9), 0, 8.9], ry: Math.PI, col: '#c9a24a', spin: sec * 20, driver: '#3a3a44'});
      P.push({who: 'man', p: [0.6, 0, 13.8], ...seq(lf, [[0, 'argue', 'angry']]), dir: 1}); P.push({who: 'woman', p: [1.7, 0, 13.9], ...seq(lf, [[0, 'argue', 'angry']]), dir: -1});
      P.push({who: 'paperboy', p: [3.4, 0, 13.8], ...seq(lf, [[0, 'bump', 'angry']]), dir: 1}); P.push({who: 'shopper', p: [4.5, 0, 13.9], ...seq(lf, [[0, 'bump', 'angry']]), dir: -1}); break; }
    // ---------- 8 Cleveland 1914: four signals at the four corners ----------
    case 'm': { const sw = sec > ws('hijau') - 0.2, L = sw ? 'g' : 'r', L2 = sw ? 'r' : 'g', lit = sec > ws('lampu') - 0.1;
      S.elec = [[-3.0, 7.6, 0], [8.0, 7.6, 0], [-3.0, 18.7, Math.PI], [8.0, 18.7, Math.PI]].map(([x, z, ry], i) => ({p: [x, 0, z] as V3, ry, lamp: !lit ? 'off' : i < 2 ? L : L2}));
      const wait = !sw ? 0 : cl((sec - ws('hijau') - 0.2) / 2.0); CARS.push({p: [lin(-3.5, 6.5, ease(wait)), 0, 11.7], ry: 0, col: '#2f4f6a', spin: wait * 12, driver: '#3a3a44'});
      P.push({who: 'mechanic', p: [-2.2, 0, 7.2], ...seq(lf, [[0, 'slam', 'angry'], [w('lampu') - 2, 'point', 'proud'], [w('hijau') + 6, 'cheer', 'happy']]), dir: 1, pointUp: true});
      P.push({who: 'oldman', p: [-3.9, 0, 7.1], ...seq(lf, [[0, 'install', 'neutral'], [w('lampu') - 2, 'nod', 'happy'], [w('hijau') + 8, 'cheer', 'happy']]), dir: -1});
      P.push({who: 'woman', p: [1.5, 0, SZ + 0.6], ...seq(lf, [[0, 'peek', 'neutral'], [w('hijau') - 2, 'present', 'happy']]), dir: 1}); break; }
    case 'n': { const flip = Math.floor(sec / 1.7) % 2, lv = leverK(sec, 0.3, 1.7, 0.4, 0.5), bl = {p: BOOTH, ry: 0, lever: lv}, tip = boothLeverTip(bl), A = lv > 0.5 ? 'g' : 'r', A2 = lv > 0.5 ? 'r' : 'g';
      S.booth = bl; S.elec = [[-3.0, 7.6, 0], [8.0, 7.6, 0], [-3.0, 18.7, Math.PI], [8.0, 18.7, Math.PI]].map(([x, z, ry], i) => ({p: [x, 0, z] as V3, ry, lamp: i < 2 ? A : A2}));
      S.wires = {a: [BOOTH[0], 2.2, BOOTH[2]], b: [[-3.0, 3.1, 7.6], [8.0, 3.1, 7.6], [-3.0, 3.1, 18.7], [8.0, 3.1, 18.7]], t: (sec * 0.9) % 1}; void flip;
      P.push({who: 'cop', p: [tip[0] + 0.42, 0, BOOTH[2] + 0.98], ...seq(lf, [[0, 'lever', 'proud']]), dir: -1, eff: lv, grab: {p: tip}}); break; }
    // ---------- 9 today: waiting at a red light; the gas tower's ghost blows up behind you ----------
    case 'o': { const bt = BOOM_T.o, u = cl((sec - bt) / 1.5), appear = sec > ws('keturunan') - 0.1;
      S.elec = [{p: [-0.4, 0, 7.4], ry: 0, lamp: 'r'}];
      if (appear) S.gas = {p: [2.5, 0, 5.3], arms: 1, lamp: 'r', lever: 0, k: 0.85 * (sec < bt ? pop((sec - ws('keturunan') + 0.1) / 0.4) : 1), boom: u > 0 ? u : 0};
      P.push({who: 'man', p: [0.8, 0, 7.0], ...seq(lf, [[0, 'cross', 'neutral'], [w('ingat:') - 2, 'point', 'worried'], [Math.round(bt * 30) - 1, 'recoil', 'shock']]), gaze: 'cam'});
      P.push({who: 'woman', p: [1.9, 0, 7.1], ...seq(lf, [[0, 'peek', 'neutral'], [w('keturunan') - 2, 'nod', 'neutral'], [Math.round(bt * 30) - 1, 'scream', 'shock']])});
      P.push({who: 'kid', p: [3.7, 0, 7.0], ...seq(lf, [[0, 'bounce', 'happy'], [Math.round(bt * 30) - 1, 'recoil', 'shock']])}); break; }
  }
  if (Object.keys(T).length === 0) T.table = undefined;
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: CARS, meters: [], things: T, clock, nStoryCars: 0, barber: {...B, items: I}, signal: S};
}
