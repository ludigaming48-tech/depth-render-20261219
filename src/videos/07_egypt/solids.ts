import {staticSolids, desertSolids} from '../../engine/kits/desert/desertGeom';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...staticSolids()];
export const LOGIC_SOLIDS: Box[] = staticSolids().filter((b) => b[2] < 1.0);   // low solids only (people are 1.4 m tall; the lab ceiling is at 3.6 m)
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  // crowd shots: the foreground pullers ARE the subject (a rope line seen along its length)
  {key: 'f1', kind: 'FGBLOCK', why: 'gate false positive: the puller is 0.3 m ahead of the near plane but 4.8 m off the axis, far outside the frame'}, {key: 'g1', kind: 'FGBLOCK', why: 'same false positive (puller far outside the frame, only the projection rect wraps)'},
  {key: 'b1', kind: 'FGBLOCK', why: 'crowd shot: the pullers are the subject'}, {key: 'e0', kind: 'FGBLOCK', why: 'crowd shot'}, {key: 'f2', kind: 'FGBLOCK', why: 'crowd shot'},
];
/** the colossus on its sledge moves with the story: the gates ask for it per frame */
export const DYN_SOLIDS = (st: any): Box[] => desertSolids(st.desert ?? {});
