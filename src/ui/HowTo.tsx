'use client';

import { useEffect, useRef, useState } from 'react';
import { play } from '@/audio/sound';
import { useMagazine } from '@/magazine/store';
import { useEdition } from '@/magazine/useEdition';
import styles from './howto.module.css';

/** Delay between the magazine settling on the table and the guide appearing beside it. */
const OFFER_DELAY = 1400;

/** Width of the card laid beside the magazine, plus its margins on the table. */
const CARD_ROOM = 24 + 340 + 16;

export function openHowTo() {
  useMagazine.getState().set({ howTo: 'menu' });
}

function closeHowTo() {
  useMagazine.getState().set({ howTo: 'closed' });
}

/** A page whose bottom corner lifts as the cursor reaches it. */
function CornerFigure() {
  return (
    <svg viewBox="0 0 64 48" className={styles.figure} aria-hidden>
      <path className={styles.paper} d="M10 6h40v36H10z" />
      <g className={styles.corner}>
        <path className={styles.gap} d="M50 35v7h-7z" />
        <path className={styles.fold} d="M43 42l7-7h-7z" />
      </g>
      <path className={`${styles.cursor} ${styles.cornerCursor}`} d="M0 0v11l3-3 2.4 5 2-1-2.4-5H9z" />
    </svg>
  );
}

/** An open magazine: the right-hand sheet swings over the spine. */
function TurnFigure() {
  return (
    <svg viewBox="0 0 64 48" className={styles.figure} aria-hidden>
      <path className={styles.paper} d="M8 10h24v30H8z" />
      <path className={styles.paper} d="M32 10h24v30H32z" />
      <path className={`${styles.sheet} ${styles.turningSheet}`} d="M32 10h24v30H32z" />
      <path className={styles.spine} d="M32 9v32" />
      <path className={`${styles.cursor} ${styles.turnCursor}`} d="M0 0v11l3-3 2.4 5 2-1-2.4-5H9z" />
    </svg>
  );
}

/** A phone; a fingertip slides from right to left and the page follows. */
function SwipeFigure() {
  return (
    <svg viewBox="0 0 64 48" className={styles.figure} aria-hidden>
      <rect className={styles.phone} x="20" y="2" width="24" height="44" rx="4" />
      <g className={styles.swipePage}>
        <path className={styles.sheet} d="M24 8h16v32H24z" />
      </g>
      <path className={styles.trail} d="M46 30H30" />
      <circle className={styles.finger} cx="46" cy="30" r="4.5" />
    </svg>
  );
}

/**
 * « Comment feuilleter ? »: three gestures, each with its little animated drawing.
 * Offered on every load; bows out at the first page turned, and comes back from the menu.
 */
export function HowTo() {
  const { dict } = useEdition();
  const howTo = useMagazine((s) => s.howTo);
  const phase = useMagazine((s) => s.phase);
  const layout = useMagazine((s) => s.layout);
  const position = useMagazine((s) => s.position);
  const [touchOnly, setTouchOnly] = useState(false);
  const okRef = useRef<HTMLButtonElement>(null);
  const open = howTo !== 'closed';

  useEffect(() => {
    const query = window.matchMedia('(hover: none) and (pointer: coarse)');
    const update = () => setTouchOnly(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // Every time the edition is opened (each load), offer the guide once the magazine is on the table.
  useEffect(() => {
    if (phase !== 'ready') return;
    const t = window.setTimeout(() => {
      if (useMagazine.getState().howTo === 'closed') useMagazine.getState().set({ howTo: 'auto' });
    }, OFFER_DELAY);
    return () => window.clearTimeout(t);
  }, [phase]);

  // A page actually turned is proof enough: the guide bows out. Escape closes it too.
  useEffect(() => {
    if (!open) return;
    const unsubscribe = useMagazine.subscribe((s, prev) => {
      if ((s.turning && !prev.turning) || s.position !== prev.position) closeHowTo();
    });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeHowTo();
    window.addEventListener('keydown', onKey);
    return () => {
      unsubscribe();
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Asked for from the menu: bring the keyboard to it. Offered on its own: leave the focus alone.
  useEffect(() => {
    if (howTo === 'menu') okRef.current?.focus({ preventScroll: true });
  }, [howTo]);

  if (phase !== 'ready' || !layout) return null;

  // Beside the magazine when the table leaves room for the card; otherwise a compact strip above the
  // page controls, over the cover's foot (its credits) rather than its name, portrait or tagline.
  const onCover = layout.mode === 'spread' && position === 0;
  const tableLeft = layout.mode === 'spread' ? layout.left + (onCover ? layout.W / 2 : 0) : 0;
  const placement = tableLeft >= CARD_ROOM ? 'beside' : 'docked';

  const steps = touchOnly
    ? [{ key: 'swipe', Figure: SwipeFigure, text: dict.howTo.swipeTouch }]
    : [
        { key: 'corners', Figure: CornerFigure, text: dict.howTo.corners },
        { key: 'turn', Figure: TurnFigure, text: dict.howTo.turn },
        { key: 'swipe', Figure: SwipeFigure, text: dict.howTo.swipe },
      ];

  return (
    <aside
      className={styles.guide}
      data-open={open}
      data-placement={placement}
      role="dialog"
      aria-modal={false}
      aria-labelledby="howto-title"
      aria-hidden={!open}
      inert={!open}
    >
      <button
        type="button"
        className={styles.close}
        aria-label={dict.howTo.close}
        onClick={() => {
          play('tick');
          closeHowTo();
        }}
      >
        <span aria-hidden>×</span>
      </button>

      <h2 id="howto-title" className={styles.title}>
        {dict.howTo.title}
      </h2>
      <span className={styles.rule} aria-hidden />

      <ol className={styles.steps}>
        {steps.map(({ key, Figure, text }, i) => (
          <li key={key} className={styles.step} style={{ '--i': i } as React.CSSProperties}>
            <Figure />
            <span>{text}</span>
          </li>
        ))}
      </ol>

      <div className={styles.actions}>
        <p className={styles.footnote}>{touchOnly ? dict.howTo.arrowsTouch : dict.howTo.arrows}</p>
        <button
          ref={okRef}
          type="button"
          className={styles.ok}
          onClick={() => {
            play('tick');
            closeHowTo();
          }}
        >
          {dict.howTo.ok}
        </button>
      </div>
    </aside>
  );
}
