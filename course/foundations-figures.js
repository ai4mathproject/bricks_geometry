import { seg, poly, pt, label, circ, path, part } from './draw.js'

const join = (...items) => items.flat().join('')
const add = (p, dx, dy) => [p[0] + dx, p[1] + dy]
const line = (p, q, kind) => seg(...p, ...q, kind)
const vertex = (p, name, dx = 7, dy = -7) => pt(...p, name, dx, dy)
const polar = (p, r, degrees) => add(p, r * Math.cos(degrees * Math.PI / 180), -r * Math.sin(degrees * Math.PI / 180))
const arc = (p, r, from, to) => path('M ' + polar(p, r, from).join(' ') + ' A ' + r + ' ' + r + ' 0 0 0 ' + polar(p, r, to).join(' '), 'accent')
const corner = (x, y, dir = 1) => path('M ' + x + ' ' + (y - 10) + ' h ' + (dir * 10) + ' v 10', 'accent')

function tiles(x, y, w, h, u) {
  const p = [[x, y], [x + w*u, y], [x + w*u, y + h*u], [x, y + h*u]]
  return join(poly(p, 'shade'), Array.from({length:w-1}, (_, i) => seg(x+(i+1)*u,y,x+(i+1)*u,y+h*u,'guide')),
    Array.from({length:h-1}, (_, i) => seg(x,y+(i+1)*u,x+w*u,y+(i+1)*u,'guide')),
    p.map((a, i) => line(a, p[(i+1)%4])))
}

function triangle(points, names, offsets = [[-14,16],[7,16],[5,-8]]) {
  return join(poly(points, 'shade'), points.map((p,i) => line(p, points[(i+1)%3])),
    points.map((p,i) => vertex(p, names[i], ...offsets[i])))
}

function labelledPair(height = 72) {
  // Reflected right triangles. The default height gives a 3:4:5 ratio.
  return join(triangle([[36,145],[132,145],[36,145-height]], 'ABC', [[-15,17],[5,17],[-13,-8]]),
    triangle([[321,145],[225,145],[321,145-height]],'DEF', [[4,17],[-15,17],[4,-8]]))
}

function linearAngle(d) {
  const o = [173,141], end = polar(o,117,d)
  return join(seg(32,141,329,141),line(o,end),vertex(o,'O',-4,20),arc(o,32,0,d),
    label(222,130,d+'°'),arc(o,46,d,179),vertex([318,141],'A',5,15),vertex([35,141],'B',-9,15),vertex(end,'C',6,0))
}

function crossing() {
  const o = [176,106]
  return join(seg(42,106,318,106),line(polar(o,108,55),polar(o,108,235)),
    arc(o,26,0,55),arc(o,26,180,235),label(212,98,'55°'),label(125,132,'x'),vertex(o,'O',8,20),vertex([304,106],'A',2,16),vertex(polar(o,95,55),'B',3,-4),vertex([52,106],'C',-8,-6),vertex(polar(o,95,235),'D',-13,3))
}

function bisected() {
  const o = [61,161]
  return join([0,40,80].map((a,i) => line(o,polar(o,143,a),i===1?'accent':'ink')),
    vertex(o,'O',-16,16),vertex(polar(o,143,0),'A',6,5),vertex(polar(o,143,80),'B',7,-2),arc(o,32,0,40),arc(o,36,40,80),
    vertex(polar(o,110,40),'P',1,-6),label(136,181,'∠AOB = 80°'),label(110,146,'x'),label(86,111,'x'))
}

function parallelTrans(angle = 62, second = 'x') {
  const low = [147,149], high = polar(low,87/Math.sin(angle*Math.PI/180),angle)
  return join(seg(30,149,332,149),seg(30,62,332,62),
    line(polar(low,37,angle+180),polar(high,43,angle)),arc(low,29,0,angle),arc(high,29,180,180+angle),
    label(low[0]+35,140,angle+'°'),label(high[0]-61,83,second),label(29,54,'r'),label(29,170,'s'),
    vertex(low,'U',-14,17),vertex(high,'V',6,-8),vertex([279,149],'P',2,17),vertex([79,62],'Q',-13,-8))
}

function regularTriangle(x,y,side) {
  return [[x-side/2,y],[x+side/2,y],[x,y-side*Math.sqrt(3)/2]]
}

