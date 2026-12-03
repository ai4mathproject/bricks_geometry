import {angleKey,sideKey} from './scenes.js';

const ns='http://www.w3.org/2000/svg';
export function attachObjectPicking(root,figure,lang) {
  const doc=root.ownerDocument, svg=figure.querySelector('svg');
  const status=doc.createElement('div');status.className='geo-pick-status';status.setAttribute('aria-live','polite');
  const message=doc.createElement('span'),cancel=doc.createElement('button');
  cancel.type='button';cancel.textContent=lang==='en'?'Cancel':'取消';
  status.append(message,cancel);figure.append(status);
  let request=null, picked=[],selected=[];
  function coordinates(name) {
    const node=[...svg.querySelectorAll('[data-geo-point]')].find(n=>n.getAttribute('data-geo-point')===name)?.querySelector('circle.point');
    return node?[Number(node.getAttribute('cx')),Number(node.getAttribute('cy'))]:null;
  }
  function stroke(tag,attrs){
    const el=doc.createElementNS(ns,tag);
    for(const [key,val] of Object.entries(attrs))el.setAttribute(key,String(val));
    return el;
  }
  function paint(){
    svg.querySelector('.geo-highlights')?.remove();
    const layer=stroke('g',{class:'geo-highlights','aria-hidden':'true','pointer-events':'none'});
    selected.forEach(({kind,name},index)=>{
      const points=[...name].map(coordinates);if(points.some(p=>!p))return;
      const cls='geo-highlight geo-colour-'+(index%2);
      if(kind==='point')layer.append(stroke('circle',{cx:points[0][0],cy:points[0][1],r:6,class:cls}));
      else layer.append(stroke(kind==='triangle'?'polygon':'polyline',{points:points.map(p=>p.join(',')).join(' '),class:cls}));
      if(kind==='angle'){
        const [a,o,b]=points;
        const a1=Math.atan2(a[1]-o[1],a[0]-o[0]),a2=Math.atan2(b[1]-o[1],b[0]-o[0]);
        const radius=index%2?16:11, end=t=>[(o[0]+radius*Math.cos(t)).toFixed(2),(o[1]+radius*Math.sin(t)).toFixed(2)].join(' ');
        const sweep=Math.sin(a2-a1)>=0?1:0;
        layer.append(stroke('path',{d:'M '+end(a1)+' A '+radius+' '+radius+' 0 0 '+sweep+' '+end(a2),class:cls}));
      }
    });
    for(const p of picked){const xy=coordinates(p);if(xy)layer.append(stroke('circle',{cx:xy[0],cy:xy[1],r:6,class:'geo-picked'}));}
    svg.insertBefore(layer,svg.querySelector('[data-geo-point]')?.closest('svg > *')??null);
    status.hidden=!request;
    svg.classList.toggle('geo-picking',Boolean(request));
    for(const node of svg.querySelectorAll('[data-geo-point]')){
      if(request){
        node.setAttribute('role','button');node.setAttribute('tabindex','0');node.setAttribute('aria-label',node.dataset.geoPoint);
      } else {node.removeAttribute('role');node.removeAttribute('tabindex');node.removeAttribute('aria-label');}
    }
    if(request)svg.setAttribute('role','group');
    else if(!svg.classList.contains('board-picking'))svg.setAttribute('role',svg.querySelector('[data-card-index]')?'group':'img');
  }
  function stop(){request=null;picked=[];paint();}
  cancel.addEventListener('click',stop);
  root.addEventListener('geometry-selection',e=>{selected=e.detail;paint();});
  root.addEventListener('board-pick',()=>stop());
  root.addEventListener('geometry-pick',e=>{
    request=e.detail;picked=[];message.textContent=lang==='en'?'Select '+request.label+' on the diagram. For an angle, select its vertex second.':'在图上选“'+request.label+'”。选角时，第二个点是顶点。';
    paint();figure.open=true;svg.querySelector('[data-geo-point]')?.focus();
  });
  function handle(e){
    if(!request)return;
    if(!request.owner.isConnected){stop();return;}
    if(e.type==='keydown'&&e.key==='Escape'){stop();return;}
    if(e.type==='keydown'&&![' ','Enter'].includes(e.key))return;
    const node=e.target.closest('[data-geo-point]');if(!node)return;
    e.preventDefault();e.stopImmediatePropagation();
    const name=node.dataset.geoPoint;
    if(picked.includes(name)){message.textContent=lang==='en'?'Choose a different vertex.':'再选一个不同的点。';return;}
    picked.push(name);
    const count={point:1,side:2,angle:3,triangle:3}[request.kind];
    if(picked.length<count){message.textContent=picked.join(' → ')+(lang==='en'?' · Choose the next point.':' · 再选下一个点。');paint();return;}
    const value=request.kind==='angle'?angleKey(picked):request.kind==='point'?picked[0]:sideKey(picked);
    if(!request.allowed.includes(value)){picked=[];message.textContent=lang==='en'?'That object does not belong to this selection. Try again.':'这里要选的是题图中的另一种对象。重新选一次。';paint();return;}
    const done=request.finish;stop();done(value);
  }
  svg.addEventListener('click',handle,true);svg.addEventListener('keydown',handle,true);
  paint();return {paint};
}
