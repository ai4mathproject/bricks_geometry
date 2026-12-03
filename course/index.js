import {challengeWorlds} from './challenges.js';
import {worlds as foundations} from './foundations.js';
import {worlds as areas} from './areas.js';
import {worlds as advanced} from './advanced.js';
import {worlds as classics} from './classics.js';
export const worlds=[...foundations,...areas,...advanced.filter(w=>w.id!=='euler'),...classics,...advanced.filter(w=>w.id==='euler'),...challengeWorlds];
export const levels=worlds.flatMap(world=>world.levels);
