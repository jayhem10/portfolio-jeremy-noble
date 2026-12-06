import type { Dictionary } from '@/i18n/dictionaries'
import type { LocalizedPortfolio } from '@/content/portfolio'

import { Nebula } from './Nebula'
import styles from './Hero.module.css'

type Props = { content: LocalizedPortfolio; dict: Dictionary }

export function Hero({ content, dict }: Props) {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <p className={styles.role}>{content.role}</p>
          <h1 id="hero-title" className={styles.name}>
            {content.name.given}{' '}<em>{content.name.family}</em>
          </h1>
          <p className={styles.lead}>{content.intro}</p>
        </div>
        <Nebula />
        <div className={styles.base}>
          <a className={styles.explore} href={`#${dict.sections.projects.id}`}>
            <span className={styles.arrow} aria-hidden="true">↓</span>
            {dict.hero.primaryAction}
          </a>
          <a className={styles.talk} href={`#${dict.sections.contact.id}`} data-flight>
            {dict.hero.contact} <span aria-hidden="true">↘</span>
          </a>
          <div className={styles.social}>
            <a href={content.links.github} target="_blank" rel="me noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href={content.links.linkedin} target="_blank" rel="me noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  )
}
