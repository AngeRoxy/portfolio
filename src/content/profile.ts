import type { Localized, RichText } from './types';

/**
 * Personal information shown on the cover and the introduction pages.
 * Text in the introduction comes from Roxanne's own page mockup.
 */
export const profile = {
  firstName: 'Roxanne',
  lastName: 'Kouadio',

  /** Title used on the CV. */
  role: {
    fr: 'Développeuse Full Stack',
    en: 'Full-stack developer',
  } satisfies Localized,

  tagline: {
    fr: ['Concevoir.', 'Développer.', 'Transformer.'],
    en: ['Design.', 'Develop.', 'Transform.'],
  } satisfies Localized<string[]>,

  coverLine: {
    fr: 'Des solutions numériques utiles et impactantes',
    en: 'Useful digital solutions that make a difference',
  } satisfies Localized,

  coverKeywords: {
    fr: ['Code', 'Créativité', 'Impact'],
    en: ['Code', 'Creativity', 'Impact'],
  } satisfies Localized<string[]>,

  edition: {
    number: '01',
    year: '2026',
  },

  introTitle: {
    fr: ['Je suis', 'Roxanne', 'Kouadio.'],
    en: ['I am', 'Roxanne', 'Kouadio.'],
  } satisfies Localized<string[]>,

  intro: {
    fr: [
      'Curieuse, rigoureuse et passionnée par la *création numérique*, je conçois des applications *utiles*, performantes et centrées sur l’expérience utilisateur.',
      'Chaque projet est pour moi l’occasion de *résoudre un problème concret* et de transformer une idée en une solution fiable et impactante.',
      'J’aime *comprendre, concevoir, développer* et aller jusqu’au bout des choses. C’est ainsi que j’apporte de la valeur à chaque collaboration.',
    ],
    en: [
      'Curious, rigorous and passionate about *digital creation*, I build applications that are *useful*, fast and centred on the user experience.',
      'Every project is a chance to *solve a concrete problem* and turn an idea into a reliable solution that makes a difference.',
      'I like to *understand, design, build* and see things through to the end. That is how I bring value to every collaboration.',
    ],
  } satisfies Localized<RichText[]>,

  /** From the CV profile: what Roxanne is looking for. */
  availability: {
    fr: 'Ouverte à un stage ou à un emploi',
    en: 'Open to an internship or a job',
  } satisfies Localized,

  languages: {
    fr: ['Français', 'Anglais'],
    en: ['French', 'English'],
  } satisfies Localized<string[]>,

  interests: {
    fr: ['Films', 'Jeux vidéo', 'Musique', 'Cinéma'],
    en: ['Films', 'Video games', 'Music', 'Cinema'],
  } satisfies Localized<string[]>,

  location: {
    fr: 'Abidjan, Côte d’Ivoire',
    en: 'Abidjan, Côte d’Ivoire',
  } satisfies Localized,

  photos: {
    /**
     * PROVISOIRE : détourage automatique (local) de la maquette de couverture, 532 px de large.
     * À remplacer par la photo d'origine en haute définition, détourée.
     */
    cover: { src: '/photos/cover-cutout.webp', width: 532, height: 726 },
    /**
     * PROVISOIRE : recadrage de la maquette d'introduction (400 px de large).
     * À remplacer par la photo d'origine en haute définition.
     */
    introduction: { src: '/photos/introduction.webp', width: 400, height: 941 },
  },
};
