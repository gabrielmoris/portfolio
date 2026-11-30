import { hasLocale } from 'next-intl';
import { getLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Locale } from '@/features/schema';
import { routing } from './routing';

export const getCurrentLocale = async (): Promise<Locale> => {
  const locale = await getLocale();

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return locale;
};

export const ogLocales: Record<Locale, string> = {
  en: 'en_US',
  de: 'de_DE',
  es: 'es_ES',
};
