import {levels} from '../course/index.js';
import {readBinders} from './binders.js';
// These are inventories of the drawing, not lists of accepted correspondences.
// A four-vertex convex figure permits either diagonal as an auxiliary line.
const quad = ['ABC','ABD','ACD','BCD'];
const pair = ['ABC','DEF'];
const pairIds = ['three-sides','hinge-sas','two-angles-side','aas-from-asa','rhs','aaa-counterexample'];
const triangleScenes = Object.fromEntries(pairIds.map(id=>[id,{triangles:pair}]));
export const scenes = {
  ...triangleScenes,
  'elements-equal-angles':{triangles:['ABC']},
  'elements-half-segment':{triangles:['APM','BPM'],names:{P:'X'}},
  'elements-erect-perpendicular':{triangles:['APM','BPM'],names:{P:'X'}},
  'spot-collinear':{points:'ABCD',lines:['l'],incidence:true},
  'alternate-interior':{segments:['PU','UV','QV'],angles:['PUV','QVU','UPV','UVQ'],names:{P:'p',U:'u',V:'v',Q:'q'},transversal:true,parallels:true},
  'parallel-converse':{segments:['PU','UV','QV'],angles:['PUV','QVU'],names:{P:'p',U:'u',V:'v',Q:'q'},transversal:true,parallels:true},
  'one-pair':{triangles:quad,convex:'convex',parallels:true},
  'opposite-pairs':{triangles:quad,convex:'q',parallels:true},
  'half-a-rectangle':{triangles:quad,convex:'q',parallels:true},
  'one-parallel-pair':{triangles:quad,convex:'q',parallels:true},
  'rhombus-perpendicular':{triangles:quad,convex:'rhombus.toStrictlyConvex',parallels:true},
  'curtain-rule':{triangles:['ABC','ABP'],names:{P:'X'},area:true,rail:'rail'},
  'curtain-compare':{triangles:['ABC','ABP'],names:{P:'X'},area:true,rail:'rail'},
  'butterfly-whole':{triangles:quad,area:true,rail:'g.line D C',ends:'dc'},
  'circle-twins':{triangles:['OTP','OVP'],names:{P:'X',T:'U'}},
  'circle-chord':{triangles:['OMA','OMB','OAB']},
  'isosceles-base':{triangles:['ABC']},
  'ssa-two-crossings':{triangles:['ABC','ABD']},
  'construct-angle-bisector':{triangles:['OAP','OBP'],names:{P:'X'}},
  'equal-distance-angle':{triangles:['OFP','OGP'],names:{P:'X'}},
  'equal-distances-axis':{triangles:['PAM','PBM'],names:{P:'X'}},
};
for(const level of levels)if(scenes[level.id])scenes[level.id].givens=readBinders(level.theorem);
export const other = (word, lang) => word[lang==='en'?1:0];
export const sideKey = side => [...side].sort().join('');
export const angleKey = ([a,b,c]) => a<c?a+b+c:c+b+a;
export function objectsFor(scene) {
  const segments=new Set((scene.segments||[]).map(sideKey)),angles=new Set((scene.angles||[]).map(angleKey));
  for(const [a,b,c] of scene.triangles||[]){
    for(const side of [a+b,b+c,c+a])segments.add(sideKey(side));
    for(const angle of [b+a+c,a+b+c,a+c+b])angles.add(angleKey(angle));
  }
  return {segments:[...segments].sort(), angles:[...angles].sort(),triangles:(scene.triangles||[]).map(t=>[...t].sort().join(''))};
}
export function permutations(t) {
  const [a,b,c]=t;
  return [a+b+c,a+c+b,b+a+c,b+c+a,c+a+b,c+b+a];
}
