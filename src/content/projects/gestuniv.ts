import type { Project } from './types';

/** Source: CV de Roxanne Kouadio. Empty fields (null) are still to be provided. */
export const gestuniv: Project = {
  slug: 'gestuniv',
  name: 'GestUniv',
  kind: {
    fr: 'SaaS de gestion universitaire multi-tenant',
    en: 'Multi-tenant university management SaaS',
  },
  status: null,
  url: null,
  stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS v4', 'shadcn/ui', 'Vercel'],
  overview: null,
  problem: null,
  solution: null,
  features: {
    fr: [
      'Tableaux de bord par rôle : super-admin, admin, enseignant, étudiant, parent',
      'Migration complète de Firebase vers Supabase',
      'Import de données Excel (.xlsx)',
      'Paiement mobile intégré via GeniusPay',
      'Offres d’abonnement Standard et Premium',
    ],
    en: [
      'Role-based dashboards: super-admin, admin, teacher, student, parent',
      'Full migration from Firebase to Supabase',
      'Excel (.xlsx) data import',
      'Integrated mobile payment through GeniusPay',
      'Standard and Premium subscription plans',
    ],
  },
  result: null,
  images: [
    {
      src: '/projects/gestuniv/hero.webp',
      device: 'desktop',
      alt: { fr: 'Page d’accueil de GestUniv', en: 'GestUniv landing page' },
      note: 'La capture affiche « 120+ universités clientes » : à confirmer ou à recadrer avant publication.',
    },
  ],
};
