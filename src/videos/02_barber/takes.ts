// Camera for "Tiang barber": one continuous take per beat; push-ins land on the narration word.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  pole: [[-18.6, 1.0, 4.9], [0.35, 0.95, 0.35]],
  basin: [[-20.0, 0.2, 7.05], [0.3, 0.25, 0.3]],
  staff: [[-19.5, 0.6, 6.2], [0.25, 0.6, 0.25]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'two-shot, push in; arc to the barber on "darahmu"', keys: [
    K(R.hook, ['goldman', 'oldman'], 'MS', 12, 6, 50, {push: 1.05}),
    K(T('hook', 'mengambil'), 'arms:goldman', 'MCU', -12, 3, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.06})]},
  {name: 'church', why: 'preacher forbids; travel to the barber on "Siapa"', keys: [
    K(R.church, 'preacher', 'MCU', 14, 3, 40, {push: 1.05}),
    K(T('church', 'Siapa'), 'goldman', 'MCU', -10, 3, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 'services', why: 'three customers, one barber', keys: [
    K(R.services, ['goldman', 'oldman', 'youngman'], 'MS', 0, 6, 52, {push: 1.04}),
    K(T('services', 'Mencabut'), 'youngman', 'MCU', 10, 3, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05}),
    K(T('services', 'Dokter'), 'arms:goldman', 'MCU', -8, 3, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 'staff', why: 'customer grips the staff; basin on the floor', keys: [
    K(R.staff, 'arms:oldman', 'MCU', 8, 4, 40, {push: 1.05}),
    K(T('staff', 'Satu'), 'prop:basin', 'CU', 4, 22, 40, {move: 'pullpush', lead: 0.3, dur: 0.8, push: 1.05})]},
  {name: 'pole', why: 'pole pops in beside the door', keys: [
    K(R.pole, 'goldman', 'MCU', -8, 3, 40, {push: 1.04}),
    K(T('pole', 'tongkat'), 'prop:pole', 'MS', 15, 4, 40, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.07})]},
  {name: 'union', why: 'three in a row, push to the banker on England', keys: [
    K(R.union, ['nurse', 'goldman', 'banker'], 'MCU', 0, 5, 46, {push: 1.05})]},
  {name: 'split', why: 'surgeons walk out, camera stays with the barber and settles on the pole', keys: [
    K(R.split, ['nurse', 'goldman', 'banker'], 'MS', 0, 5, 52, {push: 1.02}),
    K(T('split', 'Para'), 'goldman', 'MCU', 6, 4, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.04}),
    K(T('split', 'Tapi'), ['goldman', 'prop:pole'], 'MS', 12, 4, 46, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 'debate', why: 'historians argue; on "nyata" push to the pole', keys: [
    K(R.debate, ['teacher', 'oldman'], 'MS', -6, 5, 50, {push: 1.04}),
    K(T('debate', 'tongkatnya'), 'prop:pole', 'MS', 14, 4, 40, {move: 'arc', lead: 0.3, dur: 0.7, push: 1.06})]},
  {name: 'end', why: 'spinning pole, pull back to the street', keys: [
    K(R.end, 'prop:pole', 'MS', 12, 4, 40, {push: 1.04}),
    K(T('end', 'mengiklankan'), ['goldman', 'prop:pole', 'oldman'], 'MS', -10, 6, 52, {move: 'pullpush', lead: 0.3, dur: 1.2, push: 1.02})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
