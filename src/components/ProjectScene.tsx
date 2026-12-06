'use client'

import Image from 'next/image'
import { useRef, type CSSProperties, type ReactNode } from 'react'
import type { LocalizedPortfolio } from '@/content/portfolio'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import memcard from '@/assets/media/memcard.webp'
import { STEP_DURATION, useDemoPlayer } from '@/hooks/useDemoPlayer'
import { ordinal } from '@/lib/format'
import { HomeNetwork } from './HomeNetwork'
import { NebulaStill } from './Nebula'
import { GameCollection } from './GameCollection'
import styles from './PersonalProjects.module.css'

type PersonalProject = LocalizedPortfolio['personal'][number]

const visuals: Record<PersonalProject['id'], (step: number, locale: Locale) => ReactNode> = {
  memcard: (step, locale) => (
    <>
      <Image className={styles.cover} src={memcard} alt="" sizes="(min-width: 900px) 48vw, 92vw" placeholder="blur" />
      {step >= 0 && <GameCollection step={step} locale={locale} />}
    </>
  ),
  homehub: (step, locale) => <HomeNetwork step={step} locale={locale} />,
}

type Props = {
  project: PersonalProject
  position: number
  locale: Locale
  labels: Dictionary['personal']
  technologiesLabel: string
}

export function ProjectScene({ project, position, locale, labels, technologiesLabel }: Props) {
  const { id, title, summary, technologies, steps, link } = project
  const name = title.lead + title.accent
  const stage = useRef<HTMLButtonElement>(null)
  const { step, started, last, playing, toggle, select, close } = useDemoPlayer(steps.length, stage)
  const current = steps[step]
  const control = playing ? labels.pause : !started ? labels.play : last ? labels.replay : labels.resume

  return (
    <article id={id} aria-labelledby={id + '-title'} className={styles.project} data-kind={id}
      style={{ '--loop': `${STEP_DURATION}ms` } as CSSProperties}>
      <div className={'container ' + styles.layout}>
        <div className={styles.heading}>
          <span className={styles.kicker}>{labels.title} <span> / </span> {ordinal(position)}</span>
          <h3 id={id + '-title'}>{title.lead}<em>{title.accent}</em></h3>
        </div>
        <div className={styles.stage}>
          <NebulaStill className={styles.galaxy} />
          <button ref={stage} type="button" className={styles.art} aria-label={control + ' · ' + name}
            data-active={started} onClick={toggle}>
            {visuals[id](step, locale)}
            <span className={styles.play}>
              <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
                {playing ? <path d="M3 2h3v12H3zM10 2h3v12h-3z" /> : <path d="M3 1 15 8 3 15Z" />}
              </svg>
              {control}
            </span>
          </button>
        </div>
        <div className={styles.copy} data-active={started}>
          <p className={styles.summary}>{summary}</p>
          <div className={styles.controls} role="group" aria-label={name}>
            {steps.map(({ label }, i) => (
              <button key={label} type="button" aria-pressed={i === step} data-playing={i === step && playing}
                onClick={() => select(i)}>{label}</button>
            ))}
          </div>
          <div className={styles.caption} aria-live="polite" aria-atomic="true">
            {current ? <p key={step}>{current.text}</p> :
              <ul aria-label={technologiesLabel}>{technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>}
          </div>
          <div className={styles.actions}>
            {link && <a className="action" href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden="true">↗</span></a>}
            {started && <button type="button" onClick={() => { close(); stage.current?.focus({ preventScroll: true }) }}>
              <span aria-hidden="true">×</span> {labels.close}
            </button>}
          </div>
        </div>
      </div>
    </article>
  )
}
