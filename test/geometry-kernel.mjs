import assert from 'node:assert/strict';
import {geometryInference} from '../geometry/inference.js';
import {scenes} from '../geometry/scenes.js';
import {evidenceInference} from '../geometry/facts.js';
import {nativeLevel} from '../studio-adapter.js';
import {levels} from '../course/index.js';
import {builtInStep,restoreDraft} from 'lean4bricks/ui/model.js';
import {encodeChoice} from '../geometry/editor.js';

export const acRoute=[
  {kind:'side',a:'AB',b:'CD',why:'measure',number:'8'},
  {kind:'angle',a:'BAC',b:'ACD',why:'alternate'},
  {kind:'side',a:'AC',b:'AC',why:'common'},
  {kind:'triangles',left:'ABC',right:'ACD',match:'CDA',rule:'SAS',pivot:'A',mode:'use'},
  {kind:'angle',a:'ACB',b:'CAD',why:'correspond',left:'ABC',right:'ACD',match:'CDA'},
  {kind:'parallel',a:'BC',b:'AD',cut:'AC'}
];
const bdRoute=[
  {kind:'angle',a:'ABD',b:'BDC',why:'alternate'},
  {kind:'side',a:'BD',b:'BD',why:'common'},
  {kind:'side',a:'CD',b:'AB',why:'measure',number:'8'},
  {kind:'triangles',left:'BCD',right:'ABD',match:'DAB',rule:'SAS',pivot:'D',mode:'use'},
  {kind:'angle',a:'CBD',b:'ADB',why:'correspond',left:'BCD',right:'ABD',match:'DAB'},
  {kind:'parallel',a:'AD',b:'BC',cut:'BD'}
];
function actualSteps(level,route,lang='zh'){
  const native=nativeLevel(level,lang),block=native.blocks.find(b=>b.id==='geometry-inference');
  return route.map(s=>{
    const input=encodeChoice(s,geometryInference(scenes[level.id],s).code);
    const step=builtInStep(block,input,true);
    assert.ok(step);return step;
  });
}
export async function checkFreeGeometry(check){
  const get=id=>levels.find(l=>l.id===id);
  const quad=get('one-pair');
  async function run(level,rows){const text=rows.map(r=>typeof r==='string'?r:r.text);return check(nativeLevel(level,'zh'),text.join('\n'),undefined,{steps:text});}
  const correct=async(l,rows)=>{const r=await run(l,rows);assert.equal(r.ok,true,l.id+' '+JSON.stringify(r.diagnostics).slice(0,900));return r;};
  const reject=async(l,rows)=>{const r=await run(l,rows);assert.ok(!r.ok&&!r.incomplete,l.id+' accepted a false claim');};
  for(const route of [acRoute,bdRoute]){
    const rows=actualSteps(quad,route);
    // A different written endpoint order can be normalised using the library's symmetry laws.
    const close=nativeLevel(quad,'zh').blocks.find(b=>b.id==='geometry-finish').code;
    await correct(quad,[...rows,close]);
    const restored=restoreDraft({source:rows.map(r=>r.text).join('\n'),steps:rows},nativeLevel(quad,'en'));
    assert.deepEqual(restored.steps.map(s=>s.argument),rows.map(s=>s.argument));
  }
  await reject(quad,actualSteps(quad,[{...acRoute[0],b:'AD'}]));
  await reject(quad,actualSteps(quad,[{...acRoute[0],number:'7'}]));
  await reject(quad,actualSteps(quad,[...acRoute.slice(0,3),{...acRoute[3],match:'ACD'}]));
  await reject(quad,actualSteps(quad,[...acRoute.slice(0,4),{...acRoute[4],b:'CDA'}]));
  const hinge=get('hinge-sas'),tri={kind:'triangles',left:'DEF',right:'ABC',match:'ABC',pivot:'D',rule:'SAS',mode:'open'};
  const first=await run(hinge,actualSteps(hinge,[tri]));
  assert.ok(first.incomplete);assert.equal(first.goalStates.length,3);
  await correct(hinge,actualSteps(hinge,[tri,{kind:'side',a:'DE',b:'AB',why:'given'},
    {kind:'angle',a:'EDF',b:'BAC',why:'given'},{kind:'side',a:'DF',b:'AC',why:'given'}]));
  const openFirst=await run(quad,actualSteps(quad,[{...acRoute[3],mode:'open'}]));
  assert.equal(openFirst.goalStates.length,4,'three pending conditions plus the original problem');
  for(const [id,rule,extra] of [
    ['three-sides','SSS',{}],['two-angles-side','ASA',{side:'AB'}],
    ['aas-from-asa','AAS',{side:'AB',pivot:'A'}],['rhs','RHS',{pivot:'A',leg:'AB'}]
  ]){
    const l=get(id),choice={kind:'triangles',left:'ABC',right:'DEF',match:'DEF',rule,mode:'use',...extra};
    await correct(l,actualSteps(l,[choice]));
    await reject(l,actualSteps(l,[{...choice,match:'FDE'}]));
  }
  const points=get('spot-collinear');
  await correct(points,actualSteps(points,[{kind:'collinear',p:'C',q:'B',r:'A',line:'l'}]));
  await reject(points,actualSteps(points,[{kind:'collinear',p:'A',q:'B',r:'D',line:'l'}]));
  const iso=get('isosceles-base');
  await correct(iso,actualSteps(iso,[{kind:'triangles',left:'ABC',right:'ABC',match:'ACB',rule:'SSS',mode:'use'},
    {kind:'angle',a:'ABC',b:'ACB',why:'correspond',left:'ABC',right:'ABC',match:'ACB'}]));
  for(const [id,base,left,right,track] of [['curtain-rule','AB','ABC','ABP','rail'],['butterfly-whole','AB','ABD','ABC','CD']]){
    const l=get(id),choice={kind:'area',left,right,base,track};
    await correct(l,actualSteps(l,[choice]));await reject(l,actualSteps(l,[{...choice,track:'AB'}]));
  }
  const ruler=get('broken-ruler');
  const inventory={all:['start','finish','length'].map(name=>({name,type:'Nat'})),facts:[
    {name:'a',type:'start = 2'},{name:'b',type:'finish = 7'},{name:'reading',type:'RulerReading start finish length'}]};
  const calc={method:'calculate',quantity:'length',answer:'5',facts:['a','b','reading']};
  await correct(ruler,[evidenceInference(calc,inventory)]);
  await reject(ruler,[evidenceInference({...calc,answer:'9'},inventory)]);
  await reject(ruler,[evidenceInference({...calc,facts:['a','reading']},inventory)]);
  console.log('Free proofs verified: both diagonals, reversed vertex naming, isosceles self-correspondence, two area diagrams, selected arithmetic evidence, and wrong choices.');
}
