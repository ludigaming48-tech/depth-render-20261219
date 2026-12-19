// Set for "Oven microwave": the downtown block for the street shots + the micro kit (lab, mill, factory, office, kitchens, ovens, props) + barber items (scroll, stamp, sign).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import {BarberView} from '../../engine/kits/downtown/barber';
import {MicroView} from '../../engine/kits/downtown/micro';
import './townTweaks';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod, cam}) => (<>
  <Set m={d} f={f} /><Town tod={tod} /><StreetClock hours={st.clock} />
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
  <ThingsView t={st.things} f={f} cam={cam} />
  <MicroView t={st.micro} f={f} cam={cam} people={st.people} />
  <BarberView t={st.barber} f={f} cam={cam} people={st.people} />
</>);
export const SetAfter: React.FC<P> = () => null;
