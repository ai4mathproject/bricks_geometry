module

@[expose] public section

/-!
# Elementary plane geometry

A synthetic vocabulary independent of coordinates. Lengths and angles are separate
types. Exact rational measurements name values in those types; neither all lengths
nor all angles of the plane are required to be rational. The fields of `Rules`
are the general Euclidean results available to a pupil. Theorems below are
derived from them. Exercise solutions and diagram-specific assumptions do not
belong to this module.
-/
namespace Geometry

structure Triangle (Point : Type) where
  first : Point
  middle : Point
  last : Point

structure Plane (Point Line Length Angle : Type) where
  line : Point → Point → Line
  onLine : Point → Line → Prop
  length : Point → Point → Length
  angle : Point → Point → Point → Angle
  parallel : Line → Line → Prop
  perpendicular : Line → Line → Prop
  oppositeSides : Line → Point → Point → Prop
  between : Point → Point → Point → Prop
  insideAngle : Point → Point → Point → Point → Prop
  unit : Rat → Length
  degrees : Rat → Angle
  midpoint : Point → Point → Point
  bisector : Point → Point → Line
  lineDistance : Point → Line → Length
  reflection : Line → Point → Point
  Area : Type
  area : Triangle Point → Area
  areaUnit : Rat → Area
  triangleMeasure : Length → Length → Area

variable {P L S T : Type} (g : Plane P L S T)

def Collinear (a b c : P) := ∃ l, g.onLine a l ∧ g.onLine b l ∧ g.onLine c l
theorem Collinear.swap {g : Plane P L S T} {a b c : P} (h : Collinear g a b c) : Collinear g b a c :=
  let ⟨l,ha,hb,hc⟩ := h; ⟨l,hb,ha,hc⟩
theorem Collinear.cycle {g : Plane P L S T} {a b c : P} (h : Collinear g a b c) : Collinear g b c a :=
  let ⟨l,ha,hb,hc⟩ := h; ⟨l,hb,hc,ha⟩
def Proper (t : Triangle P) := ¬ Collinear g t.first t.middle t.last
def IsMidpoint (m a b : P) := g.between a m b ∧ g.length a m = g.length m b
def Bisects (a o b x : P) := g.angle a o x = g.angle x o b

structure Circle (Point Length : Type) where
  centre : Point
  radius : Length

def OnCircle (c : Circle P S) (x : P) := g.length c.centre x = c.radius
structure TangentAt (c : Circle P S) (t p : P) : Prop where
  onCircle : OnCircle g c t
  rightAngle : g.angle c.centre t p = g.degrees 90
def IsFoot (x o : P) (l : L) := g.onLine x l ∧ (o = x ∨ g.perpendicular (g.line o x) l)
def Circumcentre (o a b c : P) := g.length o a = g.length o b ∧ g.length o b = g.length o c
def OnAltitude (x a b c : P) := x = a ∨ g.perpendicular (g.line a x) (g.line b c)

structure Congruent (t u : Triangle P) : Prop where
  firstSide : g.length t.first t.middle = g.length u.first u.middle
  secondSide : g.length t.middle t.last = g.length u.middle u.last
  thirdSide : g.length t.last t.first = g.length u.last u.first
  firstAngle : g.angle t.middle t.first t.last = g.angle u.middle u.first u.last
  middleAngle : g.angle t.first t.middle t.last = g.angle u.first u.middle u.last
  lastAngle : g.angle t.first t.last t.middle = g.angle u.first u.last u.middle

/-- The vertex order fixes the correspondence, also for a reflected triangle. -/
structure Similar (t u : Triangle P) : Prop where
  firstAngle : g.angle t.middle t.first t.last = g.angle u.middle u.first u.last
  middleAngle : g.angle t.first t.middle t.last = g.angle u.first u.middle u.last
  lastAngle : g.angle t.first t.last t.middle = g.angle u.first u.last u.middle

structure StrictlyConvex (a b c d : P) : Prop where
  abDistinct : a ≠ b
  bcDistinct : b ≠ c
  cdDistinct : c ≠ d
  daDistinct : d ≠ a
  acDistinct : a ≠ c
  bdDistinct : b ≠ d
  acrossAC : g.oppositeSides (g.line a c) b d
  acrossBD : g.oppositeSides (g.line b d) a c

abbrev OppositeParallels (a b c d : P) :=
  g.parallel (g.line a b) (g.line d c) ∧ g.parallel (g.line b c) (g.line a d)
abbrev Parallelogram (a b c d : P) := StrictlyConvex g a b c d ∧ OppositeParallels g a b c d
/-- AB and DC are the nominated bases. This course uses the exclusive definition. -/
abbrev Trapezium (a b c d : P) := StrictlyConvex g a b c d ∧
  g.parallel (g.line a b) (g.line d c) ∧ ¬ g.parallel (g.line a d) (g.line b c)
structure Rectangle (a b c d : P) : Prop extends StrictlyConvex g a b c d where
  atA : g.angle d a b = g.degrees 90
  atB : g.angle a b c = g.degrees 90
  atC : g.angle b c d = g.degrees 90
  atD : g.angle c d a = g.degrees 90
structure Rhombus (a b c d : P) : Prop extends StrictlyConvex g a b c d where
  firstEq : g.length a b = g.length b c
  secondEq : g.length b c = g.length c d
  thirdEq : g.length c d = g.length d a
abbrev Square (a b c d : P) := Rectangle g a b c d ∧ Rhombus g a b c d

/-- Perpendicular feet on the two rays of an angle. The orientation equations say
that the feet are on the rays, not merely on their supporting lines. -/
structure AngleFeet (a o b x f k : P) : Prop where
  footA : IsFoot g f x (g.line o a)
  footB : IsFoot g k x (g.line o b)
  properA : Proper g ⟨o,x,f⟩
  properB : Proper g ⟨o,x,k⟩
  rightA : g.angle o f x = g.degrees 90
  rightB : g.angle o k x = g.degrees 90
  rayA : g.angle f o x = g.angle a o x
  rayB : g.angle k o x = g.angle b o x

