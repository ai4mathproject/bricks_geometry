import {lesson,named,point,length,area,angle,number,shapeObject} from './objects.js';

const make=(scalarType,objects,rules,extra={})=>lesson(objects,rules.split(' '),{scalarType,...extra});
const edge=(id,term)=>length(id,term,'s:'+id,id);
const face=(id,term)=>area(id,term,'t:'+id,'△'+id+' 的面积','Area of △'+id);
const region=(id,term,zh,en)=>area(id,term,'#'+id,zh,en);
const magnitude=(id,kind,term)=>({...shapeObject(id,kind,id),magnitude:term});
const plottedAngle=(id,term,spelling=id)=>({...angle(id,term,'a:'+id,'∠'+id),vertices:[...spelling]});
const arc=(id,term,ends)=>({...named(id,'arc',term,'#'+id,'弧 '+ends,'Arc '+ends),ends:[...ends]});
const corners=names=>names.map(v=>shapeObject('a'+v,'corner',v));
const tri=id=>shapeObject(id,'triangle',id);
const frame=(id,a,b,zh,en)=>({...named(id,'frame','Boundary '+a+' '+b,'#'+id,zh,en),sides:[a,b]});
const block=(id,term,zh,en)=>named(id,'cells',term,'#'+id,zh,en);
const side=(v,term)=>magnitude(v,'side',term);

export const challengeBoards={
  'contest-tile-fence':make('Rat',[
    block('tiles','tiles','整座台阶','Whole staircase'),block('bottom','([(0,0),(1,0),(2,0),(3,0)] : List (Int × Int))','最下面一排','Bottom row'),
    length('rim','perimeter','#rim','外沿的周长','Outer perimeter'),length('side','side','#side','一块砖的边长','Side of one tile'),
    area('total','total','#tiles','地砖总面积','Total tiled area')],'tileCount exposedCount tileSide tileBorder'),
  'contest-changing-frame':make('Rat',[frame('old','a','b','原画框','Old frame'),frame('new','c','d','新画框','New frame'),
    length('oldFence','Boundary a b','#old','原周长','Old perimeter'),length('newFence','Boundary c d','#new','新周长','New perimeter'),
    ...['a','b','c','d'].map((v,i)=>length(v,v,'#'+v,['原来较长的一边','原来较短的一边','缩短后的一边','加宽后的一边'][i],['Old length','Old width','Shortened side','Widened side'][i])),
    number('cut','3','#c','缩短 3 cm','Loss of 3 cm'),number('gain','5','#d','加宽 5 cm','Gain of 5 cm')],'changedFrame boundary value'),
  'contest-corner-beads':make('Nat',[number('total','total','#frame','整圈珠子数','Beads in the frame'),
    number('long','long','#long','一条长边的珠子数','Beads on one long side'),number('short','short','#short','一条短边的珠子数','Beads on one short side'),
    number('corners','4','#corners','四个角上的珠子','Four corner beads')],'frameCorners frameShares value compare'),
  'contest-turned-tiles':make('Rat',[length('u','u','#width','小块短边','Short tile side'),length('v','v','#length','小块长边','Long tile side'),
    length('width','v+u','#outside','大长方形的横边','Outer horizontal side'),length('small','Boundary v u','#tile','一块拼板的周长','Small perimeter'),
    length('perimeter','Boundary (v+u) v','#large','大长方形的周长','Outer perimeter')],'boundary parts value compare'),
  'contest-midpoint-patch':make('Rat',[...Object.entries({AE:'ae',EB:'eb',BD:'bd',DC:'dc',AB:'20',BC:'16'}).map(([k,v])=>edge(k,v)),
    face('AED','patch'),face('ABD','whole'),face('EBD','offcut')],'equalHalves triangleArea difference parts value'),
  'contest-angle-at-flag':make('Rat',[plottedAngle('SQR','q',['S₀','Q','R']),plottedAngle('SRQ','r',['S₀','R','Q']),
    plottedAngle('QSR','apex',['Q','S₀','R']),plottedAngle('PQS','128')],'baseAngleReadings value compare'),
  'contest-diagonal-walk':make('Rat',[side('BA','6'),side('BC','8'),side('AC','d'),
    edge('CD','6'),edge('DE','8'),edge('EF','6'),length('route','walk','#trail','粗线路程','Marked route')],'rightSquares legRoot value'),
  'elements-cut-square':make('K',[region('whole','whole','整块正方形','Whole square'),region('aa','p','左上正方形','Upper left square'),
    region('bb','q','右下正方形','Lower right square'),region('ab','strip','右上长方形','Upper right strip'),region('ba','turned','左下长方形','Lower left strip'),
    length('a','a','#a','边段 a','Segment a'),length('b','b','#b','边段 b','Segment b')],'squarePieces rectangleMeasure expandedSquare'),
  'elements-same-arc':make('Rat',[arc('arc','arc','AB'),...[...'ABXYZ'].map(n=>point(n)),...corners(['AXB','AYB','AZB'])],'doubleArc equalDoubles oneArc'),
  'elements-chord-product':make('K',[arc('arcBC','arcBC','BC'),arc('arcAD','arcAD','AD'),...[...'ABCDE'].map(n=>point(n)),
    tri('EAC'),tri('EDB'),...corners(['EAC','ECA','AEC','EDB','EBD','DEB']),...Object.entries({EA:'a',EB:'b',EC:'c',ED:'d'}).map(([k,v])=>side(k,v))],'oneArc angleSimilarity similarRatio',{similarity:'scale'}),
  'elements-bisector-ratio':make('K',[
    {...face('ABD','left'),bases:{h:'p',k:'u'},vertices:[...'ABD']},{...face('ACD','right'),bases:{h:'q',m:'v'},vertices:[...'ACD']},
    ...Object.entries({BD:'p',DC:'q',AB:'u',AC:'v'}).map(([k,v])=>({...edge(k,v),vertices:[...k]})),
    edge('AH','h'),edge('DF','k'),edge('DK','m'),shapeObject('BAC','corner','BAC'),point('D'),point('A')],
    'measureFace bisectorReadings heightProportion'),
  'elements-altitude-similar':make('Rat',[tri('DBA'),tri('DAC'),tri('ABC'),...corners(['BDA','DBA','DAB','ADC','DAC','DCA','BAC','ABC','ACB'])],'angleSimilarity throughSimilar')
};
