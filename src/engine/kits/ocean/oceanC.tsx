// ENGINE kit "ocean", part C (video 9 v2): the DENSE background the first version lacked. A rock slope behind the water column with ledges, stacks and per-level dressing (L1 reef, L2 sponges and sea fans,
// L3 glass sponges + chains of light, L4 hydrothermal chimneys with smoke, L5 tube worms), a patrolling shark, and the stage-driven events: turtle, squid + ink, glowing jelly, dumbo octopus, amphipod swarm,
// the school that escorts the cup, and the dashed ghost outline of the cup's ORIGINAL size. Static dressing is culled by the camera's depth (+-34 m) so the frame cost stays flat. Flat toon, no shadows.
import React from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {paintRockWall} from './oceanTex';
import {P, Seg, S3, cyl, sph, box, circ, cone8, ico, tor, hemi, hash, cl, ease} from './oceanA';
import {SURF, SEABED, TIT_Y, type V3, type Critter, type CupP} from './oceanGeom';

let _C: any = null;
const MC = () => { if (_C || typeof document === 'undefined') return _C; const T = lookToon, B = (c: string, o: any = {}) => new THREE.MeshBasicMaterial({color: c, ...o});
  const wallT = paintRockWall('#7b8088'); wallT.repeat.set(8, 10);
  _C = {
    wall: T({color: '#c8ccd2', map: wallT}), stack: T({color: '#6c727c'}), stackL: T({color: '#8a8f96'}),
    coP: T({color: '#ff6f91'}), coO: T({color: '#ff9a3c'}), coU: T({color: '#a65df0'}), coY: T({color: '#ffd23a'}), coG: T({color: '#5ad17a'}), coB: T({color: '#3aa8ff'}),
    kelp: T({color: '#6fbf3a'}), kelpD: T({color: '#3f8f2a'}),
    sponge: T({color: '#f0a23c'}), spongeP: T({color: '#c75a9a'}), glassS: T({color: '#e9f4ee'}), fan: T({color: '#ff7a3a'}), spongeIn: T({color: '#5a2a20'}),
    shell: T({color: '#5a8a3a'}), shellD: T({color: '#3a6226'}), skin: T({color: '#a9d070'}),
    squid: T({color: '#e8706a'}), squidL: T({color: '#ffb7a0'}),
    shark: T({color: '#7d8a96'}), sharkL: T({color: '#e4e9ec'}),
    chim: T({color: '#2c2630'}), chimH: B('#ff7a1a'), smoke: B('#4a3e46', {transparent: true, opacity: 0.5, depthWrite: false}), ember: B('#ffb347', {fog: false}),
    ink: B('#150c24', {transparent: true, opacity: 0.85, depthWrite: false}),
    amph: B('#aef6ff', {transparent: true, opacity: 0.8, depthWrite: false}), amphL: B('#ffffff'),
    octo: T({color: '#f0a0c0'}), octoD: T({color: '#d878a0'}),
    jB: B('#fff0b0', {transparent: true, opacity: 0.72, depthWrite: false}), jT: B('#ffe27a', {transparent: true, opacity: 0.6, depthWrite: false}),
    string: B('#9ff6ff', {fog: true}),
    ghost: B('#ffd23a', {fog: false, depthTest: false, depthWrite: false, transparent: true}),
  }; return _C; };

// ---------- dressing pieces ----------
const Branch: React.FC<{p: V3; s: number; k: number; mat: any}> = ({p, s, k, mat}) => (<group position={p} scale={s}>
  {Array.from({length: 5}, (_, i) => { const a = (i / 5) * 6.28 + k, lean = 0.25 + 0.35 * hash(k + i), h = 0.8 + 0.7 * hash(k + i + 3), tip: V3 = [Math.cos(a) * lean * h, h, Math.sin(a) * lean * h];
    return <group key={i}><Seg a={[0, 0, 0]} b={tip} r={0.07} m={mat} c={false} /><P g={sph} m={mat} p={tip} s={S3(0.1)} c={false} rc={false} />
      <Seg a={[tip[0] * 0.6, tip[1] * 0.6, tip[2] * 0.6]} b={[tip[0] * 1.5, tip[1] * 1.3, tip[2] * 1.5 + 0.15]} r={0.05} m={mat} c={false} /></group>; })}</group>);