/-! The school-level interface uses undirected angles. Opposite-side hypotheses
distinguish alternate interior angles from supplementary angles. Criteria
involving triangle angles have explicit non-collinearity hypotheses. -/
structure Rules (g : Plane P L S T) : Prop where
  lineReverse (a b : P) : g.line a b = g.line b a
  lengthReverse (a b : P) : g.length a b = g.length b a
  angleReverse (a b c : P) : g.angle a b c = g.angle c b a
  uniqueLine {a b : P} {l m : L} : a ≠ b → g.onLine a l → g.onLine a m →
    g.onLine b l → g.onLine b m → l = m
  endpoints {a b : P} : a ≠ b → g.onLine a (g.line a b) ∧ g.onLine b (g.line a b)
  playfair (x : P) (l : L) : ¬ g.onLine x l → ∃ u, (g.onLine x u ∧ g.parallel u l) ∧
    ∀ v, g.onLine x v ∧ g.parallel v l → v = u
  parallelSwap {l m : L} : g.parallel l m → g.parallel m l
  parallelCommon {l m n : L} : l ≠ m → g.parallel l n → g.parallel m n → g.parallel l m
  betweenReverse {a x b : P} : g.between a x b → g.between b x a
  oppositeSwap {l : L} {p q : P} : g.oppositeSides l p q → g.oppositeSides l q p
  alternate {u v p q : P} : u ≠ v → g.oppositeSides (g.line u v) p q →
    (g.parallel (g.line u p) (g.line v q) ↔ g.angle p u v = g.angle q v u)
  properAcross {u v p q : P} : u ≠ v → g.oppositeSides (g.line u v) p q →
    Proper g ⟨p,u,v⟩
  sss {a b c d e f : P} : g.length a b = g.length d e → g.length b c = g.length e f →
    g.length c a = g.length f d → Congruent g ⟨a,b,c⟩ ⟨d,e,f⟩
  sas {a b c d e f : P} : g.length a b = g.length d e → g.angle a b c = g.angle d e f →
    g.length b c = g.length e f → Congruent g ⟨a,b,c⟩ ⟨d,e,f⟩
  asa {a b c d e f : P} : Proper g ⟨a,b,c⟩ → Proper g ⟨d,e,f⟩ →
    g.angle b a c = g.angle e d f → g.length a b = g.length d e →
    g.angle a b c = g.angle d e f → Congruent g ⟨a,b,c⟩ ⟨d,e,f⟩
  rhs {a b c d e f : P} : g.angle b a c = g.degrees 90 → g.angle e d f = g.degrees 90 →
    g.length b c = g.length e f → g.length a b = g.length d e → Congruent g ⟨a,b,c⟩ ⟨d,e,f⟩
  areaByBase {a b : P} (x : P) : a ≠ b →
    g.area ⟨a,b,x⟩ = g.triangleMeasure (g.length a b) (g.lineDistance x (g.line a b))
  areaUnits (b h : Rat) : g.triangleMeasure (g.unit b) (g.unit h) = g.areaUnit (b*h/2)
  railHeight {l rail : L} {x y : P} : g.parallel l rail → g.onLine x rail → g.onLine y rail →
    g.lineDistance x l = g.lineDistance y l
  /-- Unsigned area is independent of the starting vertex and traversal direction. -/
  areaCycle (a b c : P) : g.area ⟨a,b,c⟩=g.area ⟨b,c,a⟩
  areaReverse (a b c : P) : g.area ⟨a,b,c⟩=g.area ⟨c,b,a⟩
  areaOfCongruent {t u : Triangle P} : Congruent g t u → g.area t = g.area u
  thirdAngle {a b c d e f : P} : Proper g ⟨a,b,c⟩ → Proper g ⟨d,e,f⟩ →
    g.angle b a c = g.angle e d f → g.angle a c b = g.angle d f e →
    g.angle a b c = g.angle d e f
  equalAreaUnits {x y : Rat} : g.areaUnit x = g.areaUnit y → x = y
  equalUnits {x y : Rat} : g.unit x = g.unit y → x = y
  equalDegrees {x y : Rat} : g.degrees x = g.degrees y → x = y
  midpointSpec {a b : P} : a ≠ b → IsMidpoint g (g.midpoint a b) a b
  perpAtMid {a b x : P} : a ≠ b → x ≠ g.midpoint a b →
    g.perpendicular (g.line (g.midpoint a b) x) (g.line a b) → g.onLine x (g.bisector a b)
  midpointOnAxis {a b m : P} : a ≠ b → IsMidpoint g m a b → g.onLine m (g.bisector a b)
  axisPerp {a b : P} {l : L} : a ≠ b → g.onLine a l → g.onLine b l →
    g.perpendicular (g.bisector a b) l
  doublePerp {a b t : L} : b ≠ a → g.perpendicular t a → g.perpendicular b t → g.parallel b a
  reflectLength (l : L) (x y : P) :
    g.length (g.reflection l x) (g.reflection l y) = g.length x y
  reflectFixed {l : L} {x : P} : g.onLine x l → g.reflection l x = x
  reflectAxis {a b : P} : a ≠ b → g.reflection (g.bisector a b) a = b
  angleFeet {a o b x : P} : g.insideAngle a o b x →
    (Bisects g a o b x ∨ g.lineDistance x (g.line o a) = g.lineDistance x (g.line o b)) →
    ∃ f k, AngleFeet g a o b x f k
  footLength {x f : P} {l : L} : IsFoot g f x l → g.length x f = g.lineDistance x l
  rightIffPerp {a b c : P} : a ≠ b → c ≠ b →
    (g.angle a b c = g.degrees 90 ↔ g.perpendicular (g.line b a) (g.line b c))
  perpSwap {l m : L} : g.perpendicular l m → g.perpendicular m l
  transferPerp {l m n : L} : g.parallel l m → g.perpendicular l n → g.perpendicular m n
  perpOfBisectedStraight {a m b x : P} : g.between a m b → x ≠ m →
    g.angle x m a = g.angle x m b → g.perpendicular (g.line m x) (g.line a b)
  parallelSupplement {a b c d : P} : StrictlyConvex g a b c d →
    g.parallel (g.line a d) (g.line b c) → ∀ x y : Rat,
    g.angle d a b = g.degrees x → g.angle a b c = g.degrees y → x+y=180

variable {g}

theorem IsMidpoint.symm (r : Rules g) {m a b : P} (h : IsMidpoint g m a b) : IsMidpoint g m b a :=
  ⟨r.betweenReverse h.1, (r.lengthReverse b m).trans (h.2.symm.trans (r.lengthReverse a m))⟩

theorem Rules.parallelComm (r : Rules g) (l m : L) : g.parallel l m ↔ g.parallel m l :=
  ⟨r.parallelSwap,r.parallelSwap⟩
theorem Rules.oppositeComm (r : Rules g) (l : L) (p q : P) :
    g.oppositeSides l p q ↔ g.oppositeSides l q p := ⟨r.oppositeSwap,r.oppositeSwap⟩

theorem Rules.otherAlternate (r : Rules g) {u v p q : P}
    (distinct : u ≠ v) (across : g.oppositeSides (g.line u v) p q) :
    g.parallel (g.line p v) (g.line u q) ↔ g.angle p v u = g.angle q u v := by
  rw [r.lineReverse p v]
  exact r.alternate distinct.symm (by rw [r.lineReverse v u]; exact across)

theorem Congruent.symm {t u : Triangle P} (h : Congruent g t u) : Congruent g u t :=
  ⟨h.firstSide.symm, h.secondSide.symm, h.thirdSide.symm,
   h.firstAngle.symm, h.middleAngle.symm, h.lastAngle.symm⟩

theorem Rules.areaSwapTail (r : Rules g) (a b c : P) : g.area ⟨a,b,c⟩=g.area ⟨a,c,b⟩ :=
  (r.areaCycle a b c).trans (r.areaReverse b c a)
theorem Rules.turnAngle (r : Rules g) {a b c d e f : P}
    (h : g.angle a b c = g.angle d e f) : g.angle c b a = g.angle f e d :=
  (r.angleReverse c b a).trans (h.trans (r.angleReverse d e f))

theorem Congruent.rotate (r : Rules g) {a b c d e f : P}
    (h : Congruent g ⟨a,b,c⟩ ⟨d,e,f⟩) : Congruent g ⟨b,c,a⟩ ⟨e,f,d⟩ :=
  ⟨h.secondSide,h.thirdSide,h.firstSide,r.turnAngle h.middleAngle,
   r.turnAngle h.lastAngle,h.firstAngle⟩

theorem Congruent.reverse (r : Rules g) {a b c d e f : P}
    (h : Congruent g ⟨a,b,c⟩ ⟨d,e,f⟩) : Congruent g ⟨c,b,a⟩ ⟨f,e,d⟩ :=
  ⟨(r.lengthReverse c b).trans (h.secondSide.trans (r.lengthReverse e f)),
   (r.lengthReverse b a).trans (h.firstSide.trans (r.lengthReverse d e)),
   (r.lengthReverse a c).trans (h.thirdSide.trans (r.lengthReverse f d)),
   r.turnAngle h.lastAngle,r.turnAngle h.middleAngle,r.turnAngle h.firstAngle⟩

theorem Rules.sasAtFirst (r : Rules g) {a b c d e f : P}
    (side : g.length a b = g.length d e) (included : g.angle b a c = g.angle e d f)
    (arm : g.length a c = g.length d f) : Congruent g ⟨a,b,c⟩ ⟨d,e,f⟩ := by
  have h := r.sas ((r.lengthReverse b a).trans (side.trans (r.lengthReverse d e))) included arm
  exact Congruent.rotate r (Congruent.reverse r h)

theorem properSwap {a b c : P} (h : Proper g ⟨a,b,c⟩) : Proper g ⟨b,a,c⟩ :=
  fun ⟨l,hb,ha,hc⟩ => h ⟨l,ha,hb,hc⟩
theorem properCycle {a b c : P} (h : Proper g ⟨a,b,c⟩) : Proper g ⟨b,c,a⟩ :=
  fun ⟨l,hb,hc,ha⟩ => h ⟨l,ha,hb,hc⟩

theorem Rules.aas (r : Rules g) {a b c d e f : P}
    (h₁ : Proper g ⟨a,b,c⟩) (h₂ : Proper g ⟨d,e,f⟩)
    (ha : g.angle b a c = g.angle e d f) (hc : g.angle a c b = g.angle d f e)
    (side : g.length a b = g.length d e) : Congruent g ⟨a,b,c⟩ ⟨d,e,f⟩ :=
  r.asa h₁ h₂ ha side (r.thirdAngle h₁ h₂ ha hc)

theorem Rules.diagonalTriangles (r : Rules g) {a b c d : P} (q : StrictlyConvex g a b c d) :
    Proper g ⟨a,c,b⟩ ∧ Proper g ⟨c,a,d⟩ := by
  constructor
  · exact properCycle (r.properAcross q.acDistinct q.acrossAC)
  · apply properCycle
    exact r.properAcross q.acDistinct.symm (by rw [r.lineReverse c a]; exact r.oppositeSwap q.acrossAC)

