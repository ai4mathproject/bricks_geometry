import EuclidGeometry

open Geometry Geometry.Measure

namespace Geometry.Exercises

--! level spot-collinear
theorem spotCollinear {P L S T : Type} (g : Plane P L S T) (A B C D : P) (l : L) (a : g.onLine A l) (b : g.onLine B l)
    (c : g.onLine C l) (_dOff : ¬ g.onLine D l) : Collinear g A B C := by
  --! brick
  have three := And.intro a (And.intro b c)
  --! brick
  exact ⟨l,three⟩

--! level on-or-off
theorem onOrOff {P L S T : Type} (g : Plane P L S T) (A B : P) (l : L) (aOn : g.onLine A l) (bOff : ¬ g.onLine B l) : A ≠ B := by
  --! brick
  intro same
  --! brick
  exact bOff (same ▸ aOn)

--! level two-meetings
theorem twoMeetings {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B : P) (r s : L) (different : r ≠ s) (ab : A ≠ B)
    (ar : g.onLine A r) (aS : g.onLine A s) : ¬ (g.onLine B r ∧ g.onLine B s) := by
  --! brick
  intro both
  --! brick
  have same := rules.uniqueLine ab ar aS both.1 both.2
  --! brick
  exact different same

--! level between-order
theorem betweenOrder (a c b : Nat) (forward : OrderedThree a c b) : b > c ∧ c > a := by
  --! brick
  have first := forward.2
  --! brick
  exact ⟨first, forward.1⟩

--! level ray-and-segment
theorem rayAndSegment (a b c : Nat) (start : a = 1) (last : b = 3) (pointC : c = 5) : OnRightRay a c ∧ ¬ InInterval a b c := by
  --! brick
  have onRay : a ≤ c := by omega
  --! brick
  exact ⟨onRay,fun h => (by omega : ¬ c ≤ b) h.2⟩

--! level broken-ruler
theorem brokenRuler (start finish length : Nat) (a : start = 2) (b : finish = 7) (reading : RulerReading start finish length) : length = 5 := by
  --! brick
  have measured : 2 + length = 7 := by simpa only [a, b] using reading
  --! brick
  exact Nat.add_left_cancel (show 2 + length = 2 + 5 from measured)

--! level square-units
theorem squareUnits (rows columns : Nat) (r : rows = 3) (c : columns = 4) : UnitSquareCount rows columns = 12 := by
  --! brick
  rw [c]
  --! brick
  rw [r]

--! level around-fence
theorem aroundFence (length width : Nat) (a : length = 6) (b : width = 4) : Boundary length width = 20 := by
  --! brick
  rw [a]
  --! brick
  rw [b]

--! level fence-counterexample
theorem fenceCounterexample : Boundary 4 3 = Boundary 5 2 ∧ RectArea (4:Nat) 3 ≠ RectArea 5 2 := by
  --! brick
  have fences : 2*(4+3) = 2*(5+2) := by decide
  --! brick
  exact ⟨fences, by decide⟩

--! level protractor-scale
theorem protractorScale {P : Type} (reading : ProtractorReading P) (A B C : P) (angle : Nat)
    (cross : reading.tick=60)
    (aligned : reading.measures A B C angle) : angle=60 := by
  --! brick
  have measurement : angle=reading.tick := aligned.2
  --! brick
  exact measurement.trans cross

--! level straight-angle
theorem straightAngle (a b : Nat) (straight : Supplementary a b) (measure : a = 65) : b = 115 := by
  --! brick
  have sum : 65 + b = 180 := by simpa only [measure] using straight
  --! brick
  exact Nat.add_left_cancel (show 65 + b = 65 + 115 from sum)

--! level rigid-turn
theorem rigidTurn (before after : Nat) (original : before = 50) (rigidMotion : AngleMatch after before) : after = 50 := by
  --! brick
  have kept : before = after := rigidMotion.symm
  --! brick
  exact kept.symm.trans original

--! level fold-angle
theorem foldAngle (left right : Nat) (whole : Decomposes 80 left right) (fold : right = left) : left = 40 ∧ right = 40 := by
  --! brick
  have equalParts : left + left = 80 := by simpa only [fold] using whole.symm
  --! brick
  clear whole; have halves := equalParts; constructor <;> omega

