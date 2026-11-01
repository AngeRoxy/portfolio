import { profile } from '@/content/profile';
import { useEdition } from '@/magazine/useEdition';
import { delay, Folio, Kicker } from '../shared/marks';
import { marks, useJourneyFocus } from './journey';
import styles from './journey.module.css';

export function JourneyYearsPage() {
  const { locale, dict } = useEdition();
  const focus = useJourneyFocus((s) => s.id);
  const setFocus = useJourneyFocus((s) => s.set);
  const [lead, tail] = dict.journey.title;

  return (
    <div className={styles.yearsPage}>
      <Kicker number="02" className={styles.kickerTop}>
        {dict.chapters.journey}
      </Kicker>

      {marks.map((m, i) => (
        <div
          key={m.mark}
          className={styles.yearRow}
          style={{ '--row': m.row } as React.CSSProperties}
          data-focus={focus !== null && m.ids.includes(focus)}
          onPointerEnter={() => setFocus(m.ids[0])}
          onPointerLeave={() => setFocus(null)}
        >
          <span className={`${styles.yearLabel} rv`} style={delay(260 + i * 150)}>
            {m.institutions.join(' · ')}
          </span>
          <span className={`${styles.year} rv`} data-rv="mask" style={delay(100 + i * 150)}>
            {m.mark}
          </span>
          <span className={`${styles.thread} rv`} data-rv="line" style={delay(600 + i * 100)} />
        </div>
      ))}

      <div className={styles.yearsFoot}>
        <h2 className={styles.chapterTitle}>
          <span className="rv" data-rv="mask" style={delay(200)}>
            {lead}
          </span>
          <span className={`${styles.chapterTail} rv`} data-rv="mask" style={delay(320)}>
            {tail}
          </span>
        </h2>
        <p className={`${styles.languages} rv`} style={delay(700)}>
          <span className={styles.languagesLabel}>{dict.journey.languages}</span>
          {profile.languages[locale].join(' · ')}
        </p>
      </div>

      <Folio page={4} side="left" />
    </div>
  );
}
