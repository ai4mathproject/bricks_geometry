import EuclidGeometry

open Geometry Geometry.Measure

namespace Geometry.Exercises

--! level one-pair
theorem onePair {Point Line Length Angle : Type}
    (g : Geometry.Plane Point Line Length Angle) (rules : Geometry.Rules g)
    (A B C D : Point) (convex : Geometry.StrictlyConvex g A B C D)
    (firstParallel : g.parallel (g.line A B) (g.line D C))
    (abEight : g.length A B = g.unit 8) (dcEight : g.length D C = g.unit 8) :
    Parallelogram g A B C D := by
  --! brick
  have side : g.length B A = g.length D C :=
    (rules.lengthReverse B A).trans (abEight.trans dcEight.symm)
  --! brick
  have shared : g.length A C = g.length C A := rules.lengthReverse A C
  --! brick
  have included : g.angle B A C = g.angle D C A :=
    (rules.alternate convex.acDistinct convex.acrossAC).mp (by
      rw [rules.lineReverse C D]
      exact firstParallel)
  --! brick
  have matched : Geometry.Congruent g ⟨B,A,C⟩ ⟨D,C,A⟩ :=
    rules.sas side included shared
  --! brick
  have otherAngles : g.angle B C A = g.angle D A C := matched.lastAngle
  --! brick
  refine ⟨convex,firstParallel, ?_⟩
  rw [rules.lineReverse B C]
  exact (rules.alternate convex.acDistinct.symm (by
    rw [rules.lineReverse C A]
    exact convex.acrossAC)).mpr otherAngles

--! studio one-pair
theorem onePairBackward {Point Line Length Angle : Type}
    (g : Geometry.Plane Point Line Length Angle) (rules : Geometry.Rules g)
    (A B C D : Point) (convex : Geometry.StrictlyConvex g A B C D)
    (firstParallel : g.parallel (g.line A B) (g.line D C))
    (abEight : g.length A B = g.unit 8) (dcEight : g.length D C = g.unit 8) :
    Parallelogram g A B C D := by
  --! brick
  refine ⟨convex,firstParallel, ?_⟩
  --! brick
  apply (rules.otherAlternate convex.acDistinct convex.acrossAC).mpr
  --! brick
  apply Geometry.Congruent.lastAngle (g := g) (t := ⟨B,A,C⟩) (u := ⟨D,C,A⟩)
  --! brick
  apply rules.sas
  --! brick
  exact (rules.lengthReverse B A).trans (abEight.trans dcEight.symm)
  --! brick
  apply (rules.alternate convex.acDistinct convex.acrossAC).mp
  rw [rules.lineReverse C D]
  exact firstParallel
  --! brick
  exact rules.lengthReverse A C

--! level opposite-pairs
theorem oppositePairs {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D : P) (q : StrictlyConvex g A B C D)
    (ab : g.parallel (g.line A B) (g.line D C)) (bc : g.parallel (g.line B C) (g.line A D)) :
    g.length A B = g.length C D ∧ g.length B C = g.length A D := by
  --! brick
  have matched := rules.parallelogramDiagonal q ab bc
  --! brick
  exact ⟨(rules.lengthReverse A B).trans (matched.thirdSide.trans (rules.lengthReverse D C)), (rules.lengthReverse B C).trans matched.secondSide⟩

--! level square-family
theorem squareFamily {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D : P) (p : Parallelogram g A B C D)
    (corner : g.angle D A B = g.degrees 90) (ab : g.length A B = g.unit 5) (bc : g.length B C = g.unit 5) :
    Square g A B C D ∧ g.length C D=g.unit 5 ∧ g.length D A=g.unit 5 := by
  --! brick
  have rect := rules.rectangleOfRight p corner
  --! brick
  have congruent := rules.parallelogramDiagonal p.1 p.2.1 p.2.2
  have cd : g.length C D=g.unit 5 := (rules.lengthReverse C D).trans (congruent.thirdSide.symm.trans ((rules.lengthReverse B A).trans ab))
  have da : g.length D A=g.unit 5 := (rules.lengthReverse D A).trans (congruent.secondSide.symm.trans ((rules.lengthReverse C B).trans bc))
  exact ⟨⟨rect,⟨p.1,ab.trans bc.symm,bc.trans cd.symm,cd.trans da.symm⟩⟩, cd,da⟩

--! level one-parallel-pair
theorem oneParallelPair {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D : P) (q : StrictlyConvex g A B C D)
    (firstPair : g.parallel (g.line A B) (g.line D C)) (left : g.angle D A B = g.degrees 70) (right : g.angle A B C = g.degrees 90) :
    Trapezium g A B C D := by
  --! brick
  have total := fun h => rules.parallelSupplement q h 70 90 left right
  --! brick
  exact ⟨q,firstPair,fun h => (by grind : ¬ ((70 : Rat)+90=180)) (total h)⟩

