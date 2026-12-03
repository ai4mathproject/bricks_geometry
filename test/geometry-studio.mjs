import {readFile} from 'node:fs/promises';
import {setTimeout as wait} from 'node:timers/promises';
import assert from 'node:assert/strict';
import {parseHTML} from 'linkedom';
import {nativeLevel,initialiseStudioDraft,mountStudioFigure} from '../studio-adapter.js';
import {onePair} from '../course/one-pair.js';
import {acRoute} from './geometry-kernel.mjs';
import {fillFromFigure} from './board-ui.mjs';
import {levels as geometryLevels} from '../course/index.js';
import {routes as boardRoutes} from './board-routes.mjs';
import {enableLearnerTools} from '../studio-adapter.js';

// Exercise the released native editor in an isolated document. No system browser or screen is used.
export async function checkGeometryStudio(checker){
  const {document,window}=parseHTML(await readFile(new URL('../dist/studio.html',import.meta.url),'utf8'));
  const {mountGame}=await import('../dist/engine/ui/game.js');
  const old=new Map();
  for(const [key,value] of Object.entries({document,window,location:new URL('http://localhost/studio.html?lang=zh&level=one-pair'),
    localStorage:{values:new Map(),getItem(k){return this.values.get(k)??null;},setItem(k,v){this.values.set(k,v);}}})){
    old.set(key,Object.getOwnPropertyDescriptor(globalThis,key));Object.defineProperty(globalThis,key,{value,configurable:true});
  }
  const proto=window.HTMLSelectElement.prototype,originalValue=Object.getOwnPropertyDescriptor(proto,'value');
  Object.defineProperty(proto,'value',{get(){return this.querySelector('option[selected]')?.value??this.querySelector('option')?.value??'';},
    set(v){for(const opt of this.querySelectorAll('option'))opt.toggleAttribute('selected',opt.value===String(v));},configurable:true});
  Object.defineProperty(document,'URL',{value:globalThis.location.href});
  try{
    const root=document.querySelector('#studio'),level=nativeLevel(onePair,'zh');
    let pending;
    const site=initialiseStudioDraft(globalThis.localStorage,onePair,level);
    mountGame(root,{levels:[level],siteId:site,
      checkProof(...args){return pending=checker(...args);}});
    mountStudioFigure(root,onePair,'zh',()=>{});
    const palette=()=>root.querySelector('[data-palette] .geometry-choice');
    const field=k=>palette().querySelector('[data-field="'+k+'"]');
    function choose(k,value){
      const el=field(k);assert.ok(el,'missing '+k);el.value=value;
      el.dispatchEvent(new window.Event(el.localName==='input'?'input':'change',{bubbles:true}));
    }
    const addButton=()=>palette().closest('.palette-entry').querySelector('.palette-piece');
    function point(name){
      root.querySelector('.geometry-figure svg [data-geo-point="'+name+'"] .point').dispatchEvent(new window.Event('click',{bubbles:true}));
    }
    async function clickCheck(button){
      assert.ok(!button.disabled,'all required slots should be filled');const before=pending;button.click();
      for(let k=0;k<350&&pending===before;k++)await wait(10);
      assert.notEqual(pending,before,'native proof checker was not called');const result=await pending;await wait(45);return result;
    }
    assert.ok(addButton().disabled,'Empty object slots must not submit a preselected answer');
    assert.ok(root.querySelector('.geometry-guidance:not([open])'));
    for(let i=0;i<acRoute.length;i++){
      const action=acRoute[i];choose('kind',action.kind);
      if(i===0){
        field('a').closest('.geo-slot').querySelector('.geo-pick').click();point('B');point('A');
        assert.equal(field('a').value,'AB','Diagram picking must feed the actual argument slot');
      }
      // Reason can reveal the triangle selectors for a corresponding-parts inquiry.
      if(action.why)choose('why',action.why);
      for(const k of ['a','b','cut','left','right'])if(action[k]&&!(i===0&&k==='a'))choose(k,action[k]);
      if(action.match) [...action.match].forEach((p,j)=>choose('mate'+j,p));
      for(const k of ['rule','pivot','mode','number'])if(action[k])choose(k,action[k]);
      const r=await clickCheck(addButton());assert.ok(r.incomplete,'Each fact is intermediate in this forward proof: '+JSON.stringify(r.diagnostics));
    }
    const finish=[...root.querySelectorAll('.palette-piece')].find(b=>b.querySelector('.piece-caption').textContent==='用已有结论完成目标');
    const result=await clickCheck(finish);assert.ok(result.ok,JSON.stringify(result.diagnostics));
    assert.equal(root.querySelector('[data-feedback]').dataset.state,'passed');
    const key='lean4bricks.'+site+'.v1';
    const saved=JSON.parse(globalThis.localStorage.getItem(key));
    assert.equal(saved.drafts[onePair.id].steps.filter(s=>s.id==='geometry-inference').length,6);
    console.log('Released brick editor: picked BA on the drawing, set correspondences, built six free inferences, and completed the proof in Wasm.');
    // Exercise the default object-first palette in the shipped studio as well.
    // Keep the same runtime after a rejected diagram claim, then play the correct one.
    const garden=geometryLevels.find(l=>l.id==='trapezium-garden'),lesson=nativeLevel(garden,'en');
    const nextRoot=document.createElement('main');document.body.append(nextRoot);let next;
    const mm=Object.getOwnPropertyDescriptor(globalThis,'matchMedia');
    try{
      Object.defineProperty(globalThis,'matchMedia',{configurable:true,value:()=>({matches:true,addEventListener(){},removeEventListener(){}})});
      mountGame(nextRoot,{levels:[lesson],siteId:initialiseStudioDraft(globalThis.localStorage,garden,lesson),checkProof(...args){return next=checker(...args);}});
      enableLearnerTools(nextRoot);
      assert.equal(nextRoot.querySelector('#tool-contents').hidden,false,'the narrow layout exposes the object picker');
      mountStudioFigure(nextRoot,garden,'en',()=>{});
      const route=boardRoutes[garden.id][0];
      const insert=async state=>{
        const form=nextRoot.querySelector('[data-palette] .board-editor');
        fillFromFigure(nextRoot,form,state,window);
        const old=next;form.closest('.palette-entry').querySelector('.palette-piece').click();
        for(let i=0;i<350&&next===old;i++)await wait(10);
        assert.notEqual(next,old);const r=await next;await wait(60);return r;
      };
      const incorrect=await insert({...route,value:'19'});
      assert.ok(!incorrect.ok&&!incorrect.incomplete);
      const row=nextRoot.querySelector('[data-steps] .board-editor');
      const answer=row.querySelector('[data-board-field=value]');
      answer.value='18';answer.dispatchEvent(new window.Event('input',{bubbles:true}));
      const before=next;row.querySelector('.board-update').click();
      for(let i=0;i<350&&next===before;i++)await wait(10);
      assert.notEqual(next,before);assert.ok((await next).ok);await wait(60);
      assert.equal(nextRoot.querySelector('[data-feedback]').dataset.state,'passed');
      assert.match(nextRoot.querySelector('[data-diagnostics]').textContent,/18/);
      console.log('Narrow-layout native studio: clicked both bases and the height, rejected 19, then verified the edited result 18.');
    }finally{if(mm)Object.defineProperty(globalThis,'matchMedia',mm);else delete globalThis.matchMedia;}
  }finally{
    if(originalValue)Object.defineProperty(proto,'value',originalValue);else delete proto.value;
    for(const [k,descriptor] of old){if(descriptor)Object.defineProperty(globalThis,k,descriptor);else delete globalThis[k];}
  }
}
