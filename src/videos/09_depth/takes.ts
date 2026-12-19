// Camera for "Level kedalaman laut" v2: 13 shots, ~44 keys, 3 control-room intercuts (people react). The camera CHASES the cup down the water column (dynamic props follow the cup's path), enters the foam (interior zone), cuts into the
// sub cabins, rises with the cup. Every key is SHARP (dof 0), no whip blur; hard cuts on key words; moves only where the action moves; a bubble wipe hides the three place changes.
import {K, type Take, type Kick, type Flash, type Props, type PropBox, type Setup, type Size} from '../../engine/camera/takes_api';
import {T, shotEndReal} from '../../engine/core/clock';
import {RM, LEVELS, SIGN, SEABED, SURF, STAGE, STAGE_Y, TIT_C, TIT_Y, CABIN, FOAMP, depthY} from '../../engine/kits/ocean/oceanGeom';
import {SHOT_REAL as R} from './timeline';
import {cupAt, triestePos, dscPos, A_TIN, H_FOAM0, H_FOAM1, K_CAB0, L_CAB0, LAND, T_BREACH, CT_E0, CT_G0, CT_J0} from './stage';
const k = (at: number, sub: string | string[], size: Size, az: number, el: number, fov: number, o: Partial<Setup> = {}) => K(at, sub, size, az, el, fov, {dof: 0, smooth: 0, track: 0, ...o});
const HARD = {lead: 0.02, dur: 0.03, smooth: 0, track: 0};
/** a cut between two far-apart worlds (water column <-> an interior): on an exact frame boundary, no in-between frame */
const ZC = {lead: 0.0005, dur: 0.0005, smooth: 0, track: 0};
const qc = (x: number) => Math.ceil(x * 30 - 1e-6) / 30;
const t = (shot: string, word: string, n = 1) => T(shot, word, n);
const at = (shot: string, sec: number) => R[shot] + sec;
const cupAtF = (f: number) => cupAt(f / 30);
/** the cup and (optionally) one signboard in one box (clamped tall so a long gap does not pull the camera out) */
const withSign = (_n: number) => (f: number): PropBox => { const cs = cupAtF(f), c = cs.p, dn = cs.v[1] < -0.5, up = cs.v[1] > 0.5, x0 = Math.min(c[0] - 0.6, SIGN.x - SIGN.w / 2), x1 = Math.max(c[0] + 0.6, SIGN.x + SIGN.w / 2),
  y0 = c[1] - (dn ? 3.0 : 1.6), y1 = c[1] + (up ? 3.2 : dn ? 1.2 : 1.8);   // look ahead: down when it sinks (the sign comes up from below), up when it rises
  return [[(x0 + x1) / 2, (y0 + y1) / 2, 0], [(x1 - x0) / 2, (y1 - y0) / 2, 0.9]]; };
