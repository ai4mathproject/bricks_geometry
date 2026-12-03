import {sources} from './course/sources.js';
import {boards} from './geometry/board/index.js';
import {attachBoardPicking} from './geometry/board/picking.js';
import {paths,chapterFocus,reviewLesson} from './course/path.js';
import {takeaways} from './course/takeaways.js';
import {escapeText as esc} from './course/draw.js';
import {lessons} from './course/lessons.js';
import {glossary} from './course/glossary.js';
import {cardsFor, choiceOrder, proofInput, proofKey, markProofEarned, restoreProgress, textOf} from './play.js';

const prefix='euclid-geometry.v1.';
const mark='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 26 15 5l13 21Z M15 5l3 21" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="15" cy="5" r="2" fill="currentColor"/></svg>';

export function mountWorkshop(root,{worlds,storage,location,history,events,configureUI,checkProof}) {
  const flat=worlds.flatMap(world=>world.levels), all=new Map(flat.map(l=>[l.id,l]));
  const owner=new Map(worlds.flatMap(w=>w.levels.map(l=>[l.id,w])));
  function read(key) { try { return storage?.getItem(prefix+key); } catch { return null; } }
  function write(key,value) { try { storage?.setItem(prefix+key,value); } catch { /* Private browsing */ } }
  const params=new URLSearchParams(location.search);
  let lang=(params.get('lang') || read('lang') || 'zh')==='en' ? 'en' : 'zh';
  let level=all.get(params.get('level')) || all.get(read('last')) || flat[0];
  let progress;
  try { progress=restoreProgress(JSON.parse(read('drafts')),flat); } catch { progress={}; }
  const legacyWins=new Set();
  let earned=new Set();
  try { const ids=JSON.parse(read('earned')); if(Array.isArray(ids)) ids.filter(id=>all.has(id)).forEach(id=>(all.get(id).proofRevision?legacyWins:earned).add(id)); } catch { /* First visit */ }
  for(const [id,v] of Object.entries(progress)) if(v.passed) earned.add(id);
  function refreshLevel(l) {
    try {
      const key=proofKey(l);
      if(l.proofRevision && read('earned.'+l.id)==='yes') legacyWins.add(l.id);
      const row=JSON.parse(read('draft.'+key));
      const valid=restoreProgress({[l.id]:row},[l])[l.id];
      if(valid) progress[l.id]=valid;
      if(read('earned.'+key)==='yes'||valid?.passed) earned.add(l.id);
    } catch { /* A damaged local draft cannot prevent opening another lesson. */ }
  }
  flat.forEach(refreshLevel);
  let dictionaryOpen=false, guidedOpen=false, sourceOpen=false;
  let mapOpen=params.get('map')==='1', mapWorld=worlds.find(w=>w.id===params.get('chapter'))?.id||owner.get(level.id).id, hints=0, slide=0.5, lessonOpen=false, busy=false;
  let entryObject=null,entryPicker=null;
  let message=null, revision=0, dragId=null;
  const tr=(zh,en)=>lang==='en'?en:zh;
  const word=pair=>textOf(pair,lang);
  const draft=()=>progress[level.id] ?? {ids:[],passed:false};
  function persist() { write('lang',lang);write('last',level.id); }
  function saveDraft() {
    write('draft.'+proofKey(level),JSON.stringify({...draft(),revision:level.proofRevision}));
    if(earned.has(level.id)) markProofEarned(storage,level);
    persist();
  }
  function setURL(push=false) {
    const url=new URL(location.href);
    url.searchParams.set('lang',lang);url.searchParams.set('level',level.id);
    if(mapOpen){url.searchParams.set('map','1');url.searchParams.set('chapter',mapWorld);}
    else{url.searchParams.delete('map');url.searchParams.delete('chapter');}
    if(push) history.pushState(null,'',url); else history.replaceState(null,'',url);
  }
  function go(id,push=true) {
    if(!all.has(id)) return;
    level=all.get(id);entryObject=null;entryPicker=null;refreshLevel(level);mapWorld=owner.get(id).id;hints=0;slide=0.5;lessonOpen=false;dictionaryOpen=false;mapOpen=false;guidedOpen=false;sourceOpen=false;
    busy=false;revision++;message=null;dragId=null;
    persist();setURL(push);render();root.querySelector('#problem')?.focus();
  }
  const labelFor=id=>cardsFor(level).find(c=>c.id===id);
  function header() {
    return '<header class="bar"><div class="brand">'+mark+'<span>'+tr('平面几何','Euclid Studio')+'</span></div><div class="bar-tools"><button class="plain" data-action="map" aria-expanded="'+mapOpen+'">'+tr('选关','Course map')+'</button><button class="language" data-action="language" lang="'+tr('en','zh')+'">'+tr('English','中文')+'</button></div></header>';
  }
  function mapView(){
    const w=worlds.find(w=>w.id===mapWorld)||worlds[0];
    const options=paths.map(group=>'<section class="chapter-group"><h3>'+esc(word(group.name))+'</h3>'+
      group.ids.map(id=>worlds.find(ch=>ch.id===id)).filter(Boolean).map(ch=>
        '<button class="chapter-choice'+(ch===w?' active':'')+'" data-world="'+esc(ch.id)+'" aria-pressed="'+(ch===w)+'"><span>'+
        String(worlds.indexOf(ch)+1).padStart(2,'0')+'</span>'+esc(word(ch.title))+'<small>'+
        ch.levels.filter(l=>earned.has(l.id)).length+'/'+ch.levels.length+'</small></button>').join('')+'</section>').join('');
    const review=all.get(reviewLesson[w.id]);
    const focus='<p class="chapter-focus">'+esc(word(chapterFocus[w.id]))+'</p>';
    const revisit=review?'<button class="plain revisit" data-go="'+esc(review.id)+'">'+tr('想先复习？','Review first: ')+esc(word(review.title))+' →</button>':'';
    const links=w.levels.map((l,i)=>'<button data-go="'+esc(l.id)+'" class="map-level"><span>'+String(i+1).padStart(2,'0')+'</span><b>'+esc(word(l.title))+'</b><small>'+ (earned.has(l.id)?tr('已完成 ✓','Completed ✓'):legacyWins.has(l.id)?tr('旧版已完成','Earlier version completed'):l===level?tr('当前关卡','Current'):tr('去做题 →','Open →'))+'</small></button>').join('');
    let related='';
    if(w.id==='elements'){
      const earlier=flat.filter(l=>sources[l.id]?.book&&!w.levels.includes(l));
      const rows=earlier.map(l=>'<button class="map-level" data-go="'+esc(l.id)+'"><b>'+esc(word(l.title))+'</b><small>'+
        esc(word(sources[l.id].text).replace(tr('《几何原本》','Euclid’s Elements, '),''))+'</small></button>').join('');
      related='<details class="book"><summary>'+tr('前面章节里的《几何原本》名题','More from the Elements in earlier chapters')+
        ' ('+earlier.length+')</summary>'+rows+'</details>';
    }
    return '<section class="map"><div class="map-heading"><div><span class="eyebrow">'+tr('已完成','Your progress')+' · '+earned.size+' / '+flat.length+'</span><h1>'+tr('选择关卡','Choose a lesson')+'</h1></div><button class="quiet" data-action="map">'+tr('返回当前题目','Return to lesson')+'</button></div><p class="map-intro">'+tr('第一次玩？从“点与直线”开始。先看图，再一步步拼出证明。会算三角形面积了？试试“拉窗帘”，看看顶点滑动时什么变了。','Start with Points and lines. Read the diagram and question, then choose a reason. Each lesson includes a short explanation and a geometry glossary. If you already know triangle area, try the curtain rail chapter.')+'</p><div class="map-layout"><nav aria-label="'+tr('章节','Chapters')+'">'+options+'</nav><section><h2>'+esc(word(w.title))+'</h2>'+focus+links+revisit+related+'</section></div></section>';
  }
  function drawing(){
    const figure=level.diagram(slide,lang);
    return '<svg class="board'+(level.dragRail?' on-rail':'')+'" id="diagram" viewBox="0 0 360 205" role="'+(figure.includes('data-card-index')?'group':'img')+'" aria-label="'+esc(word(level.title)+' — '+word(level.given))+'">'+figure+'</svg>';
  }
  function enableDiagramStart(){
    const figure=root.querySelector('.figure-card'),open=figure?.querySelector('[data-start-pick]'),board=boards[level.id];
    entryPicker=null;if(!open||!board)return;
    entryPicker=attachBoardPicking(figure,figure,board,lang);
    const choose=id=>{
      entryObject=id;
      const url=new URL(root.querySelector('[data-studio]').getAttribute('href'),location.href);
      url.searchParams.set('pick',id);
      root.querySelector('[data-studio]').href=url.href;
      const next=figure.querySelector('[data-use-pick]');next.href=url.href;next.hidden=false;
      root.querySelector('[data-entry-name]').textContent=tr('已选：','Selected: ')+word(board.byId.get(id).label);
      figure.dispatchEvent(new figure.ownerDocument.defaultView.CustomEvent('board-select',{bubbles:true,detail:[id]}));
    };
    open.onclick=()=>figure.dispatchEvent(new figure.ownerDocument.defaultView.CustomEvent('board-pick',{bubbles:true,detail:{
      owner:open,opener:open,label:tr('这一步要用的对象或量','an object or quantity for your proof'),
      allowed:board.objects.map(o=>o.id),finish:choose}}));
    if(entryObject&&board.byId.has(entryObject))choose(entryObject);
  }
  function updateDrawing(){
    const svg=root.querySelector('#diagram');
    if(svg) svg.innerHTML=level.diagram(slide,lang);
    entryPicker?.paint();
    const input=root.querySelector('[data-slider]'); if(input) input.value=String(Math.round(slide*100));
  }
  function usefulHint() {
    if(hints<2) return '';
    const chosen=draft().ids, sample=level.steps.map((_,i)=>level.id+'/'+i);
    const next=sample.find(id=>!chosen.includes(id));
    if(!next) return '';
    return '<p>'+tr('试试这一步','One reason to consider')+' · '+esc(word(labelFor(next).words))+'</p>';
  }
  function study(){
    const w=owner.get(level.id), current=draft(), used=current.ids.map(labelFor), chapter=worlds.indexOf(w)+1;
    const available=choiceOrder(level).filter(c=>!current.ids.includes(c.id));
    const micro=[...(level.lesson?[level.lesson]:[]),...(lessons[w.id]||[])];
    const note=message?'<p class="notice '+message.type+'" role="status">'+esc(word(message.words))+'</p>':'';
    const attributionSource=sources[level.id];
    const attribution=attributionSource?'<p><a target="_blank" rel="noopener noreferrer" href="'+esc(attributionSource.url)+'">'+esc(word(attributionSource.text))+'</a></p>':'';
    const summary='<details class="book"'+(lessonOpen?' open':'')+'><summary>'+tr('知识讲解','Read the mini-lesson')+'</summary>'+micro.map(pair=>'<p>'+esc(word(pair))+'</p>').join('')+attribution+'</details>';
    const dictionary='<details class="dictionary"'+(dictionaryOpen?' open':'')+'><summary>'+tr('几何小词典','Geometry glossary')+'</summary><dl>'+glossary.map(([term,def])=>'<dt>'+esc(word(term))+'</dt><dd>'+esc(word(def))+'</dd>').join('')+'</dl></details>';
    const ruler=level.control?'<label class="slider"><span>↔ &nbsp;'+esc(word(level.control))+'</span><input data-slider type="range" min="0" max="100" value="'+Math.round(slide*100)+'"></label>':'';
    const choices=available.map(c=>'<button class="reason" data-card="'+esc(c.id)+'"'+(busy?' disabled':'')+'><span aria-hidden="true">+</span>'+esc(word(c.words))+'</button>').join('');
    const steps=used.map((c,i)=>'<li><span>'+String(i+1)+'</span>'+esc(word(c.words))+'</li>').join('');
    const next=flat[flat.indexOf(level)+1];
    const studio='studio.html?'+new URLSearchParams({lang,level:level.id,mode:'blocks'});
    const studioLink='<a class="studio-link" data-studio href="'+esc(studio)+'">'+tr('用积木证明','Build a proof with bricks')+' →</a>';
    const continuation=next?'<button class="plain" data-go="'+esc(next.id)+'">'+tr('下一关 →','Next lesson →')+'</button>':'<button class="plain" data-action="map">'+tr('返回选关','Choose a lesson')+'</button>';
    const alreadyEarned=earned.has(level.id)&&!current.passed?'<div class="earned-note">'+tr('✓ 这关已完成','✓ Lesson completed')+' '+continuation+'</div>':'';
    const source=used.length?'<button class="plain source-toggle" data-action="source" aria-expanded="'+sourceOpen+'">'+(sourceOpen?tr('收起 Lean 代码','Hide Lean code'):tr('查看这几步的 Lean 代码','View Lean for these steps'))+'</button>'+
      (sourceOpen?'<pre class="lean-source"><code>'+esc(proofInput(level,current.ids).body)+'</code></pre>':''):'';
    const actions=current.passed?'<div class="success" role="status"><b>'+tr('✓  证明成立','✓  Proof complete')+'</b><p>'+esc(word(takeaways[level.id]))+'</p><button class="primary" '+(next?'data-go="'+esc(next.id)+'"':'data-action="map"')+'>'+ (next?tr('下一关 →','Next lesson →'):tr('返回选关','Explore the map'))+'</button><button class="plain" data-action="again">'+tr('再练一次','Practise again')+'</button></div>':
      '<div class="choices">'+choices+'</div><div class="proof-tools"><button class="quiet" data-action="hint">'+tr('看提示','Give me a hint')+'</button>'+(used.length?'<button class="plain" data-action="undo"'+(busy?' disabled':'')+'>'+tr('撤销上一步','Undo last step')+'</button>':'')+'</div>';
    return '<article class="page"><div class="context"><button class="crumb" data-action="map">'+tr('选关','Course map')+'</button><span>／</span><b>'+esc(word(w.title))+'</b><span class="count">'+tr('第 '+(w.levels.indexOf(level)+1)+' 关，共 '+w.levels.length+' 关','Lesson '+(w.levels.indexOf(level)+1)+' of '+w.levels.length)+'</span></div>'+
      '<h1 id="problem" tabindex="-1">'+esc(word(level.title))+'</h1><div class="workspace"><div class="investigate"><div class="figure-card"><div class="figure-caption"><span class="eyebrow">'+tr('几何画板','Geometry board')+'</span><span>'+String(chapter).padStart(2,'0')+' · '+String(w.levels.indexOf(level)+1).padStart(2,'0')+'</span></div>'+drawing()+ruler+
      '<div class="diagram-start"><button class="quiet" data-start-pick>'+tr('从图上选对象','Pick an object for your proof')+'</button><span data-entry-name aria-live="polite"></span><a data-use-pick hidden>'+tr('去选定理 →','Choose a rule →')+'</a></div></div>'+
      '<div class="given"><h2>'+tr('已知条件','What we know')+'</h2><p>'+esc(word(level.given))+'</p></div>'+summary+dictionary+'</div>'+
      '<section class="proof-panel"><span class="eyebrow">'+tr('想一想','Your question')+'</span><h2 class="question">'+esc(word(level.ask))+'</h2>'+
      alreadyEarned+studioLink+'<p class="studio-help">'+tr('每拼一步，都能看到接下来要证明什么。','Add a brick to see what remains to prove.')+'</p>'+
      '<details class="guided"'+(guidedOpen||current.passed?' open':'')+'><summary>'+tr('跟着提示做','Work through it with hints')+'</summary>'+
      (used.length?'<h3>'+tr('我的推理','My reasoning')+'</h3><ol class="steps">'+steps+'</ol>'+source:'')+
      (!current.passed?'<h3>'+tr(used.length?'接下来怎么推？':'从哪一步开始？','Choose '+(used.length?'your next':'a')+' reason')+'</h3>':'')+actions+note+
      (hints?'<aside class="hint"><b>'+tr('提示','Hint')+'</b><p>'+esc(word(level.hint))+'</p>'+usefulHint()+'</aside>':'')+'</details></section></div></article>';
  }
  function render() {
    configureUI(lang);
    root.ownerDocument.documentElement.lang=lang==='en'?'en':'zh-Hans';
    root.ownerDocument.title=mapOpen?tr('选择关卡 · 平面几何','Course map · Euclid Studio'):word(level.title)+' · '+tr('平面几何','Euclid Studio');
    root.innerHTML=header()+(mapOpen?mapView():study());
    if(!mapOpen)enableDiagramStart();
    root.querySelector('.guided')?.addEventListener('toggle',e=>{guidedOpen=e.currentTarget.open;});
    root.querySelector('.dictionary')?.addEventListener('toggle',e=>{dictionaryOpen=e.currentTarget.open;});
    root.querySelector('.book')?.addEventListener('toggle',e=>{lessonOpen=e.currentTarget.open;});
  }
  async function selectCard(id) {
    if(busy||draft().passed||draft().ids.includes(id)) return;
    const card=labelFor(id);if(!card) return;
    guidedOpen=true;
    const ids=[...draft().ids,id], turn=++revision;
    const input=proofInput(level,ids);
    busy=true;message={type:'loading',words:['正在核对这一步…','Checking this reason…']};render();
    try {
      const answer=await checkProof(input.level,input.body,(_label,detail)=>{
        if(revision!==turn||!detail||detail.phase!=='assets'||!detail.totalBytes) return;
        const percent=Math.min(100,Math.round(100*((detail.networkBytes||0)+(detail.fetchedBytes||0)+(detail.cachedBytes||0))/detail.totalBytes));
        const line=root.querySelector('.notice.loading');
        if(line) line.textContent=tr('正在加载 Lean','Preparing the maths checker')+' · '+percent+'%';
      });
      if(turn!==revision) return;
      if(answer.ok||answer.incomplete) {
        progress[level.id]={ids,passed:answer.ok};
        if(answer.ok) earned.add(level.id);
        message=answer.ok?null:{type:'good',words:['这一步成立。接下来能推出什么？','That step follows. What can you conclude next?']};
        saveDraft();
      } else {
        message={type:'retry',words:card.feedback??['这一步还缺一个条件。看看题目给了什么，也可以点“看提示”。','This step needs another fact first. Look at the givens or ask for a hint.']};
      }
    } catch(err) {
      if(turn!==revision) return;
      console.error('Geometry checker:',err);
      let explanation=['检查器未能返回结果。请重选这张卡重试；首次加载需要稍等。','The checker could not return a result. Select the card to retry; the first load can take a moment.'];
      const detail=String(err?.message||err);
      if(/cross.origin isolation|跨源隔离|COOP|COEP/i.test(detail)) explanation=['请用本地游戏链接打开这一关，或使用支持隔离设置的 HTTPS 游戏地址，再选一次理由。','Open this lesson from the local game link or an HTTPS game server with isolation enabled, then choose the reason again.'];
      else if(/exports|导出数量|SharedArrayBuffer|WebAssembly.*not supported/i.test(detail)) explanation=['这个浏览器无法运行数学检查器。请在新版 Chrome 或 Edge 中打开本关链接，然后继续。','This browser cannot run the maths checker. Open the lesson link in a recent Chrome or Edge browser to continue.'];
      message={type:'retry',words:explanation};
    } finally { if(turn===revision) {busy=false;render();} }
  }
  root.addEventListener('click',e=>{
    const hotspot=e.target.closest('[data-card-index]');
    if(hotspot){selectCard(level.id+'/'+hotspot.dataset.cardIndex);return;}
    const b=e.target.closest('button');if(!b||!root.contains(b)) return;
    if(b.dataset.card) {selectCard(b.dataset.card);return;}
    if(b.dataset.go) {go(b.dataset.go);return;}
    if(b.dataset.world) {mapWorld=b.dataset.world;setURL();render();return;}
    switch(b.dataset.action){
      case 'language': lang=lang==='en'?'zh':'en';persist();setURL();break;
      case 'map': mapOpen=!mapOpen;mapWorld=owner.get(level.id).id;setURL();break;
      case 'source': sourceOpen=!sourceOpen;break;
      case 'hint': hints=Math.min(2,hints+1);break;
      case 'again': progress[level.id]={ids:[],passed:false};message=null;hints=0;saveDraft();break;
      case 'undo': if(busy)return;progress[level.id]={ids:draft().ids.slice(0,-1),passed:false};message=null;saveDraft();break;
      default:return;
    }
    render();
  });
  root.addEventListener('keydown',e=>{
    const point=e.target.closest('[data-card-index]');
    if(point && (e.key==='Enter'||e.key===' ')){e.preventDefault();selectCard(level.id+'/'+point.dataset.cardIndex);}
  });
  root.addEventListener('input',e=>{if(e.target.matches('[data-slider]')){slide=Number(e.target.value)/100;updateDrawing();}});
  function moveOnBoard(e,svg){
    const r=svg.getBoundingClientRect();
    if(!r.width||!r.height||!level.dragRail)return;
    // SVG defaults to xMidYMid meet; remove any margin around the drawing before projecting onto its rail.
    const scale=Math.min(r.width/360,r.height/205);
    const x=(e.clientX-r.left-(r.width-360*scale)/2)/scale;
    const y=(e.clientY-r.top-(r.height-205*scale)/2)/scale;
    const [[x0,y0],[x1,y1]]=level.dragRail, dx=x1-x0, dy=y1-y0;
    slide=Math.max(0,Math.min(1,((x-x0)*dx+(y-y0)*dy)/(dx*dx+dy*dy)));updateDrawing();
  }
  root.addEventListener('pointerdown',e=>{const svg=e.target.closest('#diagram');if(!level.dragRail||!svg||svg.classList.contains('board-picking')||e.target.closest('[data-card-index]'))return;dragId=e.pointerId;svg.setPointerCapture?.(dragId);moveOnBoard(e,svg);});
  root.addEventListener('pointermove',e=>{const svg=root.querySelector('#diagram');if(svg&&dragId===e.pointerId) moveOnBoard(e,svg);});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])root.addEventListener(type,()=>{dragId=null;});
  events.addEventListener('storage',e=>{
    if(!e.key?.startsWith(prefix)) return;
    const match=/^(?:draft|earned)\.(.+)$/.exec(e.key.slice(prefix.length));
    const changed=match && flat.find(l=>proofKey(l)===match[1]);
    if(!changed)return;
    refreshLevel(changed);
    if(!busy&&(mapOpen||changed.id===level.id))render();
  });
  events.addEventListener('popstate',()=>{const next=new URLSearchParams(location.search);lang=next.get('lang')==='en'?'en':'zh';const showMap=next.get('map')==='1', chapter=next.get('chapter');go(next.get('level')||flat[0].id,false);
    if(showMap){mapOpen=true;mapWorld=worlds.find(w=>w.id===chapter)?.id||owner.get(level.id).id;setURL();render();}});
  setURL();render();
}
