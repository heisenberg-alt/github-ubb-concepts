import React from 'react';
import {KebabMenu} from '../atoms/KebabMenu';
import {Pill} from '../atoms/Pill';
import {useSim} from '../SimContext';
import styles from '../sim.module.css';

/**
 * Mirrors GitHub Enterprise's "Cost centers" page.
 * Real page lives at `/enterprises/<ent>/billing/cost-centers`.
 */
export function CostCentersPage() {
  const {state} = useSim();
  const {costCenters, orgs, users, budgets} = state.enterprise;

  function logAction(label: string, cc: string) {
    // Visual mockup only — the simulator doesn't mutate CCs from this screen.
    // In real GitHub this opens an edit dialog or confirmation.
    // Suppress the no-op nature by surfacing a banner if you ever wire it up.
    void label;
    void cc;
  }

  return (
    <div>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <h2 className={styles.h1} style={{margin: 0}}>Cost centers</h2>
          <p className={styles.subtitle} style={{marginTop: 4}}>
            Group organizations and users to track and control spending.
          </p>
        </div>
        <div className={styles.toolbarActions}>
          <button
            type="button"
            className={styles.filterPill}
            title="Create cost center (mockup only — simulator state is read-only)"
            onClick={() => logAction('create', 'new')}
          >
            <span>+ Create cost center</span>
          </button>
        </div>
      </div>

      {costCenters.length === 0 ? (
        <div className={styles.emptyState}>
          This enterprise has no cost centers defined yet.
        </div>
      ) : (
        costCenters.map((cc) => {
          const ccOrgs = orgs.filter((o) => cc.orgIds.includes(o.id));
          const memberIds = new Set(ccOrgs.flatMap((o) => o.memberIds));
          const memberLogins = users
            .filter((u) => memberIds.has(u.id))
            .map((u) => `@${u.login}`);
          const ccBudgets = budgets.filter(
            (b) => b.scope.kind === 'costCenter' && b.scope.costCenterId === cc.id,
          );

          return (
            <div key={cc.id} className={styles.ccCard}>
              <div className={styles.ccCardHeader}>
                <div style={{minWidth: 0, flex: 1}}>
                  <h3 className={styles.ccCardTitle}>{cc.name}</h3>
                  <p className={styles.ccCardCounts}>
                    {ccOrgs.length} organization{ccOrgs.length === 1 ? '' : 's'} ·{' '}
                    {memberIds.size} member{memberIds.size === 1 ? '' : 's'}
                  </p>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  {cc.spendingLimitExcluded && (
                    <span className={styles.exclBadge}>Excluded from spending limit</span>
                  )}
                  <KebabMenu
                    ariaLabel={`Actions for ${cc.name}`}
                    actions={[
                      {label: 'Edit name', onClick: () => logAction('edit', cc.id)},
                      {label: 'Manage organizations', onClick: () => logAction('orgs', cc.id)},
                      {label: 'Manage members', onClick: () => logAction('members', cc.id)},
                      {
                        label: cc.spendingLimitExcluded
                          ? 'Include in spending limit'
                          : 'Exclude from spending limit',
                        onClick: () => logAction('exclude', cc.id),
                      },
                      {label: 'Delete', danger: true, onClick: () => logAction('delete', cc.id)},
                    ]}
                  />
                </div>
              </div>

              {ccOrgs.length > 0 && (
                <div>
                  <div className={styles.subHeadingBody} style={{margin: '0 0 4px'}}>Organizations</div>
                  <div style={{display: 'flex', flexWrap: 'wrap', gap: 6}}>
                    {ccOrgs.map((o) => (
                      <Pill key={o.id} tone="accent">{o.name}</Pill>
                    ))}
                  </div>
                </div>
              )}

              {memberLogins.length > 0 && (
                <div>
                  <div className={styles.subHeadingBody} style={{margin: '0 0 4px'}}>
                    Members (via org membership)
                  </div>
                  <span className={styles.ccCardMembers}>{memberLogins.join(', ')}</span>
                </div>
              )}

              {ccBudgets.length > 0 && (
                <div>
                  <div className={styles.subHeadingBody} style={{margin: '0 0 4px'}}>Budgets at this scope</div>
                  {ccBudgets.map((b) => {
                    const pct = (b.currentSpendUsd / b.amountUsd) * 100;
                    const tone = pct >= 100 ? 'danger' : pct >= 75 ? 'attention' : 'success';
                    return (
                      <div key={b.id} style={{display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4}}>
                        <Pill tone={tone}>{pct.toFixed(0)}%</Pill>
                        <span style={{fontSize: 13}}>{b.name}</span>
                        <span className={styles.budgetCardMeta}>
                          (${b.currentSpendUsd.toFixed(2)} / ${b.amountUsd.toFixed(2)})
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
