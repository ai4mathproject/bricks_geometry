// Ordered triangle correspondence is handled by the same Lean rule compiler used
// by existing saved bricks. Here the entry point starts with a figure object.
import {scenes,objectsFor} from '../scenes.js';
import {lesson,point,line,shapeObject,number,length,area} from './objects.js';
import {role} from './numbers.js';
import {geometryInference} from '../inference.js';
const rule=(id,zh,en,z,e,roles,build,options={})=>({id,label:[zh,en],note:[z,e],roles,build,...options});
const field=(k,kind,z,e)=>role(k,kind,z,e);
const T=[field('left','triangle','第一个三角形','First triangle'),field('right','triangle','第二个三角形','Other triangle')];
const sides=[field('a','side','一条线段','One segment'),field('b','side','另一条线段','Other segment')];
const angles=[field('a','corner','一个角','One angle'),field('b','corner','另一个角','Other angle')];
const names=x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,v.displayVertices??v.displayId??v.id]));
function infer(e,s) {
  const result=geometryInference(scenes[e.level.id],s);
  return {tactic:result.code,preview:result.preview.join(' · ')};
}
export const bridgeRules=[
  rule('threeOnLine','同一条直线上的三点共线','A common line gives collinearity','找一条确实经过所选三个点的直线。','Choose a line that passes through each of the three points.',[
    field('p','point','一个点','One point'),field('q','point','第二个点','Second point'),field('r','point','第三个点','Third point'),field('line','line','直线','Line')],(x,e)=>infer(e,{kind:'collinear',...names(x)})),
  rule('chooseCongruence','选对应点和全等判定','Match vertices and choose a congruence test','先确定对应顺序，再检查所选判定需要的边和角。','Match the vertices and check which sides and angles your test requires.',T,
    (x,e)=>infer(e,{kind:'triangles',...names(x),match:e.state.match,rule:e.state.criterion,pivot:e.state.pivot,side:e.state.side,leg:e.state.leg,mode:e.state.mode}),{correspondence:true,criterion:true}),
  ...[['knownLengths','side',sides,'由已知或已证条件比较边长','Compare lengths using established facts'],
    ['knownAngles','angle',angles,'由已知或已证条件比较角','Compare angles using established facts']].map(([id,kind,roles,z,en])=>
    rule(id,z,en,'可以引用图上标出的等式、公共部分，或两者相同的读数。','Use a given equality, a common part, or two identical readings.',roles,
      (x,e)=>infer(e,{kind,...names(x),why:e.state.why,number:e.state.reading}),{equalityReason:true})),
  ...[['matchingSides','side',sides,'全等三角形的对应边相等','Matching sides of congruent triangles are equal'],
    ['matchingAngles','angle',angles,'全等三角形的对应角相等','Matching angles of congruent triangles are equal']].map(([id,kind,roles,z,en])=>
    rule(id,z,en,'在你已证明全等的两块图形上分别选出要比较的部分。','Select the parts to compare in triangles whose congruence you have proved.',[...T,...roles],
      (x,e)=>infer(e,{kind,...names(x),match:e.state.match,why:'correspond'}),{correspondence:true})),
  rule('alternateAngles','平行线的内错角相等','Alternate angles of parallel lines are equal','核对两个角的顶点与截线。','Identify the two crossings and their transversal.',angles,(x,e)=>infer(e,{kind:'angle',...names(x),why:'alternate'})),
  rule('anglesGiveParallels','由相等的内错角判定平行','Prove parallelism from alternate angles','选择要证明平行的两条直线，再选穿过它们的截线。','Choose the lines and their transversal.',[...sides,field('cut','side','截线','Transversal')],(x,e)=>infer(e,{kind:'parallel',...names(x)})),
  rule('sharedBaseRail','用公共底和平行轨道比较面积','Compare areas using a shared base and rail','另两个顶点须在同一条平行于底边的直线上。','The remaining vertices must lie on a line parallel to the shared base.',[...T,field('base','side','公共底边','Shared base'),field('track','line','顶点所在的直线','Line through apices')],(x,e)=>infer(e,{kind:'area',...names(x)})),
  rule('differentSide','用一对不等长的对应边否定全等','Rule out congruence using corresponding sides','一对对应边不等长，就能否定这组顶点对应。换一种对应，需要重新检查。','Unequal corresponding sides rule out this vertex pairing. A different pairing requires a new check.',[...T,...sides],
    (x,e)=>infer(e,{kind:'mismatch',...names(x),match:e.state.match,firstNumber:e.state.firstNumber,secondNumber:e.state.secondNumber}),{correspondence:true,differentReadings:true}),
];
export const inheritedBoards={};
for(const [id,scene] of Object.entries(scenes)){
  const objects=objectsFor(scene),pool=[],methods=[];
  if(scene.incidence){
    pool.push(...[...scene.points].map(p=>point(p)),...scene.lines.map(l=>line(l,l,'l:'+l)));methods.push('threeOnLine');
  }
  const shape=(kind,name)=>({...shapeObject(({side:'s',corner:'a',triangle:'t'})[kind]+name,kind,name,scene.names||{}),displayId:name});
  pool.push(...objects.segments.map(s=>shape('side',s)),...objects.angles.map(s=>shape('corner',s)),...objects.triangles.map(s=>shape('triangle',s)));
  if(objects.segments.length)methods.push('knownLengths');
  if(objects.angles.length)methods.push('knownAngles');
  if(objects.triangles.length)methods.push('chooseCongruence','matchingAngles','matchingSides','differentSide');
  if(scene.parallels)methods.push('alternateAngles','anglesGiveParallels');
  if(scene.area){
    for(const s of objects.segments)pool.push({...line('line'+s,'g.line '+[...s].map(p=>scene.names?.[p]||p).join(' '),'s:'+s,'直线 '+s,'Line '+s),displayId:s});
    if(scene.rail==='rail')pool.push(line('rail','rail','#track','挂钩的轨道','Curtain rail'));
    methods.unshift('sharedBaseRail');
  }
  inheritedBoards[id]=lesson(pool,methods);
}
function extend(id,objects,methods,options={}) {
  const b=inheritedBoards[id];
  inheritedBoards[id]=lesson([...b.objects,...objects],[...b.rules,...methods],{...options});
}
function P(letters,aliases={}){return [...letters].map(c=>({...point('p'+c,aliases[c]||c,'p:'+c),label:[c,c]}));}
extend('one-parallel-pair',[...P('ABCD'),shapeObject('quadABCD','quad','ABCD'),number('left70','70','l:70°','70°'),number('right90','90','#right-mark','90°')],['excludeParallelPair']);
extend('rhombus-perpendicular',[...P('ABCD'),line('lineBD','(g.line B D)','s:BD','直线 BD','Line BD'),line('lineAC','(g.line A C)','s:AC','直线 AC','Line AC')],['twoPointsOnAxis']);
extend('equal-distances-axis',[...P('PMAB',{P:'X'}),shapeObject('sAB','side','AB')],['midpointPerpendicular']);
extend('half-a-rectangle',[shapeObject('quadABCD','quad','ABCD'),area('u','u','t:ABC','△ABC 的面积','Area of △ABC'),area('v','v','t:CDA','△CDA 的面积','Area of △CDA'),
  length('b','b','s:AB','长方形的底','Rectangle base'),length('h','h','s:BC','长方形的高','Rectangle height')],['diagonalCongruence','halfRectangle'],{scalarType:'Rat'});
