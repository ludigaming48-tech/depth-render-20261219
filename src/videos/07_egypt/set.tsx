// Set for "Pasir Basah": the whole world is the desert kit (Nile valley + haul line, quarry, tomb courtyard, physics lab, grain world, beach). No town, no street.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {LOOK_FOG, LOOK_BG} from '../../engine/look/look';
import {DesertView} from '../../engine/kits/desert/desert';
import type {Stage} from './stage';
// a warm peach haze for the valley (replace the object: `indoor` shares the old one)
(LOOK_FOG as any).day = {color: '#f3dcc0', near: 55, far: 260};
LOOK_BG.day = '#f3dcc0';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => React.useMemo(() => ({}), []);
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => <DesertView t={st.desert} f={f} cam={cam} people={st.people} />;
export const SetAfter: React.FC<P> = () => null;
