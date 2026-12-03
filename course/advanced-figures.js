import {seg, poly, pt, label, circ, path, part} from './draw.js';

const mid = (a,b) => [(a[0]+b[0])/2,(a[1]+b[1])/2];
const lerp = (a,b,k) => [a[0]+k*(b[0]-a[0]),a[1]+k*(b[1]-a[1])];
const ray = (a,b,kind='ink') => seg(...a,...b,kind);
const mark = (p,name,dx=6,dy=-6) => pt(...p,name,dx,dy);
const dist = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1]);
const foot = (p,a,b) => {
  const dx=b[0]-a[0],dy=b[1]-a[1];
  return lerp(a,b,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy));
};
const onCircle = (o,r,theta) => [o[0]+r*Math.cos(theta),o[1]+r*Math.sin(theta)];
const weighted = (points,w) => [0,1].map(i=>points.reduce((s,p,k)=>s+p[i]*w[k],0)/w.reduce((a,b)=>a+b));
const shape = (v) => poly(v,'soft')+v.map((p,i)=>ray(p,v[(i+1)%v.length])).join('');

export const similar = (t,mode='cut') => {
  let a=[83+32*t,26],b=[35,171],c=[319,171];
  if(mode==='ratio'){
    a=[96,28]; b=[56,132]; c=onCircle(a,1.5*dist(a,b),.32+.45*t);
  } else if(mode==='areas'){
    b=[63,174]; c=[291,174]; a=[112+64*t,22];
  }
  const k=mode==='ratio'?2/3:0.5;
  const d=lerp(a,b,k),e=lerp(a,c,k);
  let ink=shape([a,b,c])+poly([a,d,e],'shade')+ray(d,e,'accent');
  if(mode==='areas'){
    const h=foot(a,b,c),k=foot(a,d,e);
    ink+=ray(d,mid(b,c),'guide')+ray(e,mid(b,c),'guide')+ray(a,h,'guide')+mark(h,'H',3,15)+mark(k,'K',4,14);
  }
  return ink+mark(a,'A',-14,-6)+mark(b,'B',-14,12)+mark(c,'C',3,15)+mark(d,'D',-17,-1)+mark(e,'E',6,-3);
};

export function pythagoras(t,mode='tile'){
  if(mode==='tile'){
    const a=26+16*t,b=100-a,y=48, left=26,right=220;
    const square=x=>[[x,y],[x+100,y],[x+100,y+100],[x,y+100]];
    const hole=[[left+a,y],[left+100,y+a],[left+b,y+100],[left,y+b]];
    const tiles=square(left).map((corner,i)=>poly([corner,hole[i],hole[(i+3)%4]],'soft')).join('');
    const sa=[[right,y],[right+a,y],[right+a,y+a],[right,y+a]];
    const sb=[[right+a,y+a],[right+100,y+a],[right+100,y+100],[right+a,y+100]];
    return part('whole',shape(square(left)))+part('tiles',tiles)+part('sq-c',poly(hole,'shade'))+
      shape(square(right))+part('sq-a',poly(sa,'shade'))+part('sq-b',poly(sb,'shade'))+
      ray([right+a,y],[right+100,y+a],'accent')+ray([right,y+a],[right+a,y+100],'accent')+
      label(left+41,y+54,'c²')+label(right+a/2-5,y+a/2+3,'a²')+label(right+a+b/2-5,y+a+b/2+3,'b²')+
      label(left+a/2-4,y-6,'a')+label(left+a+b/2-4,y-6,'b');
  }
  const a=[82,158],b=[82,38],c=[242,158];
  const isConverse=mode==='converse';
  return shape([a,b,c])+(isConverse?'':path('M82 144h14v14','accent'))+label(53,101,'6')+label(155,181,'8')+label(173,93,isConverse?'10':'c')
    +mark(a,'A',-15,15)+mark(b,'B',-16,-4)+mark(c,'C',6,6);
}

