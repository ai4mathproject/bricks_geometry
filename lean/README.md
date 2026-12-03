# 平面几何教学库

游戏和原生 Lean 都使用 `import EuclidGeometry`。库的源文件是 [EuclidGeometry.lean](EuclidGeometry.lean)。四组[课程命题](Problems.lean)引用这个库，每道题都有稳定的 Lean 名称。浏览器加载的是用游戏自身的 WebAssembly 编译器编出的模块。学生作答时，运行环境只导入通用库，参考解留在题库中。

## 从 LeanEuclid 和 LeanGeo 借鉴了什么

| 设计问题 | 上游做法 | 游戏中的取舍 |
|---|---|---|
| 图上有哪些对象？ | LeanEuclid 的 System E 分开定义对象、关系和作图。位置关系可以跨定理使用。 | `Plane` 提供点所在的直线、两点确定的直线、长度、角度和“分居直线两侧”等统一操作。已知条件写成对实际点、线的陈述。比如内错角要检查截线的两个交点以及异侧条件。 |
| 图形与度量怎样衔接？ | System E 分列图形推理、度量推理、两者之间的转换以及叠合。 | 用 `Rules`、`StraightMetric`、`SimilarityRules` 等接口表达通用课堂定理；`Measure` 处理等高三角形合并、面积相加、约去公共面积等运算。学生选择图形和依据，Lean 检查两者之间的连接。 |
| 全等关系应该记住什么？ | LeanGeo 将全等写成六个有序顶点之间的几何关系，按对应位置比较三边和三角。它的三角形模块再给出 SAS、SSS 等定理。 | `Congruent g ⟨A,B,C⟩ ⟨D,E,F⟩` 明确 A 与 D、B 与 E、C 与 F 对应。判定、提取对应边角、调换两组三角形、同时重排顶点都是库操作。选择同一图形配给自身的不同顶点也有意义，例如证明等腰三角形底角相等。 |
| 如何组织后续命题？ | LeanGeo 的定义层供基础、度量、三角形、圆和四边形专题共享。例如它把外心条件写成三条距离的关系。 | `Circle`、`OnCircle`、`IsMidpoint`、`Bisects`、`Circumcentre`、`Parallelogram`、`Trapezium` 等是公共词汇。外心题、垂心题都能调用同一条中垂线轨迹定理。 |