--! level rhombus-perpendicular
theorem rhombusPerpendicular {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D : P) (rhombus : Rhombus g A B C D) : g.line B D=g.bisector A C := by
  --! brick
  have throughB := (rules.bisectorLocus rhombus.acDistinct).mpr ((rules.lengthReverse B A).trans rhombus.firstEq)
  --! brick
  have throughD := (rules.bisectorLocus rhombus.acDistinct).mpr (rhombus.thirdEq.symm.trans (rules.lengthReverse C D))
  --! brick
  have ends := rules.endpoints rhombus.bdDistinct
  exact rules.uniqueLine rhombus.bdDistinct ends.1 throughB ends.2 throughD

--! level unit-square
theorem unitSquare (row area : Nat) (tiles : row = 3) (rows : area = UnitSquareCount row 3) : area = 9 := by
  --! brick
  have byRows : area = UnitSquareCount 3 3 := by rw [rows,tiles]
  --! brick
  exact byRows.trans (by decide)

--! level rectangle-rows
theorem rectangleRows (w h area : Nat) (count : area = h * w) : area = RectArea w h ∧ (5 : Nat) * 3 = 15 := by
  --! brick
  have formula : area = w * h := count.trans (Nat.mul_comm h w)
  --! brick
  exact ⟨formula, by decide⟩

--! level cut-and-move
theorem cutAndMove (p q total : Rat) (moveP : p = 3) (moveQ : q = 5) (join : Decomposes total p q) : total = 8 := by
  --! brick
  have sumPieces : total = 3+5 := by rw [join,moveP,moveQ]
  --! brick
  exact sumPieces.trans (by grind)

--! level half-a-rectangle
theorem halfARectangle {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D : P) (q : StrictlyConvex g A B C D)
    (first : g.parallel (g.line A B) (g.line D C)) (second : g.parallel (g.line B C) (g.line A D)) (b h u v : Rat)
    (left : g.area ⟨A,C,B⟩ = g.areaUnit u) (right : g.area ⟨C,A,D⟩ = g.areaUnit v)
    (diagonal : u+v = RectArea b h) : TriangleArea u b h := by
  --! brick
  have congruent := rules.parallelogramDiagonal q first second
  have equal := rules.equalAreaUnits (left.symm.trans ((rules.areaOfCongruent congruent).trans right))
  --! brick
  exact Measure.halves equal diagonal

--! level height-inside
theorem heightInside (u v h area left right : Rat) (pieces : Decomposes area left right) (small₁ : TriangleArea left u h) (small₂ : TriangleArea right v h) : TriangleArea area (u+v) h := by
  --! brick
  rw [pieces]
  --! brick
  exact addTriangles small₁ small₂

--! level height-outside
theorem heightOutside (b x h area extra : Rat) (whole : 2 * (area + extra) = (b + x) * h) (extraRight : TriangleArea extra x h) : TriangleArea area b h := by
  --! brick
  have expanded : 2*area + 2*extra = b*h + x*h := by grind
  --! brick
  exact removeTriangle expanded extraRight

--! level curtain-rule
theorem curtainRule {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C X : P) (rail : L) (ab : A≠B) (track : g.parallel (g.line A B) rail)
    (cOn : g.onLine C rail) (xOn : g.onLine X rail) : g.area ⟨A,B,C⟩=g.area ⟨A,B,X⟩ := by
  --! brick
  have heights := rules.railHeight track cOn xOn
  --! brick
  have same := congrArg (g.triangleMeasure (g.length A B)) heights
  --! brick
  exact (rules.areaByBase C ab).trans (same.trans (rules.areaByBase X ab).symm)

--! level curtain-outside
theorem curtainOutside {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C : P) (ab : A≠B) (floor : g.length A B=g.unit 6)
    (rail : g.lineDistance C (g.line A B)=g.unit 4) : g.area ⟨A,B,C⟩=g.areaUnit 12 := by
  --! brick
  have sizes : g.area ⟨A,B,C⟩ = g.triangleMeasure (g.unit 6) (g.unit 4) := by rw [rules.areaByBase C ab,floor,rail]
  --! brick
  exact sizes.trans ((rules.areaUnits 6 4).trans (congrArg g.areaUnit (by grind)))

--! level curtain-compare
theorem curtainCompare {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C X : P) (rail : L) (ab : A≠B) (track : g.parallel (g.line A B) rail)
    (cOn : g.onLine C rail) (xOn : g.onLine X rail) (known : g.area ⟨A,B,X⟩=g.areaUnit 12) : g.area ⟨A,B,C⟩=g.areaUnit 12 := by
  --! brick
  have panels := rules.sameBaseOnRail ab track cOn xOn
  --! brick
  exact panels.trans known

--! level height-or-side
theorem heightOrSide (height slant area : Rat) (perpendicular : height = 4) (longer : 4 < slant) (formula : TriangleArea area 6 height) : area = 12 ∧ height < slant := by
  --! brick
  have distinct : height < slant := perpendicular ▸ longer
  --! brick
  exact ⟨by unfold TriangleArea at formula; grind, distinct⟩

