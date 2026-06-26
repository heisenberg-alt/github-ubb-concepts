import React, {useState} from 'react';
import {Button} from '../atoms/Button';
import {Pill, type PillTone} from '../atoms/Pill';
import {ProgressBar} from '../atoms/ProgressBar';
import {useSim} from '../SimContext';
import type {Enterprise, Scope} from '@site/src/sim/types';
import {NewBudgetModal} from './NewBudgetModal';
import styles from '../sim.module.css';

function describeScope(scope: Scope, ent: Enterprise): string {
  switch (scope.kind) {
    case 'enterprise':
      return `Enterprise · ${ent.name}`;
    case 'organization':
      return `Org · ${ent.orgs.find((o) => o.id === scope.orgId)?.name ?? scope.orgId}`;
    case 'repository': {
      const orgName = ent.orgs.find((o) => o.id === scope.orgId)?.name ?? scope.orgId;
      return `Repo · ${orgName}/${scope.repoId}`;
    }
    case 'costCenter':
      return `Cost center · ${ent.costCenters.find((c) => c.id === scope.costCenterId)?.name ?? scope.costCenterId}`;
    case 'user':
      if (!scope.userId) return 'Users · Universal (all licensed users)';
      return `Users · @${ent.users.find((u) => u.id === scope.userId)?.login ?? scope.userId}`;
  }
}

function describeType(b: {type: string; targetProductId?: string; targetSkuId?: string}): string {
  if (b.type === 'aiCreditsBundle') return 'Bundled AI credits';
  if (b.type === 'product') return `Product · ${b.targetProductId}`;
  return `SKU · ${b.targetSkuId}`;
}

function describeEnforcement(b: {scope: Scope; enforcement: string}): string {
  if (b.scope.kind === 'user') return 'User-level (always hard stop)';
  if (b.enforcement === 'stopUsage') return 'Hard stop';
  if (b.enforcement === 'limitUsage') return 'Limit usage (new enablement only)';
  return 'Monitor only';
}

export function BudgetsPage() {
  const {state, dispatch} = useSim();
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className={styles.pageHeader}>
        <h2 className={styles.h1} style={{margin: 0}}>
          Budgets and alerts
        </h2>
        <Button variant="primary" onClick={() => setOpen(true)}>
          New budget
        </Button>
      </div>

      {state.enterprise.budgets.length === 0 ? (
        <div className={styles.emptyState}>
          No budgets yet — click <strong>New budget</strong> to create your first one.
        </div>
      ) : (
        state.enterprise.budgets.map((b) => {
          const pct = (b.currentSpendUsd / b.amountUsd) * 100;
          const tone: PillTone =
            pct >= 100 ? 'danger' : pct >= 90 ? 'attention' : pct >= 75 ? 'attention' : 'success';
          return (
            <div key={b.id} className={styles.budgetCard}>
              <div className={styles.budgetCardHeader}>
                <div>
                  <div className={styles.budgetCardTitle}>{b.name}</div>
                  <div className={styles.budgetCardMeta}>
                    {describeType(b)} · {describeScope(b.scope, state.enterprise)} ·{' '}
                    {describeEnforcement(b)}
                  </div>
                </div>
                <Pill tone={tone}>{pct.toFixed(0)}%</Pill>
              </div>
              <ProgressBar pct={pct} />
              <div className={styles.budgetCardFooter}>
                <span>
                  ${b.currentSpendUsd.toFixed(2)} of ${b.amountUsd.toFixed(2)}
                </span>
                <span>
                  {b.triggeredAlertsAt.length > 0 && (
                    <span>Alerts fired: {b.triggeredAlertsAt.join(', ')}%</span>
                  )}
                  <button
                    type="button"
                    className={styles.miniBtn}
                    onClick={() => dispatch({type: 'deleteBudget', budgetId: b.id})}
                  >
                    Delete
                  </button>
                </span>
              </div>
            </div>
          );
        })
      )}

      <NewBudgetModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
