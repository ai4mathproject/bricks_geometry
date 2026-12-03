import EuclidGeometry

open Geometry Geometry.Measure

namespace Geometry.Exercises

--! level sim-parallel
theorem simParallel {P L S T : Type} (g : Plane P L S T) (similar : SimilarityRules g) (A B C D E : P) (x : Rat) (tri : Proper g ⟨A,B,C⟩)
    (d : g.between A D B) (e : g.between A E C) (parallel : g.parallel (g.line D E) (g.line B C))
    (ad : g.length A D = g.unit 4) (ab : g.length A B = g.unit 6) (ae : g.length A E=g.unit x) (ac : g.length A C = g.unit 9) : x=6 := by
  --! brick
  have ratio := similar.sides (similar.parallelSection tri d e parallel) ad ab ae ac
  --! brick
  exact (show ∀ n : Rat, 6*n=4*9 → n=6 by grind) x ratio

--! level sim-midline
theorem simMidline {P L S T : Type} (g : Plane P L S T) (similar : SimilarityRules g) (A B C D E : P) (tri : Proper g ⟨A,B,C⟩)
    (d : IsMidpoint g D A B) (e : IsMidpoint g E A C) (base : g.length B C = g.unit 18) : g.length D E=g.unit 9 := by
  --! brick
  have doubled : g.length B C=g.unit (2*9) := base.trans (congrArg g.unit (by grind))
  --! brick
  exact similar.doubleMidline tri d e doubled

--! level sim-dilate
theorem simDilate (small large : Nat) (scale : Scaled 2 small large) (given : small=7) : large=14 := by
  --! brick
  rw [scale]
  --! brick
  rw [given]

--! level sim-area
theorem simArea (area base height : Nat) (formula : TriangleArea area base height) (b : base=2*6) (h : height=2*4) : area=4*12 := by
  --! brick
  have doubled : 2*area=12*8 := by simpa only [b,h] using formula
  --! brick
  exact (show ∀ n : Nat, 2*n=12*8 → n=4*12 by omega) area doubled

--! level pyth-tiles
theorem pythTiles (u v w tiles whole : Nat) (expand : whole=u+tiles+v) (pieces : Decomposes whole w tiles) : w=u+v := by
  --! brick
  have aligned : w+tiles=(u+v)+tiles := by rw [← pieces,expand]; omega
  --! brick
  exact Nat.add_right_cancel aligned

--! level pyth-ladder
theorem pythLadder {P L S T : Type} (g : Plane P L S T) (metric : StraightMetric g) (A B C : P) (c : Rat) (height : g.length A B = g.unit 6) (base : g.length A C = g.unit 8)
    (ladder : g.length B C=g.unit c) (positive : 0 ≤ c) (corner : g.angle B A C = g.degrees 90) : c=10 := by
  --! brick
  have squares := metric.squaresOfRight corner height base ladder
  exact sameNonnegativeSquare positive (by decide) (squares.symm.trans (by grind))

--! level pyth-converse
theorem pythConverse {P L S T : Type} (g : Plane P L S T) (metric : StraightMetric g) (A B C : P) (tri : Proper g ⟨A,B,C⟩)
    (aLen : g.length A B = g.unit 6) (bLen : g.length A C = g.unit 8) (cLen : g.length B C = g.unit 10) : g.angle B A C = g.degrees 90 := by
  --! brick
  have squares : (6:Rat)*6+8*8=10*10 := by grind
  --! brick
  exact metric.rightOfSquares tri aLen bLen cLen squares

--! level pyth-distance
theorem pythDistance {P L S T : Type} (g : Plane P L S T) (metric : StraightMetric g) (M A X : P) (d : Rat) (line : g.length M A=g.unit 4)
    (height : g.length M X=g.unit 3) (slant : g.length X A=g.unit d) (corner : g.angle X M A=g.degrees 90) : 3*3<d*d := by
  --! brick
  have squares := metric.squaresOfRight corner height line slant
  rw [← squares]
  --! brick
  grind

--! level circle-radius
theorem circleRadius (d r : Nat) (diameter : Diameter d r) (radius : r=5) : d=10 := by
  --! brick
  rw [diameter]
  --! brick
  rw [radius]