theorem Rules.parallelogramDiagonal (r : Rules g) {a b c d : P} (q : StrictlyConvex g a b c d)
    (l : g.parallel (g.line a b) (g.line d c)) (m : g.parallel (g.line b c) (g.line a d)) :
    Congruent g ⟨a,c,b⟩ ⟨c,a,d⟩ := by
  have first := (r.alternate q.acDistinct q.acrossAC).mp (by rw [r.lineReverse c d]; exact l)
  have second := (r.otherAlternate q.acDistinct q.acrossAC).mp m
  have tris := r.diagonalTriangles q
  exact r.asa tris.1 tris.2 (r.turnAngle first) (r.lengthReverse a c) (r.turnAngle second)

theorem Rules.sameBaseOnRail (r : Rules g) {a b x y : P} {rail : L} (ab : a ≠ b)
    (parallel : g.parallel (g.line a b) rail) (first : g.onLine x rail) (second : g.onLine y rail) :
    g.area ⟨a,b,x⟩ = g.area ⟨a,b,y⟩ := by
  rw [r.areaByBase x ab,r.areaByBase y ab,r.railHeight parallel first second]

theorem Rules.rectangleOfRight (r : Rules g) {a b c d : P} (p : Parallelogram g a b c d)
    (corner : g.angle d a b=g.degrees 90) : Rectangle g a b c d := by
  obtain ⟨q,ab,bc⟩ := p
  have aPerp := (r.rightIffPerp q.daDistinct q.abDistinct.symm).mp corner
  have bPerp := r.perpSwap (r.transferPerp (r.parallelSwap bc) aPerp)
  have dPerp := r.transferPerp ab (r.perpSwap aPerp)
  have cPerp := r.transferPerp ab bPerp
  refine ⟨q,corner,(r.rightIffPerp q.abDistinct q.bcDistinct.symm).mpr ?_,
    (r.rightIffPerp q.bcDistinct q.cdDistinct.symm).mpr ?_,
    (r.rightIffPerp q.cdDistinct q.daDistinct.symm).mpr ?_⟩
  · simpa only [r.lineReverse] using bPerp
  · simpa only [r.lineReverse] using r.perpSwap cPerp
  · simpa only [r.lineReverse] using dPerp

theorem Rules.bisectorLocus (r : Rules g) {a b x : P} (ab : a ≠ b) :
    g.onLine x (g.bisector a b) ↔ g.length x a = g.length x b := by
  constructor
  · intro on
    simpa only [r.reflectFixed on,r.reflectAxis ab] using (r.reflectLength (g.bisector a b) x a).symm
  · intro equidistant
    let m := g.midpoint a b
    have mid : IsMidpoint g m a b := r.midpointSpec ab
    by_cases same : x=m
    · exact same ▸ r.midpointOnAxis ab mid
    · have matched := r.sss equidistant (mid.2.trans (r.lengthReverse m b))
          (rfl : g.length m x = g.length m x)
      exact r.perpAtMid ab same (r.perpOfBisectedStraight mid.1 same matched.lastAngle)

theorem Rules.angleLocus (r : Rules g) {a o b x : P} (inside : g.insideAngle a o b x) :
    Bisects g a o b x ↔ g.lineDistance x (g.line o a) = g.lineDistance x (g.line o b) := by
  constructor
  · intro bis
    obtain ⟨f,k,feet⟩ := r.angleFeet inside (Or.inl bis)
    have atO := feet.rayA.trans (bis.trans ((r.angleReverse x o b).trans feet.rayB.symm))
    have matched := r.aas feet.properA feet.properB (r.turnAngle atO)
      (feet.rightA.trans feet.rightB.symm) (rfl : g.length o x = g.length o x)
    exact (r.footLength feet.footA).symm.trans (matched.secondSide.trans (r.footLength feet.footB))
  · intro distances
    obtain ⟨f,k,feet⟩ := r.angleFeet inside (Or.inr distances)
    have legs := (r.footLength feet.footA).trans (distances.trans (r.footLength feet.footB).symm)
    have matched := r.rhs ((r.angleReverse x f o).trans feet.rightA)
      ((r.angleReverse x k o).trans feet.rightB) (rfl : g.length x o = g.length x o)
      ((r.lengthReverse f x).trans (legs.trans (r.lengthReverse x k)))
    exact feet.rayA.symm.trans (matched.lastAngle.trans (feet.rayB.trans (r.angleReverse b o x)))

theorem Rules.twoBisectors (r : Rules g) {a b c o : P} (ab : a ≠ b) (bc : b ≠ c)
    (ha : g.onLine o (g.bisector a b)) (hb : g.onLine o (g.bisector b c)) :
    Circumcentre g o a b c := ⟨(r.bisectorLocus ab).mp ha, (r.bisectorLocus bc).mp hb⟩

theorem Rules.thirdBisector (r : Rules g) {a b c o : P} (ac : a ≠ c)
    (centre : Circumcentre g o a b c) : g.onLine o (g.bisector a c) :=
  (r.bisectorLocus ac).mpr (centre.1.trans centre.2)

theorem Rules.equalBaseAngles (r : Rules g) {a b c : P}
    (legs : g.length a b = g.length a c) : g.angle a b c = g.angle a c b := by
  have reverseLegs := (r.lengthReverse c a).trans (legs.symm.trans (r.lengthReverse a b))
  exact (r.sss legs (r.lengthReverse b c) reverseLegs).middleAngle

/-- An aligned protractor reads from its zero ray. -/
structure ProtractorReading (Point : Type) where
  vertex : Point
  zeroArm : Point
  otherArm : Point
  tick : Nat
def ProtractorReading.measures {Point : Type} (r : ProtractorReading Point) (a b c : Point) (v : Nat) :=
  (r.vertex=b ∧ ((r.zeroArm=a ∧ r.otherArm=c) ∨ (r.zeroArm=c ∧ r.otherArm=a))) ∧ v=r.tick

structure AngleScale (g : Plane P L S T) where
  add : T → T → T
  assoc (a b c : T) : add (add a b) c = add a (add b c)
  comm (a b : T) : add a b = add b a
  cancelDouble {a b : T} : add a a = add b b → a=b
  straight : add (g.degrees 90) (g.degrees 90) = g.degrees 180
  triangleSum {a b c : P} : Proper g ⟨a,b,c⟩ →
    add (g.angle b a c) (add (g.angle a c b) (g.angle a b c)) = g.degrees 180
  split {a m b x : P} : Proper g ⟨a,b,x⟩ → g.between a m b →
    g.angle a x b = add (g.angle a x m) (g.angle m x b)
  along {a m b x : P} : g.between a m b → g.angle b a x = g.angle m a x
  reverseBetween {a m b : P} : g.between a m b → g.between b m a

theorem AngleScale.leftComm (s : AngleScale g) (a b c : T) :
    s.add a (s.add b c) = s.add b (s.add a c) := by
  rw [← s.assoc, s.comm a b, s.assoc]

/-- Regroup the corner angles, without restricting their measures to rational degrees. -/
theorem AngleScale.twiceInscribed (s : AngleScale g) (r : Rules g) {a o b x : P}
    (diam : g.between a o b) (tri : Proper g ⟨a,b,x⟩) (left : g.length o a = g.length o x)
    (right : g.length o b = g.length o x) :
    s.add (g.angle a x b) (g.angle a x b) = g.degrees 180 := by
  have l := (s.along (x:=x) diam).trans ((r.equalBaseAngles left).trans (r.angleReverse o x a))
  have h := (s.along (x:=x) (s.reverseBetween diam)).trans (r.equalBaseAngles right)
  have sum := s.triangleSum tri
  rw [l,h,s.split tri diam] at sum
  rw [s.split tri diam]
  simpa only [s.assoc,s.comm,s.leftComm] using sum

namespace Measure
abbrev SegmentSum (u v : Nat) := u+v
abbrev EqualLengths {S : Type} (u v : S) := u = v
abbrev AngleMatch {T : Type} (u v : T) := u=v
abbrev AngleSum (a b c : Nat) := a+b+c=180
/-- Area arithmetic uses exact measurements; a triangle need not have integral area. -/
abbrev TriangleArea {α : Type} [OfNat α 2] [Mul α] (area base height : α) :=
  2 * area = base * height
