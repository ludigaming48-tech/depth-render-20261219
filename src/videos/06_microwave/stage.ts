// Staging for "Oven microwave" v1: Percy Spencer (Raytheon, 1945) - 14 shots, 8 locations (lab, street, spool mill, magnetron factory, patent office,
// restaurant kitchen, 1967 home kitchen, modern kitchen). Every action is timed to a narration word; walks <= 1.2 m/s; props act out the story
// (melting chocolate, radar waves, popping corn, a bursting egg, a stamp, the 1.8 m Radarange on a cart, water pipes, a 1967 counter oven).
import {TOTAL, shotAt, W, ease, cl, pop, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {BarberThings, Item} from '../../engine/kits/downtown/barber';
import type {MicroThings, MItem} from '../../engine/kits/downtown/microGeom';
const ROOM_C: [number, number] = [160, 0];   // = microGeom ROOM_C (kept here so the stage has no runtime kit import)
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; barber: BarberThings; micro: MicroThings};
const lin = (a: number, b: number, t: number) => a + (b - a) * cl(t);
export const R = (x: number, y: number, z: number): V3 => [ROOM_C[0] + x, y, ROOM_C[1] + z];
export const RADAR: V3 = R(-2.5, 0, 0.4);
export const RADAR_K = 0.85;                  // the stand is 1.15 m: characters are about 1.4 m tall (hat included)     // radar test stand; its horn points +x (ry = PI/2), waves travel along +x at height 1.3
export const POT: V3 = R(-1.4, 0.78, 0.4);    // top of the lab stool: 0.9 m from the horn, just under the beam (horn at 1.1 m)
export const BOOM_T = 0.0;                    // (egg burst is timed to the word "meledak" inside the stage)
export const BIG0: [number, number] = [-1.6, 0.4];   // shot i: the Radarange cart slides from x=BIG0[0] to BIG0[1] along the sidewalk
export const BIG_Z = 6.2;
export const COUNTER_OVEN: V3 = R(0.3, 0.945, -2.62);
export const KITCHEN_OVEN: V3 = R(0.5, 0, 0.3);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, sec = lf / 30, P: PersonP[] = [], I: Item[] = [], B: BarberThings = {}, M: MicroThings = {}, MI: MItem[] = [], T: Things = {}, CARS: CarP[] = [];
  const w = (word: string) => W(s.name, word), ws = (word: string) => W(s.name, word) / 30;
  const clock = 10 + f / 30 / 120;
  const lab = (on = 1) => { M.room = 'lab'; M.radar = {p: RADAR, on, ry: Math.PI / 2, k: RADAR_K}; };
  switch (s.name) {
    // ---------- 1 hook: the chocolate bar melting in his hand, right next to the radar ----------
    case 'a': { lab(); const melt = 0.35 + 0.65 * cl((sec - 0.2) / 3.4);
      P.push({who: 'magee', p: R(0.1, 0, 0.9), ...seq(lf, [[0, 'present', 'surprised'], [w('meleleh') - 4, 'recoil', 'shock'], [w('saku.') - 6, 'lookSide', 'worried']]), dir: -1});
      MI.push({k: 'choc', hold: {who: 'magee', h: 'R'}, t: melt});
      P.push({who: 'goldman', p: R(2.3, 0, 1.6), ...seq(lf, [[0, 'peek', 'neutral']]), dir: -1, bg: true}); break; }
    // ---------- 2 1945: Percy Spencer walks down the street ----------
    case 'b1': { const g = sec / 2.6, z = 6.3;
      P.push({who: 'magee', p: [lin(-1.0, 1.9, g), 0, z], ...seq(lf, [[0, 'walk', 'neutral'], [78, 'idle', 'proud']]), pace: 1.1, dir: 1});
      P.push({who: 'woman', p: [4.0, 0, 6.8], ...seq(lf, [[0, 'talk', 'neutral']]), talk: true, dir: -1}); P.push({who: 'man', p: [5.1, 0, 6.7], ...seq(lf, [[0, 'nod', 'neutral']]), dir: -1});
      P.push({who: 'paperboy', p: [-3.0, 0, 7.4], ...seq(lf, [[0, 'wave', 'happy']]), dir: 1}); break; }
    case 'b2': {
      P.push({who: 'magee', p: [1.9, 0, 6.1], ...seq(lf, [[0, 'idle', 'proud'], [w('Raytheon,') - 2, 'present', 'proud'], [w('1945.') - 4, 'nod', 'happy']]), dir: 1, gaze: 'cam'});
      P.push({who: 'shopper2', p: [-0.6, 0, 7.0], ...seq(lf, [[0, 'walk', 'neutral']]), pace: 1.0, dir: -1}); break; }
    // ---------- 3 the spool mill: orphan at twelve ----------
    case 'c': { M.room = 'mill'; M.spin = f * 0.05;
      P.push({who: 'kid', p: R(0.2, 0, 1.9), ...seq(lf, [[0, 'slump', 'sad'], [w('dua') - 3, 'push', 'tired']]), dir: 1});
      P.push({who: 'oldman', p: R(1.4, 0, 1.9), ...seq(lf, [[0, 'idle', 'angry'], [w('bekerja') - 6, 'point', 'angry']]), dir: -1});
      P.push({who: 'youngwoman', p: R(-1.7, 0, 1.9), ...seq(lf, [[0, 'pull', 'tired']]), dir: 1}); break; }
    // ---------- 4 the magnetron factory ----------
    case 'd': { M.room = 'factory'; M.belt = {z: 1.6, phase: (sec * 0.12) % 1};
      MI.push({k: 'mag', hold: {who: 'magee', h: 'R'}});
      P.push({who: 'magee', p: R(1.5, 0, 2.8), ...seq(lf, [[0, 'present', 'proud'], [w('tabung') - 3, 'point', 'proud']]), dir: -1, gaze: 'cam'});
      P.push({who: 'woman', p: R(-1.9, 0, 2.7), ...seq(lf, [[0, 'install', 'neutral']]), dir: 1}); P.push({who: 'youngwoman', p: R(-0.7, 0, 2.7), ...seq(lf, [[0, 'tug', 'neutral']]), dir: 1});
      P.push({who: 'man', p: R(2.3, 0, 2.7), ...seq(lf, [[0, 'push', 'neutral']]), dir: -1}); break; }
    // ---------- 5 near the radar: the chocolate in his pocket melts ----------
    case 'e': { lab(); const m = cl((sec - ws('Cokelat')) / 1.7), px = -0.9;
      MI.push({k: 'choc', hold: {who: 'magee', h: 'P'}, rz: -0.5, t: m, pud: 0, s: 1.1});
      P.push({who: 'magee', p: R(px, 0, 0.6), ...seq(lf, [[0, 'think', 'worried'], [w('Cokelat') - 3, 'recoil', 'shock'], [w('meleleh.') + 4, 'lookSide', 'worried']]), dir: 1, sweat: sec > ws('menyala.') - 0.6}); break; }
    // ---------- 6 the corn pops ----------
    case 'f': { lab(); const tp = ws('meletus') - 0.12;
      MI.push({k: 'stool', p: POT}); MI.push({k: 'corn', p: POT, t: sec - tp});
      P.push({who: 'magee', p: R(-0.2, 0, 1.0), ...seq(lf, [[0, 'think', 'worried'], [w('Jagung') - 2, 'present', 'proud'], [w('meletus') - 6, 'recoil', 'surprised'], [w('popcorn.') - 2, 'cheer', 'happy']]), dir: -1});
      P.push({who: 'goldman', p: R(1.8, 0, 1.2), ...seq(lf, [[0, 'peek', 'neutral'], [w('popcorn.') - 2, 'bounce', 'happy']]), dir: -1}); break; }
    // ---------- 7 the egg bursts in the colleague's face ----------
    case 'g': { lab(); const bt = ws('meledak') + 0.05, bf = Math.round(bt * 30), back = ease((sec - bt) / 0.4);
      MI.push({k: 'stool', p: POT}); MI.push({k: 'kettle', p: POT});
      MI.push({k: 'egg', p: [POT[0], POT[1] + 0.27, POT[2]], ry: Math.PI / 2, t: cl(sec / 1.3), boom: sec >= bt ? sec - bt : undefined});
      P.push({who: 'goldman', p: R(-0.55 + 0.7 * back, 0, 0.45), ...seq(lf, [[0, 'peek', 'worried'], [bf, 'stagger', 'shock'], [bf + 10, 'scream', 'shock']]), dir: -1, yolk: sec > bt + 0.1});
      P.push({who: 'magee', p: R(2.3, 0, 1.3), ...seq(lf, [[0, 'nod', 'proud'], [bf + 4, 'cheer', 'happy']]), dir: -1}); break; }
    // ---------- 8 the patent office ----------
    case 'h': { M.room = 'office'; const hit = w('paten') - 2, held = sec > ws('mendaftarkan') - 0.2;
      I.push({k: 'scroll', hold: {who: held ? 'banker' : 'goldman', h: 'L'}, text: ['PATEN', 'OVEN', 'MIKRO'], w: 0.38, h: 0.48, seal: sec * 30 > hit + 4 ? pop((sec * 30 - hit - 4) / 9) : 0});
      I.push({k: 'stamp', hold: {who: 'banker', h: 'R'}});
      P.push({who: 'banker', p: R(0, 0, -0.45), ...seq(lf, [[0, 'idle', 'proud'], [hit - 16, 'slam', 'proud']]), dir: 1});
      P.push({who: 'goldman', p: R(0.95, 0, 0.6), ...seq(lf, [[0, 'present', 'proud'], [w('mendaftarkan') + 6, 'nod', 'happy']]), dir: -1});
      P.push({who: 'magee', p: R(-0.95, 0, 0.6), ...seq(lf, [[0, 'idle', 'neutral'], [w('memasak') - 2, 'proud', 'proud']]), dir: 1}); break; }
    // ---------- 9 the first Radarange: nearly two metres, 340 kg ----------
    case 'i': { const g = cl(sec / 3.0), ox = lin(BIG0[0], BIG0[1], g), go = g < 1 ? 1 : 0;
      M.oven = {p: [ox, 0, BIG_Z], kind: 'big', cart: true, door: 0, glow: 0};
      P.push({who: 'man', p: [ox - 0.95, 0, BIG_Z + 0.35], ...seq(lf, [[0, 'push', 'angry'], [90, 'tired', 'tired']]), pace: 0.7 * go, dir: 1, sweat: true, grab: g < 1 ? {p: [ox - 0.46, 1.0, BIG_Z + 0.3]} : undefined});
      P.push({who: 'mechanic', p: [ox - 1.55, 0, BIG_Z + 0.15], ...seq(lf, [[0, 'push', 'angry'], [90, 'tired', 'tired']]), pace: 0.7 * go, dir: 1, sweat: true});
      P.push({who: 'magee', p: [1.55, 0, BIG_Z + 0.5], ...seq(lf, [[0, 'idle', 'proud'], [w('hampir') - 2, 'present', 'proud'], [w('tiga') - 2, 'point', 'proud']]), dir: -1, pointUp: sec > ws('tiga') - 0.1}); break; }
    // ---------- 10 five thousand dollars and a water cooler ----------
    case 'j': { M.room = 'kitchen'; M.oven = {p: KITCHEN_OVEN, kind: 'big', ry: 0.3, water: 1, glow: 0};
      I.push({k: 'sign', p: R(0.55, 2.18, 0.55), text: ['US$ 5.000'], w: 0.95, h: 0.42, bg: '#f2d24a', fg: '#241726', pop: pop((sec - ws('lima') + 0.1) / 0.3)});
      P.push({who: 'baker', p: R(-1.3, 0, 1.3), ...seq(lf, [[0, 'idle', 'neutral'], [w('lima') - 2, 'recoil', 'shock'], [w('pendingin') - 4, 'point', 'worried']]), dir: 1, sweat: sec > ws('lima')}); break; }
    // ---------- 11 only hotels and restaurants rent it ----------
    case 'k': { M.room = 'kitchen'; const op = ease((sec - 0.15) / 0.4) * (1 - ease((sec - 1.5) / 0.4));
      M.oven = {p: R(-0.6, 0, 0.3), kind: 'big', ry: 0.45, glow: 0, door: op};
      MI.push({k: 'bowl', hold: {who: 'youngman', h: 'R'}, t: 1});
      MI.push({k: 'steam', p: R(-0.6, 1.9, 0.5), t: op > 0.3 ? 1 : 0, s: op > 0.3 ? 1 : 0});
      P.push({who: 'baker', p: R(-1.9, 0, 1.2), ...seq(lf, [[0, 'reach', 'happy'], [w('hotel') - 2, 'present', 'proud']]), dir: 1});
      P.push({who: 'youngman', p: R(1.2, 0, 1.4), ...seq(lf, [[0, 'idle', 'neutral'], [w('restoran.') - 8, 'present', 'happy']]), dir: -1});
      P.push({who: 'shopper2', p: R(2.4, 0, 2.6), ...seq(lf, [[0, 'peek', 'neutral'], [w('restoran.') - 4, 'cheer', 'happy']]), dir: -1}); break; }
    // ---------- 12 1967: a countertop oven for the home ----------
    case 'l': { M.room = 'home'; const o1 = ws('untuk') - 0.1, o2 = ws('seharga') - 0.05, dg = T_DING(s.name, ws('dolar.')), door = ease((sec - o1) / 0.45) * (1 - ease((sec - o2) / 0.4)) + ease((sec - dg) / 0.3) * 0.7;
      const loaded = sec > o1 + 0.55;
      M.oven = {p: COUNTER_OVEN, kind: 'counter', door, glow: sec > o2 + 0.3 && sec < dg ? 1 : 0, inside: loaded ? 'rice' : 'none', ph: sec};
      if (!loaded) MI.push({k: 'bowl', hold: {who: 'woman', h: 'R'}});
      if (sec > dg) MI.push({k: 'steam', p: R(0.1, 1.15, -2.45), t: sec - dg, s: 0.9});
      P.push({who: 'woman', p: R(-0.9, 0, -1.3), ...seq(lf, [[0, 'present', 'proud'], [w('untuk') - 8, 'reach', 'happy'], [Math.round(o2 * 30), 'idle', 'happy']]), dir: 1});
      P.push({who: 'kid', p: R(1.5, 0, -1.35), ...seq(lf, [[0, 'bounce', 'happy'], [w('seharga') - 2, 'point', 'surprised'], [Math.round(dg * 30), 'cheer', 'happy']]), dir: -1}); break; }
    // ---------- 13 today: the gag - rice goes in, the chocolate shows up ----------
    case 'm': { M.room = 'modern'; const cut = ws('cokelat') - 0.05, melt = cl((sec - cut) / 1.5);
      M.oven = {p: COUNTER_OVEN, kind: 'counter', door: 0, glow: sec > ws('menghangatkan') ? 1 : 0, inside: sec < cut ? 'rice' : 'choc', melt, ph: sec};
      P.push({who: 'youngwoman', p: R(-0.8, 0, -1.3), ...seq(lf, [[0, 'present', 'happy'], [w('ingat:') - 3, 'point', 'proud'], [w('meleleh.') - 2, 'wink', 'happy']]), dir: 1, gaze: 'cam'}); break; }
  }
  if (MI.length) M.items = MI;
  if (Object.keys(T).length === 0) T.table = undefined;
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: CARS, meters: [], things: T, clock, nStoryCars: 0, barber: {...B, items: I}, micro: M};
}
/** the "ding" of the counter oven: just after the last price word */
function T_DING(_shot: string, tLast: number) { return tLast + 0.25; }
