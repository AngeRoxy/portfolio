import { profile } from '@/content/profile';
import { useEdition } from '@/magazine/useEdition';
import styles from './cover.module.css';

export function CoverPage() {
  const { locale, dict } = useEdition();
  const [first, second, third] = profile.tagline[locale];

  return (
    <div className={styles.cover}>
      <div className={styles.glow} aria-hidden />

      <header className={styles.masthead}>
        <span className={styles.edition}>{dict.edition.name}</span>
        <span className={styles.portfolio}>{dict.edition.portfolio}</span>
        <span className={styles.rule} />
        <span className={styles.year}>{profile.edition.year}</span>
      </header>

      <p className={styles.role}>{profile.role[locale]}</p>

      <h1 className={styles.name}>
        <span className={`${styles.nameLine} rv`} data-rv="stretch">
          {profile.firstName}
        </span>
        <span className={`${styles.nameLine} rv`} data-rv="stretch" style={{ '--d': '120ms' } as React.CSSProperties}>
          {profile.lastName}
        </span>
      </h1>

      {/* eslint-disable-next-line @next/next/no-img-element -- snapshot-friendly plain image */}
      <img
        className={`${styles.portrait} rv`}
        data-rv="fade"
        src={profile.photos.cover.src}
        width={profile.photos.cover.width}
        height={profile.photos.cover.height}
        alt={`${profile.firstName} ${profile.lastName}`}
        decoding="async"
        fetchPriority="high"
      />

      <div className={styles.tagline}>
        <p className={`${styles.verbs} rv`} style={{ '--d': '380ms' } as React.CSSProperties}>
          <span>{first}</span>
          <span>{second}</span>
          <span className={styles.red}>{third}</span>
        </p>
        <span className={`${styles.shortRule} rv`} data-rv="line" style={{ '--d': '560ms' } as React.CSSProperties} />
        <p className={styles.coverLine}>{profile.coverLine[locale]}</p>
      </div>

      <footer className={styles.issue}>
        <span className={styles.cross} aria-hidden>
          +
        </span>
        <span>
          {dict.edition.issue}
          {profile.edition.number}
        </span>
        <span className={styles.red}>{profile.edition.year}</span>
      </footer>

      <ul className={styles.keywords}>
        {profile.coverKeywords[locale].map((k) => (
          <li key={k}>{k}</li>
        ))}
      </ul>
    </div>
  );
}
