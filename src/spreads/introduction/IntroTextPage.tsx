import { profile } from '@/content/profile';
import { useEdition } from '@/magazine/useEdition';
import { Rich } from '@/ui/Rich';
import styles from './introduction.module.css';

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as React.CSSProperties;

export function IntroTextPage() {
  const { locale, dict } = useEdition();
  const [lead, first, last] = profile.introTitle[locale];

  return (
    <div className={styles.textPage}>
      <div className={styles.scroll}>
        <p className={styles.kicker}>
          <span className={styles.kickerNumber}>01.</span>
          <span>{dict.chapters.introduction}</span>
        </p>

        <h2 className={styles.title}>
          <span className={`${styles.titleLine} rv`} data-rv="mask">
            {lead}
          </span>
          <span className={`${styles.titleLine} ${styles.titleRed} rv`} data-rv="mask" style={delay(110)}>
            {first}
          </span>
          <span className={`${styles.titleLine} ${styles.titleRed} rv`} data-rv="mask" style={delay(220)}>
            {last.replace(/\.$/, '')}
            <span className={styles.titleDot}>.</span>
          </span>
        </h2>

        <p className={`${styles.role} rv`} style={delay(420)}>
          {profile.role[locale]}
        </p>
        <span className={`${styles.roleRule} rv`} data-rv="line" style={delay(520)} />

        <div className={styles.body}>
          {profile.intro[locale].map((paragraph, i) => (
            <p key={i} className="rv" style={delay(560 + i * 90)}>
              <Rich text={paragraph} emClassName={styles.em} />
            </p>
          ))}
        </div>

        <div className={styles.signoff}>
          <span className={styles.signature} aria-hidden>
            RK
          </span>
          <span className={styles.folioRight}>03</span>
        </div>
      </div>
    </div>
  );
}
