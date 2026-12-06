'use client'

import { useEffect, useRef } from 'react'
import { createFlight } from '@/lib/createFlight'
import styles from './Architecture.module.css'

/** On phones, the reading line sits a quarter of the way down the screen. */
const READING_LINE = 0.25

export function ProcessArt() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const stage = canvas?.parentElement
    const list = stage?.nextElementSibling
    if (!canvas || !stage || !(list instanceof HTMLOListElement)) return
    const steps = Array.from(list.querySelectorAll<HTMLElement>(':scope > li'))
    const links = stage.querySelectorAll('nav a')
    const flight = createFlight(canvas)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const compact = matchMedia('(max-width: 899px), (max-height: 600px)')
    // Phones read the steps one after another, with the flight behind the section title.
    const linear = matchMedia('(max-width: 899px)')
    let frame = 0
    let active = -1
    let visible = false
    let lastPosition = NaN
    let offsets: number[] = []

    // Scrolling past the title flies through the cloud: it forms as the title arrives and streaks away as it leaves.
    const titlePosition = () => {
      const box = stage.getBoundingClientRect()
      return Math.max(-1, Math.min(1, -box.top / Math.max(1, box.height))) * 0.9
    }

    // Use the exact same destination for native anchor links, the flight and the selected number.
    const render = () => {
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
        steps.forEach((step, i) => {
          step.toggleAttribute('data-reached', i <= nearest)
          step.toggleAttribute('data-current', i === nearest)
        })
        active = nearest
      }
      if (linear.matches) {
        const box = list.getBoundingClientRect()
        const fill = Math.max(0, Math.min(box.height, innerHeight * READING_LINE - box.top))
        list.style.setProperty('--fill', fill + 'px')
      }
      const position = reduced.matches ? 0 : linear.matches ? titlePosition() : index
      if (position === lastPosition) return
      lastPosition = position
      flight?.draw(position)
    }
    const schedule = () => {
      if (visible && !frame) frame = requestAnimationFrame(render)
    }
    const measure = () => {
      flight?.resize()
      const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      const viewport = innerHeight - inset
      const heights = steps.map(item => item.getBoundingClientRect().height)
      const gaps = heights.map(height => compact.matches ? 0 : Math.max(0, (viewport - height) / 2))
      const reading = linear.matches ? innerHeight * READING_LINE : 0
      offsets = gaps.map(gap => inset + gap + reading)
      steps.forEach((step, i) => { step.style.scrollMarginTop = (gaps[i] ?? 0) + reading + 'px' })
      list.style.paddingTop = (gaps[0] ?? 0) + 'px'
      const room = viewport - (heights.at(-1) ?? 0)
      list.style.paddingBottom = linear.matches ? '' : (compact.matches ? Math.max(40, room) : Math.max(0, room / 2)) + 'px'
      lastPosition = NaN
      render()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting)
      if (visible) schedule()
    })
    const resize = new ResizeObserver(measure)
    resize.observe(stage)
    steps.forEach(step => resize.observe(step))
    observer.observe(stage.parentElement ?? list)
    reduced.addEventListener('change', measure)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    measure()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resize.disconnect()
      reduced.removeEventListener('change', measure)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
    }
  }, [])

  return <canvas ref={ref} className={styles.art} aria-hidden="true" />
}
