'use client'

import { useEffect, useRef, type RefObject } from 'react'
import { createFlight } from '@/lib/createFlight'

const FRAME_INTERVAL = 32

/**
 * Draws the star flight on `canvas` while it is on screen. `position` is read on every frame, so
 * callers can derive it from scroll; the field also drifts slowly over time. With reduced motion,
 * the field is drawn still at `position`. When `media` is given, nothing runs unless it matches.
 */
export function useFlight(canvas: RefObject<HTMLCanvasElement | null>, position: () => number, media?: string) {
  const read = useRef(position)
  useEffect(() => {
    read.current = position
  })

  useEffect(() => {
    const element = canvas.current
    if (!element) return
    const scope = media ? matchMedia(media) : null
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let stop: (() => void) | undefined

    function start(target: HTMLCanvasElement) {
      const flight = createFlight(target)
      if (!flight) return
      let frame = 0
      let last = 0
      let visible = false
      const still = () => flight.draw(read.current(), 0)
      const tick = (now: number) => {
        frame = 0
        if (!visible) return
        if (now - last >= FRAME_INTERVAL) {
          last = now
          flight.draw(read.current(), now / 1000)
        }
        frame = requestAnimationFrame(tick)
      }
      const update = () => {
        cancelAnimationFrame(frame)
        frame = 0
        if (!visible) return
        if (reduced.matches) still()
        else frame = requestAnimationFrame(tick)
      }
      const observer = new IntersectionObserver(([entry]) => {
        visible = Boolean(entry?.isIntersecting)
        update()
      })
      const resize = new ResizeObserver(() => {
        flight.resize()
        if (visible) still()
      })
      observer.observe(target)
      resize.observe(target)
      reduced.addEventListener('change', update)
      // Reduced motion still follows scroll, without the idle drift.
      const onScroll = () => { if (visible && reduced.matches) still() }
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => {
        cancelAnimationFrame(frame)
        observer.disconnect()
        resize.disconnect()
        reduced.removeEventListener('change', update)
        window.removeEventListener('scroll', onScroll)
      }
    }

    const sync = () => {
      stop?.()
      stop = !scope || scope.matches ? start(element) : undefined
    }
    sync()
    scope?.addEventListener('change', sync)
    return () => {
      scope?.removeEventListener('change', sync)
      stop?.()
    }
  }, [canvas, media])
}
