import {boards,rules,compatible,ruleOptions,boardInference} from './index.js';
import {readChoice} from '../editor.js';
import {sideKey} from '../scenes.js';
import {knownFacts,arithmeticFacts,display} from '../facts.js';

const messages={
  units:['请比较同一种量，例如长度和长度、面积和面积。','Compare like measures, such as two lengths or two areas.'],
  base:['底边必须是所选三角形的一条边。','Choose a side of the selected triangle as the base.'],
  vertex:['中线的起点须是所选三角形的顶点。','The median must start at a vertex of the selected triangle.'],
  hyp:['斜边连接两条直角边的另外两个端点。','The hypotenuse joins the free ends of the two legs.'],
  joined:['选两条只有一个公共端点的边。','Select two sides meeting at one endpoint.'],
  diameter:['角的两条边要连到所选直径的两端。','The angle arms must reach both endpoints of the chosen diameter.'],
  value:['填入你的计算结果。','Enter your calculated result.'],
  reading:['这段的长度还需要依据。','This length needs an established reading.'],
  correspondence:['请让不同的顶点一一对应。','Match each vertex to a different vertex.'],
  twoAngles:['请选择三角形中两个不同顶点的角。','Choose angles at two different vertices.'],
  firstPart:['先选第一个三角形上的边或角。','Choose a part belonging to the first triangle.'],
  transversal:['所选截线应经过两个不同的交点。','Your transversal must cross the two lines at different points.'],
  nonNumeric:['可以先用几何定理得到数量关系，再用它计算。','Use a geometry theorem to obtain a numerical relation before calculating.'],
  unexpectedValue:['这一步证明一个关系，可以先保留这个关系。','This step proves a relation; keep it in symbolic form.'],
  number:['请填写读数。','Enter the measurement.'],
  fact:['请重新选取当前还能引用的条件。','Select facts available at this step.']
};
function emit(node,event,detail){node.dispatchEvent(new node.ownerDocument.defaultView.CustomEvent(event,{bubbles:true,detail}));}
function renderBoardEditor(level,lang,{doc,value,onChange,placed,context}){
  const board=boards[level.id],i=lang==='en'?1:0,t=(z,e)=>i?e:z;
  const host=doc.createElement('div');host.className='board-editor';
  let s=readChoice(value);s={...s,choices:{...s.choices}};
  if(!placed&&!s.first){
    const query=new URLSearchParams(doc.defaultView.location?.search||'');
    const pick=query.get('pick');
    if(query.get('level')===level.id&&board.byId.has(pick))s.first=pick;
  }
  let current=value||'',lastResult=null;
  function selected(){
    return [s.first,...Object.values(s.choices)].filter(Boolean);
  }
  function triangleFor(key){return board.byId.get(key===s.as?s.first:s.choices[key])?.displayVertices||'';}
  function redraw(focus,notify){
    host.replaceChildren();
    const first=board.byId.get(s.first),rule=rules.get(s.rule);
    const available=first?ruleOptions(board,first):[];
    const activeRule=available.includes(rule)?rule:null;
    function change(key,v){
      if(key.startsWith('arg.')){
        const role=key.slice(4);s.choices[role]=v;
        if(role==='left'||role==='right'){delete s.match;delete s.pivot;delete s.side;delete s.leg;}
      }else if(key==='first')s={first:v,choices:{}};
      else if(key==='rule')s={first:s.first,rule:v,choices:{}};
      else if(key==='as')s={first:s.first,rule:s.rule,as:v,choices:{}};
      else if(key.startsWith('mate')){
        const ix=Number(key.slice(4)),seq=[...(s.match||'---')];seq[ix]=v||'-';s.match=seq.join('');
      }else s[key]=v;
      redraw(key,true);
    }
    function pick(key,label,list,objectField,chosen){
      const row=doc.createElement('div');row.className='board-field';
      const lab=doc.createElement('label'),name=doc.createElement('span'),field=doc.createElement('select');
      name.textContent=label;field.dataset.boardField=key;field.setAttribute('aria-label',label);
      for(const [id,caption] of [['',t('请选择','Choose…')],...list]){const option=doc.createElement('option');option.value=id;option.textContent=caption;field.append(option);}
      field.value=chosen||'';field.onchange=()=>change(key,field.value);
      lab.append(name,field);row.append(lab);
      if(objectField){
        const b=doc.createElement('button');b.type='button';b.className='geo-pick';b.textContent=t('图上选','Pick on diagram');
        b.setAttribute('aria-label',label+' · '+b.textContent);
        b.onclick=()=>emit(host,'board-pick',{owner:host,opener:b,label,allowed:list.map(([id])=>id),finish:v=>change(key,v)});
        row.append(b);
      }
      host.append(row);
    }
    const options=list=>list.map(o=>[o.id,o.label[i]]);
    pick('first',t('先选图中的对象或量','Start with an object or measure'),options(board.objects.filter(o=>ruleOptions(board,o).length)),true,s.first);
    if(first){
      pick('rule',t('用什么依据？','Which rule?'),available.map(r=>[r.id,r.label[i]]),false,s.rule);
      if(activeRule){
        const note=doc.createElement('p');note.className='board-rule-note';note.textContent=activeRule.note[i];host.append(note);
        const roles=rule.roles.filter(r=>compatible(first,r));
        if(!roles.some(r=>r.key===s.as))s.as=roles[0]?.key;
        if(roles.length>1)pick('as',first.label[i]+t(' 用作',' serves as'),roles.map(r=>[r.key,r.label[i]]),false,s.as);
        for(const slot of rule.roles.filter(r=>r.key!==s.as)){
          pick('arg.'+slot.key,slot.label[i],options(board.objects.filter(o=>compatible(o,slot))),true,s.choices[slot.key]);
        }
        if(rule.correspondence){
          const left=triangleFor('left'),right=triangleFor('right');
          if(left&&right)for(let ix=0;ix<3;ix++)pick('mate'+ix,left[ix]+t(' 对应哪个点？',' corresponds to…'),
            [...right].map(p=>[p,p]),false,s.match?.[ix]);
          if(rule.criterion){
            pick('criterion',t('用哪种全等判定？','Congruence test'),[['SSS','边边边'],['SAS','边角边'],['ASA','角边角'],['AAS','角角边'],['RHS','斜边和直角边']].map(([k,z])=>[k,t(z+'（'+k+'）',k)]),false,s.criterion);
            if(left){
              const edges=[left[0]+left[1],left[1]+left[2],left[2]+left[0]].map(sideKey),list=items=>items.map(p=>[p,p]);
              if(['SAS','RHS'].includes(s.criterion))pick('pivot',s.criterion==='SAS'?t('夹角的顶点','Included-angle vertex'):t('直角顶点','Right-angle vertex'),list([...left]),false,s.pivot);
              if(s.criterion==='RHS'&&s.pivot)pick('leg',t('哪条直角边？','Which leg?'),list(edges.filter(sg=>sg.includes(s.pivot))),false,s.leg);
              if(['ASA','AAS'].includes(s.criterion))pick('side',t('选定的对应边','Side being compared'),list(edges),false,s.side);
              if(s.criterion==='AAS'&&s.side)pick('pivot',t('已知边上的已知角顶点','Known angle on that side'),list([...s.side]),false,s.pivot);
            }
            pick('mode',t('下一步','How to proceed'),[['open',t('列出条件，逐项证明','Open the conditions as goals')],['use',t('用已有依据推出全等','Use established facts')]],false,s.mode);
          }
        }
        if(rule.equalityReason)pick('why',t('等式从哪里来？','Reason for the equality'),[['given',t('题设或已得结论','A given or established equality')],['common',t('同一个对象','The same object')],['measure',t('读数相同','Equal measurements')]],false,s.why);
        if(rule.comparison)pick('relation',t('你判断两者是什么关系？','Your comparison'),[['eq','='],['ne','≠'],['lt','<'],['le','≤'],['gt','>'],['ge','≥']],false,s.relation);
        if(rule.squareMode)pick('squareMode',t('所选的线段是什么？','What does the segment represent?'),[['side',t('正方形的边','Square side')],['diagonal',t('正方形对角线','Square diagonal')]],false,s.squareMode);
      }
    }
    const feedback=doc.createElement('p');feedback.className='board-preview';feedback.setAttribute('aria-live','polite');
    const numbers=doc.createElement('div');
    const ok=doc.createElement('button');ok.type='button';ok.className='board-update';ok.textContent=t('修改这一步','Update this step');
    function input(key,label){
      const wrap=doc.createElement('label'),field=doc.createElement('input');wrap.textContent=label;field.dataset.boardField=key;field.setAttribute('aria-label',label);field.type='text';field.inputMode='decimal';field.maxLength=14;field.value=s[key]??'';
      field.oninput=()=>{s[key]=field.value;publish(true);};wrap.append(field);numbers.append(wrap);
    }
    const completeSlots=activeRule&&s.as&&rule.roles.every(r=>r.key===s.as||s.choices[r.key]);
    let canEval=false;
    if(completeSlots){
      if(!rule.needsValue){try{canEval=boardInference(level,{...s,value:''},lang,context).canEvaluate;}catch{/* Show missing fields or feedback below. */}}
      if(rule.equalityReason&&s.why==='measure')input('reading',t('共同的读数','Common measurement'));
      if(rule.differentReadings){input('firstNumber',t('第一条边的读数','First length'));input('secondNumber',t('对应边的读数','Corresponding length'));}
      if(rule.needsValue||canEval)input('value',rule.needsValue?t('我的答案','My answer'):t('算出的数（也可以先保留算式）','Numerical result (or keep the formula)'));
      if(rule.bounds){input('lo',t('代入下界（可留空）','Numerical lower bound (optional)'));input('hi',t('代入上界（可留空）','Numerical upper bound (optional)'));}
      if(rule.numeric){
        const facts=arithmeticFacts(knownFacts(level,context));
        if(facts.length){
          const details=doc.createElement('details'),summary=doc.createElement('summary');
          details.open=Boolean(rule.explicitEvidence);
          summary.textContent=rule.explicitEvidence?t('哪些条件支持这个数？','Which facts support this value?'):t('这一步用到的已知条件','Available evidence for this step');details.append(summary);
          for(const f of facts){
            const lab=doc.createElement('label'),check=doc.createElement('input');check.type='checkbox';check.value=f.name;check.checked=s.facts===undefined?!rule.explicitEvidence:s.facts.includes(f.name);
            check.onchange=()=>{s.facts=[...details.querySelectorAll('input')].filter(el=>el.checked).map(el=>el.value);publish(true);};
            lab.append(check,doc.createTextNode(' '+display(f.type,lang)));details.append(lab);
          }
          numbers.append(details);
        }
      }
    }
    host.append(numbers,feedback);if(placed)host.append(ok);
    function publish(signal){
      lastResult=null;let text='';
      if(completeSlots){
        try {
          lastResult=boardInference(level,s,lang,context);
          const prefix=rule.criterion&&s.mode==='open'?t('要证明的条件：','Conditions to prove: '):t('这一步：','This step: ');
          text=prefix+lastResult.preview+(s.value&&!rule.needsValue?t('；算得 ',' · Value ')+s.value:'');
        }catch(err){text=messages[err.message]?.[i]??'';}
      }
      feedback.textContent=text;
      const argument=lastResult?.argument||'';
      if(placed){ok.disabled=!argument||argument===current;ok.onclick=()=>{if(argument){current=argument;onChange(argument,true);}};}
      else if(signal&&argument!==current){current=argument;onChange(argument,true);}
      if(signal)emit(host,'board-select',selected());
    }
    publish(notify);
    if(focus)host.querySelector('[data-board-field="'+focus+'"]')?.focus();
  }
  host.addEventListener('focusin',()=>emit(host,'board-select',selected()));
  redraw(null,false);return host;
}
export function boardBlock(level,lang){
  return {id:'board-theorem',code:'{arg} /- board -/',label:lang==='en'?'Add this theorem step':'把这步推理加入证明',
    geometryEditor:options=>renderBoardEditor(level,lang,options)};
}