--! level slide-a-piece
theorem slideAPiece (before after fixed piece moved : Rat) (cut : Decomposes before fixed piece) (paste : Decomposes after fixed moved) (rigid : moved = piece) (rectangle : after = RectArea 7 3) : before = 21 := by
  --! brick
  have same : before = after := by rw [cut,paste,rigid]
  --! brick
  exact same.trans (rectangle.trans (by grind))

--! level parallelogram-any
theorem parallelogramAny (b h whole top bottom : Rat) (cut : Decomposes whole top bottom) (upper : TriangleArea top b h) (lower : TriangleArea bottom b h) : whole = b*h := by
  --! brick
  have same : top = bottom := sameBaseHeight upper lower
  --! brick
  exact joinHalves cut same upper

--! level trapezium-general
theorem trapeziumGeneral (a b h whole top bottom : Rat) (cut : Decomposes whole top bottom) (upper : TriangleArea top a h) (lower : TriangleArea bottom b h) : TrapeziumArea whole a b h := by
  --! brick
  rw [cut]
  --! brick
  exact addTriangles upper lower

--! level trapezium-garden
theorem trapeziumGarden (a b h area p q : Rat) (shortBase : a=4) (longBase : b=8) (height : h=3)
    (cut : Decomposes area p q) (left : TriangleArea p a h) (right : TriangleArea q b h) : area=18 := by
  --! brick
  have twice : 2*area = (4+8)*3 := by simpa only [shortBase,longBase,height,TrapeziumArea] using trapeziumByDiagonal cut left right
  --! brick
  exact doubledEq (twice.trans (by grind))

--! level rhombus-general
theorem rhombusGeneral (d₁ d₂ u v whole p q : Rat) (height : u+v = d₂) (cut : Decomposes whole p q) (top : TriangleArea p d₁ u) (bottom : TriangleArea q d₁ v) : DiagonalArea whole d₁ d₂ := by
  --! brick
  have both : 2*whole = d₁*(u+v) := by unfold Decomposes at cut; unfold TriangleArea at top bottom; grind
  --! brick
  exact both.trans (congrArg (fun h => d₁*h) height)

--! level rhombus-inverse
theorem rhombusInverse (area short x p q u v : Rat) (size : area=42) (bd : short=7) (height : u+v=short)
    (cut : Decomposes area p q) (top : TriangleArea p x u) (bottom : TriangleArea q x v) : x=12 := by
  --! brick
  have product : 2*(42:Rat)=x*7 := by simpa only [size,bd,DiagonalArea] using rhombusByDiagonals cut top bottom height
  --! brick
  exact cancelFactor (by decide : (7:Rat) ≠ 0) (product.symm.trans (by grind))

--! level diagonals-counterexample
theorem diagonalsCounterexample (area diag₁ diag₂ : Nat) (rectangle : area = RectArea 4 3) (first : diag₁ = 5) (second : diag₂ = 5) : 2*area ≠ diag₁*diag₂ := by
  --! brick
  rw [rectangle,first,second]
  --! brick
  decide

--! level butterfly-whole
theorem butterflyWhole {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D : P) (ab : A≠B) (dc : D≠C) (parallel : g.parallel (g.line A B) (g.line D C)) :
    g.area ⟨A,B,D⟩ = g.area ⟨A,B,C⟩ := by
  --! brick
  have ends := rules.endpoints dc
  have heights := rules.railHeight parallel ends.1 ends.2
  --! brick
  rw [rules.areaByBase D ab,rules.areaByBase C ab,heights]

--! level butterfly-wings
theorem butterflyWings {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D : P) (ab : A≠B) (dc : D≠C) (parallel : g.parallel (g.line A B) (g.line D C))
    (x y common : Rat) (cutL : g.area ⟨A,B,D⟩=g.areaUnit (common+x))
    (cutR : g.area ⟨A,B,C⟩=g.areaUnit (common+y)) : x=y := by
  --! brick
  have ends := rules.endpoints dc
  have both := rules.sameBaseOnRail ab parallel ends.1 ends.2
  have sums := rules.equalAreaUnits (cutL.symm.trans (both.trans cutR))
  --! brick
  exact cancelPiece sums

--! level butterfly-numbers
theorem butterflyNumbers (rightWing bigL bigR : Rat) (leftPieces : Decomposes bigL 9 15) (sameBaseHeight : bigL = bigR) (rightPieces : Decomposes bigR 9 rightWing) : bigR = 24 ∧ rightWing = 15 := by
  --! brick
  have totalL : bigL = 24 := leftPieces.trans (by grind)
  --! brick
  have totalR := sameBaseHeight.symm.trans totalL
  --! brick
  exact ⟨totalR, by unfold Decomposes at rightPieces; grind⟩

--! level butterfly-ratio
theorem butterflyRatio (unit top left : Rat) (three : Scaled 3 unit top) (five : Scaled 5 unit left) (known : top = 9) : 3*left = 5*top ∧ left = 15 := by
  --! brick
  have each : unit = 3 := by unfold Scaled at three; grind
  --! brick
  exact ⟨scaleRatio three five,by rw [five,each]; grind⟩

end Geometry.Exercises
