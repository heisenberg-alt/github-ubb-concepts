import {makeBudget} from '../engine';
import type {SimState} from '../types';

// Pre-loaded $0.50 spend on a $1 ULB. Two Claude Opus 4.7 (27×) prompts will:
//   click 1 → $0.77 (77%): 75% alert fires, allowed
//   click 2 → $1.04 (104%): 90% AND 100% alerts fire, BLOCKED (spend stays at $0.77)
// This lets the learner see the full cascade in two clicks.
export function scenarioLabB(): SimState {
  const ulb = makeBudget({
    id: 'b-ulb-morgan',
    name: 'Per-user AI credits',
    type: 'aiCreditsBundle',
    scope: {kind: 'user', userId: 'user-morgan'},
    amountUsd: 1,
    enforcement: 'monitorOnly', // user-level always hard-stops regardless
    alertThresholds: [75, 90, 100],
    alertRecipients: ['admin@runaway.example'],
  });
  ulb.currentSpendUsd = 0.5;

  return {
    enterprise: {
      id: 'ent-runaway',
      name: 'Runaway Inc',
      spendingLimitUsd: 1_000,
      orgs: [
        {
          id: 'org-product',
          name: 'product',
          memberIds: ['user-morgan'],
        },
      ],
      costCenters: [],
      users: [{id: 'user-morgan', login: 'morgan', name: 'Morgan Reyes'}],
      budgets: [ulb],
    },
    events: [],
    banners: [],
  };
}
