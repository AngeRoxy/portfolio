import { create } from 'zustand';
import type { Locale } from '@/content/types';
import type { Flip, RevealState } from './pagination';
import type { Layout } from './layout';

export type Phase = 'intro' | 'ready';
export type CursorState = 'default' | 'link' | 'corner-next' | 'corner-prev' | 'grab';
/** The page-turning guide: offered on a first visit, or asked for from the menu. */
export type HowTo = 'closed' | 'auto' | 'menu';

interface MagazineState {
  locale: Locale;
  phase: Phase;
  layout: Layout | null;
  position: number;
  flip: Flip | null;
  /** A sheet is really being turned (not just lifted by a hovering cursor). */
  turning: boolean;
  reveal: Record<number, RevealState>;
  cursor: CursorState;
  muted: boolean;
  reducedMotion: boolean;
  howTo: HowTo;
  set: (patch: Partial<Omit<MagazineState, 'set' | 'setReveal'>>) => void;
  setReveal: (pages: number[], state: RevealState) => void;
}

export const useMagazine = create<MagazineState>((set) => ({
  locale: 'fr',
  phase: 'intro',
  layout: null,
  position: 0,
  flip: null,
  turning: false,
  reveal: {},
  cursor: 'default',
  muted: false,
  reducedMotion: false,
  howTo: 'closed',
  set: (patch) => set(patch),
  setReveal: (pages, state) =>
    set((s) => {
      const reveal = { ...s.reveal };
      for (const p of pages) reveal[p] = state;
      return { reveal };
    }),
}));
