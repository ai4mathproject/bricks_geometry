import {problem} from './problems.js';
import * as fig from './areas-figures.js';
import {onePair} from './one-pair.js';

export const worlds = [
  {id:"quad-families", title:["常见的四边形","Quadrilateral families"], levels:[
    onePair,
    problem("opposite-pairs", {
    title: ["平行四边形的对边","Opposite sides match"],
    given: ["四边形 ABCD 的两组对边分别平行，图中已连接 AC。","Both pairs of opposite sides of ABCD are parallel. Diagonal AC is drawn."],
    ask: ["证明 AB＝CD 且 BC＝AD。","Prove AB = CD and BC = AD."],
    hint: ["把 AC 看作截线，两组平行各给一对内错角。","Use AC as a transversal. Each pair of parallel sides supplies a pair of alternate angles."],
    reasons: [
      ["两对内错角相等，夹边 AC 公共，由角边角判全等。","Two alternate-angle pairs match and AC is shared. Use ASA."],
      ["从全等的对应边读出两组对边分别相等。","Read both pairs of equal opposite sides from the matching triangles."]
    ],
    others: [
      ["四条边都相等。", "All four sides must be equal.", "have adjacent : g.length A B = g.length B C := by assumption", "全等对应的是对边，没有说相邻两边相等。", "Congruence pairs opposite sides here. Adjacent sides can differ."]
    ],
    diagram: fig.quadrilateral("opposites")
  }),
    problem("square-family", {
    title: ["正方形为什么也是长方形和菱形？","One shape, three names"],
    given: ["平行四边形的一角是直角，构成这个角的两条边都长 5。","One angle of a parallelogram is a right angle. Both sides forming that angle have length 5."],
    ask: ["证明其余两条边也长 5，四个角都是直角。为什么这个四边形既是正方形，也是长方形和菱形？","Show the other two sides are 5 and all angles are right, earning all three names."],
    hint: ["已知一个角是直角，它的邻角与它合起来是 180°。另外两个角分别和哪个角相等？","Subtract the first 90° from 180° to find its neighbour. Then look across the shape."],
    reasons: [
      ["平行线把同一个直角带到另外三个角上，所以四个角都是直角。", "Perpendicularity transfers across each pair of parallel sides, giving four right angles."],
      ["对角线分出的三角形全等，所以对边分别等长。四条边都长 5，四个角都是直角。", "Congruent triangles across the diagonal give equal opposite sides. All four sides measure 5 and all four angles are right."]
    ],
    others: [
      ["四个直角相加是 180°。", "Four right angles add to 180°.", "have wrong : g.angle A B C=g.degrees 180 := corner", "这里两个邻角的和是 180°，四个直角的和是 360°。", "One adjacent pair totals 180°; four right angles total 360°."]
    ],
    diagram: fig.quadrilateral("square")
  }),
    problem("one-parallel-pair", {
    title: ["这个四边形是梯形吗？","The trapezium pass"],
    given: ["四边形 ABCD 中，AB ∥ CD，∠DAB = 70°，∠ABC = 90°。","In quadrilateral ABCD, AB ∥ CD, ∠DAB = 70° and ∠ABC = 90°."],
    ask: ["已经知道 AB 与 CD 平行。怎样说明 AD 与 BC 不平行，从而确认 ABCD 是梯形？","Prove AD and BC are not parallel, so this shape qualifies as a trapezium."],
    hint: ["假设 AD 也平行于 BC。AB 截过这两条线，同一侧的两个内角就要合成 180°。图上的两个角加起来是多少？","Suppose AD is parallel to BC. The two interior angles on the same side of transversal AB would add to 180°. What do the two marked angles add to?"],
    reasons: [
      ["假如 AD∥BC，那么 ∠DAB 与 ∠ABC 的和应当是 180°。","Suppose AD ∥ BC and obtain the required angle sum."],
      ["70＋90＝160，与 180 不同。第一组平行，第二组不平行。","70 + 90 is 160, different from 180. The first pair is parallel and the second is not."]
    ],
    others: [
      ["70° 和 90° 加起来是平角。", "70° and 90° form a straight angle.", "have other : g.parallel (g.line A D) (g.line B C) := firstPair", "它们的和是 160°。", "Their sum is 160°."]
    ],
    diagram: fig.quadrilateral("trapezium")
  }),
    problem("rhombus-perpendicular", {
    title: ["菱形的对角线为何垂直？","The cross in a rhombus"],
    given: ["菱形 ABCD 的四条边一样长，图中画出了 AC 和 BD 两条对角线。","All four sides of rhombus ABCD have equal lengths. Diagonals AC and BD are drawn."],
    ask: ["证明 BD 就是 AC 的垂直平分线。","Show that BD is the perpendicular bisector of AC."],
    hint: ["到 A、C 一样远的点都在 AC 的垂直平分线上。看看 B 到 A、C 的距离，再看看 D。","A point equally far from A and C lies on the perpendicular bisector of AC. Compare B’s two distances, then D’s."],
    reasons: [
      ["BA＝BC，所以 B 在 AC 的垂直平分线上。","BA = BC puts B on the perpendicular bisector of AC."],
      ["DA＝DC，同样得到 D 在这条线上。","DA = DC puts D on that same line."],
      ["这条线经过 B、D，正是直线 BD。","The line through those two points is BD."]
    ],
    others: [
      ["因为 BA＝BC，D 也一定在垂直平分线上。", "BA = BC puts D on the perpendicular bisector too.", "have same : A=C := by assumption", "检验 D 须比较 DA 与 DC。", "For D, compare DA and DC."]
    ],
    diagram: fig.quadrilateral("rhombus")
  }),
  ]},
  {id:"triangle-areas", title:["从方格到三角形","From tiles to triangles"], levels:[
    problem("unit-square", {
    title: ["九块小地砖","Nine floor tiles"],
    given: ["边长 1 cm 的正方形面积叫 1 cm²。图中大正方形每边长 3 cm，恰好铺满单位方格。","A square with sides of 1 cm has area 1 cm². Each side of the large square is 3 cm, and unit squares tile it exactly."],
    ask: ["按行数地砖，求正方形面积。","Count rows of tiles to find the area of the square."],
    hint: ["数一数每行有几块，再乘行数。","Multiply the tiles per row by the number of rows."],
    reasons: [
      ["三行相加，每一行都有三个单位方格。","Add the three rows, each containing three unit squares."],
      ["三个 3 相加是 9，单位是 cm²。","Three lots of three give 9 square centimetres."]
    ],
    others: [
      ["面积等于四条边的总长度 12。","The area is the sum of all four sides, 12.","have border : area = 12 := by omega","12 cm 是绕一圈的长度；面积数覆盖内部的方格。","12 cm measures the boundary. Area counts squares covering the interior."]
    ],
    diagram: fig.grid(3, 3)
  }),
    problem("rectangle-rows", {
    title: ["数方格，求长方形面积","Count by rows"],
    given: ["长方形长 w cm、宽 h cm，边长都是整厘米。它被划成边长 1 cm 的小方格。图中的长方形有 5 列、3 行。","A rectangle w cm long and h cm wide has whole-centimetre sides. It is tiled with 1 cm squares. The example has five columns and three rows."],
    ask: ["为什么长方形的面积是 w×h？图中这个长方形的面积是多少平方厘米？","Explain the area w × h and find the area shown."],
    hint: ["“h 行，每行 w 格”给 h×w；乘法可以交换顺序。","“h rows of w tiles” gives h × w. You may swap multiplication factors."],
    reasons: [
      ["逐行数，得到 h×w，交换两个乘数得到 w×h。","Counting by rows gives h × w, which equals w × h."],
      ["图中长 5、宽 3，共 15 个单位方格。","The shown rectangle covers 5 × 3 = 15 unit tiles."]
    ],
    others: [
      ["行数与列数相加得到面积。","Add rows and columns to find area.","have countWrong : (5 : Nat) + 3 = 15 := by decide","一行已有五格，三行是三组五格。","One row already has five tiles, and there are three such rows."]
    ],
    diagram: fig.grid(5, 3)
  }),
    problem("cut-and-move", {
    title: ["拼片换个位置，面积会变吗？","Moving pieces"],
    given: ["左图的两块拼片面积分别是 3 cm² 和 5 cm²。把它们翻转、平移，正好拼成右图，既没有空隙，也没有重叠。","The two pieces on the left cover 3 cm² and 5 cm². Flipping and sliding them fills the figure on the right without gaps or overlaps."],
    ask: ["证明移动后的图形面积还是 8 cm²。","Prove the rearranged figure still has area 8 cm²."],
    hint: ["先写出新图是两块的和，再换回它们原来的面积。","Write the new total as a sum, then use the original piece areas."],
    reasons: [
      ["新图没有重叠，它的面积等于两块拼片的面积之和。","The pieces have disjoint interiors, so their areas add."],
      ["移动后的每块面积不变，代入 3 和 5。","Moving preserves each area. Substitute 3 and 5."]
    ],
    others: [
      ["移动过的纸片面积加倍。","Moving a piece doubles its area.","have bigger : p = 6 := by grind","移动改变位置，不改变面积。","Moving changes position while preserving area."]
    ],
    diagram: fig.pieces
  }),
    problem("half-a-rectangle", {
    title: ["一条对角线把长方形分成了什么？","Half a rectangle"],
    given: ["长方形 ABCD 的底长 b，高为 h。沿对角线 AC 剪开，得到三角形 ABC 和 CDA。","Rectangle ABCD has base b and height h. Cutting along diagonal AC makes triangles ABC and CDA."],
    ask: ["为什么剪出的每个直角三角形都占长方形的一半？用底 b 和高 h 表示它的面积。","Show that twice one triangle’s area is bh, giving the area of a right triangle."],
    hint: ["把两块三角形的三条边一一配好。长方形的两组对边分别等长，AC 是公共边。全等的两块各占整个长方形的几分之几？","Match all three sides. Opposite sides of the rectangle are equal in pairs, and AC is shared. What fraction of the rectangle is each congruent piece?"],
    reasons: [
      ["长方形的对边分别等长，两个三角形又共用 AC。三组对应边分别相等，所以两块全等，面积相等。","Two opposite-side pairs and shared AC give SSS; congruence gives equal areas."],
      ["两块拼成整个长方形，所以每块面积的两倍都等于 bh。","Two equal pieces fill the rectangle, so 2u = bh."]
    ],
    others: [
      ["一半已经等于整个长方形。", "One triangle already fills the rectangle.", "have quarter : 4*u=b*h := by grind", "两块才拼满长方形。", "It takes both pieces to fill the rectangle."]
    ],
    diagram: fig.rectangleDiagonal
  }),
    problem("height-inside", {
    title: ["高把三角形切成两块","An altitude splits the base"],
    given: ["从 C 向 AB 作垂线 CH。垂足 H 在 A、B 之间，AH = u，HB = v，CH = h。","CH is perpendicular to AB at H, with H between A and B. AH = u, HB = v and CH = h."],
    ask: ["把两个直角三角形的面积相加，说明 △ABC 面积的两倍为什么等于 (u＋v)h。","Prove that twice the area of ABC is (u + v)h."],
    hint: ["把两个小底合成整条底边。","Combine the two short bases into the full base."],
    reasons: [
      ["整块面积是左右两块之和。","The whole area is the sum of its two pieces."],
      ["把两个直角三角形的两倍面积相加，用分配律合并底。","Add twice the two right-triangle areas and distribute to combine their bases."]
    ],
    others: [
      ["把两小块的高也加起来。","Add the heights as well.","have doubleHeight : 2 * (left + right) = (u+v) * (h+h) := by grind","两块共享同一条高。","Both triangles use the same altitude."]
    ],
    diagram: fig.splitTriangle(false)
  }),
    problem("height-outside", {
    title: ["高在三角形外面","An altitude outside"],
    given: ["沿 AB 过 B 延长至 H，CH 垂直 AB。AB＝b，BH＝x，高为 h。大直角三角形 AHC 由题中三角形 ABC 和多出的 BHC 拼成。","Extend AB past B to H, with CH perpendicular to AB. AB = b, BH = x and height is h. Big right triangle AHC consists of triangle ABC plus the extra right triangle BHC."],
    ask: ["减去多出的三角形，证明即使垂足在外面，△ABC 的两倍面积仍是 bh。","Subtract the extra triangle to prove twice the area of ABC is bh even with an outside altitude."],
    hint: ["大三角形的底是 b＋x，多出小块的底是 x。","The large triangle’s base is b + x; the extra triangle’s base is x."],
    reasons: [
      ["大直角三角形的两倍面积展开为 bh＋xh。","Twice the large right triangle’s area expands to bh + xh."],
      ["两边去掉额外小块的两倍面积 xh，留下 bh。","Cancel twice the extra area, xh, leaving bh."]
    ],
    others: [
      ["把多出来的小块再加回去。","Add the extra piece a second time.","have extraTwice : 2 * area = (b + 2*x) * h := by grind","大三角形已包含多出的部分。","The big triangle already contains that extra piece."]
    ],
    diagram: fig.splitTriangle(true)
  }),
  ]},
  {id:"curtain", title:["拉窗帘与三角形面积","Curtains on a rail"], levels:[
    problem("curtain-rule", {
    title: ["拉动窗帘，高会变吗？","Curtain rail: where is the height?"],
    given: ["A、B 钉在地板上，P 是挂钩原来的位置，C 是它沿平行于 AB 的轨道滑动后的位置。轨道和地板的垂直距离是 h。△ABC 的底长 b。试把 C 滑过 B。","A and B are fixed on the floor. P marks the original hook position. C slides on a rail parallel to AB, at perpendicular distance h above the floor. The base AB has length b. Try sliding C beyond B."],
    ask: ["解释在任意两个位置，三角形面积为什么相等。","Explain why the triangle has the same area at any two positions."],
    hint: ["两个三角形公式中的底和高分别是什么？","Which base and height appear in both triangle formulas?"],
    control: ["拖动滑块，沿水平轨道移动 C","Slide C along the horizontal rail"],
    dragRail: [[42,55],[305,55]],
    reasons: [
      ["两个位置的垂直高度都是轨道间距 h。","At both positions, the perpendicular altitude equals the rail spacing h."],
      ["同一条底边配上相等的高，两次代入面积公式得到相同的值。","The same base and equal heights give the same value of the area formula."],
      ["所以顶点在 P 或 C，三角形的面积一样大。","Thus the triangles with vertices at P and C have equal areas."]
    ],
    others: [
      ["滑到 B 外后高度变为 0。", "Once C passes B the altitude becomes zero.", "have movedOntoBase : g.onLine C (g.line A B) := cOn", "高量到 AB 所在的整条直线，越过 B 仍有垂直距离。", "Measure to the whole line AB. The perpendicular distance stays positive beyond B."]
    ],
    diagram: fig.curtain("general")
  }),
    problem("curtain-outside", {
    title: ["挂钩滑过底边端点以后","Curtain rail: beyond the edge"],
    given: ["窗帘的底边 AB 长 6 cm，挂钩 C 在与 AB 平行的轨道上。轨道离地 4 cm，C 可以滑到 B 的右边。","The curtain’s base AB is 6 cm long. Hook C slides on a rail parallel to AB, 4 cm above the ground. It can slide past B."],
    ask: ["挂钩 C 滑到 B 的右边，三角形窗帘的面积是多少？","Find the triangular curtain’s area even when C slides beyond the base."],
    hint: ["先得到两倍面积，再除以 2。","Find the doubled area first, then halve it."],
    control: ["拖动滑块，沿水平轨道移动 C","Slide C along the horizontal rail"],
    dragRail: [[42,55],[305,55]],
    reasons: [
      ["底仍是 6 cm；高是到直线 AB 的垂直距离，仍是 4 cm。", "The base is still 6 cm. The perpendicular height to the whole line AB is still 4 cm."],
      ["代入底乘高除以二，面积是 12 cm²。", "Use base times height divided by two to obtain 12 cm²."]
    ],
    others: [
      ["底乘高的 24 就是三角形面积。", "Base times height, 24, is the triangle’s area.", "have doubled : g.area ⟨A,B,C⟩=g.areaUnit 24 := by assumption", "底乘高是三角形面积的两倍。", "Base times height gives twice the triangle’s area."]
    ],
    diagram: fig.curtain("numeric")
  }),
    problem("curtain-compare", {
    title: ["两幅窗帘的面积一样吗？","Curtain rail: compare two panels"],
    given: ["淡色三角形的顶点 P 标在上轨，蓝色三角形的顶点 C 可沿同一轨滑动。它们共用底 AB。淡色帘子面积是 12 cm²。","The pale panel has vertex P on the upper rail. Slide the darker panel’s vertex C on the same rail. Both use base AB. The pale panel covers 12 cm²."],
    ask: ["另一幅窗帘有多大？试着不重新测量就求出它的面积。","Find the moving panel’s area without measuring new sides or angles."],
    hint: ["两幅帘子共用哪一条底？从两个顶点分别垂直量到底边所在的直线，距离会相同吗？","Which base do the two curtains share? Compare the perpendicular distances from their top corners to the line of that base."],
    control: ["拖动滑块，沿水平轨道移动 C","Slide C along the horizontal rail"],
    dragRail: [[42,55],[305,55]],
    reasons: [
      ["同底 AB 且两顶点在平行轨道上，用同底等高定理。","Both use AB and both vertices lie on the parallel rail. Apply the equal-area theorem."],
      ["把已知帘子的面积 12 cm² 代入。","Substitute the known panel area of 12 cm²."]
    ],
    others: [
      ["同底就够了，可以不检查高。", "A shared base suffices without checking height.", "have zero : g.area ⟨A,B,C⟩=g.areaUnit 0 := known", "同底但高度不同的三角形，面积也会不同。", "A triangle on the same base can have a different height and area."]
    ],
    diagram: fig.curtain("compare")
  }),
    problem("height-or-side", {
    title: ["哪条线段是底边上的高？","Which length is the height?"],
    given: ["AB＝6 cm，CH＝4 cm 且 CH⊥AB。AC 是一条斜边，比 CH 长。小明把 AC 当作高，算出比 12 大的数。","AB = 6 cm and CH = 4 cm is perpendicular to AB. Sloping side AC is longer than CH. Sam uses AC as the height and obtains more than 12."],
    ask: ["选对高，找出实际面积，并解释斜边不能代替高。","Choose the correct height, find the area and explain why the sloping side cannot replace it."],
    hint: ["从顶点到选定底边所在直线的垂直距离才是高。","Height is the perpendicular distance from the vertex to the line containing the chosen base."],
    reasons: [
      ["选择垂直距离 CH＝4，斜边 AC 更长。","Choose perpendicular CH = 4. Sloping AC is longer."],
      ["底长 6 cm，高是 4 cm，面积为 12 cm²。若把更长的 AC 当作高，算出的面积就偏大了。","Use 6 × 4 ÷ 2 and retain the comparison with the sloping side."]
    ],
    others: [
      ["任何从 C 连到底端的线段都是高。","Any segment from C to a base endpoint is a height.","have interchangeable : height = slant := by grind","AC 没有垂直于直线 AB。","AC is not perpendicular to line AB."]
    ],
    diagram: fig.wrongHeight
  }),
  ]},
  {id:"polygon-areas", title:["三种四边形的面积","Three quadrilateral areas"], levels:[
    problem("slide-a-piece", {
    title: ["平移一块拼成长方形","Slide a piece to make a rectangle"],
    given: ["图上平行四边形底 7 cm，高 3 cm。沿左上顶点的高剪下小三角形。拖动它整整一个底边的长度，原左斜边会贴上右斜边，恰好拼成长方形。","The parallelogram has base 7 cm and perpendicular height 3 cm. Cut off the left triangle along its altitude. Slide it one base length. Its sloping side meets the right edge, forming a rectangle."],
    ask: ["解释重拼前后面积相同，并算出面积。","Explain why this rearrangement preserves area and find it."],
    hint: ["留在原处的大块与搬走的小块各自的面积都没改。","The fixed piece and the moving piece each keep their area."],
    control: ["平移剪下的三角形","Slide the cut triangle"],
    reasons: [
      ["剪下的小块只是换了位置，两块拼片的总面积没有变。","Translation preserves the moved area; both figures contain the same two piece areas."],
      ["新长方形是 7×3，原图也为 21 cm²。","The new rectangle is 7 × 3, so the original has area 21 cm²."]
    ],
    others: [
      ["移动后多出一块三角形。","Moving creates an additional triangle.","have duplicate : before = after + piece := by grind","剪下的那一块从左边搬到右边，只能计算一次。","The same piece moves from left to right and counts once."]
    ],
    diagram: fig.parallelogram("cut")
  }),
    problem("parallelogram-any", {
    title: ["平行四边形很斜，面积怎么算？","Even when it leans further"],
    given: ["这个平行四边形上底完全偏到下底右边。画一条对角线。两条平行底边均长 b，它们之间的垂直距离都是 h。","The top edge lies entirely beyond the right end of the bottom edge. Draw a diagonal. Both parallel bases are b long and the perpendicular distance between them is h."],
    ask: ["证明任意平行四边形面积等于 bh。","Prove that any parallelogram has area bh."],
    hint: ["给两块三角形分别选上底、下底。高可以落在底的延长线上。","Use the upper edge for one triangle and the lower edge for the other. Their altitudes may land on extensions."],
    reasons: [
      ["对角线切出的两块三角形，面积各是 bh 的一半。","The diagonal gives two triangles, each half of bh."],
      ["把两份相同的半块面积相加，得到 bh。","Add the equal halves to obtain bh."]
    ],
    others: [
      ["对角线把面积增加了一倍。","The diagonal doubles the area.","have doubled : whole = 2*(b*h) := by grind","画一条对角线只是把原图分成两块，总面积不变。","Drawing a cut adds no material."]
    ],
    diagram: fig.parallelogram("wide")
  }),
    problem("trapezium-general", {
    title: ["用两个三角形求梯形面积","Derive the trapezium formula"],
    given: ["凸梯形的两条平行边长 a、b，垂直间距为 h。一条对角线把它分成两个三角形。","The parallel sides of a convex trapezium have lengths a and b and are a perpendicular distance h apart. A diagonal splits it into two triangles."],
    ask: ["从两个三角形推出梯形的两倍面积是 (a＋b)h。","Derive the doubled trapezium area (a + b)h from the two triangles."],
    hint: ["分别把梯形的上底、下底当作两个三角形的底。你能指出它们共同的高吗？","The triangles have different bases and multiply by the same height."],
    reasons: [
      ["两块拼成整个梯形，所以先把面积相加。","The two triangles together fill the trapezium, so add their areas."],
      ["两倍面积为 ah＋bh，提出共同因子 h。","The doubled areas sum to ah + bh. Factor out h."]
    ],
    others: [
      ["两个底边要相乘，不能相加。","Multiply the two bases instead of adding them.","have product : 2*whole = a*b*h := by grind","面积从两块相加而来。","The total comes from adding two pieces."]
    ],
    diagram: fig.trapezium("general")
  }),
    problem("trapezium-garden", {
    title: ["梯形花圃的面积","Soil for a trapezium bed"],
    given: ["花圃的两条平行边分别是 4 cm 和 8 cm（模型尺寸），垂直间距 3 cm。","The model garden bed has parallel edges of 4 cm and 8 cm. Their perpendicular separation is 3 cm."],
    ask: ["这个花圃模型的面积是多少平方厘米？","Apply the formula you just derived to find the trapezium’s area."],
    hint: ["把两底相加，乘高，再平均分成两份。","Add the bases, multiply by the height, then halve the result."],
    reasons: [
      ["两底相加乘高，得到两倍面积是 (4＋8)×3。","Add the bases and multiply by height: doubled area is (4 + 8) × 3."],
      ["36 的一半是 18 cm²。","Half of 36 is 18 cm²."]
    ],
    others: [
      ["用较长的底 8 乘 3，花圃面积是 24。","Use the longer base times the height, giving 24.","have rectangleArea : area = 24 := by grind","用 8×3 会把梯形旁的空白也算进去。","An 8 × 3 rectangle includes space beside the trapezium."]
    ],
    diagram: fig.trapezium("numeric")
  }),
    problem("rhombus-general", {
    title: ["推导菱形面积","Derive the rhombus formula"],
    given: ["菱形对角线 AC＝d₁、BD＝d₂ 垂直相交于 O。用 AC 分成两块三角形。两高 BO＝u、DO＝v，拼成整条 BD，所以 u＋v＝d₂。","Rhombus diagonals AC = d₁ and BD = d₂ cross perpendicularly at O. Cut along AC. Triangle heights BO = u and DO = v join to make BD, so u + v = d₂."],
    ask: ["证明菱形的两倍面积等于两条对角线长度的乘积。","Prove that twice the rhombus area equals the product of its diagonal lengths."],
    hint: ["两个三角形有同一条底 AC，把高合并。","Both triangles have base AC. Combine their heights."],
    reasons: [
      ["沿 AC 切开，两倍面积和为 d₁u＋d₁v＝d₁(u＋v)。","Cut along AC. The doubled areas add to d₁u + d₁v = d₁(u + v)."],
      ["代入两段垂直高度拼成的整条 d₂。","Replace the joined perpendicular heights with the full diagonal d₂."]
    ],
    others: [
      ["两条对角线都是底边，应该先相加。","The diagonals are two bases to add.","have added : 2*whole = d₁+d₂ := by grind","这里 d₂ 是两段高的和，而两个三角形共用底 d₁。","Here d₂ combines the two heights; both triangles use base d₁."]
    ],
    diagram: fig.rhombus("general")
  }),
    problem("rhombus-inverse", {
    title: ["另一条对角线有多长？","Recover the missing diagonal"],
    given: ["菱形徽章面积是 42 cm²，BD 长 7 cm。设另一条对角线 AC 长 x cm。","A rhombus badge has area 42 cm² and diagonal BD is 7 cm long. Let the other diagonal AC have length x cm."],
    ask: ["求出另一条对角线的长度，再算一遍，看看面积是不是 42 cm²。","Recover x and check that the diagonals give the original area."],
    hint: ["先把 42 翻倍。两条对角线的乘积是多少？","First double 42. What is the product of the two diagonals?"],
    reasons: [
      ["两条对角线相乘是两倍面积，故 x×7＝2×42。","The diagonals multiply to twice the area, so x × 7 = 2 × 42."],
      ["84 除以 7 得 12；回代 12×7÷2 正好是 42。","84 divided by 7 is 12; checking gives 12 × 7 ÷ 2 = 42."]
    ],
    others: [
      ["直接用 42 除以 7，得到 6。","Divide 42 by 7 directly to get 6.","have guess : x = 6 := by grind","42 是面积，两倍面积才是对角线的乘积。","42 is the area. The diagonal product is twice the area."]
    ],
    diagram: fig.rhombus("inverse")
  }),
    problem("diagonals-counterexample", {
    title: ["这个面积公式对所有四边形都成立吗？","A card defeats a guess"],
    given: ["有人猜任意四边形的面积都是对角线乘积的一半。一张 4 cm × 3 cm 的长方形，两条对角线都恰好长 5 cm。","Someone claims every quadrilateral has area half its diagonal product. A rectangular card is 4 cm by 3 cm, with both diagonals exactly 5 cm long."],
    ask: ["比较实际两倍面积与两条对角线乘积，用一个反例检验猜想。","Compare twice the actual area with the diagonal product. Use this example to test the claim."],
    hint: ["先算长方形的面积，再算两条对角线的乘积。","Find the rectangle area before multiplying its diagonals."],
    reasons: [
      ["实际两倍面积是 2×4×3，而对角线乘积是 5×5。","Twice the actual area is 2 × 4 × 3; the diagonal product is 5 × 5."],
      ["24 与 25 不相等，所以这个猜想并非对所有四边形成立。","24 and 25 differ. This one card disproves the universal claim."]
    ],
    others: [
      ["两条对角线相等，所以一定垂直。","Equal diagonals must be perpendicular.","have perpendicularTest : 2*(4*3 : Nat) = 5*5 := by decide","这张长方形卡片的两条对角线一样长，交叉时却没有形成直角。","This non-square rectangle is a counterexample. Equal lengths and perpendicular directions are different conditions."]
    ],
    diagram: fig.rectangleCounter
  }),
  ]},
  {id:"butterflies", title:["梯形中的蝴蝶模型","Butterfly areas"], levels:[
    problem("butterfly-whole", {
    title: ["共用上底的两个三角形","Two large triangles"],
    given: ["凸梯形 ABCD 的上底 AB 与下底 DC 平行，对角线 AC、BD 交于 O。","In convex trapezium ABCD, the top base AB is parallel to the bottom base DC. Diagonals AC and BD meet at O."],
    ask: ["证明 △ABD 与 △ABC 面积相等。","Prove that triangles ABD and ABC have equal area."],
    hint: ["把 DC 看作窗帘滑轨，D 和 C 是顶点的两个位置。","Treat DC as a curtain rail and D and C as two positions of the moving vertex."],
    reasons: [
      ["两大三角形共用 AB，两个顶点在同一平行线上，故两倍面积相等。","The triangles share AB and their vertices lie on a parallel rail; the doubled areas agree."],
      ["两倍面积相等，各除以二后面积还相等。","Halve the equal doubled areas to get equal triangle areas."]
    ],
    others: [
      ["两三角形必定全等。", "The large triangles must be congruent.", "have sides : g.length A B=g.length D C := by assumption", "同底等高给的是等面积，不能确定其他边长或全等。", "Equal base and height give equal areas. They do not determine the other sides or congruence."]
    ],
    diagram: fig.butterfly("plain")
  }),
    problem("butterfly-wings", {
    title: ["减去共同的三角形","Remove the common patch"],
    given: ["在梯形 ABCD 中，AB ∥ DC，对角线交于 O。左翼 AOD 和右翼 BOC 的面积分别记为 x 和 y。","In trapezium ABCD, AB ∥ DC and the diagonals meet at O. Let x and y be the areas of the left wing AOD and the right wing BOC."],
    ask: ["证明两翼面积相等，即使两块形状不同。","Prove that the wings have equal area even when their shapes differ."],
    hint: ["△ABD 和 △ABC 共底 AB，高都是两底间的距离。找出两个大三角形里都有的那一块。","Triangles ABD and ABC share base AB. Both heights equal the distance between the parallel bases. Which piece belongs to both large triangles?"],
    reasons: [
      ["两个大三角形都包含 △AOB。去掉它，一个剩 △AOD，另一个剩 △BOC。","Each large triangle splits into the common top patch and its own wing."],
      ["从两个相等的面积中各减去 △AOB 的面积，剩下的两翼面积相等，即 x＝y。","Subtract the same cap from both totals to get x = y."]
    ],
    others: [
      ["从一边拿走公共块就够了。", "Remove the common patch from one side only.", "have same : x=common+y := by grind", "要比较剩余面积，两边都须拿走同一块。", "Remove the common piece from both sides to compare what remains."]
    ],
    diagram: fig.butterfly("wings")
  }),
    problem("butterfly-numbers", {
    title: ["右边的三角形有多大？","Find the right wing"],
    given: ["梯形上下底平行，两条对角线交于 O。上方 AOB 面积是 9 cm²，左翼 AOD 面积是 15 cm²。","The trapezium bases are parallel and the diagonals meet at O. Top triangle AOB covers 9 cm². Left wing AOD covers 15 cm²."],
    ask: ["求大三角形 ABC 的面积和右翼 BOC 的面积。","Find the area of large triangle ABC and right wing BOC."],
    hint: ["先从左侧两块得到大三角形 ABD，再使用两大三角形面积相等。","Build large triangle ABD from its two pieces. Then use the equal areas of the two large triangles."],
    reasons: [
      ["左大三角形由 9 和 15 拼成，所以面积是 24。","The left large triangle contains 9 and 15, so its area is 24."],
      ["同底等高使右大三角形也有 24。","The large triangles have equal base and height; the right one also has 24."],
      ["从 24 cm² 中减去 △AOB 的 9 cm²，得到 △BOC 的面积是 15 cm²。","Remove the top patch of 9 from the right-hand 24 to leave 15 cm²."]
    ],
    others: [
      ["右翼与上方小块一样大，都是 9。","The right wing matches the top patch, so it is 9.","have samePatch : rightWing = 9 := by grind","面积相等的是左右两个三角形 AOD 和 BOC。","The equal wings are the left and right patches."]
    ],
    diagram: fig.butterfly("numeric")
  }),
    problem("butterfly-ratio", {
    proofRevision: 2,
    title: ["沿一条斜线比较面积","Compare areas along a diagonal"],
    given: ["在梯形 ABCD 中，两条对角线交于 O。BO 与 OD 的长度之比为 3∶5。△ABO 的面积是 9 cm²。","The diagonals of trapezium ABCD meet at O. The lengths BO and OD are in the ratio 3 to 5. Triangle ABO has area 9 cm²."],
    ask: ["△ABO 和 △ADO 的面积比是多少？由此求出 △ADO 的面积。","Compare three and five equal base portions, then find the area of ADO."],
    hint: ["把底边分成等长的小段，并把各分点与 A 连接。得到的小三角形底相等、高相同，面积也相等。","Join A to the ends of each equal base portion. The small triangles have equal bases and the same height, so each covers the same area."],
    reasons: [
      ["三份面积等于 9 cm²，所以每份是 3 cm²。","Three equal area portions make 9 cm², so each portion is 3 cm²."],
      ["左翼含同样的五份，面积是 15 cm²。","The left wing contains five such portions, giving 15 cm²."]
    ],
    others: [
      ["长度比 3∶5，要给两个面积各加 2。","A length ratio of 3 : 5 means add 2 to the area.","have addTwo : left = top+2 := by grind","增加的是两份等大的小三角形，不是固定的 2 cm²。","The difference is two whole portions, rather than a fixed 2 cm²."]
    ],
    diagram: fig.butterfly("ratio")
  }),
  ]},
];
