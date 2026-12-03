import assert from 'node:assert/strict';
import {parseHTML} from 'linkedom';
import {mountWorkshop} from '../workshop.js';

// Exercise the normal card click → proof builder → kernel → learner feedback path in an isolated DOM.
export async function checkWorkshopWithKernel(worlds,checker) {
  const first=worlds[0].levels[0];
  for (const lang of ['zh','en']) {
    const {document,window}=parseHTML('<html><head></head><body><main></main></body></html>');
    const root=document.querySelector('main');
    const location=new URL('http://localhost/?level='+first.id+'&lang='+lang);
    let pending;
    mountWorkshop(root,{worlds,location,events:window,history:{replaceState(){},pushState(){}},configureUI(){},
      checkProof(...args){pending=checker(...args);return pending;}});
    const click=async button=>{button.click();await pending;await new Promise(r=>setImmediate(r));};
    await click(root.querySelector('[data-card="'+first.id+'/'+first.steps.length+'"]'));
    assert.ok(root.querySelector('.notice.retry'),lang);
    for(let i=0;i<first.steps.length;i++)await click(root.querySelector('[data-card="'+first.id+'/'+i+'"]'));
    assert.equal(root.querySelectorAll('.steps li').length,first.steps.length);
    assert.ok(root.querySelector('.success'),lang);
  }
}
