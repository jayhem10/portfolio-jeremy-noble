import type { Metadata } from 'next'

import { homePath } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'

import { fontVariables } from './fonts'
import { Monogram } from '@/components/Monogram'
import styles from './not-found.module.css'

import '@/styles/globals.css'

const fr = getDictionary('fr')
const en = getDictionary('en')

export const metadata: Metadata = {
  title: `404 | ${fr.notFound.title}`,
  robots: { index: false, follow: false },
}

/** Unknown URLs in any locale land here (with a 404 status); the page offers both languages. */
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={fontVariables}>
      <body>
        <main className={`on-plum ${styles.page}`}>
          <div className={`container ${styles.inner}`}>
            <a className={styles.monogram} href={homePath('fr')} aria-label={fr.homeLabel}>
              <Monogram className={styles.monogramMark} />
            </a>
            <p className={`mono ${styles.code}`} aria-hidden="true">
              404
            </p>
            <h1 className={styles.title}>{fr.notFound.title}</h1>
            <p className={styles.alt} lang="en">
              {en.notFound.title}
            </p>
            <ul className={styles.actions}>
              <li>
                <a className="action action-primary" href={homePath('fr')}>
                  {fr.notFound.action}
                  <span className="action-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
              <li>
                <a className="action" href={homePath('en')} hrefLang="en" lang="en">
                  {en.notFound.action}
                </a>
              </li>
            </ul>
          </div>
        </main>
      </body>
    </html>
  )
}
