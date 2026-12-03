// The upstream Node harness imports its sibling runtime and assets, just as the browser worker does.
import {copyFile,mkdir,mkdtemp,rm,symlink} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath,pathToFileURL} from 'node:url';
export async function createCourseChecker(){
  const scratch=await mkdtemp(join(tmpdir(),'geometry-game-worker-'));
  try{
    await mkdir(join(scratch,'scripts'));
    for(const dir of ['runtime','assets','packs','i18n'])await symlink(fileURLToPath(new URL('../dist/engine/'+dir,import.meta.url)),join(scratch,dir),'dir');
    for(const file of ['lean-node.mjs','lean-node-worker.mjs'])await copyFile(fileURLToPath(import.meta.resolve('lean4bricks/scripts/'+file)),join(scratch,'scripts',file));
    const {createNodeChecker}=await import(pathToFileURL(join(scratch,'scripts/lean-node.mjs')));
    const k=await createNodeChecker();
    return {check:k.check,async dispose(){try{await k.dispose();}finally{await rm(scratch,{recursive:true,force:true});}}};
  } catch(err){await rm(scratch,{recursive:true,force:true});throw err;}
}
