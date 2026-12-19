import {staticSolids, wwSolids, CHURCH_C} from '../../engine/kits/castle/castleGeom';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...staticSolids()];
export const LOGIC_SOLIDS: Box[] = staticSolids().filter((b) => b[2] < 1.0 && !/wall|tower|gatehouse|keep|crag|ceiling/.test(b[6]) || /room table|church$/.test(b[6]));   // low solids only (people are 1.4 m tall; walls of the castle are stood ON by the wall guards)
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
/** the Warwolf base moves with the build state: the gates ask for it per frame */
export const DYN_SOLIDS = (st: any): Box[] => wwSolids(st.castle?.ww ? st.castle : {});

/** surfaces people stand on: the two wall tops (y = 7 / 9) and the church scaffold deck (top y = 3.07, planks at church-local (-2.65, 3.0, 4.85), 3.6 x 1.4) */
export const STAND_ON: Box[] = [...staticSolids().filter((b) => /^(front wall|inner wall)$/.test(b[6])), [CHURCH_C[0] - 2.65 - 1.8, CHURCH_C[0] - 2.65 + 1.8, 3.0, 3.07, CHURCH_C[2] + 4.85 - 0.7, CHURCH_C[2] + 4.85 + 0.7, 'scaffold deck']];
