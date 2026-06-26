import React from 'react';
import styles from './atoms.module.css';

export type BannerLevel = 'info' | 'success' | 'warning' | 'danger';

export function Banner({
  level,
  children,
  onDismiss,
}: {
  level: BannerLevel;
  children: React.ReactNode;
  onDismiss?: () => void;
}) {
  return (
    <div className={`${styles.banner} ${styles[`banner-${level}`]}`} role="status">
      <span>{children}</span>
      {onDismiss && (
        <button className={styles.bannerDismiss} onClick={onDismiss} aria-label="Dismiss">
          ×
        </button>
      )}
    </div>
  );
}