const Dome: React.FC<{p: V3; s: number; mat: any; ring: any}> = ({p, s, mat, ring}) => (<group position={p} scale={s}><P g={hemi} m={mat} s={[0.8, 0.62, 0.8]} c={false} rc={false} />
  {[0.5, 0.74].map((r, i) => <P key={i} g={tor} m={ring} p={[0, 0.1 + i * 0.28, 0]} s={[r, r, r * 0.9]} r={[Math.PI / 2, 0, 0]} c={false} rc={false} />)}</group>);
const FanC: React.FC<{p: V3; s: number; mat: any; ry: number}> = ({p, s, mat, ry}) => (<group position={p} scale={s} rotation={[0, ry, 0]}><P g={cyl} m={mat} p={[0, 0.8, 0]} s={[0.7, 0.03, 0.7]} r={[Math.PI / 2, 0, 0]} c={false} rc={false} />
  {Array.from({length: 7}, (_, i) => <Seg key={i} a={[0, 0, 0]} b={[(i - 3) * 0.2, 1.45, 0]} r={0.025} m={mat} c={false} />)}<P g={tor} m={mat} p={[0, 0.8, 0]} s={[0.72, 0.72, 0.5]} c={false} rc={false} /></group>);
const Tubes: React.FC<{p: V3; s: number; mat: any; k: number}> = ({p, s, mat, k}) => (<group position={p} scale={s}>{Array.from({length: 4}, (_, i) => { const h = 0.7 + 0.6 * hash(k + i), x = (i - 1.5) * 0.28;
  return <group key={i} position={[x, 0, hash(k + i + 5) * 0.2]}><P g={cyl} m={mat} p={[0, h / 2, 0]} s={[0.1, h, 0.1]} c={false} rc={false} /><P g={tor} m={mat} p={[0, h, 0]} s={[0.1, 0.1, 0.1]} r={[Math.PI / 2, 0, 0]} c={false} rc={false} /></group>; })}</group>);
const Kelp: React.FC<{p: V3; s: number; k: number; f: number; m: any}> = ({p, s, k, f, m}) => (<group position={p} scale={s}>{Array.from({length: 5}, (_, i) => { const pts: V3[] = []; for (let j = 0; j < 6; j++) pts.push([Math.sin(f * 0.04 + j * 0.55 + i + k) * 0.12 * j + (i - 2) * 0.28, j * 0.8, Math.cos(f * 0.03 + j * 0.4 + i) * 0.1 * j]);
  return <group key={i}>{pts.slice(1).map((q, j) => <Seg key={j} a={pts[j]} b={q} r={0.07 - j * 0.008} m={i % 2 ? m.kelp : m.kelpD} c={false} />)}</group>; })}</group>);
const Vase: React.FC<{p: V3; s: number; mat: any; inM: any}> = ({p, s, mat, inM}) => (<group position={p} scale={s}><P g={cyl} m={mat} p={[0, 0.5, 0]} s={[0.36, 1.0, 0.36]} c={false} rc={false} /><P g={cyl} m={mat} p={[0, 0.05, 0]} s={[0.22, 0.12, 0.22]} c={false} rc={false} />
  <P g={tor} m={mat} p={[0, 1.0, 0]} s={[0.36, 0.36, 0.36]} r={[Math.PI / 2, 0, 0]} c={false} rc={false} /><P g={circ} m={inM} p={[0, 1.005, 0]} s={S3(0.3)} r={[-Math.PI / 2, 0, 0]} c={false} rc={false} /></group>);
