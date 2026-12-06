'use client'

import type { ReactNode } from 'react'
import styles from './SelectedWork.module.css'

export function WorkGallery({ children }: { children: ReactNode }) {
  return (
    <div className={styles.gallery} role="group" aria-labelledby="work-title"
      onChange={event => {
        if (!(event.target instanceof HTMLInputElement) || !matchMedia('(max-width: 899px)').matches) return
        const article = event.target.closest('article')
        if (!article) return
        const box = article.getBoundingClientRect()
        if (box.top < 0 || box.bottom > innerHeight) article.scrollIntoView({ block: 'start', behavior: 'instant' })
      }}>
      {children}
    </div>
  )
}
