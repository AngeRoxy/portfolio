import type { Project } from './types';

/**
 * Source: CV de Roxanne Kouadio (version du 04/12/2026: Firebase, no migration), explained in plain words;
 * the five spaces as described on gestuniv.online. Vercel kept at Roxanne's request (the site is served by Vercel).
 * Empty fields (null) are still to be provided.
 */
export const gestuniv: Project = {
  slug: 'gestuniv',
  name: 'GestUniv',
  kind: {
    fr: 'Une plateforme pour gérer une université',
    en: 'A platform to run a university',
  },
  status: { fr: 'En ligne', en: 'Live' },
  url: 'https://www.gestuniv.online/',
  stack: ['Next.js', 'TypeScript', 'Firebase', 'Tailwind CSS', 'shadcn/ui', 'Vercel'],
  overview: {
    fr: 'Une application en ligne, sur abonnement, qui réunit l’administration, les enseignants, les étudiants et les parents. Chaque université y a son propre espace, séparé des autres et sécurisé avec Firebase.',
    en: 'An online, subscription-based application that brings together administrators, teachers, students and parents. Each university has its own space, kept apart from the others and secured with Firebase.',
  },
  problem: null,
  solution: null,
  features: {
    fr: [
      'Un espace pour chacun des cinq profils : l’administrateur général supervise la plateforme, l’administration pilote l’établissement, les enseignants saisissent les notes, les étudiants consultent leurs résultats, les parents suivent leur enfant',
      'L’import de fichiers Excel, pour reprendre les données sans les ressaisir',
      'Le paiement par mobile money, intégré avec GeniusPay',
      'Deux formules d’abonnement : Standard et Premium',
    ],
    en: [
      'A space for each of the five profiles: the general administrator oversees the platform, administrators run the institution, teachers enter grades, students check their results, parents follow their child',
      'Excel file import, to bring data in without typing it again',
      'Mobile money payment, integrated with GeniusPay',
      'Two subscription plans: Standard and Premium',
    ],
  },
  result: null,
  images: [
    {
      src: '/projects/gestuniv/site-hero.webp',
      width: 1600,
      height: 709,
      device: 'desktop',
      alt: { fr: 'Page d’accueil de GestUniv', en: 'GestUniv landing page' },
      note: 'Capturée sur gestuniv.online le 31/10/2026, cadrée au-dessus du badge « 120+ universités clientes ».',
    },
    {
      src: '/projects/gestuniv/site-roles.webp',
      width: 1400,
      height: 766,
      device: 'desktop',
      alt: { fr: 'Les cinq espaces de GestUniv', en: 'The five GestUniv spaces' },
    },
  ],
};
