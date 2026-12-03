import test from 'node:test';
import assert from 'node:assert/strict';
import {DOMParser,parseHTML} from 'linkedom';
import {worlds,levels} from '../course/index.js';
import {lessons} from '../course/lessons.js';
import {proofInput,cardsFor,choiceOrder,restoreProgress} from '../play.js';
import {mountWorkshop} from '../workshop.js';

test('Both editions provide a playable, illustrated proof and teaching for every chapter',()=>{
  assert.equal(new Set(levels.map(l=>l.id)).size,levels.length);
  assert.equal(new Set(worlds.map(w=>w.id)).size,worlds.length);
  for(const w of worlds){
    assert.ok(lessons[w.id]?.length>=2,w.id);
    for(const l of w.levels){
      for (const pair of [w.title,l.title,l.given,l.ask,l.hint,...l.steps,...l.others]) {
        assert.ok(typeof pair[0]==='string' && /\p{Script=Han}/u.test(pair[0]) && typeof pair[1]==='string' && /[a-z]/i.test(pair[1]),l.id+' translation');
      }
      assert.ok(l.steps.length && l.others.length,l.id);
      assert.equal(new Set(choiceOrder(l).map(c=>c.id)).size,cardsFor(l).length);
      assert.ok(!/(?:\bsorry\b|\badmit\b|^axiom\b)/m.test(l.theorem+'\n'+(l.prelude||'')+'\n'+l.steps.map(c=>c[2]).join('\n')),l.id);
      for(const t of [0,.5,1]) for(const lang of ['zh','en']){
        const drawing=l.diagram(t,lang);
        assert.doesNotMatch(drawing,/NaN|Infinity|undefined|<script|<foreignObject/i,l.id);
        assert.ok(drawing.length>70,l.id);
        const svg=new DOMParser().parseFromString('<svg>'+drawing+'</svg>','image/svg+xml');
        assert.ok(svg.documentElement.children.length>0,l.id);
      }
      if(l.control)assert.notEqual(l.diagram(0,'zh'),l.diagram(1,'zh'),l.id+' slider must change the geometry');
    }
  }
});

test('Damaged and obsolete local proof drafts reopen safely',()=>{
  const l=levels[0],id=l.id+'/0';
  assert.deepEqual(Object.keys(restoreProgress({[l.id]:{ids:['old-card'],passed:true}},levels)),[]);
  assert.deepEqual(Object.keys(restoreProgress({[l.id]:{ids:[id,id],passed:true}},levels)),[]);
  assert.equal(restoreProgress({[l.id]:{ids:[id],passed:false}},levels)[l.id].ids[0],id);
});

function fixture(query='?lang=en',store=new Map()){
  const {document,window}=parseHTML('<html><head></head><body><main id="app"></main></body></html>');
  let href=new URL('http://localhost/'+query);
  const history={replaceState(a,b,u){href=new URL(u);},pushState(a,b,u){href=new URL(u);}};
  const location={get search(){return href.search;},get href(){return href.href;}};
  const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
  const received=[];
  const root=document.querySelector('main');
  let reply=()=>Promise.resolve({incomplete:true,ok:false});
  const mount=()=>mountWorkshop(root,{worlds,storage,location,history,events:window,configureUI(){},checkProof:(l,s)=>{received.push([l,s]);return reply();}});
  mount();
  return {root,window,location,store,received,respond:f=>{reply=f;},
    click:selector=>{const b=root.querySelector(selector);assert.ok(b,selector);b.click();}};
}
const settle=()=>new Promise(r=>setImmediate(r));

test('Pupil flow handles incorrect reasons, hints, completion and both languages without exposing tactic syntax',async()=>{
  const f=fixture(),l=levels[0];assert.equal(f.root.querySelector('h1').textContent,l.title[1]);
  f.respond(async()=>({ok:false,incomplete:false}));
  f.click('[data-card="'+l.id+'/'+l.steps.length+'"]');await settle();
  assert.equal(f.root.querySelector('.notice.retry').textContent,l.others[0][4]);
  assert.equal(f.root.querySelectorAll('.steps li').length,0);
  f.click('[data-action="hint"]');assert.ok(f.root.querySelector('.hint'));
  for(let i=0;i<l.steps.length;i++){
    f.respond(async()=>({ok:i===l.steps.length-1,incomplete:i<l.steps.length-1}));
    f.click('[data-card="'+l.id+'/'+i+'"]');await settle();
  }
  assert.ok(f.root.querySelector('.success'));
  assert.equal(f.received.at(-1)[1],proofInput(l,l.steps.map((_,i)=>l.id+'/'+i)).body);
  f.click('[data-action="language"]');
  assert.equal(f.root.querySelector('h1').textContent,l.title[0]);assert.ok(f.root.querySelector('.success'));
  assert.doesNotMatch(f.root.textContent,/theorem brickChallenge|exact ⟨/);
  f.click('[data-action="map"]');assert.ok(f.root.querySelector('.map'));
  f.click('[data-world="curtain"]');f.click('.map-level');
  assert.ok(f.root.querySelector('[data-slider]'));const figure=f.root.querySelector('#diagram').innerHTML;
  const control=f.root.querySelector('[data-slider]');control.value='100';control.dispatchEvent(new f.window.Event('input',{bubbles:true}));
  assert.notEqual(f.root.querySelector('#diagram').innerHTML,figure);
});

