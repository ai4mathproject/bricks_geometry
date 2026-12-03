import {challengeBoards} from './challenge-lessons.js';
import {challengeRules} from './challenge-rules.js';
import {measureLessons} from './measure-lessons.js';
import {constructionLessons} from './construction-lessons.js';
import {inheritedBoards,bridgeRules} from './triangle-boards.js';
import {numericRules} from './numbers.js';
import {shapeRules} from './geometry-rules.js';
import {encodeChoice} from '../editor.js';

export const boards={...inheritedBoards,...measureLessons,...constructionLessons,...challengeBoards};
export const rules=new Map([...numericRules,...shapeRules,...bridgeRules,...challengeRules].map(rule=>[rule.id,rule]));
export const compatible=(object,role)=>role.kinds.includes(object.kind);
for(const [id,board] of Object.entries(boards)){
  const offered=board.rules.map(name=>{const r=rules.get(name);if(!r)throw Error(id+': unknown theorem '+name);return r;});
  // Vertices used to construct a selectable side need not be standalone operands.
  board.objects=board.objects.filter(o=>offered.some(r=>r.roles.some(f=>compatible(o,f))));
  board.byId=new Map(board.objects.map(o=>[o.id,o]));
  for(const r of offered)for(const f of r.roles){
    if(!board.objects.some(o=>compatible(o,f)))throw Error(id+': no selectable '+f.key+' for '+r.id);
  }
}
export function numberLiteral(value,type='Rat'){
  const raw=String(value??'').trim();
  const plain=type==='Nat'?/^(0|[1-9]\d{0,6})$/:/^-?(0|[1-9]\d{0,6})(?:\.\d{1,5}|\/[1-9]\d{0,5})?$/;
  if(!plain.test(raw))throw Error('value');
  return '('+raw+' : '+type+')';
}
export function ruleOptions(board,first){
  return board.rules.map(id=>rules.get(id)).filter(r=>r&&r.roles.some(role=>compatible(first,role)));
}
export function boardInference(level,state,lang='zh',context){
  const board=boards[level.id],rule=rules.get(state.rule);
  if(!board||!rule||!board.rules.includes(rule.id))throw Error('rule');
  const first=board.byId.get(state.first);
  const role=rule.roles.find(r=>r.key===state.as);
  if(!first||!role||!compatible(first,role))throw Error('object');
  const selected={};
  for(const field of rule.roles){
    const id=field.key===state.as?state.first:state.choices?.[field.key];
    const object=board.byId.get(id);
    if(!object||!compatible(object,field))throw Error('object');
    selected[field.key]=rule.numeric?{...object,lean:'('+object.lean+' : '+(board.scalarType||'Rat')+')'}:object;
  }
  if(rule.sameUnits&&new Set(rule.sameUnits.map(k=>selected[k].kind)).size>1)throw Error('units');
  const literal=n=>numberLiteral(n,rule.answerType||board.scalarType||'Rat');
  const value=state.value!==undefined&&String(state.value).trim()!==''?literal(state.value):null;
  if(rule.needsValue&&!value)throw Error('value');
  const result=rule.build(selected,{board,level,lang,state,context,value,literal,evidence:rule.explicitEvidence?(state.facts??[]):state.facts});
  const choices=Object.fromEntries(rule.roles.filter(r=>r.key!==state.as).map(r=>[r.key,selected[r.key].id]));
  const clean={first:first.id,rule:rule.id,as:state.as,choices};
  if(value)clean.value=String(state.value).trim();
  for(const key of ['match','criterion','pivot','side','leg','mode','why','reading','firstNumber','secondNumber']){
    if(state[key]!==undefined&&(rule.correspondence||rule.equalityReason))clean[key]=state[key];
  }
  if(rule.comparison)clean.relation=state.relation;
  if(rule.squareMode)clean.squareMode=state.squareMode;
  if(rule.bounds&&state.lo&&state.hi){clean.lo=String(state.lo);clean.hi=String(state.hi);}
  if(state.facts)clean.facts=[...new Set(state.facts)].sort();
  const identifier='geo_pick_'+[rule.id,...rule.roles.map(r=>selected[r.key].id)].join('_').replace(/[^\p{L}\p{N}_]/gu,'_');
  if(result.tactic)return {code:result.tactic,argument:encodeChoice(clean,result.tactic),claim:null,state:clean,preview:result.preview,
    canEvaluate:false,objects:rule.roles.map(r=>selected[r.key].id)};
  const statements=[];
  let claim=result.claim;
  const keepFormula=value&&!rule.needsValue;
  if(keepFormula&&!result.evaluate)throw Error('unexpectedValue');
  const baseName=keepFormula?identifier+'_formula':identifier;
  statements.push('have '+baseName+' : '+claim+' := '+result.proof);
  if(claim.includes(' ∧ ')&&!/^(?:∀|¬)/u.test(claim)){
    statements.push('have '+baseName+'_left := '+baseName+'.1','have '+baseName+'_right := '+baseName+'.2');
  }
  if(keepFormula){
    claim=result.answerLeft+' = '+(result.answerUnit?result.answerUnit+' ':'')+value;
    statements.push('have '+identifier+' : '+claim+' := '+result.evaluate(value,baseName));
  }
  const closing=['exact '+identifier,'exact Eq.symm '+identifier,'exact Ne.symm '+identifier];
  if(keepFormula)closing.push('exact ⟨'+baseName+','+identifier+'⟩','exact '+baseName);
  statements.push('try (first '+closing.map(s=>'| '+s).join(' ')+')');
  const code='('+statements.join('; ')+')';
  if(/[\r\n]/.test(code))throw Error('multiline');
  return {code,argument:encodeChoice(clean,code),claim,state:clean,preview:result.preview,
    canEvaluate:Boolean(result.evaluate),objects:rule.roles.map(r=>selected[r.key].id)};
}
