import './townTweaks';
import {townSolids} from '../../engine/kits/downtown/townData';
import {microSolids} from '../../engine/kits/downtown/microGeom';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...townSolids()];
export const LOGIC_SOLIDS: Box[] = townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
/** the room walls, the radar stand and the oven move with the story (they exist only in their shots): the gates ask for them per frame */
export const DYN_SOLIDS = (st: any): Box[] => microSolids(st.micro ?? {});
