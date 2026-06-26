import type {Lab} from './types';

export const labB: Lab = {
  id: 'lab-b',
  title: 'Runaway Copilot cloud agent',
  scenarioId: 'lab-b',
  checks: [
    {
      id: 'all-three-alerts',
      description:
        "75%, 90%, and 100% alerts have all fired on Morgan's user-level budget",
      check: (s) => {
        const b = s.enterprise.budgets.find((x) => x.id === 'b-ulb-morgan');
        if (!b) return {ok: false, hint: "The Morgan ULB is missing — try resetting the scenario."};
        const has75 = b.triggeredAlertsAt.includes(75);
        const has90 = b.triggeredAlertsAt.includes(90);
        const has100 = b.triggeredAlertsAt.includes(100);
        if (!has75) return {ok: false, hint: '75% alert not yet fired — keep sending Opus prompts as Morgan.'};
        if (!has90) return {ok: false, hint: '90% alert not yet fired — one more Opus prompt should do it.'};
        if (!has100) return {ok: false, hint: '100% alert not yet fired — one more Opus prompt.'};
        return {ok: true};
      },
    },
    {
      id: 'block-banner',
      description: 'At least one block banner exists, proving the hard stop fired',
      check: (s) => {
        const ok = s.banners.some(
          (b) => b.level === 'danger' && b.message.toLowerCase().includes('blocked by'),
        );
        return {
          ok,
          hint: ok
            ? undefined
            : 'No block banner yet. Click a prompt button one more time after Morgan hits 100% — the engine refuses the spend and emits a danger banner.',
        };
      },
    },
    {
      id: 'spend-just-under-100',
      description: "Morgan's spend was NOT charged for the blocking event (still ≤ $1.00)",
      check: (s) => {
        const b = s.enterprise.budgets.find((x) => x.id === 'b-ulb-morgan');
        if (!b) return {ok: false};
        const ok = b.currentSpendUsd <= b.amountUsd;
        return {
          ok,
          hint: ok
            ? undefined
            : `Spend is $${b.currentSpendUsd.toFixed(2)} which is > $${b.amountUsd}. The hard stop is supposed to PREVENT the spend.`,
        };
      },
    },
  ],
};