test('A slow result cannot grant credit to a different lesson; runtime failure offers retry',async()=>{
 const f=fixture(),l=levels[0];let finish;
 f.respond(()=>new Promise(r=>{finish=r;}));f.click('[data-card="'+l.id+'/0"]');
 f.click('[data-action="map"]');f.click('[data-world="curtain"]');f.click('.map-level');
 finish({ok:true});await settle();assert.equal(f.root.querySelector('.success'),null);
 const id=new URL(f.location.href).searchParams.get('level');
 const old=console.error;console.error=()=>{};
 try{f.respond(()=>Promise.reject(new Error('offline')));f.click('[data-card="'+id+'/0"]');await settle();}finally{console.error=old;}
 assert.ok(f.root.querySelector('.notice.retry'));assert.equal(f.root.querySelector('.steps'),null);
 f.respond(async()=>({incomplete:true}));f.click('[data-card="'+id+'/0"]');await settle();
 assert.equal(f.root.querySelectorAll('.steps li').length,1);
});

test('An older English session cannot erase a Chinese proof by navigating or playing another lesson',async()=>{
 const store=new Map(),zh=fixture('?lang=zh',store),en=fixture('?lang=en',store),first=levels[0];
 for(let i=0;i<first.steps.length;i++){
   zh.respond(async()=>({ok:i===first.steps.length-1,incomplete:i<first.steps.length-1}));
   zh.click('[data-card="'+first.id+'/'+i+'"]');await settle();
 }
 en.click('[data-action="map"]');en.click('[data-world="curtain"]');en.click('.map-level');
 const other=new URL(en.location.href).searchParams.get('level');en.click('[data-card="'+other+'/0"]');await settle();
 const reloaded=fixture('?lang=zh&level='+first.id,store);
 assert.ok(reloaded.root.querySelector('.success'));
 const resumed=fixture('?lang=en&level='+other,store);
 assert.equal(resumed.root.querySelectorAll('.steps li').length,1);
});

test('Point selection uses the same proof card; dragging a curtain matches the position in the SVG',async()=>{
 const f=fixture('?lang=en&level=spot-collinear');
 const hot=f.root.querySelector('[data-card-index="0"]');assert.ok(hot);
 hot.dispatchEvent(new f.window.Event('click',{bubbles:true}));await settle();
 assert.equal(f.root.querySelectorAll('.steps li').length,1);
 const curtain=fixture('?level=curtain-rule&lang=en');
 const svg=curtain.root.querySelector('#diagram');
 svg.getBoundingClientRect=()=>({left:10,top:20,width:720,height:410});
 const down=new curtain.window.Event('pointerdown',{bubbles:true});
 Object.assign(down,{pointerId:3,clientX:10+226*2,clientY:20+55*2});
 svg.dispatchEvent(down);
 assert.equal(curtain.root.querySelector('[data-slider]').value,String(Math.round((226-42)/263*100)));
 const apex=[...svg.querySelectorAll('circle')].find(c=>Math.abs(Number(c.getAttribute('cx'))-226)<.01);
 assert.ok(apex,'The dragged apex must be beyond B at x=223');
});

test('Map and chapter URLs work in both editions',()=>{
 for(const lang of ['en','zh']){
   const f=fixture('?lang='+lang+'&map=1&chapter=curtain');
   assert.ok(f.root.querySelector('.map'));assert.equal(f.root.querySelector('.chapter-choice.active').dataset.world,'curtain');
   f.click('.map-level');assert.equal(new URL(f.location.href).searchParams.has('map'),false);
 }
});

test('A revised theorem opens with a fresh proof while earlier achievements are preserved',()=>{
  const store=new Map([['euclid-geometry.v1.earned.one-pair','yes'],
    ['euclid-geometry.v1.draft.one-pair',JSON.stringify({ids:['one-pair/0','one-pair/1','one-pair/2'],passed:true})]]);
  const f=fixture('?lang=zh&level=one-pair',store);
  assert.equal(f.root.querySelector('.success'),null);
  assert.equal(f.root.querySelectorAll('.steps li').length,0);
  assert.equal(store.get('euclid-geometry.v1.earned.one-pair'),'yes');
  f.click('[data-action="map"]');assert.match(f.root.querySelector('[data-go="one-pair"]').textContent,/旧版已完成/);
  store.set('euclid-geometry.v1.earned.one-pair.v2','yes');
  const fresh=fixture('?lang=zh&level=one-pair&map=1',store);
  assert.match(fresh.root.querySelector('[data-go="one-pair"]').textContent,/已完成 ✓/);
});

