const ns='http://www.w3.org/2000/svg';
function element(svg,tag,attrs){
  const el=svg.ownerDocument.createElementNS(ns,tag);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,String(value));
  return el;
}
function markers(svg,name){
  return [...svg.querySelectorAll('[data-geo-point],[data-board-point]')].filter(p=>(p.dataset.geoPoint??p.dataset.boardPoint)===name);
}
function position(svg,name){
  const circle=markers(svg,name)[0]?.querySelector('circle.point,circle:not(.geo-hit)');
  return circle?[Number(circle.getAttribute('cx')),Number(circle.getAttribute('cy'))]:null;
}
function geometry(svg,original){
  const tag=original.localName;
  if(tag==='text'){
    const x=Number(original.getAttribute('x')),y=Number(original.getAttribute('y'));
    let box;
    try{box=original.getBBox?.();}catch{/* A collapsed diagram has no layout box. */}
    const width=Math.max(12,box?.width||[...original.textContent].reduce((n,c)=>n+(c.charCodeAt(0)>255?11:7),0));
    return element(svg,'rect',{x:(box?.width?box.x:x)-3,y:(box?.height?box.y:y-11)-3,width:width+6,height:Math.max(box?.height||12,12)+6,rx:3,'data-hit-type':'fill'});
  }
  const attrs={line:['x1','y1','x2','y2'],circle:['cx','cy','r'],rect:['x','y','width','height','rx'],polygon:['points'],polyline:['points'],path:['d']}[tag];
  if(!attrs||original.classList.contains('geo-hit'))return null;
  const a=Object.fromEntries(attrs.filter(k=>original.hasAttribute(k)).map(k=>[k,original.getAttribute(k)]));
  const filled=['rect','polygon','circle','path'].includes(tag)&&
    ['soft','shade','point','ring-fill','outline-guide','tile-outline'].some(k=>original.classList.contains(k));
  return element(svg,tag,{...a,'data-hit-type':filled?'fill':'stroke','fill-rule':'evenodd'});
}
// Geometry comes from the current drawing at its actual slider position. SVG coordinates
// identify what was touched; the Lean expressions live in the lesson inventory.
export function hitShapes(svg,anchor){
  if(anchor.startsWith('#')){
    const parts=[...svg.querySelectorAll('[data-board-part]')].filter(n=>n.dataset.boardPart===anchor.slice(1));
    return parts.flatMap(p=>[...p.querySelectorAll('polygon,polyline,rect,path,circle,line,text')].map(n=>geometry(svg,n)).filter(Boolean));
  }
  const ix=anchor.indexOf(':'),mode=anchor.slice(0,ix),names=anchor.slice(ix+1);
  if(mode==='l')return [...svg.querySelectorAll('text')].filter(t=>t.textContent===names).map(t=>geometry(svg,t));
  const points=[...names].map(p=>position(svg,p));if(!points.length||points.some(p=>!p))return [];
  const [a,o,b]=points;
  if(mode==='p')return [element(svg,'circle',{cx:a[0],cy:a[1],r:7,'data-hit-type':'fill'})];
  if(mode==='s')return [element(svg,'line',{x1:a[0],y1:a[1],x2:o[0],y2:o[1],'data-hit-type':'stroke'})];
  if(mode==='t')return [element(svg,'polygon',{points:points.map(p=>p.join(',')).join(' '),'data-hit-type':'fill'})];
  if(mode==='a'){
    const t1=Math.atan2(a[1]-o[1],a[0]-o[0]),t2=Math.atan2(b[1]-o[1],b[0]-o[0]),r=23;
    const edge=t=>[o[0]+r*Math.cos(t),o[1]+r*Math.sin(t)].join(' ');
    return [element(svg,'path',{d:'M '+o.join(' ')+' L '+edge(t1)+' A '+r+' '+r+' 0 0 '+(Math.sin(t2-t1)>=0?1:0)+' '+edge(t2)+' Z','data-hit-type':'fill'})];
  }
  return [];
}
export function attachBoardPicking(root,figure,board,lang) {
  const svg=figure.querySelector('svg'),doc=figure.ownerDocument,zh=lang==='zh';
  const panel=doc.createElement('div'),message=doc.createElement('span'),choices=doc.createElement('div'),cancel=doc.createElement('button');
  panel.className='board-pick-status';panel.setAttribute('aria-live','polite');cancel.type='button';cancel.textContent=zh?'取消点选':'Cancel';
  panel.append(message,choices,cancel);figure.append(panel);
  let request=null,selected=[];
  function stop(returnFocus=false){
    const previous=request;request=null;choices.replaceChildren();paint();
    if(returnFocus)previous?.opener?.focus();
  }
  function groupFor(id,selecting,index){
    const obj=board.byId.get(id);if(!obj)return null;
    const drawings=hitShapes(svg,obj.anchor);
    if(!drawings.length)return null;
    const attrs=selecting?{'data-board-hit':id,tabindex:'0',role:'button','aria-label':obj.label[zh?0:1]}:{'aria-hidden':true};
    const g=element(svg,'g',{...attrs,class:selecting?'board-hit':'board-selected colour-'+(index%3)});
    for(const shape of drawings)g.append(shape);
    return g;
  }
  function paint(){
    svg.querySelector('[data-board-overlay]')?.remove();
    const layer=element(svg,'g',{'data-board-overlay':''});
    for(const [i,id] of selected.entries()){const g=groupFor(id,false,i);if(g)layer.append(g);}
    if(request)for(const id of request.allowed){const g=groupFor(id,true,0);if(g)layer.append(g);}
    svg.append(layer);svg.classList.toggle('board-picking',Boolean(request));
    if(request)svg.setAttribute('role','group');
    else if(!svg.classList.contains('geo-picking'))svg.setAttribute('role',svg.querySelector('[data-card-index]')?'group':'img');
    panel.hidden=!request;
  }
  function choose(id){
    if(!request||!request.allowed.includes(id))return;
    const apply=request.finish;stop();apply(id);
  }
  root.addEventListener('board-select',e=>{selected=[...new Set(e.detail.filter(id=>board.byId.has(id)))];paint();});
  root.addEventListener('board-pick',e=>{
    request=e.detail;selected=[];message.textContent=zh?'在题图上选“'+request.label+'”。':'Select '+request.label+' in the diagram.';
    choices.replaceChildren();figure.open=true;paint();
    if(doc.defaultView.matchMedia?.('(max-width: 65.99rem)').matches)figure.scrollIntoView?.({block:'nearest'});
    svg.querySelector('[data-board-hit]')?.focus?.({preventScroll:true});
  });
  root.addEventListener('geometry-pick',()=>stop());
  cancel.onclick=()=>stop(true);
  function handle(e){
    if(!request)return;
    if(!request.owner.isConnected){stop();return;}
    if(e.type==='keydown'&&e.key==='Escape'){stop(true);return;}
    if(e.type==='keydown'&&![' ','Enter'].includes(e.key))return;
    const hit=e.target.closest('[data-board-hit]');if(!hit)return;
    e.preventDefault();e.stopImmediatePropagation();
    const ids=new Set([hit.dataset.boardHit]);
    if(e.type==='click'&&e.detail!==0 && doc.elementsFromPoint){
      for(const el of doc.elementsFromPoint(e.clientX,e.clientY)){
        const other=el.closest?.('[data-board-hit]');if(other&&svg.contains(other))ids.add(other.dataset.boardHit);
      }
    }
    if(ids.size===1){choose(hit.dataset.boardHit);return;}
    message.textContent=zh?'这里有几个对象，你要选哪一个？':'Several objects meet here. Which one do you mean?';
    choices.replaceChildren(...[...ids].map(id=>{
      const b=doc.createElement('button');b.type='button';b.textContent=board.byId.get(id).label[zh?0:1];b.onclick=()=>choose(id);return b;
    }));choices.firstElementChild?.focus();
  }
  svg.addEventListener('click',handle,true);svg.addEventListener('keydown',handle,true);
  paint();return {paint};
}
