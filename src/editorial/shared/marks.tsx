import type { CSSProperties, ReactNode } from 'react';
import styles from './marks.module.css';

/** Entrance delay of a `.rv` element, in milliseconds. */
export const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/** Chapter number and name, set in small capitals at the head of a page. */
export function Kicker({ number, children, className = '' }: { number: string; children: ReactNode; className?: string }) {
  return (
    <p className={`${styles.kicker} ${className}`}>
      <span className={styles.kickerNumber}>{number}.</span>
      <span>{children}</span>
    </p>
  );
}

export function Folio({ page, side }: { page: number; side: 'left' | 'right' }) {
  return <span className={`${styles.folio} ${styles[side]}`}>{String(page).padStart(2, '0')}</span>;
}
