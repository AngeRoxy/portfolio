import { profile } from '@/content/profile';
import { useEdition } from '@/magazine/useEdition';
import styles from './introduction.module.css';

export function IntroPhotoPage() {
  const { locale, dict } = useEdition();
  return (
    <div className={styles.photoPage}>
      <span className={styles.bigNumber} aria-hidden>
        01
      </span>
      <span className={styles.vertical}>{dict.chapters.introduction}</span>

      <figure className={styles.plate}>
        <img
          className={styles.photo}
          src={profile.photos.introduction.src}
          width={profile.photos.introduction.width}
          height={profile.photos.introduction.height}
          alt={`${profile.firstName} ${profile.lastName}`}
          decoding="async"
        />
        <figcaption className={styles.caption}>
          {profile.firstName} {profile.lastName} — {profile.location[locale]}
        </figcaption>
      </figure>

      <span className={styles.folioLeft}>02</span>
    </div>
  );
}
