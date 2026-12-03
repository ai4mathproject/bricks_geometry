import {knownSimilarity} from './similarity.js';
import {role} from './numbers.js';
import {readBinders,knownFacts,proveNumeric} from '../facts.js';

const point=(key,z,e)=>role(key,'point',z,e),line=(key,z,e)=>role(key,'line',z,e);
const side=(key,z,e)=>role(key,'side',z,e),tri=(key,z,e)=>role(key,'triangle',z,e);
const angle=(key,z,e)=>role(key,'corner',z,e),qty=(key,z,e)=>role(key,'number length angle area',z,e);
const circle=(key,z,e)=>role(key,'circle',z,e);
const shape=role('shape','quad','四边形','Quadrilateral');
const pt=point('x','所研究的点','Point under consideration');
const base=side('edge','选一条边','Choose a side');
const face=tri('face','选一个三角形','Choose a triangle');
const opening=angle('corner','选一个角','Choose an angle');
const norm='rules.lineReverse,rules.angleReverse,rules.lengthReverse,rules.parallelComm,rules.oppositeComm,rules.areaReverse,rules.areaCycle,rules.areaSwapTail';
const simple='first | assumption | rfl | (symm; assumption) | exact Eq.trans (by assumption) (Eq.symm (by assumption)) | exact Eq.trans (Eq.symm (by assumption)) (by assumption) | exact Eq.trans (by assumption) (by assumption)';
const p=o=>'('+o.lean+')';
function vertices(o){return o.vertices??o.lean.split(' ');}
const trip=(...v)=>'⟨'+v.join(',')+'⟩';
const pair=(x,y)=>'(g.line '+x+' '+y+')';
const dist=(x,y)=>'g.length '+x+' '+y;
const unit=x=>'g.unit ('+x+')';
function slots(args){return Object.entries(args).map(([key,v])=>'('+key+' := '+v+')').join(' ');}
function ink(objects,env){return objects.map(o=>o.label[env.lang==='en'?1:0]).join(' · ');}
function record(claim,proof,objects,env){return {claim,proof,preview:ink(objects,env)};}
const rational=n=>'('+n+' : Rat)';

function seeds(env){
  const entries=readBinders(env.level.theorem);
  const prep=[];
  for(const {name,type} of entries){
    if(type.includes('∧')&&!type.includes('→')&&!type.includes('∀'))prep.push('have objL_'+name+' := '+name+'.1','have objR_'+name+' := '+name+'.2');
    if(type.startsWith('TangentAt '))prep.push('have tangentRight_'+name+' := '+name+'.rightAngle','have tangentRadius_'+name+' := '+name+'.onCircle');
    if(type.startsWith('Parallelogram '))prep.push('have objQ := '+name+'.1','have objP := '+name+'.2.1','have objOther := '+name+'.2.2');
    if(type.startsWith('Rhombus '))prep.push('have objQ := '+name+'.toStrictlyConvex','have objSide₁ := '+name+'.firstEq','have objSide₂ := '+name+'.secondEq','have objSide₃ := '+name+'.thirdEq');
  }
  const r=entries.find(v=>v.name==='rules');
  if(r){
    const convex=entries.find(v=>/^(?:Geometry\.)?StrictlyConvex\b/.test(v.type))?.name;
    const q=convex??(prep.some(s=>s.startsWith('have objQ'))?'objQ':null);
    if(q){
      prep.push('have objB := (rules.endpoints '+q+'.bdDistinct).1','have objD := (rules.endpoints '+q+'.bdDistinct).2');
      for(const field of ['abDistinct','bcDistinct','cdDistinct','daDistinct','acDistinct','bdDistinct','acrossAC','acrossBD'])prep.push('have obj_'+field+' := '+q+'.'+field);
      prep.push('have objT0 := rules.properAcross '+q+'.acDistinct '+q+'.acrossAC','have objT1 := rules.properAcross '+q+'.acDistinct (rules.oppositeSwap '+q+'.acrossAC)',
        'have objT2 := rules.properAcross '+q+'.bdDistinct '+q+'.acrossBD','have objT3 := rules.properAcross '+q+'.bdDistinct (rules.oppositeSwap '+q+'.acrossBD)');
    }
    for(const f of entries.filter(v=>v.type.includes('≠')&&!v.type.includes('→'))){
      const names=f.type.split('≠').map(x=>x.trim());
      if(names.length===2&&names.every(n=>entries.some(v=>v.name===n && ['P','Point'].includes(v.type))))
        prep.push('have objFirst_'+f.name+' := (rules.endpoints '+f.name+').1','have objLast_'+f.name+' := (rules.endpoints '+f.name+').2');
    }
  }
  return {prep:prep.join('; '),hasRules:Boolean(r)};
}
function tactics(env,extra=''){
  const {prep,hasRules}=seeds(env);
  const alternatives=[simple,"((repeat' apply And.intro) <;> assumption)",'exact And.intro (by assumption) (by assumption)','exact Ne.symm (by assumption)'];
  if(hasRules)alternatives.push('exact IsMidpoint.symm rules (by assumption)','exact properSwap (by assumption)','exact properCycle (by assumption)',
    'exact properCycle (properSwap (by assumption))','exact properCycle (properCycle (by assumption))','exact properSwap (properCycle (by assumption))',
    '(simp only ['+norm+'] at * <;> '+simple+')');
  if(extra)alternatives.push(extra);
  return {prep:prep?prep+'; ':'',solve:'first '+alternatives.map(t=>'| '+t).join(' ')};
}
function fact(type,env,extra=''){
  const {prep,solve}=tactics(env,extra);return '(show '+type+' from by ('+prep+solve+'))';
}
function applyLaw(term,names,env,extra=''){
  const {prep,solve}=tactics(env,extra);
  return '(by ('+prep+'apply '+term+' '+slots(names)+' <;> ('+solve+')))';
}
function law(id,zh,en,noteZh,noteEn,roles,build,options={}){
  return {id,label:[zh,en],note:[noteZh,noteEn],roles,build,...options};
}
function arithmetic(env,type){return proveNumeric(type,knownFacts(env.level,env.context),env.evidence);}
function measuredSide(v){if(v.magnitude===null||v.magnitude===undefined)throw Error('reading');return v.magnitude;}
function angleRays(o){const [a,b,c]=vertices(o);return {a,o:b,b:c};}
const feet=[opening,pt,point('f','第一条边上的垂足','Foot on the first side'),point('k','第二条边上的垂足','Foot on the other side')];
const radiusSlots=[circle('circle','选一个圆','Circle'),pt,role('radius','side','用作半径的线段','Segment used as radius')];

