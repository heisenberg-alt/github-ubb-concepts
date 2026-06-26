import React from 'react';
import styles from './atoms.module.css';

export function ProgressBar({pct}: {pct: number}) {
  const clamped = Math.max(0, Math.min(100, pct));
  const tone =
    pct >= 100 ? 'danger' : pct >= 90 ? 'warning' : pct >= 75 ? 'attention' : 'success';
  return (
    <div
      className={styles.progressTrack}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      aria-label={`${Math.round(clamped)}% used`}
    >
      <div
        className={`${styles.progressFill} ${styles[`progress-${tone}`]}`}
        style={{width: `${clamped}%`}}
      />
    </div>
  );
}
