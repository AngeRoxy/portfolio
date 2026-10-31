'use client';

import { forwardRef } from 'react';
import { PAGE_COUNT, SHEET_COUNT, visiblePages } from './pagination';
import { flipController } from './FlipController';
import { PAGES } from './pages';
import { useMagazine } from './store';
import { useEdition } from './useEdition';

/** Paper edges of the sheets that are not on display, one hairline per sheet. */
function Stack({ side, sheets, H }: { side: 'left' | 'right'; sheets: number; H: number }) {
  if (sheets <= 0) return null;
  const thickness = Math.min(5, 1 + sheets * 0.7);
  const outward = side === 'left' ? 'left' : 'right';
  return (
    <div
      className="page-stack"
      aria-hidden
      style={{
        [side === 'left' ? 'right' : 'left']: '100%',
        width: thickness,
        top: 2,
        height: H - 4,
        background: `linear-gradient(to ${outward}, rgba(0,0,0,0.15), rgba(0,0,0,0.55)), repeating-linear-gradient(to ${outward}, #bdb8ae 0 0.7px, #6f6a62 0.7px 1.4px)`,
        borderRadius: side === 'left' ? '2px 0 0 2px' : '0 2px 2px 0',
      }}
    />
  );
}

export const Book = forwardRef<HTMLDivElement>(function Book(_, ref) {
  const layout = useMagazine((s) => s.layout)!;
  const position = useMagazine((s) => s.position);
  const flip = useMagazine((s) => s.flip);
  const reveal = useMagazine((s) => s.reveal);
  const phase = useMagazine((s) => s.phase);
  const { dict } = useEdition();
  const { mode, W, H } = layout;
  const spread = mode === 'spread';
  const visible = flip ? flip.under : visiblePages(mode, position);

  // Sheets lying on each side, besides the pages on display.
  const leftSheets = spread ? position - 1 : 0;
  const rightSheets = spread ? SHEET_COUNT - position - 1 : PAGE_COUNT - position;
  const leftHas = visible.some((p) => p % 2 === 0) || (spread && flip !== null && position > 0);
  const rightHas = visible.some((p) => p % 2 === 1) || (spread && flip !== null && position < SHEET_COUNT);

  return (
    <div
      ref={ref}
      className="book"
      style={{
        left: layout.left,
        top: layout.top,
        width: spread ? 2 * W : W,
        height: H,
        opacity: phase === 'intro' ? 0 : 1,
      }}
    >
      {spread ? (
        <>
          {leftHas && <div className="book-shadow" style={{ left: 0, width: W }} />}
          {rightHas && <div className="book-shadow" style={{ left: W, width: W }} />}
          <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: H }}>
            {leftHas && <Stack side="left" sheets={leftSheets} H={H} />}
          </div>
          <div style={{ position: 'absolute', left: W, top: 0, width: W, height: H }}>
            {rightHas && <Stack side="right" sheets={rightSheets} H={H} />}
          </div>
        </>
      ) : (
        <>
          <div className="book-shadow" style={{ left: 0, width: W }} />
          <div style={{ position: 'absolute', inset: 0 }}>
            <Stack side="right" sheets={Math.min(rightSheets, 6)} H={H} />
          </div>
        </>
      )}

      {PAGES.map(({ n, Component }) => {
        const hidden = !visible.includes(n);
        const side = spread ? (n % 2 === 0 ? 'left' : 'right') : 'single';
        return (
          <section
            key={n}
            ref={(el) => flipController.registerPage(n, el)}
            className="page"
            data-page={n}
            data-side={side}
            data-hidden={hidden}
            data-reveal={reveal[n] ?? 'done'}
            aria-hidden={hidden}
            aria-label={`${dict.nav.page} ${n}`}
            inert={hidden}
            style={{ left: side === 'right' ? W : 0, width: W, height: H }}
          >
            <Component />
          </section>
        );
      })}
    </div>
  );
});
