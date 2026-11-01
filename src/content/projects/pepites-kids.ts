import type { Project } from './types';

/** Source: CV de Roxanne Kouadio, explained in plain words. Empty fields (null) are still to be provided. */
export const pepitesKids: Project = {
  slug: 'pepites-kids',
  name: 'Pépites Kids',
  kind: {
    fr: 'Une boutique en ligne de vêtements pour enfants',
    en: 'An online shop for children’s clothing',
  },
  status: { fr: 'Pas encore en ligne', en: 'Not live yet' },
  url: null,
  stack: ['Next.js 15', 'Supabase', 'PostgreSQL', 'Tailwind CSS v4', 'Zustand'],
  overview: {
    fr: 'Un site marchand où les clients choisissent et commandent leurs articles. Il accepte deux façons de vendre : à la pièce ou au poids.',
    en: 'A shop website where customers choose and order their items. It supports two ways of selling: by the piece or by weight.',
  },
  problem: null,
  solution: null,
  features: {
    fr: [
      'Le catalogue et la commande, avec des prix à l’unité ou au poids',
      'La connexion avec un compte Google ; chaque client n’accède qu’à ses propres données',
      'Des commandes enregistrées d’un seul bloc : validées entièrement, ou pas du tout',
      'Les e-mails envoyés automatiquement aux clients',
      'Une vue à 360° pour voir chaque article sous tous les angles',
    ],
    en: [
      'The catalogue and checkout, with prices by the piece or by weight',
      'Sign-in with a Google account; each customer only reaches their own data',
      'Orders saved in one piece: fully confirmed, or not at all',
      'E-mails sent to customers automatically',
      'A 360° view to see each item from every angle',
    ],
  },
  result: null,
  images: [], // À FOURNIR quand le site sera corrigé : captures d'écran réelles
};