[System E 理论入口](https://github.com/loganrjmurphy/LeanEuclid/blob/master/SystemE/Theory.lean) · [推理分类](https://github.com/loganrjmurphy/LeanEuclid/blob/master/SystemE/Theory/Inferences.lean) · [点、线、圆与交点的作图分类](https://github.com/loganrjmurphy/LeanEuclid/blob/master/SystemE/Theory/Constructions.lean) · [LeanGeo 公共几何定义](https://github.com/project-numina/LeanGeo/blob/master/LeanGeo/Abbre.lean) · [三角形定理及 SAS 的证明](https://github.com/project-numina/LeanGeo/blob/master/LeanGeo/Theorem/Triangle/Basic.lean) · [LeanGeo 定理目录](https://github.com/project-numina/LeanGeo/blob/master/LeanGeo/Theorem.lean)

## 公共规则和已证结果

库采用综合几何接口。通用规则的前提、几何对象和适用条件写在 Lean 类型里。例如 `Rules.sas` 接收两对边和它们的夹角，`Rules.alternate` 接收两个不同的交点和截线两侧的点。三点的顺序用 `Triangle` 记录；`Proper` 单独表达不共线，角边角、角角边和三角形内角和等规则会检查这个前提。长度、角和面积使用独立类型；具体题需要 8 cm 或 60° 时才通过单位嵌入写入精确的有理数读数。

以下是可在源码中追踪的推导：

- `Rules.aas` 用第三角相等把角角边化为角边角。全等的 `rotate`、`reverse` 和 `symm` 解释不同的顶点写法为什么可以表示相同的对应关系。
- `Rules.bisectorLocus` 从镜面对称、SSS 和相邻等角得出中垂线轨迹。`Rules.twoBisectors` 与 `Rules.thirdBisector` 用同一个轨迹解释外心的第三条中垂线。`Rules.angleLocus` 以两个垂足构造直角三角形，用 AAS 和 RHS 分别证明两个方向。
- `Rules.sameBaseOnRail` 把两条平行线间的垂距相等代入三角形面积关系。挂钩越过底边端点时，垂距仍取到底边所在直线。梯形“蝴蝶”题也使用这条推理。
- `Measure.addTriangles`、`trapeziumByDiagonal` 和 `rhombusByDiagonals` 从面积可加性以及底、高、对角线的关系推出公式。其代数恒等式可用于交换环上的相应量。
- `AffineChart` 用中点和三等分点的加法关系证明三个顶点产生同一个重心，再用两线交点的唯一性识别图中的交点。`AngleScale.twiceInscribed` 使用等腰底角、角加法和三角形内角和证明直径所对圆周角的两倍是平角。
- `Bounds.squeeze` 在有序量上证明夹逼结论。圆面积题明列内外接多边形逼近共同值的极限条件；有限次拖动图形只展示面积界。

本库独立实现教学中使用的接口和推导，运行时没有加载两个上游项目或它们的自动证明器。Lean 核验的是在声明的通用几何规律与图中条件下结论成立。比如 SAS 是 `Rules` 的字段；本库没有从一套更小的欧氏公理重新证明 SAS，也没有给出到上游模型的形式等价证明。面积计算题有的从切出的图块面积关系开始，具体计算用整数或有理数。

## 一道题怎样使用这个库

“一组对边平行且相等”给出凸四边形 ABCD，以及 AB ∥ DC、AB 和 DC 均长 8。学生可以沿 AC 比较 △ABC 和 △CDA；也能沿 BD 比较 △BCD 和 △DAB。两条路线提交给 Lean 的点、角与全等命题不同。选错对应点时，可以看到相应的边或夹角缺了哪类依据。顶点字母和画板坐标只用于选择、显示与高亮。

在工程根目录运行 `lake build` 可编译通用库和全部具名命题。`npm run build` 将通用库编入浏览器运行包；`npm run test:wasm` 会核验游戏中的参考解、不同的自由证法、错误选择和原生积木操作。

## 新关卡如何接入

先检查公共库能否陈述题目。可反复引用的关系或推导放在通用库中；本题有哪些点、哪两条线平行、量到了多少，写进具名练习定理的前提。题库的 `--! brick` 将可独立检查的步骤与双语讲解配对。在画板中登记可选的图形，图形清单描述能选择什么；选定的顶点、依据与对应顺序共同生成 Lean 证明。是否成立由内核决定。

## 从题图到 Lean 证明

两章拓展题使用相同的积木和内核。竞赛题的地砖外沿由格子坐标计算，角珠按实际重数计入。《几何原本》的同弧圆周角通过同一段弧的度数联系两个顶点。相交弦与角平分线的乘积关系使用一般数域上的长度和面积度量，适用于不可公度的长度。参考解写在 `Problems/Contests.lean` 和 `Problems/Elements.lean` 中。

113 道题都有各自的对象表。一个条目同时记录双语名称、题图上的可点击位置，以及它代表的 Lean 项。选线段可以得到长度、底、半径等不同用途；哪一种用途成立，由随后选用的定理及其前提决定。图形移动时，点击位置跟着当前图形更新。

学生先选对象，再选规则。例如选梯形、两底与高，可以用对角线割补求面积；选圆盘以及内、外接图形，可以用面积的单调性给出上下界。在计算步骤中，学生可以保留算式、填入数值，或指定允许使用的已知等式。确定这些参数后，工作台提交一段具体的 Lean 源码。库定理接受的是这些参数，并由 Lean 核验前提。参考题解不参与通关比较。

[逐题的度量与割补设置](../geometry/board/measure-lessons.js) · [作图、圆和三角形中心设置](../geometry/board/construction-lessons.js) · [点线与全等设置](../geometry/board/triangle-boards.js) · [独立于运行程序的通关与错例测试](../test/board-routes.mjs)
