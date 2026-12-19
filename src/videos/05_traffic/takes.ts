// Camera for "Lampu lalu lintas pertama" v2: 16 sentence-level shots, each with its own camera idea; every key is SHARP (dof 0), no whip blur;
// hard cuts on key words, moves only where the action moves (the lever, the blast, the topple); punch-in sizes vary so no two shots open alike.
import {K, type Take, type Kick, type Flash, type Props, type Setup, type Size} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {TW, BOOM_T, FALL_T, FALL_D} from './stage';
const k = (at: number, sub: string | string[], size: Size, az: number, el: number, fov: number, o: Partial<Setup> = {}) => K(at, sub, size, az, el, fov, {dof: 0, ...o});
export const PROPS: Props = {
  tower: [[TW[0], 3.0, TW[2]], [0.7, 3.1, 0.7]],
  towerTop: [[TW[0], 5.4, TW[2]], [1.3, 0.8, 0.9]],
  towerBase: [[TW[0] - 0.5, 0.9, TW[2] + 0.2], [0.9, 0.9, 0.6]],
  lever: [[TW[0] - 0.5, 0.9, TW[2] + 0.33], [0.55, 0.45, 0.2]],
  blast: [[TW[0], 6.4, TW[2]], [2.0, 3.6, 1.4]],
  leak: [[TW[0] + 0.1, 0.5, TW[2] + 1.1], [0.9, 0.55, 0.9]],
  fallen: [[TW[0] + 3.0, 0.5, TW[2]], [3.2, 0.5, 0.7]],
  fallenEnd: [[TW[0] + 5.3, 0.6, TW[2]], [1.5, 0.6, 0.7]],
  post0: [[-3.0, 2.85, 7.6], [0.4, 0.55, 0.4]],
  post1: [[8.0, 2.85, 7.6], [0.4, 0.55, 0.4]],
  post2: [[-3.0, 2.85, 18.7], [0.4, 0.55, 0.4]],
  post3: [[8.0, 2.85, 18.7], [0.4, 0.55, 0.4]],
  booth: [[3.2, 1.0, 5.6], [0.9, 1.1, 0.9]],
  boothLever: [[3.75, 1.0, 6.3], [0.5, 0.5, 0.3]],
  model: [[161.7, 0.7, 0.1], [0.4, 0.7, 0.4]],
  road: [[6.0, 1.2, 12.0], [3.0, 1.2, 2.5]],
  ghostTop: [[2.5, 4.4, 5.3], [1.3, 1.5, 1.0]],
};
const t = (shot: string, word: string) => T(shot, word);
const at = (shot: string, sec: number) => R[shot] + sec;
export const TAKES: Take[] = [
  {name: 'a', why: 'hook: the policeman works the lever, the tower blows up beside him, close on his scream', keys: [k(R.a, ['cop', 'prop:towerBase'], 'MS', 14, 3, 44, {push: 1.05}), k(at('a', 1.15), ['cop', 'prop:blast'], 'FS', 24, 3, 56, {move: 'dolly', dur: 0.5, push: 1.02}), k(at('a', BOOM_T.a + 0.55), 'cop', 'MCU', -8, 3, 44, {push: 1.08})]},
  {name: 'b', why: 'London: along the street toward a clock tower, three people at the curb; then side-on to the carriages crossing', keys: [k(R.b, ['man', 'woman', 'grandma'], 'MS', 78, 4, 48, {push: 1.03, smooth: 0}), k(at('b', 1.7), ['prop:road'], 'MS', -24, 5, 72, {push: 1.02, lead: 0.02, dur: 0.03, smooth: 0, track: 0})]},
  {name: 'c', why: 'pedestrians stuck at the curb as a carriage rushes past, then tighter on the argument', keys: [k(R.c, ['man', 'woman', 'grandma'], 'MS', -30, 19, 46, {push: 1.05}), k(at('c', 1.25), ['man', 'woman', 'grandma'], 'MCU', 18, 4, 40, {push: 1.04})]},
  {name: 'd', why: 'interior: Knight gets the idea; bulb pops; he points at the model of the rail signal', keys: [k(R.d, 'banker', 'MCU', 12, 3, 40, {push: 1.04}), k(t('d', 'ide:') - 0.2, 'banker', 'CU', -6, 8, 38, {push: 1.08}), k(t('d', 'pakai') - 0.1, ['banker', 'prop:model'], 'MS', 8, 3, 44, {push: 1.05}), k(t('d', 'jalan') - 0.1, 'banker', 'MS', -10, 3, 46, {push: 1.04})]},
  {name: 'e', why: 'reveal: low on the lantern, pull out with the policeman for scale, then the two red arms swing up', keys: [k(R.e, 'prop:towerTop', 'CU', 30, -10, 40, {push: 1.0}), k(t('e', 'setinggi') - 0.2, ['prop:tower'], 'FS', 5, -4, 60, {move: 'pullpush', dur: 0.9, push: 1.0}), k(t('e', 'dua') - 0.1, 'prop:towerTop', 'MS', 28, -8, 44, {move: 'dolly', dur: 0.6, push: 1.03})]},
  {name: 'f1', why: 'day: carriage trots up and stops, arms rise, people step out', keys: [k(R.f1, ['prop:tower'], 'WS', -40, 4, 54, {push: 1.02}), k(t('f1', 'lengan') - 0.15, ['prop:towerTop'], 'MS', 28, -8, 44, {move: 'dolly', dur: 0.6, push: 1.03}), k(t('f1', 'berarti') - 0.1, ['man', 'woman'], 'MS', 14, 4, 44, {push: 1.03})]},
  {name: 'f2', why: 'night: red then green gas lantern', keys: [k(R.f2, 'prop:towerTop', 'MS', 20, -8, 42, {push: 1.06}), k(t('f2', 'hijau.') - 0.35, 'prop:towerTop', 'CU', 12, -6, 34, {push: 1.08})]},
  {name: 'g', why: 'the policeman works the lever; the arms swing with it', keys: [k(R.g, ['cop', 'prop:lever'], 'MCU', -16, 3, 40, {push: 1.06}), k(at('g', 1.2), ['cop', 'prop:tower'], 'FS', 24, 4, 54, {move: 'arc', dur: 0.9, push: 1.02})]},
  {name: 'h', why: 'dusk: crowd looks up, the lantern lights, everyone cheers', keys: [k(R.h, ['man', 'woman', 'grandma', 'kid'], 'MS', 0, 4, 54, {push: 1.04}), k(t('h', 'lampu'), 'prop:towerTop', 'MS', 22, -8, 44, {move: 'dolly', dur: 0.6, push: 1.03}), k(t('h', 'dinyalakan.') + 0.2, ['woman', 'grandma', 'kid'], 'MS', -8, 4, 50, {push: 1.04})]},
  {name: 'i', why: 'January: the cracked main, gas pours out, fills the pole, the policeman sniffs', keys: [k(R.i, ['prop:tower', 'cop'], 'FS', 30, 2, 60, {push: 1.0}), k(t('i', 'Pipa') - 0.1, 'prop:leak', 'CU', 22, 6, 40, {push: 1.1}), k(t('i', 'Gas') - 0.1, ['prop:tower'], 'FS', 30, -2, 60, {move: 'pullpush', dur: 1.2, push: 1.0}), k(t('i', 'berongga.') - 0.3, 'cop', 'MCU', -8, 3, 40, {push: 1.06})]},
  {name: 'j', why: 'the blast, then the policeman with a burnt face', keys: [k(R.j, ['prop:blast', 'cop'], 'FS', 24, 3, 58, {push: 1.0}), k(at('j', 1.05), 'cop', 'CU', 6, 3, 40, {push: 1.06, lead: 0.1, dur: 0.3})]},
  {name: 'k', why: 'the mechanic pushes the pole over; it crashes down and stays down', keys: [k(R.k, ['prop:tower', 'cop', 'mechanic'], 'FS', -35, 5, 60, {push: 1.02}), k(at('k', FALL_T + FALL_D - 0.25), ['prop:fallenEnd'], 'MS', 15, 4, 56, {move: 'dolly', dur: 0.5, push: 1.03})]},
  {name: 'l', why: 'fifty years of chaos: arguing in the road with a horse-and-carriage jam behind; shot from the far side', keys: [k(R.l, ['man', 'woman'], 'MS', 18, 5, 52, {push: 1.0}), k(t('l', 'lima') - 0.2, ['paperboy', 'shopper'], 'MS', -20, 4, 50, {move: 'dolly', dur: 0.8, push: 1.04})]},
  {name: 'm', why: 'Cleveland: workers fit the post, the lamps light, then high over the crossing with all four corners', keys: [k(R.m, ['prop:post0', 'mechanic', 'oldman'], 'MS', 25, 6, 50, {push: 1.02}), k(t('m', 'lampu') - 0.1, 'prop:post0', 'CU', 8, 3, 36, {push: 1.05}), k(t('m', 'dipasang') - 0.1, ['prop:post0', 'prop:post1', 'prop:post2', 'prop:post3'], 'WS', 80, 30, 54, {move: 'arc', dur: 1.0, push: 1.0})]},
  {name: 'n', why: 'wires from one booth to the signals; the lever; the lamps swap together', keys: [k(R.n, ['prop:post1', 'prop:booth'], 'WS', 10, 38, 66, {push: 1.0}), k(t('n', 'satu') - 0.1, ['cop', 'prop:boothLever'], 'MCU', -12, 4, 40, {push: 1.06}), k(at('n', 2.2), ['cop', 'prop:booth'], 'MS', 38, 5, 52, {move: 'pullpush', dur: 0.8, push: 1.0}), k(t('n', 'Kali') - 0.1, ['prop:post1', 'prop:booth'], 'WS', 10, 38, 66, {move: 'pullpush', dur: 0.8, push: 1.02})]},
  {name: 'o', why: 'today: waiting at a red light; the ghost of the gas tower blows up behind you', keys: [k(R.o, ['man', 'woman', 'kid'], 'MS', 10, 4, 48, {push: 1.04}), k(t('o', 'keturunan') - 0.2, ['man', 'woman', 'kid', 'prop:ghostTop'], 'FS', -8, 5, 54, {move: 'pullpush', dur: 1.5, push: 1.0})]},
];
export const KICKS: Kick[] = [{t: at('a', BOOM_T.a), a: 1.6, z: 0.06}, {t: at('j', BOOM_T.j), a: 1.6, z: 0.06}, {t: at('k', FALL_T + FALL_D), a: 1.2, z: 0.04}, {t: at('o', BOOM_T.o), a: 1.6, z: 0.06}];
export const WHIPS: {t: number; s: number}[] = [];   // none: hard cuts only (no blurred frames)
export const FLASHES: Flash[] = [{t: at('a', BOOM_T.a), a: 0.8}, {t: at('j', BOOM_T.j), a: 0.8}, {t: at('o', BOOM_T.o), a: 0.6}, {t: t('h', 'dinyalakan.'), a: 0.4}];
type Ov = {t: number; d: number; kind: 'burst' | 'tag' | 'drop' | 'q'; text?: string; x: number; y: number; rot?: number; size?: number; color?: string; fg?: string};
export const OVERLAYS: Ov[] = [   // size is in px at 1080 wide; tags sit at the top (y .12) except over close-ups of a head (y .84, under the caption)
  {t: at('a', BOOM_T.a), d: 1.2, kind: 'burst', text: 'BUM!', x: 0.76, y: 0.27, rot: 6, size: 400},
  {t: at('b', 0.3), d: 1.8, kind: 'tag', text: 'LONDON 1868', x: 0.5, y: 0.12},
  {t: t('d', 'John'), d: 2.2, kind: 'tag', text: 'JOHN PEAKE KNIGHT', x: 0.5, y: 0.86},
  {t: t('e', 'enam'), d: 1.2, kind: 'tag', text: '6 METER', x: 0.5, y: 0.12},
  {t: t('f1', 'Siang'), d: 2.0, kind: 'tag', text: 'SIANG: LENGAN = STOP', x: 0.5, y: 0.12},
  {t: t('f2', 'Malam'), d: 2.0, kind: 'tag', text: 'MALAM: LAMPU GAS', x: 0.5, y: 0.12},
  {t: t('g', 'Seorang'), d: 1.3, kind: 'tag', text: 'DIOPERASIKAN POLISI', x: 0.5, y: 0.86},
  {t: t('h', 'Desember'), d: 1.8, kind: 'tag', text: '9 DESEMBER 1868', x: 0.5, y: 0.12},
  {t: t('i', 'Januari'), d: 1.5, kind: 'tag', text: 'JANUARI 1869', x: 0.5, y: 0.12},
  {t: t('i', 'bocor.'), d: 1.4, kind: 'tag', text: 'GAS BOCOR', x: 0.5, y: 0.22},
  {t: at('j', BOOM_T.j), d: 1.2, kind: 'burst', text: 'BUM!', x: 0.76, y: 0.27, rot: -6, size: 400},
  {t: t('k', 'dibongkar'), d: 1.4, kind: 'tag', text: 'DIBONGKAR', x: 0.5, y: 0.12},
  {t: at('k', FALL_T + FALL_D), d: 0.9, kind: 'burst', text: 'BRUK!', x: 0.25, y: 0.3, rot: -8, size: 340},
  {t: t('l', 'lima'), d: Math.max(0.8, R.m - t('l', 'lima') - 0.15), kind: 'burst', text: '50+ TAHUN', x: 0.5, y: 0.2, rot: -4, size: 470},
  {t: at('m', 0.2), d: 2.4, kind: 'tag', text: 'CLEVELAND 5 AGUSTUS 1914', x: 0.5, y: 0.12},
  {t: t('n', 'satu'), d: 1.6, kind: 'tag', text: '1 SAKLAR', x: 0.5, y: 0.86},
  {t: t('n', 'listrik,'), d: 1.4, kind: 'burst', text: 'LISTRIK!', x: 0.75, y: 0.3, rot: 5, size: 380},
  {t: at('o', BOOM_T.o), d: 1.0, kind: 'burst', text: 'BUM!', x: 0.25, y: 0.3, rot: -6, size: 400},
];
