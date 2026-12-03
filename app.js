import {check,dispose} from 'lean4bricks/runtime/lean.mjs';
import {makeProofChecker} from 'lean4bricks/proof.js';
import {configureUI} from 'lean4bricks/i18n/ui.js';
import {worlds} from './course/index.js';
import {mountWorkshop} from './workshop.js';

let storage;
try { storage=window.localStorage; } catch { /* Browsing without storage still works. */ }
mountWorkshop(document.querySelector('#app'),{worlds,storage,location:window.location,
  history:window.history,events:window,configureUI,checkProof:makeProofChecker(check)});
window.addEventListener('pagehide',dispose);
