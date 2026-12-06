import { chromium, devices } from '@playwright/test'
import sharp from 'sharp'
const browser = await chromium.launch()
async function sheet(name, ctxOpts, ids, scale) {
  const ctx = await browser.newContext(ctxOpts)
  const page = await ctx.newPage()
  await page.goto('http://localhost:3300/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2500)
  const bufs = []
  for (const id of ids) {
    if (id !== 'top') await page.evaluate(id => document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' }), id)
    await page.waitForTimeout(900)
    bufs.push(await page.screenshot())
  }
  const metas = await Promise.all(bufs.map(b => sharp(b).metadata()))
  const w = Math.round(metas[0].width * scale), h = Math.round(metas[0].height * scale)
  const tiles = await Promise.all(bufs.map(b => sharp(b).resize(w, h).toBuffer()))
  const cols = Math.min(ids.length, name === 'mobile' ? 7 : 2)
  const rows = Math.ceil(ids.length / cols)
  await sharp({ create: { width: cols * (w + 8), height: rows * (h + 8), channels: 3, background: '#ff00ff' } })
    .composite(tiles.map((t, i) => ({ input: t, left: (i % cols) * (w + 8), top: Math.floor(i / cols) * (h + 8) }))).png().toFile(`/tmp/sheet-${name}.png`)
  await ctx.close()
}
await sheet('mobile', { ...devices['iPhone 13'] }, ['top', 'projets', 'architecture', 'memcard', 'mcp', 'technologies', 'contact'], 0.42)
await sheet('desktop', { viewport: { width: 1440, height: 900 } }, ['top', 'projets', 'architecture', 'memcard', 'mcp', 'technologies'], 0.5)
await browser.close()
