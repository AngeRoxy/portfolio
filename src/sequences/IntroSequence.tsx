'use client';

import { useEffect, useRef, useState } from 'react';
import { useEdition } from '@/magazine/useEdition';
import styles from './intro.module.css';

interface Props {
  /** Short version when coming back to a page after a refresh. */
  brief: boolean;
  onReveal: () => void;
  onDone: () => void;
}

/**
 * The RK signature: letters stretch in, overlap, a deep red light crosses them,
 * they settle, then the curtain lifts on the cover.
 */
export function IntroSequence({ brief, onReveal, onDone }: Props) {
  const { dict } = useEdition();
  const [leaving, setLeaving] = useState(false);
  const finished = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const holdMs = reduced ? 500 : brief ? 900 : 2300;
    const leave = window.setTimeout(() => setLeaving(true), holdMs);
    return () => window.clearTimeout(leave);
  }, [brief]);

  useEffect(() => {
    if (!leaving) return;
    onReveal();
    const done = window.setTimeout(() => {
      if (finished.current) return;
      finished.current = true;
      onDone();
    }, 900);
    return () => window.clearTimeout(done);
  }, [leaving, onReveal, onDone]);

  return (
    <div
      className={styles.intro}
      data-brief={brief}
      data-leaving={leaving}
      onClick={() => setLeaving(true)}
      role="presentation"
    >
      <div className={styles.monogram} aria-hidden>
        <span className={styles.r}>R</span>
        <span className={styles.k}>K</span>
        <span className={styles.slice}>R</span>
        <span className={styles.light}>
          R<span className={styles.lightK}>K</span>
        </span>
      </div>
      <p className={styles.caption} aria-hidden>
        {dict.edition.name}
      </p>
      <button type="button" className={`chrome-btn ${styles.skip}`} onClick={() => setLeaving(true)}>
        {dict.ui.skipIntro}
      </button>
    </div>
  );
}