const GlassS: React.FC<{p: V3; s: number; m: any; f: number}> = ({p, s, m, f}) => (<group position={p} scale={s}><P g={cyl} m={m.glassS} p={[0, 0.9, 0]} s={[0.3, 1.8, 0.3]} c={false} rc={false} />
  {[0.4, 0.8, 1.2, 1.6].map((y, i) => <P key={i} g={tor} m={m.glassS} p={[0, y, 0]} s={[0.32, 0.32, 0.32]} r={[Math.PI / 2, 0, 0]} c={false} rc={false} />)}
  <P g={sph} m={m.ember} p={[0.2, 1.95, 0.1]} s={S3(0.035 + 0.015 * Math.sin(f * 0.2 + s))} c={false} rc={false} /></group>);
const Chain: React.FC<{p: V3; f: number; m: any; k: number}> = ({p, f, m, k}) => (<group position={p}>{Array.from({length: 10}, (_, i) => <P key={i} g={sph} m={i % 3 ? m.string : m.jT} p={[Math.sin(f * 0.03 + i * 0.5 + k) * 0.35, -i * 0.42, Math.cos(f * 0.03 + i * 0.5 + k) * 0.25]} s={S3(0.09 + 0.05 * (i % 3 === 0 ? 1 : 0))} c={false} rc={false} />)}</group>);
const Chimney: React.FC<{p: V3; s: number; f: number; m: any; glow: boolean}> = ({p, s, f, m, glow}) => (<group position={p} scale={s}>
  <P g={cone8} m={m.chim} p={[0, 1.2, 0]} s={[0.9, 2.4, 0.9]} c={false} rc={false} /><P g={cone8} m={m.chim} p={[0.7, 0.8, 0.2]} s={[0.55, 1.6, 0.55]} c={false} rc={false} /><P g={cyl} m={m.chimH} p={[0, 2.38, 0]} s={[0.16, 0.14, 0.16]} c={false} rc={false} />
  {Array.from({length: 9}, (_, i) => { const u = (f / 30 * 0.45 + i / 9) % 1; return <P key={i} g={sph} m={m.smoke} p={[Math.sin(i * 2.1 + u * 3) * 0.25 * u + 0.5 * u, 2.5 + u * 5.5, Math.cos(i * 1.7) * 0.2]} s={S3(0.22 + 0.7 * u)} c={false} rc={false} />; })}
  {Array.from({length: 5}, (_, i) => { const u = (f / 30 * 0.8 + i / 5) % 1; return <P key={'e' + i} g={sph} m={m.ember} p={[Math.sin(i * 3.1) * 0.3 * u, 2.5 + u * 2.4, Math.cos(i * 2.3) * 0.25 * u]} s={S3(0.045 * (1 - u))} c={false} rc={false} />; })}
  {glow && <pointLight position={[0, 3.0, 1.4]} intensity={24} distance={13} decay={1.5} color={'#ff8a3a'} />}</group>);
const Worms: React.FC<{p: V3; k: number; f: number; m: any; b: any}> = ({p, k, f, b}) => (<group position={p}>{Array.from({length: 8}, (_, i) => { const a = i * 0.8 + k, h = 0.5 + 0.6 * hash(i + k * 3), r = 0.1 + 0.4 * hash(i + k), sw = Math.sin(f * 0.05 + i) * 0.08;
  return <group key={i} position={[Math.cos(a) * r, 0, Math.sin(a) * r]} rotation={[sw, 0, sw]}><P g={cyl} m={b.worm} p={[0, h / 2, 0]} s={[0.045, h, 0.045]} c={false} rc={false} /><P g={sph} m={b.wormR} p={[0, h, 0]} s={[0.07, 0.12, 0.07]} c={false} rc={false} /></group>; })}</group>);

