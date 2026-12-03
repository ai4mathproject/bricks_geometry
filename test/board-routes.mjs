// Example pupil choices. Production code does not import this file. Each test
// instantiates a public mathematical rule with terms picked on the diagram.
const R=(rule,objects,extra={})=>{
  const [as,first]=Object.entries(objects)[0];const choices={...objects};delete choices[as];
  return {first,rule,as,choices,...extra};
};
const value=(out,v,facts)=>R('value',{out},{value:String(v),facts});
const compare=(a,b,relation='eq')=>R('compare',{a,b},{relation});
export const routes={
  'on-or-off':[R('differentPoints',{on:'A',off:'B',line:'l'})],
  'two-meetings':[R('noSecond',{a:'A',x:'B',l:'r',m:'s'})],
  'between-order':[R('order',{low:'A',mid:'C',high:'B'})],
  'ray-and-segment':[R('pastEnd',{start:'A',end:'B',point:'C'})],
  'broken-ruler':[R('ruler',{out:'AB',start:'start',end:'end'},{value:'5'})],
  'square-units':[R('grid',{out:'area',a:'rows',b:'cols'},{value:'12'})],
  'around-fence':[R('boundary',{out:'perimeter',a:'long',b:'short'},{value:'20'})],
  'fence-counterexample':[compare('leftFence','rightFence'),compare('leftArea','rightArea','ne'),'finish'],
  'protractor-scale':[R('readProtractor',{corner:'ABC',centre:'B',out:'measure',tick:'inner'})],
  'straight-angle':[R('supplement',{out:'COB',a:'AOC'},{value:'115'})],
  'rigid-turn':[R('rigidAngle',{out:'CPD',before:'AOB'},{value:'50'})],
  'fold-angle':[R('equalHalves',{out:'AOP',other:'POB',all:'AOB'},{value:'40'}),R('equalHalves',{out:'POB',other:'AOP',all:'AOB'},{value:'40'}),'finish'],
  'vertical-angles':[R('oppositeAngles',{out:'COD',other:'AOB',near:'BOC'},{value:'55'})],
  'perpendicular':[R('oppositeAngles',{out:'COD',other:'AOB',near:'BOC'},{value:'90'})],
  'parallel-postulate':[R('parallelUnique',{x:'P',base:'l',a:'r',b:'s'})],
  'triangle-angle-sum':[R('angleSum',{a:'BAC',b:'ABC',c:'ACB'}),R('missingAngle',{out:'ACB',a:'BAC',b:'ABC'},{value:'70'}),'finish'],
  'compass-equilateral':[R('radiusLength',{circle:'circleA',x:'C',radius:'AB'}),R('radiusLength',{circle:'circleB',x:'C',radius:'AB'}),'finish'],
  'perpendicular-bisector':[R('axisLengths',{x:'P',edge:'AB'})],
  'angle-bisector-distance':[R('feetOnBisector',{corner:'AOB',x:'P',f:'F',k:'G'})],
  'construct-bisector':[R('twoPointsOnAxis',{edge:'AB',x:'C',y:'D',l:'chord'})],
  'construct-parallel-through-point':[R('midOnAxis',{x:'P',edge:'XY'}),R('axisPerpendicular',{edge:'AB',l:'l'}),R('axisPerpendicular',{edge:'XY',l:'m'}),R('doublePerpendicular',{a:'l',b:'n',t:'m',x:'P'}),'finish'],
  'square-family':[R('rectangleFromCorner',{shape:'ABCD',corner:'DAB'}),R('rhombusFromSides',{shape:'ABCD',a:'AB',b:'BC'}),R('oppositeSideValue',{shape:'ABCD',u:'five',v:'five'}),'finish'],
  'unit-square':[R('grid',{out:'area',a:'cols',b:'rows'},{value:'9'})],
  'rectangle-rows':[R('grid',{out:'general',a:'w',b:'h'}),R('grid',{out:'shown',a:'five',b:'three'},{value:'15'}),'finish'],
  'cut-and-move':[R('parts',{out:'whole',a:'first',b:'second'},{value:'8'})],
  'height-inside':[R('triangleInside',{out:'ABC',p:'AHC',q:'HBC',u:'AH',v:'HB',h:'CH'})],
  'height-outside':[R('triangleOutside',{out:'ABC',extra:'CBH',b:'AB',extraBase:'BH',h:'CH'})],
  'curtain-outside':[R('areaByBase',{face:'ABC',edge:'AB',height:'CH',w:'six',h:'four'},{value:'12'})],
  'height-or-side':[R('triangleArea',{out:'ABC',b:'AB',h:'CH'},{value:'12'}),compare('CH','AC','lt'),'finish'],
  'slide-a-piece':[R('reassemble',{out:'before',after:'after',fixed:'fixed',piece:'cut',moved:'moved'},{value:'21'})],
  'parallelogram-any':[R('parallelogram',{out:'whole',b:'AB',h:'CH'})],
  'trapezium-general':[R('trapezium',{out:'whole',a:'CD',b:'AB',h:'CH'})],
  'trapezium-garden':[R('trapezium',{out:'whole',a:'CD',b:'AB',h:'CH'},{value:'18'})],
  'rhombus-general':[R('diagonals',{out:'whole',a:'AC',b:'BD'})],
  'rhombus-inverse':[R('diagonalInverse',{out:'AC',area:'whole',d:'BD'},{value:'12'})],
  'diagonals-counterexample':[R('diagonalTest',{out:'whole',a:'AC',b:'BD'},{relation:'ne'})],
  'butterfly-wings':[R('railAreas',{first:'ABD',second:'ABC',edge:'AB',rail:'DC'}),R('equalUncovered',{left:'ABD',right:'ABC',x:'x',y:'y',cap:'cap'})],
  'butterfly-numbers':[R('parts',{out:'ABD',a:'AOB',b:'AOD'},{value:'24'}),value('ABC',24,['leftPieces','sameBaseHeight']),R('difference',{out:'BOC',all:'ABC',part:'AOB'},{value:'15'}),'finish'],
  'butterfly-ratio':[R('areaRatio',{out:'ADO',known:'ABO',unit:'unit',a:'three',b:'five'},{value:'15'})],
  'sim-parallel':[R('parallelSimilar',{small:'ADE',large:'ABC'}),R('similarRatio',{a:'AD',b:'AB',c:'AE',d:'AC'}),value('AEvalue',6,['geo_pick_similarRatio_AD_AB_AE_AC'])],
  'sim-midline':[R('midlineLength',{face:'ABC',edge:'BC',m:'D',n:'E',b:'eighteen'},{value:'9'})],
  'sim-dilate':[R('scaled',{out:'BC',before:'DE',factor:'factor'},{value:'14'})],
  'sim-area':[R('areaScale',{out:'ABC',small:'ADE',b:'BC',h:'AH',sb:'DE',sh:'AK',k:'two'})],
  'pyth-tiles':[R('pythDissection',{out:'cSquare',a:'aSquare',b:'bSquare',cut:'tiles',frame:'all'})],
  'pyth-ladder':[R('legRoot',{leg:'AB',other:'AC',hyp:'BC'},{value:'10'})],
  'pyth-converse':[R('rightFromSides',{leg:'AB',other:'AC',hyp:'BC'})],
  'pyth-distance':[R('rightSquares',{leg:'MP',other:'MA',hyp:'PA'}),compare('footSq','slantSq','lt')],
  'circle-radius':[R('diameter',{out:'AB',r:'OP'},{value:'10'})],
  'circle-pi':[R('circumferenceScale',{c:'small',d:'smallD',C:'large',D:'largeD'},{value:'3'})],
  'circle-tangent':[R('tangentUnique',{circle:'disk',o:'O',t:'T',l:'tangent'}),compare('radSq','outsideSq','lt'),'finish'],
  'circle-thales':[R('diameterAngle',{corner:'APB',diam:'AB',o:'O'})],
  'disk-bounds':[R('regionSquare',{region:'inner',side:'diameter'},{squareMode:'diagonal',value:'32'}),R('regionSquare',{region:'outer',side:'diameter'},{squareMode:'side',value:'64'}),R('regionBounds',{inside:'inner',disk:'disk',outside:'outer'},{lo:'32',hi:'64'}),'finish'],
  'disk-polygons':[R('polygonArea',{out:'tile',p:'boundary',h:'height'},{value:'36'})],
  'disk-limit':[R('squeezeBounds',{lo:'inner',hi:'outer',x:'disk',a:'half',b:'r'}),R('replaceFactor',{x:'disk',half:'half',pi:'pi',r:'r'})],
  'disk-ring':[R('annulus',{out:'ring',R:'R',r:'r'},{value:'27'})],
  'loci-midperp':[R('axisLocus',{edge:'AB',x:'P'})],
  'loci-circum':[R('twoAxes',{x:'O',ab:'AB',bc:'BC'}),R('thirdAxis',{face:'ABC',x:'O',edge:'AC'})],
  'loci-angle':[R('footLocus',{corner:'AVB',x:'P',f:'F',k:'K'})],
  'loci-inc':[R('bisectorDistances',{corner:'BAC',x:'I'}),R('bisectorDistances',{corner:'ABC',x:'I'}),R('distancesBisect',{corner:'ACB',x:'I'})],
  'loci-inradius':[R('inradius',{out:'r',area:'ABC',a:'AB',b:'AC',c:'BC'},{value:'2'})],
  'medians-two':[R('identifyCentroid',{face:'ABC',x:'G'}),R('medianRatio',{face:'ABC',vertex:'A',g:'G',m:'M',s:'GM'},{value:'8'})],
  'medians-third':[R('sameCentroid',{face:'ABC',first:'X',second:'G'})],
  'medians-outer':[R('midpointDefinition',{x:'A',edge:'VW'})],
  'medians-ortho':[R('outerAltitudes',{face:'VWU',x:'H',a:'a',b:'b',c:'c'})],
  'medians-where':[R('uniqueCrossing',{x:'H',y:'A',l:'lineAB',m:'lineAC'}),R('hypMidCentre',{face:'ABC',x:'O',edge:'BC'}),'finish'],
  'classic-exterior':[R('exterior',{out:'BCD',a:'BAC',b:'ABC',c:'ACB'})],
  'classic-detour':[R('largerAngleSide',{short:'BC',long:'BD',small:'Dangle',large:'Cangle'}),compare('direct','bent','lt')],
  'classic-complements':[R('equalRemainders',{a:'blue',b:'gold',k:'k',m:'m'})],
  'classic-midpoints':[R('midlineParallel',{face:'BAC',edge:'AC',m:'E',n:'F'}),R('midlineParallel',{face:'DCA',edge:'AC',m:'H',n:'G'}),
    R('parallelCommon',{a:'lineEF',b:'lineGH',c:'lineAC'}),R('midlineParallel',{face:'CBD',edge:'BD',m:'F',n:'G'}),
    R('midlineParallel',{face:'ADB',edge:'BD',m:'E',n:'H'}),R('parallelCommon',{a:'lineFG',b:'lineHE',c:'lineBD'}),'finish'],
  'classic-cyclic':[R('arcPair',{a:'BAD',b:'BCD',one:'arcBCD',two:'arcBAD'})],
  'euler-excentre':[R('distancesBisect',{corner:'BAC',x:'J'})],
  'euler-line':[R('parts',{out:'OH',a:'OG',b:'GH'},{value:'9'})],
  'euler-nine':[R('halfCentre',{h:'H',o:'O',n:'N',map:'half'}),R('halfRadius',{old:'outer',image:'nine',map:'half',r:'oldR',n:'newR'},{value:'5'}),'finish'],
  'euler-feet':[R('mirrorCircle',{circle:'circle',axis:'axis',z:'Z',x:'X'}),R('imageCircle',{old:'circle',image:'nine',x:'X',y:'F',map:'half'})]
};
export {R};

