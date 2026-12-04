import type { ComponentType } from 'react';
import type { Dictionary } from '@/i18n';
import { ContactPage } from '@/editorial/contact/ContactPage';
import { CoverPage } from '@/editorial/cover/CoverPage';
import { IntroPhotoPage } from '@/editorial/introduction/IntroPhotoPage';
import { IntroTextPage } from '@/editorial/introduction/IntroTextPage';
import { JourneyEntriesPage } from '@/editorial/journey/JourneyEntriesPage';
import { JourneyYearsPage } from '@/editorial/journey/JourneyYearsPage';
import { MethodPage } from '@/editorial/method/MethodPage';
import { ProjectGalleryPage } from '@/editorial/projects/ProjectGalleryPage';
import { ProjectPage } from '@/editorial/projects/ProjectPage';
import { ProjectsLeadPage } from '@/editorial/projects/ProjectsLeadPage';
import { eburnea } from '@/content/projects/eburnea';
import { gestuniv } from '@/content/projects/gestuniv';
import { oxmoon } from '@/content/projects/oxmoon';
import { pepitesKids } from '@/content/projects/pepites-kids';
import { SkillsIndexPage } from '@/editorial/skills/SkillsIndexPage';
import { SkillsPosterPage } from '@/editorial/skills/SkillsPosterPage';

export interface PageDef {
  n: number;
  chapter: keyof Dictionary['chapters'];
  Component: ComponentType;
}

/** The running order of the edition (chemin de fer). */
export const PAGES: PageDef[] = [
  { n: 1, chapter: 'cover', Component: CoverPage },
  { n: 2, chapter: 'introduction', Component: IntroPhotoPage },
  { n: 3, chapter: 'introduction', Component: IntroTextPage },
  { n: 4, chapter: 'journey', Component: JourneyYearsPage },
  { n: 5, chapter: 'journey', Component: JourneyEntriesPage },
  {
    n: 6,
    chapter: 'projects',
    Component: () => (
      <ProjectsLeadPage
        page={6}
        contents={[
          { project: gestuniv, page: 7 },
          { project: pepitesKids, page: 8 },
          { project: oxmoon, page: 9 },
          { project: eburnea, page: 10 },
        ]}
      />
    ),
  },
  { n: 7, chapter: 'projects', Component: () => <ProjectPage project={gestuniv} page={7} tone="ink" figure="5" /> },
  { n: 8, chapter: 'projects', Component: () => <ProjectPage project={pepitesKids} page={8} tone="paper" withPrint /> },
  { n: 9, chapter: 'projects', Component: () => <ProjectPage project={oxmoon} page={9} tone="ink" withPrint /> },
  { n: 10, chapter: 'projects', Component: () => <ProjectPage project={eburnea} page={10} tone="paper" /> },
  { n: 11, chapter: 'projects', Component: () => <ProjectGalleryPage project={eburnea} page={11} demo /> },
  { n: 12, chapter: 'skills', Component: () => <SkillsPosterPage page={12} /> },
  { n: 13, chapter: 'skills', Component: () => <SkillsIndexPage page={13} /> },
  { n: 14, chapter: 'method', Component: () => <MethodPage part={1} page={14} /> },
  { n: 15, chapter: 'method', Component: () => <MethodPage part={2} page={15} /> },
  { n: 16, chapter: 'contact', Component: () => <ContactPage page={16} /> },
];

export const chapterOf = (page: number) => PAGES[page - 1]?.chapter ?? 'cover';
