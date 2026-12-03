const identifier=/^[\p{L}_][\p{L}\p{N}_'₀-₉]*$/u;
export function readBinders(header){
  let rest=header.replace(/^theorem \w+\s*/,'');
  const entries=[];
  while(/^[({\[]/.test(rest)){
    const start=rest[0],end={'(':')','{':'}','[':']'}[start];
    let depth=1,i=1;
    for(;i<rest.length && depth;i++){if(rest[i]===start)depth++;else if(rest[i]===end)depth--;}
    if(depth)break;
    const inner=rest.slice(1,i-1);rest=rest.slice(i).trimStart();
    const colon=inner.indexOf(':');
    if(colon<0)continue;
    for(const name of inner.slice(0,colon).trim().split(/\s+/))if(identifier.test(name))entries.push({name,type:inner.slice(colon+1).trim()});
  }
  return entries;
}
