import type { LocalizedPortfolio } from '@/content/portfolio'
import { homePath, type Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'

import { SectionMenu } from './SectionMenu'
import { Monogram } from './Monogram'
import styles from './SiteHeader.module.css'

type Props = { locale: Locale; otherLocale: Locale; personal: LocalizedPortfolio['personal']; dict: Dictionary }

export function SiteHeader({ locale, otherLocale, personal, dict }: Props) {
  const { sections, languageSwitch } = dict
  const links = [
    sections.home,
    sections.projects,
    sections.architecture,
    ...personal.map(({ id, title }) => ({ id, nav: title.lead + title.accent })),
    sections.mcp,
    sections.career,
    sections.technologies,
    sections.contact,
  ]

  const navigation = (
    <ul className={styles.links}>
      {links.map((link) => (
        <li key={link.id}>
          <a className={styles.link} href={`#${link.id}`} data-flight={link.id === sections.contact.id || undefined}>
            {link.nav}
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <header className={styles.header} id={sections.home.id}>
      <a className={styles.skip} href="#main">
        {dict.skipLink}
      </a>
      <div className={`container ${styles.bar}`}>
        <a className={styles.monogram} href={homePath(locale)} aria-label={'JN — ' + dict.homeLabel}>
          <Monogram className={styles.monogramMark} />
        </a>
        <nav className={styles.nav} aria-label={dict.primaryNav}>
          <SectionMenu label={dict.menu}>
            {navigation}
            <a
              className={styles.lang}
              href={homePath(otherLocale)}
              hrefLang={languageSwitch.hrefLang}
              lang={languageSwitch.hrefLang}
              aria-label={`${languageSwitch.label}, ${languageSwitch.title}`}
            >
              {languageSwitch.label}
            </a>
          </SectionMenu>
        </nav>
      </div>
    </header>
  )
}
