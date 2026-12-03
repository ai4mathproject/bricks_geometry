import {builtInStep, serializeSteps} from 'lean4bricks/ui/model.js';

export function proofKey(level) {
  return level.proofRevision ? level.id + '.v' + level.proofRevision : level.id;
}
export function markProofEarned(storage,level) {
  try { storage?.setItem('euclid-geometry.v1.earned.'+proofKey(level),'yes'); } catch { /* Private browsing */ }
}
export const textOf = (pair, lang) => pair[lang === 'en' ? 1 : 0];
export function cardsFor(level) {
  return [...level.steps,...level.others].map((entry, index) => ({
    id: level.id + '/' + index, code:entry[2], words:entry.slice(0,2),
    feedback:entry.length >= 5 ? entry.slice(3,5) : null
  }));
}
export function choiceOrder(level) {
  // Stable positions in both languages; no special placement for a correct answer.
  const cards = cardsFor(level);
  let seed = 2166136261;
  for (const ch of level.id) seed = Math.imul(seed ^ ch.codePointAt(0),16777619) >>> 0;
  for (let i=cards.length-1;i>0;i--) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const j=seed%(i+1);
    [cards[i],cards[j]]=[cards[j],cards[i]];
  }
  return cards;
}
export function proofInput(level, ids) {
  const all = new Map(cardsFor(level).map(card=>[card.id,card]));
  const steps = ids.map(id=>{
    const card=all.get(id);
    if (!card) throw new Error('Unknown proof card: '+id);
    return builtInStep(card);
  });
  return {
    level:{id:level.id, prelude:level.prelude || '', theoremHeader:level.theorem, statement:level.ask[1]},
    body:serializeSteps(steps), steps:steps.map(step=>step.text)
  };
}
export function restoreProgress(raw,levels) {
  const saved = Object.create(null);
  if (!raw || typeof raw !== 'object') return saved;
  for (const level of levels) {
    const entry=raw[level.id];
    if (!entry || entry.revision !== level.proofRevision || !Array.isArray(entry.ids) || entry.ids.length>cardsFor(level).length) continue;
    const available=new Set(cardsFor(level).map(c=>c.id));
    if (new Set(entry.ids).size!==entry.ids.length || !entry.ids.every(id=>available.has(id))) continue;
    saved[level.id]={ids:entry.ids.slice(),passed:entry.passed===true && entry.ids.length>0};
  }
  return saved;
}
