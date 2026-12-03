import {sources} from './course/sources.js';
import {takeaways} from './course/takeaways.js';
import {lessons} from './course/lessons.js';
import {worlds} from './course/index.js';
import {boards} from './geometry/board/index.js';
import {boardBlock} from './geometry/board/editor.js';
import {attachBoardPicking} from './geometry/board/picking.js';
import {scenes} from './geometry/scenes.js';
import {geometryBlock} from './geometry/editor.js';
import {attachObjectPicking} from './geometry/diagram.js';
import {factBlocks} from './geometry/facts.js';
import {builtInStep} from 'lean4bricks/ui/model.js';
import {choiceOrder, proofKey, restoreProgress, textOf} from './play.js';

export function nativeLevel(original, lang) {
  const source = original.studioSteps ? {...original, steps:original.studioSteps} : original;
  const text = pair => textOf(pair,lang);
  return {
    id:original.id, gameId:'euclid', gameTitle:lang==='en'?'Euclid Studio':'平面几何',
    world:'geometry', worldTitle:lang==='en'?'Euclidean geometry':'平面几何', title:text(original.title),
    courseLocale:lang, conclusion:text(takeaways[original.id]), intro:text(original.given)+'\n'+text(original.ask),
    statement:text(original.ask), prelude:original.prelude||'', theoremHeader:original.theorem,
    context:[], blocks:[
      ...(boards[original.id]?[boardBlock(original,lang)]:[]),
      ...(scenes[original.id]?[{...geometryBlock(scenes[original.id],lang),moreTools:true}]:[]),
      ...factBlocks(original,lang),
      ...choiceOrder(source).map(c=>({id:c.id, label:text(c.words), code:c.code, guidedOnly:true}))
    ],
    hints:[{trigger:'help',kind:'text',anchor:'stage',text:text(original.hint)}],
    fixtures:{valid:[source.steps.map(s=>s[2]).join('\n')]}
  };
}

export function initialiseStudioDraft(storage,original,level) {
  const key=proofKey(original);
  const oldSite='euclid-studio.'+key;
  const siteId=oldSite+'.library1';
  const nativeKey='lean4bricks.'+siteId+'.v1';
  try {
    if(storage && storage.getItem(nativeKey)===null) {
      const drafts={};
      const oldKeys=['lean4bricks.'+oldSite+'.v1'];
      if(original.proofRevision) oldKeys.push('lean4bricks.euclid-studio.'+original.id+'.library1.v1','lean4bricks.euclid-studio.'+original.id+'.v1');
      const previous=oldKeys.map(k=>storage.getItem(k)).filter(Boolean).map(v=>JSON.parse(v)).find(saved=>saved?.drafts?.[original.id]?.source);
      const earlier=previous?.drafts?.[original.id];
      if(earlier?.source){
        // Preserve an edited proof as text. Only an untouched sequence of old
        // course bricks can be replayed by stable mathematical step identity.
        const rows=earlier.steps;
        const byId=new Map(level.blocks.filter(b=>b.guidedOnly).map(b=>[b.id,b]));
        const replay=Array.isArray(rows)&&rows.length && rows.every(r=>r.kind==='brick'&&!r.argument&&byId.has(r.id)) &&
          rows.map(r=>r.text).join('\n')===earlier.source ? rows.map(r=>builtInStep(byId.get(r.id))) : null;
        drafts[original.id]={...earlier,passed:false,...(replay?{steps:replay,source:replay.map(r=>r.text).join('\n')}:{})};
      }else if(!original.studioSteps){
        const row=JSON.parse(storage.getItem('euclid-geometry.v1.draft.'+key));
        const guided=restoreProgress({[original.id]:row},[original])[original.id];
        if(guided?.ids.length) {
          const steps=guided.ids.map(id=>builtInStep(level.blocks.find(b=>b.id===id)));
          drafts[original.id]={mode:'blocks',source:steps.map(s=>s.text).join('\n'),steps};
        }
      }
      storage.setItem(nativeKey,JSON.stringify({current:original.id,brickDisplay:'blocks',drafts}));
    }
  } catch { /* The editor remains usable when storage is unavailable. */ }
  return siteId;
}

