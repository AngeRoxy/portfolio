import type { Dictionary } from './fr';

export const en: Dictionary = {
  meta: {
    title: 'Roxanne Kouadio — The Digital Edition',
    description: 'Portfolio of Roxanne Kouadio, application developer, as an interactive digital magazine.',
  },
  edition: {
    name: 'The Digital Edition',
    portfolio: 'Portfolio',
    issue: 'Issue N°',
  },
  cover: {
    open: 'Open the edition',
    hint: 'or grab the corner of the page',
  },
  nav: {
    page: 'Page',
    cover: 'Cover',
    backCover: 'Last page',
    next: 'Next page',
    previous: 'Previous page',
    backToCover: 'Back to the cover',
    menu: 'Menu',
    closeMenu: 'Close menu',
    fullscreen: 'Full screen',
    exitFullscreen: 'Exit full screen',
    position: (label: string, total: number) => `${label} of ${total}`,
  },
  chapters: {
    cover: 'Cover',
    introduction: 'Introduction',
    journey: 'Journey',
    projects: 'Selected projects',
    skills: 'Technical skills',
    method: 'How I work',
    contact: 'Contact',
  },
  ui: {
    cv: 'Download my CV',
    soundOn: 'Turn sound on',
    soundOff: 'Mute sound',
    language: 'Language',
    skipIntro: 'Skip intro',
  },
  placeholder: {
    note: 'Chapter being typeset',
  },
};
