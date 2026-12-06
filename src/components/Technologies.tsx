'use client'

import Image from 'next/image'
import nebula from '@/assets/media/nebula.webp'
import { useState } from 'react'
import type { LocalizedPortfolio } from '@/content/portfolio'
import type { Dictionary } from '@/i18n/dictionaries'
import { ParticleWord } from './ParticleWord'
import styles from './Technologies.module.css'

type Career = LocalizedPortfolio['career']
type Props = { groups: Career['technologies']; skills: Career['skills']; dict: Dictionary }

export function Technologies({ groups, skills, dict }: Props) {
  const all = groups.flatMap(group => group.items)
  const [active, select] = useState(all[0]!)
  const index = all.indexOf(active)
  return (
    <section id={dict.sections.technologies.id} className={'container ' + styles.section} aria-labelledby="tech-title">
      <div className={styles.layout}>
        <div className={styles.visual}>
          <h2 id="tech-title" className="section-title">{dict.career.technologies}</h2>
          <div className={styles.sky}>
            <div className={styles.halo} style={{ transform: 'rotate(' + ((index * 23) % 57 - 21) + 'deg)' }}>
              <Image src={nebula} alt="" unoptimized />
              <Image src={nebula} alt="" unoptimized />
            </div>
            <div className={styles.word}>
              <ParticleWord word={active} />
            </div>
          </div>
          <p aria-live="polite" aria-atomic="true">
            <span className="sr-only">{active}. </span>
            <span key={active} className={styles.description}>{skills[active]}</span>
          </p>
        </div>
        <div className={styles.groups}>
          {groups.map(group => (
            <div key={group.label}>
              <h3>{group.label}</h3>
              {group.items.map(name => (
                <button type="button" key={name} aria-pressed={active === name}
                  onPointerMove={e => { if (e.pointerType === 'mouse' && active !== name) select(name) }}
                  onFocus={() => select(name)} onClick={() => select(name)}>{name}</button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