// The earlier 24 diagrams use the same object-first entry, including choices
// formerly made in the separate congruence palette.
const match=(l,r,m,criterion,extra={})=>R('chooseCongruence',{left:'t'+l,right:'t'+r},{match:m,criterion,mode:'use',...extra});
const side=(a,b,why='given',reading)=>R('knownLengths',{a:'s'+a,b:'s'+b},{why,...(reading?{reading}: {})});
const angle=(a,b,why='given',reading)=>R('knownAngles',{a:'a'+a,b:'a'+b},{why,...(reading?{reading}: {})});
const corresponding=(l,r,m,a,b)=>R('matchingAngles',{left:'t'+l,right:'t'+r,a:'a'+a,b:'a'+b},{match:m});
const mismatch=(l,r,m,a,b,firstNumber,secondNumber)=>R('differentSide',{left:'t'+l,right:'t'+r,a:'s'+a,b:'s'+b},{match:m,firstNumber,secondNumber});
const curtain=()=>R('sharedBaseRail',{left:'tABC',right:'tABP',base:'sAB',track:'rail'});
Object.assign(routes,{
 'spot-collinear':[R('threeOnLine',{p:'C',q:'A',r:'B',line:'l'})],
 'alternate-interior':[R('alternateAngles',{a:'aPUV',b:'aQVU'}),R('readAngle',{out:'aQVU',source:'aPUV'},{value:'62'})],
 'parallel-converse':[angle('PUV','QVU','measure','68'),R('anglesGiveParallels',{a:'sPU',b:'sQV',cut:'sUV'})],
 'three-sides':[match('ABC','DEF','DEF','SSS')],
 'hinge-sas':[match('DEF','ABC','ABC','SAS',{pivot:'D',mode:'open'}),side('DE','AB','measure','4'),angle('EDF','BAC','measure','90'),side('DF','AC','measure','3')],
 'two-angles-side':[match('ABC','DEF','DEF','ASA',{side:'AB'})],
 'aas-from-asa':[match('ABC','DEF','DEF','AAS',{side:'AB',pivot:'A'})],
 'rhs':[match('ABC','DEF','DEF','RHS',{pivot:'A',leg:'AB'})],
 'aaa-counterexample':[angle('BAC','EDF','measure','60'),angle('ABC','DEF','measure','60'),angle('ACB','DFE','measure','60'),mismatch('ABC','DEF','DEF','AB','DE','3','5'),'finish'],
 'isosceles-base':[match('ABC','ABC','ACB','SSS'),corresponding('ABC','ABC','ACB','ABC','ACB')],
 'ssa-two-crossings':[side('AB','AB','common'),side('BC','BD','measure','13'),angle('BAC','BAD'),mismatch('ABC','ABD','ABD','AC','AD','11','21'),'finish'],
 'equal-distances-axis':[R('midpointPerpendicular',{x:'pP',m:'pM',edge:'sAB'})],
 'equal-distance-angle':[match('FOP','GOP','GOP','RHS',{pivot:'F',leg:'FP'}),corresponding('FOP','GOP','GOP','FOP','GOP')],
 'construct-angle-bisector':[match('AOP','BOP','BOP','SSS'),corresponding('AOP','BOP','BOP','AOP','BOP'),R('bisectsDefinition',{corner:'aAOB',x:'pP'})],
 'one-pair':[side('AB','CD','measure','8'),R('alternateAngles',{a:'aBAC',b:'aACD'}),side('AC','AC','common'),match('ABC','ACD','CDA','SAS',{pivot:'A'}),
   corresponding('ABC','ACD','CDA','ACB','CAD'),R('anglesGiveParallels',{a:'sBC',b:'sAD',cut:'sAC'}),'finish'],
 'opposite-pairs':[R('oppositeLengths',{shape:'quadABCD'})],
 'one-parallel-pair':[R('excludeParallelPair',{shape:'quadABCD',first:'aBAD',second:'aABC',u:'left70',v:'right90'})],
 'rhombus-perpendicular':[R('twoPointsOnAxis',{edge:'sAC',x:'pB',y:'pD',l:'lineBD'})],
 'half-a-rectangle':[R('diagonalCongruence',{shape:'quadABCD',d:'sAC'}),R('halfRectangle',{first:'tABC',second:'tACD',u:'u',v:'v',b:'b',h:'h'})],
 'curtain-rule':[curtain()],
 'curtain-compare':[curtain(),R('readArea',{out:'tABC',source:'tABP',v:'knownArea'})],
 'butterfly-whole':[R('sharedBaseRail',{left:'tABD',right:'tABC',base:'sAB',track:'lineCD'})],
 'circle-chord':[R('equalLegs',{first:'tAMO',second:'tBMO',a:'pM',d:'pM',c:'pA',f:'pB'}),
    R('readEqualLengths',{a:'sAM',b:'sBM',u:'u',v:'v'}),R('legFromSquares',{leg:'sAM',other:'sMO',hyp:'sAO'},{value:'4'}),
    R('parts',{out:'whole',a:'u',b:'v'},{value:'8'})],
 'circle-twins':[R('equalLegs',{first:'tOPT',second:'tOPV',a:'pT',d:'pV',c:'pP',f:'pP'}),R('readSegment',{out:'sPV',source:'sPT',v:'seven'})]
});