export function circleFigure(t,mode='diameter'){
  const o=[179,100],r=66;
  if(mode==='pi'){
    const small=[76,109],large=[238,105];
    return part('small-circle',circ(...small,21))+part('large-circle',circ(...large,63))+part('small-diam',seg(55,109,97,109,'accent'))+part('large-diam',seg(175,105,301,105,'accent'))
      +label(71,100,'2')+label(234,96,'6')+label(49,154,'C₁ = 2π')+label(210,191,'C₂ = ?');
  }
  if(mode==='tangent'||mode==='twin'){
    const c=[150,102],rr=55,p=[mode==='tangent'?c[0]+rr*5/3:272,102],dx=rr*rr/(p[0]-c[0]),dy=Math.sqrt(rr*rr-dx*dx);
    const u=[c[0]+dx,c[1]-dy],v=[c[0]+dx,c[1]+dy];
    const ink=part('circle',circ(...c,rr))+ray(c,p,'guide')+ray(c,u,'accent')+part('tangent',ray(u,p));
    return ink+(mode==='twin'?ray(c,v,'accent')+ray(v,p)+mark(v,'V',4,15):'')+mark(c,'O')+mark(u,'T')+mark(p,'P');
  }
  if(mode==='chord'){
    const y=o[1]+3*r/5,h=Math.sqrt(r*r-(y-o[1])**2),a=[o[0]-h,y],b=[o[0]+h,y],m=mid(a,b);
    return circ(...o,r)+ray(a,b)+ray(o,a,'guide')+ray(o,b,'guide')+ray(o,m,'accent')
      +mark(o,'O')+mark(a,'A',-19,9)+mark(b,'B',7,10)+mark(m,'M',3,16);
  }
  const a=[o[0]-r,o[1]],b=[o[0]+r,o[1]],p=onCircle(o,r,-2.55+t*1.85);
  return circ(...o,r)+ray(a,b)+ray(o,p,'accent')+(mode==='semicircle'?ray(a,p)+ray(p,b):'')
    +mark(o,'O',-4,17)+mark(a,'A',-17,5)+mark(b,'B',7,5)+mark(p,'P',0,-8);
}

export function polygons(t,mode='refine'){
  const o=[178,100],r=65;
  const n=mode==='square'||mode==='triangle'?4:2**(2+Math.min(4,Math.floor(t*4.999)));
  const phase=-Math.PI/2,points=(rad,offset)=>Array.from({length:n},(_,i)=>onCircle(o,rad,phase+offset+2*Math.PI*i/n));
  const inside=points(r,0),outside=points(r/Math.cos(Math.PI/n),Math.PI/n);
  let ink=part('outer',shape(outside))+part('disk',circ(...o,r,'accent'))+part('inner',poly(inside,'shade'))+inside.map((p,i)=>ray(p,inside[(i+1)%n])).join('');
  ink+=part('radius',ray(o,inside[0],'guide'))+part('apothem',ray(o,mid(inside[0],inside[1]),'guide'))+mark(o,'O',-14,15);
  if(mode==='triangle')return part('tile-square',shape(inside))+part('tile-edge',ray(inside[0],inside[1],'accent'))+
    inside.map(p=>ray(o,p,'guide')).join('')+part('apothem',ray(o,mid(inside[0],inside[1]),'accent'))+
    mark(o,'O',-15,13)+label(216,56,'6')+label(192,88,'3');
  if(mode==='square')ink+=part('diameter',ray(inside[0],inside[2],'guide'));
  if(mode==='refine')ink+=part('pi',label(13,32,'π = C/(2r)'))+part('half-circ',path('M '+(o[0]-r)+' '+o[1]+' a '+r+' '+r+' 0 0 1 '+(2*r)+' 0','accent'));
  return ink+label(9,180,'n = '+n);
}

export function ring(){
  return part('outer-disk',circ(170,101,76,'soft'))+part('annulus',path('M94 101a76 76 0 1 0 152 0a76 76 0 1 0 -152 0 M132 101a38 38 0 1 1 76 0a38 38 0 1 1 -76 0','ring-fill'))+
    part('inner-disk',circ(170,101,38,'shade'))+circ(170,101,38)+part('outer-radius',seg(170,101,246,101,'accent'))+part('inner-radius',seg(170,101,170,63,'accent'))+pt(170,101,'O',-15,13)+label(185,120,'6')+label(153,84,'3');
}

export function locus(t,mode='perp'){
  if(mode==='angle'){
    const v=[54,100],a=[260,23],b=[260,177],p=[110+109*t,100],f=foot(p,v,a),g=foot(p,v,b);
    return ray(v,a)+ray(v,b)+ray(v,[298,100],'guide')+ray(p,f,'accent')+ray(p,g,'accent')
      +mark(v,'V',-17,5)+mark(p,'P')+mark(f,'F',3,-8)+mark(g,'K',5,14)+mark(a,'A',5,3)+mark(b,'B',5,7);
  }
  if(mode==='distance'){
    const p=[192,63],m=[192,129],a=[104,129];
    return seg(62,129,302,129)+ray(m,p,'accent')+ray(p,a)+mark(m,'M',4,16)+mark(a,'A',-12,16)
      +mark(p,'P')+pt(269,129,'B',5,16)+path('M192 117h-12v12','guide')+label(149,147,'4')+label(202,105,'3');
  }
  const a=[90,128],b=[260,128],p=[175,27+61*t];
  return ray(a,b)+seg(175,17,175,178,'guide')+ray(a,p,'accent')+ray(b,p,'accent')
    +mark(a,'A',-14,15)+mark(b,'B',5,15)+mark(p,'P')+pt(175,128,'M',5,15)+path('M175 117h11v11','guide');
}

