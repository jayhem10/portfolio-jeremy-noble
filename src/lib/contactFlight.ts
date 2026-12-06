// Render only for the short journey. The page moves once, under the opaque frame.
export function flyThrough(canvas: HTMLCanvasElement, arrive: () => void, done: () => void) {
  const ctx = canvas.getContext('2d', { alpha: false })
  if (!ctx) {
    arrive()
    return
  }
  const ratio = Math.min(1.5, devicePixelRatio)
  const width = canvas.width = Math.round(innerWidth * ratio)
  const height = canvas.height = Math.round(innerHeight * ratio)
  const span = Math.max(width, height)
  const source = document.querySelector<HTMLImageElement>('[data-nebula="hero"] img')
  const box = source?.getBoundingClientRect()
  const inHero = box && box.bottom > 0 && box.top < innerHeight
  const x = inHero ? (box.left + box.width / 2) * ratio : width * .5
  const y = inHero ? (box.top + box.height / 2) * ratio : height * .5
  const startSize = inHero ? box.width * ratio : span
  const stars = Array.from({ length: width < 900 ? 650 : 1250 }, () => {
    const angle = Math.random() * Math.PI * 2
    return { dx: Math.cos(angle), dy: Math.sin(angle), depth: Math.random(), light: Math.random() }
  })
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, span * .6)
  glow.addColorStop(0, '#b5baff')
  glow.addColorStop(.08, '#5142c8')
  glow.addColorStop(.45, '#252564')
  glow.addColorStop(1, '#080910')
  const start = performance.now()
  let frame = 0
  let arrived = false
  function finish() {
    cancelAnimationFrame(frame)
    canvas.hidden = true
    canvas.width = canvas.height = 1
    done()
  }
  function draw(now: number) {
    if (!ctx) return
    const t = Math.max(0, Math.min(1, (now - start) / 1160))
    const speed = Math.sin(Math.PI * t) ** 2
    const travel = t * t * (3 - 2 * t)
    canvas.style.opacity = String(Math.min(1, t / .28, (1 - t) / .39))
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.fillStyle = '#080910'
    ctx.fillRect(0, 0, width, height)
    ctx.translate(x + (width / 2 - x) * travel, y + (height / 2 - y) * travel)
    ctx.globalAlpha = .86 * speed
    ctx.fillStyle = glow
    ctx.fillRect(-width, -height, width * 2, height * 2)
    ctx.globalAlpha = 1
    ctx.rotate(.63 * travel)
    if (source?.complete && source.naturalWidth) {
      const side = startSize * (1 + 7 * travel * travel)
      ctx.globalCompositeOperation = 'screen'
      ctx.drawImage(source, -side / 2, -side / 2, side, side)
      ctx.globalCompositeOperation = 'source-over'
    }
    ctx.lineCap = 'round'
    for (const star of stars) {
      const z = (star.depth + travel * 1.32) % 1
      const r = (.009 + .84 * z ** 3) * span
      const tail = r * (.99 - speed * (.07 + star.light * .29))
      ctx.globalAlpha = (.32 + star.light * .68) * Math.min(1, z * 6, (1 - z) * 8)
      ctx.strokeStyle = star.light > .76 ? '#ffffff' : star.light > .32 ? '#aebaff' : '#9274ff'
      ctx.lineWidth = ratio * (.4 + star.light * 1.5) * (.4 + z)
      ctx.beginPath()
      ctx.moveTo(star.dx * tail, star.dy * tail)
      ctx.lineTo(star.dx * r, star.dy * r)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    if (!arrived && t >= .43) {
      arrived = true
      arrive()
    }
    if (t >= 1) finish()
    else frame = requestAnimationFrame(draw)
  }
  canvas.style.opacity = '0'
  canvas.hidden = false
  frame = requestAnimationFrame(draw)
  return finish
}
