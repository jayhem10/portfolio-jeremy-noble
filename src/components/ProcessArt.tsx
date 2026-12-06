'use client'

import { useEffect, useRef } from 'react'
import { createFlight } from '@/lib/createFlight'
import styles from './Architecture.module.css'

export function ProcessArt() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const stage = canvas?.parentElement
    const list = stage?.nextElementSibling
    if (!canvas || !stage || !(list instanceof HTMLOListElement)) return
    const steps = Array.from(list.querySelectorAll<HTMLElement>(':scope > li'))
    const nav = stage.querySelector('nav')
    const links = stage.querySelectorAll('nav a')
    const flight = createFlight(canvas)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const compact = matchMedia('(max-width: 899px), (max-height: 600px)')
    let frame = 0
    let active = -1
    let visible = false
    let lastProgress = -1
    let offsets: number[] = []

    // On small screens, sticky elements (the whole stage, or the index and the flight) cover the top of the steps.
    const stickyOverlap = () => Math.max(0, ...[stage, nav, canvas].map((element) => {
      if (!element) return 0
      const style = getComputedStyle(element)
      if (style.display === 'contents' || style.position !== 'sticky') return 0
      return (parseFloat(style.top) || 0) + element.getBoundingClientRect().height
    }))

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
        active = nearest
      }
      const progress = reduced.matches ? 0 : index / (steps.length - 1)
      if (progress === lastProgress) return
      lastProgress = progress
      flight?.draw(progress * (steps.length - 1))
    }
    const schedule = () => {
      if (visible && !frame) frame = requestAnimationFrame(render)
    }
    const measure = () => {
      flight?.resize()
      const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      const overlap = compact.matches ? stickyOverlap() : 0
      const viewport = innerHeight - inset - overlap
      const heights = steps.map(item => item.getBoundingClientRect().height)
      const gaps = heights.map(height => compact.matches ? 0 : Math.max(0, (viewport - height) / 2))
      offsets = gaps.map(gap => inset + overlap + gap)
      steps.forEach((step, i) => { step.style.scrollMarginTop = overlap + (gaps[i] ?? 0) + 'px' })
      list.style.paddingTop = (gaps[0] ?? 0) + 'px'
      const room = viewport - (heights.at(-1) ?? 0)
      list.style.paddingBottom = (compact.matches ? Math.max(40, room) : Math.max(0, room / 2)) + 'px'
      lastProgress = -1
      render()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting)
      if (visible) schedule()
    })
    const resize = new ResizeObserver(measure)
    for (const element of [stage, canvas, nav]) if (element) resize.observe(element)
    steps.forEach(step => resize.observe(step))
    observer.observe(list)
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