--! level circle-pi
theorem circlePi (small large smallD largeD : Rat) (s : smallD=2) (l : largeD=6)
    (first : CircumferenceInPi small smallD) (second : CircumferenceInPi large largeD) :
    Scaled 3 small large := by
  --! brick
  apply circumferenceScale first second; unfold Scaled; rw [s,l]; grind

--! level circle-tangent
theorem circleTangent {P L S T : Type} (g : Plane P L S T) (metric : StraightMetric g) (O T₀ : P) (l : L) (foot : IsFoot g T₀ O l)
    (opSq : Nat) (right : RightSquare opSq 3 4) :
    (∀ x, g.onLine x l → OnCircle g ⟨O,g.length O T₀⟩ x → x=T₀) ∧ 3*3<opSq := by
  --! brick
  constructor
  --! brick
  intro x line circle
  --! brick
  exact Classical.byContradiction (fun different => metric.fartherThanFoot foot line different circle)
  --! brick
  rw [right]; decide

--! level circle-thales
theorem circleThales {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (turn : AngleScale g) (A O B X : P) (diam : g.between A O B) (tri : Proper g ⟨A,B,X⟩)
    (left : g.length O A=g.length O X) (right : g.length O B=g.length O X) : g.angle A X B=g.degrees 90 := by
  --! brick
  apply turn.cancelDouble
  --! brick
  exact (turn.twiceInscribed rules diam tri left right).trans turn.straight.symm

--! level circle-chord
theorem circleChord {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (metric : StraightMetric g) (A B M O : P) (u v : Rat) (nonneg : 0≤u)
    (rightA : g.angle O M A=g.degrees 90) (rightB : g.angle O M B=g.degrees 90)
    (ra : g.length O A=g.unit 5) (rb : g.length O B=g.unit 5) (om : g.length M O=g.unit 3)
    (left : g.length M A=g.unit u) (right : g.length M B=g.unit v) : u+v=8 := by
  --! brick
  have twins := rules.rhs rightA rightB (ra.trans rb.symm) (rfl : g.length M O=g.length M O)
  have equal := rules.equalUnits (left.symm.trans ((rules.lengthReverse M A).trans (twins.thirdSide.trans ((rules.lengthReverse B M).trans right))))
  --! brick
  have h := metric.squaresOfRight rightA om left ra
  have four : u=4 := sameNonnegativeSquare nonneg (by decide) (by grind)
  rw [← equal,four]; grind

--! level circle-twins
theorem circleTwins {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (O X U V : P) (r : S) (first : TangentAt g ⟨O,r⟩ U X) (second : TangentAt g ⟨O,r⟩ V X)
    (known : g.length X U=g.unit 7) : g.length X V=g.unit 7 := by
  --! brick
  have radii := (rules.lengthReverse U O).trans (first.onCircle.trans (second.onCircle.symm.trans (rules.lengthReverse O V)))
  have twins := rules.rhs first.rightAngle second.rightAngle (rfl : g.length O X=g.length O X) radii
  --! brick
  exact twins.thirdSide.symm.trans known

--! level disk-bounds
theorem diskBounds {P L S T : Type} (g : Plane P L S T) {R : Type} [LE g.Area] (regions : Regions g R) (inner disk outer : R)
    (inscribed : regions.inside inner disk) (circumscribed : regions.inside disk outer)
    (innerSquare : regions.area inner=g.areaUnit (8*8/2)) (outerSquare : regions.area outer=g.areaUnit (RectArea 8 8)) :
    regions.area inner=g.areaUnit 32 ∧ regions.area outer=g.areaUnit 64 ∧
    g.areaUnit 32 ≤ regions.area disk ∧ regions.area disk ≤ g.areaUnit 64 := by
  --! brick
  have bounds := regions.enclose inscribed circumscribed
  --! brick
  have i : regions.area inner=g.areaUnit 32 := innerSquare.trans (congrArg g.areaUnit (by grind))
  --! brick
  have o : regions.area outer=g.areaUnit 64 := outerSquare.trans (congrArg g.areaUnit (by unfold RectArea; grind))
  exact ⟨i,o,by simpa only [i,o] using bounds⟩

--! level disk-polygons
theorem diskPolygons (area : Nat) (slices : TriangleArea area (4*6) 3) : area=36 := by
  --! brick
  unfold TriangleArea at slices; omega

--! level disk-limit
theorem diskLimit {V : Type} [LE V] [LT V] [Mul V] (order : OrderedMagnitude V) (bounds : Bounds V)
    (disk r halfCirc pi : V) (enclosed : bounds.contains disk) (limit : bounds.tightAt (halfCirc*r))
    (circumference : halfCirc=pi*r) : disk=(pi*r)*r := by
  --! brick
  have squeeze := @Bounds.squeeze V _ _ order bounds disk (halfCirc*r) enclosed
  --! brick
  have common := squeeze limit
  --! brick
  exact common.trans (congrArg (fun x => x*r) circumference)

--! level disk-ring
theorem diskRing (flowers : Nat) (parts : Decomposes (6*6) flowers (3*3)) : flowers=27 := by
  --! brick
  unfold Decomposes at parts; omega

--! level loci-midperp
theorem lociMidperp {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B X : P) (ab : A ≠ B) : g.onLine X (g.bisector A B) ↔ g.length X A = g.length X B := by
  --! brick
  constructor
  --! brick
  intro onAxis
  have fixed := rules.reflectFixed onAxis
  simpa only [fixed,rules.reflectAxis ab] using (rules.reflectLength (g.bisector A B) X A).symm
  --! brick
  intro equal
  exact (rules.bisectorLocus ab).mpr equal

--! level loci-circum
theorem lociCircum {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C O : P) (ab : A ≠ B) (bc : B ≠ C) (ac : A ≠ C)
    (first : g.onLine O (g.bisector A B)) (second : g.onLine O (g.bisector B C)) : g.onLine O (g.bisector A C) := by
  --! brick
  apply rules.thirdBisector ac
  --! brick
  exact rules.twoBisectors ab bc first second

--! level loci-angle
theorem lociAngle {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A O B X F K : P) (inside : g.insideAngle A O B X)
    (f : IsFoot g F X (g.line O A)) (k : IsFoot g K X (g.line O B)) :
    Bisects g A O B X ↔ g.length X F = g.length X K := by
  --! brick
  constructor
  --! brick
  intro bis
  exact (rules.footLength f).trans (((rules.angleLocus inside).mp bis).trans (rules.footLength k).symm)
  --! brick
  intro equal
  exact (rules.angleLocus inside).mpr ((rules.footLength f).symm.trans (equal.trans (rules.footLength k)))

--! level loci-inc
theorem lociInc {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C I : P) (atA : g.insideAngle B A C I) (atB : g.insideAngle A B C I)
    (atC : g.insideAngle A C B I) (bisA : Bisects g B A C I) (bisB : Bisects g A B C I) : Bisects g A C B I := by
  --! brick
  apply (rules.angleLocus atC).mpr
  --! brick
  have left := (rules.angleLocus atA).mp bisA
  have right := (rules.angleLocus atB).mp bisB
  simp only [rules.lineReverse] at left right ⊢
  exact left.symm.trans right

--! level loci-inradius
theorem lociInradius (r first second third : Nat) (parts : 24=first+second+third)
    (one : TriangleArea first 6 r) (two : TriangleArea second 8 r) (three : TriangleArea third 10 r) : r=2 := by
  --! brick
  exact inscribedRadius (by decide) (fanWithCommonHeight parts one two three)

--! level medians-two
theorem mediansTwo {P L S T : Type} (g : Plane P L S T) (rules : Rules g) {V : Type} [Add V] (chart : AffineChart g V) (A B C G : P) (meet : MedianPair g A B C G)
    (short : g.length G (g.midpoint B C)=g.unit 4) : g.length A G=g.unit 8 := by
  --! brick
  have position := chart.intersection rules meet
  --! brick
  rw [position] at short ⊢
  exact (chart.stepLength short).trans (congrArg g.unit (by grind))

--! level medians-third
theorem mediansThird {P L S T : Type} (g : Plane P L S T) (rules : Rules g) {V : Type} [Add V] (chart : AffineChart g V) (A B C G X : P)
    (meetG : MedianPair g A B C G) (meetX : MedianPair g C A B X) : X=G := by
  --! brick
  apply Eq.trans (b:=chart.centroid A B C)
  --! brick
  exact (chart.intersection rules meetX).trans (chart.thirdMedian A B C).symm
  --! brick
  exact (chart.intersection rules meetG).symm

--! level medians-outer
theorem mediansOuter {P L S T : Type} (g : Plane P L S T) (A V W B C : P) (between : g.between V A W) (left : g.length V A = g.length B C) (right : g.length A W = g.length B C) : IsMidpoint g A V W := by
  --! brick
  refine ⟨between, ?_⟩
  rw [left]
  --! brick
  exact right.symm

--! level medians-ortho
theorem mediansOrtho {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (U V W H : P) (uv : U≠V) (vw : V≠W) (uw : U≠W) (a b c : L)
    (first : g.onLine H a) (second : g.onLine H b) (atA : a=g.bisector U V)
    (atB : b=g.bisector V W) (atC : c=g.bisector U W) : g.onLine H c := by
  --! brick
  rw [atC]
  --! brick
  apply rules.thirdBisector uw
  --! brick
  exact rules.twoBisectors uv vw (atA ▸ first) (atB ▸ second)

--! level medians-where
theorem mediansWhere {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (metric : StraightMetric g) (A B C H O : P) (tri : Proper g ⟨A,B,C⟩)
    (right : g.angle B A C=g.degrees 90) (ab : A≠B) (ac : A≠C) (bc : B≠C)
    (legs : g.line A B ≠ g.line A C) (axes : g.bisector A B ≠ g.bisector B C)
    (hAB : g.onLine H (g.line A B)) (hAC : g.onLine H (g.line A C)) (centre : Circumcentre g O A B C) :
    H=A ∧ O=g.midpoint B C := by
  --! brick
  constructor
  --! brick
  exact rules.uniqueIntersection legs hAB hAC (rules.endpoints ab).1 (rules.endpoints ac).1
  --! brick
  exact rules.isCentreUnique ab bc axes centre (metric.rightHypMidpoint tri right)

--! level euler-excentre
theorem eulerExcentre {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C J : P) (inside : g.insideAngle B A C J)
    (extB : g.lineDistance J (g.line B A) = g.lineDistance J (g.line B C))
    (extC : g.lineDistance J (g.line C B) = g.lineDistance J (g.line C A)) : Bisects g B A C J := by
  --! brick
  apply (rules.angleLocus inside).mpr
  --! brick
  simp only [rules.lineReverse] at extB extC ⊢
  exact extB.trans extC

--! level euler-line
theorem eulerLine (og gh oh : Nat) (scale : Scaled 2 og gh) (apart : Decomposes oh og gh) (known : og=3) : oh=9 := by
  --! brick
  rw [apart,scale]
  --! brick
  rw [known]

--! level euler-nine
theorem eulerNine {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (H O : P) (half : HalfDilatation g H) (r : Rat)
    (readRadius : (half.imageCircle ⟨O,g.unit 10⟩).radius=g.unit r) :
    (half.imageCircle ⟨O,g.unit 10⟩).centre=g.midpoint H O ∧ r=5 := by
  --! brick
  constructor
  --! brick
  exact half.halfway O
  --! brick
  have measured := rules.equalUnits (readRadius.symm.trans (half.halfUnit 10))
  --! brick
  exact measured.trans (by grind)

--! level euler-feet
theorem eulerFeet {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (circle : Circle P S) (Z X F : P) (axis : L) (half : Dilatation g)
    (centreOn : g.onLine circle.centre axis) (antipode : OnCircle g circle Z)
    (reflectZ : (rules.mirror axis).map Z=X) (mid : F=half.map X) : OnCircle g (half.imageCircle circle) F := by
  --! brick
  have image := @Dilatation.onCircle _ _ _ _ g half circle X
  --! brick
  have xOn : OnCircle g circle X := reflectZ ▸ (rules.mirror axis).onCircle (rules.reflectFixed centreOn) antipode
  --! brick
  exact mid ▸ image xOn

end Geometry.Exercises
