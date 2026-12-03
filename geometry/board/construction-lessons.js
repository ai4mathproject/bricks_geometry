import {point,points,line,named,shapeObject,number,length,area,angle,lesson} from './objects.js';
const V=(kind,id,names={})=>shapeObject(id,kind,id,names);
const G=(pts,shapes,rules,options={})=>lesson([...points(pts,options.names),...shapes],rules.split(' '),options);
const side=(id,aliases={})=>V('side',id,aliases);
const tri=(id,aliases={})=>V('triangle',id,aliases);
const ang=(id,aliases={})=>V('corner',id,aliases);
const quad=(id,aliases={})=>V('quad',id,aliases);
const metricSide=(id,value,names={})=>({...side(id,names),magnitude:value});
const ln=(id,term,anchor,z=id,en=z)=>line(id,term,anchor,z,en);
const obj=(id,kind,term,anchor,zh,en)=>named(id,kind,term,anchor,zh,en);
const edgeLine=(id,aliases={})=>ln(id,'(g.line '+[...id].map(p=>aliases[p]||p).join(' ')+')','s:'+id,'直线 '+id,'Line '+id);
const axes=(id,ends,names={})=>ln(id,'(g.bisector '+[...ends].map(p=>names[p]||p).join(' ')+')','#'+id,ends+' 的中垂线','Perpendicular bisector of '+ends);
const givenLine=(id,z=id,en=z)=>ln(id,id,'#line-'+id,z,en);
const PtoX={P:'X'};
const Psub={P:'P₀'};
const OT={T:'T₀'};
const circle=(id,term,anchor,z,e)=>obj(id,'circle',term,anchor,z,e);
const effect=(id,term,anchor,z,e)=>obj(id,'map',term,anchor,z,e);
const vmag=(id,term,anchor,z,e)=>obj(id,'magnitude',term,anchor,z,e);
const region=(id,term,anchor,z,e)=>obj(id,'region',term,anchor,z,e);
const pythParts=(names={},meas=['6','8','c'])=>[metricSide('AB',meas[0],names),metricSide('AC',meas[1],names),metricSide('BC',meas[2],names),tri('ABC',names)];
const innerAngles=(ids,names)=>ids.map(i=>ang(i,names));
export const constructionLessons={
  'on-or-off':G('AB',[givenLine('l','直线 l','Line l')],'differentPoints transportIncidence'),
  'two-meetings':G('AB',[givenLine('r'),givenLine('s')],'noSecond linesThroughPair differentPoints'),
  'protractor-scale':G('ABC',[ang('ABC'),ang('BAC'),ang('BCA'),
    number('inner','60','#inner-60','与右侧零刻度同圈的 60°','60° on the scale starting at the right'),
    number('outer','120','#outer-120','另一圈的 120°','120° on the other scale'),angle('measure','angle','a:ABC','∠ABC 的度数','Measure of ∠ABC')],'readProtractor'),
  'parallel-postulate':G('P',[ln('l','l','#base-line','原直线 l','Original line l'),ln('r','r','#line-r','小明画的 r','Line r'),ln('s','s','#line-s','小丽画的 s','Line s')],'parallelUnique',{names:{P:'p'}}),
  'compass-equilateral':G('ABC',[side('AB'),side('AC'),side('BC'),circle('circleA','(⟨A,g.length A B⟩ : Circle P S)','#circle-a','以 A 为圆心的圆','Circle centred at A'),
    circle('circleB','(⟨B,g.length A B⟩ : Circle P S)','#circle-b','以 B 为圆心的圆','Circle centred at B')],'radiusLength'),
  'perpendicular-bisector':G('ABP',[side('AB',Psub),side('AP',Psub),side('BP',Psub)],'axisLengths axisLocus',{names:Psub}),
  'angle-bisector-distance':G('AOBPFG',[...innerAngles(['AOB','BOP','AOP'],PtoX),side('PF',PtoX),side('PG',PtoX)],'feetOnBisector footLocus',{names:PtoX}),
  'construct-bisector':G('ABCD',[side('AB'),side('AC'),side('BC'),side('AD'),side('BD'),ln('chord','chord','s:CD','直线 CD','Line CD')],'twoPointsOnAxis axisLengths'),
  'construct-parallel-through-point':G('ABXYP',[side('AB',Psub),side('XY',Psub),givenLine('l'),axes('m','AB'),axes('n','XY')],'midOnAxis axisPerpendicular doublePerpendicular',{names:Psub}),
  'square-family':G('ABCD',[quad('ABCD'),quad('ADCB'),...innerAngles(['DAB','ABC','BCD','CDA']),...['AB','BC','CD','DA','AC'].map(s=>side(s)),
    number('five','5','l:5','标出的边长 5','Marked length 5')],'rectangleFromCorner rhombusFromSides oppositeSideValue'),
  'curtain-outside':G('ABC',[tri('ABC'),metricSide('AB','6'),metricSide('AC',null),metricSide('BC',null),
    obj('CH','metricHeight','g.lineDistance C (g.line A B)','s:CH','CH（垂线段）','Perpendicular CH'),
    obj('CA','metricHeight','g.length C A','s:AC','斜边 CA','Sloping side CA'),
    number('six','6','l:6 cm','底边读数 6','Base reading 6'),number('four','4','l:4 cm','高度读数 4','Height reading 4')],'areaByBase'),
  'butterfly-wings':G('ABCDO',[tri('ABD'),tri('ABC'),tri('AOD'),tri('BOC'),side('AB'),side('CD'),edgeLine('DC'),
    area('x','x','t:AOD','左翼面积','Left wing'),area('y','y','t:BOC','右翼面积','Right wing'),area('cap','common','t:AOB','共有的面积','Common area')],'railAreas equalUncovered',{ends:'dc'}),
  'sim-parallel':G('ABCDE',[tri('ADE'),tri('ABC'),tri('BDE'),metricSide('AD','4'),metricSide('AB','6'),metricSide('AE','x'),metricSide('AC','9'),
    length('AEvalue','x','s:AE','AE 的长度','Length of AE')],'parallelSimilar similarRatio value',{scalarType:'Rat'}),
  'sim-midline':G('ABCDE',[tri('ABC'),tri('ADE'),side('DE'),side('BC'),side('AB'),side('AC'),
    number('eighteen','18','s:BC','BC 的读数 18','BC measures 18')],'midlineLength midlineParallel'),
  'pyth-ladder':G('ABC',pythParts(),'rightSquares legRoot',{scalarType:'Rat'}),
  'pyth-converse':G('ABC',pythParts({},['6','8','10']),'rightFromSides',{scalarType:'Rat'}),
  'pyth-distance':G('MAP',[metricSide('MP','3',PtoX),metricSide('MA','4',PtoX),metricSide('PA','d',PtoX),tri('MPA',PtoX),
    obj('footSq','squareLength','(3:Rat)*3','s:MP','PM 的平方','PM squared'),obj('slantSq','squareLength','d*d','s:PA','PA 的平方','PA squared')],'rightSquares compare',{names:PtoX,scalarType:'Rat'}),
  'circle-tangent':G('OT',[ln('tangent','l','#tangent','过 T 的直线','Line through T'),
    circle('disk','(⟨O,g.length O T₀⟩ : Circle P S)','#circle','以 O 为圆心的圆','Circle centred at O'),
    obj('radSq','squareLength','(3:Nat)*3','s:OT','OT 的平方','OT squared'),obj('outsideSq','squareLength','opSq','s:OP','OP 的平方','OP squared'),
    length('radius','3','s:OT','半径 OT','Radius OT'),length('leg','4','s:TP','切线段 TP','Tangent segment TP')],'tangentUnique squareComparison compare',{names:OT,scalarType:'Nat'}),
  'circle-thales':G('AOBP',[side('AB',PtoX),side('AP',PtoX),side('BP',PtoX),ang('APB',PtoX),ang('PAB',PtoX),ang('ABP',PtoX),{...tri('ABP',PtoX),id:'triangleABP'}],'diameterAngle',{names:PtoX}),
  'disk-bounds':lesson([region('inner','inner','#inner','内接正方形','Inscribed square'),region('disk','disk','#disk','圆盘','Disk'),region('outer','outer','#outer','外切正方形','Circumscribed square'),
    number('diameter','8','#diameter','直径 8','Diameter 8'),number('radius','4','#radius','半径 4','Radius 4')],['regionBounds','regionSquare']),
  'disk-limit':lesson([obj('inner','sequence','bounds.lower','#inner','内接多边形的面积序列','Areas of the inscribed polygons'),
    obj('outer','sequence','bounds.upper','#outer','外切多边形的面积序列','Areas of the circumscribed polygons'),
    vmag('disk','disk','#disk','圆盘面积','Area of the disk'),vmag('r','r','#radius','半径 r','Radius r'),vmag('half','halfCirc','#half-circ','半圆周长','Half the circumference'),
    vmag('pi','pi','#pi','圆周率 π','π')],['squeezeBounds','replaceFactor']),
  'loci-midperp':G('ABP',[side('AB',PtoX),side('AP',PtoX),side('BP',PtoX)],'axisLocus axisLengths',{names:PtoX}),
  'loci-circum':G('ABCO',[tri('ABC'),tri('ABO'),side('AB'),side('BC'),side('AC')],'twoAxes thirdAxis axisLengths'),
  'loci-angle':G('AVBPFK',[...innerAngles(['AVB','AVP','PVB'],{V:'O',P:'X'}),side('PF',{P:'X'}),side('PK',{P:'X'})],'footLocus feetOnBisector',{names:{V:'O',P:'X'}}),
  'loci-inc':G('ABCI',innerAngles(['BAC','ABC','ACB','BAI','CBI'],{}),'bisectorDistances distancesBisect'),
  'medians-two':G('ABCG',[tri('ABC'),tri('BCA'),point('M','(g.midpoint B C)'),point('N','(g.midpoint A C)'),
    length('GM','4','s:GM','GM 的长度','Length of GM')],'identifyCentroid medianRatio'),
  'medians-third':G('ABCGX',[tri('ABC'),tri('CAB'),tri('BAC'),point('M','(g.midpoint B C)'),point('N','(g.midpoint C A)'),point('L','(g.midpoint A B)')],'identifyCentroid sameCentroid'),
  'medians-outer':G('AVWBC',[side('VA'),side('AW'),side('BC'),side('VW')],'midpointDefinition'),
  'medians-ortho':G('UVWH',[tri('VWU',{V:'U',W:'V',U:'W'}),ln('a','a','#alt-a','从 A 作的高','Altitude from A'),ln('b','b','#alt-b','从 B 作的高','Altitude from B'),ln('c','c','#alt-c','从 C 作的高','Altitude from C')],'outerAltitudes',{names:{V:'U',W:'V',U:'W'}}),
  'medians-where':G('ABCHO',[tri('ABC'),point('M','(g.midpoint B C)'),...['AB','AC','BC'].map(s=>({...edgeLine(s),id:'line'+s})),side('BC'),side('AB')],'uniqueCrossing hypMidCentre'),
  'classic-detour':G('BCD',[tri('BCD'),tri('BDC'),metricSide('BC','bc'),metricSide('BD','bd'),
    angle('part','small','a:ACD','∠ACD','Angle ACD'),angle('Dangle','atD','a:BDC','∠BDC','Angle BDC'),angle('Cangle','whole','a:BCD','∠BCD','Angle BCD'),
    length('direct','bc','s:BC','直线段 BC 的长度','Length of BC'),length('bent','ba+ac','t:BAC','折线 BA、AC 的总长','Path BA + AC')],'largerAngleSide compare',{scalarType:'Rat'}),
  'classic-midpoints':G('ABCDEFGH',[quad('ABCD'),quad('EFGH'),tri('BAC'),tri('DCA'),tri('CBD'),tri('ADB'),...['EF','GH','FG','HE','AC','BD','AB','BC','CD','DA'].map(s=>side(s)),
    ...['EF','GH','FG','HE','AC','BD'].map(s=>({...edgeLine(s),id:'line'+s}))],'midlineParallel parallelCommon',{similarity:'s'}),
  'euler-excentre':G('ABCJ',innerAngles(['BAC','ABC','ACB','BAJ'],{}),'bisectorDistances distancesBisect'),
  'euler-nine':G('HON',[circle('outer','(⟨O,g.unit 10⟩ : Circle P S)','#outer','外接圆','Circumcircle'),
    circle('nine','(half.imageCircle ⟨O,g.unit 10⟩)','#nine','九点圆','Nine-point circle'),
    effect('half','half','#nine','以 H 为中心缩小一半','Half-scale about H'),number('oldR','10','#outer-radius','外接圆半径','Circumradius'),number('newR','r','#nine-radius','九点圆半径','Nine-point radius')],'halfCentre halfRadius',{names:{N:'(half.map O)'},scalarType:'Rat'}),
  'euler-feet':G('ZXF',[circle('circle','circle','#outer','外接圆','Circumcircle'),
    circle('nine','(half.imageCircle circle)','#nine','九点圆','Nine-point circle'),ln('axis','axis','#mirror','过 O 的镜轴','Mirror line through O'),
    effect('half','half','#nine','从 H 缩小一半','Half-scale about H')],'mirrorCircle imageCircle')
};