// ---------- creatures ----------
const Eye: React.FC<{p: V3; r: number; m: any; look?: number}> = ({p, r, m, look = 0.35}) => (<group position={p}><P g={sph} m={m.white} s={S3(r)} c={false} rc={false} /><P g={sph} m={m.black} p={[r * look, 0, r * 0.6]} s={S3(r * 0.55)} c={false} rc={false} /></group>);
const Turtle: React.FC<{c: Critter; f: number; m: any; C: any}> = ({c, f, m, C}) => { const fl = Math.sin(f * 0.2) * 0.45;
  return (<group position={c.p} rotation={[0, c.ry ?? 0, 0]} scale={c.s ?? 1}>
    <P g={hemi} m={C.shell} p={[0, 0.02, 0]} s={[0.95, 0.52, 0.72]} c={false} rc={false} /><P g={sph} m={C.skin} p={[0, -0.02, 0]} s={[0.9, 0.16, 0.66]} c={false} rc={false} />
    {[[0, 0.5, 0, 0.3], [-0.4, 0.4, 0, 0.24], [0.4, 0.4, 0, 0.24], [0, 0.4, 0.3, 0.2], [0, 0.4, -0.3, 0.2]].map((q, i) => <P key={i} g={ico} m={C.shellD} p={[q[0], q[1], q[2]]} s={[q[3], 0.07, q[3] * 0.85]} c={false} rc={false} />)}
    <group position={[1.0, 0.1, 0]}><P g={sph} m={C.skin} s={[0.3, 0.24, 0.24]} c={false} rc={false} />{[-1, 1].map((sd) => <Eye key={sd} p={[0.14, 0.09, sd * 0.16]} r={0.095} m={m} />)}<P g={sph} m={C.shellD} p={[0.26, -0.04, 0]} s={[0.1, 0.05, 0.12]} c={false} rc={false} /></group>
    {[-1, 1].map((sd) => <group key={sd}><group position={[0.5, -0.02, sd * 0.62]} rotation={[sd * fl, 0, 0]}><P g={sph} m={C.skin} p={[0.25, 0, sd * 0.3]} s={[0.55, 0.07, 0.22]} r={[0, sd * 0.5, 0]} c={false} rc={false} /></group>
      <group position={[-0.6, -0.02, sd * 0.4]} rotation={[sd * fl * 0.6, 0, 0]}><P g={sph} m={C.skin} p={[-0.1, 0, sd * 0.1]} s={[0.28, 0.05, 0.12]} c={false} rc={false} /></group></group>)}
  </group>); };
const Squid: React.FC<{c: Critter; f: number; m: any; C: any}> = ({c, f, m, C}) => { const pu = 1 + 0.1 * Math.sin(f * 0.4), w = Math.sin(f * 0.25);
  return (<group position={c.p} rotation={[0, c.ry ?? 0, 0]} scale={c.s ?? 1}>
    <P g={cone8} m={C.squid} p={[-0.7, 0, 0]} s={[0.42 * pu, 1.8, 0.42 * pu]} r={[0, 0, Math.PI / 2]} c={false} rc={false} /><P g={sph} m={C.squidL} p={[-1.45, 0, 0]} s={[0.35, 0.05, 0.85]} c={false} rc={false} />
    <P g={sph} m={C.squid} p={[0.4, 0, 0]} s={[0.42, 0.34, 0.34]} c={false} rc={false} />{[-1, 1].map((sd) => <Eye key={sd} p={[0.5, 0.06, sd * 0.28]} r={0.15} m={m} />)}
    {Array.from({length: 8}, (_, i) => { const a = (i / 8) * 6.28, y = Math.sin(a) * 0.16, z = Math.cos(a) * 0.16; return <Seg key={i} a={[0.7, y, z]} b={[1.5 + (i % 2) * 0.3, y * 2 + w * 0.1, z * 2.4 + w * 0.12 * (i % 2 ? 1 : -1)]} r={0.035} m={C.squid} c={false} />; })}
  </group>); };
const JellyBig: React.FC<{c: Critter; f: number; C: any}> = ({c, f, C}) => { const k = c.k ?? 0, pu = 1 + 0.1 * Math.sin(f * 0.16), s = c.s ?? 1;
  return (<group position={c.p} scale={s}><mesh geometry={hemi} material={C.jB} scale={[1.0 * pu, 0.75 / pu, 1.0 * pu]} />
    {Array.from({length: 9}, (_, i) => { const a = i / 9 * 6.28; return <Seg key={i} a={[Math.cos(a) * 0.8, 0, Math.sin(a) * 0.8]} b={[Math.cos(a) * 0.7 + Math.sin(f * 0.1 + i) * 0.22, -1.7 - 0.3 * hash(i), Math.sin(a) * 0.7]} r={0.04} m={C.jT} c={false} />; })}
    {k > 0.02 && <pointLight position={[0, -0.2, 1.4]} intensity={60 * k} distance={16} decay={1.4} color={'#fff0b8'} />}</group>); };
