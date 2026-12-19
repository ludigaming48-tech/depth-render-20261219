// ENGINE kit "ocean", part D (video 9 v2): the CONTROL ROOM (interior zone OFFR): the place where people react. A wide video wall (depth readout, the cup-cam feed that shows the cup shrinking against
// its dashed original size, a zone profile bar with a travelling marker), a long console with ordinary foam cups, warning beacons that glow red, chairs, wall plate. The crew themselves come from the stage
// (PersonP). Readout and feed textures are cached by their quantised value. Flat toon, unlit screens, HD canvases.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {paintReadout, paintFeed, paintProfile, profileFrac} from './oceanTex';
import {P, S3, cyl, sph, box, pln, tor, cupG} from './oceanA';
import {OFFR, SURF, depthY, type V3, type CtrlP} from './oceanGeom';

let _D: any = null;
const MD = () => { if (_D || typeof document === 'undefined') return _D; const T = lookToon, B = (c: string, o: any = {}) => new THREE.MeshBasicMaterial({color: c, ...o});
  const scr = (map: THREE.Texture) => new THREE.MeshBasicMaterial({map, toneMapped: false, fog: false});
  _D = {wall: T({color: '#3a4d6a'}), wallL: T({color: '#53688a'}), floor: T({color: '#222d3d'}), floorL: T({color: '#3a4a60'}), desk: T({color: '#dfe5ec'}), deskB: T({color: '#4b607c'}), bezel: T({color: '#11161f'}), lap: T({color: '#2b3340'}),
    chair: T({color: '#e8504a'}), chairD: T({color: '#2b3340'}), stripe: T({color: '#ffd23a'}), lamp: B('#ffffff'), red: B('#ff3b3b'), grn: B('#4cf08a'), yel: B('#ffd23a'), off: B('#3a2a2c'),
    profile: scr(paintProfile()), rd: new Map<string, THREE.Material>(), fd: new Map<string, THREE.Material>(),
    cupMat: T({color: '#fbfaf3'}), band: T({color: '#18b6c9'})}; return _D; };