// Alternate arguments, constructions or derivations; the checker never sees a whitelist.
export const alternatives={
 'on-or-off':['assume',R('transportIncidence',{a:'A',b:'B',l:'l'}),'conflict'],
 'two-meetings':['assume',R('linesThroughPair',{a:'A',b:'B',l:'r',m:'s'}),'conflict'],
 'between-order':[compare('B','C','gt'),compare('C','A','gt'),'finish'],
 'broken-ruler':[value('AB',5,['a','b','reading'])],
 'square-units':[R('grid',{out:'area',a:'cols',b:'rows'},{value:'12'})],
 'around-fence':[R('boundary',{out:'perimeter',a:'short',b:'long'},{value:'20'})],
 'fence-counterexample':[compare('rightArea','leftArea','ne'),compare('rightFence','leftFence'),'finish'],
 'vertical-angles':[R('supplement',{out:'BOC',a:'AOB'},{value:'125'}),R('supplement',{out:'COD',a:'BOC'},{value:'55'})],
 'parallel-postulate':[R('parallelUnique',{x:'P',base:'l',a:'s',b:'r'})],
 'compass-equilateral':[...routes['compass-equilateral'].slice(0,2).reverse(),'finish'],
 'triangle-angle-sum':[R('missingAngle',{out:'ACB',a:'ABC',b:'BAC'},{value:'70'}),R('angleSum',{a:'BAC',b:'ABC',c:'ACB'}),'finish'],
 'cut-and-move':[R('parts',{out:'whole',a:'second',b:'first'},{value:'8'})],
 'height-inside':[R('triangleInside',{out:'ABC',p:'HBC',q:'AHC',u:'HB',v:'AH',h:'CH'}),'algebraFinish'],
 'trapezium-garden':[R('trapezium',{out:'whole',a:'AB',b:'CD',h:'CH'},{value:'18'})],
 'trapezium-general':[R('trapezium',{out:'whole',a:'AB',b:'CD',h:'CH'}),'algebraFinish'],
 'rhombus-general':[R('diagonals',{out:'whole',a:'BD',b:'AC'}),'algebraFinish'],
 'butterfly-numbers':[value('ABC',24,['leftPieces','sameBaseHeight']),R('difference',{out:'BOC',all:'ABC',part:'AOB'},{value:'15'}),'finish'],
 'circle-radius':[R('diameter',{out:'AB',r:'OA'},{value:'10'})],
 'disk-ring':[R('difference',{out:'ring',all:'outer',part:'inner'},{value:'27'})],
 'disk-polygons':[R('grid',{out:'tile',a:'side',b:'side'},{value:'36'})],
 'medians-where':[...routes['medians-where'].slice(0,2).reverse(),'finish'],
 'euler-nine':[...routes['euler-nine'].slice(0,2).reverse(),'finish'],
 'one-pair':[R('alternateAngles',{a:'aABD',b:'aBDC'}),side('BD','BD','common'),side('CD','AB','measure','8'),
   match('BCD','ABD','DAB','SAS',{pivot:'D'}),corresponding('BCD','ABD','DAB','CBD','ADB'),R('anglesGiveParallels',{a:'sAD',b:'sBC',cut:'sBD'}),'finish'],
 'hinge-sas':[match('ABC','DEF','DEF','SAS',{pivot:'A'})],
 'isosceles-base':[match('ABC','ABC','ACB','SAS',{pivot:'A'}),corresponding('ABC','ABC','ACB','ACB','ABC'),'finish'],
 'curtain-rule':[R('sharedBaseRail',{left:'tABP',right:'tABC',base:'sAB',track:'rail'})]
};
export const challenged={
 'on-or-off':[R('differentPoints',{on:'B',off:'A',line:'l'})],
 'two-meetings':[R('noSecond',{a:'B',x:'A',l:'r',m:'s'})],
 'broken-ruler':[R('ruler',{out:'AB',start:'end',end:'start'},{value:'5'})],
 'protractor-scale':[R('readProtractor',{corner:'ABC',centre:'B',out:'measure',tick:'outer'})],
 'fold-angle':[R('equalHalves',{out:'AOP',other:'AOB',all:'POB'},{value:'40'})],
 'vertical-angles':[R('oppositeAngles',{out:'BOC',other:'AOB',near:'COD'},{value:'55'})],
 'compass-equilateral':[R('radiusLength',{circle:'circleA',x:'A',radius:'AB'})],
 'parallel-postulate':[R('parallelUnique',{x:'P',base:'l',a:'l',b:'r'})],
 'curtain-outside':[R('areaByBase',{face:'ABC',edge:'AB',height:'CA',w:'six',h:'four'},{value:'12'})],
 'height-or-side':[R('triangleArea',{out:'ABC',b:'AB',h:'AC'},{value:'12'})],
 'trapezium-garden':[R('trapezium',{out:'whole',a:'AB',b:'AB',h:'CH'},{value:'18'})],
 'butterfly-wings':[R('equalUncovered',{left:'ABC',right:'ABD',x:'x',y:'cap',cap:'y'})],
 'pyth-converse':[R('rightFromSides',{leg:'AB',other:'BC',hyp:'AC'})],
 'circle-thales':[R('diameterAngle',{corner:'PAB',diam:'BP',o:'O'})],
 'disk-bounds':[R('regionBounds',{inside:'outer',disk:'disk',outside:'inner'})],
 'disk-limit':[R('squeezeBounds',{lo:'outer',hi:'inner',x:'disk',a:'half',b:'r'})],
 'loci-circum':[R('twoAxes',{x:'A',ab:'AB',bc:'BC'})],
 'medians-third':[R('sameCentroid',{face:'ABC',first:'A',second:'G'})],
 'euler-feet':[R('imageCircle',{old:'circle',image:'nine',x:'Z',y:'F',map:'half'})]
};
// Counterexamples keep the object types valid, so rejection comes from the kernel.
const alter=(id,change,index=0)=>{
  const step=routes[id][index];return [...routes[id].slice(0,index),{
    ...step,...change,choices:{...step.choices,...change.choices}
  }];
};
const badOperand=(id,role,newId,index=0)=>{
  const original=routes[id][index];return alter(id,original.as===role?{first:newId}:{choices:{[role]:newId}},index);
};
for(const [id,steps] of Object.entries(routes)){
  if(challenged[id])continue;
  const ix=steps.findIndex(s=>typeof s==='object'&&s.value);
  if(ix>=0)challenged[id]=alter(id,{value:String(Number(steps[ix].value)+1)},ix);
}
Object.assign(challenged,{
 'between-order':badOperand('between-order','mid','B'),
 'ray-and-segment':badOperand('ray-and-segment','point','B'),
 'fence-counterexample':[compare('leftArea','rightArea')],
 'perpendicular-bisector':badOperand('perpendicular-bisector','x','A'),
 'angle-bisector-distance':[R('feetOnBisector',{corner:'AOB',x:'P',f:'G',k:'F'})],
 'construct-bisector':badOperand('construct-bisector','x','A'),
 'construct-parallel-through-point':[R('midOnAxis',{x:'P',edge:'AB'})],
 'square-family':[R('rhombusFromSides',{shape:'ABCD',a:'AC',b:'BC'})],
 'height-inside':badOperand('height-inside','u','AB'),
 'height-outside':badOperand('height-outside','extra','AHC'),
 'parallelogram-any':badOperand('parallelogram-any','out','ABC'),
 'trapezium-general':badOperand('trapezium-general','b','CD'),
 'rhombus-general':badOperand('rhombus-general','b','AC'),
 'diagonals-counterexample':alter('diagonals-counterexample',{relation:'eq'}),
 'sim-area':badOperand('sim-area','b','DE'),
 'pyth-tiles':badOperand('pyth-tiles','out','aSquare'),
 'pyth-distance':[compare('footSq','slantSq','gt')],
 'circle-pi':[R('circumferenceScale',{c:'small',d:'largeD',C:'large',D:'smallD'},{value:'3'})],
 'circle-tangent':badOperand('circle-tangent','t','O'),
 'loci-midperp':[R('axisLengths',{edge:'AB',x:'A'})],
 'loci-angle':[R('footLocus',{corner:'AVB',x:'P',f:'K',k:'F'})],
 'loci-inc':badOperand('loci-inc','x','A'),
 'medians-outer':badOperand('medians-outer','x','V'),
 'medians-ortho':badOperand('medians-ortho','b','c'),
 'medians-where':[R('uniqueCrossing',{x:'H',y:'B',l:'lineAB',m:'lineAC'})],
 'classic-exterior':badOperand('classic-exterior','out','ACB'),
 'classic-detour':[compare('direct','bent','gt')],
 'classic-complements':[R('equalRemainders',{a:'blue',b:'gold',k:'p',m:'m'})],
 'classic-midpoints':[R('midlineParallel',{face:'BAC',edge:'AC',m:'E',n:'G'})],
 'classic-cyclic':badOperand('classic-cyclic','two','arcBCD'),
 'euler-excentre':badOperand('euler-excentre','x','B'),
 'spot-collinear':[R('threeOnLine',{p:'A',q:'B',r:'D',line:'l'})],
 'parallel-converse':[angle('PUV','QVU','measure','90')],
 'three-sides':[match('ABC','DEF','FDE','SSS')],
 'hinge-sas':[match('ABC','DEF','FED','SAS',{pivot:'A'})],
 'two-angles-side':[match('ABC','DEF','FDE','ASA',{side:'AB'})],
 'aas-from-asa':[match('ABC','DEF','FDE','AAS',{side:'AB',pivot:'A'})],
 'rhs':[match('ABC','DEF','FDE','RHS',{pivot:'A',leg:'AB'})],
 'aaa-counterexample':[match('ABC','DEF','DEF','SSS')],
 'isosceles-base':[match('ABC','ABC','BCA','SSS')],
 'ssa-two-crossings':[match('ABC','ABD','ABD','SSS')],
 'equal-distances-axis':badOperand('equal-distances-axis','m','pA'),
 'equal-distance-angle':[match('FOP','GOP','OPG','RHS',{pivot:'F',leg:'FP'})],
 'construct-angle-bisector':[match('AOP','BOP','PBO','SSS')],
 'one-pair':[side('AB','AD','measure','8')],
 'opposite-pairs':[R('matchingSides',{left:'tABC',right:'tACD',a:'sAB',b:'sAD'},{match:'CDA'})],
 'one-parallel-pair':badOperand('one-parallel-pair','u','right90'),
 'rhombus-perpendicular':badOperand('rhombus-perpendicular','edge','sAB'),
 'half-a-rectangle':[R('halfRectangle',{first:'tABC',second:'tABD',u:'u',v:'v',b:'b',h:'h'})],
 'curtain-rule':badOperand('curtain-rule','track','lineAB'),
 'curtain-compare':badOperand('curtain-compare','track','lineAB'),
 'butterfly-whole':badOperand('butterfly-whole','track','lineAB'),
 'circle-chord':[R('readEqualLengths',{a:'sAO',b:'sAM',u:'u',v:'v'})],
 'circle-twins':[R('readSegment',{out:'sOV',source:'sPT',v:'seven'})]
});

