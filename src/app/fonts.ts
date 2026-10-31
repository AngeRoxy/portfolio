import { Archivo, Instrument_Serif, JetBrains_Mono, Newsreader } from 'next/font/google';

// French and English both fit in the basic Latin subset (é, è, ô, ç, œ…).

/** Display: variable width (62–125) so titles can be stretched and squeezed. */
export const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

/** Editorial accents and the RK signature (italic only). */
export const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-instrument',
  display: 'swap',
});

/** Reading text. */
export const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  display: 'swap',
});

/** Folios, captions and code. */
export const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const fontVariables = [archivo, instrument, newsreader, jetbrains].map((f) => f.variable).join(' ');
