import assert from 'node:assert/strict';
import {boardInference,boards} from '../geometry/board/index.js';
import {routes} from './board-routes.mjs';
import {nativeLevel} from '../studio-adapter.js';
import {builtInStep} from 'lean4bricks/ui/model.js';
import {levels} from '../course/index.js';

// No authored solution or guided brick is used in these routes. Feedback is retained
// between steps so numerical arguments can cite actual newly established Lean facts.
export async function runBoardRoute(check,level,route,lang='zh',trace=false){
  const native=nativeLevel(level,lang),board=native.blocks.find(b=>b.id==='board-theorem');
  const steps=[];let result=null;
  for(const state of route){
    let step;
    if(typeof state==='string')step=builtInStep(native.blocks.find(b=>b.id==='geometry-'+state));
    else {
      const action=boardInference(level,state,lang,()=>result?.goalStates?.[0]?.context);
      step=builtInStep(board,action.argument,true);
    }
    assert.ok(step,level.id+' missing native brick');steps.push(step.text);
    result=await check(native,steps.join('\n'),undefined,trace?{steps}:undefined);
    if(result.ok||!result.incomplete)break;
  }
  return {result,steps};
}
export async function checkAllBoards(check,filter){
  const failures=[];let passed=0;
  assert.deepEqual(Object.keys(routes).sort(),Object.keys(boards).sort());
  for(const [id,route] of Object.entries(routes)){
    if(filter&&!filter.has(id))continue;
    try{
      const level=levels.find(l=>l.id===id);
      const {result,steps}=await runBoardRoute(check,level,route);
      assert.ok(result?.ok && result.completion==='proof',JSON.stringify({
        index:steps.length,rule:route[steps.length-1]?.rule||route[steps.length-1],message:result?.message,
        goals:result?.goals?.slice(0,2),errors:result?.diagnostics?.filter(d=>d.severity==='error').slice(0,2).map(d=>d.message.slice(0,550))
      }));
      passed++;
    }catch(e){console.error('BOARD '+id+': '+e.message);failures.push(id);}
  }
  console.log('Diagram theorem routes passed: '+passed+'; failed: '+failures.length);
  if(failures.length)throw Error('Unverified routes: '+failures.join(', '));
}
export async function checkAlternativeBoards(check){
  const {alternatives,challenged}=await import('./board-routes.mjs');
  assert.deepEqual(Object.keys(challenged).sort(),Object.keys(boards).sort());
  let other=0,rejected=0;
  for(const [id,route] of Object.entries(alternatives)){
    const {result}=await runBoardRoute(check,levels.find(l=>l.id===id),route,'en');
    assert.ok(result.ok&&result.completion==='proof','Alternative proof: '+id+' '+JSON.stringify(result.diagnostics).slice(0,800));other++;
  }
  for(const [id,route] of Object.entries(challenged)){
    const {result}=await runBoardRoute(check,levels.find(l=>l.id===id),route);
    assert.ok(!result.ok&&!result.incomplete,'An unsupported inference was accepted: '+id);rejected++;
  }
  // A rejected geometric construction must leave the real worker usable.
  const retry=levels.find(l=>l.id==='euler-feet');
  const bad=await runBoardRoute(check,retry,challenged[retry.id]);
  const good=await runBoardRoute(check,retry,routes[retry.id]);
  assert.ok(!bad.result.ok&&!bad.result.incomplete&&good.result.ok);
  // A partial congruence, a wrong correspondence and a corrected proof must all
  // elaborate consecutively in the same unmodified production Lean worker.
  for(const id of ['elements-equal-angles','elements-half-segment']){
    const level=levels.find(l=>l.id===id);
    const partial=await runBoardRoute(check,level,routes[id].slice(0,1));
    const wrong=await runBoardRoute(check,level,challenged[id]);
    const fixed=await runBoardRoute(check,level,routes[id]);
    assert.ok(partial.result.incomplete&&!wrong.result.ok&&!wrong.result.incomplete&&fixed.result.ok,id);
  }
  console.log(other+' alternative diagram proofs accepted; '+rejected+' unsupported diagram inferences rejected by Lean.');
}