export const shapeRules=[
  law('differentPoints','用点与直线的位置区分两点','Distinguish points by incidence','如果一个点在直线上，另一个点在线外，它们一定不同。','A point on a line is distinct from a point off it.',[
    point('on','线上的点','Point on the line'),point('off','线外的点','Point off the line'),line('line','直线','Line')],
    (x,e)=>record(p(x.on)+' ≠ '+p(x.off),applyLaw('distinctOfOnOff',{g:'g',p:p(x.on),q:p(x.off),l:p(x.line)},e),[x.on,x.off,x.line],e)),
  law('noSecond','两个不同点确定唯一的直线','Two points determine a unique line','假如两条直线还有第二个交点，就有两条直线经过同一对不同的点。','A second intersection would put both lines through the same two distinct points.',[
    point('a','已有的交点','Known intersection'),point('x','另一个点','Candidate second point'),line('l','第一条直线','First line'),line('m','第二条直线','Other line')],
    (x,e)=>record('¬ (g.onLine '+p(x.x)+' '+p(x.l)+' ∧ g.onLine '+p(x.x)+' '+p(x.m)+')',
      applyLaw('rules.noSecondMeeting',{a:p(x.a),x:p(x.x),l:p(x.l),m:p(x.m)},e),[x.a,x.x,x.l,x.m],e)),
  law('readProtractor','从零刻度的一侧读角','Read the scale that starts at zero','中心对准顶点，一条边对准零，沿同一圈读另一条边。','Centre the scale on the vertex and read from the zero on the starting arm.',[
    opening,point('centre','量角器的中心对准谁？','Which vertex is at the centre?'),role('out','angle','要量的角的度数','Measure to find'),role('tick','number','另一条边所指的读数','Reading on the chosen scale')],
    (x,e)=>{const [a,b,c]=vertices(x.corner);
      const aligned=fact('reading.measures '+[a,b,c,p(x.out)].join(' '),e);
      const centre=fact(p(x.centre)+' = '+b,e);
      return record(p(x.out)+'='+p(x.tick),'(ProtractorReading.read (vertex:='+p(x.centre)+') ('+centre+'.symm ▸ '+aligned+') '+fact('reading.tick='+p(x.tick),e)+')',[x.corner,x.centre,x.tick],e);}),
  law('parallelUnique','过线外一点的平行线唯一','Unique parallel through an outside point','两条候选线须经过同一点，且平行于同一条直线。','Both candidates must go through the same point and be parallel to the same line.',[
    pt,line('base','原直线','Original line'),line('a','一条候选线','One candidate'),line('b','另一条候选线','Other candidate')],
    (x,e)=>record(p(x.a)+'='+p(x.b),applyLaw('rules.parallelThrough',{p:p(x.x),l:p(x.base),x:p(x.a),y:p(x.b)},e),[x.a,x.b,x.x,x.base],e)),
  law('radiusLength','圆周上的点到圆心等距','Use the definition of a circle','认准圆心和圆周上的点，再与画圆时的半径比较。','Locate the centre and a point on the circle, then match the compass radius.',radiusSlots,
    (x,e)=>{const [a,b]=vertices(x.radius),c=p(x.circle),r=dist(a,b);
      const claim=dist(c+'.centre',p(x.x))+'='+r;
      const on=fact('OnCircle g '+c+' '+p(x.x),e),radius=fact(c+'.radius = '+r,e);
      return record(claim,'((show '+dist(c+'.centre',p(x.x))+'='+c+'.radius from '+on+').trans '+radius+')',[x.circle,x.x,x.radius],e);}),
  ...['axisLengths','axisLocus'].map(id=>law(id,id==='axisLengths'?'中垂线上的点到两端等距':'中垂线轨迹的两个方向',id==='axisLengths'?'Distances on a perpendicular bisector':'The perpendicular-bisector locus',
    '比较选中点到这条线段两端的距离。','Compare the distances to the two endpoints of the selected segment.',[base,pt],(x,e)=>{
      const [a,b]=vertices(x.edge),at=p(x.x),on='g.onLine '+at+' (g.bisector '+a+' '+b+')',equal=dist(at,a)+'='+dist(at,b);
      const rule='(rules.bisectorLocus (x := '+at+') '+fact(a+' ≠ '+b,e)+')';
      return record(id==='axisLocus'?on+' ↔ '+equal:equal,id==='axisLocus'?rule:rule+'.mp '+fact(on,e),[x.x,x.edge],e);
    })),
  ...['feetOnBisector','footLocus'].map(id=>law(id,id==='feetOnBisector'?'角平分线上的点到两边等距':'角平分线的等距轨迹',id==='feetOnBisector'?'Equal perpendicular distances from a bisector':'Angle-bisector locus',
    '到直线的距离沿垂线量。两段都从同一个角内点出发。','Measure perpendicular distances from the same interior point to the two side lines.',feet,(x,e)=>{
      const names={...angleRays(x.corner),x:p(x.x),f:p(x.f),k:p(x.k)},equal=dist(p(x.x),p(x.f))+'='+dist(p(x.x),p(x.k));
      const bis='Bisects g '+[names.a,names.o,names.b,names.x].join(' '),iff=id==='footLocus';
      return record(iff?bis+' ↔ '+equal:equal,applyLaw(iff?'rules.bisectorFeet':'pointFootDistances rules',names,e),[x.corner,x.x,x.f,x.k],e);
    })),
  law('twoPointsOnAxis','两个等距点确定中垂线','Two equidistant points determine the bisector','先检查两个不同的点分别到两端等距，再用两点确定直线。','Check equal endpoint distances at both points, then use uniqueness of the line.',[
    base,point('x','直线上的一个点','One point on the line'),point('y','另一个点','Other point'),line('l','经过这两点的直线','Line through both')],
    (x,e)=>{const [a,b]=vertices(x.edge);return record(p(x.l)+'=g.bisector '+a+' '+b,
      applyLaw('rules.axisThroughPair',{a,b,x:p(x.x),y:p(x.y),l:p(x.l)},e),[x.x,x.y,x.edge],e);}),
  law('midOnAxis','中点在中垂线上','Midpoint lies on the perpendicular bisector','找出是哪条线段的中点。','Identify the segment that this point bisects.',[pt,base],
    (x,e)=>{const [a,b]=vertices(x.edge);return record('g.onLine '+p(x.x)+' (g.bisector '+a+' '+b+')',applyLaw('rules.midpointOnAxis',{a,b,m:p(x.x)},e),[x.x,x.edge],e);}),
  law('axisPerpendicular','中垂线垂直于线段所在直线','A perpendicular bisector is perpendicular to the segment line','两端都在选中的直线上。','Both endpoints must lie on the chosen line.',[base,line('l','线段所在直线','Line through the endpoints')],
    (x,e)=>{const [a,b]=vertices(x.edge);return record('g.perpendicular (g.bisector '+a+' '+b+') '+p(x.l),applyLaw('rules.axisPerp',{a,b,l:p(x.l)},e),[x.edge,x.l],e);}),
  law('doublePerpendicular','垂直于同一直线的两直线平行','Two distinct perpendiculars to one line are parallel','用一个位于其中一条线、却不在另一条线上的点说明两线不同。','A point on one line and off the other shows that the lines are distinct.',[
    line('a','第一条直线','First line'),line('b','第二条直线','Other line'),line('t','共同的垂线','Common perpendicular'),point('x','第二条线上、第一条线外的点','Point on the second line and off the first')],
    (x,e)=>{const a=p(x.a),b=p(x.b),t=p(x.t),v=p(x.x),distinct='(fun same => '+fact('¬ g.onLine '+v+' '+a,e)+' (same ▸ '+fact('g.onLine '+v+' '+b,e)+'))';
      return record('g.parallel '+b+' '+a,'(rules.doublePerp '+distinct+' '+fact('g.perpendicular '+t+' '+a,e)+' '+fact('g.perpendicular '+b+' '+t,e)+')',[x.a,x.b,x.t,x.x],e);}),
  law('rectangleFromCorner','平行四边形有一个直角就成为长方形','A parallelogram with a right angle is a rectangle','平行关系把这个直角传给另外三个角。','Parallel sides transfer the right angle to the other corners.',[shape,opening],
    (x,e)=>{const [a,b,c,d]=vertices(x.shape),[u,v,w]=vertices(x.corner);
      const chosen=fact('g.angle '+u+' '+v+' '+w+' = g.degrees 90',e);
      return record('Rectangle g '+[a,b,c,d].join(' '),'(rules.rectangleOfRight '+fact('Parallelogram g '+[a,b,c,d].join(' '),e)+' (by simpa only [rules.angleReverse] using '+chosen+'))',[x.shape,x.corner],e);}),
  law('rhombusFromSides','平行四边形的邻边等长就成为菱形','A parallelogram with equal adjacent sides is a rhombus','先检查两条邻边共用一个顶点。','Check that the two adjacent sides share a vertex.',[shape,role('a','side','一条邻边','One adjacent side'),role('b','side','另一条邻边','Other adjacent side')],
    (x,e)=>{const names=vertices(x.shape),[a,b]=vertices(x.a),[c,d]=vertices(x.b);
      return record('Rhombus g '+names.join(' '),'(rules.rhombusOfAdjacent '+fact('Parallelogram g '+names.join(' '),e)+' (by simpa only [rules.lengthReverse] using '+fact(dist(a,b)+'='+dist(c,d),e)+'))',[x.shape,x.a,x.b],e);}),
  law('oppositeSideValue','平行四边形的对边等长','Opposite sides of a parallelogram are equal','从已知的一对邻边读出另外两边的长度。','Use the adjacent side readings to determine the opposite sides.',[shape,qty('u','第一条边的量数','First side reading'),qty('v','与它相邻的边的量数','Adjacent side reading')],
    (x,e)=>{const [a,b,c,d]=vertices(x.shape),u=p(x.u),v=p(x.v);
      return record(dist(c,d)+'='+unit(u)+' ∧ '+dist(d,a)+'='+unit(v),applyLaw('rules.oppositeReadings',{a,b,c,d,u,v},e),[x.shape,x.u,x.v],e);}),
  law('areaByBase','选底、作高求三角形面积','Use a base and its perpendicular height','高必须垂直于所选底边所在的直线，垂足可以落在延长线上。','The height is perpendicular to the base line, even if its foot lies beyond the segment.',[
    face,base,role('height','metricHeight','对应的高','Matching height'),qty('w','底的读数','Base reading'),qty('h','高的读数','Height reading')],
    (x,e)=>{const [a,b]=vertices(x.edge),v=vertices(x.face).filter(k=>k!==a&&k!==b);
      if(v.length!==1||!vertices(x.face).includes(a)||!vertices(x.face).includes(b))throw Error('base');
      const c=v[0],height='g.lineDistance '+c+' '+pair(a,b);
      const read=fact(x.height.lean+'='+unit(p(x.h)),e),match=fact(height+'='+x.height.lean,e);
      const lhs='g.area '+trip(a,b,c),rhs='('+p(x.w)+'*'+p(x.h)+'/2)';
      const proof='(rules.areaWithMeasures '+fact(a+' ≠ '+b,e)+' '+fact(dist(a,b)+'='+unit(p(x.w)),e)+' ('+match+'.trans '+read+'))';
      return {...record(lhs+'='+ 'g.areaUnit '+rhs,proof,[x.face,x.edge,x.height],e),answerLeft:lhs,answerUnit:'g.areaUnit',
        evaluate:(v,derived)=>derived+'.trans (congrArg g.areaUnit '+arithmetic(e,rational(rhs)+'='+v)+')'};}),
  law('railAreas','同底等高的两个三角形面积相等','Equal triangle areas on a shared base and rail','共同的底和两顶点所在的平行线一起决定等高。','Identify the common base and the parallel holding the other two vertices.',[tri('first','第一个三角形','First triangle'),tri('second','另一个三角形','Other triangle'),base,line('rail','两顶点所在的平行线','Parallel through the apices')],
    (x,e)=>{const [a,b]=vertices(x.edge),rest=t=>{const v=vertices(t);if(!v.includes(a)||!v.includes(b))throw Error('base');return v.find(p=>p!==a&&p!==b);};
      const u=rest(x.first),v=rest(x.second);
      return record('g.area '+trip(a,b,u)+'=g.area '+trip(a,b,v),applyLaw('rules.sameBaseOnRail',{a,b,x:u,y:v,rail:p(x.rail)},e),[x.first,x.second,x.edge,x.rail],e);}),
  law('equalUncovered','减去重叠部分，比较两块剩余面积','Remove the common region from equal triangles','先说明两个整体等积，再指出它们共有哪一块。','Establish equality of the wholes, then identify their common region.',[
    tri('left','一个大三角形','One large triangle'),tri('right','另一个大三角形','Other large triangle'),
    role('x','area','第一块余下的面积','First remainder'),role('y','area','第二块余下的面积','Other remainder'),role('cap','area','重叠的面积','Common area')],
    (x,e)=>record(p(x.x)+'='+p(x.y),applyLaw('rules.equalUncovered',{t:trip(...vertices(x.left)),u:trip(...vertices(x.right)),x:p(x.x),y:p(x.y),cap:p(x.cap)},e),[x.left,x.right,x.cap],e)),
];

