import type { Project } from './types';

/** Source: CV de Roxanne Kouadio, explained in plain words. Empty fields (null) are still to be provided. */
export const oxmoon: Project = {
  slug: 'oxmoon',
  name: 'OXMOON',
  kind: {
    fr: 'Un logiciel pour gérer un hôtel',
    en: 'Software to run a hotel',
  },
  status: { fr: 'Pas encore en ligne', en: 'Not live yet' },
  url: null,
  stack: ['Next.js', 'TypeScript', 'Supabase'],
  overview: {
    fr: 'Un outil en ligne qui rassemble le travail quotidien d’un hôtel, de la réservation à la facture.',
    en: 'An online tool that brings a hotel’s daily work together, from booking to invoice.',
  },
  problem: null,
  solution: null,
  features: {
    fr: [
      'Les réservations, l’accueil des clients à leur arrivée, la facturation, le planning des chambres et la gestion du personnel',
      'L’inscription d’un hôtel en autonomie, puis le réglage de son établissement',
      'Des données protégées dans la base : chacun n’accède qu’à ce qui le concerne',
    ],
    en: [
      'Bookings, guest check-in, invoicing, room planning and staff management',
      'A hotel signs up on its own, then sets up its property',
      'Data protected in the database itself: everyone only reaches what concerns them',
    ],
  },
  result: null,
  images: [
    {
      src: '/projects/oxmoon/hero.webp',
      width: 1896,
      height: 873,
      device: 'desktop',
      alt: { fr: 'Page d’accueil d’OXMOON', en: 'OXMOON landing page' },
    },
  ],
};
