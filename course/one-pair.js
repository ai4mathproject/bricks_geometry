import {problem} from './problems.js';
import * as fig from './areas-figures.js';

export const onePair = problem("one-pair", {
    title: ["一组对边平行且相等","One pair does the work"],
    given: ["ABCD 是凸四边形。AB 与 DC 平行，AB 和 DC 的长度都是 8。图中连接了 A 和 C。","ABCD is a convex quadrilateral. AB is parallel to DC. Both sides have length 8. The diagonal AC is drawn."],
    ask: ["怎样证明另一组对边 BC 和 AD 也平行？这样就能说明 ABCD 是平行四边形。","Why must BC also be parallel to AD, making ABCD a parallelogram?"],
    lesson: ["一条对角线把四边形分成两个三角形。先决定哪些顶点互相对应，再沿两条已知边找它们的夹角。写全等式时，对应点要写在相同的位置。", "A diagonal splits the quadrilateral into triangles. Decide which vertices match, then trace the two sides to find their included angle. Write matching vertices in matching positions."],
    hint: ["两条对角线都值得试。选定一条当公共边，两条平行边能给出哪一对相等的夹角？", "Try either diagonal as a shared side. Which pair of equal included angles can you find using the parallel sides?"],
    proofRevision: 2,
    reasons: [
      ["BA 和 DC 都长 8，所以 BA＝DC。","BA and DC both measure 8, so their lengths are equal."],
      ["AC 是公共边，所以 AC＝CA。","AC is shared, so AC and CA have equal lengths."],
      ["AB∥DC，沿 AC 找到一对相等的内错角 ∠BAC 和 ∠DCA。","Since AB is parallel to DC, alternate angles BAC and DCA along AC are equal."],
      ["两边和夹角分别相等，用边角边得到 △BAC≅△DCA。","Two sides and their included angle match, so SAS gives triangle BAC congruent to triangle DCA."],
      ["全等三角形的对应角相等，所以 ∠BCA＝∠DAC。","The matching angles BCA and DAC in those congruent triangles are equal."],
      ["这对内错角相等，所以 BC∥AD。两组对边分别平行。","These equal alternate angles give BC parallel to AD. Both pairs of opposite sides are parallel."]
    ],
    studioReasons: [
      ["AB∥DC 已知，只需证明 BC∥AD。","AB is parallel to DC. It remains to prove BC parallel to AD."],
      ["要证 BC∥AD，只需证内错角 ∠BCA＝∠DAC。","To prove BC parallel to AD, show that alternate angles BCA and DAC are equal."],
      ["要证这对角相等，可以证明 △BAC≅△DCA。","For these corresponding angles to match, it suffices to prove triangles BAC and DCA congruent."],
      ["用边角边，把全等拆成两边和夹角三个小目标。","Use SAS: check the first side, the included angle and the second side."],
      ["BA 和 DC 都长 8，第一对边相等。","BA and DC both measure 8, so the first pair of sides matches."],
      ["AB∥DC，内错角 ∠BAC 和 ∠DCA 相等。","AB is parallel to DC, giving equal alternate angles BAC and DCA."],
      ["AC 和 CA 是同一条线段，第二对边相等。","AC and CA name the same segment, so the second pair of sides matches."]
    ],
    others: [
      ["从 AB∥DC 直接得到 BC∥AD。","Use AB parallel to DC directly for BC parallel to AD.","have otherPair : g.parallel (g.line B C) (g.line A D) := firstParallel","已知平行的是 AB 和 DC。请在 AC 两侧找出能帮助比较 BC 和 AD 的角。","The given parallel sides are AB and DC. Look for angles on either side of AC that can tell you about BC and AD."]
    ],
    diagram: fig.quadrilateral("pair")
  });