const small=tri('small','小三角形','Small triangle'),large=tri('large','与它比较的三角形','Triangle to compare');
const sc=(name,zh,en)=>role(name,'side',zh,en);
const outerTriangle=(x)=>{
  const [a,b,c]=vertices(x.face),[u,v]=vertices(x.edge);
  if(![a,b,c].includes(u)||![a,b,c].includes(v))throw Error('base');
  return {a:[a,b,c].find(y=>y!==u&&y!==v),b:u,c:v};
};
function pairSides(u,v){
  const a=vertices(u),b=vertices(v),common=a.filter(k=>b.includes(k));
  if(common.length!==1)throw Error('joined');
  return {a:common[0],b:a.find(k=>k!==common[0]),c:b.find(k=>k!==common[0])};
}
const rightSlots=[sc('leg','第一条直角边','First leg'),sc('other','另一条直角边','Other leg'),sc('hyp','斜边','Hypotenuse')];
function pythagorean(x,e){
  const {a,b,c}=pairSides(x.leg,x.other),hyp=vertices(x.hyp);
  if(!hyp.includes(b)||!hyp.includes(c))throw Error('hyp');
  const u=measuredSide(x.leg),v=measuredSide(x.other),w=measuredSide(x.hyp);
  const args={a,b,c,u:rational(u),v:rational(v),w:rational(w)};
  const squares=rational(u)+'*'+rational(u)+'+'+rational(v)+'*'+rational(v)+'='+rational(w)+'*'+rational(w);
  return {a,b,c,u,v,w,args,squares,proof:'(show '+squares+' from '+applyLaw('metric.squaresOfRight',args,e)+')'};
}
const numberFromUnit=(lhs,value,term,e)=>({
  claim:lhs+'='+unit(value),proof:term,preview:'',answerLeft:lhs,answerUnit:'g.unit',
  evaluate:(ans,derived)=>derived+'.trans (congrArg g.unit '+arithmetic(e,rational(value)+'='+ans)+')'
});
function centreTerm(x,t,e){
  const target='chart.centroid '+t.join(' ');
  return '(show '+p(x)+'='+target+' from by first '+
    [t,[t[1],t[0],t[2]],[t[2],t[0],t[1]],[t[0],t[2],t[1]],[t[1],t[2],t[0]],[t[2],t[1],t[0]]].map(([a,b,c])=>
      '| simpa only [chart.medianCycle,chart.thirdMedian,chart.swapTail] using (chart.intersection rules '+
      fact('MedianPair g '+[a,b,c,p(x)].join(' '),e)+')').join(' ')+')';
}
shapeRules.push(
  law('parallelSimilar','平行线截出相似三角形','Parallel cut gives similar triangles','找出公共顶点和两条平行边。','Identify the shared vertex and the parallel sides.',[small,large],
    (x,e)=>{const [a,d,f]=vertices(x.small),[b,c,k]=vertices(x.large);
      const claim='Similar g '+trip(a,d,f)+' '+trip(b,c,k);
      const expr=applyLaw('similar.parallelSection',{a,b:c,c:k,d,e:f},e);
      return record(claim,expr,[x.small,x.large],e);}),
  law('similarRatio','相似三角形的对应边成比例','Form a proportion with matching sides','从两个对应顶点出发，分清两组边。','Start at corresponding vertices and match the two pairs of sides.',[
    sc('a','小三角形的一条边','One small side'),sc('b','大三角形的对应边','Matching large side'),sc('c','小三角形的另一条边','Other small side'),sc('d','它对应的大边','Its matching large side')],
    (x,e)=>{const l=pairSides(x.a,x.c),r=pairSides(x.b,x.d);
      const [u,v,w,z]=[x.a,x.b,x.c,x.d].map(measuredSide);
      const cast=t=>'('+t+' : '+(e.board.scalarType||'Rat')+')';
      const args={a:l.a,b:l.b,c:l.c,d:r.a,e:r.b,f:r.c,u:cast(u),v:cast(v),w:cast(w),z:cast(z)};
      const claim=cast(v)+'*'+cast(w)+'='+cast(u)+'*'+cast(z);
      const sim=knownSimilarity([l.a,l.b,l.c],[r.a,r.b,r.c]);
      const proof='(by apply '+(e.board.similarity||'similar')+'.sides '+slots(args)+' '+sim+
        ' <;> first | assumption | (simp only [rules.lengthReverse] at * <;> assumption))';
      return record(claim,proof,[x.a,x.b,x.c,x.d],e);}),
  ...['midlineParallel','midlineLength'].map(id=>law(id,id==='midlineParallel'?'中位线平行于第三边':'中位线等于第三边的一半',id==='midlineParallel'?'A midsegment is parallel to the third side':'A midsegment is half the third side',
    '连接两边中点，再找与它相对的第三边。','Join two side midpoints and identify the third side.',[face,base,point('m','一边的中点','One side midpoint'),point('n','另一边的中点','Other side midpoint'),...(id==='midlineLength'?[qty('b','底边的读数','Base reading')]:[])],
    (x,e)=>{const {a,b,c}=outerTriangle(x),d=p(x.m),f=p(x.n);
      const instance=e.board.similarity||'similar';
      if(id==='midlineParallel')return record('g.parallel '+pair(d,f)+' '+pair(b,c),applyLaw(instance+'.midlineParallel',{a,b,c,d,e:f},e,'assumption'),[x.face,x.edge,x.m,x.n],e);
      const v=rational(x.b.lean),half='('+v+'/2)';
      const source=fact(dist(b,c)+'='+unit(v),e);
      const doubled='('+source+').trans (congrArg g.unit '+arithmetic(e,v+'=2*'+half)+')';
      const method='('+instance+'.doubleMidline '+fact('Proper g '+trip(a,b,c),e)+' '+fact('IsMidpoint g '+d+' '+a+' '+b,e)+' '+fact('IsMidpoint g '+f+' '+a+' '+c,e)+' ('+doubled+'))';
      return {...numberFromUnit(dist(d,f),half,method,e),preview:ink([x.m,x.n,x.edge],e)};
    })),
  law('rightSquares','直角三角形的勾股定理','Use Pythagoras in a right triangle','两条直角边的平方之和等于斜边的平方。','The leg squares add to the hypotenuse square.',rightSlots,(x,e)=>{
    const pq=pythagorean(x,e);
    return record(pq.squares,pq.proof,[x.leg,x.other,x.hyp],e);}),
  law('legRoot','由平方求非负的长度','Recover a nonnegative length from its square','长度非负，可以由平方确定。先为你选的斜边填写长度。','A length is nonnegative and is determined by its square. Enter the proposed hypotenuse length.',rightSlots,(x,e)=>{
    if(!e.value)throw Error('value');const q=pythagorean(x,e),w=rational(q.w);
    const squared='('+q.proof+').symm.trans '+arithmetic(e,rational(q.u)+'*'+rational(q.u)+'+'+rational(q.v)+'*'+rational(q.v)+'='+e.value+'*'+e.value);
    const result='(Measure.sameNonnegativeSquare '+fact('0≤'+w,e)+' '+arithmetic(e,'0≤'+e.value)+' ('+squared+'))';
    return record(w+'='+e.value,result,[x.leg,x.other,x.hyp],e);},{needsValue:true}),
  law('rightFromSides','用勾股逆定理判断直角','Use the converse of Pythagoras','先验算两边的平方和，再判断它们之间的夹角。','Compare the side squares, then decide whether the included angle is right.',rightSlots,(x,e)=>{
    const q=pythagorean(x,e);
    const square=arithmetic(e,q.squares);const proof=applyLaw('metric.rightOfSquares',q.args,e,'exact '+square);
    return record('g.angle '+q.b+' '+q.a+' '+q.c+'=g.degrees 90',proof,[x.leg,x.other,x.hyp],e);}),
  law('tangentUnique','垂足是唯一的接触点','The foot is the unique point of contact','直线上其他点到圆心都比垂足远。','Every other point of the line is farther from the centre.',[
    circle('circle','所研究的圆','Circle'),point('o','圆心','Centre'),point('t','垂足','Perpendicular foot'),line('l','候选切线','Candidate tangent')],
    (x,e)=>{const o=p(x.o),t=p(x.t),l=p(x.l),c=p(x.circle);
      return record('∀ y, g.onLine y '+l+' → OnCircle g '+c+' y → y='+t,
        '(metric.tangentOnly '+fact('IsFoot g '+t+' '+o+' '+l,e)+')',[x.circle,x.o,x.t,x.l],e);}),
  law('diameterAngle','直径所对的圆周角是直角','The angle subtended by a diameter is right','角的顶点在圆上，另外两点是同一直径的两个端点。','The angle vertex is on the circle; its arms end at opposite ends of the diameter.',[opening,sc('diam','直径','Diameter'),point('o','圆心','Centre')],
    (x,e)=>{const [a,t,b]=vertices(x.corner),ends=vertices(x.diam);
      if(!ends.includes(a)||!ends.includes(b))throw Error('diameter');
      const measure='(g.angle '+[a,t,b].join(' ')+')';
      const h='(show turn.add '+measure+' '+measure+' = g.degrees 180 from '+applyLaw('turn.twiceInscribed rules',{a,o:p(x.o),b,x:t},e)+')';
      return record('g.angle '+[a,t,b].join(' ')+'=g.degrees 90','(turn.cancelDouble (('+h+').trans turn.straight.symm))',[x.corner,x.diam,x.o],e);}),
  law('regionBounds','用内外图形夹住面积','Bound an area by inclusion','内图形装得进中间图形，中间图形又装得进外图形。','The inner region fits in the middle one, which fits in the outer region.',[
    role('inside','region','内图形','Inner region'),role('disk','region','中间的图形','Region being bounded'),role('outside','region','外图形','Outer region')],
    (x,e)=>{const [a,b,c]=[x.inside,x.disk,x.outside].map(p);
      const basic='regions.area '+a+' ≤ regions.area '+b+' ∧ regions.area '+b+' ≤ regions.area '+c;
      const bounds='(show '+basic+' from '+applyLaw('regions.enclose',{inner:a,disk:b,outer:c},e)+')';
      if(!e.state.lo&&!e.state.hi)return record('regions.area '+a+'≤regions.area '+b+' ∧ regions.area '+b+'≤regions.area '+c,bounds,[x.inside,x.disk,x.outside],e);
      const l=e.literal(e.state.lo),h=e.literal(e.state.hi);
      const low=fact('regions.area '+a+'=g.areaUnit '+l,e),high=fact('regions.area '+c+'=g.areaUnit '+h,e);
      return record('g.areaUnit '+l+' ≤ regions.area '+b+' ∧ regions.area '+b+' ≤ g.areaUnit '+h,
        '(by have lo := '+low+'; have hi := '+high+'; simpa only [lo,hi] using '+bounds+')',[x.inside,x.disk,x.outside],e);},{bounds:true}),
  law('regionSquare','按边长或对角线计算正方形面积','Use a square side or diagonal','边长平方给面积；对角线平方给两倍面积。','The side squared gives the area; the diagonal squared gives twice the area.',[
    role('region','region','选正方形','Square region'),qty('side','用哪条线段的量数？','Segment reading')],
    (x,e)=>{const r=p(x.region),a=rational(x.side.lean),mode=e.state.squareMode;if(!['side','diagonal'].includes(mode))throw Error('mode');
      const v='('+a+'*'+a+(mode==='diagonal'?'/2':'')+')',out='regions.area '+r,claim=out+'=g.areaUnit '+v;
      const established=fact(claim,e,'(first | exact Eq.trans (by assumption) (congrArg g.areaUnit (by unfold RectArea; grind)) | grind only [RectArea])');
      return {...record(claim,established,[x.region,x.side],e),answerLeft:out,answerUnit:'g.areaUnit',
        evaluate:(ans,derived)=>derived+'.trans (congrArg g.areaUnit '+arithmetic(e,v+'='+ans)+')'};},{squareMode:true}),
  law('squeezeBounds','内、外面积趋向同一数值时用夹逼','Squeeze between bounds with a common limit','每一帧只给一个范围；内外两列可以任意逼近共同的极限。','Each frame gives bounds. The two sequences can approach the common limit as closely as required.',[
    role('lo','sequence','下界序列','Lower bounds'),role('hi','sequence','上界序列','Upper bounds'),role('x','magnitude','被夹住的量','Bounded quantity'),
    role('a','magnitude','共同极限的一个因子','One factor of the limit'),role('b','magnitude','另一个因子','Other factor')],
    (x,e)=>{const [l,h,y,a,b]=[x.lo,x.hi,x.x,x.a,x.b].map(p),limits='(Bounds.mk '+l+' '+h+')';
      const proof='(Bounds.squeezeProduct order '+[l,h,y,a,b].join(' ')+' '+fact(limits+'.contains '+y,e)+' '+fact(limits+'.tightAt ('+a+'*'+b+')',e)+')';
      return record(y+'='+a+'*'+b,proof,[x.lo,x.hi,x.x,x.a,x.b],e);}),
  law('replaceFactor','用半周长与半径的关系代换','Substitute the half-circumference formula','半周长等于 π 乘半径，把它代入已经得到的面积式。','Replace half the circumference in the area expression by π times the radius.',[
    role('x','magnitude','面积','Area'),role('half','magnitude','半周长','Half circumference'),role('pi','magnitude','圆周率','Circle constant'),role('r','magnitude','半径','Radius')],
    (x,e)=>record(p(x.x)+'=('+p(x.pi)+'*'+p(x.r)+')*'+p(x.r),applyLaw('circumferenceSubstitution',{x:p(x.x),half:p(x.half),pi:p(x.pi),rad:p(x.r)},e),[x.x,x.half,x.r],e)),
  law('twoAxes','两条中垂线的交点是外心','Two perpendicular bisectors locate the circumcentre','分别把两条中垂线上的关系写成等距关系。','Each bisector gives equality of endpoint distances.',[pt,sc('ab','一条边','One side'),sc('bc','相邻的一条边','Adjacent side')],
    (x,e)=>{const {a:b,b:a,c}=pairSides(x.ab,x.bc);
      return record('Circumcentre g '+[p(x.x),a,b,c].join(' '),applyLaw('rules.twoBisectors',{a,b,c,o:p(x.x)},e),[x.x,x.ab,x.bc],e);}),
  law('thirdAxis','外心也在第三条中垂线上','A circumcentre lies on the third bisector','到三个顶点都等距，就到剩下那条边的两端等距。','Equality of all three vertex distances gives equality at the last two endpoints.',[face,pt,base],
    (x,e)=>{const {a:b,b:a,c}=outerTriangle(x);
      const direct=applyLaw('rules.thirdBisector',{a,b,c,o:p(x.x)},e);
      return record('g.onLine '+p(x.x)+' (g.bisector '+a+' '+c+')',direct,[x.face,x.x,x.edge],e);}),
  ...['bisectorDistances','distancesBisect'].map(id=>law(id,id==='bisectorDistances'?'由角平分线比较到两边的距离':'由两侧等距判断角平分线',id==='bisectorDistances'?'Use the bisector to compare distances':'Use equal distances to find the bisector',
    '先确定点在这个角内部，再比较到两条边所在直线的垂距。','Use an interior point and perpendicular distances to the side lines.',[opening,pt],(x,e)=>{
      const {a,o,b}=angleRays(x.corner),v=p(x.x),inside=fact('g.insideAngle '+[a,o,b,v].join(' '),e);
      const bis='Bisects g '+[a,o,b,v].join(' '),distances='g.lineDistance '+v+' '+pair(o,a)+' = g.lineDistance '+v+' '+pair(o,b);
      const forward=id==='bisectorDistances';
      const proof='((rules.angleLocus '+inside+').'+(forward?'mp':'mpr')+' '+fact(forward?bis:distances,e)+')';
      return record(forward?distances:bis,proof,[x.corner,x.x],e);
    })),
  law('identifyCentroid','把中线交点写成三角形的重心','Identify the intersection of medians','从任意顶点出发作中线，得到的三等分位置相同。','The medians from different vertices identify the same division point.',[face,pt],
    (x,e)=>{const t=vertices(x.face);return record(p(x.x)+'=chart.centroid '+t.join(' '),centreTerm(x.x,t,e),[x.x,x.face],e);}),
  law('sameCentroid','两个中线交点位于同一个重心','Identify the same centroid','把两个点分别与同一三角形的重心比较。','Identify both points with the centroid of the same triangle.',[
    face,point('first','第一个交点','First intersection'),point('second','另一个交点','Other intersection')],
    (x,e)=>{const a=centreTerm(x.first,vertices(x.face),e),b=centreTerm(x.second,vertices(x.face),e);
      return record(p(x.first)+'='+p(x.second),'('+a+'.trans '+b+'.symm)',[x.first,x.second,x.face],e);}),
  law('medianRatio','重心把中线分成 2∶1','Use the centroid ratio 2 to 1','认准顶点、重心和对边中点。靠近顶点的一段是另一段的两倍。','The section from the vertex to the centroid is twice the remaining section.',[
    face,point('vertex','中线从哪个顶点出发？','Vertex of the median'),point('g','重心','Centroid'),point('m','对边中点','Opposite midpoint'),qty('s','短段的长度','Short section')],
    (x,e)=>{const t=vertices(x.face),a=x.vertex.lean,others=t.filter(y=>y!==a);if(others.length!==2)throw Error('vertex');
      const [b,c]=others,v=p(x.g),m=p(x.m),s=rational(x.s.lean),mid='g.midpoint '+b+' '+c;
      const mp=fact(m+'='+mid,e),short=fact(dist(v,m)+'='+unit(s),e),centre=centreTerm(x.g,[a,b,c],e);
      const proof='(chart.medianLength '+centre+' ('+mp+' ▸ '+short+'))';
      return {...numberFromUnit(dist(a,v),'(2*'+s+')',proof,e),preview:ink([x.vertex,x.g,x.m,x.s],e)};}),
  law('midpointDefinition','在线段中间且两段等长','A midpoint lies between equidistant endpoints','要同时说明点在两端之间，且左右两段等长。','Establish betweenness as well as equal lengths.',[pt,base],(x,e)=>{
    const [a,b]=vertices(x.edge),m=p(x.x);
    return record('IsMidpoint g '+[m,a,b].join(' '),'⟨'+fact('g.between '+[a,m,b].join(' '),e)+','+fact(dist(a,m)+'='+dist(m,b),e)+'⟩',[x.x,x.edge],e);}),
  law('outerAltitudes','把三条高看作外三角形的中垂线','View altitudes as perpendicular bisectors','先核对两条已经相交的高和第三条高各是哪条外边的中垂线。','Match the two intersecting altitudes and the third one with the sides of the outer triangle.',[
    face,pt,line('a','已知过交点的一条高','One known altitude'),line('b','另一条已知的高','Other known altitude'),line('c','要证明也过交点的高','Remaining altitude')],
    (x,e)=>{const t=vertices(x.face),h=p(x.x),a=p(x.a),b=p(x.b),c=p(x.c),perms=[[0,1,2],[2,1,0],[1,2,0],[0,2,1],[1,0,2],[2,0,1]];
      const attempts=perms.map(order=>'| exact '+applyLaw('rules.altitudesViaOuter',{u:t[order[0]],v:t[order[1]],w:t[order[2]],h,a,b,c},e));
      return record('g.onLine '+h+' '+c,'(by first '+attempts.join(' ')+')',[x.x,x.a,x.b,x.c],e);}),
  law('uniqueCrossing','两条不同直线至多有一个交点','Two distinct lines have at most one intersection','分别检查这两个点是否都在两条直线上。','Check that each candidate lies on both lines.',[
    point('x','一个交点','One intersection'),point('y','另一个候选点','Other candidate'),line('l','第一条直线','First line'),line('m','第二条直线','Other line')],
    (x,e)=>record(p(x.x)+'='+p(x.y),applyLaw('rules.uniqueIntersection',{x:p(x.x),y:p(x.y),l:p(x.l),m:p(x.m)},e),[x.x,x.y,x.l,x.m],e)),
  law('hypMidCentre','直角三角形的外心在斜边中点','The hypotenuse midpoint is the circumcentre','先确定直角和斜边，再用外心的唯一性。','Identify the right angle and hypotenuse, then use uniqueness of the circumcentre.',[face,pt,base],
    (x,e)=>{const {a,b,c}=outerTriangle(x),o=p(x.x),m='(g.midpoint '+b+' '+c+')';
      const known=applyLaw('metric.rightHypMidpoint',{a,b,c},e);
      const proof='(rules.isCentreUnique '+fact(a+' ≠ '+b,e)+' '+fact(b+' ≠ '+c,e)+' '+fact('g.bisector '+a+' '+b+' ≠ g.bisector '+b+' '+c,e)+' '+fact('Circumcentre g '+[o,a,b,c].join(' '),e)+' '+known+')';
      return record(o+'='+m,proof,[x.face,x.x,x.edge],e);}),
  law('largerAngleSide','大角所对的边较长','The larger angle faces the longer side','把每条边与它正对着的角配对。','Match each side to its opposite angle.',[sc('short','较小的角所对的边','Side opposite the smaller angle'),sc('long','较大的角所对的边','Side opposite the larger angle'),role('small','angle','较小的角','Smaller angle'),role('large','angle','较大的角','Larger angle')],
    (x,e)=>{const {a,b,c}=pairSides(x.short,x.long),u=measuredSide(x.short),z=measuredSide(x.long);
      return record(rational(u)+' < '+rational(z),applyLaw('metric.greaterSide',{a,b,c,v:p(x.small),w:p(x.large),u:rational(u),z:rational(z)},e,'exact '+arithmetic(e,p(x.small)+' < '+p(x.large))),[x.short,x.small,x.long,x.large],e);}),
  law('parallelCommon','同一条直线的两条平行线','Compare lines parallel to a third line','两条相异直线若都平行于同一条直线，就彼此平行。','Two distinct lines parallel to a common line are parallel to one another.',[
    line('a','第一条直线','First line'),line('b','第二条直线','Second line'),line('c','共同的平行线','Common parallel')],
    (x,e)=>record('g.parallel '+p(x.a)+' '+p(x.b),applyLaw('rules.parallelCommon',{l:p(x.a),m:p(x.b),n:p(x.c)},e),[x.a,x.b,x.c],e)),
  law('halfCentre','圆心随位似移到中点','A half-scale map sends the centre to the midpoint','从缩放中心到原圆心的中点，就是新圆心。','The image centre lies halfway from the scaling centre to the old centre.',[
    point('h','缩放中心','Scaling centre'),point('o','原圆心','Original centre'),point('n','新圆心','Image centre'),role('map','map','位似','Dilatation')],
    (x,e)=>{const map=p(x.map),h=p(x.h),o=p(x.o),v=p(x.n),image=map+'.map '+o;
      return record(v+'=g.midpoint '+h+' '+o,'('+fact(v+'='+image,e)+'.trans ('+map+'.halfway '+o+'))',[x.h,x.o,x.n],e);}),
  law('halfRadius','缩小一半时半径也减半','A half-scale map halves the radius','选定原圆和它的像，半径与所有长度按同一比例缩小。','Choose the source circle and its image; the radius scales with every length.',[
    circle('old','原圆','Source circle'),circle('image','新圆','Image circle'),role('map','map','位似','Dilatation'),qty('r','原半径','Original radius'),qty('n','新半径','New radius')],
    (x,e)=>{const c=p(x.old),im=p(x.image),map=p(x.map),r=p(x.r),v=p(x.n);
      const orig=fact(c+'.radius='+unit(r),e),eq=fact(im+'='+map+'.imageCircle '+c,e),read=fact(im+'.radius='+unit(v),e);
      const proof='(by have ori := '+orig+'; have image := '+eq+'; have h := '+read+'; rw [image] at h; change '+map+'.scale '+c+'.radius = _ at h; rw [ori] at h; exact rules.equalUnits (h.symm.trans ('+map+'.halfUnit '+r+')))';
      return {...record(v+'='+r+'/2',proof,[x.old,x.image,x.r,x.n],e),answerLeft:v,evaluate:(ans,derived)=>derived+'.trans '+arithmetic(e,r+'/2='+ans)};}),
  law('mirrorCircle','过圆心的镜轴把圆映回自身','Reflect a circle about a line through its centre','镜轴经过圆心，圆上点的镜像仍与圆心等距。','Reflection fixes the centre and preserves the distance to it.',[
    circle('circle','圆','Circle'),line('axis','镜轴','Mirror line'),point('z','圆上的原点','Original point on the circle'),point('x','镜像点','Reflected point')],
    (x,e)=>record('OnCircle g '+p(x.circle)+' '+p(x.x),applyLaw('rules.mirrorPointOnCircle',{c:p(x.circle),l:p(x.axis),z:p(x.z),x:p(x.x)},e),[x.circle,x.axis,x.z,x.x],e)),
  law('imageCircle','圆上的点随位似落在像圆上','Map a point to the image circle','同时跟踪点和整个圆，使用相同的位似。','Apply the same map to the point and the circle.',[
    circle('old','原圆','Original circle'),circle('image','像圆','Image circle'),point('x','原点','Original point'),point('y','像点','Image point'),role('map','map','位似','Dilatation')],
    (x,e)=>{
      const map=p(x.map),c=p(x.old),source=p(x.x),target=p(x.y);
      const on='(show OnCircle g '+c+' '+source+' from by assumption)';
      const moved='(show '+target+'='+map+'.map '+source+' from by first | assumption | (symm; assumption))';
      return record('OnCircle g '+p(x.image)+' '+target,'('+map+'.pointOnImage '+on+' '+moved+')',[x.old,x.image,x.x,x.y],e);})
);
shapeRules.push(
  law('excludeParallelPair','用同旁内角检验另一组边','Test another parallel pair using interior angles','如果这两条边也平行，同旁内角必须合为 180°。','A second parallel pair would make the interior angles supplementary.',[
    shape,role('first','corner','第一个同旁内角','First interior angle'),role('second','corner','另一个同旁内角','Other interior angle'),
    qty('u','第一个角的读数','First reading'),qty('v','第二个角的读数','Other reading')],
    (x,e)=>{const [a,b,c,d]=vertices(x.shape),u=rational(x.u.lean),v=rational(x.v.lean);
      const one=fact('g.angle '+vertices(x.first).join(' ')+'=g.degrees '+u,e),two=fact('g.angle '+vertices(x.second).join(' ')+'=g.degrees '+v,e);
      const q=fact('StrictlyConvex g '+[a,b,c,d].join(' '),e),par=fact('g.parallel '+pair(a,b)+' '+pair(d,c),e);
      const test='rules.parallelSupplement '+q+' alleged '+u+' '+v+' (by simpa only [rules.angleReverse] using '+one+') (by simpa only [rules.angleReverse] using '+two+')';
      return record('Trapezium g '+[a,b,c,d].join(' '),'⟨'+q+','+par+',fun alleged => ('+arithmetic(e,u+'+'+v+' ≠ 180')+') ('+test+')⟩',[x.shape,x.first,x.second],e);}),
  law('midpointPerpendicular','等腰三角形的底边中线垂直于底边','The median to an isosceles base is perpendicular','两腰等长，再用底边中点和平角说明两边成直角。','Use equal legs and a base midpoint to show the adjacent angles are right.',[
    pt,point('m','底边中点','Base midpoint'),base],(x,e)=>{
      const [a,b]=vertices(x.edge),m=p(x.m),v=p(x.x);
      return record('g.perpendicular '+pair(m,v)+' '+pair(a,b),applyLaw('rules.perpMedianOfEqual',{a,b,m,x:v},e),[x.x,x.m,x.edge],e);}),
  law('diagonalCongruence','平行四边形的对角线分出全等三角形','A parallelogram diagonal makes congruent triangles','对角线是公共边，两组平行线各给出一对相等的内错角。','The diagonal is shared; each parallel pair gives a pair of alternate angles.',[shape,sc('d','辅助对角线','Diagonal')],
    (x,e)=>{const q=vertices(x.shape),d=vertices(x.d);
      const start=q.indexOf(d[0]),i=q.indexOf(d[1]);if(start<0||i!==(start+2)%4)throw Error('diameter');
      const [a,b,c,k]=[0,1,2,3].map(n=>q[(start+n)%4]);
      const first=trip(a,c,b),second=trip(c,a,k),congr='Congruent g '+first+' '+second;
      const pf=applyLaw('rules.parallelogramDiagonal',{a,b,c,d:k},e);
      return record(congr+' ∧ g.area '+first+'=g.area '+second,'(by have twins : '+congr+' := '+pf+'; exact ⟨twins,rules.areaOfCongruent twins⟩)',[x.shape,x.d],e);}),
  law('halfRectangle','全等的两块各占长方形的一半','Two congruent pieces halve the rectangle','先证两三角形全等，再用面积可加性。','First prove the triangles congruent; then add their areas.',[
    tri('first','第一块三角形','First triangle'),tri('second','第二块三角形','Other triangle'),role('u','area','第一块的面积','First area'),role('v','area','第二块的面积','Other area'),
    role('b','length','长方形的底','Rectangle base'),role('h','length','长方形的高','Rectangle height')],
    (x,e)=>{const u=p(x.u),v=p(x.v),b=p(x.b),h=p(x.h),l=vertices(x.first),r=vertices(x.second);
      const t1=trip(...l),t2=trip(...r);
      const one=fact('g.area '+t1+'=g.areaUnit '+u,e),two=fact('g.area '+t2+'=g.areaUnit '+v,e);
      const equals=fact('g.area '+t1+'=g.area '+t2,e,'exact rules.areaOfCongruent (by assumption)');
      const proof='(rules.equalAreaUnits ('+one+'.symm.trans ('+equals+'.trans '+two+')))';
      return record('TriangleArea '+u+' '+b+' '+h,'(Measure.halves '+proof+' '+fact(u+'+'+v+' = RectArea '+b+' '+h,e)+')',[x.first,x.second,x.b,x.h],e);}),
  law('oppositeLengths','平行四边形的对边分别相等','Use both opposite-side equalities','沿一条对角线比较全等三角形的对应边。','Compare corresponding sides across a diagonal.',[shape],
    (x,e)=>{const [a,b,c,d]=vertices(x.shape),ns={a,b,c,d};
      return record(dist(a,b)+'='+dist(c,d)+' ∧ '+dist(b,c)+'='+dist(a,d),
        '(by simpa only [rules.lengthReverse] using (rules.oppositeLengths '+fact('Parallelogram g '+Object.values(ns).join(' '),e)+'))',[x.shape],e);}),
  law('equalLegs','用斜边、直角边判定比较另一条边','Use RHS to compare the remaining legs','分别选两个直角顶点，再把公共斜边或等长斜边的端点对应起来。','Pick both right vertices and match the two hypotenuses.',[
    tri('first','第一个直角三角形','First right triangle'),tri('second','第二个直角三角形','Second right triangle'),
    point('a','第一个直角顶点','First right vertex'),point('d','第二个直角顶点','Other right vertex'),
    point('c','要求比较的第一条直角边的另一端','Other endpoint of the first leg to compare'),point('f','与它对应的端点','Corresponding endpoint')],
    (x,e)=>{const t=vertices(x.first),v=vertices(x.second),a=x.a.lean,d=x.d.lean,c=x.c.lean,f=x.f.lean;
      if(a===c||d===f||![a,c].every(p=>t.includes(p))||![d,f].every(p=>v.includes(p)))throw Error('vertex');
      const b=t.find(p=>p!==a&&p!==c),k=v.find(p=>p!==d&&p!==f);
      const proof=applyLaw('rules.otherRightLegs',{a,b,c,d,e:k,f},e);
      return record(dist(a,c)+'='+dist(d,f),proof,[x.first,x.second,x.c,x.f],e);}),
  law('readEqualLengths','等长线段的读数相等','Equal segments have equal readings',[
    '把两条线段的几何等式换算为量数的等式。'][0],'Convert geometric equality to equality of measurements.',[
    sc('a','第一条线段','First segment'),sc('b','第二条线段','Other segment'),qty('u','第一条的量数','First reading'),qty('v','第二条的量数','Other reading')],
    (x,e)=>{const [a,b]=vertices(x.a),[c,d]=vertices(x.b),u=p(x.u),v=p(x.v),l=dist(a,b),r=dist(c,d);
      const left=fact(l+'='+unit(u),e),right=fact(r+'='+unit(v),e),equal=fact(l+'='+r,e);
      return record(u+'='+v,'(rules.equalUnits ('+left+'.symm.trans ('+equal+'.trans '+right+'))) ',[x.a,x.b,x.u,x.v],e);}),
  law('readSegment','把已知长度传到等长线段','Transfer a known length to an equal segment','指出两条等长的线段以及已经知道的读数。','Select the equal segments and the established reading.',[
    sc('out','要量的线段','Segment to measure'),sc('source','与它等长的线段','Equal segment'),qty('v','已知读数','Known reading')],(x,e)=>{
      const l=dist(...vertices(x.out)),r=dist(...vertices(x.source)),v=p(x.v);
      return record(l+'='+unit(v),'('+fact(l+'='+r,e)+'.trans '+fact(r+'='+unit(v),e)+')',[x.out,x.source,x.v],e);}),
  law('legFromSquares','从斜边和另一条直角边求未知直角边','Recover a leg from a hypotenuse and the other leg','先验算平方关系，再利用长度非负。','Use the square relation and the fact that lengths are nonnegative.',rightSlots,(x,e)=>{
    if(!e.value)throw Error('value');const q=pythagorean(x,e),u=rational(q.u),ans=e.value;
    const sq='(show '+u+'*'+u+'='+ans+'*'+ans+' from by have squared := '+q.proof+'; grind)';
    return record(u+'='+ans,'(Measure.sameNonnegativeSquare '+fact('0≤'+u,e)+' '+arithmetic(e,'0≤'+ans)+' '+sq+')',[x.leg,x.other,x.hyp],e);},{needsValue:true}),
  law('readArea','把已知面积传到等积三角形','Transfer an area between equal triangles','先建立两个三角形的等积关系。','First establish that the two triangles have equal area.',[
    tri('out','要求面积的三角形','Triangle to measure'),tri('source','已知面积的三角形','Triangle with known area'),qty('v','已知面积读数','Area reading')],(x,e)=>{
      const a='g.area '+trip(...vertices(x.out)),b='g.area '+trip(...vertices(x.source)),v=p(x.v);
      return record(a+'=g.areaUnit '+v,'('+fact(a+'='+b,e)+'.trans '+fact(b+'=g.areaUnit '+v,e)+')',[x.out,x.source,x.v],e);}),
  law('bisectsDefinition','两小角相等就平分原角','Equal component angles give an angle bisector','选角的两条边和内部射线上的点。','Select the two arms and a point on the inner ray.',[opening,pt],(x,e)=>{
    const {a,o,b}=angleRays(x.corner),v=p(x.x),equality='g.angle '+[a,o,v].join(' ')+'=g.angle '+[v,o,b].join(' ');
    return record('Bisects g '+[a,o,b,v].join(' '),fact(equality,e),[x.corner,x.x],e);})
);
shapeRules.push(law('readAngle','把度数代入已经证明的等角','Use the measure of an equal angle',
  '先说明两角相等，再把一角的已知度数代过去。','First establish the angle equality, then transfer the known measure.',
  [role('out','corner','要求度数的角','Angle to measure'),role('source','corner','已知度数的角','Angle with known measure')],
  (x,e)=>{const a='g.angle '+vertices(x.out).join(' '),b='g.angle '+vertices(x.source).join(' ');
    return record(a+'=g.degrees '+e.value,'('+fact(a+'='+b,e)+'.trans '+fact(b+'=g.degrees '+e.value,e)+')',[x.out,x.source],e);},{needsValue:true}));

