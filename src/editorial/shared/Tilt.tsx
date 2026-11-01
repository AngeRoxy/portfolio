import { useRef, type ReactNode } from 'react';
import { useMagazine } from '@/magazine/store';
import styles from './tilt.module.css';

/**
 * Leans its content towards the mouse, like a print picked up from the table.
 * Mouse only: touch keeps the page still, and so does a request for reduced motion.
 */
export function Tilt({ children, className = '', strength = 7 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMagazine((s) => s.reducedMotion);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduced || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${(-y * strength).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(x * strength).toFixed(2)}deg`);
    el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`);
    el.dataset.tilting = 'true';
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.removeProperty('--rx');
    el.style.removeProperty('--ry');
    delete el.dataset.tilting;
  };

  return (
    <div ref={ref} className={`${styles.tilt} ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </div>
  );
}
