import type { LocalizedPortfolio } from '@/content/portfolio'
import { homePath, type Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { absoluteUrl } from '@/lib/site'

/** schema.org graph describing the person and the site, derived from the page content. */
export function structuredData(locale: Locale, content: LocalizedPortfolio, dict: Dictionary) {
  const url = absoluteUrl(homePath(locale))
  const home = absoluteUrl('/')
  const person = {
    '@type': 'Person',
    '@id': `${home}#person`,
    name: `${content.name.given} ${content.name.family}`,
    givenName: content.name.given,
    familyName: content.name.family,
    jobTitle: content.role,
    url,
    image: absoluteUrl(`/media/og-noble-${locale}.png`),
    address: { '@type': 'PostalAddress', addressLocality: 'Lyon', addressCountry: 'FR' },
    sameAs: [content.links.linkedin, content.links.github],
    knowsAbout: content.career.technologies.flatMap((group) => group.items),
  }
  const website = {
    '@type': 'WebSite',
    '@id': `${home}#website`,
    url,
    name: person.name,
    description: dict.meta.description,
    inLanguage: locale,
    publisher: { '@id': person['@id'] },
  }
  return { '@context': 'https://schema.org', '@graph': [person, website] }
}

/** Serialises JSON-LD for an inline script, escaping `<` so content cannot close the tag. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