shapeRules.push(
  law('transportIncidence','把同一点的在线关系代过去','Transfer incidence across a point equality',
    '如果两个名字表示同一个点，一个在线上，另一个也在线上。','If two names denote the same point, an incidence fact transfers between them.',
    [point('a','已知在线上的点','Point known to be on the line'),point('b','要判断的点','Point to locate'),line('l','所选直线','Line')],(x,e)=>{
      const a=p(x.a),b=p(x.b),l=p(x.l);
      return record('g.onLine '+b+' '+l,'('+fact(a+'='+b,e)+' ▸ '+fact('g.onLine '+a+' '+l,e)+')',[x.a,x.b,x.l],e);
    }),
  law('linesThroughPair','经过同一对不同点的直线重合','Identify lines through two distinct common points',
    '逐个检查两个点是否都在选出的两条线上。','Check that both selected points lie on both lines.',
    [point('a','一个公共点','One common point'),point('b','另一个不同的公共点','Another distinct common point'),line('l','第一条直线','First line'),line('m','第二条直线','Other line')],(x,e)=>{
      const [a,b,l,m]=[x.a,x.b,x.l,x.m].map(p),onA=fact('g.onLine '+a+' '+l+' ∧ g.onLine '+a+' '+m,e),onB=fact('g.onLine '+b+' '+l+' ∧ g.onLine '+b+' '+m,e);
      const proof='(rules.uniqueLine '+fact(a+'≠'+b,e)+' '+onA+'.1 '+onA+'.2 '+onB+'.1 '+onB+'.2)';
      return record(l+'='+m,proof,[x.a,x.b,x.l,x.m],e);
    })
);

export {fact,applyLaw,record};
