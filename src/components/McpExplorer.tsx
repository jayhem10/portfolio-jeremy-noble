'use client'

import type { ReactNode } from 'react'
import styles from './McpProject.module.css'

export function McpExplorer({ children }: { children: ReactNode }) {
  return (
    <div className={styles.layout}
      onPointerMove={event => {
        if (event.pointerType !== 'mouse') return
        const chart = event.currentTarget.querySelector<HTMLElement>('[data-orbit]')
        if (!chart) return
        const rect = chart.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        chart.style.setProperty('--turn', Math.max(-1, Math.min(1, x * 2)) * 28 + 'deg')
        chart.style.setProperty('--tilt', Math.max(-1, Math.min(1, y * 2)) * -28 + 'deg')
      }}
      onPointerLeave={event => {
        const chart = event.currentTarget.querySelector<HTMLElement>('[data-orbit]')
        chart?.style.removeProperty('--turn')
        chart?.style.removeProperty('--tilt')
      }}
      onChange={event => {
        if (!(event.target instanceof HTMLInputElement)) return
        const detail = document.getElementById(event.target.getAttribute('aria-describedby') ?? '')
        if (!detail || !matchMedia('(max-width: 899px)').matches) return
        if (detail.getBoundingClientRect().bottom > innerHeight - 16) {
          event.currentTarget.scrollIntoView({ block: 'end' })
        }
      }}
    >{children}</div>
  )
}
