import { notFound } from 'next/navigation';
import { hasLocale } from '@/content/types';
import { Edition } from '@/magazine/Edition';

export default async function Page({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  return <Edition locale={locale} />;
}
