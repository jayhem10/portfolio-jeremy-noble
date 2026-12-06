import type { MetadataRoute } from 'next'

import { defaultLocale, homePath, locales } from '@/i18n/config'
import { absoluteUrl, languageAlternates } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = languageAlternates()
  return locales.map((locale) => ({
    url: absoluteUrl(homePath(locale)),
    changeFrequency: 'monthly',
    priority: locale === defaultLocale ? 1 : 0.8,
    alternates: { languages },
  }))
}
