'use client'

import { useEffect, useState, type RefObject } from 'react'

/** Duration of one demo step, in milliseconds. The step visuals loop over the same duration. */
export const STEP_DURATION = 5600
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

/**
 * Steps through a demo automatically. Playback pauses when the stage leaves the viewport, the tab is
 * hidden or reduced motion is turned on; with reduced motion, each toggle advances by one step instead.
 */
export function useDemoPlayer(stepCount: number, stage: RefObject<HTMLElement | null>) {
  const [step, setStep] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const started = step >= 0
  const last = step === stepCount - 1

  useEffect(() => {
    const element = stage.current
    if (!element || !playing) return
    const reduced = matchMedia(REDUCED_MOTION)
    const pause = () => setPlaying(false)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) pause()
    })
    observer.observe(element)
    const timer = window.setTimeout(() => {
      if (last) pause()
      else setStep(step + 1)
    }, STEP_DURATION)
    reduced.addEventListener('change', pause)
    document.addEventListener('visibilitychange', pause)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      reduced.removeEventListener('change', pause)
      document.removeEventListener('visibilitychange', pause)
    }
  }, [stage, playing, step, last])

  function toggle() {
    if (playing) return setPlaying(false)
    const manual = matchMedia(REDUCED_MOTION).matches
    if (!started || last) setStep(0)
    else if (manual) setStep(step + 1)
    setPlaying(!manual)
  }

  function select(index: number) {
    setPlaying(false)
    setStep(index)
  }

  return { step, started, last, playing, toggle, select, close: () => select(-1) }
}
