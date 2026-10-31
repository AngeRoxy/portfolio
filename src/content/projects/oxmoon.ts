import type { Project } from './types';

/** Source: CV de Roxanne Kouadio. Empty fields (null) are still to be provided. */
export const oxmoon: Project = {
  slug: 'oxmoon',
  name: 'OXMOON',
  kind: {
    fr: 'Logiciel de gestion hôtelière',
    en: 'Hotel management software',
  },
  status: null,
  url: null,
  stack: ['Next.js', 'TypeScript', 'Supabase'],
  overview: null,
  problem: null,
  solution: null,
  features: {
    fr: [
      'Réservations, check-in, facturation, planning des chambres, personnel',
      'Inscription autonome des hôtels et paramétrage de l’établissement',
      'Sécurité renforcée par politiques RLS',
    ],
    en: [
      'Bookings, check-in, invoicing, room planning, staff',
      'Self-service hotel sign-up and property settings',
      'Hardened security with RLS policies',
    ],
  },
  result: null,
  images: [
    {
      src: '/projects/oxmoon/hero.webp',
      device: 'desktop',
      alt: { fr: 'Page d’accueil d’OXMOON', en: 'OXMOON landing page' },
    },
  ],
};
