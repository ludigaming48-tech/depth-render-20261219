// Story tweak of the shared downtown block: the hydrant at x -18.6 stands right in front of the barber shop cast -> move it down the street.
// Imported by solids.ts (checkers) AND set.tsx (render) so both see the same street.
import {HYDRANTS} from '../../engine/kits/downtown/townData';
const i = HYDRANTS.findIndex((h) => h[0] === -18.6);
if (i >= 0) HYDRANTS[i] = [-28.4, 0, 7.6];
const j = HYDRANTS.findIndex((h) => h[0] === 20.5);
if (j >= 0) HYDRANTS[j] = [28.0, 0, 7.6];   // keep the bank-front block (x 19.4-25.4) clear for the surgeons' new house
