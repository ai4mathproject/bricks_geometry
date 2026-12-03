import {objectsFor,sideKey,permutations,other} from './scenes.js';
import {geometryInference} from './inference.js';

const tr=(lang,zh,en)=>lang==='en'?en:zh;
const reasons={
  given:['用题设或已经证得的等式','A given or proved equality'],
  common:['同一条线段或同一个角','The same segment or angle'],
  measure:['两者的量数相同','Both have the same measure'],
  alternate:['平行线的内错角相等','Alternate angles between parallel lines'],
  correspond:['全等三角形的对应部分相等','Matching parts of congruent triangles'],
};
const tips={
  transversal:['截线要经过两个不同的交点。看看两个角是否各有一条边沿着这条截线。','A transversal passes through two different crossings. Check that one arm of each angle follows it.'],
  firstPart:['第一个角或线段必须属于你选的第一个三角形。','The first part must belong to the first triangle you picked.'],
  number:['请输入非负的长度或角度，例如 8 或 3.5。','Enter a non-negative measure such as 8 or 3.5.'],
  distinct:['这里要选三个不同的点。','Choose three different points here.'],
  base:['所选底边必须同时属于两个三角形。','The chosen base must belong to both triangles.'],
  correspondence:['一个顶点只能对应一个顶点。请检查是否重复。','Pair each vertex with a different vertex.'],
};
function emit(host,name,detail){
  host.dispatchEvent(new host.ownerDocument.defaultView.CustomEvent(name,{bubbles:true,detail}));
}
function unpack(value){
  const prefix=/ \/- pick (\{[^\n]*?\}) -\/$/.exec(value||'');
  if(!prefix)return {};
  try {return JSON.parse(prefix[1]);} catch {return {};}
}
export function encodeChoice(state,code){return code+' /- pick '+JSON.stringify(state)+' -/';}
function fields(scene,s,lang){
  const {segments,angles,triangles}=objectsFor(scene),slot=(key,zh,en,values,pointsKind)=>({key,label:tr(lang,zh,en),values,pointsKind});
  const names=(list,d='')=>list.map(x=>[x,d+x]);
  const actions=[['side','比较两条边','Compare two segments'],['angle','比较两个角','Compare two angles'],['triangles','判定两个三角形全等','Prove triangles congruent']];
  if(!triangles.length){actions.splice(0,actions.length,...(scene.incidence?[['collinear','说明三点共线','Show three points are collinear']]:[['angle','比较两个角','Compare two angles']]));}
  if(scene.area)actions.unshift(['area','比较两个三角形的面积','Compare two triangle areas']);
  if(scene.parallels)actions.push(['parallel','证明两条直线平行','Prove two lines parallel']);
  const f=[slot('kind','这一步要做什么？','What will this step do?',actions.map(([k,z,e])=>[k,tr(lang,z,e)]))];
  const trianglesPair=()=>{
    f.push(slot('left','第一个三角形','First triangle',names(triangles,'△'),'triangle'),slot('right','第二个三角形','Second triangle',names(triangles,'△'),'triangle'));
    if(!triangles.includes(s.left)||!triangles.includes(s.right))return;
    for(let i=0;i<3;i++) f.push(slot('mate'+i,tr(lang,s.left[i]+' 对应哪个点？','Partner of '+s.left[i]),'Partner of '+s.left[i],names([...s.right]),'point'));
  };
  if(s.kind==='collinear'&&scene.incidence){
    for(const [key,zh,en] of [['p','第一个点','First point'],['q','第二个点','Second point'],['r','第三个点','Third point']])f.push(slot(key,zh,en,names([...scene.points]),'point'));
    f.push(slot('line','哪一条直线经过这三个点？','Which line passes through all three?',names(scene.lines)));
  }else if(s.kind==='area'&&scene.area){
    f.push(slot('left','第一个三角形','First triangle',names(triangles,'△'),'triangle'),slot('right','第二个三角形','Second triangle',names(triangles,'△'),'triangle'),slot('base','用哪条边作共同的底？','Which side is the shared base?',names(segments),'side'),
      slot('track','另外两个顶点在哪条线上？','Which line carries the other two vertices?',
        [...(scene.rail==='rail'?[['rail',tr(lang,'挂钩的轨道','Curtain rail')]]:[]),...names(segments)]));
  }else if(s.kind==='side'||s.kind==='angle'){
    const isSide=s.kind==='side',list=names(isSide?segments:angles,isSide?'':'∠');
    f.push(slot('a',isSide?'第一条边':'第一个角',isSide?'First segment':'First angle',list,s.kind),
      slot('b',isSide?'第二条边':'第二个角',isSide?'Second segment':'Second angle',list,s.kind),
      slot('why','依据','Reason',Object.entries(reasons).filter(([key])=>(key!=='correspond'||triangles.length>0)&&(key!=='alternate'||(!isSide&&scene.parallels))).map(([key,v])=>[key,other(v,lang)])));
    if(s.why==='measure')f.push({key:'number',label:tr(lang,isSide?'共同的长度':'共同的度数',isSide?'Common length':'Common measure in degrees'),number:true});
    if(s.why==='correspond')trianglesPair();
  }else if(s.kind==='parallel'){
    for(const [key,zh,en] of [['a','第一条直线','First line'],['b','第二条直线','Second line'],['cut','截线','Transversal']]) f.push(slot(key,zh,en,names(segments),'side'));
  }else if(s.kind==='triangles'){
    trianglesPair();
    f.push(slot('rule','判定方法','Congruence test',[['SSS','边边边'],['SAS','边角边'],['ASA','角边角'],['AAS','角角边'],['RHS','斜边、直角边']].map(([key,z])=>[key,tr(lang,z+'（'+key+'）',key)])));
    if(triangles.includes(s.left)){
      const [a,b,c]=s.left,edges=[a+b,b+c,c+a].map(sideKey);
      if(s.rule==='SAS'||s.rule==='RHS')f.push(slot('pivot',s.rule==='SAS'?'夹角的顶点':'直角顶点',s.rule==='SAS'?'Vertex of the included angle':'Right-angle vertex',names([...s.left]),'point'));
      if(s.rule==='RHS'&&s.left.includes(s.pivot||'!'))f.push(slot('leg','用哪条直角边？','Which leg?',names(edges.filter(e=>e.includes(s.pivot))),'side'));
      if(s.rule==='ASA'||s.rule==='AAS')f.push(slot('side',s.rule==='ASA'?'两角的夹边':'已知边',s.rule==='ASA'?'Included side':'Known side',names(edges),'side'));
      if(s.rule==='AAS'&&edges.includes(s.side))f.push(slot('pivot','已知边上的哪个角？','Which endpoint angle?',names([...s.side]),'point'));
    }
    f.push(slot('mode','怎样使用这个判定？','How will you use the test?',[
      ['open',tr(lang,'把条件列出来，逐项证明','Open its conditions as proof goals')],
      ['use',tr(lang,'用已经掌握的条件推出全等','Use established facts to conclude congruence')]]));
  }
  return f;
}
function stateFrom(parameters) {
  const s={...parameters};
  if(s.mate0&&s.mate1&&s.mate2)s.match=s.mate0+s.mate1+s.mate2;
  for(const key of ['mate0','mate1','mate2'])delete s[key];
  return s;
}
function drawSelection(s) {
  const shapes=[];
  if(s.left)shapes.push({kind:'triangle',name:s.left});
  if(s.right)shapes.push({kind:'triangle',name:s.match||s.right});
  if(s.kind==='collinear')for(const k of ['p','q','r'])if(s[k])shapes.push({kind:'point',name:s[k]});
  if(s.kind!=='triangles')for(const key of ['a','b','cut'])if(s[key])shapes.push({kind:s.kind==='parallel'?'side':s.kind,name:s[key]});
  return shapes;
}
function formEditor(scene,lang,{doc,value,onChange,placed}) {
  const host=doc.createElement('div');host.className='geometry-choice';
  const restored=unpack(value);
  let state={...restored};
  if(state.match)[...state.match].forEach((p,i)=>{state['mate'+i]=p;});
  let last=value||'', previewLine,commitButton;
  const info=()=>fields(scene,state,lang);
  function compile(){
    const active={};
    for(const f of info()){
      const val=state[f.key];
      if(!val || (!f.number&&!f.values.some(([k])=>k===val)))return null;
      active[f.key]=val;
    }
    const s=stateFrom(active);
    if(s.match&&!permutations(s.right).includes(s.match))throw Error('correspondence');
    const result=geometryInference(scene,s);
    return {argument:encodeChoice(s,result.code),result,state:s};
  }
  function feedback(announce){
    let step=null,msg='';
    try {
      step=compile();
      if(step){
        const title=step.state.kind==='triangles' ? tr(lang,'要核对的条件：','Conditions to check: ') : '';
        msg=title+step.result.preview.join('  ·  ');
      }
    }
    catch(err){msg=other(tips[err.message]||['检查所选对象和顶点顺序。','Check the selected objects and vertex order.'],lang);}
    const pairing=state.left&&state.right&&state.mate0&&state.mate1&&state.mate2
      ? [...state.left].map((x,i)=>x+'↔'+state['mate'+i]).join('，') : '';
    previewLine.textContent=[pairing,msg].filter(Boolean).join(' · ');
    if(placed){commitButton.disabled=!step||step.argument===last;}
    else if(announce && (step?.argument??'')!==last){last=step?.argument??'';onChange(last,true);}
    if(announce)emit(host,'geometry-selection',drawSelection(stateFrom(state)));
    return step;
  }
  function change(f,val){
    state[f.key]=val;
    if(f.key==='kind')state={kind:val};
    if(f.key==='left'||f.key==='right'){for(const k of ['mate0','mate1','mate2','match','pivot','side','leg'])delete state[k];}
    if(f.key==='rule'){delete state.pivot;delete state.side;delete state.leg;}
    if(f.key==='pivot'&&state.rule==='RHS')delete state.leg;
    const focusKey=f.key;
    render(true);host.querySelector('[data-field="'+focusKey+'"]')?.focus();
  }
  function render(announce){
    host.replaceChildren();
    for(const f of info()){
      const line=doc.createElement('div');line.className='geo-slot';
      const lab=doc.createElement('label'),caption=doc.createElement('span');caption.textContent=f.label;
      const field=doc.createElement(f.number?'input':'select');field.dataset.field=f.key;field.setAttribute('aria-label',f.label);
      if(f.number){field.type='text';field.inputMode='decimal';field.maxLength=11;field.value=state[f.key]||'';}
      else{
        const placeholder=doc.createElement('option');placeholder.value='';placeholder.textContent=tr(lang,'请选择','Choose…');field.append(placeholder);
        for(const [id,label] of f.values){const opt=doc.createElement('option');opt.value=id;opt.textContent=label;field.append(opt);}
        field.value=state[f.key]||'';
      }
      lab.append(caption,field);line.append(lab);
      field.addEventListener(f.number?'input':'change',()=>{if(f.number){state[f.key]=field.value;feedback(true);}else change(f,field.value);});
      if(f.pointsKind){
        const pick=doc.createElement('button');pick.type='button';pick.className='geo-pick';
        pick.textContent=tr(lang,'图上选','Pick on diagram');pick.setAttribute('aria-label',f.label+' · '+pick.textContent);
        pick.addEventListener('click',()=>emit(host,'geometry-pick',{kind:f.pointsKind,label:f.label,owner:host,allowed:f.values.map(v=>v[0]),finish:v=>change(f,v)}));
        line.append(pick);
      }
      host.append(line);
    }
    previewLine=doc.createElement('p');previewLine.className='geo-preview';previewLine.setAttribute('aria-live','polite');host.append(previewLine);
    if(placed){
      commitButton=doc.createElement('button');commitButton.type='button';commitButton.textContent=tr(lang,'修改这一步','Update this step');
      commitButton.onclick=()=>{const step=feedback(false);if(step){last=step.argument;onChange(last,true);}};host.append(commitButton);
    }
    feedback(announce);
  }
  host.addEventListener('focusin',()=>emit(host,'geometry-selection',drawSelection(stateFrom(state))));
  render(false);return host;
}
export function geometryBlock(scene,lang){
  return {id:'geometry-inference',code:'{arg} /- geometry -/',label:tr(lang,'加入这步几何推理','Add this geometric inference'),
    geometryEditor:params=>formEditor(scene,lang,params)};
}
export {unpack as readChoice};
