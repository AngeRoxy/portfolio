import { useState } from 'react';
import { projects } from '@/content/projects';
import { skillName, skills, type ProjectSlug } from '@/content/skills';
import { useEdition } from '@/magazine/useEdition';
import { delay, Folio, Kicker } from '../shared/marks';
import styles from './skills.module.css';

const everywhere = skills.flatMap((g) => g.items).filter((s) => s.usedIn.length === projects.length);

/** Every skill on the CV against the three projects of the issue: proof by use instead of gauges. */
export function SkillsIndexPage({ page }: { page: number }) {
  const { locale, dict } = useEdition();
  const [row, setRow] = useState<string | null>(null);
  const [col, setCol] = useState<ProjectSlug | null>(null);
  const [lead, tail] = dict.skills.title;
  const list = new Intl.ListFormat(locale, { type: 'conjunction' });

  return (
    <div className={styles.indexPage}>
      <div className={styles.indexScroll}>
        <Kicker number="04" className={styles.indexKicker}>
          {dict.chapters.skills}
        </Kicker>

        <h2 className={styles.indexTitle}>
          <span className="rv" data-rv="mask" style={delay(100)}>
            {lead}
          </span>
          <span className={`${styles.indexTail} rv`} data-rv="mask" style={delay(220)}>
            {tail}
          </span>
        </h2>
        <p className={`${styles.note} rv`} style={delay(380)}>
          {dict.skills.note}
        </p>

        <table className={styles.matrix} data-col={col ?? undefined} onPointerLeave={() => setCol(null)}>
          <thead className="rv" data-rv="fade" style={delay(420)}>
            <tr>
              <th scope="col" colSpan={2} />
              {projects.map((p) => (
                <th
                  key={p.slug}
                  scope="col"
                  className={styles.projectHead}
                  data-active={col === p.slug}
                  onPointerEnter={() => setCol(p.slug as ProjectSlug)}
                >
                  <span>{p.name}</span>
                </th>
              ))}
            </tr>
          </thead>
          {skills.map((group, g) => (
            <tbody key={group.id} className="rv" style={delay(480 + g * 120)}>
              {group.items.map((skill, i) => {
                const name = skillName(skill, locale);
                const dim = col !== null && !skill.usedIn.includes(col);
                return (
                  <tr
                    key={name}
                    className={styles.skillRow}
                    data-active={row === name}
                    data-dim={dim}
                    onPointerEnter={() => setRow(name)}
                    onPointerLeave={() => setRow(null)}
                  >
                    {i === 0 && (
                      <th scope="rowgroup" rowSpan={group.items.length} className={styles.groupLabel}>
                        <span>{group.label[locale]}</span>
                      </th>
                    )}
                    <th scope="row" className={styles.skillName}>
                      {name}
                    </th>
                    {projects.map((p) => {
                      const used = skill.usedIn.includes(p.slug as ProjectSlug);
                      return (
                        <td key={p.slug} className={styles.cell} data-used={used} data-col-active={col === p.slug}>
                          <span className={styles.dot} aria-label={used ? p.name : undefined} />
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          ))}
        </table>

        {everywhere.length > 0 && (
          <p className={`${styles.everywhere} rv`} style={delay(820)}>
            {dict.skills.everywhere(list.format(everywhere.map((s) => skillName(s, locale))))}
          </p>
        )}
      </div>
      <Folio page={page} side="right" />
    </div>
  );
}
