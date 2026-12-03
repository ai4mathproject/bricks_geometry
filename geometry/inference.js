// Each inference elaborates into ordinary Lean. The scene controls the names that can
// be picked; it never supplies a verdict about which figure matches which other one.
import {angleKey,sideKey,objectsFor,permutations} from './scenes.js';

const zip=(a,b)=>[...a].map((x,i)=>[x,b[i]]);
const cycle=s=>s.slice(1)+s[0];
const reverse=s=>[...s].reverse().join('');
const normal='rules.lengthReverse, rules.angleReverse, rules.lineReverse, rules.parallelComm, rules.oppositeComm';
const simplify='simp only ['+normal+'] at *';
// Two independently marked equal measures may share an endpoint in an equality chain.
const immediate='first | assumption | rfl | (symm; assumption) | exact Eq.trans (by assumption) (Eq.symm (by assumption))';
function sourcePoint(scene,p) {return scene.names?.[p]??p;}
function app(scene,op,chars) {return 'g.'+op+' '+[...chars].map(p=>sourcePoint(scene,p)).join(' ');}
function triangleType(scene,left,right){
  // Map entire point identifiers rather than individual characters of their Lean spelling.
  const tuple=t=>'⟨'+[...t].map(x=>sourcePoint(scene,x)).join(',')+'⟩';
  return 'Congruent g '+tuple(left)+' '+tuple(right);
}
function scalar(scene,kind,object){return app(scene,kind==='side'?'length':'angle',object);}
function eq(scene,kind,a,b){return scalar(scene,kind,a)+' = '+scalar(scene,kind,b);}
function linePair(scene,a,b){return 'g.parallel ('+app(scene,'line',a)+') ('+app(scene,'line',b)+')';}
function known(scene,extras=''){
  let derived='';
  if(scene.convex){const q=scene.convex;derived='have geoAC := '+q+'.acDistinct; have geoBD := '+q+'.bdDistinct; have geoACs := '+q+'.acrossAC; have geoBDs := '+q+'.acrossBD; ';}
  if(scene.ends)derived+='have geoEnds := rules.endpoints '+scene.ends+'; have geoStart := geoEnds.1; have geoEnd := geoEnds.2; ';
  return '(by '+derived+extras+'first | '+immediate+' | ('+simplify+' <;> first | '+immediate+' | (apply Ne.symm; assumption)))';
}
// Orient an undirected measurement using a proved symmetry law. A path through
// equal readings is compiled to explicit Lean transitivity, including at zero steps.
function orientation(term) {
  const value=term.trim(),match=/^g\.(length|angle) ([\p{L}\p{N}_ ]+)$/u.exec(value);
  if(!match)return {value};
  const pts=match[2].trim().split(/\s+/);
  if(pts[0]<=pts.at(-1))return {value};
  return {value:'g.'+match[1]+' '+[...pts].reverse().join(' '),
    proof:'(rules.'+match[1]+'Reverse '+pts.join(' ')+')'};
}
const inverse=p=>p?'('+p+').symm':null;
function joinEqualities(parts){
  return parts.filter(Boolean).reduce((p,q)=>p?'('+p+').trans ('+q+')':q,null);
}
function givenEquality(scene,type){
  const sides=type.split(/\s*=\s*/);if(sides.length!==2)return null;
  const [from,to]=sides.map(orientation),edges=new Map();
  function link(a,b,proof){if(!edges.has(a))edges.set(a,[]);edges.get(a).push({b,proof});}
  for(const {name,type:given} of scene.givens||[]){
    let eq=given.split(/\s*=\s*/),proof=name;
    if(given.startsWith('Bisects g ')){
      const [a,o,b,x]=given.slice(10).trim().split(/\s+/);
      eq=['g.angle '+[a,o,x].join(' '),'g.angle '+[x,o,b].join(' ')];
      proof='(show '+eq.join(' = ')+' from '+name+')';
    }
    if(eq.length!==2)continue;
    const [a,b]=eq.map(orientation),direct=joinEqualities([inverse(a.proof),proof,b.proof]);
    link(a.value,b.value,direct);link(b.value,a.value,inverse(direct));
  }
  const queue=[{b:from.value,proof:from.proof}],visited=new Set([from.value]);
  for(let i=0;i<queue.length;i++){
    const node=queue[i];
    if(node.b===to.value)return joinEqualities([node.proof,inverse(to.proof)])||'rfl';
    for(const next of edges.get(node.b)||[])if(!visited.has(next.b)){
      visited.add(next.b);queue.push({b:next.b,proof:joinEqualities([node.proof,next.proof])});
    }
  }
  return null;
}
function valueProof(scene,type){
  return '(show '+type+' from '+(givenEquality(scene,type)||known(scene))+')';
}
function orientedProof(term){return '(by simpa only ['+normal+'] using ('+term+'))';}
function useOrRecord(name,type,term){
  return '(have '+name+' : '+type+' := '+term+'; try (first | exact '+name+' | exact Eq.symm '+name+
    ' | simpa only ['+normal+'] using '+name+' | simpa only ['+normal+'] using Eq.symm '+name+'))';
}
function equalityName(kind,a,b){
  const key=kind==='side'?sideKey:angleKey;
  return 'geo_'+kind+'_'+[key(a),key(b)].sort().join('_');
}
function requirePick(options,value){if(!options.includes(value))throw Error('selection');}
function alternateEnds(a,b) {
  const u=a[1],v=b[1];
  const arm=(angle,other)=>angle[0]===other?angle[2]:angle[2]===other?angle[0]:null;
  const p=arm(a,v),q=arm(b,u);
  if(!p||!q||p===q||u===v)throw Error('transversal');
  return {p,u,v,q};
}
function alternateRule(scene,{p,u,v,q}){
  const n=x=>sourcePoint(scene,x);
  return '(rules.alternate (u := '+n(u)+') (v := '+n(v)+') (p := '+n(p)+') (q := '+n(q)+') '+
    known(scene)+' '+known(scene)+')';
}
function variants(left,right) {
  const variants=[];
  for(const swap of [false,true]){
    const a=swap?right:left,b=swap?left:right;
    for(const flip of [false,true]){
      let l=flip?reverse(a):a,r=flip?reverse(b):b;
      for(let i=0;i<3;i++){
        const rotations=i;
        variants.push({left:l,right:r,apply:h=>{
          let t=swap?'Congruent.symm ('+h+')':h;
          if(flip)t='Congruent.reverse rules ('+t+')';
          for(let j=0;j<rotations;j++)t='Congruent.rotate rules ('+t+')';
          return t;
        }});
        l=cycle(l);r=cycle(r);
      }
    }
  }
  return variants;
}
function canonical(left,right){return variants(left,right).sort((a,b)=>(a.left+a.right).localeCompare(b.left+b.right))[0];}
function correspondence(scene,s,objects) {
  requirePick(objects.triangles,s.left);requirePick(objects.triangles,s.right);
  requirePick(permutations(s.right),s.match);
  return {l:s.left,r:s.match};
}
function proper(scene,target) {
  const want=[...target].map(p=>sourcePoint(scene,p)).join(',');
  for(const {name,type} of scene.givens||[]){
    const m=/^Proper g ⟨([^⟩]+)⟩$/.exec(type);if(!m)continue;
    const vertices=m[1].split(',').map(p=>p.trim());
    for(const flip of [false,true]){
      let [a,b,c]=vertices,proof=name;
      if(flip){[a,b]=[b,a];proof='(properSwap '+proof+')';}
      for(let i=0;i<3;i++){
        if([a,b,c].join(',')===want)return proof;
        [a,b,c]=[b,c,a];proof='(properCycle '+proof+')';
      }
    }
  }
  const vars=scene.convex?['geo1','geo2','geo3','geo4']:['proper₁','proper₂','_proper₁','_proper₂'];
  const extra=scene.convex?'have pairAC := rules.diagonalTriangles '+scene.convex+'; have geo1 := pairAC.1; have geo2 := pairAC.2; '+
    'have geo3 := rules.properAcross '+scene.convex+'.bdDistinct '+scene.convex+'.acrossBD; '+
    'have geo4 := rules.properAcross '+scene.convex+'.bdDistinct (rules.oppositeSwap '+scene.convex+'.acrossBD); ':'';
  const terms=vars.flatMap(v=>[v,'properCycle '+v,'properCycle (properCycle '+v+')','properSwap '+v,'properCycle (properSwap '+v+')','properCycle (properCycle (properSwap '+v+'))']);
  return '(by '+extra+' first '+terms.map(v=>'| exact '+v).join(' ')+')';
}
export function establishedCongruence(scene,l,r){
  const candidates=variants(l,r);
  const attempts=candidates.map(v=>{
    const source='(show '+triangleType(scene,v.left,v.right)+' from by assumption)';
    return '| exact '+variants(v.left,v.right).find(k=>k.left===l&&k.right===r).apply(source);
  });
  return '(show '+triangleType(scene,l,r)+' from by first | assumption '+attempts.join(' ')+')';
}
function criterion(scene,s,l,r) {
  const methods=['SAS','SSS','ASA','AAS','RHS'];requirePick(methods,s.rule);
  // Place the chosen included angle in the middle for SAS; place the selected
  // side first for ASA/AAS, and the right vertex first for RHS.
  let order=[0,1,2];
  if(s.rule==='SAS'||s.rule==='RHS'){
    requirePick([...l],s.pivot);
    const p=l.indexOf(s.pivot),a=(p+1)%3,b=(p+2)%3;
    order=s.rule==='SAS'?[a,p,b]:[p,a,b];
    if(s.rule==='RHS'){
      requirePick([l[p]+l[a],l[p]+l[b]].map(sideKey),s.leg);
      if(!s.leg.includes(l[a]))order=[p,b,a];
    }
  } else if(s.rule==='ASA'||s.rule==='AAS'){
    const sides=[l[0]+l[1],l[1]+l[2],l[2]+l[0]].map(sideKey);
    requirePick(sides,s.side);
    const a=l.indexOf(s.side[0]),b=l.indexOf(s.side[1]),c=3-a-b;
    order=[a,b,c];
    if(s.rule==='AAS'){
      requirePick([...s.side],s.pivot);
      if(s.pivot===s.side[1])order=[b,a,c];
    }
  }
  const a=order.map(i=>l[i]).join(''),d=order.map(i=>r[i]).join('');
  const [A,B,C]=a,[D,E,F]=d;
  const names=zip('abcdef',a+d).map(([key,p])=>'('+key+' := '+sourcePoint(scene,p)+')').join(' ');
  const side=(x,y)=>({type:eq(scene,'side',x,y),display:x+' = '+y});
  const angle=(x,y)=>({type:eq(scene,'angle',x,y),display:'∠'+x+' = ∠'+y});
  const atA=angle(B+A+C,E+D+F),atB=angle(A+B+C,D+E+F),atC=angle(A+C+B,D+F+E);
  const ab=side(A+B,D+E),bc=side(B+C,E+F),ca=side(C+A,F+D);
  const obligations={SSS:[ab,bc,ca],SAS:[ab,atB,bc],ASA:[atA,ab,atB],AAS:[atA,atC,ab],RHS:[
    {type:scalar(scene,'angle',B+A+C)+' = g.degrees 90',display:'∠'+B+A+C+' = 90°'},
    {type:scalar(scene,'angle',E+D+F)+' = g.degrees 90',display:'∠'+E+D+F+' = 90°'},bc,ab]}[s.rule];
  const nondeg=['ASA','AAS'].includes(s.rule)?' '+proper(scene,a)+' '+proper(scene,d):'';
  return {left:a,right:d,obligations,term:'rules.'+s.rule.toLowerCase()+' '+names+nondeg};
}
function congruence(scene,s,objects) {
  const {l,r}=correspondence(scene,s,objects),c=criterion(scene,s,l,r);
  requirePick(['open','use'],s.mode);
  const form=triangleType(scene,c.left,c.right);
  const name='geo_congr_'+canonical(l,r).left+'_'+canonical(l,r).right;
  const knownType=c.obligations.map(o=>o.type).concat(form).join(' → ');
  const proof='geoCriterion '+c.obligations.map(o=>s.mode==='open'?'?_':valueProof(scene,o.type)).join(' ');
  const variantsOfRule=variants(c.left,c.right);
  const statement=canonical(c.left,c.right);
  const ct=triangleType(scene,statement.left,statement.right);
  const base='have geoCriterion : '+knownType+' := '+c.term+'; ';
  let operation;
  if(s.mode==='open'){
    const direct=variantsOfRule.map(v=>'| refine '+v.apply(proof)).join(' ');
    operation='first '+direct+' | focus (have '+name+' : '+ct+' := ?_; rotate_left; refine '+statement.apply(proof)+')';
  } else {
    const record='have '+name+' : '+ct+' := '+statement.apply(proof);
    operation=record+'; try (first '+variants(statement.left,statement.right).map(v=>'| exact '+v.apply(name)).join(' ')+')';
  }
  return {code:'('+base+operation+')',preview:c.obligations.map(o=>o.display),figures:[l,r]};
}
function equality(scene,s,objects){
  const kind=s.kind,options=kind==='side'?objects.segments:objects.angles;
  requirePick(options,s.a);requirePick(options,s.b);
  const type=eq(scene,kind,s.a,s.b),name=equalityName(kind,s.a,s.b);
  let proof;
  if(s.why==='given')proof=valueProof(scene,type);
  else if(s.why==='common')proof='(by simp only ['+normal+'])';
  else if(s.why==='measure'){
    if(!/^(0|[1-9]\d{0,4})(\.\d{1,4})?$/.test(s.number))throw Error('number');
    const scalarValue='g.'+(kind==='side'?'unit':'degrees')+' '+s.number;
    const a=valueProof(scene,scalar(scene,kind,s.a)+' = '+scalarValue);
    const b=valueProof(scene,scalar(scene,kind,s.b)+' = '+scalarValue);
    proof='('+a+'.trans '+b+'.symm)';
  } else if(s.why==='alternate'&&kind==='angle'){
    const ends=alternateEnds(s.a,s.b);
    const {p,u,v,q}=ends;
    proof=orientedProof(alternateRule(scene,ends)+'.mp '+valueProof(scene,linePair(scene,u+p,v+q)));
  } else if(s.why==='correspond'){
    const {l,r}=correspondence(scene,s,objects);
    const retrieve=establishedCongruence(scene,l,r);
    const pairs=kind==='side'?[l[0]+l[1],l.slice(1),l[2]+l[0]].map(sideKey):
      [l[1]+l[0]+l[2],l,l[0]+l[2]+l[1]].map(angleKey);
    const i=pairs.indexOf(s.a);
    if(i<0)throw Error('firstPart');
    const part=(kind==='side'?['firstSide','secondSide','thirdSide']:['firstAngle','middleAngle','lastAngle'])[i];
    proof=orientedProof('('+retrieve+').'+part);
  } else throw Error('reason');
  const symbol=kind==='side'?'':'∠';
  return {code:useOrRecord(name,type,proof),preview:[symbol+s.a+' = '+symbol+s.b],figures:[s.a,s.b]};
}
function parallel(scene,s,objects){
  for(const key of ['a','b','cut'])requirePick(objects.segments,s[key]);
  const [u]=[...s.cut].filter(p=>s.a.includes(p)),[v]=[...s.cut].filter(p=>s.b.includes(p));
  if(!u||!v||u===v||s.a===s.cut||s.b===s.cut)throw Error('transversal');
  const p=s.a.replace(u,''),q=s.b.replace(v,'');
  if(p===q)throw Error('transversal');
  const rule=alternateRule(scene,{p,u,v,q}),needed=eq(scene,'angle',p+u+v,q+v+u);
  const type=linePair(scene,s.a,s.b),name='geo_parallel_'+[s.a,s.b].sort().join('_');
  const proof=orientedProof(rule+'.mpr '+valueProof(scene,needed));
  return {code:useOrRecord(name,type,proof),preview:['∠'+p+u+v+' = ∠'+q+v+u,s.a+' ∥ '+s.b],figures:[s.a,s.b,s.cut]};
}
export function geometryInference(scene,s){
  const objects=objectsFor(scene);
  if(s.kind==='collinear'&&scene.incidence){
    const pts=[s.p,s.q,s.r];pts.forEach(p=>requirePick([...scene.points],p));requirePick(scene.lines,s.line);
    if(new Set(pts).size!==3)throw Error('distinct');
    const triple=pts.map(p=>sourcePoint(scene,p)),line=s.line;
    const has=triple.map(p=>'(by assumption : g.onLine '+p+' '+line+')');
    const type='Collinear g '+triple.join(' '),name='geo_collinear_'+pts.join('');
    const finish=variantsForCollinear(name);
    return {code:'(have '+name+' : '+type+' := ⟨'+[line,...has].join(',')+'⟩; try (first '+finish+'))',
      figures:pts, preview:[pts.join(', ')+' ∈ '+line]};
  }
  if(s.kind==='mismatch'){
    const {l,r}=correspondence(scene,s,objects),a=sideKey(s.a),b=sideKey(s.b);
    requirePick(objects.segments,a);requirePick(objects.segments,b);
    const sides=[l[0]+l[1],l[1]+l[2],l[2]+l[0]].map(sideKey);
    const i=sides.indexOf(a);if(i<0)throw Error('firstPart');
    if(![s.firstNumber,s.secondNumber].every(v=>/^(0|[1-9]\d{0,4})(\.\d{1,4})?$/.test(v)))throw Error('number');
    const type=triangleType(scene,l,r),eqType=eq(scene,'side',a,b);
    const first=valueProof(scene,app(scene,'length',a)+' = g.unit '+s.firstNumber);
    const second=valueProof(scene,app(scene,'length',b)+' = g.unit '+s.secondNumber);
    const different='(by grind : ('+s.firstNumber+' : Rat) ≠ '+s.secondNumber+')';
    const part=['firstSide','secondSide','thirdSide'][i];
    const projection='(show '+eqType+' from '+orientedProof('matched.'+part)+')';
    const name='geo_different_'+l+'_'+r;
    const proof='(fun matched => '+different+' (rules.equalUnits ('+first+'.symm.trans ('+projection+'.trans '+second+'))))';
    return {code:'(have '+name+' : ¬ '+type+' := '+proof+'; try exact '+name+')',preview:[a+' ≠ '+b],figures:[l,r]};
  }
  if(s.kind==='triangles')return congruence(scene,s,objects);
  if(s.kind==='side'||s.kind==='angle'){
    const canonicalName=s.kind==='side'?sideKey:angleKey;
    return equality(scene,{...s,a:canonicalName(s.a||''),b:canonicalName(s.b||'')},objects);
  }
  if(s.kind==='parallel' && scene.parallels)return parallel(scene,s,objects);
  if(s.kind==='area'&&scene.area){
    requirePick(objects.triangles,s.left);requirePick(objects.triangles,s.right);requirePick(objects.segments,s.base);
    if(![...s.base].every(p=>s.left.includes(p)&&s.right.includes(p))) throw Error('base');
    const [a,b]=s.base,x=[...s.left].find(p=>!s.base.includes(p)),y=[...s.right].find(p=>!s.base.includes(p));
    requirePick([...(scene.rail==='rail'?['rail']:[]),...objects.segments],s.track);
    const n=p=>sourcePoint(scene,p),quotedRail=s.track==='rail'?'rail':'('+app(scene,'line',s.track)+')';
    const d=valueProof(scene,n(a)+' ≠ '+n(b));
    const par=valueProof(scene,'g.parallel ('+app(scene,'line',s.base)+') '+quotedRail);
    const on=p=>valueProof(scene,'g.onLine '+n(p)+' '+quotedRail);
    const expression=p=>'g.area ⟨'+[n(a),n(b),n(p)].join(',')+'⟩';
    const type=expression(x)+' = '+expression(y);
    const term='(rules.sameBaseOnRail '+d+' '+par+' '+on(x)+' '+on(y)+')';
    const name='geo_area_'+[s.left,s.right].sort().join('_');
    return {code:useOrRecord(name,type,term),preview:['S(△'+s.left+') = S(△'+s.right+')'],figures:[s.left,s.right]};
  }
  throw Error('selection');
}

function variantsForCollinear(h){
  const bases=[h,'Collinear.swap ('+h+')'];
  return bases.flatMap(v=>[v,'Collinear.cycle ('+v+')','Collinear.cycle (Collinear.cycle ('+v+'))']).map(s=>'| exact '+s).join(' ');
}
