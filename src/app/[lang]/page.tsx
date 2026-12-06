import { notFound } from 'next/navigation'

import { Architecture } from '@/components/Architecture'
import { McpProject } from '@/components/McpProject'
import { PersonalProjects } from '@/components/PersonalProjects'
import { Technologies } from '@/components/Technologies'
import { Career } from '@/components/Career'
import { ContactPassage } from '@/components/ContactPassage'
import { Contact } from '@/components/Contact'
import { Hero } from '@/components/Hero'
import { SelectedWork } from '@/components/SelectedWork'
import { SiteHeader } from '@/components/SiteHeader'
import { getPortfolio } from '@/content/portfolio'
import { isLocale, locales } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { serializeJsonLd, structuredData } from '@/lib/structuredData'

export const dynamic = 'force-static'

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  const dict = getDictionary(lang)
  const content = getPortfolio(lang)
  const otherLocale = locales.find((locale) => locale !== lang) ?? lang

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData(lang, content, dict)) }} />
      <SiteHeader locale={lang} otherLocale={otherLocale} personal={content.personal} dict={dict} />
      <main id="main" tabIndex={-1}>
        <Hero content={content} dict={dict} />
        <SelectedWork projects={content.projects} locale={lang} dict={dict} />
        <Architecture phases={content.phases} dict={dict} />
        <PersonalProjects projects={content.personal} locale={lang} dict={dict} />
        <McpProject project={content.mcp} dict={dict} />
        <Career career={content.career} dict={dict} />
        <Technologies groups={content.career.technologies} skills={content.career.skills} dict={dict} />
        <Contact links={content.links} dict={dict} />
      </main>
      <ContactPassage />
    </>
  )
}
