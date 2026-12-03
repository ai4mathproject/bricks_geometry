import {problem} from './problems.js';
import * as fig from './advanced-figures.js';

export const worlds = [
  {id:"sim", title:["相似、位似与面积比","Similarity, dilation and area"], levels:[
    problem("sim-parallel", {
    title: ["三角形中的平行线","A parallel cut"],
    given: ["D 在 AB 上，E 在 AC 上，DE ∥ BC。AD = 4，AB = 6，AC = 9。","D and E lie on AB and AC, with DE parallel to BC. AD = 4, AB = 6 and AC = 9."],
    ask: ["AE 有多长？","How long is AE?"],
    lesson: ["平行线使三角形 ADE 和 ABC 有两组对应角相等。两组角分别相等的三角形相似，所以对应边成同一比例。A 对应 A，D 对应 B，E 对应 C。","Parallel lines give triangles ADE and ABC two pairs of equal angles. Two matching pairs of angles make triangles similar, so their corresponding sides are in proportion. A matches A, D matches B and E matches C."],
    hint: ["把 AD/AB = AE/AC 交叉相乘。","Cross-multiply AD/AB = AE/AC."],
    control: ["改变图形的形状","Change the shape"],
    reasons: [
      ["对应边给出 6 × AE = 4 × 9","Match the sides: 6 × AE = 4 × 9"],
      ["解出 AE = 6","Solve for AE = 6"]
    ],
    others: [
      ["把 4 加到 9 上", "Add 4 to 9", "have half : x=9/2 := by grind", "长度在这里成比例。", "The lengths are proportional here."]
    ],
    diagram: t => fig.similar(t, 'ratio')
  }),
    problem("sim-midline", {
    title: ["连起两边中点","Join two midpoints"],
    given: ["D、E 分别是 AB、AC 中点，BC = 18。","D and E are the midpoints of AB and AC. BC = 18."],
    ask: ["用中位线定理求 DE 的长度。","Use the midsegment theorem to find the length of DE."],
    lesson: ["从 D 作 BC 的平行线，与 AC 交于 E′。由 AA 相似，AE′ 是 AC 的一半，所以 E′ 就是已知的中点 E。再看对应边，DE 也是 BC 的一半。这叫三角形中位线定理。","The parallel to BC through D meets AC at E′. AA gives AE′ = AC/2, so E′ is E. The same scale gives DE = BC/2. This is the triangle midsegment theorem."],
    hint: ["DE 连接两边的中点，它的长度和底边 BC 有什么关系？","The smaller triangle has half the side lengths."],
    control: ["改变图形的形状","Change the shape"],
    reasons: [
      ["BC 是 DE 的两倍，而 BC = 18","Put 18 into the doubled-length relation"],
      ["所以 DE = 18 ÷ 2 = 9","The two equal pieces are 9 each"]
    ],
    others: [
      ["两条平行线一样长", "Parallel segments have equal lengths", "have same : g.length D E=g.unit 18 := base", "平行关系描述方向，长度还要看比例。", "Parallelism describes direction; the scale supplies the lengths."]
    ],
    diagram: t => fig.similar(t, 'dilate')
  }),
    problem("sim-dilate", {
    title: ["从一个中心放大","Enlarge from one point"],
    given: ["D、E 为中点。以 A 为中心沿 AD、AE 各走原距离的两倍，D 到 B，E 到 C。DE = 7。","D and E are midpoints. Double each distance along the rays from A: D reaches B, and E reaches C. DE = 7."],
    ask: ["求放大后的线段 BC 的长度。","Find the length of the enlarged segment BC."],
    lesson: ["从同一点出发，把每个点到中心的距离乘以同一个正数，这种放大或缩小叫位似。这里中位线定理保证 DE 的像 BC 与它平行，且有两倍长。","A dilation places every point on its ray from a fixed centre and multiplies its distance by one positive factor. The midsegment theorem gives BC parallel to DE and twice as long."],
    hint: ["盯住两个端点各自的去向。","Track both endpoints."],
    control: ["改变图形的形状","Change the shape"],
    reasons: [
      ["放大后，BC 的长度是 DE 的两倍","Use the length scale factor two"],
      ["DE 长 7，所以 BC 长 14","Substitute the smaller length 7"]
    ],
    others: [
      ["在原来的长度上加 2","Add the scale instead of multiplying","exact given","两倍是乘 2。","Twice as long means multiply by two."]
    ],
    diagram: t => fig.similar(t, 'dilate')
  }),
    problem("sim-area", {
    title: ["放大后的面积","Area after enlargement"],
    given: ["D、E 是两边中点。ADE 的底 DE = 6，高 = 4，放大到 ABC 的长度比例是 2。","D and E are midpoints. Triangle ADE has base DE = 6 and height 4. The length scale to ABC is 2."],
    ask: ["大三角形面积是小三角形面积的几倍？","How many copies of the smaller area equal the larger area?"],
    lesson: ["对应的底和垂直高都放大两倍。小三角形面积是 6 × 4 ÷ 2 = 12，大三角形的底是 12、高是 8。一般地，长度乘 k，面积乘 k²。","Both the corresponding base and its perpendicular height double. The small area is 6 × 4 ÷ 2 = 12. The large base is 12 and its height is 8. A length scale k gives area scale k²."],
    hint: ["用大图的底和高核算面积。","Check the area using the large base and height."],
    control: ["改变图形的形状","Change the shape"],
    reasons: [
      ["底乘高是面积的两倍","Base times height is twice the area"],
      ["与 4 个小三角形的面积比较","Compare with four small triangle areas"]
    ],
    others: [
      ["面积也只翻倍","Double the area once","exact formula","底与高各贡献一个 2。","One factor of two comes from the base and one from the height."]
    ],
    diagram: t => fig.similar(t, 'areas')
  }),
  ]},
  {id:"pyth", title:["勾股定理与距离","Pythagoras and distance"], levels:[
    problem("pyth-tiles", {
    title: ["四块拼出勾股定理","Four tiles and Pythagoras"],
    given: ["把四个直角三角形沿外方框排好。直角边长 a、b，斜边长 c。记 U、V、W 为边长 a、b、c 的正方形面积。","Arrange four congruent right triangles inside the outer square. Their legs are a and b and their hypotenuse is c. Let U, V, W be the square areas on a, b, c."],
    ask: ["移去相同的四块，剩下的面积有什么关系？","After removing the same four tiles, how are the remaining areas related?"],
    lesson: ["中间四边都长 c；每个角旁的两个锐角合成 90°，所以中间也是正方形。大方形面积展开是 a² + 2ab + b²。四块三角形共 2ab，故剩下 c² = a² + b²。下面用整数面积核对这个消去步骤。","The central sides are all c. At each corner the adjacent acute angles total 90°, leaving a right angle. Expanding the outer square gives a² + 2ab + b². The four tiles total 2ab, leaving c² = a² + b². Check the cancellation with whole-number areas."],
    hint: ["外面的大正方形一样大，两种拼法里各有四个相同的直角三角形。","Count the same outer square two ways."],
    control: ["改变两条直角边的比例","Change the leg ratio"],
    reasons: [
      ["两种拼法都填满了同样大的正方形，所以总面积相等","Equate the two counts"],
      ["去掉两边相同的拼块面积","Cancel the common tile area"]
    ],
    others: [
      ["把斜边长度写成两直角边之和","Add leg lengths for the hypotenuse","exact pieces","这里去掉的是面积，得到的是平方关系。","Removing areas gives a relation between squares."]
    ],
    diagram: t => fig.pythagoras(t, 'tile')
  }),
    problem("pyth-ladder", {
    title: ["梯子的长度","Length of a ladder"],
    given: ["一把梯子 BC 靠在墙上。墙高 AB = 6，离墙 AC = 8。墙与地面垂直。","Ladder BC leans against a wall. AB = 6 up the wall and AC = 8 along the ground. Wall and ground are perpendicular."],
    ask: ["这把梯子有多长？说明你是怎样算出来的。","Verify that 10 length units fit exactly."],
    lesson: ["从直角对面找斜边。勾股定理给出 BC² = AB² + AC²。正长度由它的平方唯一确定，核对 10² 就够了。","The side opposite the right angle is the hypotenuse. Pythagoras gives BC² = AB² + AC². A positive length is determined by its square, so test 10²."],
    hint: ["先算两个小正方形的总面积。","First add the two smaller square areas."],
    reasons: [
      ["使用勾股关系","Use Pythagoras"]
    ],
    others: [
      ["沿墙和地面共走 14，所以梯长 14", "The wall-and-ground route is 14, so the ladder is 14", "have sum : c=14 := by grind", "梯子是两点间的直线段。", "The ladder follows the straight segment between the endpoints."]
    ],
    diagram: t => fig.pythagoras(t, 'legs')
  }),
    problem("pyth-converse", {
    title: ["三根木条能搭出直角吗？","Do three sticks make a right angle?"],
    given: ["三根木条拼成三角形，AB = 6，AC = 8，BC = 10。图上没有直角标记。","Three sticks make a triangle with AB = 6, AC = 8 and BC = 10. The diagram has no right-angle mark."],
    ask: ["怎样用三条边的长度判断 ∠A 是不是直角？","Determine by calculation whether A is a right angle."],
    lesson: ["用长度 6、8 的直角边另搭一个直角三角形，它的斜边平方为 6² + 8²，恰好等于 10²。正长度由平方决定，故这两个三角形三边分别相等；SSS 全等使直角位置也相同。这就是勾股定理的逆定理。","Build another triangle with perpendicular legs 6 and 8. Its hypotenuse squared is 6² + 8², equal to 10². A positive length is determined by its square, so all three sides match. SSS congruence transfers the right angle. This proves the converse of Pythagoras."],
    hint: ["先核对平方和，再用逆定理认出最长边对面的角。","Check the sum of squares, then use the converse at the angle opposite the longest side."],
    reasons: [
      ["核对两短边的平方和等于长边平方","Check that the leg squares sum to the longest side squared"],
      ["用逆定理判定 A 是直角","Apply the converse to certify a right angle at A"]
    ],
    others: [
      ["两短边相加等于长边", "Add the two shorter lengths to obtain the longest", "have other : g.angle A B C = g.degrees 90 := by assumption", "三角形满足的是平方和相等。", "This triangle satisfies equality of squared lengths."]
    ],
    diagram: t => fig.pythagoras(t, 'converse')
  }),
    problem("pyth-distance", {
    title: ["从点到直线，哪条线段最短？","Shortest route to a line"],
    given: ["从 P 向直线 AB 作垂足 M，PM = 3，MA = 4。","M is the perpendicular foot from P to line AB. PM = 3 and MA = 4."],
    ask: ["哪个距离较短，PM 还是 PA？","Which is shorter, PM or PA?"],
    lesson: ["直角三角形 PMA 给出 PA² = PM² + MA²。只要 A 与 M 不同，多加的 MA² 就是正数。因而所有线上点中，垂足到 P 最近，这也解释了点到线的距离如何量。","Triangle PMA gives PA² = PM² + MA². For any other point A on the line, MA² is positive. Thus the foot gives the shortest distance, which is how distance to a line is measured."],
    hint: ["比较 9 与 9 + 16。","Compare 9 with 9 + 16."],
    reasons: [
      ["将斜边平方换成两个平方的和","Replace the hypotenuse square by a sum"],
      ["比较平方值","Compare the squares"]
    ],
    others: [
      ["沿线偏离垂足也一样近", "An offset point is just as close", "have same : d*d=9 := by grind", "从垂足到 A 还有一段距离，所以 PA 的平方大于 PM 的平方。", "The extra positive square increases the distance."]
    ],
    diagram: t => fig.locus(t, 'distance')
  }),
  ]},
  {id:"circle", title:["圆、半径与切线","Circles, radii and tangents"], levels:[
    problem("circle-radius", {
    title: ["圆上的点","Points on a circle"],
    given: ["O 是圆心，AB 是直径。P 在圆上，OP = 5。","O is the centre, AB is a diameter and P lies on the circle. OP = 5."],
    ask: ["AB 为多长？移动 P 后答案会变吗？","How long is AB? Does moving P change it?"],
    lesson: ["圆是到固定圆心距离恰好等于半径的点的集合。OA、OB 和 OP 都是半径。A、O、B 依次共线，所以 AB 等于两条半径之和。","A circle consists of the points at one fixed distance from its centre. OA, OB and OP are radii. A, O and B lie in order on a line, so the diameter is the sum of two radii."],
    hint: ["先把直径写成两个半径。","Write the diameter as two radii."],
    control: ["移动点 P","Move P"],
    reasons: [
      ["把直径拆成两个半径","Split the diameter into two radii"],
      ["每个半径都是 5","Each radius is five"]
    ],
    others: [
      ["直径等于一条半径","A diameter equals one radius","exact radius","直径从一侧圆周经过圆心到另一侧。","The diameter crosses the centre from one side of the circle to the other."]
    ],
    diagram: t => fig.circleFigure(t, 'diameter')
  }),
    problem("circle-pi", {
    proofRevision: 2,
    title: ["圆滚一圈有多远？","Unroll the circumference"],
    given: ["把圆滚一整圈，经过的长度叫周长 C。小圆直径 2，大圆直径 6。","Rolling a circle once traces its circumference C. A small circle has diameter 2 and a large circle has diameter 6."],
    ask: ["大圆的周长是小圆周长的几倍？","How many small circumferences fit the larger circumference?"],
    lesson: ["所有圆相似。直径放大几倍，圆周也放大几倍，所以 C 除以直径是同一个数，叫 π。于是 C = πd = 2πr。可把绳子围圆再拉直来估计 π，约为 3.14。","All circles are similar. Scaling the diameter scales circumference by the same factor. The common ratio C/diameter is called π, giving C = πd = 2πr. Wrapping and straightening a string estimates π at about 3.14."],
    hint: ["保留 π，把周长写成几个 π。","Keep π exact and count how many multiples appear."],
    reasons: [
      ["两个圆的周长分别是 2π 和 6π，大圆的周长是小圆的 3 倍","Record both circumference coefficients in units of π"]
    ],
    others: [
      ["面积比例是 9，周长也乘 9","Use the area factor nine for circumference","exact s","直径变成原来的 3 倍，周长也变成原来的 3 倍。","Circumference is a length and follows the diameter scale."]
    ],
    diagram: t => fig.circleFigure(t, 'pi')
  }),
    problem("circle-tangent", {
    title: ["切线为什么只与圆相交于一点？","Touch a circle once"],
    given: ["直线 PT 在 T 处垂直于半径 OT，OT = 3，TP = 4。","Line PT is perpendicular to radius OT at T. OT = 3 and TP = 4."],
    ask: ["说明这条直线为什么只在 T 处与圆相交，再说明点 P 为什么在圆外。","Explain why the line touches the circle only once, and check that P lies outside."],
    lesson: ["T 是 O 到这条线的垂足。其他线上点与 O 的距离都大于 OT，故只有 T 在圆上，这条线叫切线。三角形 OTP 给出 OP² = 3² + 4²，大于半径的平方。","T is the perpendicular foot from O. Every other point on this line is farther than OT, leaving T as the only point on the circle. This line is a tangent. Triangle OTP gives OP² = 3² + 4², exceeding the squared radius."],
    hint: ["如果一点到圆心的距离大于半径，这个点就在圆外。","A point more than one radius from the centre is outside."],
    reasons: [
      ["先说明直线与圆只有一个交点，再判断 P 在圆内还是圆外","Separate unique contact from the position of P"],
      ["任取线上也在圆上的一点 Q","Take any Q on both the line and circle"],
      ["若 Q 不是垂足，它在外面，与在圆上矛盾","Any other Q is outside, contradicting circle membership"],
      ["算出 OP² 并与半径平方比较","Evaluate OP² and compare with the squared radius"]
    ],
    others: [
      ["把 OP 当作半径", "Treat OP as a radius", "have diameter : opSq = 3*3 := by omega", "P 在切线上；只有 T 位于圆上。", "P is on the tangent; T is its sole point on the circle."]
    ],
    diagram: t => fig.circleFigure(t, 'tangent')
  }),
    problem("circle-thales", {
    title: ["半圆里的直角","A right angle in a semicircle"],
    given: ["AB 是直径。P 在上半圆，且不同于 A、B。连接 OP。设 ∠APO = x，∠OPB = y。","AB is a diameter. P is strictly between its endpoints on the upper arc. Draw OP. Write x = ∠APO and y = ∠OPB."],
    ask: ["不量角，求 ∠APB。","Find ∠APB without measuring it."],
    lesson: ["OA = OP 使三角形 AOP 的两底角都是 x；OB = OP 使 BOP 的两底角都是 y。三角形 APB 的三个角就是 x、x + y、y。它们的和是 180°。","OA = OP gives two base angles x in triangle AOP. OB = OP gives two base angles y in BOP. The angles of APB are x, x + y and y, summing to 180°."],
    hint: ["把大三角形的三个内角加起来。等腰三角形的底角相等，所以 x 和 y 各出现两次。","Both x and y occur twice in the triangle sum."],
    control: ["移动点 P","Move P"],
    reasons: [
      ["比较两个角的两倍","Compare the doubled angles"],
      ["两个 ∠APB 合起来是 180°，所以 ∠APB = 90°","Two angles at P and two right angles each form a straight angle"]
    ],
    others: [
      ["两条半径总是互相垂直", "Any two radii are perpendicular", "have wrong : A=O := by assumption", "半径相等产生等腰三角形，圆心角会随 P 变化。", "Equal radii give isosceles triangles; the central angle changes with P."]
    ],
    diagram: t => fig.circleFigure(t, 'semicircle')
  }),
    problem("circle-chord", {
    title: ["这条弦有多长？","Where a chord is bisected"],
    given: ["AB 是弦，M 是 O 到 AB 的垂足。OA = OB = 5，OM = 3。","AB is a chord and M is the perpendicular foot from O. OA = OB = 5 and OM = 3."],
    ask: ["从圆心 O 向弦 AB 作垂线 OM。怎样利用两边的直角三角形求出弦长 AB？","Use the congruent right triangles and the half-length from Pythagoras to find the full chord AB."],
    lesson: ["直角三角形 OMA、OMB 有相等斜边、共用直角边，故全等，AM = MB。又有 AM² = 25 − 9 = 16，因此 AM = 4。把两段拼回去。","Right triangles OMA and OMB have equal hypotenuses and the common leg OM, so they are congruent. Also AM² = 25 − 9 = 16, so AM = 4. Now put the two pieces together."],
    hint: ["用勾股定理求出 AM，再说明为什么 MB 与 AM 等长。","Pythagoras gives one half; congruence gives the other."],
    reasons: [
      ["两个直角三角形全等，所以 AM = MB","Use equality of the two halves"],
      ["AM 和 MB 各长 4，所以 AB 长 8","Insert the length of each half"]
    ],
    others: [
      ["弦长等于直径", "Every chord equals the diameter", "have diam : u+v=10 := by grind", "这条弦没有通过圆心。", "This chord does not pass through the centre."]
    ],
    diagram: t => fig.circleFigure(t, 'chord')
  }),
    problem("circle-twins", {
    title: ["从一点引两条切线","Two tangents from one point"],
    given: ["PT、PV 分别在 T、V 与同一圆相切。PT = 7。","PT and PV are tangents to the same circle at T and V. PT = 7."],
    ask: ["求 PV。理由要用到图中哪两个直角三角形？","Find PV. Which two right triangles give the reason?"],
    lesson: ["连接 OT、OV、OP。切点的半径垂直于切线，所以 OTP 与 OVP 都是直角三角形。它们共用斜边 OP，两条半径也相等。用斜边和一条直角边判全等，就得到对应切线段相等。","Draw OT, OV and OP. A radius is perpendicular to its tangent, so OTP and OVP are right triangles. They share hypotenuse OP and have equal radii. Hypotenuse–leg congruence makes their tangent segments equal."],
    hint: ["先用对应边相等，再用已知长度。","Use matching sides first, then the known length."],
    reasons: [
      ["PV 和 PT 是两个全等三角形的对应边，所以 PV = PT","Read the matching sides from PV to PT"],
      ["用已知 PT 的长度","Use the given length PT"]
    ],
    others: [
      ["把两段相加才能得到 PV", "Add the two tangents to obtain PV", "have endpoints : U=V := by assumption", "PV 本身对应 PT。", "PV itself corresponds to PT."]
    ],
    diagram: t => fig.circleFigure(t, 'twin')
  }),
  ]},
  {id:"disk", title:["圆的面积","Area of a disk"], levels:[
    problem("disk-bounds", {
    title: ["圆里面和外面的两个正方形","Trap the disk between squares"],
    given: ["半径为 4。内接正方形的四个顶点在圆上；外切正方形的四条边与圆相切。","The radius is 4. The inner square has all four vertices on the circle. Each side of the outer square is tangent to it."],
    ask: ["两个正方形的面积各是多少？圆的面积在这两个数之间吗？","Find the square areas to bound the area of the disk."],
    lesson: ["内接正方形的两条对角线都是直径 8，四个小三角形各占 4 × 4 ÷ 2 = 8，总面积 32。外切正方形边长 8，面积 64。内接正方形完全在圆盘里，圆盘完全在外切正方形里。","Each inner diagonal is a diameter of 8. Four right triangles each have area 4 × 4 ÷ 2 = 8, giving 32. The outer square has side 8 and area 64. Containment places the disk between them."],
    hint: ["把内接正方形分成四个三角形来求面积，再用圆的直径求外切正方形的面积。","Submit four triangle areas together with the area of the outside square."],
    reasons: [
      ["内接正方形在圆内，圆在外切正方形内，面积也按这个顺序排列。", "The inner square is inside the disk, which is inside the outer square. Their areas have the same ordering."],
      ["内接正方形的两条对角线都是 8，面积是 32。", "Both diagonals of the inner square measure 8, giving area 32."],
      ["外切正方形边长 8，面积是 64，所以圆面积在 32 与 64 之间。", "The outer square has side 8 and area 64, so 32 and 64 bound the disk area."]
    ],
    others: [
      ["把圆面积直接定为 48", "Set the disk area to 48", "have equal : regions.area disk=regions.area inner := by assumption", "两条界没有规定圆面积恰好居中。", "The two bounds do not force their midpoint to be the area."]
    ],
    diagram: t => fig.polygons(t, 'square')
  }),
    problem("disk-polygons", {
    title: ["把正多边形分成三角形","Slice a regular polygon"],
    given: ["把正多边形的各顶点连到中心。每个小三角形的高都是中心到边的垂直距离 a，所有底边长的和就是多边形周长。","Join the vertices of a regular polygon to its centre. Every triangular piece has the same perpendicular height a. All their bases together make the perimeter."],
    ask: ["正方形地砖的边长是 6，中心到每条边的距离都是 3。把它分成四个三角形，怎样求出地砖的面积？","For a square tile of side 6 and apothem a = 3, find its area using the slices."],
    lesson: ["每块面积是底 × a ÷ 2。把底的长度相加，得到任意正多边形面积 = 周长 × a ÷ 2。拖动可比较边数更多的正多边形；把滑块推到最左端，用正方形来计算。","Each piece has area base × a ÷ 2. Adding the bases gives polygon area = perimeter × a ÷ 2. Move the slider to see more sides; the calculation uses the square at the far left."],
    hint: ["四条边共长 24，四个三角形的高都等于 3。","The four bases total 24 and share the same height."],
    reasons: [
      ["把底的总长乘公共高，再取一半","Multiply the total base by the common height, then halve"]
    ],
    others: [
      ["把圆的半径当作内接多边形的高","Use the circle radius for the inner polygon height","exact slices","中心到边的高止于边的中点，半径一直到圆周。","The apothem ends at a side midpoint; the radius reaches the circle."]
    ],
    diagram: t => fig.polygons(t, 'triangle')
  }),
    problem("disk-limit", {
    title: ["边数不断加倍","Keep doubling the side count"],
    given: ["半径 r 的圆盘夹在内接、外切正多边形之间。记圆周长为 C。每次把边数加倍。","A disk of radius r lies between inscribed and circumscribed regular polygons. Its circumference is C. Double the number of sides each time."],
    ask: ["只凭屏幕上的多边形能得到精确面积吗？用夹逼说明圆面积公式。","Can the displayed polygons alone give the exact area? Use the squeeze argument to obtain the formula."],
    lesson: ["当边数不断加倍，内外两个多边形的周长都趋近圆周长 C。内多边形中心到边的距离趋近 r，外多边形的这个距离一直是 r。正多边形面积等于周长乘这段距离的一半，所以内、外两个面积都趋近 C × r ÷ 2。圆面积一直夹在两者之间，只能等于这个共同极限。代入 C = 2πr，就得到 πr²。","As the side count keeps doubling, both polygon perimeters approach the circumference C. The inner polygon’s distance from its centre to a side approaches r; for the outer polygon this distance is always r. A regular polygon’s area is half its perimeter times this distance. Both areas therefore approach C × r ÷ 2. The disk area lies between them at every step, so it equals that common limit. Substituting C = 2πr gives πr²."],
    hint: ["先用夹逼得到一半周长乘半径，再换入周长公式。","First use the common bound, then substitute the circumference formula."],
    control: ["增加正多边形的边数","Increase the number of sides"],
    reasons: [
      ["用夹逼确定圆面积","Use the squeeze conclusion"],
      ["用两种多边形的共同极限","Use the common polygon-area limit"],
      ["代入周长公式","Substitute the circumference formula"]
    ],
    others: [
      ["取最后一帧作精确圆面积", "Take the last displayed polygon as the exact disk", "have lastFrame : disk = bounds.lower 16 := by assumption", "最后一帧仍有有限条边，夹逼使用无穷过程。", "The last frame still has finitely many sides; squeezing uses the limiting process."]
    ],
    diagram: t => fig.polygons(t, 'refine')
  }),
    problem("disk-ring", {
    title: ["给池塘围一圈花带","A flower bed around a pond"],
    given: ["池塘与外边界同心，半径分别是 3 米和 6 米。花带在两圆之间。","A pond and its outer border are concentric, with radii 3 m and 6 m. Flowers fill the ring between them."],
    ask: ["花带面积是多少个 π 平方米？","What is the area of the flower bed in multiples of π square metres?"],
    lesson: ["花带和池塘合起来正好填满大圆。大圆面积是 6²π 平方米，池塘面积是 3²π 平方米。把两个面积相减，就得到花带的面积。","The outer disk is the pond plus the ring. Factoring out π leaves 6² copies for the outer disk and 3² for the pond. Square each radius and subtract the areas."],
    hint: ["池塘和花带合起来，正好是外面的大圆。两者的面积和是多少？","The ring and pond together fill the outer disk."],
    reasons: [
      ["从大圆面积扣去小圆面积","Subtract the inner disk area from the outer"]
    ],
    others: [
      ["先减半径，再把 3 平方","Subtract the radii, then square 3","exact parts","半径差是花带宽度；花带并不是一个半径 3 的圆盘。","The radius difference is the width; the ring has a different shape from a radius-three disk."]
    ],
    diagram: fig.ring
  }),
  ]},
  {id:"loci", title:["轨迹、外心与内心","Loci, circumcentre and incentre"], levels:[
    problem("loci-midperp", {
    title: ["到两点一样远","Equidistant from two points"],
    given: ["M 平分 AB。P 沿经过 M 的垂直平分线移动。","M bisects AB. P moves on the perpendicular bisector through M."],
    ask: ["说明“PA = PB”与“P 在垂直平分线上”两个方向都成立。","Explain both directions between PA = PB and membership of the perpendicular bisector."],
    lesson: ["正向：垂直平分线是把 A 映到 B 的镜轴，轴上点不动，所以 PA = PB。反向：若 PA = PB 且 P ≠ M，三角形 PMA、PMB 三边对应相等。M 处两角相等又合成平角，所以各为直角。P = M 的情形直接成立。满足一个条件的所有位置叫轨迹。","Forward: reflection fixes P and exchanges A and B, giving PA = PB. Conversely, if PA = PB and P differs from M, triangles PMA and PMB agree by SSS. Their equal angles at M form a straight angle, so both are right. M itself also qualifies. Such a set of positions is called a locus."],
    hint: ["把条件到结论、结论到条件分别交代清楚。","Give the forward and reverse implications separately."],
    control: ["移动点 P","Move P"],
    reasons: [
      ["分别证明两个方向","Split the two implications"],
      ["沿镜轴反射，两段对应","Reflect across the axis to compare the lengths"],
      ["用全等找出镜轴","Recover the axis by congruence"]
    ],
    others: [
      ["只证明一个方向", "Give only the forward direction", "have same : A=B := by assumption", "轨迹的描述要求两个方向都成立。", "A locus characterization needs both directions."]
    ],
    diagram: t => fig.locus(t, 'perp')
  }),
    problem("loci-circum", {
    title: ["三条垂直平分线为什么交于一点？","Where the perpendicular bisectors meet"],
    given: ["在非退化三角形 ABC 中，AB、BC 的垂直平分线相交于 O。","In non-collinear triangle ABC, the perpendicular bisectors of AB and BC meet at O."],
    ask: ["用 OA、OB、OC 的长度关系证明 O 也在第三条垂直平分线上。","Use the relations between OA, OB and OC to prove that the third perpendicular bisector also passes through O."],
    lesson: ["AB 与 BC 不平行，它们的垂直平分线也不平行，所以两线恰有一个交点。轨迹定理给 OA = OB、OB = OC，进而 OA = OC；反向使用轨迹定理，O 在 AC 的垂直平分线上。以 O 为心的圆经过三个顶点。任何这样的圆心都必须是前两线的交点。","AB and BC are not parallel, so their perpendicular bisectors meet exactly once. The locus theorem gives OA = OB and OB = OC, hence OA = OC. Its converse puts O on the third bisector. The circle centred at O passes through all three vertices, and any possible centre must be that first intersection."],
    hint: ["O 到 A 和 B 一样远，到 B 和 C 也一样远。这能说明 OA 和 OC 有什么关系？","First link the three distances OA, OB and OC."],
    control: ["改变图形的形状","Change the shape"],
    reasons: [
      ["要说明 O 在 AC 的中垂线上，只需证明 OA = OC","Reduce the third-bisector goal to OA = OC"],
      ["由 OA = OB、OB = OC，得到 OA = OC","Chain both equalities through OB"]
    ],
    others: [
      ["两条等式中任取一条", "Use only one of the two equalities", "have same : A=C := by assumption", "第三条边的端点是 A 与 C。", "The endpoints of the third side are A and C."]
    ],
    diagram: t => fig.centers(t, 'circum')
  }),
    problem("loci-angle", {
    title: ["到两边一样远","Equidistant from two sides"],
    given: ["P 在角 V 内。F、K 是 P 到两条边所在直线的垂足。","P is inside angle V. F and K are its perpendicular feet on the two side lines."],
    ask: ["为什么角内的点 P 到两边等距，当且仅当 P 在角平分线上？","Why does the internal angle bisector give exactly the interior points with PF = PK?"],
    lesson: ["平分线反射交换两边，固定 P，因此两条垂距相等。反过来，若垂距相等，两个直角三角形有公共斜边 VP 和相等直角边，斜边直角边判全等；于是 VP 平分内角。内部条件选出了内平分线。","Reflection in the bisector swaps the sides and fixes P, making its perpendicular distances equal. Conversely, equal distances and common hypotenuse VP give congruent right triangles by hypotenuse–leg. VP therefore bisects the angle. The interior condition selects the internal bisector."],
    hint: ["先考虑反射，再考虑两个直角三角形。","Use reflection one way and right triangles the other way."],
    control: ["移动点 P","Move P"],
    reasons: [
      ["分别证明这条规律的两个方向。", "Prove both directions of the locus."],
      ["从角平分线上的点向两边作垂线。两个直角三角形的对应角相等，又有公共斜边，所以两条垂线段等长。", "Drop perpendiculars from the point on the bisector. Equal corresponding angles and the common hypotenuse give equal perpendicular segments."],
      ["反过来，两条垂线段等长又有公共斜边，由 RHS 判全等，顶点处的两个角相等。", "Conversely, the equal perpendicular segments and the shared hypotenuse give RHS congruence and equal angles at the vertex."]
    ],
    others: [
      ["比较到任意两个端点的距离", "Compare distances to arbitrary endpoints", "have feet : F=K := by assumption", "点到直线的距离必须沿垂线量。", "Distance to a line is measured perpendicularly."]
    ],
    diagram: t => fig.locus(t, 'angle')
  }),
    problem("loci-inc", {
    title: ["三角形的内切圆","Fit a circle inside a triangle"],
    given: ["三角形 A、B 的内角平分线相交于 I。令 x、y、z 分别为 I 到 AC、AB、BC 的垂距。","The internal bisectors of A and B meet at I. Let x, y and z be its perpendicular distances to AC, AB and BC."],
    ask: ["为什么 C 的角平分线一定也经过 I？","Why must the bisector of C also pass through I?"],
    lesson: ["两条内角平分线各从顶点进入对边，在三角形内相遇。第一条给 x = y，第二条给 y = z。于是 x = z，由轨迹定理，CI 平分 C 处的角。以公共垂距为半径，圆在三个内半平面中并与三边相切。这个唯一定心点叫内心。","The two internal bisectors run from vertices to opposite sides and meet inside. They give x = y and y = z. Thus x = z, putting I on the bisector at C by the locus theorem. Using the common perpendicular distance as radius gives a circle inside all three sides, tangent to each. Its unique centre is the incentre."],
    hint: ["先比较 I 到 AC、AB 的距离，再比较 I 到 AB、BC 的距离。","Link the distances using the middle side AB."],
    control: ["改变图形的形状","Change the shape"],
    reasons: [
      ["要判断 CI 是否平分 ∠C，比较 I 到 AC、BC 的距离","Apply the interior equidistance locus"],
      ["I 到 AC、BC 的距离都等于 I 到 AB 的距离","Chain the perpendicular distances"]
    ],
    others: [
      ["拿顶点到 I 的三条距离判断", "Compare distances to the vertices", "have vertex : I=C := by assumption", "内心比较到边的垂距。", "An incentre balances perpendicular distances to sides."]
    ],
    diagram: t => fig.centers(t, 'inc')
  }),
    problem("loci-inradius", {
    proofRevision: 2,
    title: ["内切圆半径","The inradius"],
    given: ["三角形边长 6、8、10，面积 24。I 到各边距离都等于半径 r。图示意切点。","A triangle has side lengths 6, 8 and 10 and area 24. I has distance r from all three sides. The diagram shows the tangencies schematically."],
    ask: ["用三块三角形的面积求 r。","Find r from the areas of three triangles."],
    lesson: ["把 I 连到三个顶点。三块的底分别为 6、8、10，高都是 r。总面积就是 (6 + 8 + 10) × r ÷ 2。半周长乘内切圆半径等于三角形面积。","Join I to the vertices. The three bases are 6, 8 and 10, and the common height is r. Their total is (6 + 8 + 10) × r ÷ 2. Thus triangle area equals semiperimeter times inradius."],
    hint: ["两倍面积是周长乘半径。","Twice the area equals perimeter times inradius."],
    reasons: [
      ["两倍面积等于周长乘半径，把 48 和周长 24 代入","Use the perimeter and doubled area"]
    ],
    others: [
      ["半径等于面积的一半","Halve the area to get the radius","exact area","还须除以半周长。","Divide area by the semiperimeter to obtain the radius."]
    ],
    diagram: t => fig.centers(t, 'incExact')
  }),
  ]},
  {id:"medians", title:["重心与垂心","Centroid and orthocentre"], levels:[
    problem("medians-two", {
    title: ["两条中线的交点","Where two medians meet"],
    given: ["M 是 BC 中点，N 是 AC 中点，中线 AM、BN 交于 G。GM = 4。","M bisects BC and N bisects AC. Medians AM and BN meet at G. GM = 4."],
    ask: ["先说明 AG 是 GM 的几倍，再求 AG。","Explain how many times GM fits AG, then find AG."],
    lesson: ["MN 连两边中点，因此 MN ∥ AB 且 AB = 2MN。两条中线夹出对顶角，平行线又给一对相等角，故 GAB 与 GMN 相似（A 对 M，B 对 N）。于是 GA/GM = AB/MN = 2。","The midsegment MN is parallel to AB with AB = 2MN. Vertical angles at G and corresponding angles from the parallels make GAB similar to GMN: A matches M and B matches N. So GA/GM = AB/MN = 2."],
    hint: ["中线上从顶点 A 到重心 G 的一段，是从 G 到中点 M 那一段的两倍。","The longer part goes to the vertex."],
    control: ["改变图形的形状","Change the shape"],
    reasons: [
      ["使用对应边比例","Use the ratio of corresponding sides"],
      ["代入短段长度","Substitute the short part"]
    ],
    others: [
      ["G 平分了中线", "G halves the median", "have equal : g.length A G = g.unit 4 := short", "M 平分的是 BC；G 把 AM 分成 2 比 1。", "M halves BC; G divides AM in the ratio 2 to 1."]
    ],
    diagram: t => fig.centers(t, 'median')
  }),
    problem("medians-third", {
    title: ["三条中线为什么交于一点？","Why does the third median join them?"],
    given: ["M、N、L 分别是 BC、CA、AB 的中点。中线 AM 与 BN 交于 G，把 CL 与 AM 的交点记作 X。","M, N and L are the midpoints of BC, CA and AB. Medians AM and BN meet at G. Call the intersection of CL and AM point X."],
    ask: ["证明 X 就是 G。","Show that X and G are the same point."],
    lesson: ["连接边的中点可以画出平行线和相似三角形。对 AM、CL 两条中线这样做，得到 AX = 2XM；对 AM、BN 这样做，得到 AG = 2GM。所以 X 和 G 都在从 A 到 M 的三分之二处。线段上这个位置只有一个，三条中线就在这里相交。这个点叫重心。","Joining side midpoints gives parallel lines and similar triangles. Applying this construction to medians AM and CL gives AX = 2XM. Using AM and BN gives AG = 2GM. X and G are therefore both two thirds of the way from A to M. There is just one such point on AM. All three medians meet there, at the centroid."],
    hint: ["在同一条中线上比较两个交点。","Compare both intersections on the very same median."],
    control: ["改变图形的形状","Change the shape"],
    reasons: [
      ["把两个交点和同一个三等分点相比。", "Compare both intersections with the same division point."],
      ["把 C 当起点，两条中线的交点 X 就是这个分点。", "Starting from C gives X as that same division point."],
      ["从 A 看，交点 G 也在同一位置。", "Starting from A places G at the same point."]
    ],
    others: [
      ["图上两个字母靠近就判作一点", "Identify points because labels look close", "have sameVertex : X=A := by assumption", "唯一性来自同一条射线上相同的距离。", "Uniqueness follows from equal distance on one ray."]
    ],
    diagram: t => fig.centers(t, 'third')
  }),
    problem("medians-outer", {
    title: ["三角形的高与垂直平分线","An altitude becomes a perpendicular bisector"],
    given: ["从 A、B、C 各作一条与对边平行的直线，围成外三角形 UVW。A 落在 VW 上。","Draw parallels through A, B and C to their opposite sides. They form outer triangle UVW. A lies on VW."],
    ask: ["A 在 VW 上。怎样利用图中的平行四边形证明 A 是 VW 的中点？","A lies on VW. Use the parallelograms to prove AV = AW and identify A as its midpoint."],
    lesson: ["平行线构成两只平行四边形，它们分别给 AV = BC、AW = BC。所以 A 平分 VW。又因 VW ∥ BC，过 A 垂直 BC 的直线也垂直 VW，正是外三角形边 VW 的垂直平分线。","The parallels give two parallelograms. Their opposite sides give AV = BC and AW = BC, so A bisects VW. Since VW is parallel to BC, the altitude from A is also perpendicular to VW. It is the perpendicular bisector of the outer side."],
    hint: ["用同一段 BC 来比较 AV 和 AW。","Compare AV and AW through the same segment BC."],
    reasons: [
      ["先用 AV = BC","Replace AV by BC"],
      ["反过来读另一组对边相等","Reverse the other opposite-side equality"]
    ],
    others: [
      ["平行线本身必定等长", "Parallel segments must be equal", "have coincident : V=W := by assumption", "这里的等长来自平行四边形的对边。", "Equality comes from opposite sides of the parallelograms."]
    ],
    diagram: t => fig.centers(t, 'outer')
  }),
    problem("medians-ortho", {
    title: ["三条高共点","Three concurrent altitudes"],
    given: ["高是过一个顶点、垂直于对边所在直线的直线。取从 A、B 出发的两条高的交点 H。","An altitude line passes through a vertex perpendicular to the opposite side line. Let H be the intersection of the altitude lines from A and B."],
    ask: ["为什么 C 的高也经过 H？","Why must the altitude from C also contain H?"],
    lesson: ["过 A、B、C 分别作对边的平行线，围成一个更大的三角形。A、B、C 分别是它三边的中点，原来的三条高就成了大三角形的三条垂直平分线。前两条交于 H，所以 H 是大三角形的外心，也在第三条垂直平分线上。这条线正是从 C 出发的高。H 叫作原三角形的垂心。","Draw a line through each vertex parallel to the opposite side, making a larger triangle. A, B and C are its side midpoints, so the original altitudes are its three perpendicular bisectors. The first two meet at H, the circumcentre of the larger triangle. H therefore also lies on the third bisector, which is the altitude from C. H is the orthocentre of the original triangle."],
    hint: ["大三角形的三条垂直平分线，在原来的三角形里分别是哪三条线？","Pass to the outer triangle and then back to the original."],
    control: ["改变图形的形状","Change the shape"],
    reasons: [
      ["从 C 出发的高，也是大三角形一边的垂直平分线","Translate to the outer third bisector"],
      ["使用外三角形的外心性质","Apply the outer circumcentre property"],
      ["由前两条高确定外心","Identify the centre from the first two altitudes"]
    ],
    others: [
      ["把原三角形外心直接当成垂心", "Use the original circumcentre as orthocentre", "have other : H=U := by assumption", "辅助证明用的是外三角形的外心。", "The construction uses the circumcentre of the outer triangle."]
    ],
    diagram: t => fig.centers(t, 'altitude')
  }),
    problem("medians-where", {
    title: ["直角三角形的垂心和外心在哪里？","Where are the four centres?"],
    given: ["滑动 A，经过钝角、直角和锐角三种形状。图中 O 是外心，H 是垂心。另两心为内心 I、重心 G。","Slide A through obtuse, right and acute triangles. O marks the circumcentre and H the orthocentre. I and G denote the incentre and centroid."],
    ask: ["把滑块移到中间，让 ∠A 成为直角。指出垂心 H 和外心 O 的位置。","Set the slider in the middle so angle A is right. Identify H and O."],
    lesson: ["锐角三角形的 O、H 均在内部；钝角三角形的 O、H 均在外部。直角在 A 时，AB、AC 本身就是两条高，所以 H = A。半圆直角定理的逆定理说明斜边中点是 O。G 和 I 在各种非退化三角形中都在内部。","For acute triangles O and H are inside; for obtuse triangles both are outside. When A is right, AB and AC are themselves altitude lines, giving H = A. The converse of the semicircle theorem gives the hypotenuse midpoint as O. G and I stay inside every non-degenerate triangle."],
    hint: ["找两条互相垂直的边，再找斜边中点。","Find the perpendicular sides, then the midpoint of the hypotenuse."],
    control: ["移动 A，居中时是直角","Move A; the middle gives a right angle"],
    reasons: [
      ["分别找出垂心和外心","Locate the two centres separately"],
      ["两条直角边交于 A","The perpendicular legs meet at A"],
      ["斜边中点是 O","The hypotenuse midpoint is O"]
    ],
    others: [
      ["所有中心都在直角顶点", "Place every centre at the right vertex", "have allSame : H=O := by assumption", "外接圆的直径是斜边。", "The hypotenuse is a diameter of the circumcircle."]
    ],
    diagram: fig.rightCenters
  }),
  ]},
  {id:"euler", title:["选修 · 旁心、欧拉线与九点圆","Optional · Excentres, Euler line and nine-point circle"], levels:[
    problem("euler-excentre", {
    title: ["选修 · 三角形的旁切圆","Optional · A circle outside the triangle"],
    given: ["延长 AB、AC。J 是 B、C 处各一条外角平分线的交点，位于 BC 的另一侧、A 的内角区域中。","Extend AB and AC. J is the intersection of the external bisectors at B and C, across BC from A and inside the angle at A."],
    ask: ["说明 J 为什么也在 A 的内角平分线上。","Why is J also on the internal bisector at A?"],
    lesson: ["外角平分线也使到两边所在直线的垂距相等。在 B 比较 AB、BC，在 C 比较 BC、AC，就得到到 AB、AC 的距离相等。因此 AJ 平分 A 的内角。它的圆与 BC 及另外两边的延长线相切。轮换三个顶点，共有三个旁心。","An external bisector also gives equal perpendicular distances to the side lines. Compare AB with BC at B and BC with AC at C. Thus J is equally far from AB and AC, placing it on the internal bisector at A. Its circle touches BC and the extensions of the other two sides. Cycling the vertices gives three excentres."],
    hint: ["先比较 J 到 AB、BC 的距离，再比较 J 到 BC、AC 的距离。","Chain the two external-bisector distance relations."],
    reasons: [
      ["只要说明 J 到 AB、AC 等距，就能判断 AJ 平分 ∠A","Use the internal locus at A"],
      ["J 到 AB、AC 的距离都等于它到 BC 的距离","Link the distances via BC"]
    ],
    others: [
      ["把三条内角平分线交在外面", "Intersect three internal bisectors outside", "have atVertex : J=A := by assumption", "这里 B、C 使用外角平分线。", "B and C use external angle bisectors here."]
    ],
    diagram: t => fig.centers(t, 'ex')
  }),
    problem("euler-line", {
    title: ["选修 · 欧拉线上的三点","Optional · Three points on the Euler line"],
    given: ["在非等边锐角三角形中，O 是外心，G 是重心，H 是垂心。已知 OG = 3。","In a non-equilateral acute triangle, O is the circumcentre, G the centroid and H the orthocentre. Suppose OG = 3."],
    ask: ["O、G、H 在同一条直线上。根据三点的位置和线段长度之比，求 OH。","Use the order and ratio derived in the mini-lesson to find OH."],
    lesson: ["若三角形等腰，选一个底角顶点作为 A。取 A 在外接圆上的对径点 X，M 为 BC 中点。由半圆直角，BX ∥ CH、CX ∥ BH，所以四边形 BHCX 的对角线 BC、HX 互相平分，M 也是 HX 中点。三角形 AHX 中 O、M 是两边中点。以 G 为中心反向缩小一半，A 到 M（重心比），向量 AH 变为 MO（中位线），所以 H 到 O。于是 G 在 H、O 间，GH = 2GO。","In an isosceles triangle choose a base vertex for A. Let X be opposite A on the circumcircle and M the midpoint of BC. Right angles on diameter AX give BX parallel to CH and CX parallel to BH. The diagonals of parallelogram BHCX bisect each other, so M also bisects HX. In AHX, O and M are midpoints. A reverse half-dilation about G sends A to M by the centroid ratio and sends the step AH to MO by the midsegment theorem. Thus H maps to O, giving H–G–O and GH = 2GO."],
    hint: ["G 在中间。把 OG 和 GH 加起来。","G lies between the other points. Add OG and GH."],
    control: ["改变图形的形状","Change the shape"],
    reasons: [
      ["用共线顺序合并两段","Add the two segments in order"],
      ["代入 OG = 3","Insert OG = 3"]
    ],
    others: [
      ["把 G 放在 OH 的正中间","Put G halfway along OH","exact known","在欧拉线上，GH 是 OG 的两倍。","The centroid construction gives GH = 2GO."]
    ],
    diagram: t => fig.centers(t, 'eulerDiagram')
  }),
    problem("euler-nine", {
    title: ["选修 · 九点圆的大小","Optional · Size of the nine-point circle"],
    given: ["设外接圆半径 R = 10。把外接圆上的每个点沿着通向 H 的线段移到中点。","The circumcircle has radius R = 10. Move each of its points to the midpoint of the segment joining it to H."],
    ask: ["新圆的圆心在哪里？半径是多少？","Where is the new centre, and what is its radius?"],
    lesson: ["把每个点向 H 移到一半处，圆心 O 也移到 OH 的中点 N，新半径是原半径的一半。A、B、C 移到各自与 H 的中点。以 A 为例，它在外接圆上的对径点 X 与 H 连成线段 HX，BC 的中点恰好也是 HX 的中点。B、C 的对径点也一样，所以三个边中点都在新圆上。","Moving every point halfway towards H sends centre O to the midpoint N of OH and halves the radius. A, B and C move to their midpoints with H. Take X diametrically opposite A on the circumcircle. The midpoint of BC is also the midpoint of HX. The same holds at B and C, so all three side midpoints lie on the new circle."],
    hint: ["位似同时作用于圆心和半径。","Apply the dilation to both the centre and the radius."],
    control: ["改变图形的形状","Change the shape"],
    reasons: [
      ["分别追踪圆心和半径","Track the centre and radius separately"],
      ["新圆心是 O 的像，恰在 HO 中点","The image of O is the midpoint of HO"],
      ["新半径的两倍等于 10","Twice the new radius is ten"],
      ["取长度的一半","Take half the length"]
    ],
    others: [
      ["面积缩为四分之一，所以半径也是四分之一", "Quarter the radius because area quarters", "have quarter : r=10/4 := by grind", "半径是长度，按一半缩放。", "Radius is a length, so its factor is one half."]
    ],
    diagram: t => fig.centers(t, 'nine')
  }),
    problem("euler-feet", {
    title: ["选修 · 补齐九个点","Optional · Find the remaining three points"],
    given: ["在锐角不等边三角形中，F 为 A 到 BC 的垂足。沿 BC 把 H 反射到 X。","In an acute scalene triangle let F be the altitude foot from A to BC. Reflect H across BC to X."],
    ask: ["说明 F 为什么也在九点圆上。","Why does F lie on the nine-point circle too?"],
    lesson: ["Z 是 A 的对径点，M 是 BC 中点。欧拉线一关的平行四边形给出 M 也平分 HZ，所以把 H 绕 M 转半圈就到 Z。对 BC 以及它的垂直平分线先后反射，正是这一半圈。因此，沿 BC 反射 H 得到的 X，也是 Z 关于 BC 的垂直平分线的镜像。这条镜轴经过圆心 O，故它把外接圆上的 Z 送到同一圆上的 X。F 平分 HX，所以半缩后 X 到 F。另两垂足同理，连同三边中点和三个顶点与 H 的中点共有九点。","Z is opposite A on the circumcircle and M bisects BC. The Euler-line parallelogram showed M also bisects HZ, so a half-turn about M sends H to Z. Two reflections in the perpendicular axes through M make this same half-turn. Thus X, the reflection of H in BC, is also the reflection of Z in the perpendicular bisector of BC. This axis contains O, so it preserves the circumcircle and X lies on it. Since F bisects HX, the half-dilation sends X to F. Repeating for the other two feet completes the nine points."],
    hint: ["先找 F 在外接圆上的原像 X。","Start with the preimage X on the circumcircle."],
    control: ["改变图形的形状","Change the shape"],
    reasons: [
      ["使用半径减半的位似","Use the half-dilation"],
      ["把圆上的对径点 Z 镜像到 X","Reflect the antipode Z across the centre line to reach X"],
      ["F 是 HX 的中点","F is the midpoint of HX"]
    ],
    others: [
      ["九点都必须在原来的外接圆上", "Place all nine points on the original circumcircle", "have oldCircle : OnCircle g circle F := by assumption", "它们位于外接圆缩小一半后的像上。", "They belong to the half-sized image of that circle."]
    ],
    diagram: t => fig.centers(t, 'feetDiagram')
  }),
  ]},
];
