export const fr = {
  meta: {
    title: 'Roxanne Kouadio — The Digital Edition',
    description:
      "Portfolio de Roxanne Kouadio, développeuse d'applications, sous la forme d'un magazine numérique interactif.",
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
  ui: {
    cv: 'Télécharger mon CV',
    soundOn: 'Activer le son',
    soundOff: 'Couper le son',
    language: 'Langue',
    skipIntro: "Passer l'introduction",
  },
  placeholder: {
    note: 'Chapitre en cours de composition',
  },
};

export type Dictionary = typeof fr;
