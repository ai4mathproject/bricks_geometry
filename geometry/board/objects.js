// A drawing object binds a child-facing name and a hit region to a mathematical
// term. Nothing in this inventory indicates whether a proposed proof succeeds.
export const named=(id,kind,lean,anchor,zh,en=zh)=>({id,kind,lean,anchor,label:[zh,en]});
export const point=(letter,lean=letter,anchor='p:'+letter)=>named(letter,'point',lean,anchor,letter);
export function points(letters,aliases={}){return [...letters].map(p=>point(p,aliases[p]??p));}
export const line=(id,lean,anchor,zh=id,en=zh)=>named(id,'line',lean,anchor,zh,en);
export const length=(id,lean,anchor,zh=id,en=zh)=>named(id,'length',lean,anchor,zh,en);
export const angle=(id,lean,anchor,zh=id,en=zh)=>named(id,'angle',lean,anchor,zh,en);
export const area=(id,lean,anchor,zh=id,en=zh)=>named(id,'area',lean,anchor,zh,en);
export const number=(id,lean,anchor,zh=id,en=zh)=>named(id,'number',lean,anchor,zh,en);
// The Lean term may be a measurement expression, e.g. twice an area or a chart midpoint.
export function lesson(objects,rules,options={}){
  const byId=new Map(objects.map(o=>[o.id,o]));
  if(byId.size!==objects.length)throw Error('Duplicate diagram object: '+objects.map(o=>o.id).join(' '));
  return {...options,objects,byId,rules};
}
export const shapeObject=(id,kind,vertices,names={},anchor,captionText)=>{
  const coords=[...vertices].map(p=>names[p]??p);
  const icon={triangle:'△',corner:'∠',quad:'',side:''}[kind]||'';
  return {...named(id,kind,coords.join(' '),anchor??({triangle:'t:',quad:'t:',side:'s:',corner:'a:'}[kind]+vertices),
    captionText?.[0]??icon+vertices,captionText?.[1]??icon+vertices),vertices:coords,displayVertices:vertices};
};
