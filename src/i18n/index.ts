import type { Locale } from '@/content/types';
import { en } from './en';
import { fr, type Dictionary } from './fr';

export type { Dictionary };

export const dictionaries: Record<Locale, Dictionary> = { fr, en };
