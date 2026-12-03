import {knownFacts,proveNumeric} from '../facts.js';

// Scalar identities are established in Lean from the givens and earlier checked
// steps. A geometry law must first have its own instance, with the chosen operands.
const n=(o)=>'('+o.lean+')';
const zhEn=(zh,en)=>[zh,en];
export const role=(key,kinds,zh,en)=>({key,kinds:kinds.split(' '),label:zhEn(zh,en)});
export const scalarKinds='length angle area number coordinate squareLength';
const amount=role('out',scalarKinds,'要研究的量','Quantity to investigate');
const first=role('a',scalarKinds,'第一个量','First quantity');
const second=role('b',scalarKinds,'第二个量','Second quantity');
const base=role('b','length number','底','Base'),height=role('h','length number','对应的高','Perpendicular height');
const whole=role('out','area','整块面积','Whole area');
function numeric(id,zh,en,noteZh,noteEn,roles,build,options={}) {
  return {id,label:zhEn(zh,en),note:zhEn(noteZh,noteEn),roles,build,numeric:true,...options};
}
function calculation(env) {
  const data=knownFacts(env.level,env.context);
  return goal=>proveNumeric(goal,data,env.evidence);
}
function valueAfter(out,rhs,law,pretty,calc){
  return {claim:out+' = '+rhs,proof:law,preview:pretty,answerLeft:out,
    evaluate:(answer,derived)=>derived+'.trans '+calc(rhs+' = '+answer)};
}
function formula({out,rhs,law,pretty,calc}){
  return valueAfter(out,rhs,law,pretty,calc);
}
const pairDisplay=(args,lang)=>args.map(x=>x.label[lang==='en'?1:0]);
const namedLaw=(name,props)=>'('+name+' '+props.join(' ')+')';
const hypothesis=(type,calc)=>calc(type);

