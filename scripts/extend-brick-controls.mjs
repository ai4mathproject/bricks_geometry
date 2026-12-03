// Keep the upstream draft, drag/drop, source editor and kernel lifecycle. A typed
// geometry slot supplies the argument editor for its own brick and nothing else.
import {readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
function replaceOnce(source,before,after){
  if(source.split(before).length!==2)throw Error('Lean4Bricks extension point changed: '+before);
  return source.replace(before,()=>after);
}
export async function extendBrickControls(site) {
  const file=join(site,'engine/ui/game.js');
  let game=await readFile(file,'utf8');
  const sig='function argSelect(block, selected, free, onChange, label, fixedMenu, context) {';
  game=replaceOnce(game,sig,`function argSelect(block, selected, free, onChange, label, fixedMenu, context, placed=false) {
    if(block.geometryEditor)return block.geometryEditor({doc:root.ownerDocument,value:selected,onChange,placed,
      context:()=>placed?context:paletteContext()});`);
  game=replaceOnce(game,'undefined, i === 0 ? level.context : liveOutcome?.rewriteContexts?.[i]));','undefined, i === 0 ? level.context : liveOutcome?.rewriteContexts?.[i], true));');
  game=replaceOnce(game,'      palette.append(entry);',`      if (item.guidedOnly || item.moreTools) {
        const group=item.guidedOnly?'geometry-guidance':'geometry-more-tools';
        let guide=palette.querySelector('.'+group);
        if(!guide){
          guide=element('details',group);
          guide.append(element('summary','',item.guidedOnly?msg('需要提示？查看一种拼法','Need a hint? See one way to build the proof'):msg('其他推理工具','Other proof tools')));
          palette.append(guide);
        }
        guide.append(entry);
      } else palette.append(entry);`);
  await writeFile(file,game);
  const diagnosticFile=join(site,'engine/ui/diagnostics.js');
  const diag=await readFile(diagnosticFile,'utf8');
  await writeFile(diagnosticFile,replaceOnce(diag,': explainDiagnostic(raw);',': (diagnostic.geometryExplanation ?? explainDiagnostic(raw));'));
}
