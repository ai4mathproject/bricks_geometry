// Each chapter opens with a short explanation and a worked example, in both editions.
export const lessons = {
  'contest-geometry':[
    ['拿到一张陌生的图，先找题目给出的量，再想该数边、求面积，还是比较角。可以在图上点选要用的边、角和区域。','Start by locating the quantities given in the drawing. Decide whether you need a boundary, an area or an angle, then pick the relevant parts.'],
    ['把两张方纸贴成一个长方形，共有的那条边在内部。算面积时可以把两张纸相加，算外沿时要去掉贴在一起的两条边。','Place two square sheets edge to edge. Their areas add, but the joined edges are inside. To find the outer boundary, remove both copies of the seam.']],
  elements:[
    ['古希腊数学家欧几里得把许多作图和证明整理成《几何原本》。遇到作图题，除了画出点和线，还要说明所作的图为什么满足要求。','Euclid collected constructions and proofs in the Elements. For a construction, draw the points and lines and then explain why the drawing has the required property.'],
    ['证明对任意合乎条件的图都要成立。可以借助图形寻找等角、等边和等积，再把观察写成每一步都有依据的推理。','A proof must work for every figure meeting its conditions. Look for equal angles, lengths or areas and turn each observation into a justified step.']],
  'point-line':[
    ['用铅笔点一下，在旁边写上 A，就标出了点 A 的位置。沿直尺的边画一条线，想象它向两端无限延长，就得到一条直线。A 和 B 之间的部分叫线段 AB。从 A 出发，经过 B 向前无限延伸，就得到射线 AB。','Make a pencil dot and call its position A. A mathematical point marks a position. Imagine the edge of a ruler continuing forever both ways: that is a line. The part between A and B is a segment. A ray AB starts at A and continues through B.'],
    ['有些事实是我们的出发点。例如，经过两个不同的点恰好有一条直线。用公设能推出新事实：如果两条不同的直线相遇两次，两个交点就确定了两条直线，这与公设矛盾。','A postulate is a starting rule. Exactly one line passes through two different points. If two different lines met twice, both would be the line determined by those two points. That contradiction tells us why they can meet only once.']],
  measure:[
    ['量长度是数单位间隔；周长是沿边界走一圈的距离；面积是铺满内部需要的单位正方形数。用 cm 表示长度，用 cm² 表示面积。','Length counts unit intervals. Perimeter measures a trip around the boundary. Area counts the unit squares that cover the inside. Use cm for length and cm² for area.'],
    ['4 cm × 3 cm 的长方形有 3 排，每排 4 格，面积是 12 cm²。沿边走是 4 + 3 + 4 + 3 = 14 cm。换个形状，周长一样也可能围出不同面积。','A 4 cm by 3 cm rectangle holds three rows of four tiles, so its area is 12 cm². Its boundary measures 4 + 3 + 4 + 3 = 14 cm. Another shape can have the same boundary length and cover a different area.']],
  'angle-motion':[
    ['角描述从一条射线转到另一条射线的开口。写作 ∠ABC 时，中间的 B 是顶点。直角是四分之一圈（90°），平角是半圈（180°）。比较角时，让顶点和一条边先重合。','An angle measures a turn between two rays. In ∠ABC the middle letter B is the vertex. A right angle is a quarter turn (90°). A straight angle is a half turn (180°). Match the vertices and one arm to compare two angles.'],
    ['平移、旋转、翻面都保持长度和角度。一个 60° 角沿角平分线折叠，两半会重合，所以各为 30°。把边画长，并不会改变转过的角度。','Sliding, turning and reflecting preserve lengths and angles. Fold a 60° angle along its bisector: the two parts coincide and each measures 30°. Extending an arm does not change the amount of turn.']],
  'parallel-lines':[
    ['同一平面内，两条不同的直线向两端延长都不相交，就叫平行。欧氏平面有一条重要规则：过线外一点，恰有一条直线与原线平行。垂线与原线成直角；交点是垂足。','Two different lines in a plane are parallel if they never meet, however far you extend them. In the Euclidean plane, exactly one parallel passes through a point off a line. A perpendicular meets a line at a right angle; the meeting point is its foot.'],
    ['第三条直线截过两条平行线时，像字母 Z 的两端形成相等的内错角。相同位置的同位角也相等。反过来，找出相等的内错角，就可以证明两线平行。','When a transversal cuts parallel lines, the angles at the two bends of a Z are equal alternate interior angles. Corresponding angles in matching positions are equal too. The converse lets you prove parallelism by showing a pair of alternate interior angles is equal.']],
  congruence:[
    ['两个三角形能完全叠合，就叫全等，对应边与对应角都相等。先认准对应顶点。边边边看三对边，边角边看两边及其夹角，角边角看两角及夹边。','Congruent triangles fit exactly after a slide, turn or flip. Matching sides and angles are equal. First match the vertices. SSS uses three sides, SAS uses two sides and the angle between them, and ASA uses two angles and their included side.'],
    ['已知两个角，第三角由 180° 算出，因此两角加一条对应边也够。三个角都相同仍可一大一小。对直角三角形，还有“斜边和一条直角边”判定。','Two angles determine the third by the 180° sum, so two angles and a matching side also work. Three equal angles alone allow a larger copy. Right triangles also have a special test using the hypotenuse and one leg (RHS).']],
  'compass-loci':[
    ['直尺用来连线，圆规用来保留一个长度。以 A 为圆心、AB 为半径画出的圆上，每一点到 A 都与 AB 一样远。两圆交点同时满足两个长度条件。','A straightedge joins points. A compass carries a length. Every point on the circle with centre A and radius AB is exactly AB from A. An intersection of two circles satisfies both distance conditions.'],
    ['轨迹题问“哪些位置恰好满足条件”。要做两个方向。例如，从线段中点作垂线，线上的点到两端等距；反过来，一个到两端等距的点也一定在线上。后面找圆心会用到它。','A locus describes exactly which positions meet a condition. Check both directions. Points on a segment’s perpendicular bisector are equidistant from the ends; every point equidistant from the ends lies on it. This helps locate circle centres.']],
  'quad-families':[
    ['沿边走一圈遇到四个顶点，就是四边形。两组对边分别平行的是平行四边形；有四个直角的是长方形；四边等长的是菱形。正方形同时符合后两个定义。','A quadrilateral has four sides. A parallelogram has both pairs of opposite sides parallel. A rectangle has four right angles. A rhombus has four equal sides. A square meets both of the last two definitions.'],
    ['对角线连接不相邻的顶点。沿平行四边形的一条对角线剪开，可以用内错角和公共边证明两块三角形全等，再得到对边相等。','A diagonal joins opposite vertices. Cut a parallelogram along one diagonal. Alternate interior angles and the shared side prove the triangles congruent. Their matching sides then give equal opposite sides.']],
  'triangle-areas':[
    ['割补有两条规则：平移、旋转或翻面保持面积；不重叠的几块正好拼满整体，面积就能相加。长方形的一条对角线把它分成可叠合的两块，每块占一半。','Two rules govern dissection. Rigid motions preserve area. Pieces covering the whole without overlapping interiors have areas that add. A rectangle’s diagonal makes two triangles that fit exactly, each with half its area.'],
    ['任取三角形的一边作底。从对面顶点向底边所在直线作垂线，垂线段的长度是高。垂足在内部时，把两块直角三角形相加；在外部时，从大的直角三角形减掉小的。两种都得到底 × 高 ÷ 2。','Choose a side as base. Drop a perpendicular from the opposite vertex to the line of the base. Its length is the height. For an inside foot add two right triangles; for an outside foot subtract the smaller from the larger. Both give base × height ÷ 2.']],
  curtain:[
    ['把底边想成窗台，把对面顶点想成窗帘挂钩。挂钩沿一条平行于窗台的轨道滑动，垂直距离一直不变。底边也没动，所以三角形的面积不变。','Imagine the base is a windowsill and the opposite vertex a curtain hook. Slide the hook on a rail parallel to the sill. Its perpendicular distance stays fixed. The base stays fixed too, so the area stays the same.'],
    ['底是 8、高是 3 时，顶点滑到窗台左边或右边，面积仍是 12。取消平行轨道，把顶点抬高到 4，面积就变成 16。要比较两个图，先指出共同的底和相等的高。','With base 8 and height 3, sliding beyond either end still gives area 12. Raise the hook to height 4 and the area becomes 16. When comparing two diagrams, identify the common base and explain why the heights agree.']],
  'polygon-areas':[
    ['平行四边形的对边间距就是高。用对角线拆成两个底和高分别相等的三角形，合起来是底 × 高。梯形的两条平行边都可以当底，间距是共同的高。','The height of a parallelogram is the perpendicular distance between its parallel sides. A diagonal makes two triangles with equal bases and heights; their total is base × height. The parallel sides of a trapezium supply two bases with one common height.'],
    ['给梯形画对角线，一块的底是上底，另一块的底是下底，两面积相加得（上底＋下底）× 高 ÷ 2。菱形的对角线垂直，用一条作公共底可得两对角线乘积的一半。','Split a trapezium with a diagonal and add its triangle areas: (sum of parallel sides) × height ÷ 2. A rhombus has perpendicular diagonals. Taking one as the common base makes its area half their product.']],
  butterflies:[
    ['遇到重叠的三角形，先给相同的部分涂同一种颜色。若两个大三角形等积，减掉它们共有的一块，剩下的两块依然等积。','Colour the shared region of overlapping triangles. If the two large triangles have equal areas, subtracting the same shared piece leaves equal areas.'],
    ['在梯形的两条对角线交出的“蝴蝶图”里，先沿平行轨道找到一对等积大三角形，再指出要一起减掉哪块。不同底或不同高时，单看图形很容易猜错。','For butterfly-shaped pieces around the intersection of a trapezium’s diagonals, first find equal large triangles using the parallel rails. Then identify their common piece. The shape alone can be misleading when bases or heights differ.']],
  sim:[
    ['相似图形可以整体放大、缩小后重合。对应角相等，对应长度乘同一个比例。两个对应角相等就足以判两个三角形相似，因为第三角也由内角和决定，形状已固定。','Similar figures fit after resizing and moving. Corresponding angles match, and corresponding lengths share a scale factor. Two matching pairs of angles fix a triangle’s shape (AA); the third angle is fixed by the angle sum.'],
    ['长和高都变成原来的 3 倍，三角形的面积就变成 3 × 3 = 9 倍。连接两边中点，得到一个以共同顶点为中心、比例为一半的小三角形。','If base and height both triple, area scales by 3 × 3 = 9. Joining the midpoints of two sides produces a smaller triangle at half scale about their common vertex.']],
  pyth:[
    ['直角三角形中，直角对面的最长边叫斜边。勾股定理说，两条直角边上正方形的面积之和等于斜边上正方形的面积。','In a right triangle the side opposite the right angle is the hypotenuse. Pythagoras’ theorem says that the areas of the squares on the legs add to the area of the square on the hypotenuse.'],
    ['把四个相同的直角三角形放进同一个大正方形。换个拼法，四块仍占同样面积，所以两次留下的空白等积。3、4、5 是一个例子，因为 9 + 16 = 25。逆定理允许用三边来检验直角。','Arrange the same four right triangles inside the same large square in two ways. Their total area stays fixed, so the uncovered areas match. For example, 9 + 16 = 25 for sides 3, 4, 5. The converse lets you recognise a right angle from the side lengths.']],
  circle:[
    ['一个点绕着圆心走，与圆心的距离始终等于半径，就画出了圆周。弦连接圆周上两点；经过圆心的弦叫直径。切线只在一点接触圆，并且垂直于接触点的半径。','A point at fixed distance from a centre traces a circle. A chord joins two points on it. A chord through the centre is a diameter. A tangent touches at one point and is perpendicular to the radius there.'],
    ['所有圆相似。把一个圆放大时，圆周长和直径乘同一个倍数，它们的比值叫 π。因此圆周长等于 π × 直径，也等于 2π × 半径。','All circles are similar. Scaling multiplies circumference and diameter by the same factor. Their common ratio is π, so circumference is π × diameter, or 2π × radius.']],
  disk:[
    ['圆周是边界，圆面积是边界里面的大小。把圆盘等分成越来越细的扇形，交错排成近似长方形：底接近半个圆周，高接近半径。有限次剪开时，边缘仍有弧。','Circumference measures the boundary; area measures the disk inside. Alternate equal sectors to make an approximate rectangle. The base approaches half the circumference and the height approaches the radius. Any finite arrangement still has curved edges.'],
    ['精确公式要用一个极限事实：内接和外切正多边形的面积可以从两侧任意逼近圆盘面积。把多边形分成等高三角形并取极限，得到半径 × 半周长 = πr²。','For an exact result we use a limiting fact: inscribed and circumscribed regular polygons can bound the disk’s area arbitrarily closely. Split the polygons into triangles and take the limit to obtain radius × half the circumference = πr².']],
  loci:[
    ['找离三个顶点同样远的点，就找两条边的垂直平分线交点 O。由 OA = OB、OB = OC 推出 OA = OC，所以第三条垂直平分线也过 O。这是外心。','To find a point equidistant from the three vertices, intersect two perpendicular bisectors at O. OA = OB and OB = OC imply OA = OC, so the third perpendicular bisector passes through O. This is the circumcentre.'],
    ['找离三边同样远的内点要量垂直距离。在两个内角平分线的交点 I，三段垂距相等，第三条角平分线也必经过它。以这段距离为半径的圆恰好与三边相切。','For a point equally far from all sides, use perpendicular distances. At the intersection I of two internal angle bisectors, all three distances agree. The third bisector therefore passes through I. The circle with this radius touches all three sides.']],
  medians:[
    ['中线从顶点连到对边中点。三条中线交在重心 G，从顶点到 G 是从 G 到中点的两倍。高从顶点垂直到对边所在直线。三条高所在的直线交在垂心 H。','A median joins a vertex to the opposite midpoint. The medians meet at the centroid G; the vertex-to-G part is twice the remaining part. An altitude goes from a vertex perpendicular to the opposite side line. The altitude lines meet at the orthocentre H.'],
    ['解释垂心的一种方法是过每个顶点作对边的平行线，围成更大的三角形。原三角形的顶点成为新三边的中点，原来的三条高就是新三边的垂直平分线，所以会共点。','For one explanation of the orthocentre, draw through each vertex a parallel to the opposite side. They form a larger triangle. The old vertices are its side midpoints, so the old altitudes are its perpendicular bisectors and meet at one point.']],
  euler:[
    ['旁心是一个内角平分线与另两个外角平分线的交点。旁切圆与一边及另外两边的延长线相切。三个顶点各对应一个旁心。','An excentre is where one internal bisector meets the two other external bisectors. The excircle touches one side and the extensions of the other two. There is one excentre opposite each vertex.'],
    ['欧拉线联系外心、重心和垂心。九点圆经过三个边中点、三个垂足和三个“顶点到垂心”的线段中点。等边三角形中几个中心重合，作图时留意这种特殊情况。','The Euler line relates the circumcentre, centroid and orthocentre. The nine-point circle includes three side midpoints, three altitude feet and three vertex-to-orthocentre midpoints. In an equilateral triangle the centres coincide.']],
  classics:[
    ['古典证明中常出现一条原图没有的线。延长一条边能露出外角；连接中点能露出一组平行线；添一条对角线能把面积问题变成两块三角形的比较。','A useful line may be missing from a classical proof. Extend a side to reveal an exterior angle, join midpoints to find a parallel, or draw a diagonal to turn an area puzzle into a comparison of triangles.'],
    ['先说出目标，再找能推出它的事实。两个量分别加上同一块后相等，可以消去公共部分。两条线都平行于同一条线时，若它们相异，就彼此平行。','Name the goal and look for facts that imply it. Equal totals allow a common piece to be cancelled. Two distinct lines parallel to a third line in the same plane are parallel to one another.']]
};