const Octo: React.FC<{c: Critter; f: number; m: any; C: any}> = ({c, f, m, C}) => { const fl = Math.sin(f * 0.25) * 0.35, bob = Math.sin(f * 0.07) * 0.1;
  return (<group position={[c.p[0], c.p[1] + bob, c.p[2]]} rotation={[0, c.ry ?? 0, 0]} scale={c.s ?? 1}>
    <P g={sph} m={C.octo} s={[0.55, 0.5, 0.5]} c={false} rc={false} />{[-1, 1].map((sd) => <group key={sd} position={[0, 0.28, sd * 0.5]} rotation={[sd * fl, 0, 0]}><P g={sph} m={C.octoD} p={[0, 0, sd * 0.2]} s={[0.26, 0.3, 0.07]} r={[0, 0, 0.2]} c={false} rc={false} /></group>)}
    {[-1, 1].map((sd) => <Eye key={sd} p={[0.4, 0.08, sd * 0.22]} r={0.13} m={m} />)}
    <P g={cone8} m={C.octoD} p={[0, -0.6, 0]} s={[0.55, 0.75, 0.55]} r={[Math.PI, 0, 0]} c={false} rc={false} />
    {Array.from({length: 6}, (_, i) => { const a = i / 6 * 6.28; return <Seg key={i} a={[Math.cos(a) * 0.4, -0.9, Math.sin(a) * 0.4]} b={[Math.cos(a) * 0.55 + Math.sin(f * 0.1 + i) * 0.1, -1.25, Math.sin(a) * 0.55]} r={0.05} m={C.octoD} c={false} />; })}
  </group>); };
const Amphi: React.FC<{c: Critter; f: number; C: any}> = ({c, f, C}) => { const sc = c.k ?? 0;   // k: 0 gathered round the cup .. 1 scattered
  return (<group position={c.p}>{Array.from({length: 16}, (_, i) => { const ph = hash(i) * 6.28, om = 0.05 * (0.8 + 0.4 * hash(i + 2)), an = ph + f * om, r = (0.8 + 0.9 * hash(i + 4)) * (1 + sc * 2.5), y = Math.sin(an * 1.6 + i) * 0.7 * (1 + sc);
    return <group key={i} position={[Math.cos(an) * r, y, Math.sin(an) * r * 0.6]} rotation={[0, -an + 1.6, 0]} scale={0.75 + 0.5 * hash(i + 6)}>
      <P g={sph} m={C.amph} s={[0.13, 0.05, 0.05]} c={false} rc={false} />{[1, 2, 3].map((j) => <P key={j} g={sph} m={C.amph} p={[-0.08 * j, -0.01 * j, 0]} s={[0.07 - 0.012 * j, 0.04, 0.04]} c={false} rc={false} />)}
      <P g={sph} m={C.amphL} p={[0.1, 0.02, 0.035]} s={S3(0.018)} c={false} rc={false} /><Seg a={[0.12, 0.02, 0]} b={[0.24, 0.07, 0]} r={0.006} m={C.amph} c={false} /></group>; })}</group>); };
const Shark: React.FC<{f: number; C: any; m: any}> = ({f, C, m}) => { const u = ((f / 30 / 16 + 0.35) % 1), x = -34 + 68 * u, w = Math.sin(f * 0.12) * 0.1;
  return (<group position={[x, -9.5, -10]} rotation={[0, 0, 0]} scale={1.6}>
    <P g={sph} m={C.shark} s={[1.6, 0.36, 0.42]} c={false} rc={false} /><P g={sph} m={C.sharkL} p={[0.1, -0.13, 0]} s={[1.4, 0.2, 0.36]} c={false} rc={false} />
    <P g={cone8} m={C.shark} p={[0.15, 0.5, 0]} s={[0.25, 0.65, 0.05]} r={[0, 0, -0.35]} c={false} rc={false} />
    <group position={[-1.5, 0, 0]} rotation={[0, w, 0]}><P g={cone8} m={C.shark} p={[-0.4, 0.2, 0]} s={[0.18, 0.7, 0.05]} r={[0, 0, Math.PI / 2 + 0.4]} c={false} rc={false} /><P g={cone8} m={C.shark} p={[-0.35, -0.15, 0]} s={[0.12, 0.42, 0.05]} r={[0, 0, Math.PI / 2 - 0.4]} c={false} rc={false} /></group>
    <P g={cone8} m={C.shark} p={[0.4, -0.2, 0.4]} s={[0.1, 0.5, 0.02]} r={[0.6, 0, -1.9]} c={false} rc={false} /><Eye p={[1.1, 0.07, 0.3]} r={0.07} m={m} />
  </group>); };
