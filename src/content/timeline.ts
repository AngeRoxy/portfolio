import type { Localized } from './types';

export interface TimelineEntry {
  id: string;
  /** The monumental year on the opening page. Entries sharing a mark share the numeral. */
  mark: string;
  /** Display period, e.g. "2023 — 2025". */
  period: Localized;
  kind: 'diploma' | 'training' | 'event';
  title: Localized;
  institution: string;
  detail?: Localized;
  /** Set to false to hide an entry without deleting it. */
  visible: boolean;
}

const same = (text: string): Localized => ({ fr: text, en: text });

/** Source: CV de Roxanne Kouadio (formation, expérience & événements) + dates du bootcamp données par Roxanne. */
export const timeline: TimelineEntry[] = [
  {
    id: 'bac',
    mark: '2022',
    period: same('2022'),
    kind: 'diploma',
    title: { fr: 'Baccalauréat', en: 'Baccalauréat (high-school diploma)' },
    institution: 'Collège privé Mallet de Port-Bouët',
    visible: true,
  },
  {
    id: 'licence',
    mark: '2025',
    period: same('2023 — 2025'),
    kind: 'diploma',
    title: {
      fr: 'Licence professionnelle en informatique, Développement d’applications (IDA, BAC+3)',
      en: 'Professional bachelor’s degree in computer science, Application development (IDA)',
    },
    institution: 'IUT d’Abidjan',
    visible: true,
  },
  {
    id: 'gomycode',
    mark: '2026',
    period: { fr: 'Février — juillet 2026', en: 'February — July 2026' },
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
    mark: '2026',
    period: same('2026'),
    kind: 'event',
    title: {
      fr: 'Coupe d’Afrique des Développeurs, Hackathon Systalink',
      en: 'African Developers Cup, Systalink Hackathon',
    },
    institution: 'Systalink',
    detail: {
      fr: 'Équipe de 3 développeurs : front-end de l’espace client, travail collaboratif par branches Git.',
      en: 'Team of 3 developers: front-end of the customer area, collaborative work with Git branches.',
    },
    visible: true,
  },
];