export const numericRules=[
  numeric('ruler','刻度差就是长度','Subtract the two ruler readings','线段跨过的单位间隔数，等于终点刻度减去起点刻度。','Length counts the unit intervals between the two marks.',[
    role('out','length','所量的线段','Measured segment'),role('start','coordinate','起点读数','Starting mark'),role('end','coordinate','终点读数','Ending mark')],
    (x,e)=>{const [o,a,b]=[x.out,x.start,x.end].map(n),calc=calculation(e);
      return formula({out:o,rhs:b+' - '+a,law:namedLaw('Measure.rulerDifference',[hypothesis('RulerReading '+a+' '+b+' '+o,calc)]),pretty:pairDisplay([x.end,x.start],e.lang).join(' − '),calc});}),
  numeric('grid','逐行数方格','Count equal rows','每排的格数乘排数，就是覆盖整个图形的单位方格数。','Multiply the number of rows by the number of tiles in each row.',[
    whole,role('a','number length','行数或长','Rows or length'),role('b','number length','每行格数或宽','Tiles per row or width')],
    (x,e)=>{const o=n(x.out),a=n(x.a),b=n(x.b),calc=calculation(e);
      const eq=o+' = RectArea '+a+' '+b;
      return formula({out:o,rhs:a+' * '+b,law:namedLaw('Measure.rectProduct',[hypothesis(eq,calc)]),pretty:pairDisplay([x.a,x.b],e.lang).join(' × '),calc});}),
  numeric('boundary','长方形的周长','Perimeter of a rectangle','两条长边和两条短边合起来围成一周。','Two lengths and two widths make the boundary.',[
    role('out','length','周长','Perimeter'),role('a','length','一条边','One side'),role('b','length','相邻的边','Adjacent side')],
    (x,e)=>{const o=n(x.out),a=n(x.a),b=n(x.b),calc=calculation(e);
      return formula({out:o,rhs:'2 * ('+a+' + '+b+')',law:'('+hypothesis(o+' = Boundary '+a+' '+b,calc)+').trans ('+(e.board.scalarType==='Nat'?'Measure.boundaryPairs':'Measure.boundaryDouble')+' '+a+' '+b+')',pretty:'2 × ('+pairDisplay([x.a,x.b],e.lang).join(' + ')+')',calc});}),
  numeric('parts','把两部分合起来','Add the two parts','两块恰好拼满整体且内部不重叠，两部分的量可以相加。','Two pieces covering the whole without overlap have additive measures.',[amount,first,second],
    (x,e)=>{const o=n(x.out),a=n(x.a),b=n(x.b),calc=calculation(e);
      const law=namedLaw('Measure.sumOfParts',[hypothesis('Decomposes '+o+' '+a+' '+b,calc)]);
      return formula({out:o,rhs:a+' + '+b,law,pretty:pairDisplay([x.a,x.b],e.lang).join(' + '),calc});},{sameUnits:['out','a','b']}),
  numeric('difference','从整体减去一部分','Subtract a part','已知整体和其中一部分，可以求出另一部分。','Subtract a known part from the whole to find what remains.',[amount,role('all',scalarKinds,'整体','Whole'),role('part',scalarKinds,'减去哪部分？','Part removed')],
    (x,e)=>{const o=n(x.out),a=n(x.all),b=n(x.part),calc=calculation(e);
      const law=namedLaw(e.board.scalarType==='Rat'?'Measure.remainderRat':'Measure.remainderNat',[hypothesis('Decomposes '+a+' '+o+' '+b,calc)]);
      return formula({out:o,rhs:a+' - '+b,law,pretty:pairDisplay([x.all,x.part],e.lang).join(' − '),calc});},{sameUnits:['out','all','part']}),
  numeric('supplement','平角的两部分','Angles on a straight line','一个平角是 180°。已知一部分，另一部分就是补足 180° 的角。','The two parts of a straight angle add to 180°.',[role('out','angle','要找的角','Unknown angle'),role('a','angle','相邻的角','Adjacent angle')],
    (x,e)=>{const o=n(x.out),a=n(x.a),calc=calculation(e);
      return formula({out:o,rhs:'180 - '+a,law:namedLaw('Measure.supplementOther',[hypothesis('Supplementary '+a+' '+o,calc)]),pretty:'180° − '+x.a.label[e.lang==='en'?1:0],calc});}),
  numeric('equalHalves','平分后两份相等','Bisect into equal parts','先确认两份相等，再用总量求其中一份。','Check that the two parts match before halving the total.',[
    amount,role('other',scalarKinds,'另一半','Matching half'),role('all',scalarKinds,'总量','Whole measure')],
    (x,e)=>{const o=n(x.out),b=n(x.other),w=n(x.all),calc=calculation(e);
      const law=namedLaw(e.board.scalarType==='Rat'?'Measure.equalHalfRat':'Measure.halfOfEqualParts',[hypothesis('Decomposes '+w+' '+o+' '+b,calc),calc(o+' = '+b)]);
      return formula({out:o,rhs:w+' / 2',law,pretty:x.all.label[e.lang==='en'?1:0]+' ÷ 2',calc});},{sameUnits:['out','other','all']}),
  numeric('oppositeAngles','对顶角相等','Vertically opposite angles','两个角若与同一个邻角都拼成平角，它们就相等。','Two angles supplementary to the same neighbour are equal.',[
    role('out','angle','第一个角','First angle'),role('other','angle','与它相对的角','Opposite angle'),role('near','angle','共同的邻角','Common neighbouring angle')],
    (x,e)=>{const o=n(x.out),b=n(x.other),k=n(x.near),calc=calculation(e);
      const law=namedLaw('Measure.equalSupplements',[hypothesis('Supplementary '+o+' '+k,calc),hypothesis('Supplementary '+b+' '+k,calc)]);
      return formula({out:o,rhs:b,law,pretty:pairDisplay([x.out,x.other],e.lang).join(' = '),calc});}),
  numeric('angleSum','三个内角拼成平角','Triangle angle sum','通过顶点的平行线把另外两个角移到同一个平角中。','A parallel through the vertex brings the other two angles onto a straight line.',[
    role('a','angle','第一个内角','First interior angle'),role('b','angle','第二个内角','Second interior angle'),role('c','angle','第三个内角','Third interior angle')],
    (x,e)=>{const [a,b,c]=[x.a,x.b,x.c].map(n),calc=calculation(e),sum=a+' + '+b+' + '+c;
      return formula({out:sum,rhs:'180',law:namedLaw('Measure.triangleTurn',[hypothesis('AngleSum '+a+' '+b+' '+c,calc)]),pretty:pairDisplay([x.a,x.b,x.c],e.lang).join(' + ')+' = 180°',calc});}),
  numeric('scaled','按同一比例放大或缩小','Use a scale factor','对应的量按给定的倍数变化。','Corresponding measures change by the stated factor.',[
    amount,role('before',scalarKinds,'原来的量','Original measure'),role('factor','number','倍数','Scale factor')],
    (x,e)=>{const o=n(x.out),b=n(x.before),k=n(x.factor),calc=calculation(e);
      return formula({out:o,rhs:k+' * '+b,law:namedLaw('Measure.scaledValue',[hypothesis('Scaled '+k+' '+b+' '+o,calc)]),pretty:pairDisplay([x.factor,x.before],e.lang).join(' × '),calc});},{sameUnits:['out','before']}),
  numeric('diameter','直径是半径的两倍','Use two radii for a diameter','经过圆心的弦由两条半径组成。','A diameter consists of two radii in a straight line.',[
    role('out','length','直径','Diameter'),role('r','length','半径','Radius')],
    (x,e)=>{const o=n(x.out),r=n(x.r),calc=calculation(e);
      return formula({out:o,rhs:'2 * '+r,law:namedLaw('Measure.diameterTwice',[hypothesis('Diameter '+o+' '+r,calc)]),pretty:'2 × '+x.r.label[e.lang==='en'?1:0],calc});}),
  numeric('triangleArea','三角形的底和高','Base and height of a triangle','高是对面顶点到底边所在直线的垂直距离。','Use the perpendicular distance to the line of the selected base.',[whole,base,height],
    (x,e)=>{const o=n(x.out),b=n(x.b),h=n(x.h),calc=calculation(e);
      const prop='TriangleArea '+o+' '+b+' '+h;
      const proof=namedLaw(e.board.scalarType==='Rat'?'Measure.areaValueRat':'Measure.areaValueNat',[hypothesis(prop,calc)]);
      return formula({out:o,rhs:'('+b+' * '+h+') / 2',law:proof,pretty:pairDisplay([x.b,x.h],e.lang).join(' × ')+' ÷ 2',calc});}),
  numeric('triangleFormula','由割补推出三角形面积','Derive the triangle formula by dissection','拼合或扣除直角三角形，比较两倍面积与底乘高。','Add or subtract the right-triangle pieces and compare twice the area with base times height.',[whole,base,height],
    (x,e)=>{const [o,b,h]=[x.out,x.b,x.h].map(n),calc=calculation(e),p='TriangleArea '+o+' '+b+' '+h;
      return {claim:p,proof:namedLaw('Measure.triangleFromDouble',[calc('2*'+o+' = '+b+'*'+h)]),preview:'2S = '+pairDisplay([x.b,x.h],e.lang).join(' × ')};}),
  numeric('parallelogram','平行四边形的底和高','Area of a parallelogram','沿对角线分出的两块三角形同底等高。','The diagonal splits it into two triangles of equal base and height.',[whole,base,height],
    (x,e)=>{const [o,b,h]=[x.out,x.b,x.h].map(n),calc=calculation(e);
      const law=namedLaw('Measure.parallelogramFromDouble',[calc('2*'+o+' = 2*('+b+'*'+h+')')]);
      return formula({out:o,rhs:b+' * '+h,law,pretty:pairDisplay([x.b,x.h],e.lang).join(' × '),calc});}),
  numeric('trapezium','梯形的两底与高','Area from the two parallel sides','两块三角形的底分别是梯形的两条平行边，高相同。','The component triangles use the two parallel sides and the same perpendicular height.',[
    whole,role('a','length','一条平行边','One parallel side'),role('b','length','另一条平行边','Other parallel side'),height],
    (x,e)=>{const [o,a,b,h]=[x.out,x.a,x.b,x.h].map(n),calc=calculation(e);
      const form='TrapeziumArea '+o+' '+a+' '+b+' '+h;
      const derive=e.evidence!==undefined?calc(form):'(by first | (apply trapeziumByDiagonal <;> assumption) | (apply Measure.swapTrapezium; apply trapeziumByDiagonal <;> assumption) | exact '+calc(form)+')';
      return {claim:form,proof:derive,preview:'2S = ('+pairDisplay([x.a,x.b],e.lang).join(' + ')+') × '+x.h.label[e.lang==='en'?1:0],answerLeft:o,
        evaluate:(v,derived)=>'(Measure.trapeziumValue '+derived+').trans '+calc('(('+a+'+'+b+')*'+h+')/2 = '+v)};}),
  numeric('diagonals','菱形的两条对角线','Area from perpendicular diagonals','两条互相垂直的对角线给出公共底和两段高。','Perpendicular diagonals give a common base and two heights.',[
    whole,role('a','length','一条对角线','One diagonal'),role('b','length','另一条对角线','Other diagonal')],
    (x,e)=>{const [o,a,b]=[x.out,x.a,x.b].map(n),calc=calculation(e),claim='DiagonalArea '+o+' '+a+' '+b;
      const law=e.evidence!==undefined?calc(claim):'(by first | (apply rhombusByDiagonals <;> assumption) | (apply Measure.swapDiagonals; apply rhombusByDiagonals <;> assumption) | exact '+calc(claim)+')';
      return {claim,proof:law,preview:'2S = '+pairDisplay([x.a,x.b],e.lang).join(' × '),answerLeft:o,
        evaluate:(v,h)=>'(Measure.diagonalValue '+h+').trans '+calc('('+a+'*'+b+')/2 = '+v)};}),
  numeric('compare','等量代换与大小比较','Compare using established measures','用已知等式代换，再检验所选的关系。','Substitute known measures and check the chosen relation.',[first,second],
    (x,e)=>{const cmp={eq:'=',ne:'≠',lt:'<',le:'≤',gt:'>',ge:'≥'}[e.state.relation];if(!cmp)throw Error('relation');
      const claim=n(x.a)+' '+cmp+' '+n(x.b);
      return {claim,proof:calculation(e)(claim),preview:pairDisplay([x.a,x.b],e.lang).join(' '+cmp+' ')};},{comparison:true,sameUnits:['a','b']}),
  numeric('value','根据已知条件求值','Calculate from chosen facts','选量、填数，再勾出能支持这个数的条件。','Select a quantity, enter its value and choose the supporting facts.',[amount],
    (x,e)=>{if(!e.value)throw Error('value');const claim=n(x.out)+' = '+e.value;
      return {claim,proof:calculation(e)(claim),preview:x.out.label[e.lang==='en'?1:0]+' = '+e.state.value};},{needsValue:true,explicitEvidence:true}),
];

