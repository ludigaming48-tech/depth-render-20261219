// Story tweak of the shared downtown block: clear the far parking lane around the action so the camera can stand in it, and drop the bins near the action (both sidewalks).
import {FAR_CARS, BINS} from '../../engine/kits/downtown/townData';
for (let i = FAR_CARS.length - 1; i >= 0; i--) if (FAR_CARS[i].x > -9 && FAR_CARS[i].x < 14) FAR_CARS.splice(i, 1);
for (let i = BINS.length - 1; i >= 0; i--) if (BINS[i][0] > 0 && BINS[i][0] < 15) BINS.splice(i, 1);   // both sidewalks: the far-side bin stood where the b1 camera is
