// Camera for "Pasir Basah" v1: 15 shots, each with its own camera idea (mural ECU -> hook, EWS pull-out, tilt-up reveal, low-angle crew, top-down crew,
// along-the-line walk, tomb trio, lab wide -> tray -> gauge -> chart, orbit around the grains, sandcastle). Every key is SHARP (dof 0), no whip blur;
// hard cuts on key words; moves only where the action moves.
import {K, type Take, type Kick, type Flash, type Props, type Setup, type Size} from '../../engine/camera/takes_api';
import {T, shotEndReal} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {HITCH, SXAT, PXAT, HOOK_G, TB, LB, GR, BC, Q} from './stage';
const k = (at: number, sub: string | string[], size: Size, az: number, el: number, fov: number, o: Partial<Setup> = {}) => K(at, sub, size, az, el, fov, {dof: 0, smooth: 0, track: 0, ...o});
const HARD = {lead: 0.02, dur: 0.03, smooth: 0, track: 0};
const t = (shot: string, word: string, n = 1) => T(shot, word, n);
const pxG = PXAT('g', t('g', 'menuang') - R.g), sxD = SXAT('d', 2.5), sxF = 0, sxM = SXAT('m', t('m', 'menumpuk') - R.m + 0.4), sxE = SXAT('e', 2.8), sxB = SXAT('b', 2.0);
export const PROPS: Props = {
  muralPourer: [[97.36, 1.3, -3.34], [0.36, 0.5, 0.1]],
  panel0: [TB(-2.8, 1.45, -3.34), [1.35, 0.95, 0.1]], panel1: [TB(0, 1.45, -3.34), [1.35, 0.95, 0.1]], panel2: [TB(2.8, 1.45, -3.34), [1.35, 0.95, 0.1]],
  pourSpot: [[HOOK_G[0] + 0.14, 0.35, HOOK_G[2]], [0.3, 0.35, 0.3]],
  colossus: [[0.2, 2.6, 0], [1.3, 2.4, 1.0]],
  caravan: [[3, 1.6, 0], [10, 2.6, 2]],
  crewB: [[5.9 + sxB, 1.0, 0], [2.8, 0.8, 1.8]],
  qStatue: [Q(0, 2.3, 0.2), [1.2, 2.3, 1.1]], qBase: [Q(1.2, 1.3, 0.5), [0.9, 0.7, 0.6]], qGroup: [Q(0, 1.3, 2.4), [2.6, 1.0, 1.3]],
  crewD: [[HITCH(sxD) + 8.4, 1.0, 0], [3.6, 0.8, 1.8]], sledgeD: [[sxD + 1.0, 1.0, 0], [2.6, 1.0, 1.1]],
  wall: [[HITCH(sxF) + 0.9, 0.7, 0], [1.3, 0.8, 1.2]], wallLow: [[HITCH(sxF) + 1.0, 0.55, 0], [1.1, 0.65, 0.8]],
  crewE: [[sxE + 15.4, 1.0, 0], [7.5, 1.0, 1.8]], crewEn: [[sxE + 12.4, 1.0, 0], [3.0, 0.9, 1.8]],
  gPour: [[pxG + 0.7, 0.55, 0.05], [0.5, 0.55, 0.4]],
  archAll: [TB(1.3, 1.0, 1.3), [3.1, 1.0, 0.6]], archMid: [TB(1.3, 1.05, 1.0), [0.4, 0.65, 0.3]], archN: [TB(0.8, 1.05, 1.3), [0.45, 0.7, 0.3]],
  labAll: [LB(-1.3, 1.3, 1.4), [1.8, 1.0, 0.8]], bench: [LB(-0.4, 1.25, 1.7), [2.0, 0.55, 0.7]],
  tray: [LB(-0.2, 1.08, 1.85), [0.95, 0.22, 0.35]], gauge: [LB(0.72, 1.55, 1.9), [0.3, 0.3, 0.15]], chart: [LB(-1.45, 1.7, 1.8), [0.62, 0.36, 0.1]],
  grains: [GR(0, 1.0, 0), [1.8, 1.2, 1.0]],
  castle: [BC(-1.1, 1.0, 1.5), [0.95, 1.0, 0.8]], dry: [BC(2.0, 0.45, 1.6), [1.25, 0.5, 1.0]],
  sledgeM: [[sxM + 0.5, 1.9, 0], [3.0, 2.4, 1.5]],
};
const bt = t('a', 'menuang') - 0.05;
export const TAKES: Take[] = [
  {name: 'a', why: 'hook: the mural pourer in extreme close-up, hard cut to the real man at the same pose, the water hits the sand, tilt-up to the 58 t colossus', keys: [
    k(R.a, 'prop:muralPourer', 'ECU', 0, 0, 36, {push: 1.04, ecu: true}),
    k(bt, 'pourer', 'MS', 78, 2, 46, {push: 1.03, ...HARD}),
    k(t('a', 'pasir,') - 0.1, 'prop:pourSpot', 'CU', 25, 28, 38, {push: 1.05, ...HARD}),
    k(t('a', 'patung') - 0.35, ['pourer', 'prop:colossus'], 'FS', 80, 0, 64, {push: 1.0, crane: 12, sy: 0.2, ...HARD})]},
  {name: 'b', why: 'extreme wide of the valley: the Nile, palms, pyramids and the long caravan; slow pull-out, then close on the sweating crew', keys: [
    k(R.b, 'prop:caravan', 'MS', 14, 8, 56, {push: 0.95, sy: -0.3}),
    k(t('b', 'tahun') - 0.1, 'prop:crewB', 'MS', 58, 2, 46, {push: 1.03, ...HARD})]},
  {name: 'c', why: 'quarry: the governor orders, tilt-up reveal of the colossus, scale with the stonecutter, the chisel strike', keys: [
    k(R.c, 'noble', 'MS', -12, 2, 46, {push: 1.04}),
    k(t('c', 'patung') - 0.15, 'prop:qStatue', 'WS', 0, 2, 52, {push: 1.0, crane: 18, ...HARD}),
    k(t('c', 'tujuh') - 0.1, ['noble', 'overseer', 'prop:qBase'], 'MS', 15, 3, 46, {push: 1.03, ...HARD}),
    k(t('c', 'makamnya') - 0.2, ['puller3', 'prop:qBase'], 'MCU', 30, 3, 38, {push: 1.05, ...HARD})]},
  {name: 'd', why: 'the haul: low front view of ten straining men, the sledge nose, the sledge from behind', keys: [
    k(R.d, 'prop:crewD', 'FS', 62, 2, 52, {push: 1.03}),
    k(t('d', 'diseret') - 0.1, 'prop:sledgeD', 'MS', 28, 4, 46, {push: 1.04, ...HARD}),
    k(t('d', 'kereta') - 0.1, 'prop:sledgeD', 'FS', -38, 3, 50, {push: 1.03, ...HARD})]},
  {name: 'e', why: 'tomb mural pan over the pullers, then the real crew in a lateral track, then straight down from above', keys: [
    k(R.e, 'prop:panel1', 'MS', 0, 0, 40, {push: 1.03}),
    k(t('e', 'menunjukkan') - 0.1, 'prop:panel2', 'MS', 0, 0, 40, {push: 1.04, ...HARD}),
    k(t('e', '172') - 0.05, 'prop:crewEn', 'FS', 0, 4, 50, {push: 1.0, ...HARD}),
    k(t('e', 'tali.') - 0.5, 'prop:crewEn', 'MS', 28, 26, 46, {push: 1.04, ...HARD})]},
  {name: 'f', why: 'the sand wall grows: sledge nose and ropes, close on the pile, the crew, the wall from a low angle', keys: [
    k(R.f, 'prop:wall', 'MS', 4, 3, 44, {push: 1.04}),
    k(t('f', 'menumpuk') - 0.1, 'prop:wallLow', 'CU', 6, 8, 40, {push: 1.08, ...HARD}),
    k(t('f', 'menahannya') - 0.1, 'prop:crewD', 'FS', 58, 2, 52, {push: 1.03, ...HARD}),
    k(t('f', 'tembok') - 0.1, 'prop:wall', 'MS', 8, 0, 40, {push: 1.05, ...HARD})]},
  {name: 'g', why: 'one man walks ahead and pours: front view with the crew behind him, then close on the jar and the dark wet strip', keys: [
    k(R.g, ['pourer', 'waterboy'], 'MS', 8, 2, 46, {push: 0.97}),
    k(t('g', 'menuang') - 0.1, ['prop:gPour', 'pourer'], 'MS', 12, 10, 42, {push: 1.04, ...HARD})]},
  {name: 'h', why: 'tomb: three experts, close on the middle one, pull back as all three shrug', keys: [
    k(R.h, 'prop:archAll', 'MS', 0, 2, 50, {push: 1.03}),
    k(t('h', 'ahli') - 0.1, 'prop:archMid', 'MCU', 6, 3, 38, {push: 1.05, ...HARD}),
    k(t('h', 'ritual') - 0.3, 'prop:archAll', 'MS', -8, 3, 50, {push: 1.0, ...HARD})]},
  {name: 'i', why: 'the lab: wide, the two physicists, the whole room', keys: [
    k(R.i, 'prop:labAll', 'MS', 0, 3, 48, {push: 1.03, sy: -0.15}),
    k(t('i', 'fisikawan') - 0.1, ['drsci', 'prof'], 'MS', 8, 3, 46, {push: 1.03, ...HARD}),
    k(t('i', 'laboratorium') - 0.2, 'prop:labAll', 'MS', -6, 4, 50, {push: 0.95, ...HARD})]},
  {name: 'j', why: 'the bench, the tray with the mini sledge, the force gauge', keys: [
    k(R.j, 'prop:bench', 'MS', 0, 14, 40, {push: 1.03}),
    k(t('j', 'kereta') - 0.1, 'prop:tray', 'CU', 0, 24, 36, {push: 1.1, ...HARD}),
    k(t('j', 'nampan') - 0.1, 'prop:gauge', 'CU', 8, 4, 34, {push: 1.04, ...HARD})]},
  {name: 'k', why: 'dry: the heap and the high needle; wet: the spray, the bar chart, the needle falls', keys: [
    k(R.k, 'prop:tray', 'CU', 0, 22, 36, {push: 1.06}),
    k(t('k', 'tarikannya') - 0.1, 'prop:gauge', 'CU', 6, 4, 34, {push: 1.04, ...HARD}),
    k(t('k', 'basah') - 0.15, ['prop:tray', 'drsci'], 'MS', -10, 14, 44, {push: 1.03, ...HARD}),
    k(t('k', 'turun') - 0.25, 'prop:chart', 'CU', 0, 3, 34, {push: 1.05, ...HARD}),
    k(t('k', 'separuh.') - 0.2, 'prop:gauge', 'CU', 6, 4, 34, {push: 1.04, ...HARD})]},
  {name: 'l', why: 'inside the sand: grains, then an orbit while the water bridges glue them, then pull back', keys: [
    k(R.l, 'prop:grains', 'MS', 15, 10, 46, {push: 1.05}),
    k(t('l', 'merekatkan') - 0.1, 'prop:grains', 'CU', -25, 5, 40, {push: 1.04, arc: 50, ...HARD}),
    k(t('l', 'jadi') - 0.1, 'prop:grains', 'MS', 40, 8, 50, {push: 0.95, ...HARD})]},
  {name: 'm', why: 'the mini sledge glides with no wall; cut to the colossus gliding with the happy crew', keys: [
    k(R.m, 'prop:tray', 'CU', 0, 20, 36, {push: 1.05}),
    k(t('m', 'menumpuk') - 0.1, 'prop:sledgeM', 'FS', 26, 3, 52, {push: 1.0, ...HARD})]},
  {name: 'n', why: 'tomb: the archaeologist doubts, the painted pourer, the mural again, a wink', keys: [
    k(R.n, 'prop:archN', 'MS', 0, 3, 44, {push: 1.04}),
    k(t('n', 'dugaan') - 0.1, 'prop:muralPourer', 'CU', 0, 0, 36, {push: 1.04, ecu: true, ...HARD}),
    k(t('n', 'lukisannya') - 0.2, 'prop:panel0', 'MS', 0, 0, 40, {push: 1.03, ...HARD}),
    k(t('n', 'cocok.') - 0.15, 'archaeo', 'MCU', -5, 3, 38, {push: 1.06, ...HARD})]},
  {name: 'o', why: 'beach: the kid, the sandcastle pops up, the dry pile slumps, the final wide', keys: [
    k(R.o, 'beachkid', 'MS', 10, 4, 46, {push: 1.04}),
    k(t('o', 'istana') - 0.1, 'prop:castle', 'MS', 0, 3, 46, {push: 1.04, ...HARD}),
    k(t('o', 'berdiri') - 0.1, 'prop:dry', 'CU', 15, 10, 40, {push: 1.05, ...HARD}),
    k(t('o', 'basah') - 0.25, ['beachkid', 'prop:castle'], 'FS', -10, 4, 52, {push: 0.95, ...HARD})]},
];
export const KICKS: Kick[] = [{t: bt + 0.05, a: 1.0, z: 0.04}, {t: t('c', 'makamnya'), a: 0.8, z: 0.03}, {t: t('f', 'tembok'), a: 1.4, z: 0.05}, {t: t('g', 'menuang') + 0.1, a: 0.6, z: 0.03}, {t: t('o', 'istana') + 0.15, a: 1.0, z: 0.04}];
export const WHIPS: {t: number; s: number}[] = [];   // none: hard cuts only (no blurred frames)
export const FLASHES: Flash[] = [{t: t('e', '172') - 0.05, a: 0.3}, {t: t('k', 'turun') - 0.25, a: 0.3}, {t: t('l', 'jadi'), a: 0.35}, {t: t('o', 'basah') - 0.05, a: 0.3}];
type Ov = {t: number; d: number; kind: 'burst' | 'tag' | 'drop' | 'q'; text?: string; x: number; y: number; rot?: number; size?: number; color?: string; fg?: string};
const END = (shot: string) => shotEndReal(shot);
const dur = (shot: string, at: number, d: number) => Math.max(0.5, Math.min(d, END(shot) - at - 0.1));
const tag = (shot: string, at: number, text: string, d = 1.8, y = 0.12): Ov => ({t: at, d: dur(shot, at, d), kind: 'tag', text, x: 0.5, y});
const burst = (shot: string, at: number, text: string, d: number, x: number, y: number, rot: number, size: number): Ov => ({t: at, d: dur(shot, at, d), kind: 'burst', text, x, y, rot, size});
export const OVERLAYS: Ov[] = [   // size is in px at 1080 wide; tags sit at the top (y .12) except over close-ups of a head (y .84, under the caption)
  burst('a', t('a', '58'), '58 TON', 1.6, 0.76, 0.13, 5, 340),
  tag('b', R.b + 0.1, 'MESIR ±1900 SM', 2.6),
  tag('c', R.c + 0.1, 'DJEHUTIHOTEP', 1.9),
  burst('c', t('c', 'tujuh'), '±6,8 M', 1.5, 0.76, 0.13, -4, 340),
  tag('d', R.d + 0.1, 'DISERET DI PASIR', 2.0),
  tag('d', t('d', 'kereta'), 'KERETA LUNCUR KAYU', 1.8),
  tag('e', R.e + 0.1, 'LUKISAN MAKAM', 1.9),
  burst('e', t('e', '172'), '172 PRIA', 1.6, 0.74, 0.13, 4, 360),
  tag('f', R.f + 0.1, 'PASIR KERING', 1.8),
  burst('f', t('f', 'tembok'), 'TEMBOK!', 1.2, 0.74, 0.26, -6, 420),
  tag('g', t('g', 'menuang'), 'MENUANG AIR', 1.2),
  {t: t('h', 'ritual'), d: dur('h', t('h', 'ritual'), 1.4), kind: 'q', text: '?', x: 0.84, y: 0.12, size: 260},
  tag('h', R.h + 0.1, 'KATA PARA AHLI', 1.9),
  tag('i', R.i + 0.1, 'UNIV. AMSTERDAM 2014', 2.6),
  tag('j', R.j + 0.1, 'NAMPAN PASIR', 1.6),
  tag('k', R.k + 0.1, 'PASIR KERING', 1.6),
  tag('k', t('k', 'basah'), 'PASIR BASAH', 1.5),
  burst('k', t('k', 'turun'), 'GAYA −50%', 1.8, 0.74, 0.13, -4, 360),
  burst('l', t('l', 'dua'), '2× LEBIH KERAS', 1.8, 0.5, 0.2, -4, 420),
  tag('l', t('l', 'merekatkan'), 'JEMBATAN AIR', 1.5),
  tag('m', R.m + 0.1, 'TAK LAGI MENUMPUK', 2.2),
  tag('n', t('n', 'dugaan'), 'BARU DUGAAN', 1.6),
  {t: t('n', 'sungguh'), d: dur('n', t('n', 'sungguh'), 1.2), kind: 'q', text: '?', x: 0.84, y: 0.12, size: 260},
  burst('o', t('o', 'istana') + 0.1, 'PLOP!', 1.0, 0.26, 0.26, -6, 380),
  tag('o', t('o', 'basah'), 'BASAH = KUAT', 1.5),
];