export function mountStudioFigure(root,original,lang,selectBlock) {
  const doc=root.ownerDocument;
  const figure=doc.createElement('details');
  figure.className='geometry-figure';figure.open=true;
  const title=doc.createElement('summary');
  title.textContent=lang==='en'?'Diagram':'题图';
  const svg=doc.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 360 205');
  svg.setAttribute('aria-label',textOf(original.given,lang));
  figure.append(title,svg);
  let position=.5;
  let slider, picking, boardPicker;
  function draw(value){
    position=Math.min(1,Math.max(0,value));
    svg.innerHTML=original.diagram(position,lang);
    svg.setAttribute('role',svg.querySelector('[data-card-index]')?'group':'img');
    picking?.paint();boardPicker?.paint();
    if(slider) slider.value=String(Math.round(position*100));
  }
  if(original.control){
    const field=doc.createElement('label');
    field.textContent=textOf(original.control,lang);
    slider=doc.createElement('input');
    slider.type='range'; slider.min='0';slider.max='100';
    slider.addEventListener('input',()=>draw(Number(slider.value)/100));
    field.append(slider);figure.append(field);
  }
  if(original.dragRail){
    svg.classList.add('on-rail');
    let pointer=null;
    function move(event){
      const transform=svg.getScreenCTM();
      if(!transform)return;
      const point=svg.createSVGPoint();
      point.x=event.clientX;point.y=event.clientY;
      const local=point.matrixTransform(transform.inverse());
      const [[x,y],[x1,y1]]=original.dragRail, dx=x1-x,dy=y1-y;
      draw(((local.x-x)*dx+(local.y-y)*dy)/(dx*dx+dy*dy));
    }
    svg.addEventListener('pointerdown',event=>{
      if(svg.classList.contains('geo-picking') || svg.classList.contains('board-picking') || event.target.closest('[data-card-index]'))return;
      pointer=event.pointerId;svg.setPointerCapture(pointer);move(event);
    });
    svg.addEventListener('pointermove',event=>{if(pointer===event.pointerId)move(event);});
    for(const type of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(type,()=>{pointer=null;});
  }
  function choose(event){
    const hotspot=event.target.closest('[data-card-index]');
    if(!hotspot || (event.type==='keydown'&&![' ','Enter'].includes(event.key)))return;
    event.preventDefault();selectBlock(original.id+'/'+hotspot.dataset.cardIndex);
  }
  svg.addEventListener('click',choose);svg.addEventListener('keydown',choose);
  draw(position);
  const lesson=root.querySelector('.lesson-text');
  lesson.append(figure);
  const chapter=worlds.find(w=>w.levels.includes(original));
  const reading=doc.createElement('details'),summary=doc.createElement('summary');
  reading.className='studio-reading';summary.textContent=lang==='zh'?'知识讲解':'Read the mini-lesson';reading.append(summary);
  const content=original.lesson?[original.lesson,...(lessons[chapter?.id]||[]).slice(0,1)]:(lessons[chapter?.id]||[]);
  for(const words of content){const paragraph=doc.createElement('p');paragraph.textContent=textOf(words,lang);reading.append(paragraph);}
  const source=sources[original.id];
  if(source){
    const p=doc.createElement('p'),a=doc.createElement('a');
    a.textContent=textOf(source.text,lang);a.href=source.url;a.target='_blank';a.rel='noopener noreferrer';
    p.append(a);reading.append(p);
  }
  if(content.length||source)lesson.append(reading);
  if(boards[original.id])boardPicker=attachBoardPicking(root,figure,boards[original.id],lang);
  if(scenes[original.id])picking=attachObjectPicking(root,figure,lang);
  return figure;
}

export function enableLearnerTools(root){
  if(root.querySelector('#tool-contents')?.hidden)root.querySelector('[data-tool-toggle]')?.click();
}
