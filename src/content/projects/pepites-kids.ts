import type { Project } from './types';

/** Source: CV de Roxanne Kouadio. Empty fields (null) are still to be provided. */
export const pepitesKids: Project = {
  slug: 'pepites-kids',
  name: 'Pépites Kids',
  kind: {
    fr: 'E-commerce de vêtements pour enfants',
    en: 'Children’s clothing e-commerce',
  },
  status: null,
  url: null,
  stack: ['Next.js 15', 'Supabase', 'PostgreSQL', 'Tailwind CSS v4', 'Zustand'],
  overview: null,
  problem: null,
  solution: null,
  features: {
    fr: [
      'Boutique complète avec tarification hybride (au poids et à l’unité)',
      'Authentification Google OAuth, sécurité RLS, base PostgreSQL',
      'Commandes atomiques (PostgreSQL)',
      'E-mails transactionnels',
      'Vue produit à 360°',
    ],
    en: [
      'Complete shop with hybrid pricing (by weight and by unit)',
      'Google OAuth sign-in, RLS security, PostgreSQL database',
      'Atomic orders (PostgreSQL)',
      'Transactional e-mails',
      '360° product view',
    ],
  },
  result: null,
  images: [], // À FOURNIR : captures d'écran réelles
};
