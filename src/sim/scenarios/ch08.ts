import {makeBudget} from '../engine';
import type {SimState} from '../types';

// Chapter 8 scenario — richer org structure for teaching cost centers.
export function scenarioCh08(): SimState {
  return {
    enterprise: {
      id: 'ent-northwind',
      name: 'Northwind',
      spendingLimitUsd: 100_000,
      orgs: [
        {id: 'org-platform', name: 'platform', costCenterId: 'cc-engineering', memberIds: ['user-alex', 'user-priya']},
        {id: 'org-storefront', name: 'storefront', costCenterId: 'cc-engineering', memberIds: ['user-mona']},
        {id: 'org-analytics', name: 'analytics', costCenterId: 'cc-data', memberIds: ['user-jordan']},
        {id: 'org-growth', name: 'growth', costCenterId: 'cc-marketing', memberIds: ['user-sam']},
      ],
      costCenters: [
        {id: 'cc-engineering', name: 'Engineering', orgIds: ['org-platform', 'org-storefront']},
        {id: 'cc-data', name: 'Data & Analytics', orgIds: ['org-analytics'], spendingLimitExcluded: true},
        {id: 'cc-marketing', name: 'Marketing-tech', orgIds: ['org-growth']},
      ],
      users: [
        {id: 'user-alex', login: 'alex', name: 'Alex Patel'},
        {id: 'user-priya', login: 'priya', name: 'Priya Singh'},
        {id: 'user-mona', login: 'mona', name: 'Mona Sans'},
        {id: 'user-jordan', login: 'jordan', name: 'Jordan Lee'},
        {id: 'user-sam', login: 'sam', name: 'Sam Rivera'},
      ],
      budgets: [
        makeBudget({
          id: 'b-cc-eng-actions',
          name: 'Engineering Actions',
          type: 'product',
          targetProductId: 'actions',
          scope: {kind: 'costCenter', costCenterId: 'cc-engineering'},
          amountUsd: 50,
          enforcement: 'stopUsage',
          alertThresholds: [75, 90, 100],
          alertRecipients: ['engineering-admin@northwind.example'],
        }),
        makeBudget({
          id: 'b-cc-data-aicredits',
          name: 'Data Copilot AI credits',
          type: 'aiCreditsBundle',
          scope: {kind: 'costCenter', costCenterId: 'cc-data'},
          amountUsd: 10,
          enforcement: 'stopUsage',
          alertThresholds: [75, 90, 100],
          alertRecipients: ['data-admin@northwind.example'],
        }),
      ],
    },
    events: [],
    banners: [],
  };
}
