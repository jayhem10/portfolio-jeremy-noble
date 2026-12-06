'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

import poster from '@/assets/media/nebula.webp'
import styles from './Hero.module.css'

type StillProps = { className?: string; loading?: 'eager' | 'lazy'; fetchPriority?: 'high' | 'low' }

/** The nebula still. Every use shares the same `sizes`, so the browser downloads a single variant. */
export function NebulaStill({ className, loading, fetchPriority }: StillProps) {
  return (
    <Image src={poster} alt="" sizes="(min-width: 900px) 60vw, 100vw" quality={72}
      className={className} loading={loading} fetchPriority={fetchPriority} />
  )
}

export function Nebula({ contact = false, className }: { contact?: boolean; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const element = canvas.current
    if (!element) return
    const animated = matchMedia('(prefers-reduced-motion: no-preference)')
    let controller: AbortController | undefined
    let stop: (() => void) | undefined
    let near = false
    async function update() {
      controller?.abort()
      stop?.()
      stop = undefined
      if (!near || !animated.matches || !element) return
      controller = new AbortController()
      const { signal } = controller
      try {
        const { createNebulaContext, mountNebula } = await import('@/lib/renderNebula')
        const gl = createNebulaContext(element)
        if (!gl || signal.aborted) return
        const response = await fetch('/media/nebula-2.bin', { signal })
        if (!response.ok) return
        const data = await response.arrayBuffer()
        if (!signal.aborted) stop = mountNebula(gl, data, contact)
      } catch {
        // Keep the server-rendered still when WebGL or the point data is unavailable.
      }
    }
    // Defer the GPU work until the cloud is about to scroll into view.
    const proximity = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      proximity.disconnect()
      near = true
      void update()
    }, { rootMargin: '100% 0px' })
    proximity.observe(element.parentElement ?? element)
    animated.addEventListener('change', update)
    return () => {
      proximity.disconnect()
      animated.removeEventListener('change', update)
      controller?.abort()
      stop?.()
    }
  }, [contact])

  return (
    <div data-nebula={contact ? 'contact' : 'hero'} className={className ?? styles.art} aria-hidden="true">
      <NebulaStill className={styles.poster} loading={contact ? 'lazy' : 'eager'} fetchPriority={contact ? 'low' : 'high'} />
      <canvas ref={canvas} className={styles.canvas} />
    </div>
  )
}
