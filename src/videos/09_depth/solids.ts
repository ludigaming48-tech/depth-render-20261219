import {staticSolids, standOn, SEABED, SURF} from '../../engine/kits/ocean/oceanGeom';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...staticSolids()];
/** people collide only with the low deck furniture (the hull top is the floor they stand on) */
export const LOGIC_SOLIDS: Box[] = staticSolids().filter((b) => /deck table|winch drum/.test(b[6]));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'g0', kind: 'OCCL', why: 'the subject IS the Titanic bow: its prop box lies inside the bow solid, so the checker sees the subject "behind" its own hull'},
  {key: 'g1', kind: 'OCCL', why: 'same: the subject is the Titanic bow itself (wide shot with the cup)'},
];
export const DYN_SOLIDS = (_st: any): Box[] => [];
/** surfaces people stand on besides the ground: the dive stage on the rope at 50 m */
export const STAND_ON: Box[] = [...standOn()];
/** the camera's floor: on deck / in the cabins y = 0.05; in the water column the sea floor + 15 cm */
export const CAM_FLOOR = (x: number, y: number, z: number) => (x > 100 || (x > -42 && x < -3 && Math.abs(z) < 5) ? 0.05 : y > SURF ? SURF + 0.1 : SEABED + 0.15);
