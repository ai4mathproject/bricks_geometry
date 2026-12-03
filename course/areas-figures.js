import { seg, poly, pt, label, path, part } from './draw.js';

const edge = (p, q, kind) => seg(...p, ...q, kind);
const mark = (p, name, dx, dy) => pt(...p, name, dx, dy);
const right = (x, y, dir = 1) => path(`M ${x} ${y-8} h ${8*dir} v 8`, 'guide');
const line = (points, kind) => points.map((p, i) => edge(p, points[(i+1)%points.length], kind)).join('');
const text = (lang, zh, en) => lang === 'zh' ? zh : en;

const para = [[48,152],[202,152],[280,52],[126,52]];
const diamond = [[61,100],[180,37],[299,100],[180,163]];

export function quadrilateral(type) {
  return (_, lang) => {
    let points = para;
    if (type === 'square') points = [[112,154],[220,154],[220,46],[112,46]];
    if (type === 'trapezium') points = [[65,153],[245,153],[245,54],[101,54]];
    if (type === 'rhombus') points = diamond;
    const [a,b,c,d] = points;
    const tags = type === 'rhombus' ? [[-18,5],[7,-8],[7,4],[6,17]] : [[-17,15],[5,16],[6,-4],[-16,-4]];
    let s = poly(points,'soft') + line(points) + points.map((p,i)=>mark(p,'ABCD'[i],...tags[i])).join('');
    if (type === 'pair') {
      s += edge(a,c,'accent') + label(105,170,'〉') + label(188,49,'〉') + label(112,148,'8') + label(200,73,'8');
    } else if (type === 'opposites') {
      s += edge(a,c,'accent') + label(93,139,'α') + label(245,64,'α') + label(85,119,'β') + label(241,88,'β');
    } else if (type === 'square') {
      s += right(...a) + label(160,147,'5') + label(92,104,'5');
    } else if (type === 'trapezium') {
      s += part('right-mark',right(...b,-1)) + label(87,141,'70°') + label(144,170,'〉') + label(161,50,'〉');
    } else if (type === 'rhombus') {
      s += edge(a,c,'guide') + edge(b,d,'accent') + mark([180,100],'O',7,15);
      s += label(112,54,'s') + label(241,57,'s') + label(240,146,'s') + label(113,149,'s');
    }
    return s;
  };
}

export function grid(cols, rows) {
  return (_,lang) => {
    const k=30, x=(360-cols*k)/2, y=35;
    let s=part('grid',poly([[x,y],[x+cols*k,y],[x+cols*k,y+rows*k],[x,y+rows*k]],'soft'))+part('tile',poly([[x,y],[x+k,y],[x+k,y+k],[x,y+k]],'tile-outline'));
    for(let i=0;i<=cols;i++) s+=seg(x+i*k,y,x+i*k,y+rows*k, 'ink');
    for(let j=0;j<=rows;j++) s+=seg(x,y+j*k,x+cols*k,y+j*k, 'ink');
    return s+part('columns',seg(x,y+rows*k,x+cols*k,y+rows*k)+label(x+cols*k/2-12,y+rows*k+22,`${cols} cm`))+part('rows',seg(x,y,x,y+rows*k)+label(x-45,y+rows*k/2,`${rows} cm`))+label(x+3,y+20,'1');
  };
}

export function pieces(_,lang) {
  const p=[[25,135],[65,75],[65,135]], q=[[65,135],[65,75],[130,75],[130,135]];
  const r=[[216,75],[256,135],[216,135]], u=[[151,135],[151,75],[216,75],[216,135]];
  return part('before-p',poly(p,'shade')+line(p))+part('before-q',poly(q,'soft')+line(q))+
    part('after',part('piece-p',poly(r,'shade')+line(r))+part('piece-q',poly(u,'soft')+line(u)))
    +label(46,125,'3')+label(85,114,'5')+label(178,113,'5')+label(224,126,'3')+label(65,170,text(lang,'面积单位：cm²','Area units: cm²'));
}

export function rectangleDiagonal(_,lang) {
  const a=[77,155], b=[245,155], c=[245,50], d=[77,50];
  return poly([a,b,c],'shade')+poly([a,c,d],'soft')+line([a,b,c,d])+edge(a,c,'accent')
    +mark(a,'A',-17,15)+mark(b,'B',5,15)+mark(c,'C',5,-4)+mark(d,'D',-17,-4)
    +right(...b,-1)+path('M77 58 h8 v-8','guide')
    +label(151,178,'b')+label(252,107,'h');
}

export function splitTriangle(outside) {
  return (_,lang) => {
    const a=outside?[38,150]:[50,150], b=outside?[198,150]:[274,150], c=outside?[251,43]:[134,38];
    const h=[c[0],a[1]];
    let s=poly([a,b,c],'soft')+line([a,b,c]);
    if (outside) s+=poly([b,h,c],'shade')+edge(b,h,'guide')+edge(b,c);
    else s+=poly([a,h,c],'shade')+edge(a,c)+edge(a,h);
    s+=edge(h,c,'guide')+right(...h,-1)+mark(a,'A',-14,15)+mark(b,'B',4,15)+mark(c,'C',5,-7)+mark(h,'H',2,16);
    return s+(outside
      ? label(104,174,'b')+label(220,174,'x')+label(258,100,'h')
      : label(90,173,'u')+label(204,173,'v')+label(144,103,'h'));
  };
}

