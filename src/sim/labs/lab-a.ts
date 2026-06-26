import type {Lab} from './types';

export const labA: Lab = {
  id: 'lab-a',
  title: 'Build an org with cost centers & budgets',
  scenarioId: 'lab-a',
  checks: [
    {
      id: 'ent-aicredits',
      description:
        'Bundled AI credits budget at the Enterprise scope, Monitor only, amount ≥ $50, with at least one alert recipient',
      check: (s) => {
        const b = s.enterprise.budgets.find(
          (x) => x.type === 'aiCreditsBundle' && x.scope.kind === 'enterprise',
        );
        if (!b) {
          return {
            ok: false,
            hint: 'No enterprise-scope Bundled AI credits budget yet. Use New budget.',
          };
        }
        if (b.enforcement !== 'monitorOnly') {
          return {ok: false, hint: 'Set Enforcement to Monitor only.'};
        }
        if (b.amountUsd < 50) {
          return {ok: false, hint: `Amount is $${b.amountUsd}; need at least $50.`};
        }
        if (!b.alertRecipients || b.alertRecipients.length === 0) {
          return {
            ok: false,
            hint: 'Add at least one alert recipient (e.g. admin@acme) — monitor-only without recipients means nobody is notified.',
          };
        }
        return {ok: true};
      },
    },
    {
      id: 'hw-actions',
      description:
        'Product-level Actions budget on the Hardware cost center, Stop usage, amount ≥ $30',
      check: (s) => {
        const b = s.enterprise.budgets.find(
          (x) =>
            x.type === 'product' &&
            x.targetProductId === 'actions' &&
            x.scope.kind === 'costCenter' &&
            x.scope.costCenterId === 'cc-hardware',
        );
        if (!b) {
          return {
            ok: false,
            hint: 'No Actions budget on the Hardware cost center yet.',
          };
        }
        if (b.enforcement !== 'stopUsage') {
          return {ok: false, hint: 'Enable "Stop usage when budget limit is reached".'};
        }
        if (b.amountUsd < 30) {
          return {ok: false, hint: `Amount is $${b.amountUsd}; need at least $30.`};
        }
        return {ok: true};
      },
    },
    {
      id: 'sw-actions',
      description:
        'Product-level Actions budget on the Software cost center, Stop usage, amount ≥ $50',
      check: (s) => {
        const b = s.enterprise.budgets.find(
          (x) =>
            x.type === 'product' &&
            x.targetProductId === 'actions' &&
            x.scope.kind === 'costCenter' &&
            x.scope.costCenterId === 'cc-software',
        );
        if (!b) {
          return {
            ok: false,
            hint: 'No Actions budget on the Software cost center yet.',
          };
        }
        if (b.enforcement !== 'stopUsage') {
          return {ok: false, hint: 'Enable "Stop usage when budget limit is reached".'};
        }
        if (b.amountUsd < 50) {
          return {ok: false, hint: `Amount is $${b.amountUsd}; need at least $50.`};
        }
        return {ok: true};
      },
    },
    {
      id: 'alex-override',
      description: 'Per-user AI credit override on @alex, amount ≥ $15',
      check: (s) => {
        const b = s.enterprise.budgets.find(
          (x) =>
            x.type === 'aiCreditsBundle' &&
            x.scope.kind === 'user' &&
            x.scope.userId === 'user-alex',
        );
        if (!b) {
          return {
            ok: false,
            hint: 'No per-user AI credit budget on @alex yet. Pick "Users" as the scope.',
          };
        }
        if (b.amountUsd < 15) {
          return {ok: false, hint: `Amount is $${b.amountUsd}; need at least $15.`};
        }
        return {ok: true};
      },
    },
  ],
};
