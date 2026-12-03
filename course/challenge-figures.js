import {seg,poly,pt,circ,path,label,part} from './draw.js';

const rect=(x,y,w,h,kind='ink')=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],kind);
const edge=(p,q,kind='ink')=>seg(...p,...q,kind);
const marks=(points,offsets={})=>Object.entries(points).map(([name,p])=>pt(...p,name,...(offsets[name]||[6,-6]))).join('');
const unit=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[0]-a[0])/d,(b[1]-a[1])/d];};
const shift=(p,v,k)=>[p[0]+k*v[0],p[1]+k*v[1]];
function corner(a,o,b,length=9){
  const u=unit(o,a),v=unit(o,b),p=shift(o,u,length),q=shift(o,v,length),m=shift(p,v,length);
  return edge(p,m,'guide')+edge(m,q,'guide');
}
function angleMark(a,o,b,r=19){
  const u=unit(o,a),v=unit(o,b),p=shift(o,u,r),q=shift(o,v,r);
  return path('M '+p+' A '+r+' '+r+' 0 0 '+(u[0]*v[1]-u[1]*v[0]>0?1:0)+' '+q,'accent');
}
function tick(a,b,count=1){
  const u=unit(a,b),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],n=[-u[1],u[0]];
  return Array.from({length:count},(_,i)=>{
    const centre=shift(m,u,(i-(count-1)/2)*5);
    return edge(shift(centre,n,-4),shift(centre,n,4),'accent');
  }).join('');
}
export const tileRows=[4,3,1];
export function tileFence(){
  const s=37,x=106,y=164,cells=[];
  let seams='',rim='';
  tileRows.forEach((n,j)=>{for(let i=0;i<n;i++){
    const l=x+i*s,t=y-(j+1)*s;cells.push(rect(l,t,s,s,'soft'));
    for(const [di,dj,p,q] of [[-1,0,[l,t],[l,t+s]],[1,0,[l+s,t],[l+s,t+s]],[0,-1,[l,t+s],[l+s,t+s]],[0,1,[l,t],[l+s,t]]]){
      if(i+di>=0&&i+di<(tileRows[j+dj]||0)){if(di+dj>0)seams+=edge(p,q,'guide');}
      else rim+=edge(p,q,'accent');
    }
  }});
  return part('tiles',cells.join(''))+part('bottom',cells.slice(0,4).join(''))+seams+
    part('rim',rim)+part('side',seg(x,y+9,x+s,y+9)+label(x+13,y+28,'?'));
}
export function changingFrame(t,lang){
  const z=lang==='zh';return part('old',rect(31,66,112,77,'soft'))+part('new',rect(213,45,91,112,'shade'))+
    part('a',seg(31,143,143,143,'accent'))+part('b',seg(31,66,31,143,'accent'))+
    part('c',seg(213,157,304,157,'accent'))+part('d',seg(304,45,304,157,'accent'))+
    label(39,108,z?'周长 54 cm':'Perimeter 54 cm')+label(227,180,'−3 cm')+label(313,104,'+5 cm');
}
export function beads(){
  const ux=15,uy=15,x=82,y=57,cols=14,rows=7;
  const dot=(i,j)=>circ(x+i*ux,y+j*uy,3.7,'point');
  const across=j=>Array.from({length:cols},(_,i)=>dot(i,j)).join('');
  const down=i=>Array.from({length:rows},(_,j)=>dot(i,j)).join('');
  return part('frame',rect(x,y,(cols-1)*ux,(rows-1)*uy)+part('long',across(0))+across(rows-1)+
    part('short',down(0))+down(cols-1))+part('corners',[[0,0],[cols-1,0],[cols-1,rows-1],[0,rows-1]].map(([i,j])=>circ(x+i*ux,y+j*uy,7,'accent')).join(''));
}
export function turnedTiles(){
  const x=96,y=39,u=32,v=128;
  return part('large',rect(x,y,v+u,v))+Array.from({length:4},(_,j)=>part(j===0?'tile':'stack',
    rect(x,y+j*u,v,u,j%2?'soft':'shade'))).join('')+part('turned',rect(x+v,y,u,v,'soft'))+
    part('width',seg(x+v,y+v,x+v+u,y+v,'accent'))+part('length',seg(x+v,y,x+v,y+v,'accent'))+
    part('outside',seg(x,y+v,x+u+v,y+v,'accent'));
}
export function patch(){
  const A=[55,156],B=[225,156],C=[225,20],E=[140,156],D=[225,88],p={A,B,C,D,E};
  return poly([A,B,C],'soft')+poly([A,E,D],'shade')+edge(A,D)+edge(E,D)+corner(A,B,C)+
    tick(A,E)+tick(E,B)+tick(B,D,2)+tick(D,C,2)+marks(p,{A:[-13,13],B:[6,14],E:[-3,18]})+
    part('base',seg(55,179,225,179,'guide')+label(123,194,'20 cm'))+
    part('height',seg(249,20,249,156,'guide')+label(255,90,'16 cm'));
}
export function flag(){
  const Q=[100,159],R=[276,159],S=[188,159-88*Math.tan(52*Math.PI/180)],P=[30,159];
  return poly([Q,R,S],'soft')+edge(P,Q)+angleMark(P,Q,S,25)+tick(Q,S)+tick(R,S)+
    label(49,136,'128°')+marks({P,Q,R,S},{P:[-4,18],Q:[-4,18],R:[-2,18]});
}
export function diagonalWalk(){
  const x=59,y=43,w=76,h=102,A=[x,y+h],B=[x+w,y+h],C=[x+w,y],D=[x+2*w,y],E=[x+2*w,y+h],F=[x+3*w,y+h];
  return Array.from({length:3},(_,i)=>rect(x+i*w,y,w,h,'soft')).join('')+
    part('trail',edge(A,C,'accent')+edge(C,D,'accent')+edge(D,E,'accent')+edge(E,F,'accent'))+
    corner(A,B,C)+marks({A,B,C,D,E,F},{A:[-12,11],B:[-4,19],C:[-6,-10],D:[-3,-10],E:[-4,18],F:[4,11]})+
    label(83,172,'6 cm')+label(14,99,'8 cm');
}
export function equalAngles(){
  const A=[178,36],B=[63,164],C=[293,164];return poly([A,B,C],'soft')+
    angleMark(A,B,C)+angleMark(B,C,A)+marks({A,B,C},{B:[-12,15],C:[5,15]});
}
function compassArc(centre,r,from,to){
  const at=d=>[centre[0]+r*Math.cos(d*Math.PI/180),centre[1]+r*Math.sin(d*Math.PI/180)];
  return path('M '+at(from)+' A '+r+' '+r+' 0 0 1 '+at(to),'guide');
}
export function bisectConstruction(perpendicular){
  const A=[99,165],B=[261,165],M=[180,165],P=[180,165-81*Math.sqrt(3)];
  return edge([45,165],[315,165],'guide')+poly([A,B,P],'soft')+compassArc(A,162,-67,-53)+compassArc(B,162,-127,-113)+edge(P,M,'accent')+
    (perpendicular?tick(A,M,2)+tick(M,B,2)+tick(P,A)+tick(P,B):tick(P,A)+tick(P,B)+angleMark(A,P,M)+angleMark(M,P,B))+
    marks({A,B,M,P},{A:[-13,16],B:[5,16],M:[-3,18]});
}
export function cutSquare(t){
  const x=107,y=23,w=145,a=45+49*t,b=w-a;
  return part('whole',rect(x,y,w,w))+part('aa',rect(x,y,a,a,'shade'))+
    part('ab',rect(x+a,y,b,a,'soft'))+part('ba',rect(x,y+a,a,b,'soft'))+
    part('bb',rect(x+a,y+a,b,b,'shade'))+part('a',seg(x,y+w+6,x+a,y+w+6)+label(x+a/2,y+w+22,'a'))+
    part('b',seg(x+a,y+w+6,x+w,y+w+6)+label(x+a+b/2,y+w+22,'b'))+label(x-16,y+a/2,'a')+label(x-16,y+a+b/2,'b');
}
const onRing=(d)=>[179+78*Math.cos(d*Math.PI/180),101+78*Math.sin(d*Math.PI/180)];
const arcPath=(a,b,large=0,sweep=1)=>path('M '+a+' A 78 78 0 '+large+' '+sweep+' '+b,'accent');
export function sameArc(t){
  const A=onRing(147),B=onRing(33),X=onRing(220),Y=onRing(273+45*t),Z=onRing(91);
  return circ(179,101,78)+edge(A,B)+edge(A,Z,'guide')+edge(B,Z,'guide')+poly([A,X,B],'ink')+poly([A,Y,B],'ink')+
    part('arc',arcPath(B,A))+angleMark(A,X,B)+angleMark(A,Y,B)+marks({A,B,X,Y,Z},{A:[-16,7],B:[6,5],X:[-16,-2],Z:[-4,17]});
}
function cross(a,b,c,d){
  const q=[b[0]-a[0],b[1]-a[1]],r=[d[0]-c[0],d[1]-c[1]],u=((c[0]-a[0])*r[1]-(c[1]-a[1])*r[0])/(q[0]*r[1]-q[1]*r[0]);
  return shift(a,q,u);
}
export function chords(t){
  const A=onRing(215),B=onRing(16+23*t),C=onRing(306),D=onRing(129),E=cross(A,B,C,D);
  return circ(179,101,78)+poly([A,E,C],'soft')+poly([D,E,B],'shade')+edge(A,B)+edge(C,D)+
    part('arcBC',arcPath(C,B))+part('arcAD',arcPath(D,A))+marks({A,B,C,D,E},{A:[-16,-2],E:[2,16],D:[-13,13]});
}
function foot(p,a,b){const u=unit(a,b);return shift(a,u,(p[0]-a[0])*u[0]+(p[1]-a[1])*u[1]);}
export function bisectorRatio(t){
  const A=[132,24],B=[41,166],C=[313,166],H=[132,166];
  const ab=Math.hypot(A[0]-B[0],A[1]-B[1]),ac=Math.hypot(A[0]-C[0],A[1]-C[1]);
  const bisected=B[0]+(C[0]-B[0])*ab/(ab+ac);
  const x=t<=.5?142+(bisected-142)*2*t:bisected+(225-bisected)*(2*t-1);
  const D=[x,166],F=foot(D,A,B),K=foot(D,A,C);
  const equal=t===.5?angleMark(B,A,D,15)+angleMark(D,A,C,15)+tick(D,F)+tick(D,K):'';
  return poly([A,B,D],'soft')+poly([A,D,C],'shade')+edge(A,D,'accent')+
    edge(D,F,'guide')+edge(D,K,'guide')+edge(A,H,'guide')+corner(D,F,A,6)+corner(D,K,A,6)+corner(A,H,B,6)+
    equal+marks({A,B,C,D,F,K,H},{B:[-12,16],C:[6,14],D:[0,18],H:[-10,18],F:[-15,-3]});
}
export function similarAltitude(){
  const B=[45,168],C=[311,168],D=[140,168],A=[140,168-Math.sqrt(95*171)];
  return poly([A,B,D],'soft')+poly([A,D,C],'shade')+edge(A,D,'accent')+corner(B,A,C)+corner(A,D,C)+
    marks({A,B,C,D},{B:[-10,17],C:[5,14],D:[-3,19]});
}
