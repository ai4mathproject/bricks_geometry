import {problem} from './problems.js';
import {seg, poly, pt, label, circ, path, part} from './draw.js';

export const worlds = [
  {id:"classics", title:["欧氏几何经典证明","Classical Euclidean proofs"], levels:[
    problem("classic-exterior", {
    title: ["把一边延长","Extend one side"],
    given: ["三角形在 C 处的一边延长后，外角 e 与内角 c 拼成平角。另两个内角为 a、b。","Extend a side of a triangle at C. Exterior angle e and interior angle c make a straight angle. Call the other interior angles a and b."],
    ask: ["不量角，说明 e 为什么等于 a + b。","Without measuring, show why e equals a + b."],
    hint: ["把三角形内角和与平角分别写成 180°；两边都有 c。","Write the triangle angle sum and the straight angle as 180°. Both contain c."],
    reasons: [
      ["两边加上 c 后都是 180°","Adding c gives 180° on either side"],
      ["减掉相同的内角 c","Cancel the same interior angle c"]
    ],
    others: [
      ["外角一定是直角","An exterior angle must be a right angle","have right : e = 90 := by omega","只有内角 c 为直角时，它的邻角才也是直角。","Its neighbour is a right angle only when c is a right angle."]
    ],
    diagram: ()=>poly([[42,155],[144,48],[209,155]])+seg(209,155,324,155)+pt(42,155,'A',-9,17)+pt(144,48,'B')+pt(209,155,'C',0,18)+pt(310,155,'D',3,17)+label(76,141,'a')+label(140,86,'b')+label(182,144,'c')+label(219,141,'e')
  }),
    problem("classic-detour", {
    title: ["三角形的两边之和为什么大于第三边？","Why the detour is longer"],
    given: ["在三角形 ABC 中，沿 BA 过 A 延长到 D，使 AD = AC。D、A、B 在同一条直线上，A 在 D 与 B 之间。","In triangle ABC, extend BA beyond A to D so that AD = AC. Points D, A and B are collinear, with A between D and B."],
    ask: ["为什么从 B 经 A 到 C 的路比 BC 长？","Why is the path from B through A to C longer than BC?"],
    hint: ["AD 与 AC 等长，所以 ∠ACD 与 ∠CDA 相等。比较大三角形 DCB 的 C 角和 D 角，再看哪个角对着更长的边。","Since AD = AC, angles ACD and CDA are equal. Compare angles C and D in the large triangle DCB. The larger angle faces the longer side."],
    reasons: [
      ["C 处整角比 D 处角大","The whole angle at C is larger than the angle at D"],
      ["所以它对面的 BD 比 BC 长","Its opposite side BD is therefore longer than BC"],
      ["用 BA + AC 代换延长后的 BD","Replace BD by BA + AC using the extension"]
    ],
    others: [
      ["折线路程总等于直线路程", "The detour and the direct path are always equal", "have equal : bc=bd := by grind", "A 不在 BC 上。延长线给出的是 BD = BA + AC。", "A is off BC. The extension gives BD = BA + AC."]
    ],
    diagram: ()=>{const a=[142,152],c=[142,68],b=[286,152],d=[58,152];return poly([d,c,b])+seg(...a,...c,'accent')+pt(...a,'A',0,18)+pt(...b,'B')+pt(...c,'C')+pt(...d,'D',-5,18);}
  }),
    problem("classic-complements", {
    title: ["对角线两旁的空地","The two empty fields"],
    given: ["沿长方形的对角线任选一点 P，过 P 作两条平行于边的线。整幅图的两半等积；左上和右下的小长方形也分别被同一条对角线平分。把两对小三角形的面积之和分别记作 k、m。","Choose P on a rectangle’s diagonal and draw the two parallels to its sides through P. The diagonal halves the large rectangle and each of the top-left and bottom-right rectangles. Call the totals of the small triangular pieces above and below it k and m."],
    ask: ["为什么另外两块涂色长方形的面积相等？","Why do the two shaded rectangles have equal area?"],
    hint: ["同一条对角线切出的每一对小三角形都全等。先把小块配对，再从两个大半块中去掉它们。","Each pair of little triangles fits exactly. Match those pieces, then remove them from the equal halves."],
    control: ["沿对角线移动 P","Slide P along the diagonal"],
    dragRail: [[72,52.609022556390975],[262,148.3233082706767]],
    reasons: [
      ["把两边的小三角形配对，得到 k = m","Match the small triangular pieces to get k = m"],
      ["从等积的两半中分别减去面积相等的小三角形","Remove the equal small totals from the equal large halves"]
    ],
    others: [
      ["两块空地的宽一定相等","The shaded rectangles must have equal widths","have widths : blue = k := by omega","同面积的长方形可以一窄一宽。图中要比较的是去掉公共面积后的剩余。","Equal areas can have different widths. Compare what remains after removing matching pieces."]
    ],
    diagram: t=>{const x=72+t*190,y=38+(x-43)*134/266;return part('above',part('piece-p',poly([[43,38],[x,38],[x,y]],'outline-guide'))+part('piece-q',poly([[x,y],[309,y],[309,172]],'outline-guide')))
    +part('below',poly([[43,38],[43,y],[x,y]],'outline-guide')+poly([[x,y],[x,172],[309,172]],'outline-guide'))
    +poly([[43,38],[309,38],[309,172],[43,172]],'ink')+part('blue',poly([[x,38],[309,38],[309,y],[x,y]],'shade'))+part('gold',poly([[43,y],[x,y],[x,172],[43,172]],'soft'))+seg(x,38,x,172)+seg(43,y,309,y)+seg(43,38,309,172,'accent')+pt(x,y,'P');}
  }),
    problem("classic-midpoints", {
    title: ["任意四边形里的平行四边形","A parallelogram hiding in a quadrilateral"],
    given: ["凸四边形 ABCD 中，E、F、G、H 分别是 AB、BC、CD、DA 的中点。图中依次连接了这四个中点。","In convex quadrilateral ABCD, E, F, G and H are the midpoints of AB, BC, CD and DA. The four midpoints are joined in order."],
    ask: ["怎样证明 EFGH 是平行四边形？","How can you prove EFGH is a parallelogram?"],
    hint: ["添上 AC、BD。三角形两条边的中点连线平行于第三边。哪些中点连线平行于同一条对角线？","Draw AC and BD. The segment joining two side midpoints of a triangle is parallel to its third side. Which of your midpoint segments follow the same diagonal?"],
    reasons: [
      ["EF 和 GH 都平行于 AC，因此彼此平行","EF and GH both run parallel to AC, so they are parallel"],
      ["FG 和 HE 都平行于 BD，因此彼此平行","FG and HE both run parallel to BD, so they are parallel"],
      ["两组对边分别平行，合起来便是所求","Both pairs of opposite sides are parallel"]
    ],
    others: [
      ["相邻的 EF 和 FG 必定平行", "Adjacent sides EF and FG must be parallel", "have adjacent : g.parallel (g.line E F) (g.line F G) := by assumption", "这两边分别平行于不同的对角线。", "These sides follow different diagonals."]
    ],
    diagram: ()=>{const p=[[48,60],[250,36],[314,143],[84,174]];const m=p.map(([x,y],i)=>[(x+p[(i+1)%4][0])/2,(y+p[(i+1)%4][1])/2]);return poly(p,'ink')+seg(...p[0],...p[2],'guide')+seg(...p[1],...p[3],'guide')+poly(m)+p.map((v,i)=>pt(...v,'ABCD'[i])).join('')+m.map((v,i)=>pt(...v,'EFGH'[i])).join('');}
  }),
    problem("classic-cyclic", {
    title: ["圆内接四边形的对角","Opposite angles on a circle"],
    given: ["A、B、C、D 依次在同一条圆周上。连接这四个点，得到四边形 ABCD。","A, B, C and D lie in that order on a circle. They are joined to form quadrilateral ABCD."],
    ask: ["说明 ∠BAD 与 ∠BCD 的和一定是 180°。","Show that ∠BAD and ∠BCD must add to 180°."],
    hint: ["圆周角等于所对弧度数的一半，那段弧不含角的顶点。两个对角都望向 B 和 D，它们截到的两段弧合起来有多少度？","An inscribed angle measures half its intercepted arc, the arc opposite its vertex. Both angles look towards B and D. How many degrees do their two arcs cover together?"],
    reasons: [
      ["两段弧合计 360°，代入两个圆周角的两倍","Replace the two arcs of a full turn with twice their inscribed angles"],
      ["对角和的两倍是 360°，所以对角和是 180°","Twice the angle sum is 360°, so the sum is 180°"]
    ],
    others: [
      ["四个顶点同在圆上，对角必相等","Having all vertices on a circle makes opposite angles equal","have equal : a = c := by omega","两个角所对的是互补的两段弧，弧长不必相等。","The arcs complete the circle; their lengths need not match."]
    ],
    diagram: ()=>{const p=[215,295,25,123].map(d=>[178+78*Math.cos(d*Math.PI/180),103+78*Math.sin(d*Math.PI/180)]);return circ(178,103,78)+part('arc-bcd',path('M '+p[1].join(' ')+' A 78 78 0 1 1 '+p[3].join(' '),'accent'))+part('arc-bad',path('M '+p[3].join(' ')+' A 78 78 0 0 1 '+p[1].join(' '),'guide'))+poly(p,'shade')+seg(...p[1],...p[3],'guide')+p.map((v,i)=>pt(...v,'ABCD'[i])).join('');}
  }),
  ]},
];
