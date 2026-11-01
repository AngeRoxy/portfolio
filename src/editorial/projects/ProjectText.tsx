import type { ReactNode } from 'react';
import type { Project } from '@/content/projects';
import { projects } from '@/content/projects';
import { useEdition } from '@/magazine/useEdition';
import { delay } from '../shared/marks';
import styles from './projects.module.css';

/** Name, kind, status and verified facts of a project, as set in the dossier. */
export function ProjectText({
  project,
  start = 0,
  className = '',
  note,
}: {
  project: Project;
  start?: number;
  className?: string;
  /** A short remark set beside the status, such as captures still to come. */
  note?: ReactNode;
}) {
  const { locale, dict } = useEdition();
  const index = projects.indexOf(project) + 1;
  const live = project.url !== null;

  return (
    <div className={`${styles.text} ${className}`}>
      <p className={`${styles.index} rv`} style={delay(start)}>
        {String(index).padStart(2, '0')} <span className={styles.indexTotal}>/ {String(projects.length).padStart(2, '0')}</span>
      </p>
      <h3 className={`${styles.name} rv`} data-rv="mask" style={delay(start + 80)}>
        {project.name}
      </h3>
      <p className={`${styles.kind} rv`} style={delay(start + 200)}>
        {project.kind[locale]}
      </p>

      <div className={`${styles.statusRow} rv`} style={delay(start + 280)}>
        {project.status && (
          <span className={styles.status} data-live={live}>
            <span className={styles.statusDot} aria-hidden />
            {project.status[locale]}
          </span>
        )}
        {project.url && (
          <a className={styles.visit} href={project.url} target="_blank" rel="noopener noreferrer">
            {dict.projects.visit} <span aria-hidden>↗</span>
          </a>
        )}
        {note}
      </div>

      {project.overview && (
        <p className={`${styles.overview} rv`} style={delay(start + 320)}>
          {project.overview[locale]}
        </p>
      )}

      <p className={`${styles.label} rv`} style={delay(start + 340)}>
        {dict.projects.built}
      </p>
      <ul className={`${styles.features} rv`} style={delay(start + 360)}>
        {project.features[locale].map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <p className={`${styles.stack} rv`} style={delay(start + 440)}>
        <span className={styles.stackLabel}>{dict.projects.tech}</span> {project.stack.join(' · ')}
      </p>
    </div>
  );
}
