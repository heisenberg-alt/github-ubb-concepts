import React, {useMemo, useState} from 'react';
import {Pill} from '../atoms/Pill';
import {useSim} from '../SimContext';
import styles from '../sim.module.css';

const PRODUCT_LABELS: Record<string, string> = {
  'copilot-premium': 'Copilot premium  ·  AI credits',
  'copilot-cloud-agent': 'Copilot cloud agent  ·  AI credits',
  spark: 'Spark  ·  AI credits',
  actions: 'GitHub Actions',
  codespaces: 'Codespaces',
  packages: 'GitHub Packages',
  'git-lfs': 'Git Large File Storage',
  'ghas-code-security': 'GitHub Code Security',
  'ghas-secret-protection': 'GitHub Secret Protection',
};

type GroupBy = 'product' | 'sku' | 'costCenter' | 'org' | 'user';

const GROUP_LABEL: Record<GroupBy, string> = {
  product: 'By product',
  sku: 'By SKU',
  costCenter: 'By cost center',
  org: 'By organization',
  user: 'By user',
};

/**
 * Mirrors GitHub Enterprise's "Usage" page.
 * Real page lives at `/enterprises/<ent>/billing/usage`.
 */
export function UsagePage() {
  const {state} = useSim();
  const [groupBy, setGroupBy] = useState<GroupBy>('product');

  // Aggregate events by the selected dimension.
  const rows = useMemo(() => {
    const byKey = new Map<string, {label: string; usd: number; events: number}>();
    for (const e of state.events) {
      let key: string;
      let label: string;
      switch (groupBy) {
        case 'product':
          key = e.productId;
          label = PRODUCT_LABELS[e.productId] ?? e.productId;
          break;
        case 'sku':
          key = e.skuId;
          label = e.skuId;
          break;
        case 'costCenter': {
          const org = state.enterprise.orgs.find((o) => o.id === e.attribution.orgId);
          const cc = state.enterprise.costCenters.find((c) => c.id === org?.costCenterId);
          key = cc?.id ?? 'unassigned';
          label = cc?.name ?? '— Unassigned —';
          break;
        }
        case 'org': {
          const org = state.enterprise.orgs.find((o) => o.id === e.attribution.orgId);
          key = org?.id ?? 'unassigned';
          label = org?.name ?? '— Unassigned —';
          break;
        }
        case 'user': {
          const user = state.enterprise.users.find((u) => u.id === e.attribution.userId);
          key = user?.id ?? 'unassigned';
          label = user ? `@${user.login}` : '— Unattributed —';
          break;
        }
      }
      const prev = byKey.get(key) ?? {label, usd: 0, events: 0};
      byKey.set(key, {label, usd: prev.usd + e.costUsd, events: prev.events + 1});
    }
    return [...byKey.values()].sort((a, b) => b.usd - a.usd);
  }, [state.events, state.enterprise, groupBy]);

  const totalBilled = state.events.reduce((s, e) => s + e.costUsd, 0);
  const totalEvents = state.events.length;
  const topRow = rows[0];
  const spendingLimit = state.enterprise.spendingLimitUsd;
  const pctOfLimit = spendingLimit ? (totalBilled / spendingLimit) * 100 : null;

  function handleExport() {
    const header = 'Date,Product,SKU,Units,CostUSD,OrgID,UserID\n';
    const lines = state.events.map((e) =>
      [
        new Date(e.timestamp).toISOString().slice(0, 10),
        e.productId,
        e.skuId,
        e.units,
        e.costUsd.toFixed(4),
        e.attribution.orgId ?? '',
        e.attribution.userId ?? '',
      ].join(','),
    );
    const blob = new Blob([header + lines.join('\n')], {type: 'text/csv'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'usage-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <h2 className={styles.h1} style={{margin: 0}}>Usage this billing period</h2>
          <p className={styles.subtitle} style={{marginTop: 4}}>
            Metered spend across all products and scopes.
          </p>
        </div>
        <div className={styles.toolbarActions}>
          <span className={styles.filterPill}>
            <span style={{color: 'var(--ghu-fg-muted)', fontSize: 12}}>Group by:</span>
            <select value={groupBy} onChange={(e) => setGroupBy(e.target.value as GroupBy)}>
              {Object.entries(GROUP_LABEL).map(([k, label]) => (
                <option key={k} value={k}>{label}</option>
              ))}
            </select>
          </span>
          <button
            type="button"
            className={styles.filterPill}
            onClick={handleExport}
            disabled={totalEvents === 0}
            title="Download a CSV of all meter events"
          >
            Get usage report
          </button>
        </div>
      </div>

      <div className={styles.kpiStrip}>
        <div className={styles.kpi}>
          <p className={styles.kpiLabel}>Total billed</p>
          <p className={styles.kpiValue}>${totalBilled.toFixed(2)}</p>
          {pctOfLimit !== null && (
            <p className={styles.kpiDelta}>
              {pctOfLimit.toFixed(1)}% of enterprise limit (${spendingLimit?.toLocaleString()})
            </p>
          )}
        </div>
        <div className={styles.kpi}>
          <p className={styles.kpiLabel}>Meter events</p>
          <p className={styles.kpiValue}>{totalEvents.toLocaleString()}</p>
          <p className={styles.kpiDelta}>This billing period</p>
        </div>
        <div className={styles.kpi}>
          <p className={styles.kpiLabel}>Top driver</p>
          <p className={styles.kpiValue} style={{fontSize: 16, fontWeight: 600}}>
            {topRow ? topRow.label : '—'}
          </p>
          <p className={styles.kpiDelta}>
            {topRow ? `$${topRow.usd.toFixed(2)} · ${topRow.events} event${topRow.events === 1 ? '' : 's'}` : 'No usage yet'}
          </p>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className={styles.emptyState}>
          No usage yet — use the <strong>Simulator controls</strong> panel below to send meter events,
          then come back to see them aggregated here.
        </div>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{GROUP_LABEL[groupBy].replace('By ', '')}</th>
              <th align="right">Events</th>
              <th align="right">Included usage</th>
              <th align="right">Billed usage</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={`${r.label}-${i}`}>
                <td>{r.label}</td>
                <td align="right"><Pill tone="neutral">{r.events}</Pill></td>
                <td align="right">
                  <span className={styles.budgetCardMeta}>$0.00</span>
                </td>
                <td align="right"><strong>${r.usd.toFixed(2)}</strong></td>
              </tr>
            ))}
            <tr>
              <td><strong>Total</strong></td>
              <td align="right"><strong>{totalEvents}</strong></td>
              <td align="right"><span className={styles.budgetCardMeta}>$0.00</span></td>
              <td align="right"><strong>${totalBilled.toFixed(2)}</strong></td>
            </tr>
          </tbody>
        </table>
      )}

      <p className={styles.subHeadingBody} style={{marginTop: 12, fontSize: 12}}>
        The simulator records all events as billed (included quota tracking is approximated as $0.00).
        Real GitHub shows the included-vs-billed split per product.
      </p>
    </div>
  );
}
