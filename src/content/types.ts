export const LOCALES = ['fr', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'fr';

/** A value written in every language of the edition. */
export type Localized<T = string> = Record<Locale, T>;

/**
 * Rich text convention used in the content files:
 * wrap words in *asterisks* to set them in deep red.
 */
export type RichText = string;

/** Marks a piece of information that Roxanne still has to provide. */
export type Missing = null;

export function hasLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
