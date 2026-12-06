import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'

import { getPortfolio } from '@/content/portfolio'
import { getDictionary } from '@/i18n/dictionaries'
import { homePath, isLocale, locales } from '@/i18n/config'
import { absoluteUrl, isIndexable, languageAlternates, siteUrl } from '@/lib/site'

import { fontVariables } from '../fonts'

import '@/styles/globals.css'

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export const viewport: Viewport = {
  themeColor: '#080910',
  colorScheme: 'dark',
}

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const dict = getDictionary(lang)
  const { name, links } = getPortfolio(lang)
  const fullName = `${name.given} ${name.family}`
  const ogImage = {
    url: `/media/og-noble-${lang}.png`,
    width: 1200,
    height: 630,
    alt: dict.meta.ogAlt,
  }

  return {
    metadataBase: new URL(siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    applicationName: fullName,
    authors: [{ name: fullName, url: links.linkedin }],
    alternates: {
      canonical: absoluteUrl(homePath(lang)),
      languages: languageAlternates(),
    },
    openGraph: {
      type: 'website',
      url: absoluteUrl(homePath(lang)),
      siteName: fullName,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: dict.ogLocale,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => getDictionary(l).ogLocale),
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.title,
      description: dict.meta.description,
      images: [ogImage],
    },
    robots: isIndexable ? { index: true, follow: true } : { index: false, follow: false },
  }
}

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  return (
    <html lang={lang} className={fontVariables}>
      <body>{children}</body>
    </html>
  )
}
