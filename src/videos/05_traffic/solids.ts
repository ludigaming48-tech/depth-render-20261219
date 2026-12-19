import './townTweaks';
import {townSolids} from '../../engine/kits/downtown/townData';
import {signalSolids} from '../../engine/kits/downtown/signalGeom';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...townSolids()];
export const LOGIC_SOLIDS: Box[] = townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'c0', kind: 'OCCL', why: 'a carriage rushes across the foreground between the camera and the stuck pedestrians for about half a second: that wipe is the beat of the line "pejalan kaki terjebak"'},
];
/** carriages, horses, the gas tower, the booth, the signal posts and the clock tower move with the story: the gates ask for them per frame */
export const DYN_SOLIDS = (st: any): Box[] => signalSolids(st.signal ?? {});