const School: React.FC<{p: V3; n: number; r: number; f: number; a: any; z: any}> = ({p, n, r, f, a, z}) => (<group>{Array.from({length: n}, (_, i) => { const ph = hash(i + 1.7) * 6.28, om = 0.07 * (0.8 + 0.4 * hash(i + 3)), an = ph + f * om, rr = r * (0.6 + 0.4 * hash(i + 9)), x = p[0] + rr * Math.cos(an), zz = p[2] + rr * 0.7 * Math.sin(an), y = p[1] + Math.sin(an * 1.9 + i) * 0.9 + (hash(i + 1) - 0.5) * 1.0, dx = -Math.sin(an) * rr, dz = 0.7 * Math.cos(an) * rr, wag = Math.sin(f * 0.6 + i) * 0.5;
  return <group key={i} position={[x, y, zz]} rotation={[0, -Math.atan2(dz, dx), 0]} scale={0.9 + 0.4 * hash(i + 5)}><P g={sph} m={i % 3 ? a : z} s={[0.28, 0.14, 0.07]} c={false} rc={false} /><group position={[-0.26, 0, 0]} rotation={[0, wag, 0]}><P g={cone8} m={i % 3 ? a : z} p={[-0.1, 0, 0]} s={[0.12, 0.15, 0.03]} r={[0, 0, Math.PI / 2]} c={false} rc={false} /></group></group>; })}</group>);
const Ink: React.FC<{p: V3; t: number; C: any}> = ({p, t, C}) => { const u = cl(t / 2.4); return (<group position={p}>{t >= 0 && u < 1 && Array.from({length: 14}, (_, i) => { const a = hash(i) * 6.28, d = (0.2 + 1.5 * ease(u)) * (0.5 + hash(i + 3)), sz = (0.28 + 0.5 * hash(i + 5)) * (0.4 + 1.2 * ease(u)) * (1 - 0.55 * u);
  return <mesh key={i} geometry={sph} material={C.ink} position={[Math.cos(a) * d * 0.9 - 0.8 * ease(u), Math.sin(a * 1.3) * d * 0.7, Math.sin(a) * d * 0.5]} scale={S3(sz)} />; })}</group>); };
/** the dashed outline of the cup's ORIGINAL size, drawn in the cup's own frame (yaw toward the camera), always on top */
const Ghost: React.FC<{c: CupP; cam: THREE.Vector3; k: number; C: any}> = ({c, cam, k, C}) => { const yaw = Math.atan2(cam.x - c.p[0], cam.z - c.p[2]) + (c.ry ?? 0), pts: V3[] = [[-0.25, 0.25, 0.27], [0.25, 0.25, 0.27], [0.18, -0.25, 0.27], [-0.18, -0.25, 0.27]];
  return (<group position={c.p} rotation={[0, yaw, 0]}>{pts.map((a, e) => { const b = pts[(e + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]), n = Math.round(L / 0.085);
    return Array.from({length: n}, (_, i) => { const u = (i + 0.5) / n; return <mesh key={e + '_' + i} geometry={box} material={C.ghost} position={[a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 0.27]} rotation={[0, 0, ang]} scale={[0.05, 0.016, 0.004]} renderOrder={12} />; }); })}</group>); };

