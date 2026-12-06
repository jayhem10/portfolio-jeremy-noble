'use client'

import { useEffect, useRef } from 'react'

type Point = [number, number]
const total = 4000
const noise = (i: number) => Math.abs(Math.sin(i * 17.237) * 43758.54) % 1

function lettering(word: string) {
  const mask = document.createElement('canvas')
  mask.width = 960
  mask.height = 320
  const ctx = mask.getContext('2d', { willReadFrequently: true })
  if (!ctx) return []
  const split = word.lastIndexOf(' ')
  const lines = word.length > 13 && split > 0 ? [word.slice(0, split), word.slice(split + 1)] : [word]
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = 'bold 200px Arial'
  const size = Math.min(245 / lines.length, 178000 / Math.max(...lines.map(line => ctx.measureText(line).width)))
  ctx.font = 'bold ' + size + 'px Arial'
  lines.forEach((line, i) => ctx.fillText(line, 480, 166 + (i - (lines.length - 1) / 2) * size))
  const pixels = ctx.getImageData(0, 0, 960, 320).data
  const dots: Point[] = []
  for (let y = 0; y < 320; y += 3) {
    for (let x = 0; x < 960; x += 3) {
      if (pixels[(y * 960 + x) * 4 + 3]! > 96) dots.push([x, y])
    }
  }
  return dots
}

/** Draws a word with particles that fly in from the previous word. */
export function ParticleWord({ word }: { word: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const points = useRef<Point[]>([])
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx) return
    const dots = lettering(word)
    if (!dots.length) return
    const start = performance.now()
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const from = points.current
    const gradient = ctx.createLinearGradient(0, 0, 900, 200)
    gradient.addColorStop(0, '#78adff')
    gradient.addColorStop(.54, '#f1edff')
    gradient.addColorStop(1, '#a088ff')
    ctx.fillStyle = gradient
    let frame = 0
    function draw(now: number) {
      if (!ctx) return
      const t = reduced ? 1 : Math.min(1, Math.max(0, now - start) / 740)
      const k = 1 - (1 - t) ** 4
      ctx.clearRect(0, 0, 960, 320)
      const next: Point[] = []
      for (let i = 0; i < total; i++) {
        const a = noise(i), b = noise(i + total)
        const [x, y] = from[i] ?? [960 * a, 320 * b]
        const [u, v] = dots[Math.floor(i * dots.length / total)]!
        const arc = Math.sin(t * Math.PI) * (1 - t) * 170
        const spread = i % 17 === 0 ? 80 : 3
        const px = x + (u - x) * k + (a - .5) * (arc + spread)
        const py = y + (v - y) * k + (b - .5) * (arc + spread)
        next.push([px, py])
        ctx.globalAlpha = .62 + a * .38
        ctx.beginPath()
        ctx.arc(px, py, 1.3 + b * 1.55, 0, Math.PI * 2)
        ctx.fill()
      }
      points.current = next
      if (t < 1) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [word])
  return <canvas aria-hidden="true" ref={canvas} width="960" height="320" />
}
