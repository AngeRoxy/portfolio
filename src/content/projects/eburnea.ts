import type { Project } from './types';

/**
 * Source: Roxanne's own description (04/12/2026), not on the CV yet. A redesign made from a mission for an
 * Ivorian microfinance institution, shown with fictitious data; the institution is deliberately not named.
 * Vercel added at Roxanne's request (the demo is served by Vercel).
 */
export const eburnea: Project = {
  slug: 'eburnea',
  name: 'Éburnéa',
  kind: {
    fr: 'Un site pour une mutuelle d’épargne et de crédit',
    en: 'A website for a savings and credit mutual',
  },
  status: { fr: 'Démo en ligne', en: 'Live demo' },
  url: 'https://eburnea-demo.vercel.app/',
  stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
  overview: {
    fr: 'La refonte du site d’une mutuelle d’épargne et de crédit, réalisée à partir d’une mission pour une institution de microfinance ivoirienne. Elle est présentée ici avec des données fictives.',
    en: 'The redesign of a savings and credit mutual’s website, made from a mission for an Ivorian microfinance institution. It is shown here with fictitious data.',
  },
  problem: null,
  solution: null,
  features: {
    fr: [
      'Des simulateurs de prêt et d’épargne, calculés en temps réel',
      'Une carte des agences',
      'Des animations au défilement, sur un site entièrement adapté au mobile',
      'Un référencement optimisé',
      'Toutes les données réunies dans un seul fichier de configuration : la marque est entièrement personnalisable',
    ],
    en: [
      'Loan and savings simulators, calculated in real time',
      'A map of the branches',
      'Scroll animations, on a site fully adapted to mobile',
      'Optimised search engine visibility',
      'All the data gathered in a single configuration file: the brand is fully customisable',
    ],
  },
  result: null,
  images: [
    {
      src: '/projects/eburnea/site-hero.webp',
      width: 1600,
      height: 1000,
      device: 'desktop',
      alt: {
        fr: 'Page d’accueil d’Éburnéa sur ordinateur, avec le simulateur de prêt',
        en: 'Éburnéa home page on a computer, with the loan simulator',
      },
      note: 'Capturée sur eburnea-demo.vercel.app le 04/12/2026 (données fictives).',
    },
    {
      src: '/projects/eburnea/site-mobile.webp',
      width: 600,
      height: 1200,
      device: 'mobile',
      alt: { fr: 'Page d’accueil d’Éburnéa sur mobile', en: 'Éburnéa home page on mobile' },
      note: 'Capturée sur eburnea-demo.vercel.app le 04/12/2026 (données fictives).',
    },
  ],
};
