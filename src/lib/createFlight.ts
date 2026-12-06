// Scroll is the camera coordinate. Reversing or skipping stages follows the same path.
// `time` (seconds) adds a slow idle drift: sway, breathing and depth parallax.
export function createFlight(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  let seed = 523
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const stars = Array.from({ length: 11500 }, (_, i) => {
    const r = random() ** .68
    const a = i % 4 * Math.PI / 2 + 5 * r + (random() + random() - 1) * (i % 6 ? .54 : 4)
    return { x: r * Math.cos(a), y: r * Math.sin(a),
      z: random() - .5, size: .85 + random() ** 5 * 3, shade: i % 3 }
  })
  function resize() {
    const ratio = Math.min(devicePixelRatio, 2)
    canvas.width = Math.round(canvas.clientWidth * ratio)
    canvas.height = Math.round(canvas.clientHeight * ratio)
  }
  function draw(position: number, time = 0) {
    if (!ctx) return
    const { width, height } = canvas
    const scale = Math.min(width, height * 1.19) / 700
    if (!scale) return
    ctx.setTransform(scale, 0, 0, scale, width / 2, height / 2)
    ctx.clearRect(-width / scale, -height / scale, 2 * width / scale, 2 * height / scale)
    const speed = Math.sin(Math.PI * position) ** 2
    const sway = Math.sin(time * .35) * .07
    const breathe = 1 + Math.sin(time * .5) * .03
    const parallax = Math.sin(time * .42) * 18
    const colors = ['#111875', '#363be7', '#7051cb']
    for (let layer = Math.floor(position); layer <= Math.ceil(position); layer++) {
      const distance = position - layer
      const zoom = Math.exp(distance * 2.9) * breathe
      const alpha = 1 - Math.abs(distance)
      const angle = layer * 1.21 + distance * .85 - .5 + sway
      const cos = Math.cos(angle), sin = Math.sin(angle)
      for (const star of stars) {
        const depth = zoom * Math.exp(star.z * distance * 1.4)
        const u = star.x * 318 * depth
        const v = (star.y * (170 + 37 * Math.cos(layer * 2)) + star.z * 28) * depth
        const x = u * cos - v * sin + Math.sin(position * 2) * 56 * (1 + star.z) + parallax * star.z
        const y = (u * sin + v * cos) * .84 + 24 * Math.sin(position * 3)
        const edge = 1 - (x / 352) ** 2 - (y / 287) ** 2
        if (edge <= 0) continue
        ctx.globalAlpha = Math.min(1, edge * 4) * alpha * (.52 + star.size * .12)
        ctx.fillStyle = colors[star.shade]!
        const r = star.size * Math.min(2.3, Math.sqrt(depth))
        ctx.fillRect(x, y, r, r)
        if (speed > .02 && star.size > 2) {
          ctx.strokeStyle = ctx.fillStyle
          ctx.lineWidth = r * .5
          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.lineTo(x * (1 + .16 * speed), y * (1 + .16 * speed))
          ctx.stroke()
        }
      }
    }
  }
  return { resize, draw }
}