extend('opposite-pairs',[shapeObject('quadABCD','quad','ABCD')],['oppositeLengths']);
extend('circle-chord',[...P('OMAB'),length('u','u','s:MA','半弦 MA','Half-chord MA'),length('v','v','s:MB','半弦 MB','Half-chord MB'),
  length('whole','u+v','s:AB','整条弦 AB','Whole chord AB')],['equalLegs','readEqualLengths','rightSquares','legFromSquares','parts','value','compare'],{scalarType:'Rat'});
for(const [id,measure] of Object.entries({sMO:'3',sAO:'5',sBO:'5',sAM:'u',sBM:'v'})){const obj=inheritedBoards['circle-chord'].byId.get(id);if(obj)obj.magnitude=measure;}
extend('circle-twins',[...P('OPTV',{P:'X',T:'U'}),number('seven','7','s:PT','PT = 7','PT = 7')],['equalLegs','readSegment']);
extend('curtain-compare',[number('knownArea','12','t:ABP','已知帘子面积 12','Known curtain area 12')],['readArea']);
extend('construct-angle-bisector',[...P('AOBP',{P:'X'}),shapeObject('aAOB','corner','AOB')],['bisectsDefinition']);
extend('alternate-interior',[],['readAngle']);

extend('elements-half-segment',[...P('ABMP',{P:'X'}),shapeObject('sAB','side','AB')],['midpointDefinition']);
extend('elements-erect-perpendicular',[...P('ABMP',{P:'X'}),shapeObject('sAB','side','AB')],['straightHalvesPerpendicular']);
