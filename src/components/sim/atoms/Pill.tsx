import React from 'react';
import styles from './atoms.module.css';

export type PillTone = 'neutral' | 'accent' | 'success' | 'attention' | 'danger';

export function Pill({tone = 'neutral', children}: {tone?: PillTone; children: React.ReactNode}) {
  return <span className={`${styles.pill} ${styles[`pill-${tone}`]}`}>{children}</span>;
}
