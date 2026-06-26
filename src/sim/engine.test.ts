import {describe, expect, it} from 'vitest';
import {applyEvent, evaluateEvent, makeBudget} from './engine';
import type {Enterprise, MeterEvent, SimState} from './types';

function baseEnterprise(): Enterprise {
  return {
    id: 'ent',
    name: 'Octo Industries',
    orgs: [
      {id: 'org-1', name: 'storefront', costCenterId: 'cc-1', memberIds: ['user-1']},
      {id: 'org-2', name: 'data-platform', costCenterId: 'cc-2', memberIds: ['user-2']},
    ],
    costCenters: [
      {id: 'cc-1', name: 'Storefront', orgIds: ['org-1']},
      {id: 'cc-2', name: 'Data Platform', orgIds: ['org-2']},
    ],
    users: [
      {id: 'user-1', login: 'mona', name: 'Mona'},
      {id: 'user-2', login: 'hubot', name: 'Hubot'},
    ],
    budgets: [],
  };
}

function mkEvent(overrides: Partial<MeterEvent> = {}): MeterEvent {
  return {
    id: 'ev',
    timestamp: 0,
    productId: 'copilot-premium',
    skuId: 'copilot-premium.chat-gpt5',
    units: 1,
    costUsd: 1,
    attribution: {userId: 'user-1', orgId: 'org-1'},
    ...overrides,
  };
}

describe('evaluateEvent', () => {
  it('allows usage when no budgets exist', () => {
    const ent = baseEnterprise();
    const res = evaluateEvent(ent, mkEvent({costUsd: 5}));
    expect(res.allowed).toBe(true);
    if (res.allowed) {
      expect(res.matchingBudgetIds).toEqual([]);
      expect(res.triggeredAlerts).toEqual([]);
    }
  });

  it('fires the 75% alert when spend crosses the threshold', () => {
    const ent = baseEnterprise();
    const budget = makeBudget({
      id: 'b1',
      name: 'Copilot org budget',
      type: 'product',
      targetProductId: 'copilot-premium',
      scope: {kind: 'organization', orgId: 'org-1'},
      amountUsd: 100,
      enforcement: 'stopUsage',
      alertThresholds: [75, 90, 100],
      alertRecipients: ['admin@octo'],
    });
    budget.currentSpendUsd = 70;
    ent.budgets.push(budget);

    const res = evaluateEvent(ent, mkEvent({costUsd: 6}));
    expect(res.allowed).toBe(true);
    if (res.allowed) {
      expect(res.triggeredAlerts).toEqual([
        expect.objectContaining({budgetId: 'b1', threshold: 75}),
      ]);
    }
  });

  it('user-level budget hard-stops even when enforcement is monitorOnly', () => {
    const ent = baseEnterprise();
    const budget = makeBudget({
      id: 'user-budget',
      name: 'User AI credits',
      type: 'aiCreditsBundle',
      scope: {kind: 'user', userId: 'user-1'},
      amountUsd: 10,
      enforcement: 'monitorOnly',
      alertThresholds: [75, 90, 100],
      alertRecipients: [],
    });
    budget.currentSpendUsd = 9;
    ent.budgets.push(budget);

    const res = evaluateEvent(ent, mkEvent({costUsd: 2}));
    expect(res.allowed).toBe(false);
    if (!res.allowed) {
      expect(res.blockedByBudgetId).toBe('user-budget');
    }
  });

  it('user-level budget blocks even when enterprise budget has capacity', () => {
    const ent = baseEnterprise();
    ent.budgets.push(
      makeBudget({
        id: 'ent-budget',
        name: 'Enterprise AI credits',
        type: 'aiCreditsBundle',
        scope: {kind: 'enterprise'},
        amountUsd: 10000,
        enforcement: 'stopUsage',
        alertThresholds: [75, 90, 100],
        alertRecipients: [],
      }),
    );
    const userBudget = makeBudget({
      id: 'user-budget',
      name: 'Per-user cap',
      type: 'aiCreditsBundle',
      scope: {kind: 'user', userId: 'user-1'},
      amountUsd: 5,
      enforcement: 'stopUsage',
      alertThresholds: [75, 90, 100],
      alertRecipients: [],
    });
    userBudget.currentSpendUsd = 4;
    ent.budgets.push(userBudget);

    const res = evaluateEvent(ent, mkEvent({costUsd: 2}));
    expect(res.allowed).toBe(false);
    if (!res.allowed) {
      expect(res.blockedByBudgetId).toBe('user-budget');
    }
  });

  it('limitUsage enforcement does not block metered events (GHAS semantics)', () => {
    const ent = baseEnterprise();
    const budget = makeBudget({
      id: 'ghas-budget',
      name: 'GHAS Code Security',
      type: 'sku',
      targetSkuId: 'ghas-code-security.committer',
      scope: {kind: 'organization', orgId: 'org-1'},
      amountUsd: 100,
      enforcement: 'limitUsage',
      alertThresholds: [75, 90, 100],
      alertRecipients: [],
    });
    budget.currentSpendUsd = 100;
    ent.budgets.push(budget);

    const event = mkEvent({
      productId: 'ghas-code-security',
      skuId: 'ghas-code-security.committer',
      costUsd: 30,
    });
    const res = evaluateEvent(ent, event);
    expect(res.allowed).toBe(true);
  });

  it('cost-center budget matches events from any org inside the CC', () => {
    const ent = baseEnterprise();
    ent.budgets.push(
      makeBudget({
        id: 'cc-budget',
        name: 'Storefront actions',
        type: 'product',
        targetProductId: 'actions',
        scope: {kind: 'costCenter', costCenterId: 'cc-1'},
        amountUsd: 100,
        enforcement: 'monitorOnly',
        alertThresholds: [75],
        alertRecipients: [],
      }),
    );
    const res = evaluateEvent(
      ent,
      mkEvent({
        productId: 'actions',
        skuId: 'actions.linux-2core',
        costUsd: 80,
        attribution: {orgId: 'org-1'},
      }),
    );
    expect(res.matchingBudgetIds).toContain('cc-budget');
  });

  it('aiCreditsBundle matches any AI-credit product', () => {
    const ent = baseEnterprise();
    ent.budgets.push(
      makeBudget({
        id: 'ai-bundle',
        name: 'Bundle',
        type: 'aiCreditsBundle',
        scope: {kind: 'enterprise'},
        amountUsd: 1000,
        enforcement: 'monitorOnly',
        alertThresholds: [],
        alertRecipients: [],
      }),
    );
    const sparkEvent = mkEvent({productId: 'spark', skuId: 'spark.prompt'});
    const actionsEvent = mkEvent({productId: 'actions', skuId: 'actions.linux-2core'});
    expect(evaluateEvent(ent, sparkEvent).matchingBudgetIds).toContain('ai-bundle');
    expect(evaluateEvent(ent, actionsEvent).matchingBudgetIds).not.toContain('ai-bundle');
  });
});

