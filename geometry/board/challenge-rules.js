import {knownSimilarity} from './similarity.js';
import {readBinders} from '../facts.js';
import {role} from './numbers.js';
import {applyLaw,fact,record} from './geometry-rules.js';

const field=role;
const name=o=>'('+o.lean+')';
const triple=v=>'⟨'+v.join(',')+'⟩';
const angle=v=>'g.angle '+v.join(' ');
const eq=(a,b)=>a+' = '+b;
const both=(x,e,claim,proof)=>record(claim,proof,Object.values(x),e);
function rule(id,z,en,tip,hint,roles,build,options={}){
  return {id,label:[z,en],note:[tip,hint],roles,build,...options};
}
const group=field('cells','cells','要数的拼图','Group of tiles');
const short=field('short','number','一条短边上的颗数','Count on a short side');
const long=field('long','number','一条长边上的颗数','Count on a long side');
const beads=field('total','number','整圈的珠子数','Beads in the whole frame');
const strip=(k,z,en)=>field(k,'area',z,en);
const len=(k,z,en)=>field(k,'length',z,en);
const face=(k,z,en)=>field(k,'triangle',z,en);
const pin=(k,z,en)=>field(k,'point',z,en);
const corner=(k,z,en)=>field(k,'corner',z,en);
const pair=[face('left','第一个三角形','First triangle'),face('right','与它比较的三角形','Triangle to compare')];
const pts=(o)=>o.vertices;
function countRule(id,label,en,tip,note,term){
  return rule(id,label,en,tip,note,[group],(x,e)=>{
    const claim=term(name(x.cells))+' = '+e.value;
    const layout=readBinders(e.level.theorem).filter(b=>/=\s*\[/.test(b.type)).map(b=>b.name);
    const reduce=layout.length?'first | decide | (simp only ['+layout.join(', ')+'] <;> decide)':'decide';
    return both(x,e,claim,'(by '+reduce+')');
  },{needsValue:true,answerType:'Nat'});
}

function rayData(e){
  return readBinders(e.level.theorem).flatMap(b=>{
    const m=/^g\.between (\w+) (\w+) (\w+)$/.exec(b.type);
    return m?[[m[1],m[2],m[3],b.name],[m[3],m[2],m[1],'(rules.betweenReverse '+b.name+')']]:[];
  });
}
// An angle arm may end at the nearer cut point. Extend that ray with a checked
// betweenness fact before looking for earlier angle equalities.
function extendedAngle([a,v,b],rays){
  const steps=['(rfl : '+angle([a,v,b])+' = '+angle([a,v,b])+')'];
  const l=rays.find(([p,m])=>p===v&&m===a),r=rays.find(([p,m])=>p===v&&m===b);
  if(l){steps.push('((turn.along (x:='+b+') '+l[3]+').symm)');a=l[2];}
  if(r){steps.push('(rules.turnAngle ((turn.along (x:='+a+') '+r[3]+').symm))');b=r[2];}
  return {at:angle([a,v,b]),proof:steps.reduce((lhs,rhs)=>'('+lhs+'.trans '+rhs+')')};
}
function orientedEquality(a,b){
  const type=eq(a,b);
  return '(show '+type+' from by first | rfl | assumption | (symm; assumption) | (simp only [rules.angleReverse] at * <;> first | rfl | assumption | (symm; assumption) | exact Eq.trans (b:=g.degrees 90) (by assumption) (Eq.symm (by assumption))))';
}
function compareAngles(a,b,rays){
  const u=extendedAngle(a,rays),v=extendedAngle(b,rays);
  return '('+u.proof+'.trans ('+orientedEquality(u.at,v.at)+'.trans '+v.proof+'.symm))';
}
function correspondence(x,e){
  const left=pts(x.left),right=pts(x.right),match=[...(e.state.match||'')];
  if(match.length!==3||new Set(match).size!==3||!match.every(v=>right.includes(v)))throw Error('correspondence');
  return [left,match];
}
function aa(x,e){
  const [l,r]=correspondence(x,e),rays=rayData(e),prop=v=>'Proper g '+triple(v);
  const at=(i)=>{
    const indices=[[1,0,2],[0,1,2],[0,2,1]][i];
    return compareAngles(indices.map(k=>l[k]),indices.map(k=>r[k]),rays);
  };
  const conditions=fact(prop(l),e)+' '+fact(prop(r),e);
  const indices=[x.one,x.two].map(c=>{
    const v=pts(c);
    if(!v.every(p=>l.includes(p)))throw Error('firstPart');
    return l.indexOf(v[1]);
  }).sort();
  if(indices[0]===indices[1])throw Error('twoAngles');
  const method={'01':'aaAtStart','02':'aa','12':'aaAtEnds'}[indices.join('')];
  const proof='(rules.'+method+' '+conditions+' '+at(indices[0])+' '+at(indices[1])+')';
  return both(x,e,'Similar g '+triple(l)+' '+triple(r),proof);
}

export const challengeRules=[
  countRule('tileCount','逐排数方砖','Count the tiles by rows','先选要数的那一片，再数一共有几块。','Choose a tiled region and count the tiles it contains.',s=>s+'.length'),
  countRule('exposedCount','只数露在外面的边','Count exposed tile edges','一条边的另一侧没有砖，才计入外沿。','Count a side if there is no neighbouring tile across it.',s=>'exposedEdges '+s),
  rule('tileSide','从每块的面积找边长','Recover a square tile side','总面积除以砖数，再找哪个数的平方等于这一块的面积。','Divide by the number of tiles and find the side whose square is that area.',[
    group,strip('area','拼图的总面积','Tiled area'),len('edge','一块砖的边长','One tile side')],(x,e)=>{
      const n=name(x.cells)+'.length',a=name(x.area),s=name(x.edge),v=e.value;
      const proof='(by apply Measure.areaOfTiles (count:='+n+') (total:='+a+') <;> first | assumption | (simp_all only <;> grind))';
      return both(x,e,eq(s,v),proof);
    },{needsValue:true}),
  rule('tileBorder','用短边的条数求周长','Scale the exposed-edge count','外沿每条短边都等长，把条数乘以一条的长度。','Multiply the number of exposed edges by the length of one.',[
    group,len('out','整圈的周长','Whole perimeter'),len('edge','一条短边','One tile edge')],(x,e)=>{
      const lhs=name(x.out),rhs='(exposedEdges '+name(x.cells)+' : Rat) * '+name(x.edge);
      const claim=eq(lhs,rhs);
      return {...both(x,e,claim,'(by assumption)'),answerLeft:lhs,evaluate:(v,h)=>'('+h+'.trans (show '+rhs+'='+v+' from by (simp_all only <;> grind)))'};
    }),
  rule('changedFrame','比较两圈周长的变化','Compare the changes to the two perimeters','认准原画框和新画框，一组对边缩短，另一组对边加长。','Match the before and after frames. Each change happens on a pair of opposite sides.',[
    field('old','frame','原画框','Original frame'),field('new','frame','新画框','New frame'),
    field('cut','number','每条边减少的长度','Loss per side'),field('gain','number','每条边增加的长度','Gain per side')],(x,e)=>{
      const [a,b]=x.old.sides,[c,d]=x.new.sides,cut=name(x.cut),grow=name(x.gain);
      const claim=eq('Boundary '+c+' '+d+'+2*'+cut,'Boundary '+a+' '+b+'+2*'+grow);
      return both(x,e,claim,applyLaw('Measure.boundaryChange',{a,b,c,d,cut,grow},e));
    }),
  rule('frameCorners','把重复数的角补回去','Account for double-counted corners','每个角属于两条边，在整圈中却只有一颗珠子。','A corner belongs to two side counts but contributes one bead to the frame.',[beads,long,short],
    (x,e)=>both(x,e,'2*'+name(x.long)+'+2*'+name(x.short)+'='+name(x.total)+'+4',applyLaw('Measure.frameCorners',{long:name(x.long),short:name(x.short),total:name(x.total)},e))),
  rule('frameShares','把长边换成两份短边','Count each long side as two shares','若长边颗数是短边的两倍，把四个边上的计数都换成同一种份数。','If a long side has twice the short-side count, express all four counts in short-side shares.',[beads,long,short],
    (x,e)=>both(x,e,'6*'+name(x.short)+'='+name(x.total)+'+4',applyLaw('Measure.frameBeads',{long:name(x.long),short:name(x.short),total:name(x.total)},e))),
  rule('baseAngleReadings','等腰三角形的底角相等','Equal legs give equal base angles','分别点两个底角，检查它们对着的边是否等长。','Pick the two base angles and check that their opposite sides match.',[
    field('a','angle','一个底角','One base angle'),field('b','angle','另一个底角','Other base angle')],(x,e)=>{
      const [s,q,r]=pts(x.a),[u,v,w]=pts(x.b);
      if(u!==s||v!==r||w!==q)throw Error('correspondence');
      const left=fact(eq(angle([s,q,r]),'g.degrees '+name(x.a)),e),right=fact(eq(angle([s,r,q]),'g.degrees '+name(x.b)),e);
      const legs=fact(eq('g.length '+s+' '+q,'g.length '+s+' '+r),e);
      return both(x,e,eq(name(x.a),name(x.b)),'(rules.equalDegrees ('+left+'.symm.trans ((rules.equalBaseAngles '+legs+').trans '+right+')))');
    }),
  rule('straightHalvesPerpendicular','两个相等的邻角组成平角','Equal adjacent angles form two right angles','先确认三点共线且中间点正确，再把平角分为两个相等的角。','Identify the middle point between the endpoints and the line that bisects the straight angle.',[
    field('base','side','原直线上的线段','Segment on the straight line'),pin('mid','直线上的分点','Point dividing the segment'),pin('off','新射线上的一点','Point on the new ray')],(x,e)=>{
      const [a,b]=pts(x.base),m=name(x.mid),v=name(x.off);
      return both(x,e,'g.perpendicular (g.line '+m+' '+v+') (g.line '+a+' '+b+')',applyLaw('rules.perpOfBisectedStraight',{a,m,b,x:v},e));
    }),
  rule('rectangleMeasure','用相邻两边求长方形面积','Measure a rectangle by adjacent sides','选一块长方形，再选它的两条边长。','Select a rectangular piece and the lengths of adjacent sides.',[
    strip('out','哪块长方形？','Rectangular piece'),len('a','一条边的长度','One side length'),len('b','相邻边的长度','Adjacent side length')],(x,e)=>{
      const s=name(x.out),a=name(x.a),b=name(x.b);
      return both(x,e,s+'='+a+'*'+b,applyLaw('Measure.rectProduct',{s,a,b},e,'(unfold RectArea at *; grind)'));
    }),
  rule('squarePieces','把四块面积相加','Add the four areas','选出两块正方形和两块长方形。长方形转向后仍可用同样的长和宽。','Select the two squares and the two strips. Turning a rectangle leaves its area unchanged.',[
    strip('out','整个正方形','Whole square'),strip('p','第一块正方形','First small square'),strip('q','另一块正方形','Other square'),
    strip('x','一个长方形','One strip'),strip('y','另一个长方形','Other strip'),len('a','第一段边','First side segment'),len('b','另一段边','Other segment')],(x,e)=>{
      const names=Object.fromEntries(Object.entries(x).map(([k,v])=>[k==='out'?'s':k,name(v)])),{s,a,b}=names;
      return both(x,e,s+'='+a+'*'+a+'+2*('+a+'*'+b+')+'+b+'*'+b,applyLaw('Measure.squareByParts',names,e,'(unfold RectArea at *; grind)'));
    }),
  rule('expandedSquare','把边长之和分别相乘','Multiply the two sums for the side lengths','先确认整块面积等于边长乘边长，再展开乘法。','Establish the whole area as side times side, then distribute the factors.',[
    strip('out','整块面积','Whole area'),len('a','边的一段','One segment'),len('b','边的另一段','Other segment')],(x,e)=>{
      const o=name(x.out),a=name(x.a),b=name(x.b),size=fact(o+'=RectArea ('+a+'+'+b+') ('+a+'+'+b+')',e);
      return both(x,e,o+'='+a+'*'+a+'+2*('+a+'*'+b+')+'+b+'*'+b,'('+size+'.trans (by unfold RectArea; grind))');
    }),
  rule('doubleArc','把一个圆周角加倍','Double one inscribed angle','认清所选顶点看到的是哪一段弧。圆周角的两倍等于这段弧的度数。','Trace the arc opposite the selected vertex. Twice the inscribed angle equals the measure of that arc.',[
    field('arc','arc','所对的弧','Intercepted arc'),pin('x','圆周角的顶点','Inscribed angle vertex')],(x,e)=>{
      const [a,b]=x.arc.ends,p=name(x.x),arc=name(x.arc),v='('+angle([a,p,b])+')';
      return both(x,e,'turn.add '+v+' '+v+'='+arc+'.sweep','('+arc+'.inscribed '+fact(arc+'.sees '+p,e)+')');
    }),
  rule('equalDoubles','两倍相等，原来的角也相等','Cancel equal doubles','先说明两个角加倍后都等于所选弧的度数。','First show that the two doubles both equal the measure of the selected arc.',[
    corner('first','第一个角','First angle'),corner('second','另一个角','Other angle'),field('arc','arc','共同的弧','Common arc')],(x,e)=>{
      const a=angle(pts(x.first)),b=angle(pts(x.second)),arc=name(x.arc)+'.sweep';
      const doubled=v=>fact('turn.add ('+v+') ('+v+')='+arc,e);
      return both(x,e,eq(a,b),'(turn.cancelDouble ('+doubled(a)+'.trans '+doubled(b)+'.symm))');
    }),
  rule('oneArc','同弧所对的圆周角相等','Inscribed angles intercepting one arc','选一段弧和两个看这段弧的顶点。顶点要在圆周上，并且都在所选弧以外。','Select an arc and two viewing vertices. Each vertex must lie on the circle outside the chosen arc.',[
    field('arc','arc','所对的弧','Intercepted arc'),pin('x','一个顶点','One viewing vertex'),pin('y','另一个顶点','Other viewing vertex')],(x,e)=>{
      const [a,b]=x.arc.ends,arc=name(x.arc),p=name(x.x),q=name(x.y);
      return both(x,e,eq(angle([a,p,b]),angle([a,q,b])),'('+arc+'.equalAngles '+fact(arc+'.sees '+p,e)+' '+fact(arc+'.sees '+q,e)+')');
    }),
  rule('angleSimilarity','两对角相等，两个三角形相似','Two matching angles give similarity','先配对顶点。检查其中两对角相等后，第三对角也随之确定。','Match the vertices. Two established angle pairs determine the third.',[...pair,corner('one','第一个三角形上的一个已知角','One established angle on the first triangle'),corner('two','第一个三角形上的另一个已知角','Another established angle on the first triangle')],aa,{correspondence:true}),
  rule('throughSimilar','通过同一个三角形比较相似关系','Link similarities through a common triangle','选出已经比较过的共同图形，再给首尾两个三角形配对。','Select the triangle used in both comparisons and match the two end triangles.',[
    ...pair,face('middle','共同参照的三角形','Common reference triangle')],(x,e)=>{
      const [l,r]=correspondence(x,e),m=pts(x.middle),left=knownSimilarity(l,m),right=knownSimilarity(r,m);
      return both(x,e,'Similar g '+triple(l)+' '+triple(r),'(('+left+').trans ('+right+').symm)');
    },{correspondence:true}),
  rule('measureFace','给三角形选底和对应的高','Measure a triangle with its base and height','换底时要重新找垂直于这条底边的高。','When you change the base, select the matching perpendicular height.',[
    strip('face','哪块三角形？','Which triangle?'),len('base','所选底边','Selected base'),len('height','对应的高','Matching altitude')],(x,e)=>{
      const sides=pts(x.base)||[],vertices=pts(x.face);
      if(sides.length!==2||!sides.every(v=>vertices.includes(v)))throw Error('base');
      const [a,b]=sides,v=vertices.find(p=>p!==a&&p!==b),o=name(x.face),base=name(x.base),h=name(x.height);
      return both(x,e,'TriangleArea '+o+' '+base+' '+h,applyLaw('scale.measureTriangle rules',{a,b,x:v,area:o,base,height:h},e));
    }),
  rule('bisectorReadings','角平分线上的点到两边等距，反过来也成立','Use both directions of the angle-bisector locus','选择角内的一点，分别找它到两边的垂直距离。','Pick a point inside the angle and its two perpendicular distances to the arms.',[
    corner('corner','要平分的角','Angle to bisect'),pin('x','角内的一点','Point inside'),len('one','到第一条边的垂距','Distance to the first arm'),len('two','到另一条边的垂距','Distance to the other arm')],(x,e)=>{
      const [a,o,b]=pts(x.corner),p=name(x.x),k=name(x.one),m=name(x.two),dist=v=>'g.lineDistance '+p+' (g.line '+o+' '+v+')';
      const prop='Bisects g '+[a,o,b,p].join(' '),inside=fact('g.insideAngle '+[a,o,b,p].join(' '),e);
      const read=(v,n)=>fact('scale.length ('+dist(v)+')='+n,e);
      return both(x,e,prop+' ↔ '+k+'='+m,'((rules.angleLocus '+inside+').trans (scale.sameReadings '+read(a,k)+' '+read(b,m)+'))');
    }),
  rule('heightProportion','两次换底，把等高写成边的比例','Change bases to turn equal heights into a side ratio','每块三角形都要先用两种底和高写出面积，再比较两条垂距。','Establish each triangle area using two different bases, then compare the perpendicular distances.',[
    strip('left','第一块三角形','First triangle'),strip('right','另一块三角形','Other triangle'),len('h','两块共用的高','Common height'),
    len('k','第一块换底后的高','New height of first triangle'),len('m','另一块换底后的高','New height of other triangle')],(x,e)=>{
      const h=x.h.lean,k=x.k.lean,m=x.m.lean,left=x.left.lean,right=x.right.lean;
      const p=x.left.bases[h],q=x.right.bases[h],u=x.left.bases[k],v=x.right.bases[m];
      if(![p,q,u,v].every(Boolean))throw Error('base');
      return both(x,e,k+'='+m+' ↔ '+p+'*'+v+'='+q+'*'+u,
        applyLaw('Measure.equalHeightsIffRatio',{left,right,p,q,u,v,h,k,m},e));
    })
];