function radiusConstruction(t) {
  const r=55+6*t, a=[139-r/2,128], b=[139+r/2,128], c=[139,128-r*Math.sqrt(3)/2]
  return join(part('circle-a',circ(...a,r,'guide')),part('circle-b',circ(...b,r,'guide')),triangle([a,b,c],'ABC'),
    label(253,111,'AB = r'),label(253,134,'AC = r'),label(253,157,'BC = r'))
}

function bisectorLocus(t) {
  const a=[87,134], b=[261,134], m=[174,134], p=[174,99-60*t]
  return join(seg(174,18,174,182,'guide'),line(a,b),line(a,p,'accent'),line(b,p,'accent'),corner(...m),
    vertex(a,'A',-15,16),vertex(b,'B',6,16),vertex(m,'M',8,19),vertex(p,'P',8,-6),
    seg(129,129,129,139),seg(218,129,218,139))
}

function angleLocus(t) {
  const o=[51,165], d=102+28*t, p=polar(o,d,30), f=polar(o,d*Math.cos(Math.PI/6),0), g=polar(o,d*Math.cos(Math.PI/6),60)
  const distances = [[f,[1,0],[0,-1]],[g,[0.5,-Math.sqrt(3)/2],[Math.sqrt(3)/2,0.5]]]
  return join(line(o,polar(o,210,0)),line(o,polar(o,159,60)),line(o,polar(o,191,30),'guide'),
    line(p,f,'accent'),line(p,g,'accent'),distances.map(([q,u,v])=>{
      const a=add(q,8*u[0],8*u[1]), b=add(a,8*v[0],8*v[1]), c=add(q,8*v[0],8*v[1])
      return join(line(a,b,'accent'),line(b,c,'accent'))
    }),vertex(o,'O',-16,15),vertex(p,'P',8,-5),vertex(f,'F',5,17),vertex(g,'G',-17,-7),vertex(polar(o,210,0),'A'),vertex(polar(o,159,60),'B'))
}

function compassAngle(t) {
  const o=[64,162], a=polar(o,81,0), b=polar(o,81,60), r=62+12*t
  const p=polar(o,81*Math.cos(Math.PI/6)+Math.sqrt(r*r-40.5*40.5),30)
  const circleArc = center => {
    const angle = Math.atan2(center[1]-p[1],p[0]-center[0])*180/Math.PI
    return arc(center,r,angle-17,angle+17)
  }
  return join(line(o,polar(o,228,0)),line(o,polar(o,168,60)),arc(o,81,0,60),
    circleArc(a),circleArc(b),line(o,polar(o,205,30),'accent'),line(a,p,'guide'),line(b,p,'guide'),
    vertex(o,'O',-16,14),vertex(a,'A',2,19),vertex(b,'B',-18,-5),vertex(p,'P',3,-13))
}

function constructParallel(t) {
  const x=172, y=86-12*t, baseY=148, r=82, offset=Math.sqrt(r*r-(baseY-y)**2)
  const p=[x,y], a=[x-offset,baseY], b=[x+offset,baseY], q=[x,y-28], s=[x,y+28]
  return join(part('line-l',seg(24,baseY,325,baseY)),part('m',seg(x,17,x,182,'guide')),part('n',seg(30,y,325,y,'accent')),
    arc(p,r,213,327),corner(x,baseY),corner(x,y,-1),line(q,s,'guide'),
    vertex(a,'A',-14,17),vertex(b,'B',7,17),vertex(q,'X',-17,-5),vertex(s,'Y',-17,10),vertex(p,'P',7,-8),
    label(330,y+2,'n'),label(330,baseY+4,'l'),label(x+6,23,'m'))
}

function readProtractor() {
  const b=[172,158], r=102
  const ticks=Array.from({length:37},(_,i)=>line(polar(b,r,i*5),polar(b,r-(i%6===0?12:i%2===0?8:4),i*5),'guide'))
  const scales=Array.from({length:7},(_,i)=>{
    const angle=i*30, outer=polar(b,119,angle), inner=polar(b,77,angle)
    // Displace labels off the actual ray, leaving the 60° tick visible.
    const outside=label(outer[0]-(angle===60?-4:9),outer[1]+(i===0||i===6?17:0),String(180-angle));
    const inside=label(inner[0]-(angle===60?-6:8),inner[1]+(i===0||i===6?17:0),String(angle));
    return angle===60?part('outer-120',outside)+part('inner-60',inside):outside+inside
  })
  return join(arc(b,r,0,180),seg(49,158,296,158,'guide'),ticks,
    line(b,polar(b,139,0)),line(b,polar(b,145,60),'accent'),scales,
    vertex(b,'B',-7,28),vertex(polar(b,139,0),'A',7,-6),vertex(polar(b,145,60),'C',7,3))
}

