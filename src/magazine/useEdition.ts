import { dictionaries } from '@/i18n';
import { useMagazine } from './store';

export function useEdition() {
  const locale = useMagazine((s) => s.locale);
  return { locale, dict: dictionaries[locale] };
}
