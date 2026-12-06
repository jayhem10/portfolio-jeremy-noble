import { AccentLastWord } from './AccentLastWord'
import { Nebula } from './Nebula'
import type { Dictionary } from '@/i18n/dictionaries'
import type { LocalizedPortfolio } from '@/content/portfolio'

import styles from './Contact.module.css'

type Props = { links: LocalizedPortfolio['links']; dict: Dictionary }

export function Contact({ links, dict }: Props) {
  return (
    <section tabIndex={-1} id={dict.sections.contact.id} className={`on-plum ${styles.section}`} aria-labelledby="contact-title">
      <Nebula className={styles.fragment} contact />
      <div className={`container ${styles.inner}`}>
        <svg className={styles.signature} viewBox="0 0 155 82" aria-hidden="true">
          <path pathLength="1" d="M8 32Q35 8 63 10Q49 78 20 76C-5 74 39 46 79 27M57 64L93 7L86 66Q110 13 138 6M42 72Q111 50 150 54" />
        </svg>
        <h2 id="contact-title" className={styles.title}>
          <AccentLastWord text={dict.contact.title} />
        </h2>
        <p className={styles.text}>{dict.contact.text}</p>
        <ul className={styles.links}>
          <li>
            <a className="action action-primary" href={links.linkedin} target="_blank" rel="me noopener noreferrer">
              {dict.contact.linkedin}
              <span className="action-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
          <li>
            <a className="action" href={links.github} target="_blank" rel="me noopener noreferrer">
              {dict.contact.github}
              <span className="action-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
