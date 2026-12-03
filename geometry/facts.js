import {readBinders} from './binders.js';
export {readBinders};
import {encodeChoice,readChoice} from './editor.js';

const ident=/^[\p{L}_][\p{L}\p{N}_'₀-₉]*$/u;
const quantities=new Set(['Nat','Rat','Int']);
const zhNames={area:'面积',rows:'行数',columns:'列数',length:'长度',width:'宽',base:'底',height:'高',
  left:'左边',right:'右边',top:'上方',bottom:'下方',whole:'整体',inside:'内接图形',outside:'外切图形',
  leftWing:'左翼',rightWing:'右翼',cap:'公共部分',bigL:'左侧大三角形',bigR:'右侧大三角形',perp:'垂直',
  original:'原量',fixed:'移动前',moving:'移动后',small:'小图形',large:'大图形',flowers:'花带面积',
  rightU:'第一个直角',rightV:'第二个直角',start:'起点',finish:'终点',neighbor:'邻角',opposite:'对顶角',
  slant:'斜边长',before:'移动前',after:'移动后',ratio:'比例',radius:'半径',unit:'一份',tri:'三角形'};
function fromContext(rows){
  return rows.flatMap(line=>{
    const m=/^([\p{L}_][\p{L}\p{N}_'₀-₉ ]*)\s+:\s+(.+)$/u.exec(line);
    if(!m)return [];
    return m[1].trim().split(/\s+/).filter(n=>ident.test(n)).map(name=>({name,type:m[2].trim()}));
  });
}
const relation=/[=<>≠≤≥∧↔¬∃∀→]|^(?:Collinear|Proper|OnCircle|TangentAt|Bisects|StrictlyConvex|IsFoot|IsMidpoint|DividesAt|Congruent|TriangleArea|DiagonalArea|TrapeziumArea|Decomposes|RightSquare|AngleMatch|Supplementary|AngleSum|InRatio|Scaled|EqualLengths|Diameter|InscribedArc|CircumferenceInPi|OrderedThree|RulerReading|g\.(?:onLine|parallel|oppositeSides|perpendicular|insideAngle|between))\b/u;
export function display(type,lang){
  let result=type.replaceAll('Geometry.Measure.','').replaceAll('Geometry.','')
    .replace(/g\.length (\w+) (\w+)/g,'$1$2').replace(/g\.angle (\w+) (\w+) (\w+)/g,'∠$1$2$3')
    .replace(/g\.(?:unit|degrees) (\d+)/g,'$1').replace(/\bg\.line (\w+) (\w+)/g,'$1$2')
    .replace(/g\.parallel \((\w+)\) \((\w+)\)/g,'$1 ∥ $2')
    .replace(/\bTriangleArea (\w+) (\w+) (\w+)\b/g,'2 × $1 = $2 × $3')
    .replace(/\bDecomposes (\w+) (\w+) (\w+)\b/g,'$1 = $2 + $3').replaceAll('*',' × ');
  if(lang==='zh')result=result.replace(/\b[A-Za-z]+\b/g,w=>zhNames[w]||w);
  return result;
}
export function knownFacts(level,context) {
  const initial=readBinders(level.theorem), live=context?.();
  const available=Array.isArray(live)&&live.length?fromContext(live):initial;
  return {all:available,facts:available.filter(e=>relation.test(e.type) && !e.name.startsWith('_'))};
}
const methods={
  cite:['引用一个条件','Use a fact'],rewrite:['把相等的量代入','Substitute equals'],
  chain:['连接两个等式','Link two equalities'],calculate:['用选中的条件求数值','Calculate from selected facts'],
};
const numericWords=new Set(['TriangleArea','DiagonalArea','TrapeziumArea','Decomposes','RightSquare','Supplementary','AngleSum',
  'RectArea','Scaled','Diameter','InscribedArc','Boundary','UnitSquareCount','CircumferenceInPi','OnRightRay','InInterval','OrderedThree',
  'RulerReading','InRatio','EqualLengths','AngleMatch','RightDegrees','StraightDegrees','FullTurn','SegmentSum','Nat','Rat','Int','OrderedThree','OnRightRay','InInterval','inscribedArc','RectArea']);
function safeNumeric(type,vars){
  if(!/^[\p{L}\p{N}_₀-₉ ():∧¬+*\/<>=≤≥≠.\-]+$/u.test(type)||/[→∀]/u.test(type))return false;
  return [...type.matchAll(/[\p{L}_][\p{L}\p{N}_₀-₉]*/gu)].every(m=>vars.has(m[0])||numericWords.has(m[0]));
}
export function arithmeticFacts(inventory){
  const vars=new Map(inventory.all.filter(v=>quantities.has(v.type)).map(v=>[v.name,v.type]));
  return inventory.facts.filter(f=>safeNumeric(f.type,vars));
}
// The quantified subproof has fresh quantities and exactly the numerical evidence
// used in this step. Geometry is transferred into it only through checked equations.
export function proveNumeric(goal,inventory,chosen){
  const vars=new Map(inventory.all.filter(v=>quantities.has(v.type)).map(v=>[v.name,v.type]));
  const permitted=arithmeticFacts(inventory);
  const premises=chosen===undefined?permitted:chosen.map(name=>{
    const fact=permitted.find(f=>f.name===name);
    if(!fact)throw Error('fact');
    return fact;
  });
  if(!safeNumeric(goal,vars))throw Error('nonNumeric');
  if(chosen===undefined){
    // Unrestricted substitution should keep working if independent bricks move.
    // Lean consults its current context; no list of transient local proof names is baked in.
    const tokens=[goal,...permitted.map(f=>f.type)].join(' ').match(/[\p{L}_][\p{L}\p{N}_₀-₉]*/gu)||[];
    const definitions=[...new Set(tokens.filter(w=>numericWords.has(w)&&!quantities.has(w)))];
    const solve='first | rfl | omega | grind';
    const body=definitions.length?'(try simp only ['+definitions.join(', ')+'] at *) <;> ('+solve+')':solve;
    return '(show '+goal+' from by ('+body+'))';
  }
  const words=[goal,...premises.map(f=>f.type)].join(' ').match(/[\p{L}_][\p{L}\p{N}_₀-₉]*/gu)||[];
  const used=[...new Set(words.filter(w=>vars.has(w)))];
  const binders=used.map(v=>'('+v+' : '+vars.get(v)+')');
  const premisesAndGoal=premises.map(f=>'('+f.type+')').concat('('+goal+')').join(' → ');
  const signature=(binders.length?'∀ '+binders.join(' ')+', ':'')+premisesAndGoal;
  const defs=[...new Set(words.filter(w=>numericWords.has(w)&&!quantities.has(w)))];
  const ambient=[...new Set([...inventory.all,...inventory.facts].map(f=>f.name))]
    .filter(name=>ident.test(name)).reverse().map(name=>'(try clear '+name+')');
  const intro=used.length||premises.length?['intros']:[];
  const solve='first | rfl | omega | grind';
  const body=[...ambient,...intro,defs.length?'(simp only ['+defs.join(', ')+'] at * <;> ('+solve+'))':solve].join('; ');
  return '((show '+signature+' from by ('+body+')) '+[...used,...premises.map(f=>f.name)].join(' ')+')';
}
export function evidenceInference(s,inventory) {
  const byName=new Map(inventory.facts.map(f=>[f.name,f]));
  const fact=key=>{const f=byName.get(key);if(!f)throw Error('fact');return f;};
  const term=(f,reverse)=>reverse?'('+f.name+').symm':f.name;
  if(s.method==='cite')return 'exact '+term(fact(s.first),s.reverse===true);
  if(s.method==='rewrite')return 'rw ['+(s.reverse?'← ':'')+fact(s.first).name+']';
  if(s.method==='chain'){
    const a=fact(s.first),b=fact(s.second);
    return '(have geo_eq_'+a.name+'_'+b.name+' := ('+term(a,s.reverse)+').trans '+term(b,s.reverse2)+
      '; try (first | exact geo_eq_'+a.name+'_'+b.name+' | exact geo_eq_'+a.name+'_'+b.name+'.symm))';
  }
  if(s.method!=='calculate')throw Error('method');
  const vars=new Map(inventory.all.filter(v=>quantities.has(v.type)).map(v=>[v.name,v.type]));
  if(!vars.has(s.quantity)||!Array.isArray(s.facts)||!s.facts.length||s.facts.length>12)throw Error('fact');
  if(!/^-?(0|[1-9]\d{0,6})(\.\d{1,5})?$/.test(s.answer||''))throw Error('answer');
  if(vars.get(s.quantity)==='Nat'&&!/^\d+$/.test(s.answer))throw Error('answer');
  if(vars.get(s.quantity)==='Int'&&!/^-?\d+$/.test(s.answer))throw Error('answer');
  const premises=s.facts.map(name=>fact(name));
  if(premises.some(p=>!safeNumeric(p.type,vars)))throw Error('nonNumeric');
  const goal=s.quantity+' = '+s.answer, name='geo_value_'+s.quantity;
  return '(have '+name+' : '+goal+' := '+proveNumeric(goal,inventory,s.facts)+'; try exact '+name+')';
}
function makeFactEditor(level,lang,{doc,value,onChange,placed,context}) {
  const zh=lang==='zh',word=p=>p[zh?0:1];
  const form=doc.createElement('div');form.className='geometry-choice';
  const s=readChoice(value);let last=value||'';
  function render(announce=false){
    const inv=knownFacts(level,context);
    form.replaceChildren();
    function select(key,label,options) {
      const wrap=doc.createElement('label');wrap.textContent=label;
      const field=doc.createElement('select');field.dataset.field=key;field.setAttribute('aria-label',label);
      for(const [id,text] of [['',zh?'请选择':'Choose…'],...options]){
        const o=doc.createElement('option');o.value=id;o.textContent=text;field.append(o);
      }
      field.value=s[key]||'';field.addEventListener('change',()=>{
        s[key]=field.value;if(key==='method'){delete s.first;delete s.second;s.facts=[];s.reverse=false;s.reverse2=false;}
        render(true);form.querySelector('[data-field="'+key+'"]')?.focus();
      });wrap.append(field);form.append(wrap);
    }
    function checkbox(label,checked,callback) {
      const wrap=doc.createElement('label'),field=doc.createElement('input');field.type='checkbox';field.checked=checked;
      field.addEventListener('change',()=>{callback(field.checked);publish(true);});
      wrap.append(field,doc.createTextNode(' '+label));form.append(wrap);
    }
    const named=inv.facts.map(f=>[f.name,display(f.type,lang)]);
    const vars=new Map(inv.all.filter(x=>quantities.has(x.type)).map(x=>[x.name,x.type]));
    const usable=inv.facts.filter(f=>safeNumeric(f.type,vars));
    select('method',zh?'用什么方法？':'Method',Object.entries(methods).filter(([k])=>k!=='calculate'||(vars.size&&usable.length)).map(([k,n])=>[k,word(n)]));
    if(s.method==='calculate'){
      select('quantity',zh?'求哪个量？':'Quantity',[...vars.keys()].map(x=>[x,display(x,lang)]));
      const wrap=doc.createElement('label'),input=doc.createElement('input');wrap.textContent=zh?'我算出的数':'My value';input.type='text';input.inputMode='decimal';input.value=s.answer||'';input.dataset.field='answer';input.maxLength=15;
      input.addEventListener('input',()=>{s.answer=input.value;publish(true);});wrap.append(input);form.append(wrap);
      const prompt=doc.createElement('strong');prompt.textContent=zh?'根据哪些条件？':'Which facts support it?';form.append(prompt);
      for(const f of usable)checkbox(display(f.type,lang),s.facts?.includes(f.name)||false,yes=>{
        s.facts=(s.facts||[]).filter(k=>k!==f.name);if(yes)s.facts.push(f.name);
      });
    } else if(s.method){
      select('first',s.method==='chain'?(zh?'第一个等式':'First equality'):(zh?'选一个条件':'Choose a fact'),named);
      checkbox(zh?'交换等式两边':'Reverse the equality',Boolean(s.reverse),v=>s.reverse=v);
      if(s.method==='chain'){
        select('second',zh?'第二个等式':'Second equality',named);
        checkbox(zh?'交换第二个等式两边':'Reverse the second equality',Boolean(s.reverse2),v=>s.reverse2=v);
      }
    }
    const commit=doc.createElement('button');commit.type='button';commit.textContent=zh?'修改这一步':'Update step';
    if(placed)form.append(commit);
    function publish(active){
      let code='';try{code=encodeChoice(s,evidenceInference(s,inv));}catch{ /* Unfilled slots */ }
      if(placed){commit.disabled=!code||code===last;commit.onclick=()=>{if(code){last=code;onChange(code,true);}};}
      else if(active&&last!==code){last=code;onChange(code,true);}
    }
    publish(announce);
  }
  render();return form;
}
export function factBlocks(level,lang){
  const zh=lang==='zh';
  return [
    {id:'geometry-evidence',moreTools:true,code:'{arg} /- evidence -/',label:zh?'加入这一步推理':'Add this reasoning step',geometryEditor:p=>makeFactEditor(level,lang,p)},
    {id:'geometry-split',code:'apply And.intro',label:zh?'分别证明两个结论':'Prove the two parts separately'},
    {id:'geometry-finish',code:/\brules\s*:\s*(?:Geometry\.)?Rules g\b/u.test(level.theorem)?'first | assumption | (symm; assumption) | ((repeat\' apply And.intro) <;> first | assumption | (simp only [rules.lineReverse,rules.parallelComm] at * <;> assumption))':'first | assumption | (symm; assumption) | ((repeat\' apply And.intro) <;> first | assumption | (symm; assumption))',label:zh?'用已有结论完成目标':'Finish with established facts'},
    {id:'geometry-assume',moreTools:true,code:'intro',label:zh?'暂时假设前提成立':'Suppose the premise holds'},
    {id:'geometry-conflict',moreTools:true,code:'contradiction',label:zh?'两个条件矛盾，结束反证':'Finish from contradictory facts'},
    ...(level.theorem.includes('↔')?[{id:'geometry-linkIff',code:'exact Iff.trans (by assumption) (by assumption)',label:zh?'连接两个双向结论':'Link two equivalences'}]:[]),
    {id:'geometry-algebraFinish',moreTools:true,code:'first | assumption | (symm; assumption) | (simp only [TriangleArea, TrapeziumArea, DiagonalArea, Decomposes, RectArea, Scaled, Nat.add_comm, Nat.mul_comm, Rat.add_comm, Rat.mul_comm, Lean.Grind.CommRing.mul_comm] at * <;> first | assumption | (symm; assumption))',
      label:zh?'交换加数或因数，整理已证等式':'Reorder sums or products in an established equality'},
    {id:'geometry-compute',moreTools:true,code:'decide',label:zh?'核对算式':'Check the numerical equality'}
  ];
}
