import EuclidGeometry

open Geometry Geometry.Measure

namespace Geometry.Exercises

--! level elements-equal-angles
theorem elementsEqualAngles {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B C : P)
    (proper₁ : Proper g ⟨B,C,A⟩) (angles : g.angle A B C=g.angle A C B) :
    g.length A B=g.length A C := by
  --! brick
  have baseAngles := rules.turnAngle angles
  --! brick
  have mirror := rules.asa proper₁ (properSwap proper₁) baseAngles (rules.lengthReverse B C) baseAngles.symm
  --! brick
  exact mirror.thirdSide

--! level elements-half-segment
theorem elementsHalfSegment {P L S T : Type} (g : Plane P L S T) (rules : Rules g) (A B X M : P)
    (onBase : g.between A M B) (sides : g.length A X=g.length B X) (bisect : Bisects g A X B M) :
    IsMidpoint g M A B := by
  --! brick
  have angles : g.angle A X M=g.angle B X M := bisect.trans (rules.angleReverse M X B)
  --! brick
  have pair := rules.sas sides angles (rfl : g.length X M=g.length X M)
  --! brick
  exact ⟨onBase,(rules.lengthReverse A M).trans pair.thirdSide⟩

--! level elements-erect-perpendicular
theorem elementsErectPerpendicular {P L S T : Type} (g : Plane P L S T) (rules : Rules g)
    (A B M X : P) (onBase : g.between A M B) (apart : X≠M) (halves : g.length A M=g.length B M)
    (arcs : g.length X A=g.length X B) : g.perpendicular (g.line M X) (g.line A B) := by
  --! brick
  have shared : g.length M X=g.length M X := rfl
  --! brick
  have pair := rules.sss arcs halves shared
  --! brick
  exact rules.perpOfBisectedStraight onBase apart pair.lastAngle

--! level elements-cut-square
theorem elementsCutSquare {K : Type} [Lean.Grind.CommRing K] (a b whole p q strip turned : K)
    (twoCuts : whole=p+strip+turned+q) (first : p=RectArea a a) (last : q=RectArea b b)
    (row : strip=RectArea a b) (column : turned=RectArea b a)
    (outer : whole=RectArea (a+b) (a+b)) : whole=a*a+2*(a*b)+b*b := by
  --! brick
  have strips : strip+turned=2*(a*b) := by unfold RectArea at row column; grind
  --! brick
  calc
    whole = p+(strip+turned)+q := by rw [twoCuts]; grind
    _ = a*a+2*(a*b)+b*b := by rw [strips,first,last]

--! level elements-same-arc
theorem elementsSameArc {P L S T : Type} (g : Plane P L S T) (turn : AngleScale g)
    (circle : Circle P S) (A B X Y Z : P) (arc : SeenArc g turn circle A B)
    (atX : arc.sees X) (atY : arc.sees Y) (otherArc : ¬arc.sees Z) : g.angle A X B=g.angle A Y B := by
  --! brick
  have sameDouble := (arc.inscribed atX).trans (arc.inscribed atY).symm
  --! brick
  exact turn.cancelDouble sameDouble

--! level elements-chord-product
theorem elementsChordProduct {P L S T : Type} (g : Plane P L S T) (rules : Rules g)
    (turn : AngleScale g) {K : Type} [Lean.Grind.Field K] (scale : Magnitudes g K)
    (circle : Circle P S) (A B C D E : P)
    (ab : g.between A E B) (cd : g.between C E D)
    (first : Proper g ⟨E,A,C⟩) (second : Proper g ⟨E,D,B⟩)
    (arcBC : SeenArc g turn circle B C) (atA : arcBC.sees A) (atD : arcBC.sees D)
    (arcAD : SeenArc g turn circle A D) (atC : arcAD.sees C) (atB : arcAD.sees B)
    (a b c d : K) (ea : scale.length (g.length E A)=a) (eb : scale.length (g.length E B)=b)
    (ec : scale.length (g.length E C)=c) (ed : scale.length (g.length E D)=d) : a*b=c*d := by
  --! brick
  have atEnds := turn.onRays ab (rules.betweenReverse cd)
    ((arcBC.equalAngles atA atD).trans (rules.angleReverse B D C))
  --! brick
  have atOthers := turn.onRays cd (rules.betweenReverse ab)
    ((rules.angleReverse D C A).trans (arcAD.equalAngles atC atB))
  --! brick
  have triangles := rules.aaAtEnds first second atEnds atOthers
  --! brick
  exact (scale.sides triangles ea ed ec eb).symm.trans (Lean.Grind.CommRing.mul_comm d c)

