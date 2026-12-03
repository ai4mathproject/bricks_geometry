import EuclidGeometry

open Geometry Geometry.Measure

namespace Geometry.Exercises

--! level contest-tile-fence
theorem contestTileFence (tiles : List (Int × Int)) (total side perimeter : Rat)
    (layout : tiles=[(0,0),(1,0),(2,0),(3,0),(0,1),(1,1),(2,1),(0,2)])
    (areaRead : total=72) (positive : 0≤side) (paving : total=(tiles.length : Rat)*(side*side))
    (outline : perimeter=(exposedEdges tiles : Rat)*side) : side=3 ∧ perimeter=42 := by
  --! brick
  have count : tiles.length=8 := by rw [layout]; decide
  --! brick
  have edge : side=3 := areaOfTiles paving positive (by grind) (by rw [count]; grind) (by rw [count,areaRead]; grind)
  --! brick
  have rim : exposedEdges tiles=14 := by rw [layout]; decide
  --! brick
  exact ⟨edge,(fenceOfTiles outline edge rim).trans (by grind)⟩

--! level contest-changing-frame
theorem contestChangingFrame (a b c d : Rat) (oldFence : Boundary a b=54)
    (cut : c+3=a) (grow : d=b+5) : Boundary c d=58 := by
  --! brick
  have changed := boundaryChange cut grow
  --! brick
  have total : Boundary c d+6=64 := by rw [oldFence] at changed; grind
  --! brick
  exact (show Boundary c d=58 from by have h := total; grind)

--! level contest-corner-beads
theorem contestCornerBeads (long short total : Nat) (cornersOnLong : 2≤long)
    (cornersOnShort : 2≤short) (frame : total=frameCount long short)
    (givenCount : total=38) (twice : long=2*short) : short=7 := by
  --! brick
  have corners := frameCorners cornersOnLong cornersOnShort frame
  --! brick
  have six := frameBeads corners twice
  --! brick
  exact (show short=7 from by rw [givenCount] at six; exact Nat.eq_of_mul_eq_mul_left (by decide : 0<6) six)

--! level contest-turned-tiles
theorem contestTurnedTiles (u v : Rat) (stack : v=u+u+u+u)
    (tileFence : Boundary v u=50) : Boundary (v+u) v=90 := by
  --! brick
  have unitSize : u=5 := by rw [boundaryDouble,stack] at tileFence; grind
  --! brick
  have longSide : v=20 := by rw [stack,unitSize]; grind
  --! brick
  rw [boundaryDouble,longSide,unitSize]
  grind

--! level contest-midpoint-patch
theorem contestMidpointPatch (ae eb bd dc patch whole offcut : Rat)
    (horizontal : ae+eb=20) (vertical : bd+dc=16) (firstMid : ae=eb) (secondMid : bd=dc)
    (direct : TriangleArea patch ae bd) (outer : TriangleArea whole 20 bd)
    (endPiece : TriangleArea offcut eb bd) (cut : Decomposes whole patch offcut) : patch=40 := by
  --! brick
  have base : ae=10 := by grind
  --! brick
  have height : bd=8 := by grind
  --! brick
  exact (areaValueRat direct).trans (by rw [base,height]; grind)

--! level contest-angle-at-flag
theorem contestAngleAtFlag {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (S₀ Q R : P)
    (q r apex : Rat) (legs : g.length S₀ Q=g.length S₀ R)
    (leftRead : g.angle S₀ Q R=g.degrees q) (rightRead : g.angle S₀ R Q=g.degrees r)
    (straight : 128+q=180) (triangleSum : q+r+apex=180) : apex=76 := by
  --! brick
  have angles := rules.equalBaseAngles legs
  --! brick
  have same : q=r := rules.equalDegrees (leftRead.symm.trans (angles.trans rightRead))
  --! brick
  rw [← same] at triangleSum
  exact (show apex=76 from by grind)

--! level contest-diagonal-walk
theorem contestDiagonalWalk {P L S T : Type} (g : Plane P L S T) (rules : Rules g)
    (metric : StraightMetric g) (A B C : P) (d walk : Rat) (positive : 0≤d)
    (right : g.angle A B C=g.degrees 90) (wide : g.length B A=g.unit 6)
    (tall : g.length B C=g.unit 8) (slant : g.length A C=g.unit d)
    (trail : walk=d+6+8+6) : walk=30 := by
  --! brick
  have squares := metric.squaresOfRight right wide tall slant
  --! brick
  have diagonal : d=10 := sameNonnegativeSquare positive (by grind) (squares.symm.trans (by grind))
  --! brick
  rw [trail,diagonal]
  grind

end Geometry.Exercises
