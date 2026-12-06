'use client'

import { useState } from 'react'
import type { Dictionary } from '@/i18n/dictionaries'
import type { LocalizedPortfolio } from '@/content/portfolio'

import styles from './Career.module.css'

type Props = { career: LocalizedPortfolio['career']; dict: Dictionary }

export function Career({ career, dict }: Props) {
  const [selected, setSelected] = useState(0)
  const current = career.experiences[selected]!
  return (
    <section
      id={dict.sections.career.id}
      className={`container grid ${styles.section}`}
      aria-labelledby="career-title"
    >
      <div className={styles.head}>
        <h2 id="career-title" className="section-title">
          {dict.career.title}
        </h2>
        <p className={styles.intro}>{career.intro}</p>
      </div>

      <div className={styles.experiences}>
        <div key={current.period} aria-hidden="true" className={styles.year}>{current.period.match(/\d{4}/)?.[0]}</div>
        <h3 className={styles.label}>{dict.career.experiences}</h3>
        <ol className={styles.timeline}>
          {career.experiences.map((experience, i) => (
            <li key={experience.company} className={styles.row}>
              <button type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}
                onFocus={() => setSelected(i)} onPointerMove={e => { if (e.pointerType === 'mouse') setSelected(i) }}>
              <span className={`mono ${styles.period}`}>{experience.period}</span>
              <span className={styles.role}>
                {experience.role}, <strong className={styles.company}>{experience.company}</strong>
              </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
