import type {
  AlertFired,
  Budget,
  Enterprise,
  EvaluateResult,
  MeterEvent,
  Scope,
  SimBanner,
  SimState,
} from './types';
import {PRODUCTS} from './products';

function eventMatchesScope(event: MeterEvent, scope: Scope, enterprise: Enterprise): boolean {
  switch (scope.kind) {
    case 'enterprise':
      return true;
    case 'organization':
      return event.attribution.orgId === scope.orgId;
    case 'repository':
      return (
        event.attribution.orgId === scope.orgId &&
        event.attribution.repoId === scope.repoId
      );
    case 'costCenter': {
      const orgId = event.attribution.orgId;
      if (!orgId) return false;
      const cc = enterprise.costCenters.find((c) => c.id === scope.costCenterId);
      return !!cc && cc.orgIds.includes(orgId);
    }
    case 'user':
      return event.attribution.userId === scope.userId;
  }
}

function eventMatchesBudgetTarget(event: MeterEvent, budget: Budget): boolean {
  switch (budget.type) {
    case 'product':
      return event.productId === budget.targetProductId;
    case 'sku':
      return event.skuId === budget.targetSkuId;
    case 'aiCreditsBundle': {
      const product = PRODUCTS.find((p) => p.id === event.productId);
      return !!product?.isAiCredits;
    }
  }
}

// Order in which budgets are evaluated when a meter event lands.
// Real GitHub UBB has a richer model: a user-level budget (ULB) is always
// active, then for AI-credit features the shared pool is consumed before
// any cost-center / org / enterprise budget fires. This simulator collapses
// the pool phase — every event counts toward all matching budgets — and
// orders the budgets by scope so user-level always evaluates first. See
// the "What this simulator simplifies" callout in the chapters.
function scopeOrder(scope: Scope): number {
  switch (scope.kind) {
    case 'user': return 0;
    case 'costCenter': return 1;
    case 'repository': return 2;
    case 'organization': return 3;
    case 'enterprise': return 4;
  }
}

function isHardStop(budget: Budget): boolean {
  // User-level budgets always hard-stop regardless of the enforcement field.
  if (budget.scope.kind === 'user') return true;
  return budget.enforcement === 'stopUsage';
}

export function evaluateEvent(enterprise: Enterprise, event: MeterEvent): EvaluateResult {
  const matching = enterprise.budgets
    .filter((b) => eventMatchesScope(event, b.scope, enterprise))
    .filter((b) => eventMatchesBudgetTarget(event, b))
    .sort((a, b) => scopeOrder(a.scope) - scopeOrder(b.scope));

  const matchingBudgetIds = matching.map((b) => b.id);
  const triggeredAlerts: AlertFired[] = [];

  for (const budget of matching) {
    const newSpend = budget.currentSpendUsd + event.costUsd;
    const pct = (newSpend / budget.amountUsd) * 100;

    for (const t of budget.alertThresholds) {
      if (pct >= t && !budget.triggeredAlertsAt.includes(t)) {
        triggeredAlerts.push({
          budgetId: budget.id,
          threshold: t,
          newSpendUsd: newSpend,
          amountUsd: budget.amountUsd,
        });
      }
    }

    if (isHardStop(budget) && newSpend > budget.amountUsd) {
      return {
        allowed: false,
        blockedByBudgetId: budget.id,
        triggeredAlerts,
        matchingBudgetIds,
      };
    }
  }

  return {allowed: true, triggeredAlerts, matchingBudgetIds};
}

function budgetLabel(budget: Budget, enterprise: Enterprise): string {
  const scope = budget.scope;
  const scopeLabel = (() => {
    switch (scope.kind) {
      case 'enterprise':
        return enterprise.name;
      case 'organization': {
        const o = enterprise.orgs.find((x) => x.id === scope.orgId);
        return `org ${o?.name ?? scope.orgId}`;
      }
      case 'repository':
        return `repo ${scope.repoId}`;
      case 'costCenter': {
        const c = enterprise.costCenters.find((x) => x.id === scope.costCenterId);
        return `cost center ${c?.name ?? scope.costCenterId}`;
      }
      case 'user': {
        const u = enterprise.users.find((x) => x.id === scope.userId);
        return `user @${u?.login ?? scope.userId}`;
      }
    }
  })();
  return `${budget.name} (${scopeLabel})`;
}

function uid(): string {
  if (typeof globalThis.crypto !== 'undefined' && 'randomUUID' in globalThis.crypto) {
    return globalThis.crypto.randomUUID();
  }
  return `id-${Math.random().toString(36).slice(2)}-${Date.now()}`;
}

export function applyEvent(state: SimState, event: MeterEvent): SimState {
  const evalResult = evaluateEvent(state.enterprise, event);
  const matchingSet = new Set(evalResult.matchingBudgetIds);

  // Record alerts on every matching budget — including budgets on a blocked
  // event. Real GitHub fires the 75/90/100% alerts that crossed during the
  // same request that triggered the hard stop; this matches that behavior.
  // For blocked events, spend is NOT applied; for allowed events, spend IS.
  const updatedBudgets = state.enterprise.budgets.map((b) => {
    if (!matchingSet.has(b.id)) return b;
    const hypotheticalSpend = b.currentSpendUsd + event.costUsd;
    const newlyTriggered = b.alertThresholds.filter(
      (t) => (hypotheticalSpend / b.amountUsd) * 100 >= t && !b.triggeredAlertsAt.includes(t),
    );
    const nextSpend = evalResult.allowed ? hypotheticalSpend : b.currentSpendUsd;
    return {
      ...b,
      currentSpendUsd: nextSpend,
      triggeredAlertsAt: [...b.triggeredAlertsAt, ...newlyTriggered].sort((x, y) => x - y),
    };
  });

  const alertBanners: SimBanner[] = evalResult.triggeredAlerts.map((a) => {
    const budget = updatedBudgets.find((b) => b.id === a.budgetId)!;
    const level: SimBanner['level'] =
      a.threshold >= 100 ? 'danger' : a.threshold >= 90 ? 'warning' : 'info';
    return {
      id: uid(),
      level,
      ts: event.timestamp,
      message: `${budgetLabel(budget, state.enterprise)} reached ${a.threshold}% — $${a.newSpendUsd.toFixed(2)} of $${a.amountUsd.toFixed(2)}.`,
    };
  });

  if (!evalResult.allowed) {
    const blockedId = evalResult.blockedByBudgetId;
    const budget = updatedBudgets.find((b) => b.id === blockedId)!;
    return {
      ...state,
      enterprise: {...state.enterprise, budgets: updatedBudgets},
      banners: [
        ...state.banners,
        ...alertBanners,
        {
          id: uid(),
          level: 'danger',
          ts: event.timestamp,
          message: `Blocked by ${budgetLabel(budget, state.enterprise)} — ${event.description ?? event.productId} was not charged.`,
        },
      ],
    };
  }

  return {
    enterprise: {...state.enterprise, budgets: updatedBudgets},
    events: [...state.events, event],
    banners: [...state.banners, ...alertBanners],
  };
}

export function makeBudget(input: Omit<Budget, 'currentSpendUsd' | 'triggeredAlertsAt'>): Budget {
  return {...input, currentSpendUsd: 0, triggeredAlertsAt: []};
}