function chooseCollinear(lang) {
  const mark = (point,name,index) => '<g data-card-index="'+index+'" role="button" tabindex="0" aria-label="'+
    (lang==='en'?'Choose ':'选择 ')+name+'"><circle cx="'+point[0]+'" cy="'+point[1]+'" r="17" fill="transparent"/>'+
    vertex(point,name,6,-8)+'</g>'
  return join(seg(25,153,325,63),vertex([65,141],'A',-12,19),vertex([165,111],'B',2,19),
    mark([266,80.7],'C',0),mark([238,136],'D',2),label(322,57,'l'))
}

export const diagrams = {
  chooseCollinear(t,lang){return chooseCollinear(lang)},
  readProtractor,compassAngle,constructParallel,
  ssaCounter(){
    const unit=5.8, a=[56,161], b=add(a,16*unit,-12*unit), c=add(a,11*unit,0), d=add(a,21*unit,0)
    return join(circ(...b,13*unit,'guide'),seg(...a,303,161),line(a,b),line(b,c),line(b,d,'accent'),arc(a,24,0,36.8699),
      vertex(a,'A',-14,18),vertex(b,'B',7,-8),vertex(c,'C',-9,18),vertex(d,'D',5,18),label(83,111,'20'),label(167,123,'13'))
  },
  ray(){
    const a=[91,135], b=[169,109], c=[247,83]
    return join(seg(25,157,326,56.67,'guide'),line(a,[307,63],'accent'),
      path('M 293 63 L 307 63 L 297 74','accent'),line(a,b),vertex(a,'A',-9,21),vertex(b,'B',2,20),vertex(c,'C',4,-10))
  },
  twinArcs(t){
    const r=65+12*t, x=180, y=104, d=49, h=Math.sqrt(r*r-d*d)
    const a=[x-d,y], b=[x+d,y], c=[x,y-h], e=[x,y+h]
    return join(circ(...a,r,'guide'),circ(...b,r,'guide'),line(a,b),line(c,e,'accent'),
      line(a,c,'guide'),line(b,c,'guide'),vertex(a,'A',-17,17),vertex(b,'B',8,16),vertex(c,'C',7,-7),vertex(e,'D',8,13))
  },
  incidence(t){const a=[115,126], b=[212,49+18*t];return join(part('line-l',seg(34,150,304,70)),vertex(a,'A'),vertex(b,'B'),label(309,69,'l'))},
  unique(){return join(part('line-r',seg(35,150,318,65)),part('line-s',seg(137,24,189,177,'accent')),vertex([35+283*(22158/47719),150-85*(22158/47719)],'A',9,-10),vertex([73,150-38*85/283],'B',-4,-9),label(310,60,'r'),label(193,178,'s'))},
  between(t){const a=[53,145], b=[294,65], c=[a[0]+(b[0]-a[0])*(0.34+0.3*t),a[1]+(b[1]-a[1])*(0.34+0.3*t)]
    return join(line(a,b),vertex(a,'A',-12,18),vertex(c,'C'),vertex(b,'B'))},
  ruler(){return join(seg(45,137,312,137),Array.from({length:8},(_,i)=>join(seg(62+i*32,130,62+i*32,144),label(58+i*32,163,String(i)))),
    seg(126,93,286,93,'accent'),seg(126,99,126,127,'guide'),seg(286,99,286,127,'guide'),pt(126,93,'A'),pt(286,93,'B'),label(292,163,'cm'))},
  grid(){return join(part('grid',tiles(99,48,4,3,37)),part('rows',seg(247,48,247,159)+label(258,111,'3 cm')),part('columns',seg(99,159,247,159)+label(151,181,'4 cm')),part('tile',poly([[99,48],[136,48],[136,85],[99,85]],'tile-outline')))},
  perimeter(){return join(poly([[76,39],[256,39],[256,159],[76,159]],'shade'),part('fence',path('M76 39h180v120H76Z')),part('long',seg(76,39,256,39)+label(144,31,'6 m')),part('short',seg(256,39,256,159)+label(265,103,'4 m')))},
  areaCounter(){return join(part('left-plot',tiles(30,80,4,3,22)),part('right-plot',tiles(194,102,5,2,22)),
    part('left-boundary',path('M30 80h88v66H30Z')),part('right-boundary',path('M194 102h110v44H194Z')),
    part('left-base',seg(30,146,118,146)),part('right-base',seg(194,146,304,146)),
    part('left-height',seg(30,80,30,146)),part('right-height',seg(194,102,194,146)),label(47,170,'4 × 3 m'),label(217,170,'5 × 2 m'))},
  straight(){return linearAngle(65)},
  rigid(t){const a=[67,136], b=[219,118], rot=12+36*t
    return join(line(a,polar(a,83,0)),line(a,polar(a,83,50)),arc(a,22,0,50),vertex(a,'O',-15,16),label(95,128,'50°'),
      line(b,polar(b,82,rot),'accent'),line(b,polar(b,82,rot+50),'accent'),arc(b,22,rot,rot+50),vertex(b,'P',-13,18),vertex(polar(a,83,0),'A'),vertex(polar(a,83,50),'B'),vertex(polar(b,82,rot),'C'),vertex(polar(b,82,rot+50),'D'))},
  bisected,crossing,
  right(){return join(seg(42,130,296,130),seg(153,26,153,177),corner(153,130),pt(153,130,'O',6,17),label(106,148,'x'),pt(284,130,'A'),pt(153,36,'B'),pt(50,130,'C'),pt(153,173,'D'))},
  playfair(t){const y=53+24*t;return join(part('base-line',seg(38,144,316,144)+label(313,159,'l')),part('line-r',seg(38,y,316,y,'accent')+label(59,y-8,'r')),
    part('line-s',seg(38,y,316,y,'guide')+label(274,y-8,'s')),pt(157,y,'P'))},
  alternate(){return parallelTrans(62)},converse(){return parallelTrans(68,'68°')},
  triangleSum(){const a=[73,169], b=[271,169], h=198/(1/Math.tan(50*Math.PI/180)+1/Math.tan(60*Math.PI/180)), c=[73+h/Math.tan(50*Math.PI/180),169-h]
    return join(triangle([a,b,c],'ABC'),seg(38,c[1],321,c[1],'guide'),pt(40,c[1],'D',-13,4),pt(317,c[1],'E',4,4),label(93,160,'50°'),label(232,160,'60°'))},
  trianglePair:labelledPair,
  sss(){return join(labelledPair(),label(67,166,'4 cm'),label(3,111,'3'),label(83,100,'5'),label(247,166,'4 cm'),label(333,111,'3'),label(252,100,'5'))},
  sas(){return join(labelledPair(),corner(36,145),corner(321,145,-1),label(67,165,'4 cm'),label(3,111,'3'),label(247,165,'4 cm'),label(335,111,'3'))},
  asa(){return join(labelledPair(96),label(59,165,'4 cm'),label(247,165,'4 cm'),corner(36,145),corner(321,145,-1),arc([132,145],20,135,180),arc([225,145],20,0,45))},
  aas(){return join(labelledPair(96),corner(36,145),corner(321,145,-1),arc([36,49],16,270,315),arc([321,49],16,225,270),
    label(68,168,'4 cm'),label(248,168,'4 cm'))},
  rhs(){return join(labelledPair(),corner(36,145),corner(321,145,-1),label(75,103,'5'),label(253,104,'5'),label(64,167,'4 cm'),label(245,167,'4 cm'))},
  aaa(){return join(triangle(regularTriangle(83,146,75),'ABC'),triangle(regularTriangle(246,146,125),'DEF'),label(58,175,'3 cm'),label(224,175,'5 cm'))},
  isosceles(){return join(triangle([[83,163],[267,163],[175,39]],'BCA'),seg(125,94,135,102,'accent'),seg(215,102,225,94,'accent'),
    arc([83,163],27,0,53.4),arc([267,163],27,126.6,180))},
  radiusConstruction,bisectorLocus,angleLocus
}
