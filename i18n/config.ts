export const locales = ['tr', 'fa', 'en'] as const;
export const defaultLocale = 'tr' as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  tr: 'Türkçe',
  fa: 'فارسی',
  en: 'English',
};

export const rtlLocales: Locale[] = ['fa'];

