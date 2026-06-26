import type {Lab} from './types';

const SEEDED_GHAS_EVENTS = 5;

export const labC: Lab = {
  id: 'lab-c',
  title: 'GHAS limit-usage cap',
  scenarioId: 'lab-c',
  checks: [
    {
      id: 'ghas-budget',
      description:
        'SKU-level budget on ghas-code-security.committer at the payments org scope, Limit usage enforcement',
      check: (s) => {
        const b = s.enterprise.budgets.find(
          (x) =>
            x.type === 'sku' && x.targetSkuId === 'ghas-code-security.committer',
        );
        if (!b) {
          return {
            ok: false,
            hint: 'No SKU budget on ghas-code-security.committer yet. Pick "SKU-level budget" and the Code Security SKU.',
          };
        }
        if (b.scope.kind !== 'organization' || b.scope.orgId !== 'org-payments') {
          return {ok: false, hint: 'Scope must be Organization → payments.'};
        }
        if (b.enforcement !== 'limitUsage') {
          return {
            ok: false,
            hint: 'Set Enforcement to "Limit usage when budget limit is reached" — the GHAS-specific option.',
          };
        }
        return {ok: true};
      },
    },
    {
      id: 'metered-continues',
      description:
        'After the budget is exhausted, you fired at least one more GHAS committer event — metered spend continues under Limit usage',
      check: (s) => {
        const ghasEvents = s.events.filter(
          (e) => e.productId === 'ghas-code-security',
        );
        const ok = ghasEvents.length > SEEDED_GHAS_EVENTS;
        return {
          ok,
          hint: ok
            ? undefined
            : `Click "🛡 GHAS committer" at least once. Currently ${ghasEvents.length} events; the scenario seeded ${SEEDED_GHAS_EVENTS}, so you need ${SEEDED_GHAS_EVENTS + 1}+ to prove metered spend continued.`,
        };
      },
    },
  ],
};