// The anthologies use the same editable bricks and checker as the core lessons.
const aa=(left,right,match,one,two)=>R('angleSimilarity',{left,right,one:'a'+one,two:'a'+two},{match});
const areaRead=(face,base,height)=>R('measureFace',{face,base,height});
const similarityLink=(left,right,middle,match)=>R('throughSimilar',{left,right,middle},{match});
const beads={long:'long',short:'short',total:'total'};
const shares=R('frameShares',beads);
const frameChange=R('changedFrame',{old:'old',new:'new',cut:'cut',gain:'gain'});
const half=(out,other,all,v)=>R('equalHalves',{out,other,all},{value:v});
const equicuts=R('bisectorReadings',{corner:'BAC',x:'D',one:'DF',two:'DK'});
const proportion=R('heightProportion',{left:'ABD',right:'ACD',h:'AH',k:'DF',m:'DK'});
const byArea=[areaRead('ABD','BD','AH'),areaRead('ACD','DC','AH'),areaRead('ABD','AB','DF'),areaRead('ACD','AC','DK')];
const fromArc=(arc,x,y)=>R('oneArc',{arc,x,y});
const squarePieces=R('squarePieces',{out:'whole',p:'aa',q:'bb',x:'ab',y:'ba',a:'a',b:'b'});
const matchSides=(l,r,m,a,b)=>R('matchingSides',{left:'t'+l,right:'t'+r,a:'s'+a,b:'s'+b},{match:m});
const altitudeLeft=aa('DBA','ABC','ABC','BDA','DBA'),altitudeRight=aa('DAC','ABC','ABC','ADC','DCA');
const tileSteps=[
  R('tileCount',{cells:'tiles'},{value:'8'}),R('tileSide',{cells:'tiles',edge:'side',area:'total'},{value:'3'}),
  R('exposedCount',{cells:'tiles'},{value:'14'}),R('tileBorder',{cells:'tiles',out:'rim',edge:'side'},{value:'42'}),'finish'];
