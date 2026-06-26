import React from 'react';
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
  'git-lfs': 'Git LFS',
  'ghas-code-security': 'Code Security',
  'ghas-secret-protection': 'Secret Protection',
};

export function UsagePage() {
  const {state} = useSim();

  const byProduct = new Map<string, {usd: number; count: number}>();
  for (const e of state.events) {
    const prev = byProduct.get(e.productId) ?? {usd: 0, count: 0};
    byProduct.set(e.productId, {usd: prev.usd + e.costUsd, count: prev.count + 1});
  }
  const rows = [...byProduct.entries()].sort((a, b) => b[1].usd - a[1].usd);
  const total = rows.reduce((s, [, v]) => s + v.usd, 0);

  return (
    <div>
      <h2 className={styles.h1}>Usage this billing period</h2>
      <p className={styles.subtitle}>
        Total billed spend: <strong>${total.toFixed(2)}</strong>
      </p>

      {rows.length === 0 ? (
        <div className={styles.emptyState}>
          No usage yet — use the Simulator controls panel below to send some meter events.
        </div>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Product</th>
              <th>Events</th>
              <th className={styles.numericCell}>Billed</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([productId, v]) => (
              <tr key={productId}>
                <td>{PRODUCT_LABELS[productId] ?? productId}</td>
                <td>
                  <Pill tone="neutral">{v.count}</Pill>
                </td>
                <td className={styles.numericCell}>${v.usd.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
