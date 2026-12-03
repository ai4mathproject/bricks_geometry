import {problem} from './problems.js';
import * as fig from './challenge-figures.js';

const contests=[
  problem('contest-tile-fence',{
    title:['拼完地砖，还要围多长的边？','How long is the border around the tiles?'],
    given:['用同样大的正方形地砖铺成图中的台阶，总面积是 72 cm²。','Identical square tiles form the staircase in the drawing. Together they cover 72 cm².'],
    ask:['一块砖的边长是多少？沿台阶外沿走一圈，一共多少厘米？','How long is one tile edge, and how far is one trip around the outside?'],
    lesson:['先用面积找出一块砖有多大。再用铅笔沿外沿走一圈，每走过一条短边就记一次。两块砖贴在一起的边藏在里面。','Use the total area to find the size of one tile. Trace the outline and count each exposed tile edge. An edge shared by two tiles stays inside.'],
    hint:['可以一排一排数砖。数外沿时，试试把所有横边和所有竖边分开数。','Count tiles row by row. On the border, try counting horizontal edges and vertical edges separately.'],
    reasons:[['三排共有 4＋3＋1 块砖。','The three rows contain 4 + 3 + 1 tiles.'],['每块面积是 9 cm²，边长是 3 cm。','Each tile covers 9 cm² and has side 3 cm.'],['顺着外沿数，有 14 条短边。','Tracing the outside gives 14 exposed edges.'],['14 条短边，每条长 3 cm，合计 42 cm。','Fourteen edges of 3 cm give 42 cm.']],
    others:[['每块砖的四条边都算进周长。','Count all four edges of every tile.','have allEdges : perimeter=96 := by grind','贴在一起的边在图形里面。沿外边缘走时不会经过这些边。','Shared edges are inside the shape. A walk around the outside never touches them.']],diagram:fig.tileFence}),
  problem('contest-changing-frame',{
    title:['画框改了尺寸','Resizing a picture frame'],
    given:['原来长方形画框的周长是 54 cm。现在把一组对边各缩短 3 cm，另一组对边各加长 5 cm。','A rectangular frame has perimeter 54 cm. Shorten each side of one pair by 3 cm and lengthen each side of the other pair by 5 cm.'],
    ask:['新画框的周长是多少？只知道原来的周长就够了吗？','What is the new perimeter? Why is knowing the old perimeter enough?'],
    lesson:['沿边走一圈，每种改动都会遇到两次。即使不知道原来的长和宽，也能跟踪这一圈一共多了或少了多少。','A trip around the frame meets each change twice. Track the change to the whole trip even when the original side lengths are unknown.'],
    hint:['在图中先找到两条变短的边，再找两条变长的边。','Find both shortened sides, then both lengthened sides.'],
    reasons:[['两条边共少 6 cm，另两条边共多 10 cm。','Two sides lose 6 cm altogether and two gain 10 cm.'],['新周长加回 6 cm，等于原周长加 10 cm，即 64 cm。','Put back 6 cm and the new perimeter equals the old one plus 10 cm, or 64 cm.'],['从 64 cm 中扣除加回的 6 cm，得到 58 cm。','Subtract the 6 cm that was put back to get 58 cm.']],
    others:[['周长只增加 2 cm。','The perimeter increases by just 2 cm.','have once : Boundary c d=56 := by grind','每项改动都有两条边参与。','Each change affects two sides.']],diagram:fig.changingFrame}),
  problem('contest-corner-beads',{
    title:['四个角上的珠子数了几次？','How many times did you count the corner beads?'],
    given:['38 颗珠子围成长方形。每条长边上的珠子数都是每条短边的两倍。数一条边时，两端的珠子都算在内。','A rectangular frame has 38 beads. Each long side has twice as many beads as each short side. Count both endpoints when counting a side.'],
    ask:['每条短边有几颗珠子？请用四条边上的珠子数说明理由。','How many beads are on each short side? Justify your count using the four sides.'],
    lesson:['想象给每条边上的珠子都贴一个标签。角上的一颗珠子会收到来自相邻两边的两个标签。','Imagine tagging every bead on each side. Each corner bead receives two tags, one from each neighbouring side.'],
    hint:['如果把四条边的珠子数相加，哪四颗珠子各多算了一次？','Add the four side counts. Which four beads appear an extra time?'],
    reasons:[['四边的计数合起来，比实有珠子多 4。','The side counts add to four more than the number of beads.'],['每条短边算一份，两条长边和两条短边共六份。','One short side is one share. The four sides contain six shares.'],['六份共 42，每份是 7。','Six shares total 42, so each share is 7.']],
    others:[['四边的珠子数相加恰好是 38。','The four side counts add to exactly 38.','have noCorners : 2*long+2*short=38 := by omega','沿两条相邻的边各数一遍，看看它们共同经过哪颗珠子。','Count along two adjacent sides and notice which bead they share.']],diagram:fig.beads}),
  problem('contest-turned-tiles',{
    title:['转过一块长方形拼板','One tile turned sideways'],
    given:['五块相同的长方形拼成一个大长方形。左边四块上下叠放，右边一块转了 90°。每块小长方形的周长都是 50 cm。','Five identical rectangular tiles make a larger rectangle. Four are stacked on the left and one is turned through 90° on the right. Each tile has perimeter 50 cm.'],
    ask:['大长方形的周长是多少？','What is the perimeter of the assembled rectangle?'],
    lesson:['同一条接缝从两边看长度一样。右边一块的长边，刚好对着左边上下叠放的四条短边。','Look at the seam from both sides. The long side of the turned tile meets four short sides in the stack.'],
    hint:['把短边看成一份，一块拼板的周长有多少份？','Call one short side a unit. How many units go around one tile?'],
    reasons:[['小块长边等于四条短边，周长相当于十条短边，所以短边长 5 cm。','The long side spans four short sides. Ten short sides make the small perimeter, so each is 5 cm.'],['长边是 20 cm。','The long side is 20 cm.'],['大长方形的两边分别长 25 cm 和 20 cm，周长是 90 cm。','The large rectangle measures 25 cm by 20 cm, giving a perimeter of 90 cm.']],
    others:[['五块拼板的周长相加就是大长方形的周长。','Add the perimeters of all five tiles to get the outer perimeter.','have fiveTimes : Boundary (v+u) v=250 := by grind','拼板相接的边留在里面。只沿整幅图的外沿走一圈。','The seams lie inside. Follow the outer border of the whole figure.']],diagram:fig.turnedTiles}),
  problem('contest-midpoint-patch',{
    title:['高落在底边外面','An altitude beyond the base'],
    given:['△ABC 在 B 处成直角，AB 长 20 cm，BC 长 16 cm。E、D 分别是 AB、BC 的中点。','Triangle ABC is right-angled at B, with AB = 20 cm and BC = 16 cm. E and D are the midpoints of AB and BC.'],
    ask:['涂色三角形 AED 的面积是多少？','What is the area of the shaded triangle AED?'],
    lesson:['把 AE 当底时，可以把它所在的直线延长到 B。另一个办法是先找出 △ABD 的面积，再减去靠近 B 的一块。','With AE as base, follow its line all the way to B. You can also find the area of triangle ABD and subtract the piece at B.'],
    hint:['从 D 向直线 AE 作垂线，垂足在哪里？','Where does the perpendicular from D meet the line through A and E?'],
    reasons:[['E 平分 AB，所以 AE 长 10 cm。','E bisects AB, so AE is 10 cm.'],['D 平分 BC，点 D 到直线 AE 的垂直距离是 8 cm。','D bisects BC, so its perpendicular distance from line AE is 8 cm.'],['用 AE 作底、DB 作高，面积是 40 cm²。','Base AE and height DB give an area of 40 cm².']],
    others:[['用整条 BC 当这块三角形的高。','Use all of BC as the height of the patch.','have longHeight : bd=16 := by grind','要量的是 D 到底边所在直线的距离。','Measure from D to the line containing the base.']],diagram:fig.patch}),
  problem('contest-angle-at-flag',{
    title:['从旗子外面的角算起','Start with the angle outside the flag'],
    given:['三角旗 SQR 的两腰 SQ、SR 等长。把 RQ 延长到 P，得到外角 ∠PQS＝128°。','Flag SQR has equal sides SQ and SR. Extend RQ through Q to P. The exterior angle PQS is 128°.'],
    ask:['旗尖的角 ∠QSR 是多少度？','How large is the angle QSR at the tip of the flag?'],
    lesson:['先分清哪一个角在三角形里面。两条相等的边各自对着一个底角，最后用三个内角的总和检查。','Locate the angle inside the triangle. Each equal side faces a base angle. Check the result against the sum of the three interior angles.'],
    hint:['外角与 Q 处的内角合起来正好是半圈。','The exterior angle and the interior angle at Q make half a turn.'],
    reasons:[['等腰三角形的两个底角相等。','The base angles opposite the equal sides are equal.'],['把两个底角的大小分别记下，它们的度数也相同。','The two equal base angles have the same degree reading.'],['一个底角是 52°。从 180° 减去两个底角，旗尖是 76°。','One base angle is 52°. Subtract both base angles from 180° to get 76° at the tip.']],
    others:[['顶角与外角一样大。','The tip angle equals the exterior angle.','have tip : apex=128 := by grind','外角等于与它不相邻的两个内角之和，其中只有一个是顶角。','The exterior angle equals the sum of the two remote interior angles. Only one is at the tip.']],diagram:fig.flag}),
  problem('contest-diagonal-walk',{
    title:['沿粗线穿过三块地','Follow the path across three plots'],
    given:['三块相同的长方形地并排放，每块宽 6 m、高 8 m。从 A 沿粗线依次经过 C、D、E 到 F。','Three identical rectangular plots stand side by side, each 6 m wide and 8 m high. The marked path goes from A through C, D and E to F.'],
    ask:['整条路有多长？','How long is the entire path?'],
    lesson:['把路线拆成直边和斜边。穿过第一块地的那一段，是直角三角形 ABC 的斜边。','Separate the route into horizontal, vertical and diagonal pieces. The first crossing is the hypotenuse of right triangle ABC.'],
    hint:['先想哪一个长度的平方等于 6²＋8²，再按行走顺序数剩下的路段。','Find the length whose square is 6² + 8², then follow the remaining segments in order.'],
    reasons:[['勾股定理给出 AC²＝6²＋8²。','Pythagoras gives AC² = 6² + 8².'],['长度非负，所以 AC 长 10 m。','A length is nonnegative, so AC is 10 m.'],['四段路依次是 10、6、8、6 m，总长 30 m。','The four pieces are 10, 6, 8 and 6 metres long, totalling 30 m.']],
    others:[['斜穿第一块地也要走 14 m。','Crossing the first plot diagonally takes 14 m.','have around : d=14 := by grind','14 m 是沿两条直角边绕行的距离。','Fourteen metres measures the detour along the two legs.']],diagram:fig.diagonalWalk})
];

