import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'pt-BR'] as const,
  defaultLocale: 'en',
  localePrefix: 'always',
})
