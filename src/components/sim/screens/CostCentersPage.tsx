import React from 'react';
import {Pill} from '../atoms/Pill';
import {useSim} from '../SimContext';
import styles from '../sim.module.css';

export function CostCentersPage() {
  const {state} = useSim();
  const {costCenters, orgs, users} = state.enterprise;

  if (costCenters.length === 0) {
    return (
      <div>
        <h2 className={styles.h1}>Cost centers</h2>
        <div className={styles.emptyState}>
          This enterprise has no cost centers defined yet.
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className={styles.h1}>Cost centers</h2>
      <p className={styles.subtitle}>
        Cost centers group orgs (and the users in them) for chargeback, reporting,
        and scoped budgets.
      </p>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Cost center</th>
            <th>Orgs</th>
            <th>Members</th>
            <th>Budgets at this scope</th>
          </tr>
        </thead>
        <tbody>
          {costCenters.map((cc) => {
            const ccOrgs = orgs.filter((o) => cc.orgIds.includes(o.id));
            const memberIds = new Set(ccOrgs.flatMap((o) => o.memberIds));
            const memberLogins = users
              .filter((u) => memberIds.has(u.id))
              .map((u) => `@${u.login}`);
            const ccBudgets = state.enterprise.budgets.filter(
              (b) => b.scope.kind === 'costCenter' && b.scope.costCenterId === cc.id,
            );
            return (
              <tr key={cc.id}>
                <td>
                  <strong>{cc.name}</strong>
                  <div className={styles.budgetCardMeta}>{cc.id}</div>
                </td>
                <td>
                  {ccOrgs.length === 0
                    ? '—'
                    : ccOrgs.map((o) => (
                        <span key={o.id} style={{marginRight: 6}}>
                          <Pill tone="accent">{o.name}</Pill>
                        </span>
                      ))}
                </td>
                <td>
                  {memberLogins.length === 0 ? (
                    '—'
                  ) : (
                    <span className={styles.budgetCardMeta}>
                      {memberLogins.join(', ')}
                    </span>
                  )}
                </td>
                <td>
                  {ccBudgets.length === 0 ? (
                    <span className={styles.budgetCardMeta}>None</span>
                  ) : (
                    ccBudgets.map((b) => {
                      const pct = (b.currentSpendUsd / b.amountUsd) * 100;
                      const tone =
                        pct >= 100 ? 'danger' : pct >= 75 ? 'attention' : 'success';
                      return (
                        <div key={b.id} style={{marginBottom: 4}}>
                          <Pill tone={tone}>{pct.toFixed(0)}%</Pill>{' '}
                          <span>{b.name}</span>
                        </div>
                      );
                    })
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
