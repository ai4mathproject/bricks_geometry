// Reading the same established similarity in reverse, or from a different
// vertex, preserves the correspondence. Lean checks every permutation used.
const turn=([a,b,c])=>[b,c,a];
const type=(l,r)=>'Similar g ⟨'+l.join(',')+'⟩ ⟨'+r.join(',')+'⟩';
export function knownSimilarity(left,right){
  const goal=type(left,right),ways=['assumption'];
  for(const swap of [false,true])for(const flip of [false,true]){
    let a=swap?right:left,b=swap?left:right;
    if(flip){a=[...a].reverse();b=[...b].reverse();}
    for(let rotation=0;rotation<3;rotation++){
      let proof='(show '+type(a,b)+' from ?_)';
      for(let i=0;i<(3-rotation)%3;i++)proof='(Similar.rotate rules '+proof+')';
      if(flip)proof='(Similar.reverse rules '+proof+')';
      if(swap)proof='(Similar.symm '+proof+')';
      if(swap||flip||rotation)ways.push('(refine '+proof+'; assumption)');
      a=turn(a);b=turn(b);
    }
  }
  return '(show '+goal+' from by first | '+ways.join(' | ')+')';
}
