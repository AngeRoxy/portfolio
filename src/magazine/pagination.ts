/**
 * Pure page arithmetic of the magazine.
 *
 * Pages are numbered from 1. Sheet s (0-based) carries page 2s+1 on its front and
 * page 2s+2 on its back. In spread mode the position is the number of sheets
 * turned; in single-page mode it is the page number on screen.
 */

/** Must match the running order in pages.tsx (an even count: the back page lies alone on the left). */
export const PAGE_COUNT = 16;
export const SHEET_COUNT = PAGE_COUNT / 2;

export type Mode = 'spread' | 'single';
export type Direction = 'next' | 'prev';
export type RevealState = 'pending' | 'play' | 'done';

export interface Flip {
  dir: Direction;
  /** Front and back faces of the sheet being turned. `null` back = blank paper. */
  front: number;
  back: number | null;
  /** Page(s) shown under the moving sheet. */
  under: number[];
  /** Sheets turned when the moving sheet lies flat on the right / on the left. */
  fromSheets: number;
}

const valid = (n: number) => n >= 1 && n <= PAGE_COUNT;

export function visiblePages(mode: Mode, position: number): number[] {
  if (mode === 'spread') return [2 * position, 2 * position + 1].filter(valid);
  return [position];
}

export function canGo(mode: Mode, position: number, dir: Direction) {
  if (dir === 'next') return mode === 'spread' ? position < SHEET_COUNT : position < PAGE_COUNT;
  return mode === 'spread' ? position > 0 : position > 1;
}

export function describeFlip(mode: Mode, position: number, dir: Direction): Flip {
  if (mode === 'spread') {
    const t = position;
    if (dir === 'next') {
      return { dir, front: 2 * t + 1, back: 2 * t + 2, under: [2 * t, 2 * t + 3].filter(valid), fromSheets: t };
    }
    return { dir, front: 2 * t - 1, back: 2 * t, under: [2 * t - 2, 2 * t + 1].filter(valid), fromSheets: t - 1 };
  }
  const k = position;
  if (dir === 'next') return { dir, front: k, back: null, under: [k + 1], fromSheets: 0 };
  return { dir, front: k - 1, back: null, under: [k], fromSheets: 0 };
}

export function step(mode: Mode, position: number, dir: Direction) {
  return position + (dir === 'next' ? 1 : -1);
}

/** Page number written in the URL (`?p=`). */
export function positionToPage(mode: Mode, position: number) {
  if (mode === 'single') return position;
  return position === 0 ? 1 : 2 * position;
}

export function pageToPosition(mode: Mode, page: number) {
  const p = Math.min(PAGE_COUNT, Math.max(1, Math.round(page) || 1));
  return mode === 'single' ? p : Math.floor(p / 2);
}

/** Horizontal shift that keeps a closed magazine centred on screen. */
export function bookOffset(mode: Mode, sheetsTurned: number, W: number) {
  if (mode === 'single') return 0;
  if (sheetsTurned <= 0) return -W / 2;
  if (sheetsTurned >= SHEET_COUNT) return W / 2;
  return 0;
}

/** Covers are made of heavier paper: they curl with a much larger radius. */
export function isStiff(mode: Mode, front: number) {
  return front === 1 || (mode === 'spread' && front === PAGE_COUNT - 1);
}
