import type { Localized } from './types';

export type ProjectSlug = 'gestuniv' | 'pepites-kids' | 'oxmoon' | 'eburnea';

export interface Skill {
  /** Product names stay as they are; generic names are translated. */
  name: string | Localized;
  /** Dominant technologies get a monumental treatment on the skills page. */
  featured?: boolean;
  /** Showcased projects whose stack, as written on the CV, uses this skill. */
  usedIn: ProjectSlug[];
}

export const skillName = (skill: Skill, locale: keyof Localized) =>
  typeof skill.name === 'string' ? skill.name : skill.name[locale];

export interface SkillGroup {
  id: string;
  label: Localized;
  items: Skill[];
}

/**
 * Source: the « Compétences » block of the CV, nothing else. No levels, no percentages, by design.
 * `usedIn` comes from the project stacks on the CV, and for Éburnéa from Roxanne's own description
 * (React: every project is built with Next.js).
 */
export const skills: SkillGroup[] = [
  {
    id: 'frontend',
    label: { fr: 'Front-end', en: 'Front-end' },
    items: [
      { name: 'React', featured: true, usedIn: ['gestuniv', 'pepites-kids', 'oxmoon', 'eburnea'] },
      { name: 'Next.js', featured: true, usedIn: ['gestuniv', 'pepites-kids', 'oxmoon', 'eburnea'] },
      { name: 'TypeScript', featured: true, usedIn: ['gestuniv', 'oxmoon', 'eburnea'] },
      { name: 'JavaScript', usedIn: [] },
      { name: 'Tailwind CSS', usedIn: ['gestuniv', 'pepites-kids', 'eburnea'] },
      { name: 'shadcn/ui', usedIn: ['gestuniv'] },
    ],
  },
  {
    id: 'backend',
    label: { fr: 'Back-end', en: 'Back-end' },
    items: [
      { name: 'Node.js', usedIn: [] },
      { name: 'Express', usedIn: [] },
      { name: 'Supabase', featured: true, usedIn: ['pepites-kids', 'oxmoon'] },
      { name: 'PostgreSQL', usedIn: ['pepites-kids'] },
      { name: 'MongoDB', usedIn: [] },
      { name: 'Firebase', usedIn: ['gestuniv'] },
    ],
  },
  {
    id: 'tools',
    label: { fr: 'Outils', en: 'Tools' },
    items: [
      { name: 'Git', usedIn: [] },
      { name: 'GitHub', usedIn: [] },
      { name: 'Vercel', usedIn: ['gestuniv', 'pepites-kids', 'eburnea'] },
      { name: 'Resend', usedIn: [] },
      { name: { fr: 'Paiement mobile', en: 'Mobile payment' }, usedIn: ['gestuniv'] },
    ],
  },
];
