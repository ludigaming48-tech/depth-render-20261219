// Camera for "Tiang barber" v4: one or two keys per beat, a cut every 1-3 s, close-up inserts on every key word.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const RX = 160, o = {push: 1.06};
export const PROPS: Props = {
  pole: [[-18.6, 1.0, 4.9], [0.35, 0.95, 0.35]],
  basin: [[RX + 0.6, 0.2, 0.75], [0.32, 0.25, 0.32]],
  scroll: [[RX, 1.35, 0.3], [0.5, 0.5, 0.1]],
  sign200: [[RX, 1.55, 0.3], [0.8, 0.5, 0.1]],
  signsurg: [[20.5, 2.4, 4.4], [1.0, 0.4, 0.1]],
  signtb: [[-20.0, 2.38, 6.25], [0.5, 0.3, 0.1]],
  signop: [[-18.05, 1.55, 5.05], [0.45, 0.2, 0.1]],
};
export const TAKES: Take[] = [
  {name: 'a1', why: 'hook: barber raises the razor over a seated customer', keys: [K(R.a1, ['goldman', 'oldman'], 'MS', 10, 6, 46, o)]},
  {name: 'a2', why: 'customer panics, cut to the basin', keys: [K(R.a2, 'oldman', 'MCU', -8, 4, 40, {push: 1.05}), K(T('a2', 'darahmu'), 'prop:basin', 'CU', 8, 24, 40, {move: 'pullpush', lead: 0.2, dur: 0.5, push: 1.05})]},
  {name: 'b1', why: 'insert: scroll "ABAD KE-12"', keys: [K(R.b1, 'prop:scroll', 'CU', 0, 0, 40, {push: 1.08})]},
  {name: 'b2', why: 'preacher slams the ban, the rohaniwan sag', keys: [K(R.b2, ['preacher', 'teacher', 'banker'], 'MS', -8, 5, 50, o)]},
  {name: 'b3', why: 'insert: razor twirling in the barber hand', keys: [K(R.b3, 'arms:goldman', 'CU', 10, 3, 40, {push: 1.06})]},
  {name: 'b4', why: 'barber proud: "Tukang cukur."', keys: [K(R.b4, 'goldman', 'MCU', -8, 3, 40, {push: 1.08})]},
  {name: 'c1', why: 'shaving', keys: [K(R.c1, ['oldman', 'goldman'], 'MS', 12, 4, 46, o)]},
  {name: 'c2', why: 'tooth pulled, flies at the camera', keys: [K(R.c2, ['youngman', 'goldman'], 'MS', -10, 4, 46, o)]},
  {name: 'c3', why: 'bandage', keys: [K(R.c3, ['woman', 'goldman'], 'MS', 8, 4, 46, o)]},
  {name: 'c4', why: 'queue of customers walking to the shop', keys: [K(R.c4, ['man', 'woman'], 'MS', 0, 5, 54, {push: 1.03})]},
  {name: 'c5', why: 'insert: basin filling, drops', keys: [K(R.c5, 'prop:basin', 'CU', 4, 24, 40, {push: 1.06})]},
  {name: 'c6', why: 'doctor explains with the chart', keys: [K(R.c6, ['teacher', 'oldman'], 'MS', 0, 4, 50, o)]},
  {name: 'd1', why: 'patient grips the staff', keys: [K(R.d1, ['oldman', 'goldman'], 'MS', 10, 4, 48, o)]},
  {name: 'd2', why: 'insert: arm, staff, tourniquet', keys: [K(R.d2, 'arms:oldman', 'CU', 12, 6, 40, o)]},
  {name: 'd3', why: 'the cut: faces', keys: [K(R.d3, ['oldman', 'goldman'], 'MS', -8, 4, 46, {push: 1.08})]},
  {name: 'd4', why: 'insert: basin fills', keys: [K(R.d4, 'prop:basin', 'CU', 4, 24, 40, {push: 1.06})]},
  {name: 'e1', why: 'barber carries the staff out to the street', keys: [K(R.e1, 'goldman', 'MS', 15, 4, 46, {push: 1.02})]},
  {name: 'e2', why: 'insert: the red-white pole', keys: [K(R.e2, 'prop:pole', 'MS', 14, 6, 40, o)]},
  {name: 'e3', why: 'townspeople admire the pole', keys: [K(R.e3, ['man', 'woman', 'youngman'], 'MS', -6, 4, 52, o)]},
  {name: 'e4', why: 'barber lifts the "TUKANG BEDAH" sign', keys: [K(R.e4, ['goldman', 'prop:signtb'], 'MS', 6, 2, 46, {push: 1.04})]},
  {name: 'f1', why: 'insert: 1540 scroll and stamp', keys: [K(R.f1, 'prop:scroll', 'CU', 8, 8, 40, o)]},
  {name: 'f2', why: 'the guild signs: banker stamps, barber and surgeon shake', keys: [K(R.f2, ['goldman', 'nurse', 'banker'], 'MS', 0, 5, 52, o)]},
  {name: 'f3', why: 'insert: 200 TAHUN', keys: [K(R.f3, 'prop:sign200', 'CU', 0, 2, 40, {push: 1.08})]},
  {name: 'f4', why: 'both squeeze through one door', keys: [K(R.f4, ['goldman', 'nurse'], 'MS', 6, 3, 46, {push: 1.07})]},
  {name: 'g1', why: 'insert: 1745 scroll', keys: [K(R.g1, 'prop:scroll', 'CU', -8, 6, 40, {push: 1.08})]},
  {name: 'g2', why: 'surgeons storm off with their bags', keys: [K(R.g2, ['nurse', 'banker'], 'MS', 15, 4, 48, {push: 1.02})]},
  {name: 'g3', why: 'their own new building and sign', keys: [K(R.g3, ['nurse', 'banker'], 'MS', 0, 9, 52, o)]},
  {name: 'g4', why: 'barber puts the razor down', keys: [K(R.g4, 'goldman', 'MCU', 10, 3, 40, o)]},
  {name: 'g5', why: 'but the pole stays', keys: [K(R.g5, ['goldman', 'prop:pole'], 'MS', 12, 4, 48, o)]},
  {name: 'h1', why: 'historians argue about the colours', keys: [K(R.h1, ['teacher', 'oldman', 'banker'], 'MS', 0, 4, 54, o)]},
  {name: 'h2', why: 'insert: the pole is real', keys: [K(R.h2, 'prop:pole', 'CU', 14, 4, 40, {push: 1.1})]},
  {name: 'i1', why: 'golden hour wide', keys: [K(R.i1, ['goldman', 'prop:pole'], 'MS', -12, 6, 50, o)]},
  {name: 'i2', why: 'insert: the pole spins, camera orbits', keys: [K(R.i2, 'prop:pole', 'CU', -20, 3, 40, {push: 1.02}), K(T('i2', 'jalan'), 'prop:pole', 'CU', 20, 3, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.02})]},
  {name: 'i3', why: 'barber points at the OPERASI sign', keys: [K(R.i3, ['goldman', 'prop:signop'], 'MS', 10, 3, 48, o)]},
  {name: 'i4', why: 'sign changes to HANYA CUKUR, pull back', keys: [K(R.i4, ['goldman', 'prop:signop'], 'MS', 10, 3, 48, o), K(T('i4', 'pun'), ['goldman', 'prop:pole'], 'FS', -10, 6, 52, {move: 'pullpush', lead: 0.3, dur: 1.4, push: 1.02})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
