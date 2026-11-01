import type { Localized, Missing } from '../types';

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  device: 'desktop' | 'tablet' | 'mobile';
  alt: Localized;
  /** Reminder for anything in the capture that must be checked before publication. */
  note?: string;
}

export interface Project {
  slug: string;
  name: string;
  kind: Localized;
  /** Real status of the project. `null` until Roxanne confirms it. */
  status: Localized | Missing;
  /** Public URL. The "Voir le projet" button only appears when this is set and verified. */
  url: string | Missing;
  stack: string[];
  overview: Localized | Missing;
  problem: Localized | Missing;
  solution: Localized | Missing;
  features: Localized<string[]>;
  result: Localized | Missing;
  images: ProjectImage[];
}
