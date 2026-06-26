import {makeBudget} from '../engine';
import type {SimState} from '../types';

// Chapter 9 scenario — pre-loaded budgets that show the alert cascade clearly.
// Each budget is pre-seeded close to its first threshold so a few clicks fire
// 75% -> 90% -> 100% in seconds.
export function scenarioCh09(): SimState {
  const monitorOnly = makeBudget({
    id: 'b-monitor',
    name: 'Monitor-only org budget',
    type: 'aiCreditsBundle',
    scope: {kind: 'organization', orgId: 'org-storefront'},
    amountUsd: 1,
    enforcement: 'monitorOnly',
    alertThresholds: [75, 90, 100],
    alertRecipients: ['admin@octo.example'],
  });
  monitorOnly.currentSpendUsd = 0.6;

  const hardStop = makeBudget({
    id: 'b-hardstop',
    name: 'Hard-stop user budget',
    type: 'aiCreditsBundle',
    scope: {kind: 'user', userId: 'user-mona'},
    amountUsd: 1,
    enforcement: 'monitorOnly', // user-level always hard-stops anyway
    alertThresholds: [75, 90, 100],
    alertRecipients: [],
  });
  hardStop.currentSpendUsd = 0.6;

  const ghasLimit = makeBudget({
    id: 'b-ghas-limit',
    name: 'GHAS committers — limit usage',
    type: 'sku',
    targetSkuId: 'ghas-code-security.committer',
    scope: {kind: 'organization', orgId: 'org-storefront'},
    amountUsd: 30,
    enforcement: 'limitUsage',
    alertThresholds: [75, 90, 100],
    alertRecipients: ['security@octo.example'],
  });
  ghasLimit.currentSpendUsd = 30;

  return {
    enterprise: {
      id: 'ent-octo',
      name: 'Octo Industries',
      spendingLimitUsd: 50_000,
      orgs: [
        {id: 'org-storefront', name: 'storefront', costCenterId: 'cc-storefront', memberIds: ['user-mona', 'user-hubot']},
      ],
      costCenters: [
        {id: 'cc-storefront', name: 'Storefront', orgIds: ['org-storefront']},
      ],
      users: [
        {id: 'user-mona', login: 'mona', name: 'Mona Sans'},
        {id: 'user-hubot', login: 'hubot', name: 'Hubot'},
      ],
      budgets: [monitorOnly, hardStop, ghasLimit],
    },
    events: [],
    banners: [],
  };
}
