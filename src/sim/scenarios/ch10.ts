import {makeBudget} from '../engine';
import type {SimState} from '../types';

// Chapter 10 scenario — pre-loaded with the documented overlap anti-pattern.
// Both budgets sit at the same org scope and target the same Actions usage,
// so any Actions event counts toward both. Learners are expected to spot
// that the SKU budget is redundant and confusing, and to delete it.
export function scenarioCh10(): SimState {
  return {
    enterprise: {
      id: 'ent-octo',
      name: 'Octo Industries',
      spendingLimitUsd: 50_000,
      orgs: [
        {id: 'org-storefront', name: 'storefront', costCenterId: 'cc-storefront', memberIds: ['user-mona']},
      ],
      costCenters: [
        {id: 'cc-storefront', name: 'Storefront', orgIds: ['org-storefront']},
      ],
      users: [
        {id: 'user-mona', login: 'mona', name: 'Mona Sans'},
      ],
      budgets: [
        makeBudget({
          id: 'b-actions-product',
          name: 'Actions (product-level)',
          type: 'product',
          targetProductId: 'actions',
          scope: {kind: 'organization', orgId: 'org-storefront'},
          amountUsd: 50,
          enforcement: 'stopUsage',
          alertThresholds: [75, 90, 100],
          alertRecipients: ['admin@octo.example'],
        }),
        makeBudget({
          id: 'b-actions-sku-overlap',
          name: 'Actions Linux 96-core (SKU-level) ← overlap!',
          type: 'sku',
          targetSkuId: 'actions.linux-96core',
          scope: {kind: 'organization', orgId: 'org-storefront'},
          amountUsd: 100,
          enforcement: 'stopUsage',
          alertThresholds: [75, 90, 100],
          alertRecipients: ['admin@octo.example'],
        }),
      ],
    },
    events: [],
    banners: [],
  };
}