abbrev TrapeziumArea {K : Type} [Lean.Grind.CommRing K] (area a b height : K) := 2 * area = (a+b)*height
abbrev Decomposes {α : Type} [Add α] (whole left right : α) := whole = left + right
abbrev Supplementary {α : Type} [Add α] [OfNat α 180] (a b : α) := a+b=180
abbrev RightSquare {α : Type} [Add α] [Mul α] (hypSq a b : α) := hypSq=a*a+b*b
abbrev RectArea {α : Type} [Mul α] (a b : α) := a*b
abbrev Boundary {K : Type} [Add K] (a b : K) := a+b+a+b

theorem halves {K : Type} [Lean.Grind.CommRing K] {x y z : K} (h : x=y) (s : x+y=z) : 2*x=z := by grind
theorem addTriangles {K : Type} [Lean.Grind.CommRing K] {p q a b h : K} (l : TriangleArea p a h) (r : TriangleArea q b h) :
    TriangleArea (p+q) (a+b) h := by unfold TriangleArea at *; grind
theorem removeTriangle {K : Type} [Lean.Grind.CommRing K] {x e b h u : K} (s : 2*x+2*e=b*h+u*h)
    (extra : TriangleArea e u h) : TriangleArea x b h := by unfold TriangleArea at *; grind
theorem cancelDouble {x y : Rat} (e : 2*x=2*y) : x=y := by grind
theorem joinHalves {K : Type} [Lean.Grind.CommRing K] {w x y z : K} (s : Decomposes w x y) (e : x=y) (h : 2*x=z) :
    w=z := by unfold Decomposes at s; grind
theorem sameBaseHeight {a b base h : Rat}
    (left : TriangleArea a base h) (right : TriangleArea b base h) : a=b :=
  cancelDouble (left.trans right.symm)
theorem cancelPiece {K : Type} [Lean.Grind.CommRing K] {x y k : K} (e : k+x=k+y) : x=y := by grind
theorem halveTurn {a c : Nat} (h : (a+a)+(c+c)=360) : a+c=180 := by omega

theorem doubledEq {x k : Rat} (h : 2*x=2*k) : x=k := cancelDouble h
theorem sameNonnegativeSquare {x y : Rat} (hx : 0 ≤ x) (hy : 0 ≤ y)
    (h : x*x=y*y) : x=y := by
  have z : (x-y)*(x+y)=0 := by grind
  have branches : x-y=0 ∨ x+y=0 := by grind
  rcases branches with a | b <;> grind

theorem cancelFactor {K : Type} [Lean.Grind.Field K] {x y n : K} (nonzero : n ≠ 0) (h : x*n=y*n) : x=y := by grind

abbrev RulerReading (start finish length : Nat) := start + length = finish
abbrev Scaled {α : Type} [Mul α] (factor before after : α) := after = factor * before
abbrev InRatio {α : Type} [Mul α] (a b c d : α) := a*d = b*c
abbrev Diameter {α : Type} [Add α] (d r : α) := d=r+r
abbrev RightDegrees : Nat := 90
abbrev UnitSquareCount (rows columns : Nat) := rows*columns
abbrev OnRightRay (a x : Nat) := a ≤ x
abbrev InInterval (a b x : Nat) := a ≤ x ∧ x ≤ b
abbrev OrderedThree (a x b : Nat) := a < x ∧ x < b
abbrev DiagonalArea {K : Type} [Lean.Grind.CommRing K] (area p q : K) := 2*area=p*q
abbrev InscribedArc (angle arc : Nat) := angle+angle=arc

theorem trapeziumByDiagonal {K : Type} [Lean.Grind.CommRing K] {area p q a b h : K}
    (cut : Decomposes area p q) (upper : TriangleArea p a h) (lower : TriangleArea q b h) :
    TrapeziumArea area a b h := cut ▸ addTriangles upper lower

theorem rhombusByDiagonals {K : Type} [Lean.Grind.CommRing K] {area p q d e h k : K}
    (cut : Decomposes area p q) (upper : TriangleArea p d h) (lower : TriangleArea q d k)
    (heights : h+k=e) : DiagonalArea area d e := by
  unfold Decomposes at cut
  unfold TriangleArea at upper lower
  unfold DiagonalArea
  grind

/-- Readings on an increasing ruler measure unit intervals between its marks. -/
theorem rulerDifference {a b x : Nat} (reading : RulerReading a b x) : x = b-a := by
  unfold RulerReading at reading
  omega

theorem rectProduct {K : Type} [Mul K] {s a b : K} (h : s = RectArea a b) : s=a*b := h
theorem boundaryPairs (a b : Nat) : Boundary a b=2*(a+b) := by unfold Boundary; omega
theorem sumOfParts {K : Type} [Add K] {w a b : K} (h : Decomposes w a b) : w=a+b := h
theorem remainderNat {w a b : Nat} (h : Decomposes w a b) : a=w-b := by unfold Decomposes at h; omega
theorem remainderRat {w a b : Rat} (h : Decomposes w a b) : a=w-b := by unfold Decomposes at h; grind
theorem supplementOther {a b : Nat} (h : Supplementary a b) : b=180-a := by unfold Supplementary at h; omega
theorem halfOfEqualParts {w a b : Nat} (h : Decomposes w a b) (equal : a=b) : a=w/2 := by
  unfold Decomposes at h; omega
theorem equalSupplements {a b n : Nat} (x : Supplementary a n) (y : Supplementary b n) : a=b :=
  Nat.add_right_cancel (x.trans y.symm)
theorem triangleTurn {a b c : Nat} (h : AngleSum a b c) : a+b+c=180 := h
theorem scaledValue {K : Type} [Mul K] {k a b : K} (h : Scaled k a b) : b=k*a := h
theorem diameterTwice {d r : Nat} (h : Diameter d r) : d=2*r := by unfold Diameter at h; omega
theorem areaValueRat {s b h : Rat} (formula : TriangleArea s b h) : s=b*h/2 := by
  unfold TriangleArea at formula; grind
theorem areaValueNat {s b h : Nat} (formula : TriangleArea s b h) : s=b*h/2 := by
  unfold TriangleArea at formula; omega
theorem triangleFromDouble {s b h : Rat} (equation : 2*s=b*h) : TriangleArea s b h := equation
theorem parallelogramFromDouble {s b h : Rat} (equation : 2*s=2*(b*h)) : s=b*h := cancelDouble equation
theorem swapTrapezium {s a b h : Rat} (p : TrapeziumArea s b a h) : TrapeziumArea s a b h := by
  unfold TrapeziumArea at *; grind
theorem trapeziumValue {s a b h : Rat} (p : TrapeziumArea s a b h) : s=(a+b)*h/2 := by
  unfold TrapeziumArea at p; grind
theorem swapDiagonals {s d e : Rat} (p : DiagonalArea s e d) : DiagonalArea s d e := by
  unfold DiagonalArea at *; grind
theorem diagonalValue {s d e : Rat} (p : DiagonalArea s d e) : s=d*e/2 := by
  unfold DiagonalArea at p; grind

theorem reverseOrder {a m b : Nat} (h : OrderedThree a m b) : b>m ∧ m>a := ⟨h.2,h.1⟩
theorem beyondSegment {a b x : Nat} (forward : a ≤ b) (past : b < x) :
    OnRightRay a x ∧ ¬ InInterval a b x := ⟨by unfold OnRightRay; omega,fun h => (by omega : ¬ x≤b) h.2⟩
theorem equalAngleValue {x y : Nat} (h : AngleMatch x y) : x=y := h
theorem missingInterior {a b c : Nat} (h : AngleSum a b c) : c=180-(a+b) := by unfold AngleSum at h; omega
theorem exteriorFromSums {a b c e : Nat} (inside : AngleSum a b c) (outside : Supplementary e c) :
    e=a+b := Nat.add_right_cancel (outside.trans inside.symm)
theorem innerDissection {s l r u v h : Rat} (cut : Decomposes s l r)
    (left : TriangleArea l u h) (right : TriangleArea r v h) : TriangleArea s (u+v) h :=
  cut ▸ addTriangles left right
theorem outerDissection {s extra b u h : Rat} (larger : TriangleArea (s+extra) (b+u) h)
    (little : TriangleArea extra u h) : TriangleArea s b h := by unfold TriangleArea at *; grind
theorem equalRemainders {K : Type} [Lean.Grind.CommRing K] {x y k m : K}
    (removed : k=m) (wholes : x+k=y+m) : x=y := by grind
theorem equalRemaindersNat {x y k m : Nat} (removed : k=m) (wholes : x+k=y+m) : x=y := by omega
theorem reassemble {K : Type} [Lean.Grind.CommRing K] {a b fixed cut placed : K}
    (before : Decomposes a fixed cut) (after : Decomposes b fixed placed) (move : cut=placed) : a=b :=
  before.trans ((congrArg (fun x => fixed+x) move).trans after.symm)
