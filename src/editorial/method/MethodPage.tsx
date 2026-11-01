import { method } from '@/content/method';
import { profile } from '@/content/profile';
import { useEdition } from '@/magazine/useEdition';
import { Rich } from '@/ui/Rich';
import { delay, Folio, Kicker } from '../shared/marks';
import styles from './method.module.css';

/** Two digits on split-flap tiles; they flip into place, and flip again under the cursor. */
function Flaps({ value, start }: { value: number; start: number }) {
  return (
    <span className={styles.flaps} aria-hidden>
      {String(value).padStart(2, '0')
        .split('')
        .map((digit, i) => (
          <span
            key={i}
            className={`${styles.flap} rv`}
            data-rv="flap"
            style={{ ...delay(start + i * 90), '--fd': `${i * 90}ms` } as React.CSSProperties}
          >
            {digit}
          </span>
        ))}
    </span>
  );
}

/** The six steps, three per page; the first page opens the chapter, the second closes it with the cover's verbs. */
export function MethodPage({ part, page }: { part: 1 | 2; page: number }) {
  const { locale, dict } = useEdition();
  const first = part === 1 ? 0 : 3;
  const steps = method.slice(first, first + 3);
  const verbs = profile.tagline[locale];

  return (
    <div className={`${styles.page} ${part === 1 ? styles.paper : styles.graphite}`}>
      <div className={styles.scroll}>
        {part === 1 ? (
          <>
            <Kicker number="05">{dict.method.kicker}</Kicker>
            <h2 className={styles.title}>
              <span className="rv" data-rv="mask" style={delay(100)}>
                {dict.chapters.method}
              </span>
            </h2>
          </>
        ) : (
          <Kicker number="05" className={styles.kickerSecond}>
            {dict.method.kicker}
          </Kicker>
        )}

        <ol className={styles.steps} start={first + 1}>
          {steps.map((step, i) => {
            const start = (part === 1 ? 300 : 150) + i * 160;
            return (
              <li key={step.id} className={styles.step} tabIndex={0}>
                <Flaps value={first + i + 1} start={start} />
                <div className={styles.stepBody}>
                  <h3 className={`${styles.stepTitle} rv`} data-rv="mask" style={delay(start + 120)}>
                    {step.title[locale]}
                  </h3>
                  {step.example && (
                    <p className={`${styles.example} rv`} style={delay(start + 260)}>
                      <span className={styles.exampleLabel}>{dict.method.inProjects}</span>
                      <Rich text={step.example[locale]} emClassName={styles.em} />
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {part === 2 && (
          <p className={`${styles.verbs} rv`} style={delay(760)}>
            {verbs.map((v, i) => (
              <span key={v} className={i === verbs.length - 1 ? styles.verbRed : undefined}>
                {v}
              </span>
            ))}
          </p>
        )}
      </div>
      <Folio page={page} side={part === 1 ? 'left' : 'right'} />
    </div>
  );
}
