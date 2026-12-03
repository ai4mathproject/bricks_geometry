// Every anchor points to a mark, side, angle or region in the corresponding SVG.
import {number as N,length as L,angle as A,area as S,named,lesson} from './objects.js';
const C=(id,term,at,z,e)=>named(id,'coordinate',term,at,z,e);
const make=(type,items,rules)=>lesson(items,rules.split(' '),{scalarType:type});
const nat=(objects,rules)=>make('Nat',objects,rules);
const rat=(objects,rules)=>make('Rat',objects,rules);
const rect=(cols,rows,areaTerm,rowsTerm,colsTerm)=>[
  S('area',areaTerm,'#grid','整块的面积','Area of the tiled shape'),
  N('rows',rowsTerm,'#rows',rows+' 行方格',rows+' rows'),
  N('cols',colsTerm,'#columns','每行 '+cols+' 格',cols+' tiles per row'),
  S('tile','1','#tile','一格的面积','Area of one tile')];
const triangle=(vertices,term)=>S(vertices,term,'t:'+vertices,'△'+vertices+' 的面积','Area of △'+vertices);
const edge=(vertices,term)=>L(vertices,term,'s:'+vertices,vertices);
const corner=(vertices,term)=>A(vertices,term,'a:'+vertices,'∠'+vertices);
const pCoord=(id,term)=>C(id,term,'p:'+id,'点 '+id+' 的位置','Position of '+id);
const shape=(id,term,anchor,z,e)=>S(id,term,anchor,z,e);

