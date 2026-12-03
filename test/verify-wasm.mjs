import {checkAllBoardControls} from './board-ui.mjs';
import {checkAlternativeBoards} from './all-boards.mjs';
import assert from 'node:assert/strict';
import {createCourseChecker} from '../scripts/course-checker.mjs';
import {makeProofChecker} from 'lean4bricks/proof.js';
import {proofInput} from '../play.js';
import {worlds} from '../course/index.js';
import {checkWorkshopWithKernel} from './kernel-workshop.mjs';
import {checkGeometryStudio} from './geometry-studio.mjs';
import {checkFreeGeometry} from './geometry-kernel.mjs';
import {nativeLevel} from '../studio-adapter.js';

// Run the same proof checker and Wasm compiler as the game, including its axiom audit.
const kernel=await createCourseChecker();
const check=makeProofChecker(kernel.check);
const failures=[];
let full=0,partials=0,wrong=0,skipped=0;
try {
  const library=await kernel.check('import EuclidGeometry\n#check Geometry.Rules.bisectorLocus\n#check Geometry.Bounds.squeeze');
  assert.ok(library.ok);
  const solutions=await kernel.check('import EuclidGeometry\n#check Geometry.Exercises.onePair');
  assert.ok(!solutions.ok,'The learner environment must not import the reference solutions');
  for(const world of worlds) {
    for(const level of world.levels) {
      const ids=level.steps.map((_,i)=>level.id+'/'+i);
      async function run(rows){
        const input=proofInput(level,rows);
        return check(input.level,input.body);
      }
      try {
        const solution=await run(ids);
        assert.ok(solution.ok && solution.completion==='proof',JSON.stringify(solution.diagnostics));
        full++;
        for(let i=1;i<ids.length;i++){
          const prefix=await run(ids.slice(0,i));
          assert.ok(prefix.incomplete&&!prefix.ok,'premature conclusion or invalid prefix '+i+': '+JSON.stringify(prefix.diagnostics));partials++;
        }
        for(let i=0;i<level.others.length;i++){
          for(let j=0;j<ids.length;j++){
            const attempt=await run([...ids.slice(0,j),level.id+'/'+(ids.length+i)]);
            assert.ok(!attempt.ok && !attempt.incomplete,'incorrect card accepted at prefix '+j);wrong++;
          }
        }
        if(ids.length>1) for(let i=0;i<ids.length;i++){
          const shortened=await run(ids.filter((_,j)=>j!==i));
          assert.ok(!shortened.ok,'sample card '+i+' can be skipped');skipped++;
        }
      } catch(error){failures.push(level.id+': '+error.message);console.error(failures.at(-1));}
    }
    console.log(world.id+' checked ('+full+' complete proofs so far)');
  }
  const quad=worlds.flatMap(w=>w.levels).find(l=>l.id==='one-pair');
  const native=nativeLevel(quad,'zh');
  const sequence=quad.studioSteps.map(s=>s[2]);
  const goalCounts=[];
  for(let size=1;size<=sequence.length;size++){
    const steps=sequence.slice(0,size);
    const result=await check(native,steps.join('\n'),undefined,{steps});
    assert.equal(result.ok,size===sequence.length);
    assert.equal(result.incomplete,size<sequence.length);
    goalCounts.push(result.goalStates.length);
    if(steps.at(-1)==='apply rules.sas'){
      assert.deepEqual(result.goalStates.map(g=>g.target),
        ['g.length B A = g.length D C','g.angle B A C = g.angle D C A','g.length A C = g.length C A']);
    }
  }
  assert.deepEqual(goalCounts,[1,1,1,3,2,1,0]);
  console.log('Native SAS proof, remaining goals after each brick: '+goalCounts.join(', '));
  await checkFreeGeometry(check);
  await checkWorkshopWithKernel(worlds,check);
  await checkGeometryStudio(check);
  await checkAllBoardControls(check);
  await checkAlternativeBoards(check);
  console.log('Chinese and English first-lesson submissions verified through the workshop.');
} finally {await kernel.dispose();}
console.log(JSON.stringify({full,partials,wrong,skipped,failures:failures.length}));
if(failures.length) process.exitCode=1;