// ---------- the static slope ----------
type Ledge = {p: V3; s: V3; i: number};
const LEDGES: Ledge[] = (() => { const A: Ledge[] = []; for (let i = 0; i < 58; i++) { const side = i % 2 ? 1 : -1, y = SURF - 4.0 - i * 2.95, wob = hash(i * 3.1), x = side * (0.8 + wob * 7.5), z = -6.2 - hash(i + 9) * 4.5;   // near layer: right behind the cup column, inside a portrait frame
  if (y > SEABED + 3 && !(y > TIT_Y - 8 && y < TIT_Y + 18 && x > -1)) A.push({p: [x, y, z], s: [2.6 + hash(i + 1) * 3, 0.8 + hash(i + 2) * 0.6, 2.2 + hash(i + 4) * 1.8], i}); } return A; })();
/** the far layer: bigger bare shelves (no dressing) so the wall behind never shows empty water */
const FAR: Ledge[] = (() => { const A: Ledge[] = []; for (let i = 0; i < 44; i++) { const side = i % 2 ? 1 : -1, y = SURF - 2.0 - i * 3.9, x = side * (hash(i * 5.3 + 1) * 15), z = -13 - hash(i + 31) * 4;
  if (y > SEABED + 2 && !(y > TIT_Y - 8 && y < TIT_Y + 18 && x > -1)) A.push({p: [x, y, z], s: [4 + hash(i + 7) * 5, 1.2 + hash(i + 8) * 0.9, 3 + hash(i + 12) * 2.5], i: 100 + i}); } return A; })();
const STACKS: {p: V3; s: V3; i: number}[] = Array.from({length: 22}, (_, i) => ({p: [(i % 2 ? 1 : -1) * (3 + hash(i * 2.3) * 13), SURF - 6 - i * 7.5 + hash(i) * 3, -11 - hash(i + 4) * 3] as V3, s: [2.4 + hash(i + 1) * 2.4, 7 + hash(i + 2) * 5, 2.4 + hash(i + 3) * 2] as V3, i}));
const lv = (y: number) => y > SURF - 24 ? 1 : y > SURF - 48 ? 2 : y > SURF - 96 ? 3 : y > SURF - 120 ? 4 : 5;
const Dress: React.FC<{l: Ledge; f: number; cam: THREE.Vector3; m: any; b: any; C: any}> = ({l, f, cam, m, b, C}) => { const i = l.i, L = lv(l.p[1]), top = l.s[1] * 0.55, h = hash, near = Math.abs(cam.y - l.p[1]) < 14;
  const at = (dx: number, dz = 0): V3 => [dx * l.s[0] * 0.8, top, dz * l.s[2] * 0.7];
  return (<group position={l.p}>
    {L === 1 && <>
      <Branch p={at(-0.6)} s={0.9 + 0.5 * h(i)} k={i} mat={[C.coP, C.coO, C.coU][i % 3]} /><Dome p={at(0.1, 0.4)} s={0.8 + 0.4 * h(i + 2)} mat={[C.coY, C.coB, C.coG][i % 3]} ring={C.coP} />
      <FanC p={at(0.7, -0.2)} s={0.9} mat={C.coU} ry={0.3 + h(i)} /><Tubes p={at(-0.15, -0.4)} s={0.9} mat={C.coO} k={i} />{i % 3 === 0 && <Kelp p={at(0.95, 0.3)} s={1.1} k={i} f={f} m={C} />}{i % 3 === 1 && <Branch p={at(0.4, -0.3)} s={0.8} k={i + 4} mat={C.coY} />}</>}
    {L === 2 && <>
      <Vase p={at(-0.6)} s={1.3 + 0.5 * h(i)} mat={C.sponge} inM={C.spongeIn} /><Vase p={at(0.5, 0.3)} s={1.0} mat={C.spongeP} inM={C.spongeIn} /><FanC p={at(0.1, -0.4)} s={1.3} mat={C.fan} ry={h(i) * 2} />
      <Tubes p={at(0.85)} s={1.0} mat={C.spongeP} k={i} /></>}
    {L === 3 && <>
      <GlassS p={at(-0.6)} s={1.2 + 0.6 * h(i)} m={C} f={f + i * 7} /><GlassS p={at(0.4, 0.3)} s={0.9} m={C} f={f + i * 3} /><GlassS p={at(0.9, -0.2)} s={1.3} m={C} f={f + i * 5} /><Chain p={[at(-0.9)[0], -0.5, 0.5]} f={f} m={C} k={i} /></>}
    {L === 4 && <>
      {i % 2 === 0 ? <Chimney p={at(0, 0)} s={1.2 + 0.5 * h(i)} f={f + i * 11} m={C} glow={near} /> : <Worms p={at(-0.3)} k={i} f={f} m={m} b={b} />}
      <Worms p={at(0.8, 0.3)} k={i + 3} f={f} m={m} b={b} />{i % 2 === 0 && <Worms p={at(-0.9, -0.2)} k={i + 9} f={f} m={m} b={b} />}</>}
    {L === 5 && <>
      <Worms p={at(-0.5)} k={i} f={f} m={m} b={b} /><Worms p={at(0.5, 0.3)} k={i + 2} f={f} m={m} b={b} /><Chain p={[at(0.9)[0], 0.2, 0.3]} f={f} m={C} k={i + 5} /></>}
  </group>); };
