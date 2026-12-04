import type { Project } from './types';

/**
 * Source: CV de Roxanne Kouadio, explained in plain words; selling model as stated on pepites-kids.vercel.app
 * (second-hand clothes by weight, accessories by the piece). Empty fields (null) are still to be provided.
 */
export const pepitesKids: Project = {
  slug: 'pepites-kids',
  name: 'Pépites Kids',
  kind: {
    fr: 'Une boutique en ligne de vêtements pour enfants',
    en: 'An online shop for children’s clothing',
  },
  status: { fr: 'En ligne', en: 'Live' },
  url: 'https://pepites-kids.vercel.app/',
  stack: ['Next.js 15', 'Supabase', 'PostgreSQL', 'Tailwind CSS v4', 'Zustand', 'Vercel'],
  overview: {
    fr: 'Un site marchand de vêtements d’occasion pour enfants, où les clients choisissent et commandent leurs articles. Les vêtements se vendent au poids, les accessoires à l’unité.',
    en: 'A shop website for second-hand children’s clothing, where customers choose and order their items. Clothes are sold by weight, accessories by the piece.',
  },
  problem: null,
  solution: null,
  features: {
    fr: [
      'Le catalogue et la commande, avec des prix au poids pour les vêtements et à l’unité pour les accessoires',
      'La connexion avec un compte Google ; chaque client n’accède qu’à ses propres données',
      'Des commandes enregistrées d’un seul bloc : validées entièrement, ou pas du tout',
      'Les e-mails envoyés automatiquement aux clients',
      'Une vue à 360° pour voir chaque article sous tous les angles',
    ],
    en: [
      'The catalogue and checkout, priced by weight for clothes and by the piece for accessories',
      'Sign-in with a Google account; each customer only reaches their own data',
      'Orders saved in one piece: fully confirmed, or not at all',
      'E-mails sent to customers automatically',
      'A 360° view to see each item from every angle',
    ],
  },
  result: null,
  images: [
    {
      src: '/projects/pepites-kids/site-hero.webp',
      width: 1600,
      height: 800,
      device: 'desktop',
      alt: { fr: 'Page d’accueil de Pépites Kids', en: 'Pépites Kids home page' },
      note: 'Capturée sur pepites-kids.vercel.app le 19/11/2026.',
    },
  ],
};