export const measureLessons={
  'between-order':nat([pCoord('A','a'),pCoord('B','b'),pCoord('C','c')],'order compare'),
  'ray-and-segment':nat([pCoord('A','a'),pCoord('B','b'),pCoord('C','c')],'pastEnd compare'),
  'broken-ruler':nat([edge('AB','length'),C('start','start','l:2','A 对准的刻度','Mark at A'),
    C('end','finish','l:7','B 对准的刻度','Mark at B'),C('zero','0','l:0','零刻度','Zero mark')],'ruler value compare'),
  'square-units':nat(rect(4,3,'UnitSquareCount rows columns','rows','columns'),'grid value'),
  'around-fence':nat([L('perimeter','Boundary length width','#fence','一圈围栏','Whole fence'),
    L('long','length','#long','长边','Long side'),L('short','width','#short','短边','Short side')],'boundary value compare'),
  'fence-counterexample':nat([L('leftFence','Boundary 4 3','#left-boundary','左边菜地的周长','Left perimeter'),
    L('rightFence','Boundary 5 2','#right-boundary','右边菜地的周长','Right perimeter'),
    S('leftArea','RectArea 4 3','#left-plot','左边菜地的面积','Left area'),
    S('rightArea','RectArea 5 2','#right-plot','右边菜地的面积','Right area'),
    L('width4','4','#left-base','左边菜地的长','Left length'),L('width5','5','#right-base','右边菜地的长','Right length'),
    L('height3','3','#left-height','左边菜地的宽','Left width'),L('height2','2','#right-height','右边菜地的宽','Right width')],'compare boundary value'),
  'straight-angle':nat([corner('AOC','a'),corner('COB','b'),corner('AOB','180')],'supplement parts value compare'),
  'rigid-turn':nat([corner('AOB','before'),corner('CPD','after')],'rigidAngle compare value'),
  'fold-angle':nat([corner('AOP','left'),corner('POB','right'),corner('AOB','80')],'equalHalves parts compare value'),
  'vertical-angles':nat([corner('AOB','55'),corner('COD','opposite'),corner('BOC','neighbor')],'oppositeAngles supplement value compare'),
  'perpendicular':nat([corner('AOB','marked'),corner('COD','x'),corner('BOC','adjacent')],'oppositeAngles supplement value compare'),
  'triangle-angle-sum':nat([corner('BAC','a'),corner('ABC','b'),corner('ACB','c'),corner('DCA','left'),corner('BCE','right')],'angleSum missingAngle compare value'),
  'unit-square':nat(rect(3,3,'area','3','row'),'grid value'),
  'rectangle-rows':nat([S('general','area','#grid','长方形面积（一般情形）','Area for general side lengths'),
    L('w','w','#columns','长 w','Length w'),L('h','h','#rows','宽 h','Width h'),
    S('shown','RectArea (5:Nat) 3','#grid','图中长方形的面积','Area of the pictured rectangle'),
    L('five','5','l:5 cm','图中的长 5 cm','Pictured length, 5 cm'),L('three','3','l:3 cm','图中的宽 3 cm','Pictured width, 3 cm')],'grid value'),
  'cut-and-move':rat([S('whole','total','#after','拼好后的面积','Reassembled area'),S('first','p','#piece-p','三角形拼片','Triangular piece'),
    S('second','q','#piece-q','四边形拼片','Four-sided piece'),S('beforeP','3','#before-p','原来三角形的面积','Original triangle area'),S('beforeQ','5','#before-q','原来四边形的面积','Original quadrilateral area')],'parts difference value compare'),
  'height-inside':rat([triangle('ABC','area'),triangle('AHC','left'),triangle('HBC','right'),edge('AH','u'),edge('HB','v'),edge('AB','u+v'),edge('CH','h')],'triangleInside triangleFormula triangleArea parts'),
  'height-outside':rat([triangle('ABC','area'),triangle('CBH','extra'),triangle('AHC','area+extra'),edge('AB','b'),edge('BH','x'),edge('AH','b+x'),edge('CH','h')],'triangleOutside triangleFormula triangleArea difference'),
  'height-or-side':rat([triangle('ABC','area'),edge('AB','6'),edge('CH','height'),edge('AC','slant')],'triangleArea compare value'),
  'slide-a-piece':rat([S('before','before','#before','原平行四边形','Original parallelogram'),
    S('after','after','#after','拼成的长方形','Reassembled rectangle'),S('fixed','fixed','#fixed','留在原处的部分','Stationary piece'),
    S('cut','piece','#cut','剪下的三角形','Cut triangle'),S('moved','moved','#moved','移过去的三角形','Moved triangle'),
    L('base','7','l:7 cm','底边','Base'),L('height','3','l:3 cm','垂直高度','Perpendicular height')],'reassemble grid parts compare value'),
  'parallelogram-any':rat([S('whole','whole','t:ABCD','平行四边形','Parallelogram'),triangle('ABC','bottom'),triangle('ACD','top'),edge('AB','b'),edge('DC','b'),edge('CH','h')],'parallelogram parts triangleArea'),
  'trapezium-general':rat([S('whole','whole','t:ABCD','梯形','Trapezium'),triangle('ACD','top'),triangle('ABC','bottom'),edge('CD','a'),edge('AB','b'),edge('CH','h')],'trapezium parts triangleArea'),
  'trapezium-garden':rat([S('whole','area','t:ABCD','梯形花圃','Trapezium garden'),triangle('ACD','p'),triangle('ABC','q'),edge('CD','a'),edge('AB','b'),edge('CH','h')],'trapezium parts triangleArea value'),
  'rhombus-general':rat([S('whole','whole','t:ABCD','菱形','Rhombus'),triangle('ABC','p'),triangle('ACD','q'),edge('AC','d₁'),edge('BD','d₂'),edge('BO','u'),edge('OD','v')],'diagonals parts triangleArea'),
  'rhombus-inverse':rat([S('whole','area','t:ABCD','菱形徽章','Rhombus badge'),triangle('ABC','p'),triangle('ACD','q'),edge('AC','x'),edge('BD','short'),edge('BO','u'),edge('OD','v')],'diagonalInverse diagonals triangleArea value'),
  'diagonals-counterexample':nat([S('whole','area','t:ABCD','长方形面积','Rectangle area'),edge('AC','diag₁'),edge('BD','diag₂'),edge('AB','4'),edge('BC','3')],'diagonalTest grid value'),
  'butterfly-numbers':rat([triangle('ABD','bigL'),triangle('ABC','bigR'),triangle('AOB','9'),triangle('AOD','15'),triangle('BOC','rightWing')],'parts difference compare value'),
  'butterfly-ratio':rat([triangle('ABO','top'),triangle('ADO','left'),S('unit','unit','t:ABO','每份的面积','Area per share'),
    N('three','3','s:BO','BO 占 3 份','3 shares along BO'),N('five','5','s:OD','OD 占 5 份','5 shares along OD')],'areaRatio scaled value'),
  'sim-dilate':nat([edge('DE','small'),edge('BC','large'),N('factor','2','p:A','放大倍数 2','Scale factor 2')],'scaled compare value'),
  'sim-area':nat([triangle('ABC','area'),triangle('ADE','12'),edge('BC','base'),edge('AH','height'),edge('DE','6'),edge('AK','4'),
    N('two','2','s:AD','长度比 2','Length scale 2')],'areaScale triangleArea scaled value'),
  'pyth-tiles':nat([S('aSquare','u','#sq-a','以 a 为边的正方形','Square on a'),S('bSquare','v','#sq-b','以 b 为边的正方形','Square on b'),
    S('cSquare','w','#sq-c','以 c 为边的正方形','Square on c'),S('tiles','tiles','#tiles','四块三角形','Four triangle tiles'),
    S('all','whole','#whole','整个外框','Whole outer square')],'pythDissection parts difference compare'),
  'circle-radius':nat([edge('AB','d'),edge('OP','r'),edge('OA','r'),edge('OB','r')],'diameter parts value'),
  'circle-pi':rat([L('small','small','#small-circle','小圆周长（以 π 为单位）','Small circumference in units of π'),
    L('large','large','#large-circle','大圆周长（以 π 为单位）','Large circumference in units of π'),
    L('smallD','smallD','#small-diam','小圆直径','Small diameter'),L('largeD','largeD','#large-diam','大圆直径','Large diameter')],'circumferenceScale compare value'),
  'disk-polygons':nat([S('tile','area','#tile-square','正方形地砖','Square tile'),L('side','6','#tile-edge','地砖的一条边','Side of the tile'),
    L('boundary','4*6','#tile-square','地砖的周长','Tile perimeter'),L('height','3','#apothem','中心到边的垂距','Centre-to-side distance'),
    N('four','4','#tile-square','四条边','Four sides')],'polygonArea grid triangleArea value'),
  'disk-ring':nat([S('ring','flowers','#annulus','花带面积（以 π 为单位）','Ring area in units of π'),S('outer','6*6','#outer-disk','外圆盘面积（以 π 为单位）','Outer disk area in units of π'),
    S('inner','3*3','#inner-disk','池塘面积（以 π 为单位）','Pond area in units of π'),L('R','6','#outer-radius','外圆半径','Outer radius'),L('r','3','#inner-radius','内圆半径','Inner radius')],'annulus difference parts value'),
  'loci-inradius':nat([L('r','r','s:IF','内切圆半径 IF','Inradius IF'),L('r2','r','s:IK','内切圆半径 IK','Inradius IK'),
    edge('AB','6'),edge('AC','8'),edge('BC','10'),L('perimeter','6+8+10','t:ABC','三边的总长','Triangle perimeter'),
    triangle('ABC','24')],'inradius triangleArea value'),
  'classic-exterior':nat([corner('BAC','a'),corner('ABC','b'),corner('ACB','c'),corner('BCD','e')],'exterior angleSum supplement parts compare'),
  'classic-complements':nat([S('blue','blue','#blue','右上方的长方形','Upper-right rectangle'),S('gold','gold','#gold','左下方的长方形','Lower-left rectangle'),
    S('k','k','#above','对角线上方的两块小三角形','Two small triangles above the diagonal'),S('m','m','#below','对角线下方的两块小三角形','Two small triangles below the diagonal'),
    S('p','p','#piece-p','左上小三角形','Small top-left triangle'),S('q','q','#piece-q','右下小三角形','Small bottom-right triangle')],'equalRemainders compare parts'),
  'classic-cyclic':nat([corner('BAD','a'),corner('BCD','c'),A('arcBCD','arc1','#arc-bcd','经过 C 的弧 BD','Arc BD through C'),
    A('arcBAD','arc2','#arc-bad','经过 A 的弧 BD','Arc BD through A'),A('sum','a+c','t:ABCD','一组对角的和','Sum of opposite angles')],'arcPair supplement value compare'),
  'euler-line':nat([edge('OG','og'),edge('GH','gh'),edge('OH','oh'),N('two','2','s:GH','长度比 2','Length ratio 2')],'parts scaled value compare')
};
