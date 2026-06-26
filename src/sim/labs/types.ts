import type {SimState} from '../types';

export interface LabCheckResult {
  ok: boolean;
  /** Friendly nudge shown when the check is pending. */
  hint?: string;
}

export interface LabCheck {
  id: string;
  description: string;
  check: (state: SimState) => LabCheckResult;
}

export interface Lab {
  id: string;
  title: string;
  /** Scenario ID this lab is bound to. State is read from that scenario's localStorage slot. */
  scenarioId: string;
  checks: LabCheck[];
}
