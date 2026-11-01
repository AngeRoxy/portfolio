import type { Project } from '@/content/projects';
import { useEdition } from '@/magazine/useEdition';
import { delay, Folio, Kicker } from '../shared/marks';
import { Tilt } from '../shared/Tilt';
import { Print } from './Print';
import { ProjectText } from './ProjectText';
import styles from './projects.module.css';

interface ProjectPageProps {
  project: Project;
  page: number;
  tone: 'ink' | 'paper';
  /** Outline figure set behind the title, drawn from a fact of the project (e.g. its 360° view). */
  figure?: string;
  /** Show the project's first screenshot beside its name. */
  withPrint?: boolean;
}

/** One project, one page: what it is for, who it serves, what I built, then the technologies. */
export function ProjectPage({ project, page, tone, figure, withPrint = false }: ProjectPageProps) {
  const { dict } = useEdition();
  const side = page % 2 === 0 ? 'left' : 'right';
  const [shot] = project.images;
  const print = withPrint && shot;

  return (
    <div className={`${styles.page} ${styles[tone]} ${styles[side]}`}>
      <div className={styles.scroll}>
        <Kicker number="03" className={styles.soloKicker}>
          {dict.chapters.projects}
        </Kicker>

        <section className={`${styles.solo} ${print ? styles.withPrint : ''}`}>
          {figure && (
            <span className={`${styles.bigFigure} rv`} data-rv="fade" style={delay(150)} aria-hidden>
              {figure}
            </span>
          )}
          <ProjectText
            project={project}
            start={100}
            className={styles.soloText}
            note={project.images.length === 0 && <span className={styles.pending}>{dict.projects.noCapture}</span>}
          />
          {print && (
            <div className={`${styles.sidePrint} rv`} data-rv="fade" style={delay(350)}>
              <Tilt className={styles.printsInner} strength={8}>
                <Print image={shot} className={styles.printSolo} />
              </Tilt>
            </div>
          )}
        </section>
      </div>
      <Folio page={page} side={side} />
    </div>
  );
}
