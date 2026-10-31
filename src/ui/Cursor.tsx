'use client';

import { useEffect, useRef, useState } from 'react';
import { useMagazine } from '@/magazine/store';
import styles from './cursor.module.css';

/**
 * A dot that follows the pointer exactly and a ring that trails it.
 * The ring turns into a page-corner glyph over a corner. Mouse only.
 */
export function Cursor() {
  const state = useMagazine((s) => s.cursor);
  const [enabled, setEnabled] = useState(false);
  const [overLink, setOverLink] = useState(false);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)');
    const update = () => setEnabled(fine.matches);
    update();
    fine.addEventListener('change', update);
    return () => fine.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-cursor');
    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let raf = 0;
    let visible = false;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        rx = x;
        ry = y;
        dot.current?.style.setProperty('opacity', '1');
        ring.current?.style.setProperty('opacity', '1');
      }
      const target = e.target as Element | null;
      setOverLink(Boolean(target?.closest('a, button, [role="button"], label, select')));
    };
    const leave = () => {
      visible = false;
      dot.current?.style.setProperty('opacity', '0');
      ring.current?.style.setProperty('opacity', '0');
    };
    const tick = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      document.documentElement.classList.remove('has-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;
  const mode = state !== 'default' ? state : overLink ? 'link' : 'default';
  return (
    <>
      <div ref={ring} className={styles.ring} data-state={mode} aria-hidden>
        <span className={styles.glyph}>{mode === 'corner-prev' ? '↶' : '↷'}</span>
      </div>
      <div ref={dot} className={styles.dot} data-state={mode} aria-hidden />
    </>
  );
}
