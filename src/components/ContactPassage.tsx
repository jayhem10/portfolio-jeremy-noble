'use client'

import { useEffect, useRef } from 'react'
import { flyThrough } from '@/lib/contactFlight'
import styles from './Contact.module.css'

export function ContactPassage() {
  const overlay = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = overlay.current
    if (!canvas) return
    let stop: (() => void) | undefined
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')

    const navigate = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return
      if (!(event.target instanceof Element)) return
      const link = event.target.closest<HTMLAnchorElement>('a[data-flight]')
      if (!link) return
      const destination = document.getElementById(link.hash.slice(1))
      if (!destination) return
      event.preventDefault()
      if (stop) return

      const arrive = () => {
        if (location.hash !== link.hash) history.pushState(null, '', link.hash)
        destination.scrollIntoView({ behavior: 'instant', block: 'start' })
        destination.focus({ preventScroll: true })
      }
      if (reduced.matches || Math.abs(destination.getBoundingClientRect().top) < 2) return arrive()
      stop = flyThrough(canvas, arrive, () => { stop = undefined })
    }
    const cancel = () => stop?.()
    document.addEventListener('click', navigate)
    window.addEventListener('popstate', cancel)
    return () => {
      cancel()
      document.removeEventListener('click', navigate)
      window.removeEventListener('popstate', cancel)
    }
  }, [])

  return <canvas ref={overlay} className={styles.passage} hidden aria-hidden="true" />
}
