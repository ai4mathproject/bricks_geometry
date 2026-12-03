import {problem} from './problems.js';
import {diagrams} from './foundations-figures.js';

export const worlds = [
  {id:"point-line", title:["点与直线","Points and lines"], levels:[
    problem("spot-collinear", {
    title: ["哪三个点共线？","Spot three points in a line"],
    given: ["图上标了 A、B、C、D 四个点，直线 l 经过 A 和 B。","The diagram marks four points, A, B, C and D. Line l passes through A and B."],
    ask: ["哪三个点共线？选出它们，再指出哪一条直线经过这三个点。","Which three points are collinear? Select them, then identify the line passing through all three."],
    hint: ["三个点共线，就是有一条直线穿过这三个点。用手指沿着直线从 A 经过 B，看看还会经过哪个点。","Three points are collinear when one straight line passes through them all. Trace the line from A through B. Which other point do you meet?"],
    reasons: [
      ["选 C，A、B、C 都在画出的直线上","Choose C: the drawn line passes through A, B and C"],
      ["同一条直线穿过三个点，所以共线","One straight line through all three makes them collinear"]
    ],
    others: [
      ["选 D，A、B、D 都在画出的直线上", "Choose D: the drawn line passes through A, B and D", "have dOn : g.onLine D l := by assumption", "D 在这条线外。再从 A 沿直线经过 B 走下去。", "D sits off the line. Start at A and trace the line past B."]
    ],
    diagram: diagrams.chooseCollinear
  }),
    problem("on-or-off", {
    title: ["A 和 B 会是同一点吗？","One point or two?"],
    given: ["A 在直线 l 上，B 在 l 外。","A is on line l. B is off the line."],
    ask: ["A 和 B 会是同一个点吗？","Can A and B be the same point?"],
    hint: ["假如 A 和 B 是同一个点，A 在直线上，B 应该在哪里？","Pretend A is B. What would that tell you about B?"],
    control: ["移动线外点 B","Move B off the line"],
    reasons: [
      ["假设 A 和 B 是同一点","Suppose A and B are the same point"],
      ["那么 B 也在线上，与题设冲突","Then B lies on l, contradicting the clue"]
    ],
    others: [
      ["用在线上的 A 证明 B 在线外", "Use A on the line to show B is off it", "exact aOn", "这条条件只告诉了我们 A 的位置。", "That clue only locates A."]
    ],
    diagram: diagrams.incidence
  }),
    problem("two-meetings", {
    title: ["两条直线能有两个交点吗？","Can two lines meet twice?"],
    given: ["两条不同的直线 r 和 s 相交于 A。","Two different straight lines r and s meet at A."],
    ask: ["若 B 与 A 不同，B 能同时在这两条线上吗？","If B differs from A, can it be on both lines?"],
    hint: ["经过两个不同的点，能画出几条直线？假如 r 和 s 都经过 A 和 B，想一想它们会怎样。","How many straight lines can pass through two different points? Imagine r and s both passing through A and B."],
    reasons: [
      ["假设两条直线都经过 B","Suppose B belongs to both lines"],
      ["经过 A、B 的直线唯一，故 r = s","Uniqueness through A and B gives r = s"],
      ["这样两条直线就重合了，和题目给的条件矛盾","This contradicts their being different"]
    ],
    others: [
      ["只经过 A 就能判定两条线相同", "Meeting at A alone identifies the lines", "exact different rfl", "有许多条线可以经过同一个点。", "Many distinct lines can pass through one point."]
    ],
    diagram: diagrams.unique
  }),
    problem("between-order", {
    title: ["从另一端出发","Trace it backwards"],
    given: ["图中 C 严格在 A、B 之间。在以 A 到 B 为正方向的数轴上，这表示 a < c 且 c < b。","C is strictly between A and B. On a number line increasing from A toward B, their coordinates satisfy a < c and c < b."],
    ask: ["从 B 沿直线向 A 走，为什么会先经过 C？","Prove that, travelling from B toward A, you reach C before A."],
    hint: ["反向读两个不等式；b > c 与 c < b 是同一件事。","Read both inequalities backwards. The statements b > c and c < b say the same thing."],
    control: ["在线段内部移动 C","Slide C inside the segment"],
    reasons: [
      ["从 B 向数轴上数值较小的一侧走，先经过 C","From B towards smaller numbers, pass C first"],
      ["C 后面才是 A","A is further along after C"]
    ],
    others: [
      ["调头后 C 就跑到 B 外面","Turning around puts C past B","exact ⟨forward.1, forward.2⟩","走的方向改变，三点的位置没有移动。","Walking the other way does not move the points."]
    ],
    diagram: diagrams.between
  }),
    problem("ray-and-segment", {
    title: ["C 在射线上，还是在线段上？","Which path reaches C?"],
    given: ["数轴上的 A 在 1，B 在 3，C 在 5。","On the number line, A is at 1, B is at 3 and C is at 5."],
    ask: ["证明 C 在射线 AB 上，却在线段 AB 外。","Prove C belongs to ray AB and lies outside segment AB."],
    hint: ["射线 AB 从 A 向右一直延伸。线段 AB 从刻度 1 到刻度 3 就结束了。","The rightward ray starts at A. The segment also requires a point to be at or before B."],
    reasons: [
      ["C 在 A 右边，因此在射线上","C is to the right of A, so the ray reaches it"],
      ["C 已越过 B，所以不在线段上","C lies past B, beyond the end of the segment"]
    ],
    others: [
      ["射线也停在 B","The ray also stops at B","have stop : c ≤ b := by omega","只有线段在 B 停止，射线沿原方向继续。","The segment ends at B. The ray goes on."]
    ],
    diagram: diagrams.ray
  }),
  ]},
  {id:"measure", title:["长度、周长与面积","Length, perimeter and area"], levels:[
    problem("broken-ruler", {
    title: ["用断尺量长度","Measure with a broken ruler"],
    given: ["尺上相邻两条刻度线相距 1 cm。线段的一端对准 2 cm，另一端对准 7 cm。","The ruler marks are 1 cm apart. One end of the segment is at the 2 cm mark and the other is at 7 cm."],
    ask: ["线段长几厘米？","How many centimetres long is the segment?"],
    hint: ["从刻度 2 数到刻度 7，中间隔了几格？","Trace from 2 to 7 and count the spaces you cross."],
    reasons: [
      ["把两个刻度代入长度关系","Put both readings into the length relation"],
      ["2 加上 5 等于 7","Five more than 2 is 7"]
    ],
    others: [
      ["直接把终点读数当长度","Take the ending mark as the length","exact b","只有从 0 刻度开始时才可以这样读。","That works when the segment starts at zero."]
    ],
    diagram: diagrams.ruler
  }),
    problem("square-units", {
    title: ["数方格，求面积","Count unit squares"],
    given: ["图形里有 3 排正方形，每排 4 格。每个小正方形的边长是 1 cm。","There are three rows of four squares. Each small square has sides of 1 cm."],
    ask: ["这个长方形的面积是多少平方厘米？","How many square centimetres does the rectangle cover?"],
    hint: ["每格恰好数一次。排数乘以每排格数。","Count every tile once by multiplying rows by tiles per row."],
    reasons: [
      ["每排有 4 格","Use four tiles per row"],
      ["三排共有十二格","Three rows cover twelve tiles"]
    ],
    others: [
      ["沿着边缘数一圈，就能求出面积","Count only the outer edges for area","exact r","沿边界求的是周长，单位是厘米。","Tracing the boundary gives perimeter, measured in centimetres."]
    ],
    diagram: diagrams.grid
  }),
    problem("around-fence", {
    title: ["沿着围栏走","Walk around the fence"],
    given: ["长方形菜地长 6 m，宽 4 m。围栏沿四条边围成一圈。","The rectangular garden is 6 m long and 4 m wide. The fence runs along all four sides."],
    ask: ["围栏四条边一共有多长？","How long are all four sides together?"],
    hint: ["绕一圈会遇到两条长边和两条短边。","A trip around the fence takes in two long and two short sides."],
    reasons: [
      ["两条长边各为 6 m","Both long sides measure 6 m"],
      ["两条短边各为 4 m，合计 20 m","Both short sides measure 4 m, making 20 m"]
    ],
    others: [
      ["以长乘宽算围栏","Multiply length by width to find the fence","have total : 6 * 4 = 20 := by decide","长乘宽给出内部面积。","Length times width measures the inside area."]
    ],
    diagram: diagrams.perimeter
  }),
    problem("fence-counterexample", {
    title: ["周长相同，面积也一定相同吗？","Same perimeter, same area?"],
    given: ["两块长方形菜地，一块长 4 m、宽 3 m，另一块长 5 m、宽 2 m。","One rectangular garden is 4 m by 3 m. The other is 5 m by 2 m."],
    ask: ["用这两块菜地说明，周长相同的图形，面积可以不同。","Disprove the claim that equal perimeters always enclose equal areas."],
    hint: ["验证围栏总长度相等，并分别数一数里面的方格。","Check that the boundary lengths agree, then count the square metres inside."],
    reasons: [
      ["两个周长都是 14 m","Both boundaries measure 14 m"],
      ["面积分别为 12 m² 和 10 m²，这就是一个反例","Areas 12 and 10 differ, giving the counterexample"]
    ],
    others: [
      ["同一长度的绳一定围住同样多的方格","Equal ropes must contain equal tile counts","have same : (4*3 : Nat) = 5*2 := by decide","数图上的单位小格：一个 12 格，另一个 10 格。","Count the tiles: one garden has 12, the other 10."]
    ],
    diagram: diagrams.areaCounter
  }),
  ]},
  {id:"angle-motion", title:["角、转动与对称","Angles, turns and symmetry"], levels:[
    problem("protractor-scale", {
    proofRevision: 2,
    title: ["认顶点，读量角器","Read the right scale"],
    given: ["量角器的中心在 B，射线 BA 沿底边朝右。射线 BC 经过同一条刻线，内圈写着 60，外圈写着 120。","The centre of the protractor is at B. Ray BA points right along its baseline. Ray BC crosses a tick labelled 60 on the inner scale and 120 on the outer scale."],
    ask: ["量 ∠ABC 时应该读内圈还是外圈？这个角是多少度？","Measure the smaller turn from BA to BC. Which scale gives the measure of ∠ABC?"],
    hint: ["从 BA 所在的 0° 开始读，同一圈一直读到 BC。","Start at the 0° on BA and stay on that same scale until you reach BC."],
    reasons: [
      ["中心对 B，从 BA 右端的内圈 0° 起读","Centre on B and start at the right-hand inner 0° on BA"],
      ["沿内圈到 BC 是 60°，所以角 ABC 为 60°","Follow the inner scale to BC at 60°, giving ∠ABC = 60°"]
    ],
    others: [
      ["用外圈的 120°", "Read the outer 120° mark", "have external : angle = 120 := cross", "从 BA 出发，外圈起点是 180°。应从 0° 那一圈读。", "The outer scale starts at 180° on BA. Follow the scale starting at zero."]
    ],
    diagram: diagrams.readProtractor
  }),
    problem("straight-angle", {
    title: ["平角分成了两个角","Complete a half turn"],
    given: ["两条方向相反的射线从同一点出发，中间还有一条射线，把平角分成两部分。其中一个角是 65°。","Two opposite rays start at the same point. A third ray splits their straight angle into two parts. One angle measures 65°."],
    ask: ["另一个角是多少度？","How many degrees is the other angle?"],
    hint: ["两个小角合起来恰好是 180°。","The two parts add up to exactly 180°."],
    reasons: [
      ["已知的 65° 和另一个角合起来是 180°","Put 65° into the straight-angle sum"],
      ["180° 减去 65°，另一个角是 115°","Find the other part of 180°"]
    ],
    others: [
      ["顶点相同则两个角相等","Angles with one vertex must match","have same : a = b := by omega","顶点相同并不决定转动的大小。","Sharing a vertex does not determine the amount of turn."]
    ],
    diagram: diagrams.straight
  }),
    problem("rigid-turn", {
    title: ["转一转，角多大？","Turn the tracing"],
    given: ["透明纸上描了一个 50° 的角。把整张纸转动后，角的位置如右图所示。","A 50° angle is traced on transparent paper. The drawing on the right shows what happens when the whole sheet is turned."],
    ask: ["旋转后的角是多少度？","What is the angle after the rotation?"],
    hint: ["先写出转动前后角度相等，再用已知的度数。","First relate the two angle measures, then use the known measure."],
    control: ["转动整张描图","Rotate the whole tracing"],
    reasons: [
      ["整张纸一起转，角的大小不变","Rotating the tracing preserves its angle"],
      ["原角是 50°","The original measured 50°"]
    ],
    others: [
      ["指针朝向改变，所以角度也增大","Changing direction increases the angle","have grows : after > before := by omega","两条边一起转，夹角的大小没有改变。","The arms turn together, keeping their opening."]
    ],
    diagram: diagrams.rigid
  }),
    problem("fold-angle", {
    title: ["对折后，每个角是多少度？","Fold the angle"],
    given: ["纸上画着一个 80° 的角。把它的两条边对齐折叠，展开后就能看到折痕。","An angle on a sheet of paper measures 80°. Fold the sheet so that its two arms coincide, then open it to see the crease."],
    ask: ["每个小角是多少度？","How large is each half?"],
    hint: ["两个小角的和为 80°，而折叠使它们相等。","The two small angles total 80° and the fold makes them equal."],
    reasons: [
      ["用相等的左半角替换右半角","Replace the right half by the equal left half"],
      ["两个相同小角合为 80°，各为 40°","Two equal angles total 80°, giving 40° each"]
    ],
    others: [
      ["折痕一定把角分成两个直角","A fold always produces two right angles","have ninety : left = 90 := by omega","两个直角需要 180°，这个角只有 80°。","Two right angles would need 180°; this angle is 80°."]
    ],
    diagram: diagrams.bisected
  }),
    problem("vertical-angles", {
    title: ["对顶角有多大？","Opposite angles at a crossing"],
    given: ["两条直线相交。一个角是 55°，正对着它的角标为 x。","Two straight lines cross. One angle measures 55°. The angle opposite it is marked x."],
    ask: ["用共同的邻角算出 x。","Find x using the shared neighbouring angle."],
    hint: ["先算 55° 的邻角，然后从 180° 减去同一邻角。","Find the neighbour of 55°, then subtract that same neighbour from 180°."],
    reasons: [
      ["共同的邻角是 125°","The shared neighbour is 125°"],
      ["x 加上 125° 也是 180°","x plus 125° also gives 180°"],
      ["所以 x 是 55°","Therefore x is 55°"]
    ],
    others: [
      ["对顶的两个角相加是 180°","Opposite angles must total 180°","have wrongSum : opposite + 55 = 180 := by omega","能拼成直线的是相邻的一对。","It is the neighbouring pair that completes a straight line."]
    ],
    diagram: diagrams.crossing
  }),
  ]},
  {id:"parallel-lines", title:["垂直、平行与截线","Perpendiculars, parallels and transversals"], levels:[
    problem("perpendicular", {
    proofRevision: 2,
    title: ["直角对面的角有多大？","Check the right angle"],
    given: ["图中两条直线相交。其中一个角有小方框标记。","Two straight lines cross. One of the angles is marked with a small square."],
    ask: ["与小方框正对的角 x 是多少度？","What is x, the angle opposite the small square?"],
    hint: ["小方框表示 90°。两条直线交叉时，正对着的两个角相等。","The little square means 90°. At a crossing, the two vertically opposite angles are equal."],
    reasons: [
      ["正对的 x 等于已标出的角","Opposite x equals the marked angle"],
      ["标出的角是直角，所以 x 为 90°","The marked angle is right, giving x = 90°"]
    ],
    others: [
      ["垂直就是两个角的和为 90°","Perpendicular means the two angles total 90°","have wrongSum : x + marked = 90 := by omega","每个交角本身都是 90°。","Each angle at this crossing is itself 90°."]
    ],
    diagram: diagrams.right
  }),
    problem("parallel-postulate", {
    title: ["过一点画平行线","One parallel through a point"],
    given: ["点 P 在直线 l 外。两条候选直线都经过 P，而且都与 l 平行。","Point P is off line l. Both proposed lines pass through P and are parallel to l."],
    ask: ["小明和小丽都过 P 正确画出了 l 的平行线。证明两人的线重合。","Two children each correctly draw a parallel to l through P. Show that their lines coincide."],
    hint: ["过直线外一点，有且只有一条直线与原直线平行。","The postulate singles out one parallel. Both correct drawings must equal it."],
    control: ["上下移动线外点 P","Move P above the line"],
    reasons: [
      ["过 P 只有一条直线与 l 平行","Take the unique line supplied by the postulate"],
      ["两人画的都是这条直线，所以重合","Both drawings equal that line and hence coincide"]
    ],
    others: [
      ["只要过 P，所有直线都重合", "All lines through P coincide", "have onBase : g.onLine p l := drawR.1", "只满足过 P 还不够，两条线也要与 l 平行。", "Passing through P is only one condition. Both lines must also be parallel to l."]
    ],
    diagram: diagrams.playfair
  }),
    problem("alternate-interior", {
    title: ["沿截线找角","Follow the transversal"],
    given: ["直线 r 和 s 平行。一条截线穿过它们，一个内角标为 62°。","Lines r and s are parallel. A transversal crosses them, and one interior angle is marked 62°."],
    ask: ["已知图中的内错角之一为 62°，求 x。","One marked alternate interior angle is 62°. Find x."],
    hint: ["在两条平行线之间找一对角：它们在不同交点，分居截线两侧。这对内错角相等。","Look between the parallel lines, at different crossings and on opposite sides of the transversal. Those alternate interior angles are equal."],
    reasons: [
      ["平行线的内错角相等","Parallelism makes the alternate interior angles equal"],
      ["两个内错角相等，所以 x = 62°","Transfer the 62° measure to x"]
    ],
    others: [
      ["内错角相加为平角", "Alternate interior angles total a straight angle", "have straight : g.angle q v u = g.degrees 180 := known", "平行线的这对内错角相等，两个 62° 合起来是 124°。", "These alternate angles are equal. Two 62° angles total 124°."]
    ],
    diagram: diagrams.alternate
  }),
    problem("parallel-converse", {
    title: ["从相等的内错角判断平行","Test for parallel lines"],
    given: ["一条直线截过 r 和 s。两个标出的角都在 r 和 s 之间，分居截线两侧，大小都是 68°。","A transversal crosses r and s. The marked angles lie between the lines at different crossings, on opposite sides of the transversal. Both measure 68°."],
    ask: ["怎样证明 r 与 s 平行？","How can you prove that r and s are parallel?"],
    hint: ["这两个角是内错角。若一对内错角相等，被截的两条直线就平行。","Identify the pair of alternate interior angles. Equal alternate interior angles show that the two lines are parallel."],
    reasons: [
      ["两角都等于 68°，故相等","Both angles equal 68°, so they match"],
      ["内错角相等，所以两直线平行","Use the alternate-angle converse"]
    ],
    others: [
      ["图上没看到交点，就断定平行", "Declare them parallel because no crossing is visible", "have straight : g.angle q v u = g.degrees 180 := lower", "图只画了直线的一部分，需要角度条件。", "The drawing shows only part of each line. Use the angle condition."]
    ],
    diagram: diagrams.converse
  }),
    problem("triangle-angle-sum", {
    title: ["三角形的内角和","Put three angles on a line"],
    given: ["在三角形 ABC 的顶点 C 处，画了一条与 AB 平行的直线。","A straight line through vertex C of triangle ABC is parallel to AB."],
    ask: ["若 ∠A = 50°、∠B = 60°，∠C 是多少度？三个内角合起来是多少度？","If A = 50° and B = 60°, find C and the sum of the three interior angles."],
    hint: ["看看 C 处的平角被分成了哪三个角。其中哪两个角分别与 ∠A、∠B 相等？","In the straight-angle sum replace the outer angles with the triangle’s corresponding angles."],
    reasons: [
      ["在平角中代入两组内错角","Substitute both alternate-interior equalities"],
      ["三个内角的和是 180°，所以 ∠C = 70°","The three angles total 180°, leaving 70° for C"]
    ],
    others: [
      ["把 A 和 B 的和当作 C","Take the sum of A and B for C","have same : c = 50 + 60 := by omega","C 是平角中剩余的部分。","C is the part remaining in the straight angle."]
    ],
    diagram: diagrams.triangleSum
  }),
  ]},
  {id:"congruence", title:["三角形与全等","Triangles and congruence"], levels:[
    problem("three-sides", {
    title: ["三条边能确定一个三角形吗？","Three sides lock the triangle"],
    given: ["两组三角形小棒的长度都是 3、4、5 cm。图上 A 对应 D，B 对应 E，C 对应 F。","Each triangle uses a 3 cm stick, a 4 cm stick and a 5 cm stick. In the diagram A corresponds to D, B to E and C to F."],
    ask: ["把其中一个三角形翻过来，能和另一个完全重合吗？","Do the two triangles fit even though one faces the other way?"],
    hint: ["按对应顶点把三组边配好。如果三组对应边分别等长，两块三角形就能完全重合。这叫边边边判定。","Match the sides using the labelled vertices. If all three pairs have equal lengths, the triangles fit exactly. This is the side-side-side test."],
    reasons: [
      ["核对底边 AB、DE 都是 4 cm","Match the 4 cm bases AB and DE"],
      ["另外两组对应边也分别相等，根据边边边，两三角形全等","Match the remaining sides and use SSS"]
    ],
    others: [
      ["只比最长的一条边", "Compare only the longest sides", "have mixed : g.length A B = g.length E F := ab.trans ef.symm", "只知道一条边有多长，还能画出许多不同的三角形。", "One matching side does not fix the triangle."]
    ],
    diagram: diagrams.sss
  }),
    problem("hinge-sas", {
    title: ["两条边和它们的夹角","Lock the hinge"],
    given: ["AB 和 DE 各长 4 cm，AC 和 DF 各长 3 cm。A 和 D 处的小方框都标在这两根小棒的夹角里。","AB and DE each measure 4 cm. AC and DF each measure 3 cm. At A and D the right-angle mark lies between the two sticks."],
    ask: ["说明用小棒拼成的两个三角形为什么全等。","Show that the two hinged triangles are congruent."],
    hint: ["两根小棒在 A 处相接，另一对在 D 处相接。两组对应边和它们的夹角都相等时，两三角形就全等。","The sticks meet at A in one triangle and at D in the other. Matching two sides and the angle between them fixes the triangle by SAS."],
    reasons: [
      ["两组小棒的夹角 ∠A 和 ∠D 都是直角","Match the right hinge angles A and D"],
      ["两组对应边和夹角分别相等，根据边角边，两三角形全等","Use SAS with the two stick lengths and included angle"]
    ],
    others: [
      ["任意位置的角都可以当夹角", "Use an angle anywhere as the included angle", "have wrongCorner : g.angle A B C = g.angle D F E := rA.trans rD.symm", "夹角在 A、D；不能随便挪到 B、E。", "The included angles are at A and D, not at B and E."]
    ],
    diagram: diagrams.sas
  }),
    problem("two-angles-side", {
    title: ["两个角的夹边是哪条边？","A side between two angles"],
    given: ["标记表明 ∠A = ∠D，∠B = ∠E。AB 和 DE 都长 4 cm。","The angle marks show that ∠A = ∠D and ∠B = ∠E. AB and DE both measure 4 cm."],
    ask: ["指出这两对角的夹边，再用角边角判定两个三角形全等。","Why is this the side required by ASA? Prove congruence."],
    hint: ["沿 AB 从 A 走到 B，两个端点恰好是两个标出的角。","Walk from A to B along AB. Both ends are the marked angle vertices."],
    reasons: [
      ["AB 与 DE 连接两对已知角的顶点","AB and DE join the marked angle vertices"],
      ["两角和它们的夹边分别相等，根据角边角，两三角形全等","Use ASA with the two angles and included side"]
    ],
    others: [
      ["把另一条斜边当作两角的夹边", "Use the sloping side as the side between the angles", "have wrongSide : g.length A C = g.length D E := ab.trans de.symm", "AB、DE 才连接两组已知角。", "AB and DE connect the two marked angle pairs."]
    ],
    diagram: diagrams.asa
  }),
    problem("aas-from-asa", {
    title: ["用第三个角判断全等","Turn AAS into ASA"],
    given: ["∠A 和 ∠D 都是直角，∠C = ∠F，底边 AB 和 DE 等长。","Angles A and D are right angles, ∠C = ∠F, and bases AB and DE have equal lengths."],
    ask: ["根据三角形内角和，找出第三对相等的角，再用角边角判断全等。","Find the third matching angle pair, then prove congruence by ASA."],
    hint: ["从相等的总数 180° 中减去对应相等的两角。","Subtract two matching angles from the equal totals of 180°."],
    reasons: [
      ["内角和相同，推出 B = E","Equal angle sums give B = E"],
      ["AB 和 DE 是对应的夹边，可以用角边角判定全等","Apply ASA using AB and DE as included sides"]
    ],
    others: [
      ["把底边当作 A 与 C 中间的边", "Treat the base as the side between A and C", "have wrongAngle : g.angle A B C = g.angle D E F := third", "A 与 C 之间的是 AC，要先求 B。", "AC is between A and C. First find angle B."]
    ],
    diagram: diagrams.aas
  }),
    problem("rhs", {
    title: ["怎样判断两个直角三角形全等？","Right angle, hypotenuse, side"],
    given: ["两个三角形都标有一个直角。它们的斜边都长 5 cm，标出的直角边都长 4 cm。","Both triangles have a marked right angle. Each hypotenuse measures 5 cm and each marked leg measures 4 cm."],
    ask: ["找出两条斜边和一组对应的直角边，说明两个直角三角形为什么全等。","Identify both right angles, then use RHS to prove congruence."],
    hint: ["先找直角对面的斜边，再找那一对等长的直角边。对直角三角形，这两组边就够判定全等。","Find each hypotenuse opposite its right angle, then match the equal legs. Those two pairs determine congruence for right triangles."],
    reasons: [
      ["用两个方框确认都是直角三角形","Use both square marks to identify right triangles"],
      ["斜边和一条直角边分别相等，所以两个直角三角形全等","Match hypotenuses and legs, then apply RHS"]
    ],
    others: [
      ["把底边当斜边套 RHS", "Use the bottom sides as hypotenuses", "have hypotenuses : g.length B C=g.length E F := ab.trans de.symm", "斜边分别是 BC 和 EF，在直角对面。", "BC and EF are the hypotenuses, opposite the right angles."]
    ],
    diagram: diagrams.rhs
  }),
    problem("aaa-counterexample", {
    title: ["三个角够吗？","Are three angles enough?"],
    given: ["两个三角形的三个角都是 60°。左图每边长 3 cm，右图每边长 5 cm。","Every angle of each triangle measures 60°. The left triangle has 3 cm sides and the right triangle has 5 cm sides."],
    ask: ["用这两个三角形说明，三对角分别相等并不能保证全等。","Disprove the claim that three matching angle pairs (AAA) guarantee congruence."],
    hint: ["如果能够完全重合，图上的 3 cm 边会等于多少？","If the triangles fitted exactly, what would the 3 cm side have to equal?"],
    reasons: [
      ["每组对应角都等于 60°，故三组角相等","Each matching pair measures 60°, giving three equal pairs"],
      ["但一条边长 3 cm，对应边长 5 cm","But a 3 cm side faces a 5 cm partner"],
      ["全等三角形的对应边必须等长，这两个三角形不全等","A fit requires matching sides, so this is an AAA counterexample"]
    ],
    others: [
      ["两图都是等边三角形便一样大", "All equilateral triangles have identical size", "have fits : Congruent g ⟨A,B,C⟩ ⟨D,E,F⟩ := by assumption", "三个角可以固定形状，边长还有大小之别。", "Three angles fix the shape; side lengths can still differ."]
    ],
    diagram: diagrams.aaa
  }),
    problem("isosceles-base", {
    title: ["两腰相等，底角呢？","Equal legs, equal base angles?"],
    given: ["三角形 ABC 的 AB 和 AC 等长，底边是 BC。","In triangle ABC, AB and AC are the same length and BC is the base."],
    ask: ["用边边边判定全等，再证明 ∠B 和 ∠C 相等。","Use SSS to prove the base angles B and C equal."],
    hint: ["把顶点 B、C 的对应顺序交换。AB 和 AC 等长，BC 是公共边。两个底角分别对应哪个角？","Compare AB with AC, AC with AB, and the common base with itself. Corresponding angles in congruent triangles are equal."],
    reasons: [
      ["交换 B、C 的对应顺序，三组对应边分别相等，所以两三角形全等","Swap B and C; use the legs and common base for SSS"],
      ["交换时 B 对应 C，所以底角相等","B matches C under the swap, so the base angles agree"]
    ],
    others: [
      ["用相等的边长当作相等的角度", "Treat equal side lengths as equal angle measures", "exact legs", "先说明两三角形全等，再比较它们的对应角。", "Use SSS to establish the match before transferring it to angles."]
    ],
    diagram: diagrams.isosceles
  }),
    problem("ssa-two-crossings", {
    title: ["两条边和一个非夹角够不够？","One non-included angle, two triangles"],
    given: ["固定 AB = 20 cm 和从 A 出发的一条射线。在 B 画半径 13 cm 的圆，与射线交于 C 和 D。沿同一射线量得 AC = 11 cm、AD = 21 cm。角 A 由 AB 与同一射线组成。","Fix AB at 20 cm and draw a ray from A. A circle centred at B with radius 13 cm meets the ray at C and D. Along the ray, AC measures 11 cm and AD 21 cm. Both triangles use the same angle at A."],
    ask: ["两个三角形共有边 AB，各有一条边是圆的半径，∠A 也相等。它们一定全等吗？","The triangles match on two sides (AB and a radius) and on non-included angle A. Does this SSA information guarantee congruence?"],
    hint: ["夹在 AB 与半径之间的角在 B。看第三边 AC 和 AD 能否重合。","The angle between AB and a radius is at B. Compare the third sides AC and AD."],
    reasons: [
      ["BC、BD 是同一个圆的半径，都等于 13 cm","BC and BD are 13 cm radii of the same circle"],
      ["第三边却是 11 cm 和 21 cm，不能重合","The third sides measure 11 and 21 cm and cannot match"],
      ["两组边和一个非夹角分别相等，这两个三角形却不全等","Two sides and the non-included angle match, but the triangles do not fit"]
    ],
    others: [
      ["把 A 当成给定两边的夹角，用 SAS", "Treat A as the included angle and use SAS", "have matchAll : Congruent g ⟨A,B,C⟩ ⟨A,B,D⟩ := by assumption", "相等的两边在 B 相接。给出的是 A 角，圆有两个交点。", "The known sides meet at B. The given angle is at A, and the circle meets the ray twice."]
    ],
    diagram: diagrams.ssaCounter
  }),
  ]},
  {id:"compass-loci", title:["尺规与等距点","Compass constructions and equal distances"], levels:[
    problem("compass-equilateral", {
    title: ["用圆规作等边三角形","Construct an equilateral triangle"],
    given: ["分别以 A、B 为圆心，以 AB 为半径画圆。C 是两圆在上方的交点，图中已连接 AC 和 BC。","Two circles of radius AB are centred at A and B. Their upper intersection is C, and segments AC and BC are drawn."],
    ask: ["为什么这样作出的三角形三边相等？","Why do the three constructed sides have equal length?"],
    hint: ["C 在两个圆上。AC 是哪个圆的半径？BC 呢？","C lies on both circles. Look at it from each centre."],
    control: ["调整圆规开口","Change the compass opening"],
    reasons: [
      ["C 在 A 的圆上，所以 AC = AB","C lies on A’s circle, giving AC = AB"],
      ["C 也在 B 的圆上，所以 BC = AB","C also lies on B’s circle, giving BC = AB"]
    ],
    others: [
      ["从第一个圆直接得到 BC = AB", "Read BC = AB from the first circle", "have same : A = B := by assumption", "第一个圆的圆心是 A；BC 是第二个圆的半径。", "A is the first centre; BC is a radius of the second circle."]
    ],
    diagram: diagrams.radiusConstruction
  }),
    problem("perpendicular-bisector", {
    title: ["中垂线上的点","Along a perpendicular bisector"],
    given: ["M 是 AB 的中点，P 在经过 M 且垂直于 AB 的直线上。沿这条线对折，A 和 B 恰好重合。","M is the midpoint of AB. P lies on the perpendicular to AB through M. Folding along this line brings A onto B."],
    ask: ["说明 P 为何到 A、B 一样远。","Explain why P is equally far from A and B."],
    hint: ["找出线段 PA 折到哪里。","Identify the image of segment PA under the fold."],
    control: ["沿中垂线移动 P","Slide P along the bisector"],
    reasons: [
      ["翻折保持线段 PA 的长度","Reflection preserves the length of PA"],
      ["P 在折痕上不动，A 与 B 重合，所以 PA 正好叠在 PB 上","P stays fixed and A lands on B, giving PB"]
    ],
    others: [
      ["折痕上随便一点都等于中点", "Every point on the crease is the midpoint", "have off : ¬ g.onLine P₀ (g.bisector A B) := by assumption", "折痕上有许多点，只有 M 在原线段上。", "The crease contains many points; only M is on the original segment."]
    ],
    diagram: diagrams.bisectorLocus
  }),
    problem("equal-distances-axis", {
    title: ["离 A、B 一样远的点在哪里？","From equal distances to the bisector"],
    given: ["P 在直线 AB 外，PA = PB。M 是 AB 的中点，图中已连接 PM。","P is off line AB and PA = PB. M is the midpoint of AB, and PM is drawn."],
    ask: ["证明 PM 与 AB 垂直，因此 P 在中垂线上。","Prove PM is perpendicular to AB, placing P on the perpendicular bisector."],
    hint: ["PA 与 PB 相等，AM 与 BM 相等，两小三角形还共用 PM。","PA matches PB, AM matches BM, and both small triangles share PM."],
    control: ["移动等距点 P","Move the equidistant point P"],
    reasons: [
      ["PA = PB，MA = MB，PM 是公共边。根据边边边，两个三角形全等","Equal distances, equal halves and shared PM give SSS"],
      ["M 处对应的两角相等","The corresponding angles at M are equal"],
      ["两个相等邻角合为 180°，各为 90°","The equal adjacent angles total 180°, hence each is 90°"]
    ],
    others: [
      ["M 是中点，所以任何过 M 的直线都垂直 AB", "Every line through midpoint M is perpendicular to AB", "have same : A = B := by assumption", "中点只给出 AM = BM；垂直还要证明直角。", "The midpoint only gives AM = BM. A right angle still needs proof."]
    ],
    diagram: diagrams.bisectorLocus
  }),
    problem("angle-bisector-distance", {
    title: ["到角两边的距离","Distance to the arms of an angle"],
    given: ["P 在角的内部平分线上。PF、PG 分别垂直于角的两边，垂足是 F、G。","P lies on the internal angle bisector. PF and PG meet the angle’s sides perpendicularly at F and G."],
    ask: ["说明为什么两段垂直距离 PF、PG 相等。","Why are the perpendicular distances PF and PG equal?"],
    hint: ["沿角平分线对折。一条边会叠到另一条上。P 会落在哪里？垂足 F 又会落在哪里？","Fold along the angle bisector until the arms coincide. Where does P land? Where does the perpendicular foot F land?"],
    control: ["沿角平分线滑动 P","Slide P along the angle bisector"],
    reasons: [
      ["点在角平分线上，所以到两边的垂直距离相等。", "A point on the angle bisector is equally far from the two sides."],
      ["PF 和 PG 分别量这两个垂直距离，所以 PF＝PG。", "PF and PG measure those perpendicular distances, so their lengths are equal."]
    ],
    others: [
      ["连 P 到两边上的任意点总是等长", "Join P to arbitrary points on the arms to get equal distances", "have endpoints : F=G := by assumption", "点到直线的距离专指垂线段长。", "Distance to a line specifically uses the perpendicular foot."]
    ],
    diagram: diagrams.angleLocus
  }),
    problem("equal-distance-angle", {
    title: ["等距能找出角平分线吗？","Can equal distances locate the bisector?"],
    given: ["P 在角内部，两垂足 F、G 都在角的两条射线上，PF=PG。连接 OP。两个小三角形都为直角三角形并共用斜边 OP。","P lies inside the angle. Its perpendicular feet F and G lie on the two rays and PF = PG. Join OP. Both small triangles are right triangles and share hypotenuse OP."],
    ask: ["证明 OP 平分这个角。","Prove OP bisects the angle."],
    hint: ["先比较两个直角三角形的斜边和一条直角边，再看顶点 O 处的两个角。","Match right angles, hypotenuses and one leg by RHS, then compare the angles at O."],
    control: ["沿等距位置移动 P","Move P through equidistant positions"],
    reasons: [
      ["两个直角三角形共用斜边 OP，又有 PF = PG，所以它们全等","Apply RHS using right angles, common OP and equal legs"],
      ["O 处的两角对应相等，所以 OP 平分角","Equal corresponding angles at O make OP a bisector"]
    ],
    others: [
      ["仅由两直角相等就判定全等", "Right angles alone prove congruence", "have same : F=G := by assumption", "仅有直角还可以画出许多大小不同的三角形。", "Right angles alone permit triangles of many different sizes."]
    ],
    diagram: diagrams.angleLocus
  }),
    problem("construct-bisector", {
    title: ["用两个交点作中垂线","Construct the perpendicular bisector"],
    given: ["以 A 和 B 为圆心，用同一个大于 AB 一半的半径画两圆。两圆交于不同点 C、D。","Draw circles centred at A and B with the same radius, larger than half of AB. Their two distinct intersections are C and D."],
    ask: ["连接 C、D，证明所得直线就是 AB 的中垂线。","Join C to D. Show that the resulting line is the perpendicular bisector of AB."],
    hint: ["C 到两圆心一样远，D 也一样。通过两个不同点的直线唯一。","C is equally far from both centres, and D is too. Two distinct points determine one line."],
    control: ["改变两圆共同的半径","Change the common compass radius"],
    reasons: [
      ["由两条半径相等，C 在中垂线上","Equal radii put C on the perpendicular bisector"],
      ["同理，D 也在中垂线上","The same argument puts D on it"],
      ["两线皆过不同的 C、D，因此重合","Both lines pass through distinct C and D and must coincide"]
    ],
    others: [
      ["只用 C 一个交点确定中垂线", "Use only C to identify the bisector", "have vertex : A=B := by assumption", "一点只能标出位置，作直线还须第二个不同点。", "One point marks a location. A line needs a second, distinct point."]
    ],
    diagram: diagrams.twinArcs
  }),
    problem("construct-angle-bisector", {
    title: ["用尺规作角平分线","Bisect an angle with compass and straightedge"],
    given: ["以顶点 O 为圆心画弧，在角的两边截得 A、B。再以 A、B 为圆心用同一开口画弧，取角内且异于 O 的交点 P。用直尺作射线 OP。","Draw an arc centred on vertex O, hitting the arms at A and B. From A and B draw arcs with the same compass opening. Choose their intersection P inside the angle and distinct from O. Draw ray OP."],
    ask: ["为何射线 OP 将角 AOB 平分？","Why does OP bisect angle AOB?"],
    hint: ["比较三角形 OAP 和 OBP。画第一道弧时，哪两条线段一样长？再看以 A、B 为圆心的两道弧。","Compare triangles OAP and OBP. Use the compass lengths from each round and find the common side."],
    control: ["调节第二轮两弧的共同半径","Change the second pair of arc radii"],
    reasons: [
      ["第一条弧给出 OA = OB","The first arc gives OA = OB"],
      ["后两条弧给出 AP = BP","The next arcs give AP = BP"],
      ["OP 是公共边，三组对应边分别相等，所以两个三角形全等","Add common OP and match the triangles by SSS"],
      ["在 O 处两角对应相等，故 OP 是角平分线","The matching angles at O make OP the bisector"]
    ],
    others: [
      ["随便连接 O 与角内一点都能平分", "Any interior ray from O bisects the angle", "have same : A=B := by assumption", "要说明两小角相等，第二轮的相等圆弧用来保证 AP = BP。", "The second pair of equal-radius arcs ensures AP = BP, which is needed to match the angles."]
    ],
    diagram: diagrams.compassAngle
  }),
    problem("construct-parallel-through-point", {
    title: ["过线外一点作平行线","Construct a parallel through an outside point"],
    given: ["以线外点 P 为圆心画圆，使它与直线 l 相交于 A、B。作 AB 的中垂线 m，它经过 P。再以 P 为圆心，在 m 两侧方向上截出等距点 X、Y；作 XY 的中垂线 n。","Centre a circle at P off line l and let it cut l at A and B. Construct the perpendicular bisector m of AB; it passes through P. Mark X and Y on opposite sides of P along m, equally far from P. Construct the perpendicular bisector n of XY."],
    ask: ["证明 n 经过 P，并且 n 与 l 平行。","Show that n passes through P and is parallel to l."],
    hint: ["P 是 XY 的中点。m 与 l 垂直，n 与 m 垂直；用 m 作截线就有一对 90° 的内错角。","P is the midpoint of XY. Both lines meet transversal m at right angles, giving equal alternate interior angles."],
    control: ["上下移动线外点 P","Move the outside point P"],
    reasons: [
      ["P 是 XY 的中点，因此在中垂线 n 上","P is the midpoint of XY, so it lies on n"],
      ["P 在线 n 上却在线 l 外，两线不同","P is on n and off l, so these lines differ"],
      ["两次作中垂线给出两个直角","Both perpendicular-bisector constructions give right angles"],
      ["两个内错角都是直角，所以过 P 的直线 n 平行于 l","Equal alternate right angles make n through P parallel to l"]
    ],
    others: [
      ["只要经过 P 就已经平行于 l", "Passing through P alone makes a parallel to l", "have onBase : g.onLine P₀ l := by assumption", "经过 P 的直线很多，还要利用两次作垂线所得的角度。", "Many lines pass through P. Use the angles from both perpendicular constructions."]
    ],
    diagram: diagrams.constructParallel
  }),
  ]},
];