test('Chinese navigation, givens and the native brick entry use the pupil’s vocabulary',async()=>{
  const f=fixture('?lang=zh&level=one-pair'),l=levels.find(l=>l.id==='one-pair');
  assert.equal(f.root.querySelector('.bar [data-action=map]').textContent,'选关');
  assert.doesNotMatch(f.root.textContent,/课程地图|已学[：:]/);
  assert.doesNotMatch(f.root.querySelector('.given').textContent,/内错角|边角边/);
  const url=new URL(f.root.querySelector('[data-studio]').getAttribute('href'),f.location.href);
  assert.equal(url.pathname,'/studio.html');assert.equal(url.searchParams.get('level'),l.id);
  f.click('[data-card="one-pair/0"]');await settle();
  assert.equal(f.root.querySelector('.lean-source'),null);
  f.click('[data-action="source"]');
  assert.equal(f.root.querySelector('.lean-source code').textContent,proofInput(l,['one-pair/0']).body);
  f.click('[data-action="map"]');assert.equal(f.root.querySelector('h1').textContent,'选择关卡');
});

test('The native quadrilateral workspace offers the actual SAS brick and preserves its own draft across languages',async()=>{
 const {nativeLevel,initialiseStudioDraft}=await import('../studio-adapter.js');
 const original=levels.find(l=>l.id==='one-pair'),zh=nativeLevel(original,'zh'),en=nativeLevel(original,'en');
 for(const level of [zh,en]){
   assert.equal(level.theoremHeader,original.theorem);
   assert.deepEqual(level.fixtures.valid,[original.studioSteps.map(step=>step[2]).join('\n')]);
   assert.equal(level.blocks.filter(b=>b.code==='apply rules.sas').length,1);
 }
 const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
 const siteZh=initialiseStudioDraft(storage,original,zh),key='lean4bricks.'+siteZh+'.v1';
 storage.setItem(key,JSON.stringify({current:original.id,drafts:{[original.id]:{source:'apply rules.sas'}}}));
 assert.equal(initialiseStudioDraft(storage,original,en),siteZh);
 assert.equal(JSON.parse(storage.getItem(key)).drafts[original.id].source,'apply rules.sas');
});

test('An active geometry goal follows the kernel branch and leaves unknown Lean goals untouched',async()=>{
  const {mountGeometryGoals}=await import('../studio-goals.js');
  const {document}=parseHTML('<html><body><main><div class="goal-box"><pre data-goals>g.length B A = g.length D C</pre></div></main></body></html>');
  const root=document.querySelector('main'),raw=root.querySelector('pre');
  mountGeometryGoals(root,{id:'one-pair'},'zh');
  assert.equal(root.querySelector('.geometry-notation').textContent,'BA = DC');
  raw.textContent='g.angle B A C = g.angle D C A';await settle();
  assert.equal(root.querySelector('.geometry-notation').textContent,'∠BAC = ∠DCA');
  assert.equal(root.querySelector('details pre').textContent,raw.textContent);
  raw.textContent='x + y = y + x';await settle();
  assert.equal(root.querySelector('.geometry-goal-panel').hidden,true);
});

test('A proof finished in the native editor unlocks the next lesson on the diagram page',()=>{
  const store=new Map([['euclid-geometry.v1.earned.one-pair.v2','yes']]);
  const f=fixture('?lang=zh&level=one-pair',store);
  assert.equal(f.root.querySelector('.earned-note [data-go]').dataset.go,'opposite-pairs');
});

test('All published lessons import the same reusable library and have distinct native theorem names',()=>{
  assert.equal(new Set(levels.map(l=>l.theoremName)).size,levels.length);
  for(const level of levels){
    assert.match(level.prelude,/^import EuclidGeometry\n/);
    assert.match(level.theoremName,/^Geometry\.Exercises\.[A-Za-z]+$/);
    assert.doesNotMatch(level.theorem,/\([^():]+:\s*Prop\)|\((?:sas|sss|asa|fits|onLine|parallel) : ∀/u,level.id);
  }
});

test('A shared-library editor version preserves an existing hand-written draft and rechecks it',async()=>{
  const {nativeLevel,initialiseStudioDraft}=await import('../studio-adapter.js');
  const original=levels.find(l=>l.id==='one-pair');
  const oldKey='lean4bricks.euclid-studio.one-pair.v2.v1';
  const draft={source:'first | assumption | apply And.intro',mode:'code',passed:true};
  const old=JSON.stringify({drafts:{'one-pair':draft}});
  const values=new Map([[oldKey,old]]),storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};
  const site=initialiseStudioDraft(storage,original,nativeLevel(original,'zh'));
  const restored=JSON.parse(values.get('lean4bricks.'+site+'.v1')).drafts['one-pair'];
  assert.equal(values.get(oldKey),old);assert.equal(restored.source,draft.source);assert.equal(restored.passed,false);
});