describe('applyEvent', () => {
  it('updates spend and triggered alerts on a successful event', () => {
    const ent = baseEnterprise();
    ent.budgets.push(
      makeBudget({
        id: 'b1',
        name: 'Org budget',
        type: 'product',
        targetProductId: 'copilot-premium',
        scope: {kind: 'organization', orgId: 'org-1'},
        amountUsd: 100,
        enforcement: 'monitorOnly',
        alertThresholds: [75, 90, 100],
        alertRecipients: [],
      }),
    );
    const state: SimState = {enterprise: ent, events: [], banners: []};
    const next = applyEvent(state, mkEvent({costUsd: 80}));
    expect(next.enterprise.budgets[0].currentSpendUsd).toBe(80);
    expect(next.enterprise.budgets[0].triggeredAlertsAt).toEqual([75]);
    expect(next.events).toHaveLength(1);
    expect(next.banners).toHaveLength(1);
  });

  it('does not charge spend when an event is blocked', () => {
    const ent = baseEnterprise();
    const userBudget = makeBudget({
      id: 'user-budget',
      name: 'Per-user cap',
      type: 'aiCreditsBundle',
      scope: {kind: 'user', userId: 'user-1'},
      amountUsd: 10,
      enforcement: 'stopUsage',
      alertThresholds: [75, 90, 100],
      alertRecipients: [],
    });
    userBudget.currentSpendUsd = 9;
    ent.budgets.push(userBudget);

    const state: SimState = {enterprise: ent, events: [], banners: []};
    const next = applyEvent(state, mkEvent({costUsd: 5}));
    expect(next.enterprise.budgets[0]!.currentSpendUsd).toBe(9);
    expect(next.events).toHaveLength(0);
    expect(next.banners[next.banners.length - 1]!.level).toBe('danger');
  });

  it('records 75/90/100 threshold alerts on the same event that blocks (matches real GitHub)', () => {
    const ent = baseEnterprise();
    const userBudget = makeBudget({
      id: 'user-budget',
      name: 'Per-user cap',
      type: 'aiCreditsBundle',
      scope: {kind: 'user', userId: 'user-1'},
      amountUsd: 1,
      enforcement: 'stopUsage',
      alertThresholds: [75, 90, 100],
      alertRecipients: [],
    });
    userBudget.currentSpendUsd = 0.5;
    ent.budgets.push(userBudget);

    const state: SimState = {enterprise: ent, events: [], banners: []};
    // One large event lands the hypothetical spend at $1.50 (150%), so 75/90/100
    // all qualify. The event is then blocked, so spend stays at $0.50, but the
    // alerts must still be recorded.
    const next = applyEvent(state, mkEvent({costUsd: 1}));
    const budget = next.enterprise.budgets[0]!;
    expect(budget.currentSpendUsd).toBe(0.5);
    expect(budget.triggeredAlertsAt).toEqual([75, 90, 100]);
    // Banner trail: 3 threshold banners + 1 block banner.
    const recentLevels = next.banners.slice(-4).map((b) => b.level);
    expect(recentLevels).toContain('danger'); // 100% + block
    expect(recentLevels).toContain('warning'); // 90%
    expect(recentLevels).toContain('info'); // 75%
  });
});