export const PROPS: Props = {
  cup: (f) => [cupAtF(f).p, [0.55, 0.55, 0.55]], cupBig: (f) => [cupAtF(f).p, [0.9, 0.9, 0.9]],
  cupSign1: withSign(1), cupSign2: withSign(2), cupSign3: withSign(3), cupSign4: withSign(4), cupSign5: withSign(5),
  cupTurtle: (f) => { const c = cupAtF(f).p; return [[c[0] + 1.3, c[1] - 0.4, 0.3], [2.2, 1.6, 1.0]]; },
  cupSq: (f) => { const c = cupAtF(f).p; return [[c[0] + 1.6, c[1] - 0.5, 0.4], [2.5, 1.6, 1.0]]; },
  cupGauge: (f) => { const c = cupAtF(f).p; return [[c[0] + 0.35, SEABED + 0.7, 0.1], [0.95, 0.85, 0.4]]; },
  ctrlWall: [RM(0.05, 3.2, -2.9), [1.6, 1.6, 0.2]],
  gauge: (f) => { const c = cupAtF(f); return [[c.p[0] + 0.5, c.p[1] + 0.1, c.p[2] + 0.1], [0.62, 0.34, 0.2]]; },
  gaugeJ: [[0.4, SEABED + 0.4, 0.1], [0.75, 0.38, 0.3]],
  tinyCup: [[-8.8, 1.05, -1.8], [0.7, 0.35, 0.3]], tableCup: [[-8.8, 1.05, -1.8], [0.7, 0.35, 0.3]], waterA: [[0, SURF, 0], [2.6, 1.4, 2.6]],
  lure: [[1.3, -60.4, -0.8], [0.9, 0.7, 0.6]], anglerAll: [[2.0, -62.0, -0.8], [3.4, 2.6, 1.6]],
  whale: (f) => { const ts = f / 30; return [[-16 + (ts - 19.4) * 11.2, -66 - (ts - 19.4) * 4.3, -4], [4.4, 1.7, 1.6]]; },
  titBow: [[TIT_C[0] + 6.0, TIT_Y + 6.0, TIT_C[2]], [6.5, 6.5, 5.5]],
  diverWide: [[STAGE[0] + 0.5, STAGE_Y + 3.0, 0], [3.2, 4.6, 1.5]],
  foamAll: [FOAMP(-0.2, 1.3, -0.4), [3.4, 2.3, 1.2]],
  cupLand: [[0, SEABED + 0.8, 0], [2.2, 1.0, 1.5]],
  trieste: (f) => [triestePos(f / 30), [8, 4, 3]], dsc: (f) => [dscPos(f / 30), [2.2, 4.6, 2]],
  triOcto: [[-4.2, SEABED + 2.9, -0.8], [4.2, 2.4, 2.0]],
  stopwatch: [CABIN(1.75, 2.55, -2.7), [0.6, 0.6, 0.1]], porthole: [[CABIN(0, 0, 0)[0], 2.8, -3.5], [0.62, 0.62, 0.06]],
  breach: [[0, SURF + 1.8, 0], [2.6, 3.0, 2.6]],
};
export const TAKES: Take[] = [
  {name: 'a', why: 'hook: ECU of the grinning cup swinging out on the crane, wide from the stern as it is lowered and splashes, hard cut to the shrunken cup on the deck table, push to its wink', keys: [
    k(R.a, 'prop:cup', 'ECU', 30, 4, 34, {push: 1.0, ecu: true}),
    k(1.05, ['prop:cup', 'prop:waterA'], 'MS', 56, 6, 54, {push: 1.04, ...HARD}),
    k(A_TIN, ['scientist', 'crew', 'prop:tinyCup'], 'MS', 0, 3, 48, {push: 1.04, ...HARD}),
    k(t('a', 'kecil') - 0.3, 'prop:tinyCup', 'CU', 4, 6, 34, {push: 1.08, move: 'dolly', lead: 0.05, dur: 0.6})]},
  {name: 'b', why: 'Level 1: chase the cup past the first signboard with the fish school and a turtle racing alongside, then a low chase down to the 200 m sign', keys: [
    k(R.b, 'prop:cupSign1', 'FS', 10, 4, 54, {push: 1.0}),
    k(t('b', 'cahaya') - 0.12, ['prop:cupTurtle', 'prop:cupSign2'], 'FS', -14, -6, 58, {push: 1.0, move: 'dolly', lead: 0.05, dur: 0.9})]},
  {name: 'c', why: 'cutaway: the scuba diver on a dive stage at 50 m, the rope up to the surface, the face', keys: [
    k(R.c, 'diver', 'MS', 24, 3, 48, {push: 1.05}),
    k(t('c', 'lima') - 0.35, 'prop:diverWide', 'FS', 14, 2, 58, {push: 1.0, move: 'dolly', lead: 0.05, dur: 0.9}),
    k(t('c', 'meter') - 0.2, 'diver', 'MCU', -18, 2, 38, {push: 1.06, ...HARD})]},
  {name: 'd', why: 'Level 2: the squid races alongside the falling cup and jets away leaving an ink cloud the cup falls into; a close face on "seribu"', keys: [
    k(R.d, 'prop:cupSq', 'FS', -12, 5, 56, {push: 1.0, move: 'dolly', lead: 0.05, dur: 1.4}),
    k(t('d', 'seribu') - 0.1, 'prop:cup', 'CU', 0, 0, 36, {push: 1.05, ...HARD})]},
  {name: 'e', why: 'Level 3: the third signboard, jellyfish flash one after another as the cup passes; hard cut to the control room: the crew see the cup-cam feed go dark', keys: [
    k(R.e, 'prop:cupSign3', 'FS', 12, 3, 56, {push: 1.0}),
    k(qc(CT_E0), ['scientist', 'crew', 'crew2', 'prop:ctrlWall'], 'FS', 0, 0, 46, {push: 1.0, ...ZC})]},
  {name: 'f', why: 'ECU of the lure lighting up in the dark, pull to the anglerfish with the cup, the whale passes (wide), a high chase of the cup diving', keys: [
    k(R.f, 'prop:lure', 'CU', 6, 4, 36, {push: 1.04}),
    k(t('f', 'umpan') - 0.2, 'prop:anglerAll', 'MS', 10, 3, 56, {push: 1.04, move: 'dolly', lead: 0.05, dur: 0.6}),
    k(t('f', 'paus') - 0.2, 'prop:whale', 'FS', 0, 3, 60, {push: 1.0, ...HARD}),
    k(t('f', 'menyelam') - 0.1, 'prop:cupBig', 'WS', -14, 20, 58, {push: 1.0, move: 'dolly', lead: 0.05, dur: 0.8})]},
  {name: 'g', why: 'the Titanic bow towering over the cup, a wide with bow + cup, the gauge (about 400 x), then the control room: ~380 atm on the readout, the crew flinch', keys: [
    k(R.g, ['prop:titBow', 'prop:cupBig'], 'FS', -30, 4, 62, {push: 1.0}),
    k(t('g', '3.800') + 0.15, ['prop:titBow', 'prop:cupBig'], 'WS', 24, 8, 64, {push: 1.0, ...HARD}),
    k(t('g', 'tekanannya') - 0.15, ['prop:gauge'], 'CU', 6, 0, 40, {push: 1.04, ...HARD}),
    k(qc(CT_G0), ['scientist', 'crew', 'crew2', 'prop:ctrlWall'], 'FS', 0, 0, 46, {push: 1.0, ...ZC})]},
  {name: 'h', why: 'Level 4 sign; a bubble wipe INTO the foam (air cells shrink, arrows squeeze); out: the cup face strains with creases and rings', keys: [
    k(R.h, 'prop:cupSign4', 'FS', 14, 4, 54, {push: 1.0}),
    k(t('h', 'abisal') - 0.15, 'prop:cup', 'MCU', -16, -12, 44, {push: 1.04, move: 'dolly', lead: 0.05, dur: 0.7}),
    k(t('h', 'enam') - 0.2, 'prop:cupBig', 'FS', 18, 4, 58, {push: 1.0, move: 'dolly', lead: 0.05, dur: 0.8}),
    k(qc(H_FOAM0), 'prop:foamAll', 'FS', 0, 3, 56, {push: 1.1, ...ZC}),
    k(qc(H_FOAM1), 'prop:cup', 'CU', 8, 0, 36, {push: 1.06, ...ZC})]},
  {name: 'i', why: 'Level 5 sign with a dumbo octopus drifting up to the cup, a high chase down the trench, a close chase with the amphipod swarm, the landing (puff)', keys: [
    k(R.i, 'prop:cupSign5', 'FS', 10, 4, 54, {push: 1.0}),
    k(t('i', 'titik') - 0.12, 'prop:cupBig', 'WS', 0, 50, 62, {push: 1.0, move: 'dolly', lead: 0.05, dur: 1.0, ...HARD}),
    k(t('i', 'hampir') - 0.1, 'prop:cupBig', 'MCU', -10, 14, 42, {push: 1.0, move: 'dolly', lead: 0.05, dur: 0.6}),
    k(LAND - 0.12, 'prop:cupLand', 'FS', 20, 8, 56, {push: 1.04, ...HARD})]},
  {name: 'j', why: 'the gauge beyond the red zone shakes beside the shrunken cup (dashed original size); hard cut to the control room: the alarm, the crew shout', keys: [
    k(R.j, 'prop:cupGauge', 'CU', 5, 9, 36, {push: 1.05}),
    k(qc(CT_J0), ['scientist', 'crew', 'crew2', 'prop:ctrlWall'], 'FS', 0, 0, 46, {push: 1.0, ...ZC})]},
  {name: 'k', why: 'Trieste 1960 descends with its lights; inside the crew sphere; the stopwatch sweeps twenty minutes; the porthole shows the cup on the floor', keys: [
    k(R.k, 'prop:trieste', 'FS', 12, 4, 64, {push: 1.0}),
    k(44.75, 'prop:triOcto', 'MS', -22, 5, 52, {push: 1.04, ...HARD}),
    k(qc(K_CAB0), ['piccard', 'walsh'], 'MS', 0, 2, 58, {push: 1.04, ...ZC}),
    k(t('k', 'bertahan') - 0.1, 'prop:stopwatch', 'CU', 0, -4, 40, {push: 1.0, ...HARD}),
    k(t('k', 'menit') - 0.25, 'prop:porthole', 'ECU', 0, 0, 40, {push: 1.08, ecu: true, ...HARD})]},
  {name: 'l', why: 'Deepsea Challenger 2012 descends; Cameron alone in the sphere', keys: [
    k(R.l, 'prop:dsc', 'MS', -18, 4, 56, {push: 1.0}),
    k(qc(L_CAB0), 'pilot', 'MS', 0, 0, 54, {push: 1.04, ...ZC}),
    k(t('l', '2012') - 0.5, 'pilot', 'MCU', -8, 0, 40, {push: 1.05, move: 'dolly', lead: 0.05, dur: 0.6})]},
  {name: 'm', why: 'the cup shoots up (speed lines, signs streak past), breaks the surface (splash), the crane carries it to the deck, the table, the smile', keys: [
    k(R.m, 'prop:cupBig', 'MCU', 0, 5, 46, {push: 1.0}),
    k(T_BREACH - 0.12, 'prop:breach', 'FS', 56, 4, 60, {push: 1.0, ...HARD}),
    k(T_BREACH + 0.5, 'prop:cupBig', 'FS', 50, 6, 58, {push: 1.0, move: 'dolly', lead: 0.05, dur: 0.8}),
    k(t('m', 'tersenyum') - 0.15, 'prop:tableCup', 'CU', 0, 5, 34, {push: 1.08, ...HARD})]},
];
export const KICKS: Kick[] = [{t: CT_J0 + 0.05, a: 1.2, z: 0.05}, {t: 1.8, a: 0.9, z: 0.03}, {t: LAND, a: 1.4, z: 0.06}, {t: LAND + 0.5, a: 0.8, z: 0.03}, {t: at('j', 0.2), a: 1.1, z: 0.04}, {t: at('j', 0.6), a: 0.9, z: 0.03}, {t: T_BREACH, a: 1.2, z: 0.05}, {t: t('f', 'paus') + 0.4, a: 0.7, z: 0.02}];
export const WHIPS: {t: number; s: number}[] = [];   // none: hard cuts only (no blurred frames)
export const FLASHES: Flash[] = [{t: 1.8, a: 0.3}, {t: LAND, a: 0.3}, {t: T_BREACH, a: 0.25}, {t: t('f', 'menyalakan') + 0.3, a: 0.2}];
type Ov = {t: number; d: number; kind: 'burst' | 'tag' | 'drop' | 'q' | 'wipe'; text?: string; x: number; y: number; rot?: number; size?: number; color?: string; fg?: string};
const END = (shot: string) => shotEndReal(shot);
const dur = (shot: string, a: number, d: number) => Math.max(0.4, Math.min(d, END(shot) - a - 0.1));
const tag = (shot: string, a: number, text: string, d = 1.8, y = 0.12): Ov => ({t: a, d: dur(shot, a, d), kind: 'tag', text, x: 0.5, y});
const burst = (shot: string, a: number, text: string, d: number, x: number, y: number, rot: number, size: number): Ov => ({t: a, d: dur(shot, a, d), kind: 'burst', text, x, y, rot, size});
const wipe = (a: number, d = 0.44): Ov => ({t: a - d / 2, d, kind: 'wipe', x: 0.5, y: 0.5});
export const OVERLAYS: Ov[] = [   // size is in px at 1080 wide; tags sit at the top (y .12), never over the caption zone
  tag('a', R.a + 0.2, 'GELAS STIROFOAM', 1.6), burst('a', t('a', 'kecil') - 0.05, 'JAUH LEBIH KECIL', 1.0, 0.5, 0.17, -4, 380),
  wipe(R.b), tag('b', R.b + 0.2, 'SKALA DIPADATKAN', 2.4),
  tag('c', t('c', 'sekitar') - 0.1, 'BATAS UDARA ± 50 M', 2.0),
  burst('d', t('d', 'seribu') - 0.05, '1.000 M', 0.9, 0.74, 0.17, 4, 340),
  tag('e', CT_E0 + 0.02, 'RUANG KENDALI', 0.6), tag('e', R.e + 0.15, 'TANPA CAHAYA MATAHARI', 1.1),
  tag('f', R.f + 0.15, 'IKAN PEMANCING', 1.6), tag('f', t('f', 'hampir') - 0.05, 'REKOR MAMALIA 2.992 M', 1.9),
  burst('g', R.g + 0.1, 'TITANIC ≈ 3.800 M', 1.6, 0.5, 0.15, -3, 400), tag('g', t('g', 'tekanannya') - 0.05, '≈ 400 × TEKANAN PERMUKAAN', 1.1),
  wipe(H_FOAM0), burst('h', t('h', 'kempis') - 0.1, 'KEMPIS!', 0.9, 0.72, 0.17, 5, 340), tag('h', t('h', 'udara', 1) + 0.15, 'UDARA DALAM BUSA TERPERAS', 1.8),
  tag('i', t('i', 'Palung') - 0.1, 'CHALLENGER DEEP ≈ 10.935 M', 2.4),
  burst('j', t('j', 'seribu') - 0.05, '> 1.000 ×', 1.2, 0.16, 0.5, -6, 300),
  tag('k', R.k + 0.1, '1960 · TRIESTE', 1.9), tag('k', t('k', 'bertahan') - 0.05, '± 20 MENIT DI DASAR', 2.0),
  tag('l', R.l + 0.1, 'JAMES CAMERON · 2012', 1.8), tag('l', t('l', 'sendirian'), 'SENDIRIAN', 1.4),
  wipe(R.m), burst('m', t('m', 'naik') - 0.1, 'NAIK!', 0.9, 0.72, 0.17, 5, 330), tag('m', t('m', 'jauh') - 0.05, 'JAUH LEBIH KECIL', 1.6),
];
void depthY;
