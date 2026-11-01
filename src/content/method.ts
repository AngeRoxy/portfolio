import type { Localized, Missing, RichText } from './types';

export interface MethodStep {
  id: string;
  title: Localized;
  /**
   * A real moment from the CV that illustrates the step, never a made-up claim.
   * `null` while Roxanne has not given one.
   */
  example: Localized<RichText> | Missing;
}

export const method: MethodStep[] = [
  {
    id: 'understand',
    title: { fr: 'Comprendre le besoin', en: 'Understand the need' },
    example: {
      fr: '*GestUniv* : un espace pensé pour chaque profil, de l’administration aux parents.',
      en: '*GestUniv*: a space designed for each profile, from administrators to parents.',
    },
  },
  {
    id: 'think',
    title: { fr: 'Réfléchir à la solution', en: 'Think the solution through' },
    example: {
      fr: '*Pépites Kids* : vendre à la pièce et au poids dans la même boutique.',
      en: '*Pépites Kids*: selling by the piece and by weight in the same shop.',
    },
  },
  {
    id: 'design',
    title: { fr: 'Concevoir', en: 'Design' },
    example: {
      fr: '*OXMOON* : un hôtel s’inscrit seul, puis règle son établissement.',
      en: '*OXMOON*: a hotel signs up on its own, then sets up its property.',
    },
  },
  {
    id: 'build',
    title: { fr: 'Développer', en: 'Build' },
    example: {
      fr: '*Hackathon Systalink* : en équipe de 3, sur l’interface de l’espace client, chacun travaillant sur sa branche Git.',
      en: '*Systalink Hackathon*: in a team of 3, on the interface of the customer area, each of us working on our own Git branch.',
    },
  },
  {
    id: 'test',
    title: { fr: 'Tester', en: 'Test' },
    example: null, // À COMPLÉTER par Roxanne : comment elle teste (rien à ce sujet sur le CV)
  },
  {
    id: 'ship',
    title: { fr: 'Livrer', en: 'Ship' },
    example: {
      fr: '*GestUniv* : en ligne sur gestuniv.online, déployé sur Vercel.',
      en: '*GestUniv*: live at gestuniv.online, deployed on Vercel.',
    },
  },
];
