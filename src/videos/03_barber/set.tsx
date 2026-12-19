// Set for "Tiang barber" v4: downtown block + barber props + two interiors. The interior shots hide nothing; the interiors sit at x=160.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {BarberView} from '../../engine/kits/downtown/barber';
import './townTweaks';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod, cam}) => (<>
  {!st.barber.room && <><Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} /></>}
  <BarberView t={st.barber} f={f} cam={cam} people={st.people} />
</>);
export const SetAfter: React.FC<P> = () => null;
