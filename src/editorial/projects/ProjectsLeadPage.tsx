import { gestuniv } from '@/content/projects/gestuniv';
import type { Project } from '@/content/projects';
import { flipController } from '@/magazine/FlipController';
import { useEdition } from '@/magazine/useEdition';
import { delay, Folio, Kicker } from '../shared/marks';
import { Tilt } from '../shared/Tilt';
import { Print } from './Print';
import styles from './projects.module.css';

const pad = (n: number) => String(n).padStart(2, '0');

/** Opening of the dossier: the headline, GestUniv's prints, and the contents of the three pages that follow. */
export function ProjectsLeadPage({ page, contents }: { page: number; contents: { project: Project; page: number }[] }) {
  const { locale, dict } = useEdition();
  const [first, second] = dict.projects.title;
  const [hero, detail] = gestuniv.images;

  return (
    <div className={`${styles.page} ${styles.red}`}>
      <div className={styles.scroll}>
        <Kicker number="03" className={styles.kickerOnRed}>
          {dict.chapters.projects}
        </Kicker>

        <h2 className={styles.headline}>
          <span className="rv" data-rv="mask" style={delay(100)}>
            {first}
          </span>
          <span className={`${styles.headlineTail} rv`} data-rv="mask" style={delay(220)}>
            {second}
          </span>
        </h2>

        <div className={`${styles.prints} rv`} data-rv="fade" style={delay(300)}>
          <Tilt className={styles.printsInner} strength={6}>
            {detail && <Print image={detail} className={styles.printBack} />}
            <Print image={hero} className={styles.printFront} />
          </Tilt>
        </div>

        <nav className={styles.contents} aria-label={dict.projects.contents}>
          <p className={`${styles.label} rv`} style={delay(420)}>
            {dict.projects.contents}
          </p>
          <ol>
            {contents.map(({ project, page: target }, i) => (
              <li key={project.slug} className="rv" style={delay(480 + i * 90)}>
                <button type="button" className={styles.contentsEntry} onClick={() => flipController.goTo(target)}>
                  <span className={styles.contentsNumber}>{pad(i + 1)}</span>
                  <span className={styles.contentsText}>
                    <span className={styles.contentsName}>{project.name}</span>
                    <span className={styles.contentsKind}>{project.kind[locale]}</span>
                  </span>
                  <span className={styles.contentsPage}>
                    p. {pad(target)}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
      <Folio page={page} side="left" />
    </div>
  );
}
