export const locales = ['fr', 'en'] as const

export type Locale = (typeof locales)[number]

export type Localized<T = string> = Record<Locale, T>

export const defaultLocale: Locale = 'fr'

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

/** Public path of a locale's home page: French lives at `/`, other locales under their prefix. */
export function homePath(locale: Locale): string {
  return locale === defaultLocale ? '/' : `/${locale}`
}
