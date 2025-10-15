import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['ar', 'en'],

  // Used when no locale matches
  defaultLocale: 'ar',

  // Always use the locale prefix
  localePrefix: 'always'
});

// Can be imported from shared config
export type Locale = (typeof routing.locales)[number];