function triangle(t){
  const a=[115+35*t,34],b=[58,153],c=[288,153],m=mid(b,c),n=mid(a,c),l=mid(a,b);
  const o=[m[0],(dist(a,[m[0],0])**2-dist(b,[m[0],0])**2)/(2*(a[1]-b[1]))];
  const h=[a[0]+b[0]+c[0]-2*o[0],a[1]+b[1]+c[1]-2*o[1]];
  const w=[dist(b,c),dist(c,a),dist(a,b)],i=weighted([a,b,c],w),g=weighted([a,b,c],[1,1,1]);
  return {a,b,c,m,n,l,o,h,i,g};
}

export function centers(t,mode){
  if(mode==='outer'||mode==='altitude'){
    const u=[190+12*t,174],v=[274,52+8*t],w=[55,29];
    const a=mid(v,w),b=mid(w,u),c=mid(u,v);
    const fa=foot(a,b,c),fb=foot(b,a,c),fc=foot(c,a,b);
    const d=[fa[0]-a[0],fa[1]-a[1]],e=[fb[0]-b[0],fb[1]-b[1]];
    const k=((b[0]-a[0])*e[1]-(b[1]-a[1])*e[0])/(d[0]*e[1]-d[1]*e[0]);
    const h=[a[0]+k*d[0],a[1]+k*d[1]];
    return shape([u,v,w])+poly([a,b,c],'shade')+ray(a,b)+ray(b,c)+ray(c,a)
      +part('alt-a',ray(a,fa,'accent')+ray(a,h,'guide'))+part('alt-b',ray(b,fb,'guide')+ray(b,h,'guide'))+part('alt-c',ray(c,fc,'guide')+ray(c,h,'guide'))
      +(mode==='altitude'?mark(h,'H',5,15):'')
      +mark(a,'A',-2,-10)+mark(b,'B',-17,7)+mark(c,'C')+mark(u,'U',0,17)+mark(v,'V')+mark(w,'W',-15,-4);
  }
  if(mode==='ex'){
    const a=[155,24],b=[132,56],c=[190,56],w=[-dist(b,c),dist(c,a),dist(a,b)],e=weighted([a,b,c],w);
    const q=foot(e,b,c),f=foot(e,a,b),k=foot(e,a,c);
    return shape([a,b,c])+ray(a,lerp(a,f,1.12),'guide')+ray(a,lerp(a,k,1.12),'guide')+
      circ(...e,dist(e,q),'accent')+[a,b,c].map(v=>ray(v,e,'guide')).join('')+ray(e,f)+ray(e,q)+ray(e,k)+mark(a,'A')+mark(b,'B',-15,0)+mark(c,'C')+mark(e,'J',7,3);
  }
  if(mode==='incExact'){
    const a=[101,153],b=[101,45],c=[245,153],i=[137,117];
    const f=foot(i,b,c),q=foot(i,a,c),k=foot(i,a,b);
    return shape([a,b,c])+[a,b,c].map(v=>ray(v,i,'guide')).join('')+circ(...i,36,'accent')+
      [f,q,k].map(v=>ray(v,i,'accent')).join('')+mark(i,'I')+mark(a,'A',-16,11)+mark(b,'B',-13,-7)+mark(c,'C',5,13)
      +mark(f,'F',7,-4)+mark(q,'K',5,16)+mark(k,'L',-18,3)+label(81,89,'6')+label(184,174,'8')+label(186,93,'10');
  }
  const {a,b,c,m,n,l,o,h,i,g}=triangle(t);
  if(mode==='eulerDiagram'||mode==='feetDiagram'||mode==='nine'){
    const centre=mode==='eulerDiagram'?[177,75]:[177,70];
    const fit=p=>lerp(centre,p,.59);
    const s=fit(o),outerRadius=.59*dist(o,a),x=[2*o[0]-a[0],2*o[1]-a[1]],f=foot(h,b,c),ref=lerp(h,f,2),nine=mid(o,h);
    let lines=part('outer',circ(...s,outerRadius,'guide'))+shape([a,b,c].map(fit));
    const line=(u,v,kind='guide')=>ray(fit(u),fit(v),kind);
    if(mode==='eulerDiagram'){
      lines+=line(a,x)+line(h,x)+line(a,m)+line(a,h)+line(m,o)+line(h,o,'accent')
        +mark(fit(x),'X',4,11)+mark(fit(m),'M',6,13)+mark(fit(o),'O',-18,8)+mark(fit(g),'G',9,-1);
    }else if(mode==='nine'){
      const feet=[foot(a,b,c),foot(b,a,c),foot(c,a,b)];
      const ninePoints=[m,n,l,...feet,...[a,b,c].map(v=>mid(v,h))];
      lines+=part('nine',circ(...fit(nine),outerRadius/2,'accent'))+part('outer-radius',line(o,b))+part('nine-radius',line(nine,mid(h,a)))+line(h,o,'accent')+line(a,m)+line(h,x)
        +ninePoints.map(p=>mark(fit(p),'')).join('')+mark(fit(o),'O',-17,10)+mark(fit(nine),'N',7,4);
    }else{
      lines+=part('nine',circ(...fit(nine),outerRadius/2,'accent'))+line(a,ref)+line(h,x)+line(ref,x)+part('mirror',line([o[0],a[1]],[o[0],ref[1]+8]))
        +mark(fit(f),'F',-13,11)+mark(fit(ref),'X',-14,11)+mark(fit(m),'M',5,13)+mark(fit(x),'Z',5,12)+mark(fit(o),'O',-17,3);
    }
    return lines+mark(fit(a),'A',-13,-6)+mark(fit(b),'B',-14,8)+mark(fit(c),'C',6,10)+mark(fit(h),'H',7,4);
  }
  let ink=shape([a,b,c]);
  const tags=mark(a,'A',-13,-6)+mark(b,'B',-13,11)+mark(c,'C',5,10);
  if(mode==='circum'){
    const vertices=[a,b,c],factor=.60,anchor=[174,75];
    const fit=p=>lerp(anchor,p,factor),s=fit(o);
    return circ(...s,dist(o,a)*factor,'guide')+shape(vertices.map(fit))+[a,b,c].map(p=>ray(s,fit(p),'guide')).join('')
      +[m,n,l].map(p=>ray(fit(lerp(o,p,-.38)),fit(lerp(o,p,1.65)),'accent')).join('')
      +mark(fit(a),'A',-15,-3)+mark(fit(b),'B',-15,11)+mark(fit(c),'C',4,11)+mark(s,'O');
  }
  if(mode==='inc'){
    const f=foot(i,b,c),q=foot(i,a,c),k=foot(i,a,b);
    ink+=[a,b,c].map(v=>ray(v,i,'guide')).join('')+circ(...i,dist(i,f),'accent')+
      [f,q,k].map(v=>ray(v,i,'accent')).join('')+mark(i,'I',5,-4);
  }
  if(mode==='median'||mode==='third'){
    ink+=ray(a,m,'accent')+ray(b,n,'accent')+ray(m,n,'guide')+(mode==='third'?ray(c,l,'accent')+mark(l,'L',-15,-2):'')
      +mark(m,'M',4,17)+mark(n,'N',4,-6)+mark(g,'G',5,14)+(mode==='third'?mark(g,'X',-12,-6):'');
  }
  return ink+tags;
}

export function rightCenters(t){
  const b=[108,130],c=[252,130],o=mid(b,c);
  const radius=dist(b,c)/2;
  const p=[151,130-Math.sqrt(radius**2-(151-o[0])**2)+(.5-t)*46];
  const [x1,y1]=b,[x2,y2]=c,[x3,y3]=p;
  const d=2*(x1*(y2-y3)+x2*(y3-y1)+x3*(y1-y2));
  const q1=x1*x1+y1*y1,q2=x2*x2+y2*y2,q3=x3*x3+y3*y3;
  const center=[(q1*(y2-y3)+q2*(y3-y1)+q3*(y1-y2))/d,(q1*(x3-x2)+q2*(x1-x3)+q3*(x2-x1))/d];
  const h=[b[0]+c[0]+p[0]-2*center[0],b[1]+c[1]+p[1]-2*center[1]];
  const s=[x1,y1],z=[x2,y2];
  return shape([p,s,z])+ray(p,foot(p,s,z),'guide')+mark(s,'B',-13,14)+mark(z,'C')+mark(p,'A',-12,-7)+mark(o,'M',-16,18)+mark(center,'O',5,13)+mark(h,'H',6,-4);
}