theorem scaleRatio {left right unit p q : Rat} (a : Scaled p unit left) (b : Scaled q unit right) :
    p*right=q*left := by unfold Scaled at *; grind
theorem squaredScale {s base height small b h k : Nat}
    (original : TriangleArea small b h) (large : TriangleArea s base height)
    (largerBase : Scaled k b base) (largerHeight : Scaled k h height) : s=(k*k)*small := by
  unfold TriangleArea at original large; unfold Scaled at largerBase largerHeight
  have doubled : 2*s=2*((k*k)*small) := by grind
  omega
theorem cancelTiles {u v w tiles whole : Nat} (a : whole=u+tiles+v)
    (b : Decomposes whole w tiles) : w=u+v := by unfold Decomposes at b; omega
theorem inscribedOpposite {a b arc other : Nat} (one : InscribedArc a arc) (two : InscribedArc b other)
    (full : arc+other=360) : a+b=180 := by
  apply halveTurn
  change a+a=arc at one; change b+b=other at two
  rw [one,two]; exact full
theorem annulusInPiUnits {ring outer inner : Nat} (cut : Decomposes (outer*outer) ring (inner*inner)) :
    ring=outer*outer-inner*inner := remainderNat cut
theorem recoverDiagonal {s d e : Rat} (h : DiagonalArea s d e) (nonzero : e≠0) : d=(2*s)/e := by
  unfold DiagonalArea at h; grind
theorem inscribedRadius {r s perimeter : Nat} (positive : 0<perimeter)
    (halves : TriangleArea s perimeter r) : r=2*s/perimeter := by
  unfold TriangleArea at halves; rw [halves,Nat.mul_comm]; exact (Nat.mul_div_cancel r positive).symm

theorem cancelLeading {a x y : Rat} (nonzero : a≠0) (h : a*x=a*y) : x=y := by grind

theorem hypotenuseSquare {s a b : Nat} (h : RightSquare s a b) : s=a*a+b*b := h

/-- A circumference expressed in units of π has coefficient equal to the diameter. -/
abbrev CircumferenceInPi (coefficient diameter : Rat) := coefficient=diameter
theorem circumferenceScale {c d C D k : Rat} (first : CircumferenceInPi c d)
    (second : CircumferenceInPi C D) (relative : Scaled k d D) : Scaled k c C :=
  second.trans (relative.trans (congrArg (fun z => k*z) first.symm))

theorem fanWithCommonHeight {area x y z a b c h : Nat} (pieces : area=x+y+z)
    (one : TriangleArea x a h) (two : TriangleArea y b h) (three : TriangleArea z c h) :
    TriangleArea area (a+b+c) h := by
  unfold TriangleArea at *; rw [pieces,Nat.mul_add,Nat.mul_add,one,two,three,Nat.add_mul,Nat.add_mul]

end Measure

structure Isometry (g : Plane P L S T) where
  map : P → P
  preserves (x y : P) : g.length (map x) (map y) = g.length x y

theorem Isometry.onCircle {g : Plane P L S T} (f : Isometry g) {c : Circle P S} {x : P}
    (fixed : f.map c.centre = c.centre) (on : OnCircle g c x) : OnCircle g c (f.map x) := by
  show g.length c.centre (f.map x) = c.radius
  rw [← fixed]; exact (f.preserves c.centre x).trans on

def Rules.mirror (r : Rules g) (l : L) : Isometry g := ⟨g.reflection l,r.reflectLength l⟩

structure Dilatation (g : Plane P L S T) where
  map : P → P
  scale : S → S
  measures (x y : P) : g.length (map x) (map y) = scale (g.length x y)

def Dilatation.imageCircle {g : Plane P L S T} (f : Dilatation g) (c : Circle P S) :
    Circle P S := ⟨f.map c.centre,f.scale c.radius⟩

theorem Dilatation.onCircle {g : Plane P L S T} (f : Dilatation g) {c : Circle P S} {x : P}
    (on : OnCircle g c x) : OnCircle g (f.imageCircle c) (f.map x) :=
  (f.measures c.centre x).trans (congrArg f.scale on)

structure HalfDilatation (g : Plane P L S T) (centre : P) extends Dilatation g where
  halfway (p : P) : map p = g.midpoint centre p
  halfUnit (r : Rat) : scale (g.unit r) = g.unit (r/2)

structure StraightMetric (g : Plane P L S T) : Prop where
  squaresOfRight {a b c : P} {u v w : Rat} : g.angle b a c = g.degrees 90 →
    g.length a b = g.unit u → g.length a c = g.unit v → g.length b c = g.unit w → u*u+v*v=w*w
  rightOfSquares {a b c : P} {u v w : Rat} : Proper g ⟨a,b,c⟩ →
    g.length a b = g.unit u → g.length a c = g.unit v → g.length b c = g.unit w →
    u*u+v*v=w*w → g.angle b a c = g.degrees 90
  rightHypMidpoint {a b c : P} : Proper g ⟨a,b,c⟩ → g.angle b a c=g.degrees 90 →
    Circumcentre g (g.midpoint b c) a b c
  fartherThanFoot {o t q : P} {l : L} : IsFoot g t o l → g.onLine q l → q ≠ t →
    g.length o q ≠ g.length o t
  greaterSide {a b c : P} {v w u z : Rat} : Proper g ⟨a,b,c⟩ →
    g.angle a c b = g.degrees v → g.angle a b c = g.degrees w →
    g.length a b = g.unit u → g.length a c = g.unit z → v < w → u < z

/-- An affine chart records precisely the midpoint and three-way division arithmetic
used by the median proofs. V can be a real vector space; its coordinates need
not be rational. No result about the concurrence of triangle lines is assumed. -/
structure AffineChart (g : Plane P L S T) (V : Type) [Add V] where
  coordinate : P → V
  injective {p q : P} : coordinate p = coordinate q → p=q
  assoc (a b c : V) : (a+b)+c=a+(b+c)
  comm (a b : V) : a+b=b+a
  thirdCancel {a b : V} : a+(a+a)=b+(b+b) → a=b
  mid (a b : P) : coordinate (g.midpoint a b)+coordinate (g.midpoint a b)=coordinate a+coordinate b
  step : P → P → P
  stepCoord (a b : P) : coordinate (step a b)+(coordinate (step a b)+coordinate (step a b)) =
    coordinate a+(coordinate b+coordinate b)
  stepOn {a b : P} : a ≠ b → g.onLine (step a b) (g.line a b)
  stepLength {a b : P} {v : Rat} : g.length (step a b) b=g.unit v → g.length a (step a b)=g.unit (2*v)

def AffineChart.centroid {V : Type} [Add V] (f : AffineChart g V) (a b c : P) :=
  f.step a (g.midpoint b c)

theorem AffineChart.medianCycle {V : Type} [Add V] (f : AffineChart g V) (a b c : P) :
    f.centroid a b c = f.centroid b a c := by
  apply f.injective
  apply f.thirdCancel
  unfold AffineChart.centroid
  rw [f.stepCoord,f.stepCoord,f.mid,f.mid,← f.assoc, f.comm (f.coordinate a) (f.coordinate b), f.assoc]

theorem AffineChart.thirdMedian {V : Type} [Add V] (f : AffineChart g V) (a b c : P) :
    f.centroid a b c = f.centroid c a b := by
  apply f.injective
  apply f.thirdCancel
  unfold AffineChart.centroid
  rw [f.stepCoord,f.stepCoord,f.mid,f.mid,f.comm (f.coordinate b) (f.coordinate c),
      ← f.assoc,f.comm (f.coordinate a) (f.coordinate c), f.assoc]

theorem AffineChart.swapTail {V : Type} [Add V] (f : AffineChart g V) (a b c : P) :
    f.centroid a b c=f.centroid a c b := by
  apply f.injective
  apply f.thirdCancel
  unfold AffineChart.centroid
  rw [f.stepCoord,f.stepCoord,f.mid,f.mid,f.comm (f.coordinate b) (f.coordinate c)]

theorem Rules.uniqueIntersection (r : Rules g) {x y : P} {l m : L} (lm : l ≠ m)
    (xl : g.onLine x l) (xm : g.onLine x m) (yl : g.onLine y l) (ym : g.onLine y m) : x=y :=
  Classical.byContradiction (fun h => lm (r.uniqueLine h xl xm yl ym))

