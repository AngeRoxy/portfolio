import { useRef } from 'react';
import { profile } from '@/content/profile';
import { skillName, skills } from '@/content/skills';
import { useMagazine } from '@/magazine/store';
import { useEdition } from '@/magazine/useEdition';
import { delay, Folio, Kicker } from '../shared/marks';
import styles from './skills.module.css';

/** Each word is set to the full measure; `wdth` brings its natural width close, `textLength` does the rest. */
const SETTING: Record<string, { size: number; wdth: number }> = {
  REACT: { size: 250, wdth: 125 },
  'NEXT.JS': { size: 230, wdth: 92 },
  TYPESCRIPT: { size: 200, wdth: 62 },
  SUPABASE: { size: 215, wdth: 74 },
};
const LAYERS = 7;
const CAP = 0.72;

const featured = skills.flatMap((g) => g.items).filter((s) => s.featured);

function Word({ text, index }: { text: string; index: number }) {
  const { size, wdth } = SETTING[text] ?? { size: 200, wdth: 80 };
  const cap = Math.round(size * CAP);
  const tone = index === 2 ? 'red' : index === 3 ? 'outline' : 'paper';
  const font = { fontSize: size, fontVariationSettings: `'wdth' ${wdth}` };

  return (
    <span className={`${styles.word} rv`} data-rv="mask" style={delay(120 + index * 130)}>
      <svg viewBox={`0 0 1000 ${cap + 30}`} className={styles.wordSvg} aria-hidden>
        {/* the depth of the letters: graphite layers, pushed away from the cursor */}
        {Array.from({ length: LAYERS }, (_, i) => LAYERS - i).map((i) => (
          <text
            key={i}
            x="0"
            y={cap}
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            className={styles.layer}
            style={{ ...font, '--i': i, fillOpacity: 1 - i * 0.09 } as React.CSSProperties}
          >
            {text}
          </text>
        ))}
        <text x="0" y={cap} textLength="1000" lengthAdjust="spacingAndGlyphs" className={styles[tone]} style={font}>
          {text}
        </text>
      </svg>
    </span>
  );
}

export function SkillsPosterPage({ page }: { page: number }) {
  const { locale, dict } = useEdition();
  const reduced = useMagazine((s) => s.reducedMotion);
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduced || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ex', (-x * 9).toFixed(2));
    el.style.setProperty('--ey', (-y * 9).toFixed(2));
  };

  const onLeave = () => {
    ref.current?.style.removeProperty('--ex');
    ref.current?.style.removeProperty('--ey');
  };

  return (
    <div ref={ref} className={styles.posterPage} onPointerMove={onMove} onPointerLeave={onLeave}>
      <Kicker number="04" className={styles.posterKicker}>
        {dict.chapters.skills}
      </Kicker>

      <h2 className={styles.poster} aria-label={featured.map((s) => skillName(s, locale)).join(', ')}>
        {featured.map((s, i) => (
          <Word key={i} text={skillName(s, locale).toUpperCase()} index={i} />
        ))}
      </h2>

      <p className={`${styles.posterLine} rv`} style={delay(760)}>
        <span className={styles.posterRole}>{profile.role[locale]}</span>
        <span className={styles.posterCaption}>{dict.skills.poster}</span>
      </p>

      <Folio page={page} side="left" />
    </div>
  );
}
