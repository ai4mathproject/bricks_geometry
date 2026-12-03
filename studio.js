import {mountGame} from 'lean4bricks/ui/game.js';
import {check,dispose} from 'lean4bricks/runtime/lean.mjs';
import {prepareRuntime} from 'lean4bricks/runtime/preparation.mjs';
import {configureUI} from 'lean4bricks/i18n/ui.js';
import {makeProofChecker} from 'lean4bricks/proof.js';
import {makeCursorGoalChecker} from 'lean4bricks/ui/cursor-goal.js';
import {explainGeometryResult} from './geometry/feedback.js';
import {levels} from './course/index.js';
import {mountGeometryGoals} from './studio-goals.js';
import {markProofEarned,proofKey} from './play.js';
import {nativeLevel,initialiseStudioDraft,mountStudioFigure,enableLearnerTools} from './studio-adapter.js';

const params=new URLSearchParams(location.search);
const lang=params.get('lang')==='en'?'en':'zh';
const original=levels.find(v=>v.id===params.get('level'))||levels[0];
const level=nativeLevel(original,lang);
const zh=lang==='zh';
configureUI(lang);
function courseLink(page,language,levelId=original.id){
  const url=new URL(page,location.href);
  url.searchParams.set('level',levelId);
  url.searchParams.set('lang',language);
  return url.href;
}
const back=document.querySelector('#diagram-link'),language=document.querySelector('#language-link');
back.href=courseLink('./',lang);back.textContent=zh?'← 返回题图':'← Back to the diagram';
language.href=courseLink('./studio.html',zh?'en':'zh');language.lang=zh?'en':'zh';language.textContent=zh?'English':'中文';
let storage;
try {storage=window.localStorage;} catch { /* In-memory editing still works. */ }
const siteId=initialiseStudioDraft(storage,original,level);
const runtime=prepareRuntime(check,dispose);
const verify=makeProofChecker(runtime.check);
const root=document.querySelector('#studio');
const nextLevel=levels[levels.indexOf(original)+1];
const continueLink=document.createElement('a');
continueLink.className='geometry-next';
continueLink.hidden=true;
continueLink.textContent=nextLevel ? (zh?'下一关 →':'Next lesson →') : (zh?'返回选关':'Choose a lesson');
continueLink.href=courseLink(nextLevel?'./':'./?map=1',lang,nextLevel?.id);
const earnedKey='euclid-geometry.v1.earned.'+proofKey(original);
try {continueLink.hidden=storage?.getItem(earnedKey)!=='yes';} catch { /* Await a fresh proof. */ }
window.addEventListener('storage',event=>{
  if(event.key===earnedKey && event.newValue==='yes')continueLink.hidden=false;
});
mountGame(root,{
  siteId,levels:[level],runtimePreparation:runtime,cancelCheck:runtime.cancel,
  checkCursor:makeCursorGoalChecker(runtime.check),
  async checkProof(item,source,onProgress,options) {
    const result=await verify(item,source,onProgress,options);
    if(!options?.preview && result.ok && result.completion==='proof' && item===level) {
      markProofEarned(storage,original);
      continueLink.hidden=false;
    }
    return explainGeometryResult(source,result,lang);
  }
});
root.querySelector('.stage-actions').append(continueLink);
enableLearnerTools(root);
mountGeometryGoals(root,original,lang);
mountStudioFigure(root,original,lang,id=>{
  const block=level.blocks.find(candidate=>candidate.id===id);
  const button=block && [...root.querySelectorAll('.palette-piece')].find(candidate=>
    candidate.querySelector('.piece-caption')?.textContent===block.label);
  if(button && !button.disabled) button.click();
});
root.querySelector('[data-edit-hints]').textContent='';
root.querySelector('[data-map]').textContent=zh?'选关':'Choose a lesson';
root.querySelector('[data-mode="blocks"]').textContent=zh?'拼积木':'Bricks';
root.querySelector('[data-tool-tab="tactics"]').textContent=zh?'可用积木':'Available bricks';
root.querySelector('[data-context-wrap]').open=false;
runtime.warm(level);
window.addEventListener('pagehide',dispose);
