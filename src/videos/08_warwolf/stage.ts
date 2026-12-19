// Staging for "Warwolf" v1: Edward I's trebuchet at the siege of Stirling Castle (1304) - 15 shots, 5 places (camp, castle wall, church, war tent, scriptorium).
// Every action is timed to a narration word; walks <= 1.1 m/s; the props act out the story (white flag, merlon peek, plan table, the Warwolf being built, lead peeled off the
// church roof, the route map drawing itself, the swing and the stone through two walls, two manuscripts, the surrender, the wink).
import {TOTAL, shotAt, T, SHOT_REAL, ease, cl, pop, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {WB, WALL_H, CHURCH_C, ROOM_C, HIT_T1, HIT_T2, armPhi, tipUY, shortUY, stoneAt, wwPt, type CThings, type Item, type Label} from '../../engine/kits/castle/castleGeom';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; castle: CThings};
const lin = (a: number, b: number, t: number) => a + (b - a) * cl(t);
/** world helpers per zone */
export const RM = (x: number, y: number, z: number): V3 => [ROOM_C[0] + x, y, ROOM_C[1] + z];
export const CH = (x: number, y: number, z: number): V3 => [CHURCH_C[0] + x, y, CHURCH_C[2] + z];
export const WT = (x: number, z = -49.2): V3 => [x, WALL_H, z];   // wall top (y = 7)
/** Edward on his red carpet, the Warwolf, the gate */
export const EDW: V3 = [-20.6, 0, -6.4];
export const WWC: V3 = [WB[0], 7, WB[2]];
/** shot h / k / o: when the arm is released (local seconds) and how fast the physics runs (1 = real) */
export const H_T0 = 1.35, K_T0 = 1.05, K_RATE = 1.4, O_T0 = 2.75, O_RATE = 1.8;
export const K_S1 = K_T0 + HIT_T1 / K_RATE, K_S2 = K_T0 + HIT_T2 / K_RATE;   // local seconds of the two impacts in shot k
export const fireOf = (shot: string, sec: number) => shot === 'h' ? sec - H_T0 : shot === 'k' ? (sec - K_T0) * K_RATE : shot === 'o' ? (sec - O_T0) * O_RATE : -1;
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, sec = lf / 30, P: PersonP[] = [], I: Item[] = [];
  const C: CThings = {sky: 'overcast'}, TH: Things = {};
  const ws = (word: string, n = 1) => T(s.name, word, n) - SHOT_REAL[s.name], w = (word: string, n = 1) => Math.round(ws(word, n) * 30);
  const clock = 6 + f / 30 / 120;
  const mangT = (s.name >= 'd' && s.name !== 'e' && s.name !== 'g' && s.name !== 'l') ? sec + 1.7 : -1;   // the four small engines pound the wall from shot d on (cocked before)
  if (mangT >= 0) C.mang = {t: mangT};
  switch (s.name) {
    // ---------- 1 hook: the white flag on the wall (extreme close-up of the cloth), cut to the king who shakes his head ----------
    case 'a': { const tol = ws('menolaknya');
      P.push({who: 'defender2', p: WT(-9.5), ...seq(lf, [[0, 'wave', 'worried']]), view: 'front', dir: 1, gaze: 'cam'});
      I.push({k: 'flag', hold: {who: 'defender2', h: 'R'}, s: 1.5, t: 0.4});
      P.push({who: 'defender', p: WT(-12.8), ...seq(lf, [[0, 'peek', 'worried']]), view: 'front', dir: 1});
      P.push({who: 'defender', p: WT(-6.4), ...seq(lf, [[0, 'brace', 'sad']]), view: 'front', dir: -1});
      P.push({who: 'edward', p: EDW, ...seq(lf, [[0, 'cross', 'smug'], [Math.round((ws('raja') - 0.12) * 30), 'cross', 'angry'], [Math.round(tol * 30) - 2, 'slam', 'rage']]), view: 'front', gaze: 'cam'});
      P.push({who: 'knight', p: [EDW[0] + 2.4, 0, EDW[2] + 0.2], ...seq(lf, [[0, 'cross', 'neutral']]), view: 'front', dir: -1});
      P.push({who: 'page', p: [EDW[0] - 2.0, 0, EDW[2] + 0.5], ...seq(lf, [[0, 'peek', 'worried']]), view: 'front'});
      break; }
    // ---------- 2 Scotland, summer 1304: crane up over the ridge onto the siege camp ----------
    case 'b': { const kv = 0.6, cv = 0.5;
      P.push({who: 'edward', p: EDW, ...seq(lf, [[0, 'cross', 'proud']]), view: 'back', gaze: [0, 5, -49]});
      P.push({who: 'knight', p: [-24 + kv * sec, 0, -7.5], ...seq(lf, [[0, 'walk', 'neutral']]), pace: kv, dir: 1, view: 'side'});
      P.push({who: 'carpenter', p: [-5 + cv * sec, 0, -16.2], ...seq(lf, [[0, 'walk', 'neutral']]), pace: cv, dir: 1, view: 'side'});
      P.push({who: 'carpenter2', p: [-2.4 + cv * sec, 0, -16.2], ...seq(lf, [[0, 'walk', 'neutral']]), pace: cv, dir: 1, view: 'side'});
      I.push({k: 'beam', p: [-3.7 + cv * sec, 1.0, -16.2], rz: 0, ry: Math.PI / 2, s: 1.15});
      P.push({who: 'page', p: [14, 0, -9 + 0.4 * sec], ...seq(lf, [[0, 'walk', 'happy']]), pace: 0.4, dir: 1, view: 'side', bg: true});
      P.push({who: 'defender', p: WT(2.0 - 0.0), ...seq(lf, [[0, 'idle', 'worried']]), view: 'front', bg: true});
      break; }
    // ---------- 3 King Edward I besieges Stirling Castle: he points at the gatehouse; the camera arcs round him ----------
    case 'c': { const pt = ws('Kastil') - 0.3;
      P.push({who: 'edward', p: EDW, ...seq(lf, [[0, 'proud', 'proud'], [Math.round(pt * 30), 'point', 'smug']]), view: 'back', gaze: [0, 6, -49], pointUp: sec > ws('Stirling') - 0.2});
      P.push({who: 'knight', p: [EDW[0] + 1.9, 0, EDW[2] + 0.5], ...seq(lf, [[0, 'cross', 'neutral']]), view: 'back'});
      P.push({who: 'page', p: [EDW[0] - 1.6, 0, EDW[2] + 0.9], ...seq(lf, [[0, 'idle', 'surprised']]), view: 'back'});
      break; }
    // ---------- 4 about 30 defenders, 12-13 engines, and the wall still stands ----------
    case 'd': { const b = ws('belum'), tb = ws('tembok');
      P.push({who: 'defender', p: WT(-12.4), ...seq(lf, [[0, 'peek', 'worried'], [Math.round(b * 30), 'brace', 'worried'], [Math.round(tb * 30), 'shrug', 'smug']]), view: 'front', dir: 1});
      P.push({who: 'defender2', p: WT(-9.8), ...seq(lf, [[0, 'brace', 'worried'], [Math.round(b * 30), 'recoil', 'shock'], [Math.round(tb * 30), 'cheer', 'smug']]), view: 'front', dir: 1});
      P.push({who: 'oliphant', p: WT(-7.2), ...seq(lf, [[0, 'cross', 'worried'], [Math.round(tb * 30), 'cross', 'smug']]), view: 'front', dir: 1});
      P.push({who: 'defender', p: WT(-5.4), ...seq(lf, [[0, 'peek', 'worried']]), view: 'front', dir: 1, bg: true});
      // d3: a defender dusts his shoulder (front view, the stone bounced off)
      P.push({who: 'defender2', p: WT(10.5), ...seq(lf, [[0, 'brace', 'shock'], [Math.round((tb - 0.2) * 30), 'shrug', 'smug']]), view: 'front', dir: 1});
      P.push({who: 'defender', p: WT(13.2), ...seq(lf, [[0, 'peek', 'worried']]), view: 'front', dir: -1});
      // the engine crews
      P.push({who: 'carpenter', p: [-22.4, 0, -29.6], ...seq(lf, [[0, 'push', 'angry']]), dir: 1, view: 'side'});
      P.push({who: 'carpenter2', p: [-14.4, 0, -31.6], ...seq(lf, [[0, 'lever', 'neutral']]), dir: 1, view: 'side', eff: 0.35 + 0.3 * Math.sin(sec * 3)});
      P.push({who: 'carpenter', p: [24.6, 0, -30.4], ...seq(lf, [[0, 'push', 'angry']]), dir: -1, view: 'side'});
      P.push({who: 'page', p: [32.5, 0, -28.4], ...seq(lf, [[0, 'bounce', 'happy']]), dir: -1, view: 'side'});
      break; }
    // ---------- 5 the impatient king orders the biggest machine: war tent, plan on the table ----------
    case 'e': { C.room = {kind: 'war', table: 'plan', plan: cl((sec - ws('mesin')) / 1.6)};
      const sl = ws('sabar'), pt = ws('mesin') - 0.1;
      P.push({who: 'edward', p: RM(0.3, 0, -1.0), ...seq(lf, [[0, 'tired', 'angry'], [Math.round((ws('tak') - 0.1) * 30), 'slam', 'rage'], [Math.round((sl + 0.55) * 30), 'point', 'smug'], [Math.round(ws('terbesar') * 30) - 3, 'proud', 'proud']]), view: 'front', gaze: 'cam', pointUp: false});
      P.push({who: 'engineer', p: RM(-2.5, 0, 1.0), ...seq(lf, [[0, 'nod', 'worried'], [Math.round(pt * 30), 'present', 'proud']]), dir: 1, view: 'side'});
      P.push({who: 'page', p: RM(2.6, 0, 1.4), ...seq(lf, [[0, 'peek', 'worried']]), dir: -1, view: 'side'});
      I.push({k: 'scroll', hold: {who: 'engineer', h: 'R'}, s: 1.3});
      break; }
    // ---------- 6 five carpenters + fifty workers build it; the month pennants rise ----------
    case 'f': {
      C.ww = {build: sec < 2.9 ? lin(0.1, 0.88, sec / 2.9) : lin(0.88, 0.97, (sec - 2.9) / 1.6), fire: -1};
      P.push({who: 'carpenter', p: [4.6, 0, -17.4], ...seq(lf, [[0, 'install', 'neutral']]), dir: 1, view: 'side'});
      I.push({k: 'hammer', hold: {who: 'carpenter', h: 'R'}, s: 1.3});
      P.push({who: 'carpenter2', p: [11.8, 0, -18.4], ...seq(lf, [[0, 'push', 'tired']]), dir: -1, view: 'side', sweat: true});
      P.push({who: 'carpenter', p: [3.4, 0, -22.4], ...seq(lf, [[0, 'tug', 'tired']]), dir: 1, view: 'side', sweat: true});
      P.push({who: 'carpenter2', p: [12.4, 0, -23.6], ...seq(lf, [[0, 'install', 'happy']]), dir: -1, view: 'side'});
      P.push({who: 'engineer', p: [7.8, 0, -12.8], ...seq(lf, [[0, 'present', 'proud'], [Math.round(ws('setidaknya') * 30), 'point', 'proud']]), view: 'front', gaze: [8, 7, -20]});
      for (let i = 0; i < 4; i++) P.push({who: i % 2 ? 'carpenter' : 'carpenter2', p: [-9 + i * 5 + 0.5 * sec * (i % 2 ? 1 : -1), 0, -26.6 - i * 0.6], ...seq(lf, [[0, 'tiredWalk', 'tired']]), pace: 0.5, dir: i % 2 ? 1 : -1, view: 'side', bg: true});
      C.rail = sec < ws('setidaknya') ? 0 : lin(0, 4, (sec - ws('setidaknya')) / 1.3);
      break; }
    // ---------- 7 the lead of Scottish church roofs is stripped; carts bring it to Stirling (route map) ----------
    case 'g': { const t0 = ws('timbal'), t1 = ws('lalu'), mp = ws('puluhan');
      if (sec < t1 + 0.1) {
        C.church = {lead: ease((sec - t0) / (t1 - t0)), rolls: Math.round(7 * ease((sec - t0 - 0.3) / (t1 - t0)))}; C.cart = {x: CHURCH_C[0] + 1.8};
        P.push({who: 'carpenter2', p: CH(-2.6, 3.07, 4.85), ...seq(lf, [[0, 'install', 'angry']]), dir: 1, view: 'front'});
        I.push({k: 'hammer', hold: {who: 'carpenter2', h: 'R'}, s: 1.3});
        P.push({who: 'cleric', p: CH(-0.2, 0, 6.6), ...seq(lf, [[0, 'idle', 'sad'], [Math.round(ws('dilucuti') * 30) - 4, 'recoil', 'shock']]), view: 'front', gaze: CH(-2, 6, 3)});
        P.push({who: 'carpenter', p: CH(3.8 - 0.5 * sec, 0, 7.2), ...seq(lf, [[0, 'walk', 'tired']]), pace: 0.5, dir: -1, view: 'side', sweat: true});
        I.push({k: 'roll', hold: {who: 'carpenter', h: 'R'}, s: 1.6});
        P.push({who: 'defender', p: CH(6.8, 0, 7.0), ...seq(lf, [[0, 'cross', 'sad']]), view: 'front', dir: -1, bg: true});
      } else {
        const rt = (sec - mp + 0.2) / 2.0;
        C.room = {kind: 'war', table: 'map', route: cl(rt), pins: lin(0, 3.2, (sec - mp) / 1.5), plan: 1};
        P.push({who: 'engineer', p: RM(-1.9, 0, -0.6), ...seq(lf, [[0, 'present', 'proud'], [Math.round(mp * 30), 'point', 'proud']]), view: 'front', gaze: RM(0, 1, 1)});
        P.push({who: 'scribe', p: RM(2.2, 0, -0.6), ...seq(lf, [[0, 'nod', 'neutral']]), view: 'front'});
        C.labels = ([{text: '5 GEROBAK', sub: 'BRECHIN', p: RM(0.55, 1.35, 0.15), tone: 'red', s: 0.7}, {text: '12 GEROBAK', sub: 'DUNFERMLINE', p: RM(-0.15, 1.35, 1.35), tone: 'gold', s: 0.7}, {text: '22 GEROBAK', sub: 'ST ANDREWS', p: RM(1.0, 1.35, 0.9), tone: 'blue', s: 0.7}] as Label[]).filter((_, i) => sec > mp + 0.5 + i * 0.7);
      }
      break; }
    // ---------- 8 how it works: weight falls, arm swings, stone flies (labels with leader lines) ----------
    case 'h': { const fire = fireOf('h', sec); C.ww = {build: 1, fire};
      P.push({who: 'engineer', p: [14.6, 0, -15], ...seq(lf, [[0, 'present', 'proud'], [Math.round(ws('pemberat') * 30) - 4, 'point', 'proud']]), view: 'front', gaze: [8, 4, -20]});
      P.push({who: 'carpenter', p: [2.0, 0, -14.8], ...seq(lf, [[0, 'cross', 'neutral'], [Math.round(H_T0 * 30), 'recoil', 'shock']]), view: 'front'});
      const phi = armPhi(fire), [su, sy] = shortUY(phi), [tu, ty] = tipUY(phi), sp = stoneAt(fire).p, pe = wwPt(0, su, sy - 1.5), ar = wwPt(0, tu * 0.55, 7 + (ty - 7) * 0.55);
      const off = (a: V3, d: V3): V3 => [a[0] + d[0], a[1] + d[1], a[2] + d[2]];
      const lab = (t0: number, text: string, sub: string, a: V3, d: V3, tone: 'ink' | 'red' | 'blue' | 'gold') => sec > t0 - 0.05 ? [{text, sub, p: off(a, d), to: a, tone, s: 0.85}] : [];
      C.labels = [...lab(ws('pemberat'), 'PEMBERAT', 'turun karena gravitasi', pe, [0, 3.6, -3.4], 'red'), ...lab(ws('lengan'), 'LENGAN', 'berayun ke atas', ar, [0, 3.4, 3.6], 'gold'), ...lab(ws('batu'), 'BATU', '± 140 KG (HES)', sp, [0, 3.4, 3.4], 'blue')];
      break; }
    // ---------- 9 Oliphant sees it nearly done and chooses to surrender ----------
    case 'i': { C.ww = {build: 0.95, fire: -1}; const dr = ws('memilih'), up = ws('menyerah');
      P.push({who: 'defender', p: WT(6.4), ...seq(lf, [[0, 'peek', 'worried']]), view: 'back', dir: 1});
      const sw = sec - dr, falling = sec > dr;
      P.push({who: 'oliphant', p: WT(-9.0, -49.0), ...seq(lf, [[0, 'cross', 'worried'], [Math.round(dr * 30) - 4, 'slump', 'sad'], [Math.round(up * 30) - 6, 'cheer', 'sad']]), view: 'front', gaze: 'cam'});
      I.push(falling ? {k: 'sword', p: [-9.35, Math.max(7.1, 8.1 - 4.9 * sw * sw), -48.9], rz: 0.4 + 2.4 * cl(sw * 1.4), ry: 0.5, s: 1.5} : {k: 'sword', hold: {who: 'oliphant', h: 'R'}, s: 1.5, rz: 0.1});
      if (sec > up - 0.05) I.push({k: 'flag', p: [-8.4, 7.85, -48.9], s: 1.7, t: 0.6});
      P.push({who: 'defender', p: WT(-12.4, -49.0), ...seq(lf, [[0, 'peek', 'worried'], [Math.round(up * 30), 'slump', 'sad']]), view: 'front', dir: 1});
      P.push({who: 'defender2', p: WT(-6.0, -49.0), ...seq(lf, [[0, 'brace', 'shock'], [Math.round(up * 30), 'slump', 'sad']]), view: 'front', dir: -1});
      break; }
    // ---------- 10 the king refuses: the new weapon must be tested first ----------
    case 'j': { const rf = ws('menolak');
      C.ww = {build: 1, fire: -1};
      P.push({who: 'defender2', p: [EDW[0] + 3.9, 0, EDW[2] + 1.0], ...seq(lf, [[0, 'wave', 'sad']]), dir: -1, view: 'side'});
      I.push({k: 'flag', hold: {who: 'defender2', h: 'R'}, s: 1.4, t: 0.2});
      P.push({who: 'edward', p: [EDW[0] + 1.6, 0, EDW[2] + 1.0], ...seq(lf, [[0, 'cross', 'angry'], [Math.round(rf * 30) - 4, 'slam', 'rage'], [Math.round((ws('Senjata') - 0.1) * 30), 'point', 'smug']]), dir: 1, view: 'side', gaze: sec > ws('Senjata') - 0.1 ? [8, 7, -20] : undefined});
      P.push({who: 'knight', p: [EDW[0] + 2.8, 0, EDW[2] - 1.3], ...seq(lf, [[0, 'cross', 'neutral']]), dir: 1, view: 'side'});
      break; }
    // ---------- 11 "according to one chronicle": the first stone pierces two walls like an arrow through cloth ----------
    case 'k': { const fire = fireOf('k', sec); const k1 = ws('batu') - 0.05;
      if (sec < k1 + 0.05) {
        C.room = {kind: 'scribe', ink: lin(0, 0.75, (sec - 0.05) / 1.0), docs: false};
        const G: V3 = RM(-1.32, 1.06, 0.95);
        P.push({who: 'scribe', p: RM(-1.45, 0, -0.35), ...seq(lf, [[0, 'lever', 'neutral']]), view: 'front', eff: 0.18 + 0.1 * Math.sin(f * 0.9), grab: {p: G}});
        I.push({k: 'quill', hold: {who: 'scribe', h: 'R'}, s: 1.4, rz: 0.3});
        P.push({who: 'cleric', p: RM(2.5, 0, -0.1), ...seq(lf, [[0, 'think', 'neutral']]), view: 'front'});
      } else {
        C.ww = {build: 1, fire};
        C.hit = fire >= HIT_T1 ? {n: fire >= HIT_T2 ? 2 : 1, t: Math.max(0, (sec - (fire >= HIT_T2 ? K_S2 : K_S1)))} : {n: 0, t: 0};
        P.push({who: 'engineer', p: [14.2, 0, -15.6], ...seq(lf, [[0, 'present', 'proud'], [Math.round(K_T0 * 30), 'cheer', 'happy']]), view: 'front', gaze: [8, 7, -20]});
        P.push({who: 'carpenter', p: [3.2, 0, -14.6], ...seq(lf, [[0, 'brace', 'worried'], [Math.round(K_T0 * 30), 'recoil', 'shock']]), view: 'front'});
        P.push({who: 'defender', p: WT(-12.5, -49.0), ...seq(lf, [[0, 'peek', 'worried'], [Math.round(K_S1 * 30), 'recoil', 'shock']]), view: 'front'});
      }
      break; }
    // ---------- 12 "another source": the machine was ready only AFTER the surrender - disputed (two manuscripts, two scribes argue) ----------
    case 'l': { const setelah = ws('setelah'), deb = ws('Rinciannya') - 0.1;
      if (sec < deb) {
        C.room = {kind: 'scribe', ink: 1, docs: true};
        P.push({who: 'scribe', p: RM(-3.0, 0, 1.6), ...seq(lf, [[0, 'present', 'neutral']]), dir: 1, view: 'side'});
        P.push({who: 'cleric', p: RM(3.0, 0, 1.6), ...seq(lf, [[0, 'present', 'neutral'], [Math.round(setelah * 30) - 4, 'point', 'smug']]), dir: -1, view: 'side'});
      } else {
        C.room = {kind: 'scribe', ink: 1, docs: false};
        P.push({who: 'scribe', p: RM(-0.8, 0, 2.5), ...seq(lf, [[0, 'argue', 'angry']]), dir: 1, view: 'side'});
        P.push({who: 'cleric', p: RM(0.8, 0, 2.5), ...seq(lf, [[0, 'argue', 'angry']]), dir: -1, view: 'side'});
        P.push({who: 'page', p: RM(3.4, 0, 3.6), ...seq(lf, [[0, 'peek', 'surprised']]), dir: -1, view: 'side'});
      }
      break; }
    // ---------- 13 what is certain: 24 July Stirling surrenders, Oliphant is jailed in London ----------
    case 'm': { const g0 = ws('Juli'), og = ws('Oliphant') - 0.15; C.white = [WT(-9.0), WT(9.8)];
      if (sec < og) {
        C.gate = ease((sec - g0 + 0.3) / 1.2);
        for (let i = 0; i < 4; i++) { const st = g0 + 0.4 + i * 0.5, u = Math.max(0, sec - st); if (sec < st - 1) continue;
          P.push({who: i % 2 ? 'defender' : 'defender2', p: [-1.6 + i * 1.1, 0, -46 + 0.7 * u], ...seq(lf, [[0, 'tiredWalk', 'sad']]), pace: 0.6, dir: 1, view: 'front'}); }
        for (const x of [-4.4, 4.4]) P.push({who: 'knight', p: [x, 0, -40.8], ...seq(lf, [[0, 'cross', 'proud']]), dir: x < 0 ? 1 : -1, view: 'side'});
        P.push({who: 'edward', p: [-8.6, 0, -39.6], ...seq(lf, [[0, 'proud', 'proud']]), view: 'front', gaze: [0, 1, -45]});
      } else {
        const u = sec - og, x = -9 + 0.9 * u;
        P.push({who: 'oliphant', p: [x, 0, -30], ...seq(lf, [[0, 'tiredWalk', 'sad']]), pace: 0.8, dir: 1, view: 'side'});
        P.push({who: 'knight', p: [x - 1.5, 0, -30.2], ...seq(lf, [[0, 'walk', 'neutral']]), pace: 0.8, dir: 1, view: 'side'});
        P.push({who: 'knight', p: [x + 1.5, 0, -29.8], ...seq(lf, [[0, 'walk', 'neutral']]), pace: 0.8, dir: 1, view: 'side'});
      }
      break; }
    // ---------- 14 the machine was nicknamed Warwolf, the Serigala Perang: hero shot ----------
    case 'n': { C.ww = {build: 1, fire: -1}; C.sky = 'dawn';
      P.push({who: 'engineer', p: [3.2, 0, -14.4], ...seq(lf, [[0, 'proud', 'proud'], [Math.round(ws('Warwolf') * 30) - 3, 'cheer', 'happy']]), view: 'front', gaze: 'cam'});
      P.push({who: 'carpenter', p: [12.8, 0, -14.8], ...seq(lf, [[0, 'cross', 'proud']]), view: 'front', dir: -1});
      P.push({who: 'carpenter2', p: [14.6, 0, -16.6], ...seq(lf, [[0, 'flex', 'proud']]), view: 'front', dir: -1});
      break; }
    // ---------- 15 punchline: a white flag can be refused if the new weapon has not been tried (the wink, the stone flies out of frame) ----------
    case 'o': { const fire = fireOf('o', sec); C.ww = {build: 1, fire}; C.sky = 'dawn';
      P.push({who: 'defender2', p: [EDW[0] + 3.4, 0, EDW[2] + 1.0], ...seq(lf, [[0, 'wave', 'sad']]), dir: -1, view: 'side'});
      I.push({k: 'flag', hold: {who: 'defender2', h: 'R'}, s: 1.4, t: 0.2});
      P.push({who: 'edward', p: [EDW[0] + 1.3, 0, EDW[2] + 1.0], ...seq(lf, [[0, 'cross', 'smug'], [Math.round(ws('ditolak') * 30) - 4, 'point', 'smug'], [Math.round(ws('barunya') * 30), 'wink', 'smug']]), dir: 1, view: 'side', gaze: sec < ws('barunya') ? [8, 7, -20] : 'cam'});
      P.push({who: 'knight', p: [EDW[0] + 2.6, 0, EDW[2] - 1.3], ...seq(lf, [[0, 'cross', 'neutral']]), dir: 1, view: 'side'});
      break; }
  }
  if (I.length) C.items = I;
  if (Object.keys(TH).length === 0) (TH as any).table = undefined;
  autoGaze(P, []);
  void pop; void lin;
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: TH, clock, nStoryCars: 0, castle: C};
}
