import React, {useMemo, useState} from 'react';
import {Button} from '../atoms/Button';
import {KebabMenu} from '../atoms/KebabMenu';
import {Pill, type PillTone} from '../atoms/Pill';
import {ProgressBar} from '../atoms/ProgressBar';
import {useSim} from '../SimContext';
import type {Budget, Enterprise, Scope} from '@site/src/sim/types';
import {NewBudgetModal} from './NewBudgetModal';
import styles from '../sim.module.css';

/** Mirrors GitHub Enterprise's "Budgets and alerts" page. */

type ScopeFilter = 'all' | Scope['kind'];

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

function describeType(b: Pick<Budget, 'type' | 'targetProductId' | 'targetSkuId'>): string {
  if (b.type === 'aiCreditsBundle') return 'Bundled AI credits';
  if (b.type === 'product') return `Product · ${b.targetProductId}`;
  return `SKU · ${b.targetSkuId}`;
}

function describeEnforcement(b: Pick<Budget, 'scope' | 'enforcement'>): string {
  if (b.scope.kind === 'user') return 'User-level (always hard stop)';
  if (b.enforcement === 'stopUsage') return 'Stop usage';
  if (b.enforcement === 'limitUsage') return 'Limit usage';
  return 'Monitor only';
}

const SCOPE_ORDER: Scope['kind'][] = ['enterprise', 'costCenter', 'organization', 'repository', 'user'];
const SCOPE_LABEL: Record<Scope['kind'], string> = {
  enterprise: 'Enterprise',
  costCenter: 'Cost centers',
  organization: 'Organizations',
  repository: 'Repositories',
  user: 'Users',
};

export function BudgetsPage() {
  const {state, dispatch} = useSim();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<ScopeFilter>('all');
  const [includedAlerts, setIncludedAlerts] = useState(true);

  const grouped = useMemo(() => {
    const visible =
      filter === 'all'
        ? state.enterprise.budgets
        : state.enterprise.budgets.filter((b) => b.scope.kind === filter);
    const buckets = new Map<Scope['kind'], Budget[]>();
    for (const b of visible) {
      const k = b.scope.kind;
      if (!buckets.has(k)) buckets.set(k, []);
      buckets.get(k)!.push(b);
    }
    return SCOPE_ORDER
      .filter((k) => buckets.has(k))
      .map((k) => ({kind: k, budgets: buckets.get(k)!}));
  }, [state.enterprise.budgets, filter]);

  return (
    <div>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <h2 className={styles.h1} style={{margin: 0}}>Budgets and alerts</h2>
          <p className={styles.subtitle} style={{marginTop: 4}}>
            Set budgets to control spending on metered products.
          </p>
        </div>
        <div className={styles.toolbarActions}>
          <span className={styles.filterPill}>
            <span style={{color: 'var(--ghu-fg-muted)', fontSize: 12}}>Scope:</span>
            <select value={filter} onChange={(e) => setFilter(e.target.value as ScopeFilter)}>
              <option value="all">All</option>
              <option value="enterprise">Enterprise</option>
              <option value="costCenter">Cost centers</option>
              <option value="organization">Organizations</option>
              <option value="repository">Repositories</option>
              <option value="user">Users</option>
            </select>
          </span>
          <Button variant="primary" onClick={() => setOpen(true)}>New budget</Button>
        </div>
      </div>

      {grouped.length === 0 ? (
        <div className={styles.emptyState}>
          No budgets {filter === 'all' ? 'yet' : `at the ${SCOPE_LABEL[filter as Scope['kind']]} scope`} — click <strong>New budget</strong> to create one.
        </div>
      ) : (
        grouped.map(({kind, budgets}) => (
          <div key={kind}>
            <div className={styles.groupLabel}>{SCOPE_LABEL[kind]} scope</div>
            {budgets.map((b) => {
              const pct = (b.currentSpendUsd / b.amountUsd) * 100;
              const tone: PillTone =
                pct >= 100 ? 'danger' : pct >= 90 ? 'attention' : pct >= 75 ? 'attention' : 'success';
              return (
                <div key={b.id} className={styles.budgetCard}>
                  <div className={styles.budgetCardHeader}>
                    <div style={{minWidth: 0, flex: 1}}>
                      <div className={styles.budgetCardTitle}>{b.name}</div>
                      <div className={styles.budgetCardMeta}>
                        {describeType(b)} · {describeScope(b.scope, state.enterprise)} · {describeEnforcement(b)}
                      </div>
                    </div>
                    <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                      <Pill tone={tone}>{pct.toFixed(0)}%</Pill>
                      <KebabMenu
                        ariaLabel={`Actions for ${b.name}`}
                        actions={[
                          {label: 'Delete', danger: true, onClick: () => dispatch({type: 'deleteBudget', budgetId: b.id})},
                        ]}
                      />
                    </div>
                  </div>
                  <ProgressBar pct={pct} />
                  <div className={styles.budgetCardFooter}>
                    <span>
                      ${b.currentSpendUsd.toFixed(2)} of ${b.amountUsd.toFixed(2)}
                    </span>
                    <span>
                      {b.triggeredAlertsAt.length > 0 && (
                        <>Alerts fired: {b.triggeredAlertsAt.join(', ')}%</>
                      )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ))
      )}

      <div className={styles.settingsCard}>
        <h3 className={styles.settingsCardTitle}>Included usage alerts</h3>
        <p className={styles.settingsCardBody}>
          Send email notifications when your plan-included quota reaches 90 % and 100 %
          for Actions, Codespaces, Packages, and Git LFS. This is separate from budget
          threshold alerts.
        </p>
        <label className={styles.checkboxRow}>
          <input
            type="checkbox"
            checked={includedAlerts}
            onChange={(e) => setIncludedAlerts(e.target.checked)}
          />
          <span>Receive alerts when my included usage reaches 90 % and 100 %</span>
        </label>
      </div>

      <NewBudgetModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
