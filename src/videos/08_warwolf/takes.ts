// Camera for "Warwolf" v1: 15 shots, each with its own camera idea (cloth ECU pull-out, crane over the ridge, arc round the king, over-the-shoulder from the courtyard, track along the
// engines, low table plan, orbit round the rising machine, timeline rail track, church + scaffold, top-down route map, profile with leader-line labels, chase cam on the stone,
// two manuscripts, gate + escort track, tilt-up hero, the wink). Every key is SHARP (dof 0), no whip blur; hard cuts on key words; moves only where the action moves.
import {K, type Take, type Kick, type Flash, type Props, type Setup, type Size} from '../../engine/camera/takes_api';
import {T, shotEndReal} from '../../engine/core/clock';
import {stoneAt} from '../../engine/kits/castle/castleGeom';
import {SHOT_REAL as R} from './timeline';
import {EDW, RM, CH, WT, K_S1, K_S2, K_T0, K_RATE, H_T0} from './stage';
const k = (at: number, sub: string | string[], size: Size, az: number, el: number, fov: number, o: Partial<Setup> = {}) => K(at, sub, size, az, el, fov, {dof: 0, smooth: 0, track: 0, ...o});
const HARD = {lead: 0.02, dur: 0.03, smooth: 0, track: 0};
const t = (shot: string, word: string, n = 1) => T(shot, word, n);
const at = (shot: string, sec: number) => R[shot] + sec;
export const PROPS: Props = {
  flagCloth: [[-9.0, 9.7, -49.0], [0.75, 0.5, 0.2]],
  campWide: [[-12, 5, -26], [11, 5, 10]], campMid: [[-16, 2.4, -14], [10, 3, 8]],
  gate: [[0, 5, -46.3], [5.5, 5.5, 1.0]], path: [[0, 1.3, -42], [5, 1.3, 3.2]],
  defRow: [[-9.8, 8.0, -49.2], [2.3, 1.2, 0.6]], mangL: [[-22.5, 1.9, -32], [5.8, 2.4, 2.4]], mangR: [[25, 1.9, -31], [5.4, 2.4, 2.4]], defDust: [[10.5, 8.2, -49.2], [0.8, 1.0, 0.4]],
  planTable: [RM(0, 0.99, 0.9), [1.6, 0.12, 1.0]],
  wwAll: [[8, 8, -17.5], [2.2, 10.5, 9.5]], wwArm: [[8, 7, -19], [1.5, 5.5, 5.5]], wwLaunch: [[8, 10, -24], [4.5, 10, 6]], wwBase: [[8, 2.4, -20], [3, 2.4, 5]], wwTop: [[8, 11, -20], [3, 9, 6]],
  wwFar: [[7.2, 9, -20], [3, 10.5, 5]], wallGuards: [[-9, 8.2, -49], [3.6, 1.2, 0.8]], rail: [[-6, 2.6, -7.5], [10, 1.8, 1.5]], railL: [[-11.5, 2.6, -7.5], [4, 1.8, 1.2]], railR: [[-1.5, 2.6, -7.5], [4, 1.8, 1.2]],
  church: [CH(0, 4.8, 4.0), [6.8, 4.8, 2.4]], scaff: [CH(-2.6, 3.7, 4.85), [2.2, 1.5, 1.0]],
  mapTable: [RM(0, 0.99, 0.9), [1.75, 0.08, 1.1]], mapMid: [RM(0, 1.0, 0.9), [1.1, 0.3, 0.7]],
  desk: [RM(-1.35, 1.06, 0.92), [0.62, 0.34, 0.52]], docs: [RM(0, 1.75, 0.55), [2.45, 0.85, 0.5]], docA: [RM(1.15, 1.75, 0.55), [0.85, 0.85, 0.2]], docB: [RM(-1.15, 1.75, 0.55), [0.85, 0.85, 0.2]],
  hole1: [[8, 5.2, -48], [2.8, 2.8, 1.0]], holeBoth: [[8, 4.2, -50], [3.2, 4.2, 4]],
  hero: [[8, 8.5, -20], [3.2, 9.5, 5.5]],
};
// the chase cam: three framings of the flying stone (release, mid-flight, the wall); fire time -> local second of shot k
const fk = (fire: number) => stoneAt(fire).p, sk = (fire: number) => K_T0 + fire / K_RATE;
const RELk = 1.34, F1 = fk(RELk + 0.05), F2 = fk(RELk + 0.7), F3 = fk(RELk + 1.35);
const near = (p: [number, number, number], r: number): [[number, number, number], number] => [p, r];
PROPS.stoneA = near(F1, 3.2); PROPS.stoneB = near(F2, 3.4); PROPS.stoneC = near(F3, 3.2);
export const TAKES: Take[] = [
  {name: 'a', why: 'hook: the white cloth in extreme close-up, pull out to the waving defender, hard cut to the king, then a closer cut on his slam', keys: [
    k(R.a, 'prop:flagCloth', 'ECU', 0, -4, 34, {push: 1.0, ecu: true}),
    k(t('a', 'putih') - 0.15, 'defender2', 'MS', 6, -4, 46, {push: 1.04, move: 'dolly', lead: 0.05, dur: 0.9}),
    k(t('a', 'raja') - 0.12, 'edward', 'MS', 8, -3, 44, {push: 1.05, ...HARD}),
    k(t('a', 'menolaknya') - 0.2, 'edward', 'MCU', -8, -2, 38, {push: 1.06, ...HARD})]},
  {name: 'b', why: 'crane up from behind the ridge: grass, then the camp and the misty castle appear; a push-in over the tents', keys: [
    k(R.b, 'prop:campWide', 'FS', 0, 0.5, 54, {push: 1.0, crane: 13}),
    k(t('b', 'panas') - 0.2, 'prop:campMid', 'FS', -6, 7, 50, {push: 1.04, move: 'dolly', lead: 0.05, dur: 1.3})]},
  {name: 'c', why: 'arc round the pointing king (castle behind), then a wide with the gatehouse over his shoulder', keys: [
    k(R.c, 'edward', 'WS', -32, 3, 58, {push: 1.04, arc: 58}),
    k(t('c', 'Stirling') - 0.35, 'edward', 'WS', 0, 2, 58, HARD)]},
  {name: 'd', why: 'over the defenders\' shoulders from the courtyard, the engines fire and the camera pans along them, a defender shrugs the dust off', keys: [
    k(R.d, 'prop:defRow', 'MS', 6, 4, 50, {push: 1.03}),
    k(t('d', 'belasan') - 0.2, 'prop:mangL', 'MS', 8, 4, 48, {push: 1.02, ...HARD}),
    k(t('d', 'lempar') - 0.05, 'prop:mangR', 'MS', -14, 4, 48, {push: 1.03, move: 'pan', lead: 0.02, dur: 0.9}),
    k(t('d', 'tembok') - 0.15, 'prop:defDust', 'MCU', 0, -6, 40, {push: 1.06, ...HARD})]},
  {name: 'e', why: 'war tent: push-in on the impatient king, low across the plan table as the wooden markers appear, back to the king', keys: [
    k(R.e, 'edward', 'MCU', 0, 9, 40, {push: 1.07}),
    k(t('e', 'mesin') - 0.25, 'prop:planTable', 'CU', 0, 24, 60, {push: 1.04, ...HARD}),
    k(t('e', 'terbesar') - 0.25, ['edward', 'engineer'], 'MS', -10, 3, 55, {push: 1.03, ...HARD})]},
  {name: 'f', why: 'orbit round the Warwolf as it rises, then a lateral track along the month pennants APR - MEI - JUN - JUL', keys: [
    k(R.f, 'prop:wwAll', 'FS', -44, 5, 58, {push: 1.0, arc: 78}),
    k(t('f', 'setidaknya') - 0.25, 'prop:railL', 'CU', 0, 3, 50, {push: 1.0, ...HARD}),
    k(t('f', 'tiga') - 0.1, 'prop:railR', 'CU', 0, 3, 50, {push: 1.0, move: 'dolly', lead: 0.1, dur: 1.4})]},
  {name: 'g', why: 'church: the lead peels off the roof, low on the scaffold carpenter; then top-down on the war table where the route lines draw themselves', keys: [
    k(R.g, 'prop:church', 'MS', 14, 4, 56, {push: 1.0, crane: 3}),
    k(t('g', 'dilucuti') - 0.25, 'prop:scaff', 'MS', 0, -6, 44, {push: 1.04, ...HARD}),
    k(t('g', 'puluhan') - 0.25, 'prop:mapTable', 'MS', 0, 74, 70, {push: 1.04, ...HARD}),
    k(t('g', 'Stirling') - 0.45, 'prop:mapMid', 'MS', 18, 50, 70, {push: 1.03, move: 'dolly', lead: 0.1, dur: 0.9})]},
  {name: 'h', why: 'profile of the cocked Warwolf with leader-line labels; the arm swings (close), the stone leaves toward the castle (wide from behind)', keys: [
    k(R.h, 'prop:wwAll', 'FS', -88, 4, 58, {push: 1.0}),
    k(t('h', 'lengan') - 0.2, 'prop:wwArm', 'MS', -72, 6, 52, {push: 1.0, move: 'dolly', lead: 0.05, dur: 0.7}),
    k(t('h', 'batu') - 0.3, 'prop:wwLaunch', 'FS', -22, 9, 56, {push: 1.0, ...HARD})]},
  {name: 'i', why: 'high wall POV: the Warwolf looms behind the wall guard; then the guards on the wall, and Oliphant drops his sword and raises the white flag', keys: [
    k(R.i, 'prop:wwFar', 'FS', 180, 1, 50, {push: 1.04}),
    k(t('i', 'komandan') - 0.2, 'prop:wallGuards', 'MS', 6, 5, 50, {push: 1.03, ...HARD}),
    k(t('i', 'menyerah') - 0.35, 'oliphant', 'MCU', 0, -10, 36, {push: 1.07, ...HARD})]},
  {name: 'j', why: 'the messenger with the white flag at the king\'s tent, a stamp lands; a tele close-up of the king pointing at the machine in the distance', keys: [
    k(R.j, ['defender2', 'edward'], 'MS', -8, 2, 48, {push: 1.03}),
    k(t('j', 'Senjata') - 0.25, 'edward', 'MCU', -52, 3, 32, {push: 1.07, ...HARD})]},
  {name: 'k', why: 'scriptorium: the page being written; cut to the cocked machine, the arm swings, a chase cam follows the stone through the wall, hold on the hole', keys: [
    k(R.k, 'prop:desk', 'CU', 0, 26, 36, {push: 1.1}),
    k(at('k', t('k', 'batu') - R.k - 0.05), 'prop:wwAll', 'FS', -76, 5, 62, {push: 1.0, ...HARD}),
    k(at('k', sk(RELk)), 'prop:stoneA', 'WS', 28, 10, 52, {push: 1.0, move: 'dolly', lead: 0.06, dur: 0.4}),
    k(at('k', sk(RELk + 0.7)), 'prop:stoneB', 'WS', -22, 7, 52, {push: 1.0, move: 'dolly', lead: 0.0, dur: 0.5}),
    k(at('k', sk(RELk + 1.3)), 'prop:stoneC', 'WS', 18, 5, 50, {push: 1.0, move: 'dolly', lead: 0.0, dur: 0.4}),
    k(at('k', K_S1 + 0.05), 'prop:hole1', 'MS', 20, 4, 46, {push: 1.06, ...HARD})]},
  {name: 'l', why: 'two manuscripts: BEFORE vs AFTER the surrender (pan to the second), then the two scribes argue', keys: [
    k(R.l, 'prop:docs', 'MS', 0, 0, 62, {push: 1.05}),
    k(t('l', 'setelah') - 0.15, 'prop:docA', 'CU', 6, 2, 36, {push: 1.06, move: 'dolly', lead: 0.1, dur: 0.6}),
    k(t('l', 'Rinciannya') - 0.12, ['scribe', 'cleric'], 'MS', 5, 3, 46, {push: 1.04, ...HARD})]},
  {name: 'm', why: 'the gate opens and the defenders file out under the white flags; then a lateral track with Oliphant between two knights', keys: [
    k(R.m, 'prop:gate', 'MS', 0, 3, 50, {push: 1.0, crane: 4}),
    k(t('m', 'Stirling') - 0.2, 'prop:path', 'MS', 0, 4, 46, {push: 1.03, move: 'dolly', lead: 0.05, dur: 1.0}),
    k(t('m', 'Oliphant') - 0.15, ['oliphant', 'knight'], 'MS', -70, 2, 44, {push: 1.0, track: 10, ...HARD}),
    k(t('m', 'London') - 0.5, 'oliphant', 'MCU', -58, 3, 38, {push: 1.04, track: 10, move: 'dolly', lead: 0.05, dur: 0.9})]},
  {name: 'n', why: 'hero tilt-up: from the beam foot to the wolf banner at the top', keys: [
    k(R.n, 'prop:wwBase', 'MCU', -22, -3, 52, {push: 1.0}),
    k(t('n', 'dijuluki') - 0.1, 'prop:hero', 'FS', -30, 8, 56, {push: 1.04, move: 'dolly', lead: 0.05, dur: 1.5})]},
  {name: 'o', why: 'the messenger offers the flag, the king points at the machine; the wink, the arm swings and the stone leaves the frame', keys: [
    k(R.o, ['defender2', 'edward'], 'MS', -4, 2, 48, {push: 1.03}),
    k(t('o', 'barunya') - 0.35, 'edward', 'MCU', -58, 4, 32, {push: 1.06, ...HARD})]},
];
export const KICKS: Kick[] = [
  {t: at('a', t('a', 'menolaknya') - R.a - 0.07), a: 1.0, z: 0.04}, {t: at('e', t('e', 'tak') - R.e - 0.1 + 0.55), a: 0.9, z: 0.03}, {t: at('h', H_T0 + 0.05), a: 0.7, z: 0.02},
  {t: at('k', K_S1), a: 1.6, z: 0.07}, {t: at('k', K_S2), a: 1.2, z: 0.05}, {t: at('j', t('j', 'menolak') - R.j - 0.1), a: 1.0, z: 0.04}, {t: at('o', 3.5), a: 0.8, z: 0.03},
];
export const WHIPS: {t: number; s: number}[] = [];   // none: hard cuts only (no blurred frames)
export const FLASHES: Flash[] = [{t: at('k', K_S1), a: 0.35}, {t: at('k', K_S2), a: 0.28}, {t: t('m', '24') - 0.05, a: 0.25}, {t: t('n', 'Warwolf') - 0.05, a: 0.3}];
type Ov = {t: number; d: number; kind: 'burst' | 'tag' | 'drop' | 'q'; text?: string; x: number; y: number; rot?: number; size?: number; color?: string; fg?: string};
const END = (shot: string) => shotEndReal(shot);
const dur = (shot: string, a: number, d: number) => Math.max(0.5, Math.min(d, END(shot) - a - 0.1));
const tag = (shot: string, a: number, text: string, d = 1.8, y = 0.12): Ov => ({t: a, d: dur(shot, a, d), kind: 'tag', text, x: 0.5, y});
const burst = (shot: string, a: number, text: string, d: number, x: number, y: number, rot: number, size: number): Ov => ({t: a, d: dur(shot, a, d), kind: 'burst', text, x, y, rot, size});
export const OVERLAYS: Ov[] = [   // size is in px at 1080 wide; tags sit at the top (y .12) except over close-ups of a head (y .84, under the caption)
  burst('a', t('a', 'menolaknya') - 0.12, 'DITOLAK!', 1.4, 0.72, 0.16, -6, 360),
  tag('b', R.b + 0.15, 'SKOTLANDIA · 1304', 2.6),
  tag('c', t('c', 'Kastil'), 'KASTIL STIRLING', 1.8),
  burst('d', t('d', 'puluhan'), '± 30 PEMBELA', 1.5, 0.74, 0.13, 4, 340),
  tag('d', t('d', 'belasan'), '12–13 MESIN LEMPAR', 1.9),
  tag('e', t('e', 'memesan'), 'PESANAN RAJA', 1.5),
  burst('e', t('e', 'terbesar'), 'DISEBUT TERBESAR', 1.7, 0.5, 0.2, -3, 330),
  burst('f', t('f', 'Lima'), '5 TUKANG KAYU', 1.3, 0.74, 0.13, 4, 320),
  burst('f', t('f', 'lima', 2) - 0.05, '+ 50 PEKERJA', 1.2, 0.74, 0.25, -4, 320),
  tag('f', t('f', 'setidaknya') + 0.15, '≥ 3 BULAN', 1.5, 0.83),
  tag('g', R.g + 0.15, 'ATAP GEREJA', 1.8),
  tag('g', t('g', 'puluhan') - 0.05, 'PETA SKEMA, BUKAN SKALA', 2.4),
  tag('h', R.h + 0.1, 'CARA KERJA', 1.4),
  burst('h', t('h', 'melesat') - 0.1, 'MELESAT!', 0.7, 0.72, 0.2, -5, 340),
  tag('i', t('i', 'komandan'), 'KOMANDAN OLIPHANT', 1.8),
  burst('i', t('i', 'menyerah') - 0.1, 'MENYERAH', 1.2, 0.5, 0.2, -3, 330),
  burst('j', t('j', 'menolak') - 0.05, 'DITOLAK!', 1.3, 0.72, 0.16, -6, 360),
  tag('j', t('j', 'diuji'), 'UJI DULU', 1.2, 0.83),
  tag('k', R.k + 0.1, 'VERSI SATU KRONIK', 2.4),
  burst('k', t('k', 'dua'), '2 TEMBOK', 1.6, 0.72, 0.17, 5, 340),
  tag('l', R.l + 0.1, 'SUMBER LAIN', 2.2),
  {t: t('l', 'diperdebatkan') - 0.1, d: dur('l', t('l', 'diperdebatkan') - 0.1, 1.4), kind: 'q', text: '?', x: 0.84, y: 0.12, size: 260},
  tag('l', t('l', 'Rinciannya'), 'DIPERDEBATKAN', 1.8),
  burst('m', t('m', '24'), '24 JULI 1304', 1.8, 0.5, 0.14, -3, 380),
  tag('m', t('m', 'London'), 'LONDON', 1.1, 0.83),
  burst('n', t('n', 'Warwolf'), 'WARWOLF', 1.4, 0.5, 0.15, -3, 420),
  tag('n', t('n', 'Serigala'), 'SI SERIGALA PERANG', 1.5, 0.83),
  burst('o', t('o', 'ditolak') - 0.05, 'DITOLAK', 1.1, 0.72, 0.17, -6, 340),
  tag('o', t('o', 'dicoba') - 0.2, 'COBA DULU!', 1.0, 0.83),
];
void EDW; void WT;