const elements=[
  problem('elements-equal-angles',{
    title:['两个角相等，对面的边呢？','Equal angles, equal opposite sides?'],
    given:['△ABC 中，∠ABC＝∠ACB。','In triangle ABC, angles ABC and ACB are equal.'],
    ask:['说明 AB 和 AC 为什么等长。','Show that AB and AC have the same length.'],
    lesson:['同一个三角形也可以与自己比较。试着交换 B 和 C，看哪条边仍能一一对应、哪两个角有已知的相等关系。','Compare the triangle with itself. Swap B and C. Which side still matches, and which angle equalities do you already know?'],
    hint:['两次都用 BC 作夹边，一次从 B 看，一次从 C 看。','Use BC as the included side in both copies, once starting at B and once at C.'],
    reasons:[['沿底边反向看，B 和 C 两端的角分别对应。','Read the base in reverse and match the angles at B and C.'],['底边是公共边，用角边角得到全等。','The base is shared, so angle–side–angle gives congruence.'],['对应边 AB 与 AC 等长。','The matching sides AB and AC are equal.']],
    others:[['三个角一定相等。','All three angles must match.','have allEqual : g.angle B A C=g.angle A B C := by assumption','已知相等的是两个底角，顶角还可以改变。','The marked base angles match. The angle at the top can vary.']],diagram:fig.equalAngles}),
  problem('elements-half-segment',{
    title:['把一条线段平分','Bisect a segment'],
    given:['以 AB 为边在上方作等边三角形 ABP。平分 ∠APB，角平分线与 AB 相交于 M。','Construct equilateral triangle ABP above segment AB. Bisect angle APB and call the intersection with AB point M.'],
    ask:['为什么 M 正好是 AB 的中点？','Why is M the midpoint of AB?'],
    lesson:['要检验一个中点，先确认它在两端之间，再说明它到两端一样远。连接 P 和 M 后，可以逐一比较左右两个三角形。','A midpoint lies between the endpoints and is equally far from them. Segment PM gives two triangles in which you can compare the matching parts.'],
    hint:['两半共用哪条边？P 处哪个条件给出夹角相等？','Which side do both halves share? What gives equal included angles at P?'],
    reasons:[['PM 平分顶角，因此 ∠APM＝∠BPM。','PM bisects the vertex angle, giving equal included angles.'],['PA＝PB，PM 是公共边，由边角边可判定全等。','PA equals PB and PM is shared, so SAS gives congruence.'],['对应边 AM＝MB，且 M 在 AB 上，所以 M 是中点。','Corresponding sides AM and MB are equal. M lies between A and B, so it is the midpoint.']],
    others:[['三角形中，从顶点画到对边的线总会平分底边。','Any line from a vertex to the opposite side bisects the base.','have anyCut : ∀ Z, g.between A Z B → IsMidpoint g Z A B := by assumption','能确定这里两半相等的是顶角平分线和两腰等长这两个条件。','Here the bisected vertex angle and equal legs are what force equal halves.']],diagram:()=>fig.bisectConstruction(false)}),
  problem('elements-erect-perpendicular',{
    title:['过直线上的一点作垂线','Raise a perpendicular at a point'],
    given:['直线上有一点 M，在它两侧截取一样长的 MA、MB。以 A、B 为圆心、AB 为半径画弧，在直线上方交于 P。连接 MP。','On either side of point M on a line, mark equal lengths MA and MB. With A and B as centres and AB as radius, draw arcs meeting above the line at P. Join MP.'],
    ask:['怎样证明 MP 垂直于 AB？','Why is MP perpendicular to AB?'],
    lesson:['一条直线上的两个邻角合起来是半圈。若能证明它们相等，每个就占四分之一圈，也就是一个直角。','Adjacent angles along a straight line make half a turn. If they match, each is a quarter turn, a right angle.'],
    hint:['比较 △PAM 和 △PBM。在圆弧、直线和公共边上各找一对等长的边。','Compare triangles PAM and PBM. Find equal lengths from the arcs, the marked line and the common side.'],
    reasons:[['MP 是两个三角形的公共边。','MP is the shared side.'],['另外两对边分别是等半径和等距截取的线段，由边边边得到全等。','Equal radii and the marked equal segments complete the three side matches for SSS.'],['M 处的两个邻角对应相等，把平角平分，因此 MP 垂直于 AB。','The matching angles at M divide a straight angle equally, making MP perpendicular to AB.']],
    others:[['连接 M 与 A 得到的就是所作的垂线。','Join M to A to obtain the perpendicular.','have wrong : g.perpendicular (g.line M A) (g.line A B) := by assumption','A、M、B 在同一条直线上。要检查的是通向弧交点 P 的方向。','A, M and B lie on the same line. Check the direction towards the arc intersection P.']],diagram:()=>fig.bisectConstruction(true)}),
  problem('elements-cut-square',{
    title:['沿边切两刀，正方形分成什么？','Two cuts in a square'],
    given:['把正方形的边分成长 a 和 b 的两段，过分点各画一条与边平行的线。','Split each side of a square into lengths a and b and draw the two cuts parallel to its sides.'],
    ask:['请用两块小正方形和两条长方形说明，整个面积等于 a²＋2ab＋b²。','Use the two small squares and the two rectangular strips to show that the whole area is a² + 2ab + b².'],
    lesson:['拖动分点，观察哪些块总能转过来重合。字母表示可以改变的长度，同一个面积关系要对每个分法都成立。','Move the cuts and look for pieces that still fit after turning. The letters stand for changing lengths, so the area argument must work at every position.'],
    control:['移动分点','Move the cuts'],hint:['两个长方形都有一条边长 a、另一条边长 b。','Each rectangle has one side a and the other b.'],
    reasons:[['两条长方形各占 ab，合起来是 2ab。','Each strip has area ab, giving 2ab together.'],['再加上两块正方形的面积，四块恰好拼成整个正方形。','Add the two square areas. The four pieces cover the original square.']],
    others:[['只需把 a² 与 b² 相加。','Only add a² and b².','have onlySquares : whole=a*a+b*b := by grind','请在图上找找还剩哪两个长方形没有算入。','Find the two rectangles missing from that sum.']],diagram:fig.cutSquare}),
  problem('elements-same-arc',{
    title:['站在两处看同一段弧','Two views of the same arc'],
    given:['A、B、X、Y 都在圆上。X 与 Y 在弦 AB 的同一侧，从两处看去，所对的都是图中标出的那段弧 AB。Z 在那段弧上。','Points A, B, X and Y lie on the circle. X and Y are on the same side of chord AB and intercept the marked arc AB. Point Z is on that marked arc.'],
    ask:['移动 Y，为什么 ∠AXB 始终等于 ∠AYB？','Why does angle AXB equal angle AYB as Y moves?'],
    lesson:['从一个圆周角的顶点看，它所对的弧连接两条边的另两个端点，而且不经过这个顶点。先认出哪一段弧，再比较角。','The arc intercepted by an inscribed angle joins its two other endpoints and avoids the vertex. Identify the arc before comparing the angles.'],
    control:['沿圆周移动 Y','Slide Y along the circle'],hint:['把每个圆周角都加倍。它们分别对应哪一段弧的度数？','Double each inscribed angle. Which arc measure does each double give?'],
    reasons:[['将两个圆周角分别加倍，都得到同一段弧的度数。','Doubling either inscribed angle gives the same arc measure.'],['两倍相等，原来的两个角也相等。','Equal doubles give equal original angles.']],
    others:[['Z 也一定看到同一段弧。','Z must intercept that same arc too.','have wrong : arc.sees Z := by assumption','Z 在标出的弧上。从 Z 看去，∠AZB 所对的是另一个方向的弧。','Z is on the marked arc. Angle AZB intercepts the other arc.']],diagram:fig.sameArc}),
  problem('elements-chord-product',{
    title:['两条弦相交，哪两个乘积相等？','Two chords cross inside a circle'],
    given:['圆的两条弦 AB、CD 在圆内交于 E。A、C、B、D 沿圆周依次排列。图中还连接了 AC 和 BD。','Chords AB and CD cross at E inside a circle. Their endpoints come in the order A, C, B, D around the circle. AC and BD are also joined.'],
    ask:['证明 EA × EB＝EC × ED。','Prove that EA × EB = EC × ED.'],
    lesson:['每个乘积取的是同一条弦被分成的两段。要把乘法与图形连起来，试着先找两对相等的角，再写相似三角形的对应边比例。','Each product uses the two parts of one chord. Connect the products to the drawing by finding two equal angle pairs and comparing sides of similar triangles.'],
    control:['移动弦的端点 B','Slide chord endpoint B'],hint:['从 A 和 D 看弧 BC，再从 C 和 B 看弧 AD。E 在两条弦上，沿同一条射线看，角不会改变。','Look at arc BC from A and D, then at arc AD from C and B. E lies on both chords, so shortening an arm to E preserves its direction.'],
    reasons:[['A、D 两处看同弧 BC，得到第一对等角。','The views of arc BC at A and D give one angle pair.'],['C、B 两处看同弧 AD，得到第二对等角。','Views of arc AD at C and B give another pair.'],['于是 △EAC 与 △EDB 相似，A 对应 D，C 对应 B。','Triangles EAC and EDB are similar, with A matching D and C matching B.'],['对应边成比例，交叉相乘便得到两条弦的分段乘积相等。','Cross-multiplying the matching side ratios gives equality of the chord products.']],
    others:[['相似就能断定两条弦的分段分别等长。','Similarity makes the individual chord pieces equal.','have sameLengths : a=d := by assumption','相似保证的是比例。同一比例可以对应不同的长度。','Similarity preserves a ratio. The matching lengths can differ.']],diagram:fig.chords}),
  problem('elements-bisector-ratio',{
    title:['角平分线把对边分成什么比例？','How does an angle bisector divide the opposite side?'],
    given:['D 在 △ABC 的边 BC 上，两侧分别是 △ABD 和 △ACD。DF、DK 分别垂直于 AB、AC，AH 垂直于 BC。','D is inside side BC of triangle ABC, separating triangles ABD and ACD. DF and DK are perpendicular to AB and AC respectively, and AH is perpendicular to BC.'],
    ask:['说明 AD 平分 ∠BAC，恰好等价于 BD × AC＝DC × AB。也就是说，BD∶DC＝AB∶AC。','Show in both directions that AD bisects angle BAC exactly when BD × AC = DC × AB, or BD : DC = AB : AC.'],
    lesson:['同一块三角形可以换底求面积。先给两个小三角形选 BC 上的底，再改用 AB 和 AC 作底。把滑块推到中间，看看哪两条垂线段等长。','A triangle can use different bases. First measure the two pieces with bases on BC, then use AB and AC. Put the slider in the middle and look for equal perpendicular distances.'],
    control:['沿 BC 移动 D','Slide D along BC'],hint:['两块的第一组高都是 AH。改用另两条底时，高变成 DF、DK。从这两种面积算法比较它们。','Both pieces first use height AH. With different bases, their heights become DF and DK. Compare the two ways of measuring the areas.'],
    reasons:[['角平分线的等距性质给出两个方向，AD 平分角恰好等价于 DF＝DK。','The angle-bisector locus says AD bisects the angle exactly when DF = DK.'],['先用 BD、DC 作底，两块三角形的高都是 AH。','First use BD and DC as bases. Both triangles have height AH.'],['再改用 AB、AC 作底，相应的高是 DF、DK。','Now use bases AB and AC. Their heights are DF and DK.'],['对每块面积分别换一次底，约去公共的非零因子，得到 DF＝DK 恰好等价于所求乘积相等。','Measure each area twice and cancel the common nonzero factors. The heights match exactly when the two cross-products do.'],['把这两个双向结论接起来。','Link the two equivalences.']],
    others:[['每条角平分线也都是中线。','Every angle bisector is also a median.','have halves : p=q := by grind','两段的比例随邻边的比例而变。只有两条邻边相等时，中线和角平分线才重合。','The division ratio follows the adjacent sides. Equal halves require those sides to be equal.']],diagram:fig.bisectorRatio}),
  problem('elements-altitude-similar',{
    title:['一条高，三个相似三角形','One altitude, three similar triangles'],
    given:['△ABC 在 A 处成直角。由 A 向斜边 BC 作高，垂足是 D。','Triangle ABC is right-angled at A. Drop the perpendicular from A to its hypotenuse BC, meeting it at D.'],
    ask:['证明两个小三角形分别与原三角形相似，并证明它们彼此也相似。','Prove that each small triangle is similar to the original and that the two small triangles are similar to each other.'],
    lesson:['先找直角，再找另一个角。写对应次序时，两个不同三角形中的直角要占同一个位置。','Find the right angles first and then a second pair. In the order of corresponding vertices the two right angles belong in the same position.'],
    hint:['左边的小三角形与大三角形共用 B 处的角；右边的一对共用 C 处的角。','The left triangle shares the angle at B with the whole triangle. The right one shares the angle at C.'],
    reasons:[['直角相等，B 处的角也相同，所以 △DBA∽△ABC。','A right-angle pair and the common angle at B give DBA similar to ABC.'],['直角相等，C 处的角也相同，所以 △DAC∽△ABC。','A right-angle pair and the common angle at C give DAC similar to ABC.'],['按大三角形的对应次序配对，两个小三角形也相似。','Matching both through the large triangle shows that the small ones are similar.']],
    others:[['两个小三角形一定全等。','The two small triangles must be congruent.','have equalSize : Congruent g ⟨D,B,A⟩ ⟨D,A,C⟩ := by assumption','两个直角三角形可以等角而大小不同。请比较对应角和边的比例。','The right triangles can have matching angles at different sizes. Compare angles and side ratios.']],diagram:fig.similarAltitude})
];

export const challengeWorlds=[
  {id:'contest-geometry',title:['竞赛里的几何巧思','Geometry in maths contests'],levels:contests},
  {id:'elements',title:['跟欧几里得一起证明','Proving with Euclid'],levels:elements}
];