--! level elements-bisector-ratio
theorem elementsBisectorRatio {P L S T : Type} (g : Plane P L S T) (rules : Rules g)
    {K : Type} [Lean.Grind.Field K] (scale : Magnitudes g K) (A B C D : P)
    (inside : g.insideAngle B A C D) (onBase : g.between B D C) (p q u v h k m left right : K)
    (height : h≠0) (uNe : u≠0) (vNe : v≠0)
    (bd : B≠D) (dc : D≠C) (ab : A≠B) (ac : A≠C)
    (bdRead : scale.length (g.length B D)=p) (dcRead : scale.length (g.length D C)=q)
    (abRead : scale.length (g.length A B)=u) (acRead : scale.length (g.length A C)=v)
    (aboveLeft : scale.length (g.lineDistance A (g.line B D))=h)
    (aboveRight : scale.length (g.lineDistance A (g.line D C))=h)
    (firstArea : scale.area (g.area ⟨B,D,A⟩)=left) (secondArea : scale.area (g.area ⟨D,C,A⟩)=right)
    (firstFoot : scale.length (g.lineDistance D (g.line A B))=k)
    (secondFoot : scale.length (g.lineDistance D (g.line A C))=m) :
    Bisects g B A C D ↔ p*v=q*u := by
  --! brick
  have byFeet : Bisects g B A C D ↔ k=m :=
    (rules.angleLocus inside).trans (scale.sameReadings firstFoot secondFoot)
  --! brick
  have baseLeft := scale.measureTriangle rules bd bdRead aboveLeft firstArea
  have baseRight := scale.measureTriangle rules dc dcRead aboveRight secondArea
  --! brick
  have sideLeft := scale.measureTriangle rules ab abRead firstFoot ((congrArg scale.area (rules.areaCycle A B D)).trans firstArea)
  have sideRight := scale.measureTriangle rules ac acRead secondFoot ((congrArg scale.area (rules.areaReverse A C D)).trans secondArea)
  --! brick
  have byArea := equalHeightsIffRatio height uNe vNe baseLeft baseRight sideLeft sideRight
  --! brick
  exact byFeet.trans byArea

--! level elements-altitude-similar
theorem elementsAltitudeSimilar {P L S T : Type} (g : Plane P L S T) (rules : Rules g)
    (turn : AngleScale g) (A B C D : P) (onBase : g.between B D C)
    (large : Proper g ⟨A,B,C⟩) (left : Proper g ⟨D,B,A⟩) (right : Proper g ⟨D,A,C⟩)
    (vertex : g.angle B A C=g.degrees 90) (footLeft : g.angle B D A=g.degrees 90)
    (footRight : g.angle A D C=g.degrees 90) :
    Similar g ⟨D,B,A⟩ ⟨A,B,C⟩ ∧ Similar g ⟨D,A,C⟩ ⟨A,B,C⟩ ∧ Similar g ⟨D,B,A⟩ ⟨D,A,C⟩ := by
  --! brick
  have atB := (turn.along (x:=A) onBase).symm.trans (rules.angleReverse C B A)
  have first := rules.aaAtStart left large (footLeft.trans vertex.symm) atB
  --! brick
  have atC := (turn.along (x:=A) (rules.betweenReverse onBase)).symm.trans (rules.angleReverse B C A)
  have second := rules.aa right large (footRight.trans vertex.symm) atC
  --! brick
  exact ⟨first,second,first.trans second.symm⟩

end Geometry.Exercises
