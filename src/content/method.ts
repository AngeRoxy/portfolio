import type { Localized } from './types';

export const method: { id: string; title: Localized }[] = [
  { id: 'understand', title: { fr: 'Comprendre le besoin', en: 'Understand the need' } },
  { id: 'think', title: { fr: 'Réfléchir à la solution', en: 'Think the solution through' } },
  { id: 'design', title: { fr: 'Concevoir', en: 'Design' } },
  { id: 'build', title: { fr: 'Développer', en: 'Build' } },
  { id: 'test', title: { fr: 'Tester', en: 'Test' } },
  { id: 'ship', title: { fr: 'Livrer', en: 'Ship' } },
];
