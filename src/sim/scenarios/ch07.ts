import {makeBudget} from '../engine';
import type {SimState} from '../types';

export function scenarioCh07(): SimState {
  return {
    enterprise: {
      id: 'ent-octo',
      name: 'Octo Industries',
      spendingLimitUsd: 50_000,
      orgs: [
        {
          id: 'org-storefront',
          name: 'storefront',
          costCenterId: 'cc-storefront',
          memberIds: ['user-mona', 'user-hubot'],
        },
        {
          id: 'org-data',
          name: 'data-platform',
          costCenterId: 'cc-data',
          memberIds: ['user-octo'],
        },
      ],
      costCenters: [
        {id: 'cc-storefront', name: 'Storefront', orgIds: ['org-storefront']},
        {id: 'cc-data', name: 'Data Platform', orgIds: ['org-data']},
      ],
      users: [
        {id: 'user-mona', login: 'mona', name: 'Mona Sans'},
        {id: 'user-hubot', login: 'hubot', name: 'Hubot'},
        {id: 'user-octo', login: 'octo', name: 'Octo Cat'},
      ],
      budgets: [
        makeBudget({
          id: 'b-org-copilot',
          name: 'Storefront Copilot AI credits',
          type: 'aiCreditsBundle',
          scope: {kind: 'organization', orgId: 'org-storefront'},
          amountUsd: 20,
          enforcement: 'monitorOnly',
          alertThresholds: [75, 90, 100],
          alertRecipients: ['admin@octo.example'],
        }),
      ],
    },
    events: [],
    banners: [],
  };
}
