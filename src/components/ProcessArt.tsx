'use client'

import { useEffect, useRef } from 'react'
import { useFlight } from '@/hooks/useFlight'
import styles from './Architecture.module.css'

/** The section flight: beside the steps on desktop, behind the section title on phones. */
export function ProcessArt() {
  // The flight only draws on the canvas; measuring adjusts the surrounding layout, so it keeps its own ref.
  const ref = useRef<HTMLCanvasElement>(null)
  const flight = useRef<HTMLCanvasElement>(null)
  const position = useRef(0)
  useFlight(flight, () => position.current)

  useEffect(() => {
    const canvas = ref.current
    const stage = canvas?.parentElement
    const list = stage?.nextElementSibling
    if (!canvas || !stage || !(list instanceof HTMLOListElement)) return
    const steps = Array.from(list.querySelectorAll<HTMLElement>(':scope > li'))
    const links = stage.querySelectorAll('nav a')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const compact = matchMedia('(max-width: 899px), (max-height: 600px)')
    const phone = matchMedia('(max-width: 899px)')
    let frame = 0
    let active = -1
    let offsets: number[] = []

    // On phones the cloud forms as the title reaches the upper third, where it is read, and streaks away as it leaves.
    const titlePosition = () => {
      const box = stage.getBoundingClientRect()
      const offset = (innerHeight * 0.3 - (box.top + box.height / 2)) / innerHeight
      return Math.max(-0.45, Math.min(0.45, offset * 1.1))
    }

    // Use the exact same destination for native anchor links, the flight and the selected number.
    const track = () => {
      frame = 0
      const positions = steps.map((step, i) => step.getBoundingClientRect().top - (offsets[i] ?? 0))
      const next = positions.findIndex(y => y > 0)
      const before = positions[next - 1]
      const after = positions[next]
      const index = after === undefined ? positions.length - 1 : before === undefined ? 0 :
        next - 1 - before / (after - before)
      const nearest = Math.round(index)
      if (nearest !== active) {
        links[active]?.removeAttribute('aria-current')
        links[nearest]?.setAttribute('aria-current', 'step')
        active = nearest
      }
      position.current = reduced.matches ? 0 : phone.matches ? titlePosition() : index
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(track)
    }
    const measure = () => {
      const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      const sticky = compact.matches && getComputedStyle(stage).position === 'sticky'
      const overlap = sticky ? stage.getBoundingClientRect().height : 0
      const viewport = innerHeight - inset - overlap
      const heights = steps.map(item => item.getBoundingClientRect().height)
      const gaps = heights.map(height => compact.matches ? 0 : Math.max(0, (viewport - height) / 2))
      offsets = gaps.map(gap => inset + overlap + gap)
      steps.forEach((step, i) => { step.style.scrollMarginTop = overlap + (gaps[i] ?? 0) + 'px' })
      list.style.paddingTop = (gaps[0] ?? 0) + 'px'
      const room = viewport - (heights.at(-1) ?? 0)
      list.style.paddingBottom = compact.matches ? '' : Math.max(0, room / 2) + 'px'
      track()
    }
    const resize = new ResizeObserver(measure)
    resize.observe(stage)
    steps.forEach(step => resize.observe(step))
    reduced.addEventListener('change', measure)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    measure()
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      reduced.removeEventListener('change', measure)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
    }
  }, [])

  const attach = (element: HTMLCanvasElement | null) => {
    ref.current = element
    flight.current = element
  }
  return <canvas ref={attach} className={styles.art} aria-hidden="true" />
}
