import type {MeterEvent, SimState} from '../types';

// Five pre-seeded GHAS committer events to represent the existing protected
// repos. The lab requires the learner to create a Limit-usage budget and
// confirm that the metered spend keeps flowing on top of these existing
// committers (GHAS-only "new enablement" semantics).
function seededGhasEvents(): MeterEvent[] {
  const now = Date.now();
  return Array.from({length: 5}, (_, i) => ({
    id: `seed-ghas-${i}`,
    timestamp: now - (i + 1) * 86_400_000,
    productId: 'ghas-code-security',
    skuId: 'ghas-code-security.committer',
    units: 1,
    costUsd: 30,
    attribution: {orgId: 'org-payments'},
    description: 'Pre-seeded GHAS committer-month',
  }));
}

export function scenarioLabC(): SimState {
  return {
    enterprise: {
      id: 'ent-fintech',
      name: 'Fintech Co',
      spendingLimitUsd: 20_000,
      orgs: [
        {
          id: 'org-payments',
          name: 'payments',
          memberIds: ['user-sec'],
        },
      ],
      costCenters: [],
      users: [
        {id: 'user-sec', login: 'security-lead', name: 'Security Lead'},
      ],
      budgets: [],
    },
    events: seededGhasEvents(),
    banners: [],
  };
}