test('All lessons have a functioning diagram inventory, a navigation chapter and a bilingual mathematical conclusion',async()=>{
  const {boards,rules,compatible}=await import('../geometry/board/index.js');
  const {paths,chapterFocus}=await import('../course/path.js');
  const {takeaways}=await import('../course/takeaways.js');
  const {routes}=await import('./board-routes.mjs');
  const {auditHitRegions}=await import('./board-ui.mjs');
  const ids=levels.map(l=>l.id).sort();
  assert.deepEqual(Object.keys(boards).sort(),ids);assert.deepEqual(Object.keys(routes).sort(),ids);
  assert.deepEqual(Object.keys(takeaways).sort(),ids);
  assert.deepEqual(paths.flatMap(group=>group.ids),worlds.map(w=>w.id));assert.equal(Object.keys(chapterFocus).length,worlds.length);
  for(const l of levels){
    const board=boards[l.id];
    assert.ok(board.objects.length>=2,l.id);
    for(const o of board.objects)assert.ok(board.rules.some(r=>rules.get(r).roles.some(f=>compatible(o,f))),l.id+'/'+o.id);
    assert.ok(takeaways[l.id][0].length>6&&takeaways[l.id][1].length>15);
  }
  assert.equal(auditHitRegions().frames,levels.length*6);
});

test('Starting from the worksheet sends the actual diagram choice to the matching native lesson',async()=>{
  const f=fixture('?lang=zh&level=broken-ruler');
  f.click('[data-start-pick]');
  const hit=f.root.querySelector('[data-board-hit="start"]');
  assert.ok(hit?.childElementCount);hit.firstElementChild.dispatchEvent(new f.window.Event('click',{bubbles:true}));
  const link=new URL(f.root.querySelector('[data-studio]').getAttribute('href'),f.location.href);
  assert.equal(link.searchParams.get('pick'),'start');assert.equal(link.searchParams.get('level'),'broken-ruler');
  assert.equal(f.root.querySelector('[data-use-pick]').hidden,false);assert.equal(f.root.querySelector('[data-use-pick]').href,link.href);
  f.click('[data-action=language]');assert.match(f.root.querySelector('[data-entry-name]').textContent,/Mark at A/);
  f.click('[data-action=map]');f.click('[data-world=curtain]');f.click('.map-level');
  assert.equal(new URL(f.root.querySelector('[data-studio]').getAttribute('href'),f.location.href).searchParams.has('pick'),false);
});

test('Every anthology lesson names its specific public source in both teaching views',async()=>{
  const {sources}=await import('../course/sources.js');
  const {challengeWorlds}=await import('../course/challenges.js');
  const {mountStudioFigure}=await import('../studio-adapter.js');
  const {levels:contests}=challengeWorlds[0],{levels:elements}=challengeWorlds[1];
  assert.equal(contests.length,7);assert.equal(elements.length,8);
  const papers=new Set(contests.map(l=>sources[l.id].url));
  assert.equal(papers.size,3);
  const propositions=elements.map(l=>sources[l.id].url.match(/prop([IV]+\d+)\.html$/)?.[1]);
  assert.deepEqual(propositions,['I6','I10','I11','II4','III21','III35','VI3','VI8']);
  for(const level of [...contests,...elements]){
    const record=sources[level.id];
    assert.ok(record?.url.startsWith('https://')&&record.text.every(Boolean));
    for(const [i,lang] of ['zh','en'].entries()){
      const f=fixture('?level='+level.id+'&lang='+lang),link=f.root.querySelector('.book a');
      assert.equal(link.getAttribute('href'),record.url);assert.equal(link.textContent,record.text[i]);
      const doc=f.root.ownerDocument,root=doc.createElement('div');root.innerHTML='<div class="lesson-text"></div>';
      mountStudioFigure(root,level,lang,()=>{});
      const source=root.querySelector('.studio-reading a');assert.equal(source.href,record.url);assert.equal(source.textContent,record.text[i]);
    }
  }
});

test('The Elements chapter also opens its fifteen earlier propositions in their existing lessons',async()=>{
  const f=fixture('?lang=zh&map=1&chapter=elements');
  const earlier=f.root.querySelector('.map details');
  assert.ok(earlier);assert.equal(earlier.querySelectorAll('[data-go]').length,15);
  earlier.querySelector('[data-go="compass-equilateral"]').click();
  assert.equal(f.root.querySelector('h1').textContent,levels.find(l=>l.id==='compass-equilateral').title[0]);
});