const readoutMat = (D: any, depth: number, alarm: number) => { const d = depth < 1 ? 0 : depth >= 10900 ? 10935 : Math.round(depth / 50) * 50, key = d + '|' + (alarm > 0.5 ? 1 : 0); let r = D.rd.get(key); if (!r) { r = new THREE.MeshBasicMaterial({map: paintReadout(d, alarm), toneMapped: false, fog: false}); D.rd.set(key, r); } return r; };
const feedMat = (D: any, expr: any, s: number, dark: number) => { const q = Math.round(s * 20) / 20, key = expr + '|' + q + '|' + (dark > 0.5 ? 1 : 0); let r = D.fd.get(key); if (!r) { r = new THREE.MeshBasicMaterial({map: paintFeed(expr, q, dark), toneMapped: false, fog: false}); D.fd.set(key, r); } return r; };
const at = (x: number, y: number, z: number): V3 => [OFFR[0] + x, y, OFFR[2] + z];
export const ControlRoom: React.FC<{c: CtrlP; f: number; m: any}> = ({c, f, m}) => { const D = MD(); if (!D) return null; const al = c.alarm ?? 0, blink = al > 0.02 ? (Math.floor(f / 8) % 2 ? 1 : 0.25) : 0;
  const yc = 2.15, fr = profileFrac(-(depthY(Math.max(0, c.depth)) - SURF)), my = yc + 0.802 - fr * 1.604, mk = at(0.945, 0, -2.80);
  return (<group>
    {/* a narrow, tall room (the crew are about 1.2 m tall in these units): floor + tile grid, back wall, side walls, low ceiling with strips */}
    <P g={box} m={D.floor} p={at(0, -0.06, 14)} s={[7, 0.12, 40]} c={false} />{Array.from({length: 5}, (_, i) => <P key={i} g={box} m={D.floorL} p={at(-3 + i * 1.5, 0.002, 14)} s={[0.04, 0.01, 40]} c={false} rc={false} />)}{Array.from({length: 12}, (_, i) => <P key={'z' + i} g={box} m={D.floorL} p={at(0, 0.002, -3 + i * 2)} s={[7, 0.01, 0.04]} c={false} rc={false} />)}
    <P g={box} m={D.wall} p={at(0, 2.6, -3.2)} s={[7, 5.2, 0.3]} c={false} /><P g={box} m={D.wallL} p={at(0, 0.4, -3.02)} s={[7, 0.8, 0.1]} c={false} rc={false} /><P g={box} m={D.stripe} p={at(0, 0.82, -3.0)} s={[7, 0.06, 0.06]} c={false} rc={false} />
    <P g={box} m={D.wall} p={at(-3.5, 2.6, 0)} s={[0.3, 5.2, 12]} c={false} /><P g={box} m={D.wall} p={at(3.5, 2.6, 0)} s={[0.3, 5.2, 12]} c={false} /><P g={box} m={D.wall} p={at(0, 5.3, 4)} s={[7, 0.3, 20]} c={false} />
    {[-1.4, 1.4].map((x, i) => <P key={i} g={box} m={D.lamp} p={at(x, 5.12, 0.4)} s={[0.9, 0.05, 0.4]} c={false} rc={false} />)}
    {/* the video wall as a column: depth readout on top, the cup-cam feed and the zone profile below (all above the crew's heads) */}
    <P g={box} m={D.bezel} p={at(0.05, 2.9, -2.98)} s={[3.3, 3.75, 0.14]} c={false} />
    <mesh geometry={pln} material={readoutMat(D, c.depth, al)} position={at(0.05, 4.0, -2.88)} scale={[2.6, 1.3, 1]} />
    <mesh geometry={pln} material={feedMat(D, c.expr, c.s, c.dark ?? 0)} position={at(-0.35, yc, -2.88)} scale={[1.9, 1.9, 1]} />
    <mesh geometry={pln} material={D.profile} position={at(1.0, yc, -2.88)} scale={[0.63, 1.9, 1]} />
    {[[-0.9, D.grn], [-0.35, D.yel], [0.2, al > 0.5 ? D.red : D.off]].map(([x, mat], i) => <P key={i} g={sph} m={mat} p={at(x as number, 3.22, -2.84)} s={S3(0.07)} c={false} rc={false} />)}
    <P g={sph} m={D.red} p={[mk[0], my, mk[2]]} s={S3(0.06)} c={false} rc={false} /><P g={box} m={D.red} p={[mk[0] - 0.12, my, mk[2]]} s={[0.16, 0.025, 0.02]} c={false} rc={false} />
    {[-2.9, 2.9].map((x, i) => <group key={i}><P g={cyl} m={D.deskB} p={at(x, 3.6, -2.9)} s={[0.2, 0.12, 0.2]} c={false} rc={false} /><P g={sph} m={al > 0.02 && blink > 0.5 ? D.red : D.off} p={at(x, 3.8, -2.9)} s={S3(0.24)} c={false} rc={false} /></group>)}
    {/* a low console in front of the crew: laptops, ordinary foam cups at the edge */}
    <P g={box} m={D.deskB} p={at(0, 0.2, 1.7)} s={[3.4, 0.4, 0.8]} c={false} /><P g={box} m={D.desk} p={at(0, 0.43, 1.7)} s={[3.5, 0.06, 0.9]} c={false} rc={false} />
    {[-0.95, 0.95].map((x, i) => <group key={i}><P g={box} m={D.lap} p={at(x, 0.62, 1.8)} s={[0.55, 0.32, 0.04]} r={[-0.16, 0, 0]} c={false} rc={false} /><P g={sph} m={D.lamp} p={at(x, 0.62, 1.83)} s={S3(0.04)} c={false} rc={false} /></group>)}
    {[[-1.45, 1.9], [1.45, 1.92], [0, 2.0]].map(([x, z], i) => <group key={i} position={at(x, 0.58, z)}><mesh geometry={cupG} material={m.cup} scale={[0.55, 0.55, 0.55]} /><P g={tor} m={D.cupMat} p={[0, 0.14, 0]} s={S3(0.14)} r={[Math.PI / 2, 0, 0]} c={false} rc={false} /></group>)}
    <pointLight position={at(0, 4.6, 1.8)} intensity={18} distance={14} decay={1.2} color={'#fff2dc'} /><pointLight position={at(0, 1.8, -0.4)} intensity={5} distance={7} decay={1.4} color={'#9fe8ff'} />
    {al > 0.02 && <pointLight position={at(0, 3.4, 1.2)} intensity={20 * blink} distance={11} decay={1.4} color={'#ff4a3a'} />}
  </group>); };
