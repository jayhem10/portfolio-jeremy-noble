'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

import poster from '@/assets/media/nebula.webp'
import styles from './Hero.module.css'

export function Nebula({ contact = false, className }: { contact?: boolean; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const element = canvas.current
    if (!element) return
    const animated = matchMedia('(prefers-reduced-motion: no-preference)')
    let controller: AbortController | undefined
    let stop: (() => void) | undefined
    async function update() {
      controller?.abort()
      stop?.()
      stop = undefined
      if (!animated.matches || !element) return
      controller = new AbortController()
      const { signal } = controller
      try {
        const [{ mountNebula }, response] = await Promise.all([
          import('@/lib/renderNebula'),
          fetch('/media/nebula-2.bin', { signal }),
        ])
        if (!response.ok) return
        const data = await response.arrayBuffer()
        if (!signal.aborted) stop = mountNebula(element, data, contact)
      } catch {
        // Keep the server-rendered still when WebGL or the point data is unavailable.
      }
    }
    void update()
    animated.addEventListener('change', update)
    return () => {
      animated.removeEventListener('change', update)
      controller?.abort()
      stop?.()
    }
  }, [contact])

  return (
    <div data-nebula={contact ? 'contact' : 'hero'} className={className ?? styles.art} aria-hidden="true">
      <Image src={poster} alt="" loading={contact ? 'lazy' : 'eager'} fetchPriority={contact ? 'low' : 'high'} unoptimized className={styles.poster} />
      <canvas ref={canvas} className={styles.canvas} />
    </div>
  )
}
