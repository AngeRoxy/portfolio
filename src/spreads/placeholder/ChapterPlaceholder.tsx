import type { Dictionary } from '@/i18n';
import { useEdition } from '@/magazine/useEdition';
import styles from './placeholder.module.css';

export type Tone = 'paper' | 'ink' | 'red' | 'graphite';

interface Props {
  number: string;
  chapter: keyof Dictionary['chapters'];
  tone: Tone;
  page: number;
  /** The opening page of a chapter carries the monumental title. */
  opening?: boolean;
}

/** Stand-in for chapters composed in phase 4: real chapter names only, no invented content. */
export function ChapterPlaceholder({ number, chapter, tone, page, opening }: Props) {
  const { dict } = useEdition();
  return (
    <div className={`${styles.page} ${styles[tone]}`}>
      {opening ? (
        <>
          <span className={`${styles.number} rv`} data-rv="fade">
            {number}
          </span>
          <h2 className={`${styles.title} rv`} data-rv="mask" style={{ '--d': '120ms' } as React.CSSProperties}>
            {dict.chapters[chapter]}
          </h2>
        </>
      ) : (
        <p className={styles.note}>
          <span className={styles.noteNumber}>{number}.</span> {dict.chapters[chapter]}
          <br />
          {dict.placeholder.note}
        </p>
      )}
      <span className={styles.folio}>{String(page).padStart(2, '0')}</span>
    </div>
  );
}