Object.assign(routes,{
  'contest-tile-fence':tileSteps,
  'contest-changing-frame':[frameChange,value('newFence',58,['oldFence','geo_pick_changedFrame_old_new_cut_gain'])],
  'contest-corner-beads':[R('frameCorners',beads),shares,value('short',7,['givenCount','geo_pick_frameShares_total_long_short'])],
  'contest-turned-tiles':[value('u',5,['stack','tileFence']),value('v',20,['stack','geo_pick_value_u']),R('boundary',{out:'perimeter',a:'width',b:'v'},{value:'90'})],
  'contest-midpoint-patch':[half('AE','EB','AB','10'),half('BD','DC','BC','8'),R('triangleArea',{out:'AED',b:'AE',h:'BD'},{value:'40'})],
  'contest-angle-at-flag':[R('baseAngleReadings',{a:'SQR',b:'SRQ'}),value('QSR',76,['triangleSum','straight','geo_pick_baseAngleReadings_SQR_SRQ'])],
  'contest-diagonal-walk':[R('legRoot',{leg:'BA',other:'BC',hyp:'AC'},{value:'10'}),value('route',30,['trail','geo_pick_legRoot_BA_BC_AC'])],
  'elements-equal-angles':[match('ABC','ABC','ACB','ASA',{side:'BC'}),matchSides('ABC','ABC','ACB','AB','AC')],
  'elements-half-segment':[match('AMP','BMP','BMP','SAS',{pivot:'P'}),matchSides('AMP','BMP','BMP','AM','BM'),R('midpointDefinition',{x:'pM',edge:'sAB'})],
  'elements-erect-perpendicular':[match('AMP','BMP','BMP','SSS'),corresponding('AMP','BMP','BMP','AMP','BMP'),R('straightHalvesPerpendicular',{base:'sAB',mid:'pM',off:'pP'})],
  'elements-cut-square':[squarePieces],
  'elements-same-arc':[R('doubleArc',{arc:'arc',x:'X'}),R('doubleArc',{arc:'arc',x:'Y'}),R('equalDoubles',{first:'aAXB',second:'aAYB',arc:'arc'})],
  'elements-chord-product':[fromArc('arcBC','A','D'),fromArc('arcAD','C','B'),aa('EAC','EDB','EDB','EAC','ECA'),
    R('similarRatio',{a:'EA',b:'ED',c:'EC',d:'EB'}),'algebraFinish'],
  'elements-bisector-ratio':[equicuts,...byArea,proportion,'linkIff'],
  'elements-altitude-similar':[altitudeLeft,altitudeRight,similarityLink('DBA','DAC','ABC','DAC'),'finish']
});
Object.assign(alternatives,{
  'contest-tile-fence':[tileSteps[2],...tileSteps.slice(0,2),...tileSteps.slice(3)],
  'contest-changing-frame':[R('boundary',{out:'newFence',a:'d',b:'c'},{value:'58'})],
  'contest-corner-beads':[R('frameCorners',beads),value('short',7,['givenCount','twice','geo_pick_frameCorners_total_long_short'])],
  'contest-midpoint-patch':[half('BD','DC','BC','8'),R('triangleArea',{out:'ABD',b:'AB',h:'BD'},{value:'80'}),
    R('triangleArea',{out:'EBD',b:'EB',h:'BD'},{value:'40'}),R('difference',{out:'AED',all:'ABD',part:'EBD'},{value:'40'})],
  'contest-diagonal-walk':[R('legRoot',{leg:'BC',other:'BA',hyp:'AC'},{value:'10'}),value('route',30,['trail','geo_pick_legRoot_BC_BA_AC'])],
  'elements-equal-angles':[match('ABC','ABC','ACB','AAS',{side:'BC',pivot:'B'}),matchSides('ABC','ABC','ACB','AB','AC')],
  'elements-chord-product':[fromArc('arcAD','B','C'),fromArc('arcBC','D','A'),aa('EDB','EAC','EAC','EDB','EBD'),
    R('similarRatio',{a:'EC',b:'EB',c:'EA',d:'ED'}),'algebraFinish'],
  'elements-cut-square':[R('expandedSquare',{out:'whole',a:'a',b:'b'})],
  'elements-same-arc':[fromArc('arc','Y','X')],
  'elements-bisector-ratio':[...byArea.slice(2),...byArea.slice(0,2),proportion,equicuts,'linkIff'],
  'elements-altitude-similar':[altitudeRight,altitudeLeft,similarityLink('DBA','DAC','ABC','DAC'),'finish']
});
Object.assign(challenged,{
  'contest-tile-fence':[R('exposedCount',{cells:'tiles'},{value:'32'})],
  'contest-changing-frame':[R('changedFrame',{old:'new',new:'old',cut:'cut',gain:'gain'})],
  'contest-corner-beads':[R('frameCorners',{total:'total',short:'corners',long:'long'})],
  'contest-turned-tiles':[value('perimeter',250,['stack','tileFence'])],
  'contest-midpoint-patch':[R('triangleArea',{out:'AED',b:'AE',h:'BC'},{value:'80'})],
  'contest-angle-at-flag':[value('QSR',128,['straight','triangleSum'])],
  'contest-diagonal-walk':[R('legRoot',{leg:'BA',other:'BC',hyp:'AC'},{value:'14'})],
  'elements-equal-angles':[match('ABC','ABC','BAC','ASA',{side:'BC'})],
  'elements-half-segment':[R('midpointDefinition',{x:'pP',edge:'sAB'})],
  'elements-erect-perpendicular':[R('straightHalvesPerpendicular',{base:'sAB',mid:'pA',off:'pP'})],
  'elements-cut-square':[R('squarePieces',{out:'whole',p:'aa',q:'bb',x:'aa',y:'bb',a:'a',b:'b'})],
  'elements-same-arc':[fromArc('arc','X','Z')],
  'elements-chord-product':[fromArc('arcBC','A','B')],
  'elements-bisector-ratio':[areaRead('ABD','AB','AH')],
  'elements-altitude-similar':[aa('DBA','ABC','BAC','BDA','DBA')]
});
