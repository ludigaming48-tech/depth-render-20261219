// Camera for "Tiang barber" v5: 18 sentence-level shots of 2-6 s; each shot is a different camera idea (wide -> push, low angle, orbit, pan across stations, top-down insert, pull-out), cuts on key words.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T, W} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const RX = 160;
export const PROPS: Props = {
  pole: [[-18.6, 1.0, 4.9], [0.35, 0.95, 0.35]],
  basinA: [[RX + 2.1, 0.2, 0.9], [0.32, 0.25, 0.32]],
  basinE: [[RX + 0.6, 0.2, 0.55], [0.32, 0.25, 0.32]],
  basinH: [[RX - 0.1, 0.2, -0.3], [0.32, 0.25, 0.32]],
  scroll40: [[RX, 1.45, 0.4], [0.55, 0.55, 0.1]],
  sigDarah: [[RX, 1.9, -2.95], [0.95, 0.55, 0.1]],
  signsurg: [[20.5, 2.4, 4.4], [1.0, 0.4, 0.1]],
  signtb: [[-19.0, 2.38, 5.8], [0.5, 0.3, 0.1]],
  signop: [[-18.05, 1.55, 5.05], [0.45, 0.2, 0.1]],
  tooth: [[RX + 0.9, 1.4, 0.0], [0.5, 0.5, 0.5]],
};
const t = (shot: string, word: string) => T(shot, word);
export const TAKES: Take[] = [
  {name: 'a', why: 'hook: barber shaves, then razor + customer panic, cut to the basin', keys: [K(R.a, ['oldman', 'goldman'], 'MS', 12, 5, 44, {push: 1.05}), K(t('a', 'mengambil') - 0.1, 'prop:basinA', 'CU', 8, 26, 40, {push: 1.06}), K(t('a', 'darahmu') + 0.3, 'oldman', 'MCU', -8, 3, 40, {push: 1.05})]},
  {name: 'b', why: 'wide hall, push to the preacher low, slam, clergy cringe', keys: [K(R.b, ['preacher', 'teacher', 'banker', 'oldman'], 'FS', 0, 7, 54, {push: 1.04}), K(t('b', 'Gereja') - 0.1, 'preacher', 'MCU', 0, -5, 38, {push: 1.05}), K(t('b', 'rohaniwan'), ['teacher', 'banker', 'oldman'], 'MS', 8, 4, 52, {push: 1.04})]},
  {name: 'c', why: 'barber thinks, razor, then slash: TUKANG CUKUR', keys: [K(R.c, 'goldman', 'MCU', 14, 3, 40, {push: 1.04}), K(t('c', 'pisau'), 'arms:goldman', 'CU', -12, 4, 40, {push: 1.05}), K(t('c', 'Tukang') - 0.1, 'goldman', 'MS', -6, -4, 46, {push: 1.08})]},
  {name: 'd', why: 'three stations: pan across shave, tooth, bandage', keys: [K(R.d, ['oldman', 'goldman'], 'MS', 8, 4, 46, {push: 1.03}), K(t('d', 'Mencabut') - 0.35, ['youngman', 'nurse'], 'MS', 0, 4, 46, {move: 'dolly', lead: 0.0, dur: 0.5, push: 1.03}), K(t('d', 'Mengobati') - 0.35, ['woman', 'banker'], 'MS', -8, 4, 46, {move: 'dolly', lead: 0.0, dur: 0.5, push: 1.03})]},
  {name: 'e', why: 'bloodletting: top-down basin then pull back to the patient', keys: [K(R.e, 'prop:basinE', 'CU', 4, 40, 40, {push: 1.05}), K(t('e', 'populer:') - 0.1, ['oldman', 'goldman'], 'MS', -10, 4, 46, {push: 1.04}), K(t('e', 'mengeluarkan') - 0.2, 'prop:basinE', 'CU', 6, 30, 40, {move: 'pullpush', lead: 0.0, dur: 0.5, push: 1.06})]},
  {name: 'f', why: 'doctor lectures from below, then close on the chart', keys: [K(R.f, ['teacher', 'woman', 'youngman'], 'MS', -6, -3, 52, {push: 1.04}), K(t('f', 'penyakit'), 'prop:sigDarah', 'CU', 0, 0, 38, {push: 1.07})]},
  {name: 'g', why: 'patient grips the staff, tourniquet, veins pop', keys: [K(R.g, ['oldman', 'goldman'], 'MS', 12, 4, 46, {push: 1.04}), K(t('g', 'urat') - 0.2, 'arms:oldman', 'CU', 14, 6, 40, {push: 1.07}), K(t('g', 'menonjol.') - 0.2, 'oldman', 'MCU', -8, 3, 40, {push: 1.06})]},
  {name: 'h', why: 'the cut, then the basin fills', keys: [K(R.h, ['oldman', 'goldman'], 'MS', -10, 4, 46, {push: 1.07}), K(t('h', 'Darah') - 0.1, 'prop:basinH', 'CU', 6, 34, 40, {push: 1.08})]},
  {name: 'i', why: 'barber walks the staff out, the pole is born, orbit, crowd, sign', keys: [K(R.i, 'goldman', 'MS', 18, 3, 48, {push: 1.0}), K(t('i', 'toko.') - 0.35, 'prop:pole', 'MS', 12, 4, 44, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.0}), K(t('i', 'Merah') - 0.1, 'prop:pole', 'MS', -14, 3, 44, {move: 'arc', lead: 0.2, dur: 1.4, push: 1.02, arc: 40}), K(t('i', 'tahu:') - 0.9, ['man', 'woman', 'youngman'], 'MS', 0, 4, 54, {push: 1.04}), K(t('i', 'tukang') - 0.1, ['goldman', 'prop:signtb'], 'MS', 8, 3, 46, {push: 1.04})]},
  {name: 'j1', why: 'insert: 1540 scroll, stamp hits', keys: [K(R.j1, 'prop:scroll40', 'CU', 8, 8, 40, {push: 1.08})]},
  {name: 'j2', why: 'guild hall: both walk in, shake hands, banker stamps', keys: [K(R.j2, ['goldman', 'nurse', 'banker'], 'FS', 0, 6, 52, {push: 1.03}), K(t('j2', 'tukang') - 0.1, ['goldman', 'nurse'], 'MS', 4, 3, 46, {move: 'dolly', lead: 0, dur: 0.6, push: 1.05}), K(t('j2', 'dalam') - 0.1, 'banker', 'MCU', 0, 22, 40, {push: 1.07})]},
  {name: 'k', why: 'low angle: two men squeeze through one door', keys: [K(R.k, ['goldman', 'nurse'], 'MS', 8, -4, 46, {push: 1.07}), K(t('k', 'berbagi') - 0.1, ['goldman', 'nurse'], 'MCU', -6, 2, 40, {push: 1.08})]},
  {name: 'l1', why: 'insert: 1745 scroll', keys: [K(R.l1, 'prop:scroll40', 'CU', -8, 6, 40, {push: 1.08})]},
  {name: 'l2', why: 'surgeons stomp off; whip to their new building', keys: [K(R.l2, ['nurse', 'banker'], 'FS', 14, 4, 58, {push: 1.02, track: 2}), K(R.l2 + 1.755, ['nurse', 'banker'], 'FS', 0, 8, 56, {push: 1.02, track: 2})]},
  {name: 'm1', why: 'barber drops the razor, sags', keys: [K(R.m1, 'goldman', 'MCU', 10, 3, 40, {push: 1.07}), K(t('m1', 'membedah.') - 0.3, 'goldman', 'MS', -8, 3, 46, {push: 1.04})]},
  {name: 'm2', why: 'but the pole stays: low angle hero', keys: [K(R.m2, ['goldman', 'prop:pole'], 'MS', 14, -4, 48, {push: 1.06})]},
  {name: 'n', why: 'historians argue; cut to the pole: real', keys: [K(R.n, ['teacher', 'oldman', 'banker'], 'MS', 0, 4, 54, {push: 1.04}), K(t('n', 'Tapi') - 0.1, 'prop:pole', 'CU', 14, 4, 40, {push: 1.1})]},
  {name: 'o', why: 'golden hour: street scene then the sign changes, pull back', keys: [K(R.o, ['goldman', 'prop:pole'], 'MS', -12, 5, 50, {push: 1.03}), K(t('o', 'mengiklankan') - 0.1, ['goldman', 'prop:signop'], 'MS', 10, 3, 48, {push: 1.04}), K(t('o', 'lagi') - 0.2, ['goldman', 'prop:pole'], 'FS', -10, 6, 52, {move: 'pullpush', lead: 0.3, dur: 2.2, push: 1.0})]},
];
const hit = (shot: string, startLf: number, n = 1) => Array.from({length: n}, (_, i) => R[shot] + (startLf + 16 + 26 * i) / 30);
export const KICKS: Kick[] = [
  ...hit('b', W('b', 'melarang') - 4, 2).map((x) => ({t: x, a: 1.4, z: 0.04})),
  {t: R.c + (W('c', 'Tukang') - 3 + 10) / 30, a: 1.2, z: 0.04},
  {t: R.h + (W('h', 'sayatan.') - 8 + 11) / 30, a: 1.3, z: 0.05},
  {t: R.j2 + (W('j2', 'serikat.') - 4 + 16) / 30, a: 1.5, z: 0.05},
  {t: t('k', 'pintu.'), a: 1.0, z: 0.03},
  ...hit('m2', W('m2', 'pernah') - 4, 1).map((x) => ({t: x, a: 1.3, z: 0.04})),
  {t: t('n', 'nyata.'), a: 1.2, z: 0.04},
];
export const WHIPS: Whip[] = [R.b, R.i, R.j1, R.k, R.l2 + 1.75, R.m2, R.n, R.o].map((x) => ({t: x, s: 0.9}));
export const FLASHES: Flash[] = [{t: R.i + 2.3, a: 0.6}, {t: R.j2 + (W('j2', 'serikat.') - 4 + 16) / 30, a: 0.5}, {t: t('n', 'nyata.'), a: 0.5}, {t: R.h + (W('h', 'sayatan.') - 8 + 11) / 30, a: 0.7}];
type Ov = {t: number; d: number; kind: 'burst' | 'tag' | 'drop' | 'q'; text?: string; x: number; y: number; rot?: number; size?: number; color?: string; fg?: string};
const hb = (shot: string, startLf: number) => hit(shot, startLf)[0];
export const OVERLAYS: Ov[] = [
  {t: t('a', 'darahmu') + 0.1, d: 1.0, kind: 'drop', x: 0.82, y: 0.3, size: 130},
  {t: R.b + 0.15, d: 1.6, kind: 'tag', text: 'ABAD KE-12', x: 0.2, y: 0.12, rot: -3},
  {t: hb('b', W('b', 'melarang') - 4), d: 1.0, kind: 'burst', text: 'DILARANG!', x: 0.76, y: 0.3, rot: 6},
  {t: t('c', 'Siapa'), d: 1.7, kind: 'q', text: '?', x: 0.8, y: 0.28},
  {t: R.c + (W('c', 'Tukang') - 3 + 10) / 30, d: 1.1, kind: 'burst', text: 'TUKANG CUKUR!', x: 0.74, y: 0.3, rot: -5},
  {t: t('d', 'mencukur.'), d: 1.0, kind: 'tag', text: 'MENCUKUR', x: 0.5, y: 0.14},
  {t: t('d', 'Mencabut'), d: 1.0, kind: 'tag', text: 'CABUT GIGI', x: 0.5, y: 0.14},
  {t: t('d', 'Mengobati'), d: 1.1, kind: 'tag', text: 'OBATI LUKA', x: 0.5, y: 0.14},
  {t: t('e', 'populer:'), d: 1.0, kind: 'tag', text: 'PALING POPULER', x: 0.5, y: 0.13},
  {t: t('e', 'darah.'), d: 0.9, kind: 'burst', text: 'DARAH!', x: 0.76, y: 0.3, rot: 5},
  {t: t('g', 'menonjol.'), d: 1.3, kind: 'tag', text: 'URAT MENONJOL', x: 0.5, y: 0.13},
  {t: R.h + (W('h', 'sayatan.') - 8 + 11) / 30, d: 0.9, kind: 'burst', text: 'SRET!', x: 0.25, y: 0.3, rot: -8},
  {t: R.j1 + 0.2, d: 1.6, kind: 'tag', text: 'INGGRIS 1540', x: 0.5, y: 0.14},
  {t: R.j2 + (W('j2', 'serikat.') - 4 + 16) / 30, d: 1.1, kind: 'burst', text: 'SERIKAT!', x: 0.75, y: 0.28, rot: 5},
  {t: t('k', '200'), d: 1.6, kind: 'burst', text: '200 TAHUN', x: 0.5, y: 0.2, rot: -4, size: 470},
  {t: R.l1 + 0.2, d: 1.8, kind: 'tag', text: 'TAHUN 1745', x: 0.5, y: 0.14},
  {t: t('l2', 'perkumpulan'), d: 1.4, kind: 'tag', text: 'PERKUMPULAN SENDIRI', x: 0.5, y: 0.13},
  {t: hb('m2', W('m2', 'pernah') - 4), d: 1.2, kind: 'burst', text: 'TETAP!', x: 0.25, y: 0.28, rot: -6},
  {t: t('n', 'berdebat.'), d: 1.2, kind: 'q', text: '?', x: 0.2, y: 0.25}, {t: t('n', 'berdebat.') + 0.15, d: 1.1, kind: 'q', text: '?', x: 0.5, y: 0.18}, {t: t('n', 'berdebat.') + 0.3, d: 1.0, kind: 'q', text: '?', x: 0.8, y: 0.25},
  {t: t('n', 'nyata.'), d: 1.0, kind: 'burst', text: 'NYATA!', x: 0.76, y: 0.3, rot: 5},
];