structure MedianPair (g : Plane P L S T) (a b c x : P) : Prop where
  aOff : a ≠ g.midpoint b c
  bOff : b ≠ g.midpoint a c
  distinct : g.line a (g.midpoint b c) ≠ g.line b (g.midpoint a c)
  onA : g.onLine x (g.line a (g.midpoint b c))
  onB : g.onLine x (g.line b (g.midpoint a c))

theorem AffineChart.intersection {V : Type} [Add V] (f : AffineChart g V) (r : Rules g)
    {a b c x : P} (m : MedianPair g a b c x) : x=f.centroid a b c := by
  apply r.uniqueIntersection m.distinct m.onA m.onB (f.stepOn m.aOff)
  change g.onLine (f.centroid a b c) (g.line b (g.midpoint a c))
  rw [f.medianCycle a b c]
  exact f.stepOn m.bOff

/-- Universal triangle similarity and midpoint facts used as classroom results. -/
structure SimilarityRules (g : Plane P L S T) : Prop where
  parallelSection {a b c d e : P} : Proper g ⟨a,b,c⟩ → g.between a d b → g.between a e c →
    g.parallel (g.line d e) (g.line b c) → Similar g ⟨a,d,e⟩ ⟨a,b,c⟩
  sides {a b c d e f : P} {u v w z : Rat} : Similar g ⟨a,b,c⟩ ⟨d,e,f⟩ →
    g.length a b=g.unit u → g.length d e=g.unit v → g.length a c=g.unit w → g.length d f=g.unit z →
    v*w=u*z
  midlineParallel {a b c d e : P} : Proper g ⟨a,b,c⟩ → IsMidpoint g d a b → IsMidpoint g e a c →
    g.parallel (g.line d e) (g.line b c)
  doubleMidline {a b c d e : P} {x : Rat} : Proper g ⟨a,b,c⟩ →
    IsMidpoint g d a b → IsMidpoint g e a c → g.length b c=g.unit (2*x) → g.length d e=g.unit x

/-- Each side of the midpoint quadrilateral is a triangle midsegment.
The proof keeps the two diagonals separate, so a learner can pick either pair first. -/
theorem SimilarityRules.midpointSides (s : SimilarityRules g) (r : Rules g) {a b c d e f h k : P}
    (q : StrictlyConvex g a b c d) (ea : IsMidpoint g e a b) (fb : IsMidpoint g f b c)
    (hc : IsMidpoint g h c d) (kd : IsMidpoint g k d a) :
    (g.parallel (g.line e f) (g.line a c) ∧ g.parallel (g.line h k) (g.line a c)) ∧
    g.parallel (g.line f h) (g.line b d) ∧ g.parallel (g.line k e) (g.line b d) := by
  have bac := r.properAcross q.acDistinct q.acrossAC
  have dac := r.properAcross q.acDistinct (r.oppositeSwap q.acrossAC)
  have abd := r.properAcross q.bdDistinct q.acrossBD
  have cbd := r.properAcross q.bdDistinct (r.oppositeSwap q.acrossBD)
  refine ⟨⟨s.midlineParallel bac (IsMidpoint.symm r ea) fb, ?_⟩,
    s.midlineParallel cbd (IsMidpoint.symm r fb) hc, ?_⟩
  · rw [r.lineReverse a c]
    exact s.midlineParallel (properCycle (properSwap dac)) (IsMidpoint.symm r hc) kd
  · rw [r.lineReverse b d]
    exact s.midlineParallel (properCycle (properSwap abd)) (IsMidpoint.symm r kd) ea

theorem Rules.isCentreUnique (r : Rules g) {a b c o m : P} (ab : a ≠ b) (bc : b ≠ c)
    (axes : g.bisector a b ≠ g.bisector b c) (p : Circumcentre g o a b c)
    (q : Circumcentre g m a b c) : o=m :=
  r.uniqueIntersection axes ((r.bisectorLocus ab).mpr p.1) ((r.bisectorLocus bc).mpr p.2)
    ((r.bisectorLocus ab).mpr q.1) ((r.bisectorLocus bc).mpr q.2)

/-- The three altitude lines of the inner triangle are bisectors of sides
of the surrounding triangle. A single locus theorem then proves concurrence. -/
theorem Rules.altitudesViaOuter (r : Rules g) {u v w h : P} {a b c : L}
    (uv : u ≠ v) (vw : v ≠ w) (uw : u ≠ w)
    (axisA : a = g.bisector u v) (axisB : b = g.bisector v w) (axisC : c = g.bisector u w)
    (onA : g.onLine h a) (onB : g.onLine h b) : g.onLine h c := by
  rw [axisC]
  exact r.thirdBisector uw (r.twoBisectors uv vw (axisA ▸ onA) (axisB ▸ onB))

/-- Geometric inclusion gives inequalities of area. An inscribed square
and a circumscribed square are two regions to which the same rule applies. -/
structure Regions (g : Plane P L S T) (Region : Type) [LE g.Area] where
  area : Region → g.Area
  inside : Region → Region → Prop
  monotone {a b : Region} : inside a b → area a ≤ area b

theorem Regions.enclose {Region : Type} [LE g.Area] (r : Regions g Region)
    {inner disk outer : Region} (a : r.inside inner disk) (b : r.inside disk outer) :
    r.area inner ≤ r.area disk ∧ r.area disk ≤ r.area outer := ⟨r.monotone a,r.monotone b⟩

/-- Ordered enclosure, independent of any particular circle or numerical value of π. -/
structure Bounds (V : Type) [LE V] [LT V] where
  lower : Nat → V
  upper : Nat → V

def Bounds.contains {V : Type} [LE V] [LT V] (b : Bounds V) (x : V) :=
  ∀ n, b.lower n ≤ x ∧ x ≤ b.upper n
def Bounds.tightAt {V : Type} [LE V] [LT V] (b : Bounds V) (x : V) :=
  (∀ y, y < x → ∃ n, y < b.lower n) ∧ (∀ y, x < y → ∃ n, b.upper n < y)

structure OrderedMagnitude (V : Type) [LE V] [LT V] : Prop where
  compare (a b : V) : a < b ∨ a=b ∨ b < a
  excludes {a b : V} : a < b → ¬ b ≤ a

theorem Bounds.squeeze {V : Type} [LE V] [LT V] (order : OrderedMagnitude V) {b : Bounds V}
    {x limit : V} (inside : b.contains x) (tight : b.tightAt limit) : x=limit := by
  rcases order.compare x limit with lt | eq | gt
  · obtain ⟨n,h⟩ := tight.1 x lt
    exact False.elim (order.excludes h (inside n).1)
  · exact eq
  · obtain ⟨n,h⟩ := tight.2 x gt
    exact False.elim (order.excludes h (inside n).2)

/-! Object-parameterised applications. Each premise concerns a point, line, measure
or construction selected by the learner. These results are independent of exercise IDs. -/
theorem distinctOfOnOff {g : Plane P L S T} {p q : P} {l : L}
    (on : g.onLine p l) (off : ¬ g.onLine q l) : p ≠ q := fun h => off (h ▸ on)

theorem Rules.noSecondMeeting (r : Rules g) {a x : P} {l m : L} (lines : l ≠ m) (points : a ≠ x)
    (al : g.onLine a l) (am : g.onLine a m) : ¬ (g.onLine x l ∧ g.onLine x m) :=
  fun both => lines (r.uniqueLine points al am both.1 both.2)

theorem Rules.parallelThrough (r : Rules g) {p : P} {l x y : L} (off : ¬ g.onLine p l)
    (hx : g.onLine p x ∧ g.parallel x l) (hy : g.onLine p y ∧ g.parallel y l) : x=y := by
  obtain ⟨_,_,only⟩ := r.playfair p l off
  exact (only x hx).trans (only y hy).symm

theorem ProtractorReading.read {p : Type} {dev : ProtractorReading p} {a vertex c : p} {v tick : Nat}
    (aligned : dev.measures a vertex c v) (scale : dev.tick=tick) : v=tick := aligned.2.trans scale
theorem radiusAt {g : Plane P L S T} {o x : P} {r : S} (h : OnCircle g ⟨o,r⟩ x) :
    g.length o x=r := h

theorem Rules.bisectorFeet (r : Rules g) {a o b x f k : P} (inside : g.insideAngle a o b x)
    (first : IsFoot g f x (g.line o a)) (second : IsFoot g k x (g.line o b)) :
    Bisects g a o b x ↔ g.length x f = g.length x k := by
  constructor
  · intro h; exact (r.footLength first).trans (((r.angleLocus inside).mp h).trans (r.footLength second).symm)
  · intro h; exact (r.angleLocus inside).mpr ((r.footLength first).symm.trans (h.trans (r.footLength second)))

