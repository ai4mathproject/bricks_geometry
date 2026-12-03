// Read the named, natively compilable exercise declarations. The learner's
// environment imports the library, never the module containing reference proofs.
const moduleNames=['Foundations','Areas','Advanced','Classics','Contests','Elements'];
const records=new Map();
async function source(name){
  const url=new URL('../lean/Problems/'+name+'.lean',import.meta.url);
  if(url.protocol==='file:')return (await import('node:fs/promises')).readFile(url,'utf8');
  const response=await fetch(url);
  if(!response.ok)throw Error('Could not open '+url.pathname);
  return response.text();
}
for(const [i,file] of (await Promise.all(moduleNames.map(source))).entries()){
  for(const part of file.split(/^--! /m).slice(1)){
    const section=/^(level|studio) ([\w-]+)\n(theorem (\w+)[\s\S]*? := by)\n([\s\S]*)$/.exec(part.trimEnd());
    if(!section)throw Error('Malformed proof in '+moduleNames[i]);
    const [,route,id,header,name,body]=section;
    const steps=body.replace(/\nend Geometry.Exercises\s*$/,'').trimEnd().split(/^  --! brick\n/m).slice(1)
      .map(block=>block.trimEnd().split('\n').map(line=>line.replace(/^  /,'')).join('\n'));
    if(records.has(route+'/'+id)||!steps.length)throw Error('Duplicate or empty proof: '+id);
    records.set(route+'/'+id,{name,header:header.replace('theorem '+name,'theorem brickChallenge'),steps,module:moduleNames[i]});
  }
}
export const libraryImport='import EuclidGeometry\nopen Geometry Geometry.Measure\nset_option linter.unusedSimpArgs false';
export function problem(id,{reasons,studioReasons,...content}) {
  const item=records.get('level/'+id),alt=records.get('studio/'+id);
  function attach(words,record){
    if(!record||words.length!==record.steps.length)throw Error('Reason count mismatch: '+id);
    return words.map((w,i)=>[...w,record.steps[i]]);
  }
  if(alt && alt.header!==item.header)throw Error('The two routes must prove the same proposition: '+id);
  return {id,...content, theoremName:'Geometry.Exercises.'+item.name, exerciseModule:item.module,
    prelude:libraryImport,theorem:item.header,steps:attach(reasons,item),
    ...(studioReasons?{studioSteps:attach(studioReasons,alt)}:{})};
}
