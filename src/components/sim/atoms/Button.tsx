import React from 'react';
import styles from './atoms.module.css';

type Variant = 'primary' | 'default' | 'danger';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({variant = 'default', className, children, ...rest}: Props) {
  const cls = [styles.btn, styles[`btn-${variant}`], className].filter(Boolean).join(' ');
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
