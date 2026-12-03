import {scenes} from './geometry/scenes.js';
// The goal comes from Lean's selected branch, including when the learner replays or edits a step.
// Only recognised geometry expressions get a reading; arbitrary edited Lean stays visible.
export function geometryNotation(raw,names={},lang='zh') {
  const aliases = new Map(Object.entries(names).map(([display,lean])=>[lean,display]));
  const target=raw.trim().replace(/\s+/g,' ').replace(/\b[A-Z][₀-₉]*(?![\p{L}\p{N}_])/gu,p=>aliases.get(p)||p);
  const plain=target.replaceAll('Geometry.','');
  let m=/^Congruent g \{ first := (\w), middle := (\w), last := (\w) \} \{ first := (\w), middle := (\w), last := (\w) \}$/.exec(plain);
  if(m)return '△'+m[1]+m[2]+m[3]+' ≅ △'+m[4]+m[5]+m[6];
  m=/^Collinear g (\w) (\w) (\w)$/.exec(plain);
  if(m)return lang==='en'?m.slice(1).join(', ')+' are collinear':m.slice(1).join('、')+' 三点共线';
  m=/^(Parallelogram|Rectangle|Rhombus|Square|Trapezium) g (\w) (\w) (\w) (\w)$/.exec(plain);
  if(m){const shape={Parallelogram:'平行四边形',Rectangle:'长方形',Rhombus:'菱形',Square:'正方形',Trapezium:'梯形'}[m[1]];
    return m.slice(2).join('')+(lang==='en'?' is a '+m[1].toLowerCase():' 是'+shape);}
  const mathematical=plain
    .replace(/g\.parallel \(g\.line (\w) (\w)\) \(g\.line (\w) (\w)\)/g,'$1$2 ∥ $3$4')
    .replace(/g\.length (\w) (\w)/g,'$1$2')
    .replace(/g\.angle (\w) (\w) (\w)/g,'∠$1$2$3')
    .replace(/g\.area \{ first := (\w), middle := (\w), last := (\w) \}/g,'S(△$1$2$3)')
    .replace(/g\.unit (\d+)/g,'$1').replace(/g\.degrees (\d+)/g,'$1°')
    .replace(/g\.areaUnit (\d+)/g,'$1');
  return mathematical!==plain&&!/[{}]|\bg\./.test(mathematical)?mathematical:null;
}
export function mountGeometryGoals(root,original,lang) {

  const doc=root.ownerDocument;
  const raw=root.querySelector('[data-goals]'), box=raw?.closest('.goal-box');
  if(!box)return;
  const panel=doc.createElement('div'), notation=doc.createElement('p');
  const details=doc.createElement('details'),summary=doc.createElement('summary'),code=doc.createElement('pre');
  panel.className='geometry-goal-panel';notation.className='geometry-notation';
  summary.textContent=lang==='en'?'Show Lean goal':'查看 Lean 原文';
  details.append(summary,code);panel.append(notation,details);box.append(panel);
  const context=root.querySelector('[data-context]');
  const facts=doc.createElement('div');facts.className='geo-fact-list';
  const heading=doc.createElement('strong'),list=doc.createElement('ul');
  heading.textContent=lang==='en'?'Available for this goal':'当前可引用的结论';
  facts.append(heading,list);box.append(facts);
  function updateFacts(){
    const values=(context?.dataset.source||'').split('\n').flatMap(line=>{
      const m=/^geo_\S+\s+:\s*(.+)$/.exec(line);
      if(!m)return [];
      return [geometryNotation(m[1],scenes[original.id]?.names,lang)||m[1]];
    });
    list.replaceChildren(...[...new Set(values)].map(v=>{const li=doc.createElement('li');li.textContent=v;return li;}));
    facts.hidden=!values.length;
  }
  if(context)new doc.defaultView.MutationObserver(updateFacts).observe(context,{attributes:true,attributeFilter:['data-source']});
  updateFacts();
  function update(){
    const reading=geometryNotation(raw.textContent,scenes[original.id]?.names,lang);
    panel.hidden=!reading;box.classList.toggle('has-geometry-notation',Boolean(reading));
    if(reading){notation.textContent=reading;code.textContent=raw.textContent;}
  }
  new doc.defaultView.MutationObserver(update).observe(raw,{childList:true,characterData:true,subtree:true});
  update();
}