const labels=(items,e)=>pairDisplay(items,e.lang);
const condition=(p,e)=>hypothesis(p,calculation(e));
const asFormula=(claim,proof,preview)=>({claim,proof,preview});
const sizes=(id,z,e)=>role(id,'area',z,e);
numericRules.push(
  numeric('order','反过来读三点的顺序','Read the point order backwards','换个行走方向，三点的位置保持不变。','Reverse your direction and keep the same three positions.',[
    role('low','coordinate','数轴上较小的位置','Lower position'),role('mid','coordinate','中间的位置','Middle position'),role('high','coordinate','较大的位置','Higher position')],
    (x,e)=>{const [a,m,b]=[x.low,x.mid,x.high].map(n);
      return asFormula(b+' > '+m+' ∧ '+m+' > '+a,namedLaw('Measure.reverseOrder',[condition('OrderedThree '+a+' '+m+' '+b,e)]),labels([x.high,x.mid,x.low],e).join(' → '));}),
  numeric('pastEnd','射线继续，线段到端点为止','Ray and segment endpoints','从起点沿正方向走，超过第二个端点的点仍在射线上。','A point past the far endpoint stays on the ray but is beyond the segment.',[
    role('start','coordinate','起点','Start'),role('end','coordinate','线段另一端','Far endpoint'),role('point','coordinate','要判断的点','Point to locate')],
    (x,e)=>{const [a,b,p]=[x.start,x.end,x.point].map(n),calc=calculation(e);
      return asFormula('OnRightRay '+a+' '+p+' ∧ ¬ InInterval '+a+' '+b+' '+p,namedLaw('Measure.beyondSegment',[calc(a+' ≤ '+b),calc(b+' < '+p)]),labels([x.start,x.end,x.point],e).join(' → '));}),
  numeric('rigidAngle','转动保持角度','A rigid turn preserves the angle','把角的两条边一起转动，开口的大小保持不变。','Turning both arms together preserves their opening.',[
    role('out','angle','转动后的角','Angle after the turn'),role('before','angle','原来的角','Original angle')],
    (x,e)=>{const o=n(x.out),b=n(x.before),calc=calculation(e);
      return formula({out:o,rhs:b,law:namedLaw('Measure.equalAngleValue',[condition('AngleMatch '+o+' '+b,e)]),pretty:labels([x.out,x.before],e).join(' = '),calc});}),
  numeric('missingAngle','由两个内角求第三角','Find the third interior angle','从 180° 中减去另外两个内角。','Subtract the other two angles from 180°.',[
    role('out','angle','要求的内角','Missing angle'),role('a','angle','一个已知角','One known angle'),role('b','angle','另一个已知角','Other known angle')],
    (x,e)=>{const [o,a,b]=[x.out,x.a,x.b].map(n),calc=calculation(e);
      return formula({out:o,rhs:'180-('+a+'+'+b+')',law:namedLaw('Measure.missingInterior',[condition('AngleSum '+a+' '+b+' '+o,e)]),pretty:'180° − ('+labels([x.a,x.b],e).join(' + ')+')',calc});}),
  numeric('exterior','三角形外角定理','Exterior angle theorem','一个外角等于与它不相邻的两个内角之和。','An exterior angle equals the sum of the two remote interior angles.',[
    role('out','angle','外角','Exterior angle'),role('a','angle','一个不相邻的内角','One remote interior angle'),role('b','angle','另一个不相邻的内角','Other remote interior angle'),role('c','angle','外角旁的内角','Adjacent interior angle')],
    (x,e)=>{const [o,a,b,c]=[x.out,x.a,x.b,x.c].map(n),calc=calculation(e);
      return formula({out:o,rhs:a+'+'+b,law:namedLaw('Measure.exteriorFromSums',[condition('AngleSum '+a+' '+b+' '+c,e),condition('Supplementary '+o+' '+c,e)]),pretty:labels([x.a,x.b],e).join(' + '),calc});}),
  numeric('triangleInside','把底边上的两块三角形相加','Add triangles on adjacent bases','确定两块共用的高；它们的底恰好拼成整条底。','The two pieces share a height and their bases join end to end.',[
    whole,sizes('p','第一块三角形','First triangle'),sizes('q','第二块三角形','Other triangle'),role('u','length','第一块的底','First base'),role('v','length','第二块的底','Other base'),height],
    (x,e)=>{const [w,p,q,u,v,h]=[x.out,x.p,x.q,x.u,x.v,x.h].map(n);
      const proof=namedLaw('Measure.innerDissection',[condition('Decomposes '+w+' '+p+' '+q,e),condition('TriangleArea '+p+' '+u+' '+h,e),condition('TriangleArea '+q+' '+v+' '+h,e)]);
      return asFormula('TriangleArea '+w+' ('+u+'+'+v+') '+h,proof,'2S = ('+labels([x.u,x.v],e).join(' + ')+') × '+labels([x.h],e)[0]);}),
  numeric('triangleOutside','从大三角形减去多出的一块','Subtract the extra triangle','高在外面时，大直角三角形包含原三角形和多出的一块。','With an exterior foot, subtract the extra right triangle from the larger one.',[
    whole,sizes('extra','多出的三角形','Extra triangle'),base,role('extraBase','length','延长出的底','Base extension'),height],
    (x,e)=>{const [w,q,b,u,h]=[x.out,x.extra,x.b,x.extraBase,x.h].map(n);
      const proof=namedLaw('Measure.outerDissection',[condition('TriangleArea ('+w+'+'+q+') ('+b+'+'+u+') '+h,e),condition('TriangleArea '+q+' '+u+' '+h,e)]);
      return asFormula('TriangleArea '+w+' '+b+' '+h,proof,'2S = '+labels([x.b,x.h],e).join(' × '));}),
  numeric('reassemble','割补保持面积','Rearrange equal pieces','底下的一块留在原处，移动的拼片前后等积。','Keep the fixed piece and move another piece of equal area.',[
    sizes('out','原图','Original shape'),sizes('after','重拼后的图形','Reassembled shape'),sizes('fixed','固定的拼片','Fixed piece'),sizes('piece','移走的拼片','Piece before moving'),sizes('moved','移到新位置的拼片','Piece in its new position')],
    (x,e)=>{const [w,a,f,p,m]=[x.out,x.after,x.fixed,x.piece,x.moved].map(n),calc=calculation(e);
      return formula({out:w,rhs:a,law:namedLaw('Measure.reassemble',[condition('Decomposes '+w+' '+f+' '+p,e),condition('Decomposes '+a+' '+f+' '+m,e),condition(p+'='+m,e)]),pretty:labels([x.out,x.after],e).join(' = '),calc});}),
  numeric('diagonalInverse','已知菱形面积求对角线','Recover a rhombus diagonal','用两倍面积除以已知的那条对角线。','Divide twice the area by the known diagonal.',[
    role('out','length','要求的对角线','Missing diagonal'),wholeArea(),role('d','length','已知的对角线','Known diagonal')],
    (x,e)=>{const [v,a,d]=[x.out,x.area,x.d].map(n),calc=calculation(e);
      const h=condition('DiagonalArea '+a+' '+v+' '+d,e);
      return formula({out:v,rhs:'(2*'+a+')/'+d,law:namedLaw('Measure.recoverDiagonal',[h,calc(d+' ≠ 0')]),pretty:'2 × '+labels([x.area,x.d],e).join(' ÷ '),calc});}),
  numeric('diagonalTest','比较两倍面积和对角线乘积','Test a diagonal-area formula','分别计算两边。要反驳“一定相等”，只需一个不相等的例子。','Compute both sides. One unequal pair disproves an always-equal claim.',[
    whole,role('a','length','第一条对角线','One diagonal'),role('b','length','第二条对角线','Other diagonal')],
    (x,e)=>{const cmp={eq:'=',ne:'≠',lt:'<',le:'≤',gt:'>',ge:'≥'}[e.state.relation];if(!cmp)throw Error('relation');
      const claim='2*'+n(x.out)+' '+cmp+' '+n(x.a)+'*'+n(x.b);return asFormula(claim,calculation(e)(claim),'2S '+cmp+' '+labels([x.a,x.b],e).join(' × '));},{comparison:true}),
  numeric('areaRatio','同高三角形的面积比等于底边比','Equal-height triangles and base ratios','把一小份面积乘底边所占的份数。','Each base share contributes the same amount of area.',[
    sizes('out','要求的三角形面积','Area to find'),sizes('known','已知三角形的面积','Known triangle area'),sizes('unit','每份面积','Area per share'),
    role('a','number','已知三角形的底占几份','Known base shares'),role('b','number','另一条底占几份','Other base shares')],
    (x,e)=>{const [y,k,u,a,b]=[x.out,x.known,x.unit,x.a,x.b].map(n),calc=calculation(e);
      const law=namedLaw('Measure.scaleRatio',[condition('Scaled '+a+' '+u+' '+k,e),condition('Scaled '+b+' '+u+' '+y,e)]);
      return {claim:a+'*'+y+' = '+b+'*'+k,proof:law,preview:labels([x.a,x.out],e).join(' × ')+' = '+labels([x.b,x.known],e).join(' × '),answerLeft:y,
        evaluate:(v,derived)=>'((show '+a+'*'+y+'='+a+'*'+v+' from '+derived+'.trans '+calc(b+'*'+k+'='+a+'*'+v)+') |> fun h => Measure.cancelLeading '+calc(a+' ≠ 0')+' h)'};}),
  numeric('areaScale','相似图形的面积按比例的平方变化','Area scales by the square of length scale','底和高各乘同一个倍数，面积乘这个倍数的平方。','Base and height both scale, so their product gains the square of the factor.',[
    whole,sizes('small','原三角形的面积','Original area'),base,height,role('sb','length','原来的底','Original base'),role('sh','length','原来的高','Original height'),role('k','number','长度的倍数','Length scale')],
    (x,e)=>{const [w,s,b,h,a,d,k]=[x.out,x.small,x.b,x.h,x.sb,x.sh,x.k].map(n),calc=calculation(e);
      const law=namedLaw('Measure.squaredScale',[condition('TriangleArea '+s+' '+a+' '+d,e),condition('TriangleArea '+w+' '+b+' '+h,e),condition('Scaled '+k+' '+a+' '+b,e),condition('Scaled '+k+' '+d+' '+h,e)]);
      return formula({out:w,rhs:'('+k+'*'+k+')*'+s,law,pretty:labels([x.k,x.k,x.small],e).join(' × '),calc});}),
  numeric('pythDissection','两种拼法都移去相同的四块','Remove the same four triangles','在同样大的方框里移去同样的拼片，留下的面积相等。','Remove the same tiles from equal frames and compare what remains.',[
    sizes('out','斜边上的正方形','Square on the hypotenuse'),sizes('a','一条直角边上的正方形','Square on one leg'),sizes('b','另一条直角边上的正方形','Square on the other leg'),sizes('cut','四块三角形','Four triangle tiles'),sizes('frame','整个方框','Whole frame')],
    (x,e)=>{const [w,a,b,k,f]=[x.out,x.a,x.b,x.cut,x.frame].map(n),calc=calculation(e);
      return formula({out:w,rhs:a+'+'+b,law:namedLaw('Measure.cancelTiles',[condition(f+' = '+a+' + '+k+' + '+b,e),condition('Decomposes '+f+' '+w+' '+k,e)]),pretty:labels([x.a,x.b],e).join(' + '),calc});}),
  numeric('polygonArea','把中心与边连成三角形','Join the centre to the sides','各块的高都是中心到边的垂距；所有底边的和是周长。','The triangles share the apothem as height, and their bases add to the perimeter.',[whole,role('p','length','所有底边的总长','Total length of the bases'),height],
    (x,e)=>{const [w,p,h]=[x.out,x.p,x.h].map(n),calc=calculation(e);
      return formula({out:w,rhs:'('+p+'*'+h+')/2',law:namedLaw('Measure.areaValueNat',[condition('TriangleArea '+w+' '+p+' '+h,e)]),pretty:labels([x.p,x.h],e).join(' × ')+' ÷ 2',calc});}),
  numeric('annulus','圆环面积等于两圆盘的面积差','Subtract the disks','先分别平方半径，再取差；此处面积用 π 平方米作单位。','Square the two radii separately, then subtract. Areas here are in multiples of π.',[
    whole,role('R','length','外圆半径','Outer radius'),role('r','length','内圆半径','Inner radius')],
    (x,e)=>{const [w,R,r]=[x.out,x.R,x.r].map(n),calc=calculation(e);
      return formula({out:w,rhs:R+'*'+R+' - '+r+'*'+r,law:namedLaw('Measure.annulusInPiUnits',[condition('Decomposes ('+R+'*'+R+') '+w+' ('+r+'*'+r+')',e)]),pretty:labels([x.R,x.r],e).join('² − ')+'²',calc});}),
  numeric('inradius','把内切圆半径作三个三角形的高','Use the inradius as a common height','把内心与三个顶点相连，三块的底正好是三条边。','Join the incentre to the vertices. The three bases are the three sides.',[
    role('out','length','内切圆半径','Inradius'),wholeArea(),role('a','length','一条底','First base'),role('b','length','第二条底','Second base'),role('c','length','第三条底','Third base')],
    (x,e)=>{const [r,s,a,b,c]=[x.out,x.area,x.a,x.b,x.c].map(n),calc=calculation(e),p='('+a+'+'+b+'+'+c+')';
      const law=namedLaw('Measure.inscribedRadius',[calc('0 < '+p),condition('TriangleArea '+s+' '+p+' '+r,e)]);
      return formula({out:r,rhs:'(2*'+s+')/'+p,law,pretty:'2 × '+labels([x.area],e)[0]+' ÷ ('+labels([x.a,x.b,x.c],e).join(' + ')+')',calc});}),
  numeric('equalRemainders','从等量中减去等量','Cancel equal areas','先说明两个整体相等，再比较分别移去的面积。','Compare the two wholes and the pieces being removed.',[
    sizes('a','第一块剩余部分','First remainder'),sizes('b','第二块剩余部分','Second remainder'),sizes('k','第一块中移去的面积','First removed area'),sizes('m','第二块中移去的面积','Second removed area')],
    (x,e)=>{const [a,b,k,m]=[x.a,x.b,x.k,x.m].map(n),calc=calculation(e);
      return formula({out:a,rhs:b,law:namedLaw(e.board.scalarType==='Nat'?'Measure.equalRemaindersNat':'Measure.equalRemainders',[condition(k+'='+m,e),condition(a+'+'+k+'='+b+'+'+m,e)]),pretty:labels([x.a,x.b],e).join(' = '),calc});}),
  numeric('arcPair','圆周角等于所对弧的一半','Use half the intercepted arc','两个角各自所对的弧合起来绕圆一圈。','The two intercepted arcs together make one full turn.',[
    role('a','angle','第一个圆周角','First inscribed angle'),role('b','angle','另一个圆周角','Other inscribed angle'),role('one','angle','第一角所对的弧','Arc intercepted by the first angle'),role('two','angle','第二角所对的弧','Arc intercepted by the other angle')],
    (x,e)=>{const [a,b,p,q]=[x.a,x.b,x.one,x.two].map(n);
      return asFormula(a+'+'+b+'=180',namedLaw('Measure.inscribedOpposite',[condition('InscribedArc '+a+' '+p,e),condition('InscribedArc '+b+' '+q,e),condition(p+'+'+q+'=360',e)]),labels([x.a,x.b],e).join(' + ')+' = 180°');})
);
function wholeArea(){return role('area','area','图形面积','Area of the shape');}
numericRules.push(numeric('squareComparison','用两条直角边求斜边的平方','Find the hypotenuse square from the legs',
  '只把两条直角边的平方相加。','Add the squares of the two legs.',[
    role('out','squareLength','斜边的平方','Hypotenuse square'),role('a','length','一条直角边','First leg'),role('b','length','另一条直角边','Other leg')],
  (x,e)=>{const [o,a,b]=[x.out,x.a,x.b].map(n),calc=calculation(e);
    return formula({out:o,rhs:a+'*'+a+'+'+b+'*'+b,law:namedLaw('Measure.hypotenuseSquare',[condition('RightSquare '+o+' '+a+' '+b,e)]),pretty:labels([x.a,x.b],e).join('² + ')+'²',calc});}));

numericRules.push(numeric('circumferenceScale','所有圆的周长与直径之比相同','Use the common circumference-to-diameter ratio',
  '先比较直径，再说明两个圆的周长为什么也按同一倍数变化。','Compare the diameters; both circumferences have the same factor π.',[
    role('c','length','第一个圆的周长','First circumference'),role('d','length','它的直径','Its diameter'),
    role('C','length','第二个圆的周长','Second circumference'),role('D','length','它的直径','Its diameter')],
  (x,e)=>{const [c,d,C,D]=[x.c,x.d,x.C,x.D].map(n),k=e.value;if(!k)throw Error('value');
    const proof=namedLaw('Measure.circumferenceScale',[condition('CircumferenceInPi '+c+' '+d,e),condition('CircumferenceInPi '+C+' '+D,e),condition('Scaled '+k+' '+d+' '+D,e)]);
    return asFormula('Scaled '+k+' '+c+' '+C,proof,labels([x.C,x.c],e).join(' ÷ ')+' = '+e.state.value);},{needsValue:true}));
