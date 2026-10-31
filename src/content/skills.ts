import type { Localized } from './types';

export interface Skill {
  name: string;
  /** Dominant technologies get a monumental treatment on the skills spread. */
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  label: Localized;
  items: Skill[];
}

/** Source: CV + message de Roxanne. No levels, no percentages, by design. */
export const skills: SkillGroup[] = [
  {
    id: 'frontend',
    label: { fr: 'Front-end', en: 'Front-end' },
    items: [
      { name: 'Next.js', featured: true },
      { name: 'React', featured: true },
      { name: 'TypeScript', featured: true },
      { name: 'JavaScript' },
      { name: 'Tailwind CSS' },
      { name: 'shadcn/ui' },
      { name: 'HTML' },
      { name: 'CSS' },
    ],
  },
  {
    id: 'backend',
    label: { fr: 'Back-end & données', en: 'Back-end & data' },
    items: [
      { name: 'Supabase', featured: true },
      { name: 'PostgreSQL' },
      { name: 'Firebase' },
      { name: 'Node.js' },
      { name: 'Express' },
      { name: 'MongoDB' },
      { name: 'Python' },
    ],
  },
  {
    id: 'tools',
    label: { fr: 'Outils', en: 'Tools' },
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Vercel' },
      { name: 'Resend' },
      { name: 'GeniusPay' },
    ],
  },
];
