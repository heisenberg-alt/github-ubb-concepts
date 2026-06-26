import React, {useEffect, useRef, useState} from 'react';
import styles from '../sim.module.css';

interface KebabAction {
  label: string;
  onClick: () => void;
  danger?: boolean;
}

/**
 * 3-dot vertical-dots dropdown menu — matches the kebab pattern on
 * GitHub's Billing pages (next to budgets, cost centers, etc.).
 */
export function KebabMenu({actions, ariaLabel = 'Actions'}: {actions: KebabAction[]; ariaLabel?: string}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className={styles.kebab} ref={ref}>
      <button
        type="button"
        className={styles.kebabBtn}
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        &#x22EE;
      </button>
      {open && (
        <div className={styles.kebabMenu} role="menu">
          {actions.map((a) => (
            <button
              key={a.label}
              type="button"
              role="menuitem"
              className={`${styles.kebabItem} ${a.danger ? styles.kebabItemDanger : ''}`}
              onClick={() => {
                a.onClick();
                setOpen(false);
              }}
            >
              {a.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
