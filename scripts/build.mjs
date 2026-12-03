import {cp, mkdir, mkdtemp, readFile, rename, rm, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {extendBrickControls} from './extend-brick-controls.mjs';
import {installGeometryModule} from './library-pack.mjs';
import {onePair} from '../course/one-pair.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const upstream = join(root, 'node_modules/lean4bricks');
const dist = join(root, 'dist');
// Copy only course files and public Lean4Bricks modules, keeping their relative imports intact.
const staging = await mkdtemp(join(root, '.build-'));
const build=join(staging,'site'), previous=join(staging,'previous');
await mkdir(build);
try {
  for (const name of ['index.html','studio.html','studio.js','studio-adapter.js','studio-goals.js','studio.css','app.js','play.js','workshop.js','style.css','course','geometry','lean','README.md']) {
    await cp(join(root,name), join(build,name), {recursive:true});
  }
  for (const name of ['proof.js','runtime','assets','i18n/ui.js','i18n/ui-words.js','i18n/upstream-ui.js','i18n/courses/index.js',
    'i18n/courses/notes.js','i18n/courses/induction.js','i18n/courses/foundations.js','ui','LICENSE']) {
    await mkdir(join(build,'engine',name,'..'), {recursive:true});
    await cp(join(upstream,name), join(build,'engine',name), {recursive:true});
  }
  await extendBrickControls(build);
  await installGeometryModule(root,upstream,build);
  await mkdir(join(build,'engine','packs'), {recursive:true});
  await writeFile(join(build,'engine/packs/catalog.mjs'), 'export const catalog = {packs: []};\n');
  for (const file of ['serve.mjs','_headers','coi-serviceworker.js']) {
    await cp(join(upstream,file), join(build,file));
  }
  const proofSteps=(onePair.studioSteps??onePair.steps).map(card=>card[2]);
  const proof=proofSteps.join('\n').split('\n').map(line=>'  '+line).join('\n');
  await mkdir(join(build,'proofs'));
  await writeFile(join(build,'proofs/one-pair.lean'),onePair.prelude+'\n\n'+onePair.theorem+'\n'+proof+'\n\n#print axioms brickChallenge\n');
  // Static hosting and localhost both need a usable, isolated Wasm worker.
  const headers = await readFile(join(build,'_headers'),'utf8');
  if (!headers.includes('Cross-Origin-Embedder-Policy')) throw new Error('Missing isolation headers.');
  let backedUp=false;
  try { await rename(dist,previous);backedUp=true; }
  catch(error){ if(error.code!=='ENOENT')throw error; }
  try { await rename(build,dist); }
  catch(error){ if(backedUp)await rename(previous,dist);throw error; }
  console.log('Geometry game built in ' + dist);
} finally { await rm(staging,{force:true,recursive:true}); }
