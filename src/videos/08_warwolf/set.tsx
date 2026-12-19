// Set for "Warwolf" (Stirling 1304): the whole world is the castle kit (English camp, castle, church, one interior zone dressed as war tent or scriptorium). No town, no street.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {LOOK_FOG, LOOK_BG, LOOK_LIGHT} from '../../engine/look/look';
import {CastleView} from '../../engine/kits/castle/castle';
import type {Stage} from './stage';
// a cool grey-green mist for the Scottish overcast (replace the object: `indoor` shares the old one)
(LOOK_FOG as any).day = {color: '#cdd5d9', near: 48, far: 240};
LOOK_BG.day = '#cdd5d9';
// overcast: a softer sun and a stronger sky fill (shadows stay readable, the stone does not blow out)
{ const L: any = LOOK_LIGHT.day; L.sunI = L.sunI * 0.82; L.hemiI = L.hemiI * 1.18; }
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => React.useMemo(() => ({}), []);
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => <CastleView t={st.castle} f={f} cam={cam} people={st.people} />;
export const SetAfter: React.FC<P> = () => null;
