// Primary contest publications and a teaching edition of Euclid's propositions.
// Contest lessons use new diagrams, wording and measurements.
const sasmo2015='https://form.simcc.org/courses/2015-sasmo-grade-4-primary-4-free/';
const sasmo2016='https://form.simcc.org/courses/2016-sasmo-grade-4-primary-4-free/';
const gauss='https://cemc.uwaterloo.ca/sites/default/files/documents/2023/2023GaussSolution.html';
const sasmo=(year,q)=>({url:year===2015?sasmo2015:sasmo2016,
  text:[`改编自 SASMO ${year} 年小四组第 ${q} 题`,`Adapted from SASMO ${year}, Primary 4, Q${q}`]});
const waterloo=(grade,q)=>({url:gauss,text:[`改编自滑铁卢大学 2023 年 Gauss 竞赛，${grade} 年级第 ${q} 题`,`Adapted from Waterloo’s 2023 Gauss Contest, Grade ${grade}, Q${q}`]});
const bookNames={I:'一',II:'二',III:'三',IV:'四',VI:'六'};
export function proposition(book,n){
  return {book,number:n,url:`https://webspace.ship.edu/mrcohe/inside-out/vu1/d_joyce/elements/book${book}/prop${book}${n}.html`,
    text:[`《几何原本》第${bookNames[book]}卷，命题 ${n}`,`Euclid’s Elements, Book ${book}, Proposition ${n}`]};
}
export const sources={
  'contest-tile-fence':sasmo(2015,1),'contest-changing-frame':sasmo(2016,7),
  'contest-corner-beads':sasmo(2016,9),'contest-turned-tiles':sasmo(2016,21),
  'contest-midpoint-patch':waterloo(7,17),'contest-angle-at-flag':waterloo(8,12),'contest-diagonal-walk':waterloo(8,11),
  'elements-equal-angles':proposition('I',6),'elements-half-segment':proposition('I',10),
  'elements-erect-perpendicular':proposition('I',11),'elements-cut-square':proposition('II',4),
  'elements-same-arc':proposition('III',21),'elements-chord-product':proposition('III',35),
  'elements-bisector-ratio':proposition('VI',3),'elements-altitude-similar':proposition('VI',8),
  'compass-equilateral':proposition('I',1),'isosceles-base':proposition('I',5),
  'construct-angle-bisector':proposition('I',9),'vertical-angles':proposition('I',15),
  'classic-detour':proposition('I',20),'construct-parallel-through-point':proposition('I',31),
  'classic-exterior':proposition('I',32),'half-a-rectangle':proposition('I',34),
  'curtain-rule':proposition('I',37),'classic-complements':proposition('I',43),
  'pyth-tiles':proposition('I',47),'pyth-converse':proposition('I',48),
  'classic-cyclic':proposition('III',22),'circle-thales':proposition('III',31),
  'loci-circum':proposition('IV',5)
};