theorem Rules.axisThroughPair (r : Rules g) {a b x y : P} {l : L} (ab : a≠b) (xy : x≠y)
    (xl : g.onLine x l) (yl : g.onLine y l) (ex : g.length x a=g.length x b)
    (ey : g.length y a=g.length y b) : l=g.bisector a b :=
  r.uniqueLine xy xl ((r.bisectorLocus ab).mpr ex) yl ((r.bisectorLocus ab).mpr ey)

theorem Rules.oppositeLengths (r : Rules g) {a b c d : P} (p : Parallelogram g a b c d) :
    g.length a b=g.length c d ∧ g.length b c=g.length d a := by
  have h := r.parallelogramDiagonal p.1 p.2.1 p.2.2
  exact ⟨(r.lengthReverse a b).trans (h.thirdSide.trans (r.lengthReverse d c)),
    (r.lengthReverse b c).trans (h.secondSide.trans (r.lengthReverse a d))⟩
theorem Rules.rhombusOfAdjacent (r : Rules g) {a b c d : P} (p : Parallelogram g a b c d)
    (sides : g.length a b = g.length b c) : Rhombus g a b c d := by
  have h := r.oppositeLengths p
  exact ⟨p.1,sides,sides.symm.trans h.1,h.1.symm.trans (sides.trans h.2)⟩

theorem Rules.areaWithMeasures (r : Rules g) {a b x : P} {base height : Rat} (ends : a≠b)
    (side : g.length a b=g.unit base) (vertical : g.lineDistance x (g.line a b)=g.unit height) :
    g.area ⟨a,b,x⟩=g.areaUnit (base*height/2) := by rw [r.areaByBase x ends,side,vertical,r.areaUnits]
theorem Rules.equalUncovered (r : Rules g) {t u : Triangle P} {x y cap : Rat}
    (equal : g.area t=g.area u) (left : g.area t=g.areaUnit (cap+x))
    (right : g.area u=g.areaUnit (cap+y)) : x=y := Measure.cancelPiece (r.equalAreaUnits (left.symm.trans (equal.trans right)))
theorem StraightMetric.tangentOnly (m : StraightMetric g) {o t : P} {l : L} (foot : IsFoot g t o l) :
    ∀ x, g.onLine x l → OnCircle g ⟨o,g.length o t⟩ x → x=t :=
  fun _ on circle => Classical.byContradiction (fun different => m.fartherThanFoot foot on different circle)

theorem Bounds.squeezeProduct {V : Type} [LE V] [LT V] [Mul V] (order : OrderedMagnitude V)
    (lower upper : Nat → V) (x a b : V) (inside : (Bounds.mk lower upper).contains x)
    (tight : (Bounds.mk lower upper).tightAt (a*b)) : x=a*b := Bounds.squeeze order inside tight

theorem Rules.oppositeReadings (r : Rules g) {a b c d : P} {u v : Rat}
    (p : Parallelogram g a b c d) (ab : g.length a b=g.unit u) (bc : g.length b c=g.unit v) :
    g.length c d=g.unit u ∧ g.length d a=g.unit v := by
  have opp := r.oppositeLengths p
  exact ⟨opp.1.symm.trans ab,opp.2.symm.trans bc⟩

theorem pointFootDistances {g : Plane P L S T} (r : Rules g) {a o b x f k : P}
    (inside : g.insideAngle a o b x) (bis : Bisects g a o b x)
    (first : IsFoot g f x (g.line o a)) (second : IsFoot g k x (g.line o b)) :
    g.length x f=g.length x k := (r.bisectorFeet inside first second).mp bis

theorem circumferenceSubstitution {V : Type} [Mul V] {x half pi rad : V}
    (area : x=half*rad) (perimeter : half=pi*rad) : x=(pi*rad)*rad :=
  area.trans (congrArg (fun v => v*rad) perimeter)

theorem HalfDilatation.radiusReading {g : Plane P L S T} (r : Rules g) {h o : P}
    (f : HalfDilatation g h) {old current : Rat}
    (read : (f.imageCircle ⟨o,g.unit old⟩).radius=g.unit current) : current=old/2 :=
  r.equalUnits (read.symm.trans (f.halfUnit old))

theorem Rules.mirrorPointOnCircle (r : Rules g) {c : Circle P S} {l : L} {z x : P}
    (centre : g.onLine c.centre l) (source : OnCircle g c z) (image : (r.mirror l).map z=x) :
    OnCircle g c x := image ▸ (r.mirror l).onCircle (r.reflectFixed centre) source

theorem Dilatation.pointOnImage {g : Plane P L S T} (f : Dilatation g) {c : Circle P S} {x y : P}
    (source : OnCircle g c x) (image : y=f.map x) : OnCircle g (f.imageCircle c) y :=
  image ▸ f.onCircle source

theorem AffineChart.medianLength {V : Type} [Add V] (f : AffineChart g V) {a b c x : P} {s : Rat}
    (atCentre : x=f.centroid a b c) (small : g.length x (g.midpoint b c)=g.unit s) :
    g.length a x=g.unit (2*s) := by
  rw [atCentre] at small ⊢
  exact f.stepLength small

theorem Rules.otherRightLegs (r : Rules g) {a b c d e f : P}
    (first : g.angle b a c=g.degrees 90) (second : g.angle e d f=g.degrees 90)
    (hyp : g.length b c=g.length e f) (leg : g.length a b=g.length d e) :
    g.length a c=g.length d f :=
  (r.lengthReverse a c).trans ((r.rhs first second hyp leg).thirdSide.trans (r.lengthReverse f d))

theorem Rules.perpMedianOfEqual (r : Rules g) {a b m x : P} (mid : IsMidpoint g m a b) (apart : x≠m)
    (equal : g.length x a=g.length x b) : g.perpendicular (g.line m x) (g.line a b) := by
  have matched := r.sss equal (mid.2.trans (r.lengthReverse m b)) (rfl : g.length m x=g.length m x)
  exact r.perpOfBisectedStraight mid.1 apart matched.lastAngle

theorem Rules.equalTriangleReadings (r : Rules g) {t u : Triangle P} {x y : Rat}
    (matchTriangles : Congruent g t u) (first : g.area t=g.areaUnit x)
    (second : g.area u=g.areaUnit y) : x=y :=
  r.equalAreaUnits (first.symm.trans ((r.areaOfCongruent matchTriangles).trans second))

/-- Measuring in an arbitrary field keeps symbolic Euclidean proportions valid for
incommensurable lengths as well. The laws express base times height and proportional
corresponding sides, independently of the circle or construction in an exercise. -/
structure Magnitudes (g : Plane P L S T) (K : Type) [Lean.Grind.Field K] where
  length : S → K
  area : g.Area → K
  lengthInj {a b : S} : length a = length b → a=b
  baseHeight (b h : S) : 2*area (g.triangleMeasure b h) = length b*length h
  similarSides {a b c d e f : P} : Similar g ⟨a,b,c⟩ ⟨d,e,f⟩ →
    length (g.length d e)*length (g.length a c) = length (g.length a b)*length (g.length d f)

theorem Magnitudes.measureTriangle {K : Type} [Lean.Grind.Field K] (scale : Magnitudes g K)
    (r : Rules g) {a b x : P} {area base height : K} (ends : a≠b)
    (side : scale.length (g.length a b)=base) (alt : scale.length (g.lineDistance x (g.line a b))=height)
    (read : scale.area (g.area ⟨a,b,x⟩)=area) : Measure.TriangleArea area base height := by
  unfold Measure.TriangleArea
  rw [← read,r.areaByBase x ends,scale.baseHeight,side,alt]

theorem Magnitudes.sides {K : Type} [Lean.Grind.Field K] (scale : Magnitudes g K)
    {a b c d e f : P} {u v w z : K} (h : Similar g ⟨a,b,c⟩ ⟨d,e,f⟩)
    (first : scale.length (g.length a b)=u) (other : scale.length (g.length d e)=v)
    (second : scale.length (g.length a c)=w) (last : scale.length (g.length d f)=z) : v*w=u*z := by
  rw [← first,← other,← second,← last]
  exact scale.similarSides h

theorem Magnitudes.sameReadings {K : Type} [Lean.Grind.Field K] (scale : Magnitudes g K)
    {a b : S} {p q : K} (one : scale.length a=p) (two : scale.length b=q) : a=b ↔ p=q := by
  rw [← one,← two]
  exact ⟨congrArg scale.length,scale.lengthInj⟩

