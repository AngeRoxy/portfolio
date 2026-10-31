import type { Localized, Missing } from './types';

export interface TimelineEntry {
  id: string;
  /** Display period, e.g. "2023 — 2025". `null` means the date is still missing. */
  period: string | Missing;
  kind: 'diploma' | 'training' | 'event';
  title: Localized;
  institution: string;
  /** Set to false to hide an entry without deleting it. */
  visible: boolean;
}

/** Source: CV de Roxanne Kouadio. No certification is listed on the CV. */
export const timeline: TimelineEntry[] = [
  {
    id: 'bac',
    period: '2022',
    kind: 'diploma',
    title: { fr: 'Baccalauréat', en: 'Baccalauréat (high-school diploma)' },
    institution: 'Collège privé Mallet de Port-Bouët',
    visible: true,
  },
  {
    id: 'licence',
    period: '2023 — 2025',
    kind: 'diploma',
    title: {
      fr: 'Licence professionnelle en informatique — Développement d’applications (IDA, BAC+3)',
      en: 'Professional bachelor’s degree in computer science — Application development (IDA)',
    },
    institution: 'IUT d’Abidjan',
    visible: true,
  },
  {
    id: 'gomycode',
    period: null, // À COMPLÉTER : dates du bootcamp
    kind: 'training',
    title: {
      fr: 'Bootcamp de développement logiciel avec compétences en IA',
      en: 'Software development bootcamp with AI skills',
    },
    institution: 'GomyCode Abidjan',
    visible: true,
  },
  {
    id: 'systalink',
    period: '2026',
    kind: 'event',
    title: {
      fr: 'Coupe d’Afrique des Développeurs — Hackathon Systalink',
      en: 'African Developers Cup — Systalink Hackathon',
    },
    institution: 'Équipe de 3 développeurs · front-end de l’espace client',
    visible: false, // À VALIDER : afficher le hackathon dans le parcours ?
  },
];
