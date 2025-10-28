'use client';

import { useLocale } from './LocaleContext';
import noTranslations from './translations/no.json';
import enTranslations from './translations/en.json';

type Translations = typeof noTranslations;

const translations: Record<'no' | 'en', Translations> = {
  no: noTranslations,
  en: enTranslations,
};

export function useTranslation() {
  const { locale } = useLocale();

  const t = translations[locale];

  return { t, locale };
}
