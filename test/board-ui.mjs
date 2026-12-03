import assert from 'node:assert/strict';
import {parseHTML,DOMParser} from 'linkedom';
import {boards,rules,boardInference} from '../geometry/board/index.js';
import {hitShapes} from '../geometry/board/picking.js';
import {nativeLevel,mountStudioFigure} from '../studio-adapter.js';
import {builtInStep} from 'lean4bricks/ui/model.js';
import {levels} from '../course/index.js';
import {routes} from './board-routes.mjs';
import {readChoice} from '../geometry/editor.js';

// linkedom models a document but omits the native select.value setter.
export function selectSupport(window){
  const proto=window.HTMLSelectElement.prototype,original=Object.getOwnPropertyDescriptor(proto,'value');
  if(original?.set)return ()=>{};
  Object.defineProperty(proto,'value',{get(){return this.querySelector('option[selected]')?.value??this.querySelector('option')?.value??'';},
    set(v){for(const option of this.querySelectorAll('option'))option.toggleAttribute('selected',option.value===String(v));},configurable:true});
  return ()=>{if(original)Object.defineProperty(proto,'value',original);else delete proto.value;};
}
export function fillFromFigure(root,form,state,window){
  const get=k=>{const field=form.querySelector('[data-board-field="'+k+'"]');assert.ok(field,'missing slot '+k+' for '+state.rule);return field;};
  function field(k,v){
    const f=get(k);
    if(f.localName==='select')assert.ok([...f.querySelectorAll('option')].some(o=>o.value===v),'Missing choice '+k+'='+v);
    f.value=v;f.dispatchEvent(new window.Event(f.localName==='input'?'input':'change',{bubbles:true}));
  }
  function pick(k,id) {
    const f=get(k),open=f.closest('.board-field').querySelector('.geo-pick');assert.ok(open);open.click();
    const hit=root.querySelector('[data-board-hit="'+id+'"]');
    assert.ok(hit?.childElementCount,'missing actual drawing region '+id+' in '+k);
    hit.firstElementChild.dispatchEvent(new window.Event('click',{bubbles:true}));
    assert.equal(get(k).value,id);
  }
  pick('first',state.first);field('rule',state.rule);
  if(form.querySelector('[data-board-field="as"]'))field('as',state.as);
  for(const [k,value] of Object.entries(state.choices))pick('arg.'+k,value);
  if(state.match)[...state.match].forEach((v,i)=>field('mate'+i,v));
  for(const key of ['criterion','side','pivot','leg','mode','why','reading','firstNumber','secondNumber','squareMode','relation','lo','hi','value']){
    if(state[key]!==undefined)field(key,state[key]);
  }
  if(state.facts){
    const boxes=[...form.querySelectorAll('details input[type=checkbox]')];
    assert.ok(state.facts.every(f=>boxes.some(b=>b.value===f)),'Evidence must be present in the current proof');
    for(const b of boxes)if(Boolean(b.checked)!==state.facts.includes(b.value)){
      b.checked=state.facts.includes(b.value);b.dispatchEvent(new window.Event('change',{bubbles:true}));
    }
  }
}
export function auditHitRegions(){
  let frames=0,targets=0;
  for(const level of levels){
    const board=boards[level.id];assert.ok(board,level.id);
    for(const t of [0,.5,1])for(const lang of ['zh','en']){
      const root=new DOMParser().parseFromString('<svg>'+level.diagram(t,lang)+'</svg>','image/svg+xml').documentElement;
      for(const object of board.objects){
        const hits=hitShapes(root,object.anchor);
        assert.ok(hits.length,level.id+': missing hit region '+object.id+' at '+t);
        assert.doesNotMatch(hits.map(h=>h.toString()).join(''),/NaN|Infinity|undefined/);
        targets++;
      }
      frames++;
    }
  }
  return {frames,targets};
}
export async function checkAllBoardControls(check){
  for(const lang of ['zh','en']){
    const {document,window}=parseHTML('<html><body><main></main></body></html>');
    const undo=selectSupport(window);
    try{
      for(const level of levels){
        const root=document.createElement('div');root.innerHTML='<section class="lesson-text"></section><div class="tools"></div>';
        document.querySelector('main').replaceChildren(root);
        mountStudioFigure(root,level,lang,()=>{});
        const native=nativeLevel(level,lang),block=native.blocks.find(b=>b.id==='board-theorem'),steps=[];let result;
        for(const state of routes[level.id]){
          if(typeof state==='string'){
            steps.push(builtInStep(native.blocks.find(b=>b.id==='geometry-'+state)).text);
          }else{
            let arg=null;
            const context=()=>result?.goalStates?.[0]?.context;
            const form=block.geometryEditor({doc:document,value:'',placed:false,context,onChange:v=>{arg=v;}});
            root.querySelector('.tools').replaceChildren(form);
            fillFromFigure(root,form,state,window);
            assert.ok(arg,level.id+' '+state.rule+' left an incomplete argument: '+form.querySelector('.board-preview').textContent);
            assert.deepEqual(readChoice(arg),boardInference(level,state,lang,context).state,level.id+' UI selections must reach the actual proof');
            steps.push(builtInStep(block,arg,true).text);
          }
          result=await check(native,steps.join('\n'));
          assert.ok(result.ok||result.incomplete,level.id+': '+JSON.stringify(result.diagnostics).slice(0,500));
          if(result.ok)break;
        }
        assert.ok(result?.ok&&result.completion==='proof',level.id+' failed from the '+lang+' diagram');
      }
      console.log(lang+': '+levels.length+' diagram → theorem editor → native bricks → Wasm proof completions');
    }finally{undo();}
  }
}
