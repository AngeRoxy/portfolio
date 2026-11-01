import { create } from 'zustand';
import { timeline } from '@/content/timeline';

export const entries = timeline.filter((e) => e.visible);

/**
 * Vertical position (cqh) of each entry; the same rows on both pages keep the red thread straight across the spine.
 * Phones spread the rows a little further apart (see journey.module.css).
 */
export const rowOf = (i: number) => 25 + i * (47 / Math.max(1, entries.length - 1));

/** One monumental year per mark, on the row of its first entry. */
export const marks = entries.reduce<{ mark: string; row: number; ids: string[]; institutions: string[] }[]>((acc, e, i) => {
  const group = acc.find((g) => g.mark === e.mark);
  if (group) {
    group.ids.push(e.id);
    if (!group.institutions.includes(e.institution)) group.institutions.push(e.institution);
  } else {
    acc.push({ mark: e.mark, row: rowOf(i), ids: [e.id], institutions: [e.institution] });
  }
  return acc;
}, []);

/** The entry under the pointer, shared by the two pages of the spread. */
export const useJourneyFocus = create<{ id: string | null; set: (id: string | null) => void }>((set) => ({
  id: null,
  set: (id) => set({ id }),
}));
