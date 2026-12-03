// Chapters follow mathematical dependencies. A review link revisits a specific
// concept, and every chapter stays open for a pupil exploring with a parent.
export const paths=[
  {name:['从认图到证明','From diagrams to proof'],ids:['point-line','measure','angle-motion','parallel-lines','congruence','compass-loci']},
  {name:['四边形与面积','Quadrilaterals and area'],ids:['quad-families','triangle-areas','curtain','polygon-areas','butterflies']},
  {name:['相似、圆与三角形的心','Similarity, circles and triangle centres'],ids:['sim','pyth','circle','disk','loci','medians']},
  {name:['综合与选修','Classical problems and extensions'],ids:['classics','euler','contest-geometry','elements']}
];
export const chapterFocus={
  'contest-geometry':['从地砖、围栏和三角旗入手，试试竞赛中数边、补形和找等角的方法。','Work through tile, fence and flag puzzles using edge counting, dissection and angle chasing.'],
  elements:['跟着欧几里得作垂线、平分线段，再用圆、面积和相似三角形完成几道古典证明。','Bisect a segment, raise a perpendicular and explore classical proofs about circles, areas and similarity.'],
  'point-line':['从图上认点和线，试着用一个已知条件说明结论。','Identify points and lines, then justify a conclusion from a given fact.'],
  measure:['沿边走量周长，用单位方格量面积。','Trace a boundary for perimeter and tile the inside for area.'],
  'angle-motion':['从零刻度读角，再用转动和折叠比较两个角。','Read an angle from zero, then use turns and folds to compare angles.'],
  'parallel-lines':['用一条截线找等角，也用等角反过来判断平行。','Use a transversal to find equal angles, or equal angles to prove parallelism.'],
  congruence:['先配对顶点，再判断哪些边和角已经足够确定三角形。','Pair the vertices before deciding which sides and angles determine the triangle.'],
  'compass-loci':['画好一条线后，用等距或等角说明为什么画对了。','Justify each construction with equal distances or equal angles.'],
  'quad-families':['从边、角和对角线的性质认出四边形。','Identify quadrilaterals from their sides, angles and diagonals.'],
  'triangle-areas':['从长方形出发，解释高在底边内外时为什么都能用同一个公式。','Start from a rectangle and explain why the area formula works with an inside or outside altitude.'],
  curtain:['先猜挂钩移动后面积怎样变化，再用底与高解释。','Predict what happens as the hook slides, then explain using base and height.'],
  'polygon-areas':['画一条辅助线，把四边形的面积转化成三角形的面积。','Use an auxiliary line to express a quadrilateral area using triangles.'],
  butterflies:['找出两个等积大三角形，再减去共有的一块。','Find equal large triangles and remove their common piece.'],
  sim:['辨认对应边，分别追踪长度和面积的倍数。','Match corresponding sides and track the scale factors for length and area.'],
  pyth:['用拼图推出平方关系，再用它找边长或认直角。','Use a rearrangement to explain the square relation, then find a length or recognise a right angle.'],
  circle:['用半径、弦和切线的关系说明哪些长度或角相等。','Use radii, chords and tangents to explain equal lengths and angles.'],
  disk:['用多边形从内外估计圆面积，再理解精确公式的来由。','Bound a disk with polygons and see how the exact area follows.'],
  loci:['用两点等距找外心，用到两边的垂距相等找内心。','Locate the circumcentre by vertex distances and the incentre by side distances.'],
  medians:['区分中线和高，再解释各自的三条线为什么共点。','Distinguish medians from altitudes and explain why each triple meets.'],
  classics:['自己决定要延长哪条边、连接哪两个点，或比较哪两块面积。','Choose which side to extend, which points to join, or which areas to compare.'],
  euler:['从四个主要中心继续探索旁切圆、欧拉线和九点圆。','Build on the four main centres to explore excircles, the Euler line and the nine-point circle.']
};
export const reviewLesson={
  'contest-geometry':'around-fence',elements:'construct-angle-bisector',
  'parallel-lines':'straight-angle',congruence:'alternate-interior','compass-loci':'three-sides',
  'quad-families':'hinge-sas','triangle-areas':'square-units',curtain:'height-outside','polygon-areas':'height-inside',
  butterflies:'curtain-rule',sim:'parallel-converse',pyth:'cut-and-move',circle:'rhs',disk:'height-inside',
  loci:'perpendicular-bisector',medians:'sim-midline',classics:'one-pair',euler:'medians-where'
};
