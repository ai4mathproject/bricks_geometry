import EuclidGeometry

open Geometry Geometry.Measure

namespace Geometry.Exercises

--! level classic-exterior
theorem classicExterior (a b c e : Nat) (triangleSum : AngleSum a b c) (straight : Supplementary e c) : e = a + b := by
  --! brick
  have totals : e + c = (a + b) + c := straight.trans triangleSum.symm
  --! brick
  exact Nat.add_right_cancel totals

--! level classic-detour
theorem classicDetour {P L S T : Type} (g : Plane P L S T) (metric : StraightMetric g) (C B D : P) (tri : Proper g ⟨B,C,D⟩) (bc ba ac bd small whole atD : Rat)
    (part : small < whole) (iso : atD = small) (cAngle : g.angle B D C = g.degrees atD)
    (dAngle : g.angle B C D = g.degrees whole) (short : g.length B C = g.unit bc)
    (long : g.length B D = g.unit bd) (extend : bd=ba+ac) : bc < ba+ac := by
  --! brick
  have angles : atD < whole := iso ▸ part
  --! brick
  have longer := metric.greaterSide tri cAngle dAngle short long angles
  --! brick
  exact extend ▸ longer

--! level classic-complements
theorem classicComplements (blue gold k m p q : Nat) (smallAbove : Decomposes k p q) (smallBelow : Decomposes m p q) (bigHalves : blue + k = gold + m) : blue = gold := by
  --! brick
  have pairs : k = m := smallAbove.trans smallBelow.symm
  --! brick
  exact Nat.add_right_cancel (pairs ▸ bigHalves)

--! level classic-midpoints
theorem classicMidpoints {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (s : SimilarityRules g) (A B C D E F G H : P) (q : StrictlyConvex g A B C D)
    (e : IsMidpoint g E A B) (f : IsMidpoint g F B C) (m : IsMidpoint g G C D) (h : IsMidpoint g H D A)
    (opp₁ : g.line E F ≠ g.line G H) (opp₂ : g.line F G ≠ g.line H E) : OppositeParallels g E F G H := by
  --! brick
  have sides := s.midpointSides rules q e f m h
  have first := rules.parallelCommon opp₁ sides.1.1 sides.1.2
  --! brick
  have second := rules.parallelCommon opp₂ sides.2.1 sides.2.2
  --! brick
  exact ⟨by simpa only [rules.lineReverse] using first,by simpa only [rules.lineReverse] using second⟩

--! level classic-cyclic
theorem classicCyclic (a c arc1 arc2 : Nat) (arcA : InscribedArc a arc1) (arcC : InscribedArc c arc2) (circle : arc1 + arc2 = 360) : a + c = 180 := by
  --! brick
  have full : (a + a) + (c + c) = 360 := by rw [arcA, arcC]; exact circle
  --! brick
  exact halveTurn full

end Geometry.Exercises
