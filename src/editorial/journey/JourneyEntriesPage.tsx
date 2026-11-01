import { useEdition } from '@/magazine/useEdition';
import { delay, Folio, Kicker } from '../shared/marks';
import { entries, rowOf, useJourneyFocus } from './journey';
import styles from './journey.module.css';

export function JourneyEntriesPage() {
  const { locale, dict } = useEdition();
  const focus = useJourneyFocus((s) => s.id);
  const setFocus = useJourneyFocus((s) => s.set);

  return (
    <div className={styles.entriesPage}>
      <Kicker number="02" className={styles.kickerTop}>
        {dict.journey.title.join(' ')}
      </Kicker>

      {entries.map((e, i) => {
        const first = entries.findIndex((other) => other.mark === e.mark);
        const branch = first !== i;
        return (
          <div key={e.id} className={styles.entryRow} style={{ '--row': rowOf(i) } as React.CSSProperties} data-focus={focus === e.id}>
            {/* the thread arrives from the spine; entries of the same year branch off it */}
            {branch ? (
              <>
                <span
                  className={`${styles.branchDrop} rv`}
                  data-rv="fade"
                  style={{ ...delay(800), '--span': rowOf(i) - rowOf(first) } as React.CSSProperties}
                />
                <span className={`${styles.entryThread} ${styles.branchThread} rv`} data-rv="line" style={delay(900)} />
              </>
            ) : (
              <span className={`${styles.entryThread} rv`} data-rv="line" style={delay(750 + i * 50)} />
            )}
            <span className={styles.knot} />

            <article
              className={`${styles.entry} rv`}
              style={delay(450 + i * 110)}
              onPointerEnter={() => setFocus(e.id)}
              onPointerLeave={() => setFocus(null)}
            >
              <p className={styles.entryMeta}>
                <span>{e.period[locale]}</span>
                <span className={styles.entryKind}>{dict.journey.kinds[e.kind]}</span>
              </p>
              <h3 className={styles.entryTitle}>{e.title[locale]}</h3>
              <p className={styles.entryPlace}>{e.institution}</p>
              {e.detail && <p className={styles.entryDetail}>{e.detail[locale]}</p>}
            </article>
          </div>
        );
      })}

      <Folio page={5} side="right" />
    </div>
  );
}
