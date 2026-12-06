import { defaultLocale, homePath, locales, type Locale } from '@/i18n/config'

const configuredUrl = process.env.SITE_URL?.trim().replace(/\/+$/, '')

/** Absolute origin used for canonical URLs, Open Graph and the sitemap. */
export const siteUrl =
  configuredUrl ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : `http://localhost:${process.env.PORT ?? 3000}`)

/** Only the production deployment with an explicit SITE_URL may be indexed; local and previews stay `noindex`. */
export const isIndexable = Boolean(configuredUrl) && process.env.VERCEL_ENV === 'production'

export function absoluteUrl(path: string): string {
  return new URL(path, `${siteUrl}/`).toString()
}

export function languageAlternates(): Record<Locale | 'x-default', string> {
  const entries = locales.map((locale) => [locale, absoluteUrl(homePath(locale))] as const)
  return { ...Object.fromEntries(entries), 'x-default': absoluteUrl(homePath(defaultLocale)) } as Record<
    Locale | 'x-default',
    string
  >
}
