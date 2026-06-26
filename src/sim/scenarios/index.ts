import type {SimState} from '../types';
import {scenarioCh07} from './ch07';
import {scenarioCh08} from './ch08';
import {scenarioCh09} from './ch09';
import {scenarioCh10} from './ch10';
import {scenarioLabA} from './lab-a';
import {scenarioLabB} from './lab-b';
import {scenarioLabC} from './lab-c';

export const SCENARIOS: Record<string, () => SimState> = {
  ch07: scenarioCh07,
  ch08: scenarioCh08,
  ch09: scenarioCh09,
  ch10: scenarioCh10,
  'lab-a': scenarioLabA,
  'lab-b': scenarioLabB,
  'lab-c': scenarioLabC,
};

export type ScenarioId = keyof typeof SCENARIOS;
