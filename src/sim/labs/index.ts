import {labA} from './lab-a';
import {labB} from './lab-b';
import {labC} from './lab-c';
import type {Lab} from './types';

export const LABS: Record<string, Lab> = {
  'lab-a': labA,
  'lab-b': labB,
  'lab-c': labC,
};

export type {Lab, LabCheck, LabCheckResult} from './types';
