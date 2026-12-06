'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import styles from './SiteHeader.module.css'

export function SectionMenu({ label, children }: { label: string; children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const panel = menu.current
    if (!panel) return
    const links = Array.from(panel.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
    const targets = links.map(link => document.getElementById(link.hash.slice(1)))
    function track() {
      const height = document.documentElement.scrollHeight - innerHeight
      const ratio = Math.min(1, Math.max(0, scrollY / Math.max(1, height)))
      panel?.style.setProperty('--progress', ratio * 100 + '%')
      let current = 0
      targets.forEach((target, i) => {
        if (target && target.getBoundingClientRect().top <= innerHeight * .42) current = i
      })
      if (ratio > .999) current = links.length - 1
      links.forEach((link, i) => {
        if (i === current) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      })
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    window.addEventListener('resize', track)
    function dismiss(event: Event) {
      if (panel && event.target instanceof Node && !panel.contains(event.target)) panel.open = false
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      window.removeEventListener('scroll', track)
      window.removeEventListener('resize', track)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [])

  return (
    <details
      ref={menu} className={styles.thread}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest('a')) event.currentTarget.open = false
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.currentTarget.open = false
          event.currentTarget.querySelector('summary')?.focus()
        }
      }}
    >
      <summary aria-label={label}><i aria-hidden="true" /><span aria-hidden="true">{label}</span></summary>
      <div className={styles.drawer}>{children}</div>
    </details>
  )
}