/-- A single intercepted arc has fixed endpoints, a sweep and a set of viewing vertices.
Its angle rule applies only to vertices looking at this arc of this circle. -/
structure SeenArc (g : Plane P L S T) (turn : AngleScale g) (circle : Circle P S) (a b : P) where
  sweep : T
  sees : P → Prop
  startOn : OnCircle g circle a
  endOn : OnCircle g circle b
  vertexOn {v : P} : sees v → OnCircle g circle v
  inscribed {v : P} : sees v → turn.add (g.angle a v b) (g.angle a v b) = sweep

theorem SeenArc.equalAngles {turn : AngleScale g} {c : Circle P S} {a b x y : P}
    (arc : SeenArc g turn c a b) (hx : arc.sees x) (hy : arc.sees y) :
    g.angle a x b = g.angle a y b :=
  turn.cancelDouble ((arc.inscribed hx).trans (arc.inscribed hy).symm)

/-- Two angle pairs determine similarity, with the order of corresponding vertices explicit. -/
theorem Rules.aa (r : Rules g) {a b c d e f : P} (p : Proper g ⟨a,b,c⟩)
    (q : Proper g ⟨d,e,f⟩) (first : g.angle b a c = g.angle e d f)
    (last : g.angle a c b = g.angle d f e) : Similar g ⟨a,b,c⟩ ⟨d,e,f⟩ :=
  ⟨first,r.thirdAngle p q first last,last⟩

theorem Similar.symm {t u : Triangle P} (s : Similar g t u) : Similar g u t :=
  ⟨s.firstAngle.symm,s.middleAngle.symm,s.lastAngle.symm⟩

theorem Similar.rotate (r : Rules g) {a b c d e f : P} (h : Similar g ⟨a,b,c⟩ ⟨d,e,f⟩) :
    Similar g ⟨b,c,a⟩ ⟨e,f,d⟩ :=
  ⟨r.turnAngle h.middleAngle,r.turnAngle h.lastAngle,h.firstAngle⟩

theorem Similar.reverse (r : Rules g) {a b c d e f : P} (h : Similar g ⟨a,b,c⟩ ⟨d,e,f⟩) :
    Similar g ⟨c,b,a⟩ ⟨f,e,d⟩ :=
  ⟨r.turnAngle h.lastAngle,r.turnAngle h.middleAngle,r.turnAngle h.firstAngle⟩

theorem Similar.trans {t u v : Triangle P} (s : Similar g t u) (h : Similar g u v) :
    Similar g t v := ⟨s.firstAngle.trans h.firstAngle,s.middleAngle.trans h.middleAngle,
      s.lastAngle.trans h.lastAngle⟩

theorem Rules.aaAtEnds (r : Rules g) {a b c d e f : P} (p : Proper g ⟨a,b,c⟩)
    (q : Proper g ⟨d,e,f⟩) (middle : g.angle a b c = g.angle d e f)
    (last : g.angle a c b = g.angle d f e) : Similar g ⟨a,b,c⟩ ⟨d,e,f⟩ := by
  have first := r.thirdAngle (properSwap p) (properSwap q) middle (r.turnAngle last)
  exact ⟨first,middle,last⟩

theorem Rules.aaAtStart (r : Rules g) {a b c d e f : P} (p : Proper g ⟨a,b,c⟩)
    (q : Proper g ⟨d,e,f⟩) (first : g.angle b a c = g.angle e d f)
    (middle : g.angle a b c = g.angle d e f) : Similar g ⟨a,b,c⟩ ⟨d,e,f⟩ := by
  have last := r.thirdAngle (properCycle p) (properCycle q) (r.turnAngle middle) first
  exact ⟨first,middle,r.turnAngle last⟩

/-- Replace the cut point on each ray by the farther endpoint when comparing angles. -/
theorem AngleScale.onRays (turn : AngleScale g) {a p b d q c x y : P}
    (left : g.between a p b) (right : g.between d q c)
    (angles : g.angle b a x = g.angle c d y) : g.angle p a x = g.angle q d y :=
  (turn.along left).symm.trans (angles.trans (turn.along right))

namespace Measure

theorem equalHalfRat {w a b : Rat} (split : Decomposes w a b) (same : a=b) : a=w/2 := by
  unfold Decomposes at split
  grind

/-- Count the exposed edges from the actual occupied lattice cells. Integer coordinates
allow all four neighbours to be tested even at the left and bottom boundaries. -/
def exposedEdges (cells : List (Int × Int)) : Nat :=
  (cells.map fun (x,y) ↦
    ([(x-1,y),(x+1,y),(x,y-1),(x,y+1)].filter fun q ↦ !(cells.contains q)).length).sum

theorem areaOfTiles {side total : Rat} {count : Nat} (tiled : total=(count : Rat)*(side*side))
    {n : Rat} (nonnegative : 0≤side) (proposed : 0≤n) (hn : (count : Rat)≠0)
    (read : total=(count : Rat)*(n*n)) : side=n :=
  sameNonnegativeSquare nonnegative proposed (cancelLeading hn (tiled.symm.trans read))

theorem fenceOfTiles {side total n : Rat} {cells : List (Int × Int)}
    (fence : total=(exposedEdges cells : Rat)*side) {k : Nat}
    (edge : side=n) (count : exposedEdges cells=k) : total=(k : Rat)*n := by rw [fence,edge,count]

/-- Count interior beads on the four sides and add each of the four corners once. -/
def frameCount (long short : Nat) := 2*(long-2)+2*(short-2)+4

theorem frameCorners {total long short : Nat} (hl : 2≤long) (hs : 2≤short)
    (frame : total=frameCount long short) : 2*long+2*short=total+4 := by
  unfold frameCount at frame
  omega

/-- A corner bead belongs to two side counts but is physically present only once. -/
theorem frameBeads {total long short : Nat} (incidences : 2*long+2*short=total+4)
    (twice : long=2*short) : 6*short=total+4 := by omega

theorem boundaryDouble {K : Type} [Lean.Grind.CommRing K] (a b : K) : Boundary a b=2*(a+b) := by
  unfold Boundary
  grind

theorem boundaryChange {K : Type} [Lean.Grind.CommRing K] {a b c d cut grow : K}
    (shorter : c+cut=a) (wider : d=b+grow) : Boundary c d+2*cut=Boundary a b+2*grow := by
  unfold Boundary
  grind

theorem squareByParts {K : Type} [Lean.Grind.CommRing K] {s p q x y a b : K} (parts : s=p+x+y+q) (first : p=a*a)
    (last : q=b*b) (strip : x=a*b) (turned : y=b*a) : s=a*a+2*(a*b)+b*b := by grind

theorem ratioFromTwoBases {K : Type} [Lean.Grind.Field K] {left right p q u v h k : K} (height : h≠0)
    (baseLeft : TriangleArea left p h) (baseRight : TriangleArea right q h)
    (sideLeft : TriangleArea left u k) (sideRight : TriangleArea right v k) : p*v=q*u := by
  have l : p*h=u*k := baseLeft.symm.trans sideLeft
  have r : q*h=v*k := baseRight.symm.trans sideRight
  apply cancelFactor height
  calc
    p*v*h = p*h*v := by grind
    _ = u*k*v := by rw [l]
    _ = v*k*u := by grind
    _ = q*h*u := by rw [r]
    _ = q*u*h := by grind

/-- Two ways to measure the same two triangles also give the converse ratio test. -/
theorem equalHeightsIffRatio {K : Type} [Lean.Grind.Field K] {left right p q u v h k m : K}
    (height : h≠0) (uNe : u≠0) (vNe : v≠0)
    (baseLeft : TriangleArea left p h) (baseRight : TriangleArea right q h)
    (sideLeft : TriangleArea left u k) (sideRight : TriangleArea right v m) :
    k=m ↔ p*v=q*u := by
  constructor
  · intro equal
    exact ratioFromTwoBases height baseLeft baseRight sideLeft (equal.symm ▸ sideRight)
  · intro ratio
    have l : u*k=p*h := sideLeft.symm.trans baseLeft
    have r : v*m=q*h := sideRight.symm.trans baseRight
    apply cancelFactor (n:=u*v) (fun zero ↦ (Lean.Grind.Field.of_mul_eq_zero zero).elim uNe vNe)
    calc
      k*(u*v) = u*k*v := by grind
      _ = p*h*v := by rw [l]
      _ = (p*v)*h := by grind
      _ = (q*u)*h := by rw [ratio]
      _ = q*h*u := by grind
      _ = v*m*u := by rw [← r]
      _ = m*(u*v) := by grind

end Measure

end Geometry

end
