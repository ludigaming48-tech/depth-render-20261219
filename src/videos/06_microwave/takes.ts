// Camera for "Oven microwave" v1: 14 shots, each with its own camera idea; every key is SHARP (dof 0), no whip blur; hard cuts on key words,
// moves only where the action moves; wide -> close-up inserts (the dripping bar, the pocket, the pot, the stamp, the window) -> reaction.
import {K, type Take, type Kick, type Flash, type Props, type Setup, type Size} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {R as RM, POT, COUNTER_OVEN, KITCHEN_OVEN, BIG0, BIG_Z} from './stage';
const k = (at: number, sub: string | string[], size: Size, az: number, el: number, fov: number, o: Partial<Setup> = {}) => K(at, sub, size, az, el, fov, {dof: 0, ...o});
const mid = (BIG0[0] + BIG0[1]) / 2;
export const PROPS: Props = {
  radar: [RM(-2.5, 0.6, 0.4), [0.5, 0.65, 0.45]],
  horn: [RM(-2.2, 1.1, 0.45), [0.35, 0.3, 0.3]],
  pot: [[POT[0], POT[1] + 0.35, POT[2]], [0.4, 0.45, 0.35]],
  pocket: [RM(-0.72, 0.4, 0.75), [0.3, 0.26, 0.2]],
  belt: [RM(0, 1.0, 1.6), [2.9, 0.3, 0.4]],
  beltL: [RM(-1.3, 1.0, 1.6), [0.9, 0.3, 0.4]],
  frame: [RM(0.4, 0.95, 1.0), [1.6, 0.5, 0.5]],
  desk: [RM(0, 0.9, -0.6), [0.7, 0.5, 0.4]],
  ovenA: [[mid, 1.0, BIG_Z], [1.3, 1.0, 0.6]],
  ovenB: [[0.4, 0.9, BIG_Z], [0.6, 0.95, 0.6]],
  ovenJ: [[KITCHEN_OVEN[0], 1.0, KITCHEN_OVEN[2]], [0.7, 1.15, 0.55]],
  pipes: [[KITCHEN_OVEN[0] + 0.58, 1.0, KITCHEN_OVEN[2] - 0.15], [0.35, 1.0, 0.3]],
  ovenK: [RM(-0.6, 1.0, 0.3), [0.7, 1.1, 0.55]],
  ovenC: [[COUNTER_OVEN[0], COUNTER_OVEN[1] + 0.2, COUNTER_OVEN[2]], [0.4, 0.26, 0.25]],
};
const t = (shot: string, word: string, n = 1) => T(shot, word, n);
const at = (shot: string, sec: number) => R[shot] + sec;
const bt = t('g', 'meledak') + 0.05, hit = t('h', 'paten') - 0.07, tp = t('f', 'meletus') - 0.12, dg = t('l', 'dolar.') + 0.25;
export const TAKES: Take[] = [
  {name: 'a', why: 'hook: lab wide with the radar waves, then close on Spencer and the dripping bar', keys: [k(R.a, ['magee', 'prop:radar'], 'FS', 30, 4, 50, {push: 1.03}), k(t('a', 'sebatang') - 0.1, 'magee', 'MCU', -10, 3, 40, {push: 1.05}), k(t('a', 'meleleh') - 0.15, 'magee', 'CU', 12, 2, 36, {push: 1.08})]},
  {name: 'b1', why: 'street 1945: Spencer walks toward us, then the passers-by', keys: [k(R.b1, 'magee', 'FS', 65, 3, 50, {push: 1.02, smooth: 0}), k(at('b1', 1.4), ['woman', 'man'], 'MS', -15, 4, 50, {push: 1.02, lead: 0.02, dur: 0.03, smooth: 0, track: 0})]},
  {name: 'b2', why: 'under the RAYTHEON sign, then close on his face', keys: [k(R.b2, 'magee', 'MS', 0, 5, 44, {push: 1.04}), k(t('b2', 'tahun') - 0.1, 'magee', 'CU', -8, 2, 36, {push: 1.08})]},
  {name: 'c', why: 'spool mill: the orphan boy, the machine, the overseer', keys: [k(R.c, 'kid', 'MCU', 10, 3, 40, {push: 1.05}), k(t('c', 'dua') - 0.1, 'kid', 'MS', -20, 4, 46, {push: 1.04}), k(t('c', 'bekerja') - 0.1, ['kid', 'oldman'], 'MS', 8, 4, 50, {push: 1.04})]},
  {name: 'd', why: 'factory: magnetrons ride the belt, Spencer holds one up, pull back to the whole line', keys: [k(R.d, ['prop:beltL', 'woman', 'youngwoman'], 'MS', 18, 6, 50, {push: 1.02}), k(t('d', 'magnetron,') - 0.25, 'magee', 'MCU', -8, 2, 38, {push: 1.06}), k(t('d', 'tabung') - 0.1, ['woman', 'youngwoman', 'magee', 'man'], 'FS', 0, 5, 56, {move: 'pullpush', dur: 1.0, push: 1.0})]},
  {name: 'e', why: 'near the radar: waves, sweat, then the pocket melts', keys: [k(R.e, ['magee', 'prop:radar'], 'FS', 32, 4, 50, {push: 1.03}), k(t('e', 'Cokelat') - 0.15, 'prop:pocket', 'CU', 8, 4, 36, {push: 1.06, ecu: true}), k(t('e', 'meleleh.') - 0.2, 'magee', 'MCU', -12, 3, 38, {push: 1.05})]},
  {name: 'f', why: 'curious: the corn goes in the beam; close on the pot as it pops; reaction', keys: [k(R.f, 'magee', 'MCU', 12, 3, 40, {push: 1.05}), k(t('f', 'Jagung') - 0.1, ['magee', 'prop:pot'], 'MS', -22, 4, 46, {push: 1.03}), k(tp - 0.35, 'prop:pot', 'CU', 10, 8, 40, {push: 1.04}), k(t('f', 'popcorn.') - 0.3, ['magee', 'goldman'], 'MS', 0, 3, 50, {push: 1.02})]},
  {name: 'g', why: 'egg on the pot: pot and colleague together, close on the egg, the burst hits his face, the yolk-faced colleague', keys: [k(R.g, ['prop:pot', 'goldman'], 'MS', -12, 3, 50, {push: 1.02}), k(t('g', 'telur', 2) - 0.1, 'prop:pot', 'CU', 0, 4, 38, {push: 1.04}), k(bt - 0.05, ['goldman', 'prop:pot'], 'MS', 20, 3, 46, {push: 1.02, lead: 0.02, dur: 0.03, smooth: 0, track: 0}), k(bt + 0.7, 'goldman', 'MCU', 8, 3, 38, {push: 1.05, lead: 0.02, dur: 0.03, smooth: 0, track: 0})]},
  {name: 'h', why: 'patent office: the three of them, the hand-over, the stamp, Spencer proud, pull back', keys: [k(R.h, ['magee', 'goldman', 'banker'], 'MS', 0, 4, 46, {push: 1.04}), k(t('h', 'perusahaannya') - 0.1, ['goldman', 'banker'], 'MS', 14, 4, 46, {push: 1.03}), k(hit - 0.5, 'banker', 'MCU', -6, 3, 38, {push: 1.05}), k(t('h', 'memasak') - 0.1, 'magee', 'MCU', 10, 3, 38, {push: 1.05}), k(t('h', 'gelombang') - 0.1, ['magee', 'goldman', 'banker'], 'MS', -14, 4, 50, {move: 'dolly', dur: 0.8, push: 1.02})]},
  {name: 'i', why: 'the Radarange rolls along the sidewalk: wide, low angle against Spencer for scale, the straining pushers', keys: [k(R.i, ['man', 'mechanic'], 'MS', -22, 3, 46, {push: 1.03, settle: [0.02, 0.2]}), k(t('i', 'hampir') - 0.1, ['magee', 'prop:ovenB'], 'MS', 10, 2, 46, {push: 1.03}), k(t('i', 'tiga') - 0.1, ['man', 'mechanic'], 'MS', -25, 3, 46, {push: 1.04})]},
  {name: 'j', why: 'kitchen: the oven, the price sign and the sweating cook; then the water pipes', keys: [k(R.j, ['prop:ovenJ', 'baker'], 'FS', -8, 3, 52, {push: 1.02}), k(t('j', 'pendingin') - 0.1, 'prop:pipes', 'CU', 15, 4, 40, {push: 1.04})]},
  {name: 'k', why: 'rented to hotels and restaurants: the cook opens the oven, the waiter and a guest', keys: [k(R.k, ['baker', 'prop:ovenK'], 'MS', -15, 3, 46, {push: 1.03}), k(t('k', 'hotel') - 0.1, ['youngman', 'shopper2'], 'MS', 12, 3, 46, {push: 1.03})]},
  {name: 'l', why: '1967 home: the family and the new oven, close on the oven, loading the bowl, the price, the ding', keys: [k(R.l, ['woman', 'kid', 'prop:ovenC'], 'FS', 0, 4, 52, {push: 1.02}), k(t('l', 'oven') - 0.1, 'prop:ovenC', 'CU', 0, 6, 36, {push: 1.05}), k(t('l', 'untuk') - 0.25, ['woman', 'prop:ovenC'], 'MS', -12, 4, 44, {push: 1.03}), k(t('l', 'seharga') - 0.1, 'prop:ovenC', 'CU', 10, 5, 34, {push: 1.05}), k(dg - 0.6, ['woman', 'kid', 'prop:ovenC'], 'MS', 6, 4, 48, {push: 1.03})]},
  {name: 'm', why: 'today: she warms rice and points at us; cut to the oven window - a chocolate bar melting; last wink', keys: [k(R.m, ['youngwoman', 'prop:ovenC'], 'MS', 12, 4, 46, {push: 1.03}), k(t('m', 'ingat:') - 0.1, 'youngwoman', 'MCU', 0, 2, 36, {push: 1.05}), k(t('m', 'cokelat') - 0.1, 'prop:ovenC', 'CU', 0, 6, 34, {push: 1.06}), k(t('m', 'meleleh.') - 0.1, ['youngwoman', 'prop:ovenC'], 'MS', -12, 4, 46, {move: 'pullpush', dur: 1.0, push: 1.0})]},
];
export const KICKS: Kick[] = [{t: bt, a: 1.4, z: 0.05}, {t: hit, a: 1.2, z: 0.04}, {t: tp, a: 0.6, z: 0.03}, {t: dg, a: 0.5, z: 0.02}];
export const WHIPS: {t: number; s: number}[] = [];   // none: hard cuts only (no blurred frames)
export const FLASHES: Flash[] = [{t: bt, a: 0.6}, {t: tp, a: 0.3}, {t: t('m', 'cokelat') - 0.05, a: 0.35}];
type Ov = {t: number; d: number; kind: 'burst' | 'tag' | 'drop' | 'q'; text?: string; x: number; y: number; rot?: number; size?: number; color?: string; fg?: string};
export const OVERLAYS: Ov[] = [   // size is in px at 1080 wide; tags sit at the top (y .12) except over close-ups of a head (y .84, under the caption)
  {t: t('a', 'meleleh'), d: 1.2, kind: 'burst', text: 'MELELEH?!', x: 0.76, y: 0.12, rot: 5, size: 320},
  {t: at('b1', 0.1), d: 2.3, kind: 'tag', text: 'AMERIKA 1945', x: 0.5, y: 0.12},
  {t: at('b2', 0.1), d: 1.6, kind: 'tag', text: 'INSINYUR RAYTHEON', x: 0.5, y: 0.12},
  {t: t('b2', 'tahun'), d: 1.6, kind: 'tag', text: 'PERCY SPENCER', x: 0.5, y: 0.86},
  {t: t('c', 'yatim,'), d: 1.4, kind: 'tag', text: 'YATIM', x: 0.5, y: 0.12},
  {t: t('c', 'dua'), d: 1.7, kind: 'burst', text: '12 TAHUN', x: 0.76, y: 0.13, rot: -4, size: 330},
  {t: t('d', 'masa'), d: 1.4, kind: 'tag', text: 'MASA PERANG', x: 0.5, y: 0.12},
  {t: t('d', 'magnetron,'), d: 1.7, kind: 'tag', text: 'MAGNETRON', x: 0.5, y: 0.86},
  {t: t('e', 'radar'), d: 1.4, kind: 'tag', text: 'RADAR MENYALA', x: 0.5, y: 0.12},
  {t: t('e', 'Cokelat'), d: 1.4, kind: 'burst', text: 'LELEH!', x: 0.22, y: 0.12, rot: -6, size: 320},
  {t: t('f', 'penasaran.'), d: 1.2, kind: 'q', text: '?', x: 0.84, y: 0.12, size: 260},
  {t: tp, d: 1.2, kind: 'burst', text: 'POP!', x: 0.74, y: 0.26, rot: 6, size: 420},
  {t: t('f', 'popcorn.'), d: 1.4, kind: 'tag', text: 'POPCORN!', x: 0.5, y: 0.12},
  {t: bt, d: 1.2, kind: 'burst', text: 'PLAK!', x: 0.74, y: 0.26, rot: -6, size: 420},
  {t: t('h', 'Delapan'), d: 2.3, kind: 'tag', text: '8 OKTOBER 1945', x: 0.5, y: 0.12},
  {t: hit, d: 1.0, kind: 'burst', text: 'PATEN!', x: 0.26, y: 0.26, rot: -5, size: 400},
  {t: t('h', 'gelombang'), d: Math.max(0.8, R.i - t('h', 'gelombang') - 0.15), kind: 'tag', text: 'GELOMBANG MIKRO', x: 0.5, y: 0.12},
  {t: t('i', 'Radarange:'), d: 1.4, kind: 'tag', text: 'RADARANGE', x: 0.5, y: 0.12},
  {t: t('i', 'hampir'), d: 1.7, kind: 'tag', text: '1,8 METER', x: 0.5, y: 0.12},
  {t: t('i', 'tiga'), d: 1.5, kind: 'burst', text: '340 KILO', x: 0.5, y: 0.2, rot: -4, size: 440},
  {t: t('j', 'lima'), d: 1.4, kind: 'burst', text: 'US$ 5.000', x: 0.5, y: 0.2, rot: 4, size: 480},
  {t: t('j', 'pendingin'), d: 1.4, kind: 'tag', text: 'BUTUH PENDINGIN AIR', x: 0.5, y: 0.12},
  {t: t('k', 'disewa'), d: 0.9, kind: 'tag', text: 'HANYA DISEWA', x: 0.5, y: 0.12},
  {t: t('k', 'hotel'), d: 1.2, kind: 'tag', text: 'HOTEL + RESTORAN', x: 0.5, y: 0.12},
  {t: t('l', '1967'), d: 1.6, kind: 'burst', text: '1967', x: 0.5, y: 0.2, rot: -4, size: 440},
  {t: t('l', 'seharga'), d: 1.7, kind: 'tag', text: 'OVEN MEJA: US$ 495', x: 0.5, y: 0.12},
  {t: dg, d: 1.0, kind: 'burst', text: 'DING!', x: 0.26, y: 0.26, rot: -6, size: 380},
  {t: t('m', 'cokelat'), d: 1.6, kind: 'burst', text: 'COKELAT!', x: 0.5, y: 0.2, rot: -4, size: 440},
];