export const Slope: React.FC<{m: any; b: any; f: number; cam: THREE.Vector3}> = ({m, b, f, cam}) => { const C = MC(); if (!C) return null; const win = (y: number) => Math.abs(y - cam.y) < 34;
  return (<group>
    <mesh geometry={box} material={C.wall} position={[0, (SURF + SEABED) / 2, -26]} scale={[160, SURF - SEABED, 0.4]} />
    {STACKS.filter((s) => win(s.p[1])).map((s) => <mesh key={s.i} geometry={ico} material={s.i % 2 ? C.stack : C.stackL} position={s.p} scale={s.s} />)}
    {FAR.filter((l) => win(l.p[1])).map((l) => <mesh key={l.i} geometry={ico} material={l.i % 2 ? b.rockL : b.rock} position={l.p} scale={l.s} />)}
    {LEDGES.filter((l) => win(l.p[1])).map((l) => <group key={l.i}><mesh geometry={ico} material={l.i % 2 ? b.rock : b.rockL} position={l.p} scale={l.s} /><mesh geometry={ico} material={l.i % 2 ? b.rockL : b.rock} position={[l.p[0] + l.s[0] * 0.5, l.p[1] - 0.6, l.p[2] + 1.2]} scale={[l.s[0] * 0.55, l.s[1] * 1.2, l.s[2] * 0.6]} />
      <Dress l={l} f={f} cam={cam} m={m} b={b} C={C} /></group>)}
    {Math.abs(cam.y + 9.5) < 40 && <Shark f={f} C={C} m={m} />}
  </group>); };
/** the stage-driven events: critters, the escorting school, ink, the ghost outline */
export const Events: React.FC<{critters?: Critter[]; escort?: {p: V3; n: number; r: number}; ink?: {p: V3; t: number}; ghost?: number; cup0?: CupP; cam: THREE.Vector3; f: number; m: any; b: any}> = ({critters = [], escort, ink, ghost = 0, cup0, cam, f, m, b}) => { const C = MC(); if (!C) return null;
  return (<group>
    {critters.map((c, i) => c.kind === 'turtle' ? <Turtle key={i} c={c} f={f} m={m} C={C} /> : c.kind === 'squid' ? <Squid key={i} c={c} f={f} m={m} C={C} /> : c.kind === 'jelly' ? <JellyBig key={i} c={c} f={f} C={C} /> : c.kind === 'octo' ? <Octo key={i} c={c} f={f} m={m} C={C} /> : c.kind === 'amphi' ? <Amphi key={i} c={c} f={f} C={C} /> : null)}
    {escort && <School p={escort.p} n={escort.n} r={escort.r} f={f} a={b.fishY} z={b.fishB} />}
    {ink && <Ink p={ink.p} t={ink.t} C={C} />}
    {ghost > 0.02 && cup0 && <Ghost c={cup0} cam={cam} k={ghost} C={C} />}
  </group>); };