--! level vertical-angles
theorem verticalAngles (neighbor opposite : Nat) (first : Supplementary 55 neighbor) (second : Supplementary opposite neighbor) : opposite = 55 := by
  --! brick
  have adjacent : neighbor = 125 := by unfold Supplementary at first; omega
  --! brick
  have remaining : opposite + 125 = 180 := by simpa only [adjacent] using second
  --! brick
  exact Nat.add_right_cancel (show opposite + 125 = 55 + 125 from remaining)

--! level perpendicular
theorem perpendicular (marked x adjacent : Nat) (square : marked = RightDegrees)
    (straight₁ : Supplementary marked adjacent) (straight₂ : Supplementary x adjacent) : x = 90 := by
  --! brick
  have matchAngle := Measure.equalSupplements straight₂ straight₁
  --! brick
  exact matchAngle.trans square

--! level parallel-postulate
theorem parallelPostulate {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (p : P) (l r s : L) (off : ¬ g.onLine p l)
    (drawR : g.onLine p r ∧ g.parallel r l) (drawS : g.onLine p s ∧ g.parallel s l) : r = s := by
  --! brick
  obtain ⟨u, _, uniqueParallel⟩ := rules.playfair p l off
  --! brick
  exact (uniqueParallel r drawR).trans (uniqueParallel s drawS).symm

--! level alternate-interior
theorem alternateInterior {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (p u v q : P) (different : u ≠ v) (across : g.oppositeSides (g.line u v) p q)
    (lines : g.parallel (g.line u p) (g.line v q)) (known : g.angle p u v = g.degrees 62) :
    g.angle q v u = g.degrees 62 := by
  --! brick
  have same := (rules.alternate different across).mp lines
  --! brick
  exact same.symm.trans known

--! level parallel-converse
theorem parallelConverse {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (p u v q : P) (different : u ≠ v) (across : g.oppositeSides (g.line u v) p q)
    (upper : g.angle p u v = g.degrees 68) (lower : g.angle q v u = g.degrees 68) :
    g.parallel (g.line u p) (g.line v q) := by
  --! brick
  have same := upper.trans lower.symm
  --! brick
  exact (rules.alternate different across).mpr same

--! level triangle-angle-sum
theorem triangleAngleSum (a b c left right : Nat) (av : a = 50) (bv : b = 60) (alternateA : left = a) (alternateB : right = b) (straight : AngleSum left c right) : a + b + c = 180 ∧ c = 70 := by
  --! brick
  have total : a + b + c = 180 := by unfold AngleSum at straight; rw [alternateA, alternateB] at straight; omega
  --! brick
  exact ⟨total, by omega⟩

--! level three-sides
theorem threeSides {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D E F : P)
    (_proper₁ : Proper g ⟨A,B,C⟩) (_proper₂ : Proper g ⟨D,E,F⟩)
    (ab : g.length A B = g.unit 4) (de : g.length D E = g.unit 4)
    (ac : g.length A C = g.unit 3) (df : g.length D F = g.unit 3) (bc : g.length B C = g.unit 5) (ef : g.length E F = g.unit 5) : Congruent g ⟨A,B,C⟩ ⟨D,E,F⟩ := by
  --! brick
  have bases := ab.trans de.symm
  --! brick
  exact rules.sss bases (bc.trans ef.symm) ((rules.lengthReverse C A).trans ((ac.trans df.symm).trans (rules.lengthReverse D F)))

--! level hinge-sas
theorem hingeSas {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D E F : P)
    (_proper₁ : Proper g ⟨A,B,C⟩) (_proper₂ : Proper g ⟨D,E,F⟩)
    (ab : g.length A B = g.unit 4) (de : g.length D E = g.unit 4) (ac : g.length A C = g.unit 3) (df : g.length D F = g.unit 3)
    (rA : g.angle B A C = g.degrees 90) (rD : g.angle E D F = g.degrees 90) : Congruent g ⟨A,B,C⟩ ⟨D,E,F⟩ := by
  --! brick
  have included := rA.trans rD.symm
  --! brick
  exact rules.sasAtFirst (ab.trans de.symm) included (ac.trans df.symm)

--! level two-angles-side
theorem twoAnglesSide {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D E F : P)
    (proper₁ : Proper g ⟨A,B,C⟩) (proper₂ : Proper g ⟨D,E,F⟩)
    (rA : g.angle B A C = g.degrees 90) (rD : g.angle E D F = g.degrees 90) (second : g.angle A B C = g.angle D E F)
    (ab : g.length A B = g.unit 4) (de : g.length D E = g.unit 4) : Congruent g ⟨A,B,C⟩ ⟨D,E,F⟩ := by
  --! brick
  have includedSide := ab.trans de.symm
  --! brick
  exact rules.asa proper₁ proper₂ (rA.trans rD.symm) includedSide second

--! level aas-from-asa
theorem aasFromAsa {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D E F : P)
    (proper₁ : Proper g ⟨A,B,C⟩) (proper₂ : Proper g ⟨D,E,F⟩)
    (first : g.angle B A C = g.angle E D F) (third : g.angle A C B = g.angle D F E) (base : g.length A B = g.length D E) : Congruent g ⟨A,B,C⟩ ⟨D,E,F⟩ := by
  --! brick
  have second := rules.thirdAngle proper₁ proper₂ first third
  --! brick
  exact rules.asa proper₁ proper₂ first base second

--! level rhs
theorem rhs {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D E F : P)
    (_proper₁ : Proper g ⟨A,B,C⟩) (_proper₂ : Proper g ⟨D,E,F⟩)
    (rA : g.angle B A C = g.degrees 90) (rD : g.angle E D F = g.degrees 90)
    (bc : g.length B C = g.unit 5) (ef : g.length E F = g.unit 5) (ab : g.length A B = g.unit 4) (de : g.length D E = g.unit 4) : Congruent g ⟨A,B,C⟩ ⟨D,E,F⟩ := by
  --! brick
  have rights := And.intro rA rD
  --! brick
  exact rules.rhs rights.1 rights.2 (bc.trans ef.symm) (ab.trans de.symm)

--! level aaa-counterexample
theorem aaaCounterexample {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D E F : P)
    (a₁ : g.angle B A C = g.degrees 60) (a₂ : g.angle A B C = g.degrees 60) (a₃ : g.angle A C B = g.degrees 60)
    (d₁ : g.angle E D F = g.degrees 60) (d₂ : g.angle D E F = g.degrees 60) (d₃ : g.angle D F E = g.degrees 60)
    (small : g.length A B = g.unit 3) (large : g.length D E = g.unit 5) :
    (g.angle B A C = g.angle E D F ∧ g.angle A B C = g.angle D E F ∧ g.angle A C B = g.angle D F E) ∧
    ¬ Congruent g ⟨A,B,C⟩ ⟨D,E,F⟩ := by
  --! brick
  have angles := And.intro (a₁.trans d₁.symm) (And.intro (a₂.trans d₂.symm) (a₃.trans d₃.symm))
  --! brick
  have different : g.length A B ≠ g.length D E := fun h => (by decide : (3:Rat) ≠ 5) (rules.equalUnits (small.symm.trans (h.trans large)))
  --! brick
  exact ⟨angles,fun h => different h.firstSide⟩

--! level isosceles-base
theorem isoscelesBase {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C : P) (legs : g.length A B = g.length A C) : g.angle A B C = g.angle A C B := by
  --! brick
  have reversed : Congruent g ⟨A,B,C⟩ ⟨A,C,B⟩ := rules.sss legs (rules.lengthReverse B C) ((rules.lengthReverse C A).trans (legs.symm.trans (rules.lengthReverse A B)))
  --! brick
  exact reversed.middleAngle

--! level ssa-two-crossings
theorem ssaTwoCrossings {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D : P) (sameRay : g.angle B A C = g.angle B A D)
    (bc : g.length B C = g.unit 13) (bd : g.length B D = g.unit 13) (ac : g.length A C = g.unit 11) (ad : g.length A D = g.unit 21) :
    (g.length A B = g.length A B ∧ g.length B C = g.length B D ∧ g.angle B A C = g.angle B A D) ∧ ¬ Congruent g ⟨A,B,C⟩ ⟨A,B,D⟩ := by
  --! brick
  have radii := bc.trans bd.symm
  --! brick
  have different : g.length A C ≠ g.length A D := fun h => (by decide : (11:Rat) ≠ 21) (rules.equalUnits (ac.symm.trans (h.trans ad)))
  --! brick
  exact ⟨⟨rfl, radii, sameRay⟩,fun h => different ((rules.lengthReverse A C).trans (h.thirdSide.trans (rules.lengthReverse D A)))⟩

--! level compass-equilateral
theorem compassEquilateral {P L S T : Type} (g : Plane P L S T) (A B C : P) (onA : OnCircle g ⟨A,g.length A B⟩ C)
    (onB : OnCircle g ⟨B,g.length A B⟩ C) : g.length A C = g.length A B ∧ g.length B C = g.length A B := by
  --! brick
  have fromA : g.length A C = g.length A B := onA
  --! brick
  exact ⟨fromA,onB⟩

--! level perpendicular-bisector
theorem perpendicularBisector {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B P₀ : P) (ab : A ≠ B) (onAxis : g.onLine P₀ (g.bisector A B)) : g.length P₀ A = g.length P₀ B := by
  --! brick
  have fixed := rules.reflectFixed onAxis
  --! brick
  have both := rules.reflectLength (g.bisector A B) P₀ A
  simpa only [fixed,rules.reflectAxis ab] using both.symm

--! level equal-distances-axis
theorem equalDistancesAxis {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B M X : P) (mid : IsMidpoint g M A B) (apart : X ≠ M)
    (equalDist : g.length X A = g.length X B) : g.perpendicular (g.line M X) (g.line A B) := by
  --! brick
  have triangles := rules.sss equalDist (mid.2.trans (rules.lengthReverse M B)) (rfl : g.length M X = g.length M X)
  --! brick
  have equalAngles := triangles.lastAngle
  --! brick
  exact rules.perpOfBisectedStraight mid.1 apart equalAngles

--! level angle-bisector-distance
theorem angleBisectorDistance {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A O B X F G : P) (inside : g.insideAngle A O B X) (bis : Bisects g A O B X)
    (f : IsFoot g F X (g.line O A)) (k : IsFoot g G X (g.line O B)) : g.length X F=g.length X G := by
  --! brick
  have distances := (rules.angleLocus inside).mp bis
  --! brick
  exact (rules.footLength f).trans (distances.trans (rules.footLength k).symm)

--! level equal-distance-angle
theorem equalDistanceAngle {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (O X F G : P) (feet : g.length F X = g.length G X)
    (rightF : g.angle X F O = g.degrees 90) (rightG : g.angle X G O = g.degrees 90) : g.angle F O X = g.angle G O X := by
  --! brick
  have matched := rules.rhs rightF rightG (rfl : g.length X O = g.length X O) feet
  --! brick
  exact matched.lastAngle

--! level construct-bisector
theorem constructBisector {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C D : P) (chord : L) (r : S) (ab : A ≠ B) (different : C ≠ D)
    (ac : g.length C A = r) (bc : g.length C B = r) (ad : g.length D A = r) (bd : g.length D B = r)
    (onChord : g.onLine C chord ∧ g.onLine D chord) : chord = g.bisector A B := by
  --! brick
  have top := (rules.bisectorLocus ab).mpr (ac.trans bc.symm)
  --! brick
  have bottom := (rules.bisectorLocus ab).mpr (ad.trans bd.symm)
  --! brick
  exact rules.uniqueLine different onChord.1 top onChord.2 bottom

--! level construct-angle-bisector
theorem constructAngleBisector {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (O A B X : P) (r s : S) (firstA : g.length O A=r) (firstB : g.length O B=r)
    (nextA : g.length A X=s) (nextB : g.length B X=s) : Bisects g A O B X := by
  --! brick
  have arms := firstA.trans firstB.symm
  --! brick
  have arcs := nextA.trans nextB.symm
  --! brick
  have twins := rules.sss arms arcs (rfl : g.length X O = g.length X O)
  --! brick
  exact twins.firstAngle.trans (rules.angleReverse B O X)

--! level construct-parallel-through-point
theorem constructParallelThroughPoint {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (P₀ A B X Y : P) (l : L) (off : ¬ g.onLine P₀ l) (ab : A ≠ B) (xy : X ≠ Y)
    (onAB : g.onLine A l ∧ g.onLine B l) (onXY : g.onLine X (g.bisector A B) ∧ g.onLine Y (g.bisector A B))
    (midP : IsMidpoint g P₀ X Y) : g.onLine P₀ (g.bisector X Y) ∧ g.parallel (g.bisector X Y) l := by
  --! brick
  have throughP := rules.midpointOnAxis xy midP
  --! brick
  have distinct : g.bisector X Y ≠ l := fun h => off (h ▸ throughP)
  --! brick
  have rights := And.intro (rules.axisPerp ab onAB.1 onAB.2) (rules.axisPerp xy onXY.1 onXY.2)
  --! brick
  exact ⟨throughP,rules.doublePerp distinct rights.1 rights.2⟩

end Geometry.Exercises
