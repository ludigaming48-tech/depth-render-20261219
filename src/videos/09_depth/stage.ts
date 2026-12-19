// Staging for "Level kedalaman laut" v2 (v1 kept in versions/09_depth_v1): a face-drawn foam cup in a mesh bag is lowered from a research ship down the five depth zones to the Challenger Deep and comes back up, much smaller.
// 13 shots, 5 places (ship deck, the water column, the Titanic bow, the trench floor, two sub cabins) + the foam interior. Everything is a pure function of the frame; the cup path is one
// monotone curve of (second, real depth) that every shot, camera and light reads (cupAt). Depth is DRAWN COMPRESSED (10,935 m = 170 world metres) and the video says so.
import {TOTAL, shotAt, T, SHOT_REAL as R, ease, cl, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {depthY, depthAtKeys, cupScale, SURF, SEABED, STAGE, STAGE_Y, TIT_C, TIT_Y, CABIN, RM, type OThings, type CupP, type DKey, type Expr, type Critter} from '../../engine/kits/ocean/oceanGeom';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; ocean: OThings};
const t = (s: string, w: string, n = 1) => T(s, w, n);
// ---------- anchors (absolute seconds) ----------
export const A_SPLASH = 1.8, A_TIN = t('a', 'lalu') - 0.06;                      // shot a: the cup enters the sea / cut to the shrunken cup on the deck table
export const H_FOAM0 = t('h', 'Di') - 0.12, H_FOAM1 = t('h', 'terperas') - 0.25;  // shot h: inside the foam
export const K_CAB0 = t('k', 'Piccard') - 0.2, L_CAB0 = t('l', 'sendirian') - 0.1;  // sub cabins
export const LAND = 40.3;
/** a cut between worlds lands on an exact frame boundary (no in-between frame): first frame at or after x */
export const Q = (x: number) => Math.ceil(x * 30 - 1e-6) / 30;
/** CONTROL ROOM windows (v2): the place where people react, intercut inside shots e, g, j (each until the next shot starts) */
export const CT_E0 = Q(t('e', 'malam') - 0.2), CT_G0 = Q(t('g', 'empat') - 0.1), CT_J0 = Q(t('j', 'seribu') - 0.1);
export const inCtrl = (ts: number, sh: string) => (sh === 'e' && ts >= CT_E0) || (sh === 'g' && ts >= CT_G0) || (sh === 'j' && ts >= CT_J0);
// ---------- the cup: depth keys (real metres) ----------
const DK: DKey[] = [[A_SPLASH, -0.4], [2.7, 9], [4.2, 16], [6.8, 200], [11.2, 203], [13.95, 1000], [16.9, 1700], [19.5, 1900], [22.3, 2900], [25.2, 3800], [28.3, 3830], [31.4, 6000], [35.9, 6020], [LAND, 10935], [53.8, 10935], [55.25, -3]];
export const depthAt = (ts: number) => depthAtKeys(DK, ts);
export const T_BREACH = (() => { for (let x = 54; x < 56; x += 0.005) if (depthAt(x) <= 0) return x; return 55.2; })();
const L = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const TABLE_CUP: V3 = [-8.5, 0.98, -1.8];
const NORMAL_CUP: CupP = {p: [-9.1, 1.16, -1.8], s: 1, expr: 'neutral', bag: false};
const LIFT: [number, V3][] = [[0, [0, SURF, 0]], [0.55, [-0.8, SURF + 4.4, 0.2]], [1.1, [-5.6, 3.2, -0.8]], [1.5, TABLE_CUP]];
export type CupState = {p: V3; v: V3; depth: number; s: number; air: boolean};
/** the cup's centre (world), velocity (m/s), real depth, size factor (the foam keeps its shrinkage on the way up) */
export function cupAt(ts: number): CupState {
  const sc = (d: number) => cupScale(ts > LAND ? 10935 : d);
  if (ts < A_SPLASH) {   // on the crane: swing out from the deck over the stern, hold, then lower into the sea
    const u = ease((ts - R.a) / 0.85), d = ease((ts - 1.15) / 0.65);
    const p: V3 = [-3.4 + 3.4 * u + 0.08 * Math.sin(ts * 5) * (1 - d), (2.5 + 1.8 * u) - d * (4.3 - (SURF + 0.35)), 0.8 - 0.8 * u];
    return {p, v: [0, 0, 0], depth: -1, s: 1, air: true};
  }
  if (ts >= T_BREACH) {   // out of the water, lifted by the crane onto the deck table
    const u = ts - T_BREACH; let i = 0; while (i + 1 < LIFT.length - 1 && LIFT[i + 1][0] <= u) i++;
    const [u0, p0] = LIFT[i], [u1, p1] = LIFT[i + 1], k = ease((u - u0) / (u1 - u0));
    return {p: L(p0, p1, k), v: [0, 0, 0], depth: -1, s: sc(0), air: true};
  }
  const d = depthAt(ts), y = depthY(d), dy = (depthY(depthAt(ts + 0.05)) - depthY(depthAt(ts - 0.05))) / 0.1;
  const sway = d > 0 ? 0.12 * Math.sin(ts * 1.7) : 0;
  return {p: [sway, ts > LAND - 0.05 && d > 10900 ? SEABED + 0.1 : y, 0], v: [0, dy, 0], depth: d, s: sc(d), air: false};
}
/** which world the camera is in at time ts (drives the atmosphere): above water, in the sea at a depth, inside a cabin, inside the foam */
export function zoneAt(ts: number): {z: 'air' | 'sea' | 'cabin' | 'foam' | 'ctrl'; d: number} {
  const sh = shotAt(ts * 30).name;
  if (inCtrl(ts, sh)) return {z: 'ctrl', d: 0};
  if (sh === 'a') return {z: 'air', d: 0};
  if (sh === 'c') return {z: 'sea', d: 50};
  if (sh === 'h' && ts >= H_FOAM0 && ts < H_FOAM1) return {z: 'foam', d: 6000};
  if (sh === 'j') return {z: 'sea', d: 10935};
  if (sh === 'k') return ts >= K_CAB0 ? {z: 'cabin', d: 10935} : {z: 'sea', d: 10935};
  if (sh === 'l') return ts >= L_CAB0 ? {z: 'cabin', d: 10935} : {z: 'sea', d: 10935};
  if (sh === 'm') return ts >= T_BREACH - 0.12 ? {z: 'air', d: 0} : {z: 'sea', d: Math.max(0, cupAt(ts).depth)};
  return {z: 'sea', d: Math.max(0, cupAt(ts).depth)};
}
export const triestePos = (ts: number): V3 => [-5.5, SEABED + 4.3 + 14 * (1 - ease(cl((ts - R.k) / 2.2))), -2.6];
export const dscPos = (ts: number): V3 => [6.0, SEABED + 3.7 + 12 * (1 - ease(cl((ts - R.l) / 1.2))), -2.4];
export const squeezeAt = (ts: number) => ease((ts - H_FOAM0 - 0.3) / 2.3);
const exprAt = (sh: string, ts: number, d: number): Expr => {
  switch (sh) {
    case 'a': return ts < A_SPLASH ? 'grin' : 'shock';
    case 'b': return 'happy';
    case 'd': return ts < t('d', 'seribu') - 0.1 ? 'happy' : 'shock';
    case 'e': return ts < t('e', 'gelap') - 0.1 ? 'neutral' : 'sweat';
    case 'f': return ts < t('f', 'umpan') - 0.2 ? 'sweat' : 'shock';
    case 'g': return 'sweat';
    case 'h': return ts < t('h', 'mulai') ? 'sweat' : ts < t('h', 'terperas') ? 'squint' : 'strain';
    case 'i': return ts < LAND - 0.2 ? 'strain' : 'shock';
    case 'j': return ts < t('j', 'kali') ? 'strain' : 'squint';
    case 'k': return 'squint';
    case 'm': return ts < T_BREACH ? 'grin' : ts < t('m', 'tersenyum') - 0.1 ? 'happy' : 'wink';
    default: return d > 1000 ? 'sweat' : 'happy';
  }
};
/** the control room: the crew watch the cup-cam; their reaction follows the narration (e: the feed goes dark, g: ~400 atm, j: alarm) */
function ctrlScene(f: number, sh: string, ts: number, lf: number, cs: CupState): Stage {
  const P: PersonP[] = [], O: OThings = {}, w0 = sh === 'e' ? CT_E0 : sh === 'g' ? CT_G0 : CT_J0, l0 = Math.round((f / 30 - w0) * 30), W = (word: string, n = 1) => Math.max(1, Math.round((t(sh, word, n) - w0) * 30));
  const ex = exprAt(sh, ts, cs.depth), dark = sh === 'e' && ts >= t('e', 'gelap') - 0.05 ? 1 : 0, alarm = sh === 'j' ? 1 : 0;
  O.ctrl = {depth: cs.depth, expr: dark ? 'shock' : ex, s: cs.s, dark, alarm};
  const lap = (x: number) => RM(x * 0.5, 0.6, 3.4);
  if (sh === 'e') {
    P.push({who: 'scientist', p: RM(0, 0, 0.5), ...seq(l0, [[0, 'peek', 'neutral'], [W('gelap') - 2, 'recoil', 'surprised']]), view: 'front', gaze: 'cam'});
    P.push({who: 'crew', p: RM(-0.85, 0, -0.9), ...seq(l0, [[0, 'nod', 'happy'], [W('gelap') - 2, 'shrug', 'worried']]), view: 'front', gaze: lap(-0.85)});
    P.push({who: 'crew2', p: RM(0.85, 0, -0.9), ...seq(l0, [[0, 'point', 'happy'], [W('gelap') - 2, 'brace', 'worried']]), view: 'front', gaze: lap(0.85)});
  } else if (sh === 'g') {
    P.push({who: 'scientist', p: RM(0, 0, 0.5), ...seq(l0, [[0, 'think', 'worried'], [W('kali') - 2, 'recoil', 'surprised']]), view: 'front', gaze: 'cam'});
    P.push({who: 'crew', p: RM(-0.85, 0, -0.9), ...seq(l0, [[0, 'peek', 'surprised'], [W('ratus') - 2, 'scream', 'surprised']]), view: 'front', gaze: lap(-0.85)});
    P.push({who: 'crew2', p: RM(0.85, 0, -0.9), ...seq(l0, [[0, 'brace', 'worried']]), view: 'front', gaze: lap(0.85), sweat: true});
  } else {
    P.push({who: 'scientist', p: RM(0, 0, 0.5), ...seq(l0, [[0, 'scream', 'surprised'], [W('permukaan') - 4, 'recoil', 'surprised']]), view: 'front', gaze: 'cam', sweat: true});
    P.push({who: 'crew', p: RM(-0.85, 0, -0.9), ...seq(l0, [[0, 'stagger', 'surprised']]), view: 'front', gaze: lap(-0.85), sweat: true});
    P.push({who: 'crew2', p: RM(0.85, 0, -0.9), ...seq(l0, [[0, 'recoil', 'surprised'], [W('kali') - 2, 'scream', 'surprised']]), view: 'front', gaze: lap(0.85), sweat: true});
  }
  autoGaze(P, []);
  void lf;
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 6, nStoryCars: 0, ocean: O};
}
const lamp = (d: number) => cl((d - 250) / 500);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, ts = f / 30, sec = lf / 30, P: PersonP[] = [], TH: Things = {};
  const O: OThings = {}, ws = (word: string, n = 1) => t(s.name, word, n) - R[s.name], w = (word: string, n = 1) => Math.round(ws(word, n) * 30);
  const cs = cupAt(ts), z = zoneAt(ts);
  const cupP = (o: Partial<CupP> = {}): CupP => ({p: cs.p, s: cs.s, expr: exprAt(s.name, ts, cs.depth), bag: true, creases: cl((cs.depth - 4000) / 6000) * 0.9, lamp: lamp(cs.depth), v: cs.v, ...o});
  O.air = z.z === 'air';
  if (z.z === 'ctrl') return ctrlScene(f, s.name, ts, lf, cs);
  const under = z.z === 'sea' && s.name !== 'c' && s.name !== 'k' && s.name !== 'l' && s.name !== 'j';
  if (under) { const sp = Math.abs(cs.v[1]); O.cups = [cupP()]; O.cable = true; O.ghost = cs.depth > 3000 ? 1 : 0;
    O.fx = {snow: cs.depth < 100 ? 0.3 : 0.85, shafts: cl(1 - cs.depth / 700), bubbles: sp > 1.5 ? 0.8 : 0.3, streak: sp > 12 ? -Math.sign(cs.v[1]) * cl((sp - 12) / 40, 0, 0.9) : 0}; }
  switch (s.name) {
    // ---------- 1 hook: the cup swings out on the crane and is lowered (the splash); cut to the shrunken cup on the deck table ----------
    case 'a': {
      if (ts < A_TIN) {
        O.cups = [cupP({bag: true, lamp: 0})]; O.cable = true;
        if (ts >= A_SPLASH) O.splash = {p: [0, SURF, 0], t: ts - A_SPLASH, big: 1.1};
        P.push({who: 'crew', p: [-5.0, 0, -1.2], ...seq(lf, [[0, 'lever', 'neutral']]), dir: 1, view: 'side', eff: 0.3 + 0.25 * Math.sin(ts * 2.4)});
        P.push({who: 'scientist', p: [-5.8, 0, 1.2], ...seq(lf, [[0, 'point', 'proud']]), dir: 1, view: 'side'});
      } else {
        const k = ws('kecil');
        O.cups = [{p: TABLE_CUP, s: cupScale(10935), expr: 'wink', bag: false}, NORMAL_CUP];
        P.push({who: 'scientist', p: [-9.3, 0, -3.15], ...seq(lf, [[0, 'present', 'happy'], [Math.round(k * 30) - 3, 'cheer', 'happy']]), view: 'front', gaze: 'cam'});
        P.push({who: 'crew', p: [-7.7, 0, -3.15], ...seq(lf, [[0, 'shrug', 'surprised'], [Math.round(k * 30) - 3, 'proud', 'proud']]), view: 'front', gaze: 'cam'});
      }
      break; }
    // ---------- 2 Level 1: the sunlit zone, the cup passes the first signboard; 200 m pinned on the rope ----------
    case 'b': {
      if (ts > 4.45) { const k = ease((ts - 4.45) / 0.9); O.critters = [{kind: 'turtle', p: [cs.p[0] + 2.8 - 0.5 * k, cs.p[1] - 1.5 + 0.2 * k, 0.7], ry: Math.PI, s: 1.15}]; O.escort = {p: [cs.p[0] + 0.2, cs.p[1] - 0.1, 0], n: 9, r: 1.5}; }
      O.labels = ts > t('b', 'meter') - 0.15 ? [{text: '200 M', sub: 'ZONA CAHAYA BERAKHIR', p: [5.0, depthY(200) + 1.0, 0.4], to: [3.0, depthY(200), -0.2], tone: 'teal', s: 0.9}] : [];
      break; }
    // ---------- 3 a scuba diver: compressed-air limit about 50 m (the diver on a dive stage on a rope) ----------
    case 'c': { O.diver = true; O.fx = {snow: 0.3, shafts: 0.9, bubbles: 0.8}; O.bubbleSrc = {p: [STAGE[0] - 0.12, STAGE_Y + 1.55, 0.1], s: 0.2};
      P.push({who: 'diver', p: [STAGE[0], STAGE_Y, 0], ...seq(lf, [[0, 'idle', 'neutral'], [w('dibatasi'), 'brace', 'worried'], [w('lima') - 2, 'present', 'proud']]), view: 'side', dir: -1});
      O.labels = ts > t('c', 'lima') - 0.05 ? [{text: '50 M', sub: 'BATAS UDARA TABUNG', p: [STAGE[0] + 3.0, STAGE_Y + 1.9, 0.3], to: [STAGE[0] + 1.0, STAGE_Y + 1.0, 0], tone: 'gold', s: 0.95}] : [];
      break; }
    // ---------- 4 Level 2: the twilight zone ----------
    case 'd': { const ti = t('d', 'sampai') - 0.3, sq = ts - ti, kin = ease((ts - 11.4) / 0.9);   // the squid races alongside, jets away leaving ink where the cup is about to fall
      if (ts > 11.4) { const away = sq > 0 ? 4.5 * sq * sq : 0, flip = sq > 0.08; O.critters = [{kind: 'squid', p: [cs.p[0] + 4.2 - 2.0 * kin + away, cs.p[1] + 0.7 + 0.5 * kin, 0.9], ry: flip ? 0 : Math.PI, s: 1.3}]; }
      if (sq > 0) O.ink = {p: [cupAt(ti).p[0] + 0.7, cupAt(ti).p[1] - 1.7, 0.1], t: sq};
      O.labels = ts > t('d', 'meter') - 0.15 ? [{text: '1.000 M', sub: 'ZONA SENJA BERAKHIR', p: [5.0, depthY(1000) + 1.0, 0.4], to: [3.0, depthY(1000), -0.2], tone: 'blue', s: 0.9}] : []; break; }
    // ---------- 5 Level 3: midnight, total dark: only the cup's lamp ----------
    case 'e': { const bump = (t0: number) => ts < t0 ? 0 : Math.exp(-(ts - t0) * 1.6) * (0.25 + 0.75 * ease((ts - t0) / 0.12)); const t1 = 14.35;
      O.critters = [{kind: 'jelly', p: [2.7, -55.6, -1.3], s: 1.5, k: bump(t1)}, {kind: 'jelly', p: [-2.8, -58.2, -2.0], s: 1.25, k: bump(t1 + 0.5)}, {kind: 'jelly', p: [1.6, -61.4, -2.6], s: 1.7, k: bump(t1 + 1.0)}];
      break; }
    // ---------- 6 an anglerfish lights its lure; Cuvier's beaked whale dives past (record 2,992 m) ----------
    case 'f': { const glow = 0.3 + 0.7 * ease((ts - (t('f', 'menyalakan') - 0.3)) / 0.8), bite = ease((ts - 18.45) / 0.55) * (1 - ease((ts - 19.55) / 0.4));
      O.angler = {p: [3.6 - 2.1 * bite, -62.4, -0.8], glow, bite};
      if (O.cups?.[0]) { O.cups[0].tilt = 0.28 * bite; O.cups[0].expr = bite > 0.3 ? 'shock' : O.cups[0].expr; }
      if (ts > 19.3 && ts < 23) O.whale = {p: [-16 + (ts - 19.4) * 11.2, -66 - (ts - 19.4) * 4.3, -4], pitch: 0.3};
      break; }
    // ---------- 7 the Titanic bow at 3,800 m; the gauge: about 400 x surface pressure ----------
    case 'g': { const gt = t('g', 'tekanannya') - 0.02; O.wreck = 1;
      if (ts >= gt) O.gauge = {p: [cs.p[0] + 0.85, cs.p[1] + 0.12, cs.p[2] + 0.1], val: 0.42 + 0.015 * Math.sin(ts * 7), text: '×400', expr: 'sweat', s: 0.78 * ease((ts - gt) / 0.25)};
      O.labels = ts > t('g', 'Titanic') - 0.05 ? [{text: 'TITANIC', sub: '≈ 3.800 M', p: [TIT_C[0] + 4.5, TIT_Y + 17.5, TIT_C[2] + 3], to: [TIT_C[0] + 4.2, TIT_Y + 12.2, TIT_C[2] + 0.4], tone: 'gold', s: 1.5}] : [];
      break; }
    // ---------- 8 Level 4 (abyssal), the foam squeezes: inside the cup's foam the air pockets are crushed ----------
    case 'h': {
      O.labels = ts > t('h', 'meter') - 0.15 && ts < H_FOAM0 ? [{text: '6.000 M', sub: 'ZONA ABISAL BERAKHIR', p: [5.0, depthY(6000) + 1.0, 0.4], to: [3.0, depthY(6000), -0.2], tone: 'red', s: 0.9}] : [];
      if ((ts > 30.4 && ts < H_FOAM0 - 0.05) || (ts > H_FOAM1 + 0.15 && ts < R.i - 0.1)) O.labels = [...(O.labels ?? []), {text: 'UKURAN AWAL', sub: 'GARIS PUTUS-PUTUS', p: [cs.p[0] + 0.05, cs.p[1] + 1.05, 0.3], to: [cs.p[0], cs.p[1] + 0.27, 0.3], tone: 'gold', s: 0.75}];
      if (ts >= H_FOAM0 && ts < H_FOAM1) { O.foam = {squeeze: squeezeAt(ts)}; O.cups = []; O.cable = false; O.fx = {}; }
      else if (ts >= H_FOAM1) { O.cups = [cupP({expr: 'strain', creases: 1})]; O.fx = {snow: 0.8, bubbles: 1, rings: 1}; O.gauge = undefined; O.ghost = 1; }
      break; }
    // ---------- 9 Level 5: the hadal zone, the trench, the cup lands on the Challenger Deep floor ----------
    case 'i': { if (ts < 37.4) O.critters = [{kind: 'octo', p: [1.75 - 0.35 * ease((ts - 35.4) / 0.8), -122.4 + (ts > 36.0 ? -1.0 * (ts - 36.0) * (ts - 36.0) : 0), 0.6], ry: Math.PI, s: 1.1}];
      else if (ts < LAND + 1.6) O.critters = [{kind: 'amphi', p: [cs.p[0], cs.p[1] + 0.3, 0], k: ease((ts - LAND - 0.1) / 1.0)}];
      if (ts >= LAND) O.puff = {p: [0, SEABED + 0.05, 0], t: ts - LAND}; break; }
    // ---------- 10 pressure over 1,000 x: the gauge shakes ----------
    case 'j': { O.cups = [cupP({expr: ts < t('j', 'kali') ? 'strain' : 'squint', creases: 0.95, lamp: 1, v: [0, 0, 0]})]; O.cable = true;
      O.puff = {p: [0, SEABED + 0.05, 0], t: ts - LAND}; O.fx = {snow: 0.8, rings: 1, bubbles: 0.4};
      O.ghost = 1; O.critters = [{kind: 'amphi', p: [cs.p[0], cs.p[1] + 0.3, 0], k: 1}];
      O.labels = ts > R.j + 0.25 ? [{text: 'UKURAN AWAL', sub: 'GARIS PUTUS-PUTUS', p: [cs.p[0] + 0.05, cs.p[1] + 1.05, 0.3], to: [cs.p[0], cs.p[1] + 0.27, 0.3], tone: 'gold', s: 0.75}] : [];
      O.gauge = {p: [cs.p[0] + 0.75, SEABED + 0.5, cs.p[2] + 0.15], val: 1, text: '>1.000×', expr: ts < t('j', 'kali') ? 'shock' : 'sweat', s: 0.62, shake: 1};
      break; }
    // ---------- 11 1960: Trieste goes down, Piccard and Walsh in the crew sphere, twenty minutes, the porthole ----------
    case 'k': { O.cups = [cupP({expr: 'wink', creases: 0.95, lamp: 1, v: [0, 0, 0]})]; O.cable = true; O.fx = {snow: 0.8};
      O.sub = {kind: 'trieste', p: triestePos(ts), lights: 1}; O.critters = [{kind: 'octo', p: [-2.9, SEABED + 2.1, -0.6], ry: 0, s: 1.3}, {kind: 'amphi', p: [-5.0, SEABED + 2.6, 0.3], k: 0.2}];
      if (ts >= K_CAB0) { O.cabin = {kind: 'trieste', t: ts - K_CAB0}; O.cups = []; O.cable = false; O.sub = undefined; O.fx = {}; O.stopwatch = 20 * ease((ts - t('k', 'bertahan')) / 2.0);
        P.push({who: 'piccard', p: CABIN(-1.15, 0, 0.3), ...seq(lf, [[0, 'present', 'neutral'], [w('sana'), 'point', 'proud']]), dir: 1, view: 'side'});
        P.push({who: 'walsh', p: CABIN(1.15, 0, 0.3), ...seq(lf, [[0, 'nod', 'neutral'], [w('menit') - 4, 'cheer', 'happy']]), dir: -1, view: 'side'}); }
      break; }
    // ---------- 12 2012: Cameron alone in the Deepsea Challenger ----------
    case 'l': { O.cups = [cupP({expr: 'wink', creases: 0.95, lamp: 1, v: [0, 0, 0]})]; O.cable = true; O.fx = {snow: 0.8};
      O.sub = {kind: 'dsc', p: dscPos(ts), lights: 1}; O.critters = [{kind: 'octo', p: [1.2, SEABED + 2.1, -0.8], ry: 0, s: 1.3}, {kind: 'amphi', p: [6.0, SEABED + 2.4, 0.4], k: 0.2}];
      if (ts >= L_CAB0) { O.cabin = {kind: 'dsc', t: ts - L_CAB0}; O.cups = []; O.cable = false; O.sub = undefined; O.fx = {};
        P.push({who: 'pilot', p: CABIN(0, 0, 0.5), ...seq(lf, [[0, 'lever', 'neutral'], [w('2012') - 4, 'proud', 'proud']]), view: 'front', gaze: 'cam', eff: 0.2 + 0.12 * Math.sin(ts * 2.2)}); }
      break; }
    // ---------- 13 the cup shoots up, leaves the sea, the crane lands it on the table: much smaller, still smiling ----------
    case 'm': {
      if (ts >= T_BREACH - 0.12) { O.cups = [cupP({bag: ts < T_BREACH + 1.3, lamp: 0, expr: exprAt('m', ts, 0)})]; if (ts >= T_BREACH + 1.2) O.cups.push(NORMAL_CUP); O.cable = ts < T_BREACH + 1.0; O.fx = {}; O.splash = {p: [0, SURF, 0], t: Math.max(0, ts - T_BREACH), big: 1.7}; }
      if (ts >= T_BREACH - 0.12) {
        P.push({who: 'crew', p: [-5.0, 0, -1.2], ...seq(lf, [[0, 'lever', 'happy']]), dir: 1, view: 'side', eff: 0.3 + 0.25 * Math.sin(ts * 2.4)});
        P.push({who: 'scientist', p: [-9.3, 0, -3.15], ...seq(lf, [[0, 'cheer', 'happy'], [Math.round((t('m', 'jauh') - R.m) * 30), 'proud', 'proud']]), view: 'front', gaze: [-8.5, 1, -1.8]});
        P.push({who: 'crew2', p: [-7.7, 0, -3.15], ...seq(lf, [[0, 'cheer', 'surprised'], [Math.round((t('m', 'jauh') - R.m) * 30), 'wave', 'happy']]), view: 'front', gaze: [-8.5, 1, -1.8]}); }
      break; }
  }
  if (O.fx && O.cups && O.cups.length && O.cups[0].v === undefined) O.cups[0].v = [0, 0, 0];
  autoGaze(P, []);
  void TOTAL;
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: TH, clock: 6, nStoryCars: 0, ocean: O};
}
