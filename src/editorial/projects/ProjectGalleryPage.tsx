import type { Project } from '@/content/projects';
import { useEdition } from '@/magazine/useEdition';
import { delay, Folio, Kicker } from '../shared/marks';
import { Tilt } from '../shared/Tilt';
import { Print } from './Print';
import styles from './projects.module.css';

/** The facing page of a project told on a spread: the site on a computer and on a phone, side by side. */
export function ProjectGalleryPage({ project, page, demo = false }: { project: Project; page: number; demo?: boolean }) {
  const { dict } = useEdition();
  const side = page % 2 === 0 ? 'left' : 'right';
  const desktop = project.images.find((i) => i.device === 'desktop');
  const mobile = project.images.find((i) => i.device === 'mobile');
  const host = project.url ? new URL(project.url).host : null;

  return (
    <div className={`${styles.page} ${styles.ink} ${styles[side]}`}>
      <div className={styles.scroll}>
        <Kicker number="03" className={styles.soloKicker}>
          {dict.chapters.projects}
        </Kicker>

        <div className={`${styles.gallery} rv`} data-rv="fade" style={delay(250)}>
          <Tilt className={styles.galleryStage} strength={6}>
            {desktop && <Print image={desktop} className={styles.galleryDesktop} />}
            {mobile && <Print image={mobile} className={styles.galleryMobile} />}
          </Tilt>
        </div>

        <p className={`${styles.galleryCaption} rv`} style={delay(450)}>
          <span className={styles.galleryName}>{project.name}</span>
          {demo && <span>{dict.projects.demo}</span>}
          {project.url && host && (
            <a className={styles.visit} href={project.url} target="_blank" rel="noopener noreferrer">
              {host} <span aria-hidden>↗</span>
            </a>
          )}
        </p>
      </div>
      <Folio page={page} side={side} />
    </div>
  );
}
