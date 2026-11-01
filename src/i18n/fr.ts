export const fr = {
  meta: {
    title: 'Roxanne Kouadio — The Digital Edition',
    description:
      "Portfolio de Roxanne Kouadio, développeuse full stack, sous la forme d'un magazine numérique interactif.",
  },
  edition: {
    name: 'The Digital Edition',
    portfolio: 'Portfolio',
    issue: 'Édition N°',
  },
  cover: {
    open: "Ouvrir l'édition",
    hint: 'ou saisissez le coin de la page',
  },
  nav: {
    page: 'Page',
    cover: 'Couverture',
    backCover: 'Dernière page',
    next: 'Page suivante',
    previous: 'Page précédente',
    backToCover: 'Revenir à la couverture',
    menu: 'Menu',
    closeMenu: 'Fermer le menu',
    fullscreen: 'Plein écran',
    exitFullscreen: 'Quitter le plein écran',
    howTo: 'Comment feuilleter ?',
    position: (label: string, total: number) => `${label} sur ${total}`,
  },
  chapters: {
    cover: 'Couverture',
    introduction: 'Introduction',
    journey: 'Parcours',
    projects: 'Projets sélectionnés',
    skills: 'Compétences techniques',
    method: 'Ma manière de travailler',
    contact: 'Contact',
  },
  howTo: {
    title: 'Comment feuilleter ?',
    corners: 'Survolez les coins pour soulever les pages.',
    turn: 'Cliquez ou faites glisser pour tourner les pages.',
    swipe: 'Sur mobile, faites glisser votre doigt.',
    swipeTouch: 'Faites glisser votre doigt pour tourner les pages.',
    arrows: 'Les flèches en bas de l’écran et celles du clavier fonctionnent aussi.',
    arrowsTouch: 'Les flèches en bas de l’écran fonctionnent aussi.',
    ok: 'Compris',
    close: 'Fermer l’aide',
  },
  ui: {
    cv: 'Télécharger mon CV',
    soundOn: 'Activer le son',
    soundOff: 'Couper le son',
    language: 'Langue',
    skipIntro: "Passer l'introduction",
  },
  journey: {
    title: ['Parcours', '& formations'],
    kinds: { diploma: 'Diplôme', training: 'Formation', event: 'Événement' },
    languages: 'Langues',
  },
  projects: {
    title: ['Trois applications.', 'Trois métiers.'],
    visit: 'Voir le projet',
    noCapture: 'Captures à venir',
    built: 'Ce que j’ai développé',
    contents: 'Dans ce dossier',
    tech: 'Technologies',
  },
  skills: {
    title: ['Ce que j’utilise,', 'et où.'],
    note: 'Aucune jauge : chaque point renvoie à un projet présenté dans ce numéro.',
    everywhere: (names: string) => `${names} : dans les trois projets.`,
    poster: 'Du front-end à la base de données',
  },
  method: {
    kicker: 'Méthode',
    inProjects: 'Dans mes projets',
  },
  contact: {
    title: ['Écrivons', 'la suite.'],
    copy: 'Copier',
    copied: 'Copié',
    close: 'Refermer l’édition',
    interests: 'Hors-champ',
  },
};

export type Dictionary = typeof fr;
