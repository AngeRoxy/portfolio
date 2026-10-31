import type { ComponentType } from 'react';
import type { Dictionary } from '@/i18n';
import { CoverPage } from '@/editorial/cover/CoverPage';
import { IntroPhotoPage } from '@/editorial/introduction/IntroPhotoPage';
import { IntroTextPage } from '@/editorial/introduction/IntroTextPage';
import { ChapterPlaceholder, type Tone } from '@/editorial/placeholder/ChapterPlaceholder';

export interface PageDef {
  n: number;
  chapter: keyof Dictionary['chapters'];
  Component: ComponentType;
}

const placeholder = (n: number, number: string, chapter: PageDef['chapter'], tone: Tone, opening = false): PageDef => ({
  n,
  chapter,
  Component: () => <ChapterPlaceholder number={number} chapter={chapter} tone={tone} page={n} opening={opening} />,
});

/** The running order of the edition (chemin de fer). */
export const PAGES: PageDef[] = [
  { n: 1, chapter: 'cover', Component: CoverPage },
  { n: 2, chapter: 'introduction', Component: IntroPhotoPage },
  { n: 3, chapter: 'introduction', Component: IntroTextPage },
  placeholder(4, '02', 'journey', 'ink', true),
  placeholder(5, '02', 'journey', 'paper'),
  placeholder(6, '03', 'projects', 'red', true),
  placeholder(7, '03', 'projects', 'ink'),
  placeholder(8, '04', 'skills', 'ink', true),
  placeholder(9, '04', 'skills', 'paper'),
  placeholder(10, '05', 'method', 'paper', true),
  placeholder(11, '05', 'method', 'graphite'),
  placeholder(12, '06', 'contact', 'ink', true),
];

export const chapterOf = (page: number) => PAGES[page - 1]?.chapter ?? 'cover';
