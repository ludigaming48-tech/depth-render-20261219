// Set for "Level kedalaman laut": the whole world is the ocean kit (ship, sea, signboards, wreck, trench, creatures) + two interior zones (sub cabin, foam). No town, no street.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {OceanView} from '../../engine/kits/ocean/ocean';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => React.useMemo(() => ({}), []);
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, cam}) => <OceanView t={st.ocean} f={f} cam={cam} people={st.people} />;
export const SetAfter: React.FC<P> = () => null;