export function curtain(mode) {
  return (t,lang) => {
    const numeric=mode!=='general', yTop=55, yBase=143, a=[91,yBase], b=[223,yBase];
    const c=[42+263*t,yTop], p=[144,yTop], h=[c[0],yBase];
    let s=part('track',seg(21,yTop,337,yTop,'guide'))+seg(20,yBase,338,yBase,'guide');
    if (mode==='compare'||mode==='general') s+=poly([a,b,p],'soft')+edge(a,p,'guide')+edge(p,b,'guide')+mark(p,'P',-13,-9);
    s+=poly([a,b,c],'shade')+line([a,b,c])+edge(h,c,'guide')+right(...h, c[0]>280?-1:1);
    s+=mark(a,'A',-13,19)+mark(b,'B',-8,19)+mark(c,'C',4,-12)+mark(h,'H',4,14);
    s+=label(143,169,numeric?'6 cm':'b')+label(Math.min(305,Math.max(9,c[0]+10)),103,numeric?'4 cm':'h');
    return s;
  };
}

export function wrongHeight(_,lang) {
  const a=[56,153], b=[216,153], h=[96,153], c=[96,57];
  return poly([a,b,c],'soft')+line([a,b,c])+edge(c,h,'guide')+right(...h)+mark(a,'A',-15,15)+mark(b,'B',6,15)+mark(c,'C',5,-8)+mark(h,'H',2,18)
    +label(126,177,'6 cm')+label(106,106,'4 cm')+label(42,96,'AC');
}

export function parallelogram(mode) {
  return (t,lang) => {
    if(mode==='wide') {
      const a=[35,148], b=[158,148], d=[174,62], c=[297,62];
      return poly([a,c,d],'soft')+poly([a,b,c],'shade')+line([a,b,c,d])+edge(a,c,'accent')
        +seg(25,148,321,148,'guide')+seg(297,62,297,148,'guide')+right(297,148,-1)
        +mark(a,'A',-12,15)+mark(b,'B',2,15)+mark(c,'C')+mark(d,'D',-12,-6)+mark([297,148],'H',3,15)+label(88,172,'b')+label(228,53,'b')+label(302,111,'h');
    }
    const a=[37,145], b=[184,145], d=[79,82], c=[226,82], f=[79,145];
    const shift=147*t, v=p=>[p[0]+shift,p[1]], moving=[v(a),v(f),v(d)];
    return part('before',poly([a,b,c,d],'outline-guide'))+part('after',poly([f,[c[0],145],c,d],'outline-guide'))+
      part('fixed',poly([f,b,c,d],'soft')+line([f,b,c,d]))+part('cut',poly([a,f,d],'outline-guide'))+
      part('moved',poly(moving,'shade')+line(moving,'accent'))
      +seg(...a,...d,'guide')+seg(...a,...f,'guide')+right(...f)+label(101,174,'7 cm')+label(85,117,'3 cm');
  };
}

export function trapezium(mode) {
  return (_,lang) => {
    const a=[48,150], b=[280,150], d=[93,63], c=[209,63];
    let s=poly([a,b,c],'shade')+poly([a,c,d],'soft')+line([a,b,c,d])+edge(a,c,'accent')+seg(209,63,209,150,'guide')+right(209,150)
      +mark(a,'A',-13,13)+mark(b,'B',5,12)+mark(c,'C')+mark(d,'D',-14,-5)+mark([209,150],'H',5,13);
    const number=mode==='numeric';
    return s+label(148,177,number?'8 cm':'b')+label(144,54,number?'4 cm':'a')+label(214,112,number?'3 cm':'h');
  };
}

export function rhombus(mode) {
  return (_,lang) => {
    const [a,b,c,d]=diamond, o=[180,100];
    let s=poly([a,b,c],'shade')+poly([a,c,d],'soft')+line(diamond)+edge(a,c,'accent')+edge(b,d,'guide')+right(...o)
      +mark(a,'A',-18,5)+mark(b,'B',4,-7)+mark(c,'C',6,5)+mark(d,'D',4,17)+mark(o,'O',5,17);
    if(mode==='inverse') return s+label(196,96,'AC = ?')+label(188,58,'BD = 7 cm')+label(17,192,'42 cm²');
    return s+label(97,96,'d₁')+label(186,69,'d₂');
  };
}

export function rectangleCounter() {
  const p=[[96,148],[240,148],[240,40],[96,40]];
  return poly(p,'soft')+line(p)+edge(p[0],p[2],'accent')+edge(p[1],p[3],'guide')+p.map((v,i)=>mark(v,'ABCD'[i],[-14,4,4,-14][i],[12,12,-5,-5][i])).join('')
    +label(153,171,'4 cm')+label(246,97,'3 cm')+label(107,117,'5 cm');
}

export function butterfly(mode) {
  return (_,lang) => {
    // Parallel bases of widths 120 and 200 intersect the diagonals at a height ratio of 3:5.
    const a=[108,42], b=[228,42], c=[279,162], d=[79,162], o=[172.125,87];
    let s=poly([a,b,o],'soft')+poly([d,o,c],'soft')+poly([a,o,d],'shade')+poly([b,c,o],'shade')
      +line([a,b,c,d])+edge(a,c,'accent')+edge(b,d,'accent')+mark(a,'A',-16,-4)+mark(b,'B',5,-5)+mark(c,'C',5,16)+mark(d,'D',-16,16)+mark(o,'O',3,-8);
    if(mode==='wings') s+=label(109,110,'x')+label(228,107,'y');
    if(mode==='numeric') s+=label(163,70,'9')+label(111,108,'15')+label(225,107,'?');
    if(mode==='ratio') s+=label(199,82,'3k')+label(135,129,'5k')+label(100,100,'?')+label(161,65,'9');
    return s;
  };
}
