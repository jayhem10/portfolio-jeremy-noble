import { chromium, devices } from '@playwright/test'
const browser = await chromium.launch()
// 1. Scroll smoothness on throttled mobile
{
  const ctx = await browser.newContext({ ...devices['Pixel 7'] })
  const page = await ctx.newPage()
  const cdp = await ctx.newCDPSession(page)
  await page.goto('http://localhost:3300/', { waitUntil: 'networkidle' })
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  await page.evaluate(() => { window.__loaf = []; new PerformanceObserver(l => l.getEntries().forEach(e => window.__loaf.push([Math.round(e.startTime), Math.round(e.duration), (e.scripts||[]).map(s => (s.sourceFunctionName||'') + '@' + (s.sourceURL||'').slice(-14)).join(',')]))).observe({ type: 'long-animation-frame' }) })
  const sections = await page.evaluate(() => [...document.querySelectorAll('main > section, main > section > article')].map(s => [s.id || s.getAttribute('aria-labelledby'), Math.round(s.getBoundingClientRect().top + scrollY), Math.round(s.offsetHeight)]))
  console.log('sections', JSON.stringify(sections))
  const total = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < total; y += 120) { await page.mouse.wheel(0, 120); await page.waitForTimeout(16) }
  await page.waitForTimeout(500)
  const loaf = await page.evaluate(() => window.__loaf)
  const byY = loaf.sort((a,b)=>b[1]-a[1]).slice(0, 10)
  console.log('LoAF count >50ms:', loaf.length, 'worst:', JSON.stringify(byY))
  await ctx.close()
}
// 2. Responsive checks
for (const width of [320, 360, 390, 768, 1024, 1280, 1440, 1920, 2560]) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 768 ? 800 : 900 }, hasTouch: width < 1024, isMobile: width < 768 })
  const page = await ctx.newPage()
  await page.goto('http://localhost:3300/', { waitUntil: 'networkidle' })
  const r = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth
    const overflow = document.documentElement.scrollWidth - vw
    const offenders = []
    const small = []
    for (const el of document.querySelectorAll('main *, header *')) {
      const b = el.getBoundingClientRect(); const cs = getComputedStyle(el)
      if (cs.visibility === 'hidden' || cs.display === 'none' || !b.width) continue
      if ((el.matches('a, button, label, summary')) && (b.width < 24 || b.height < 24) && !el.closest('.sr-only') && cs.position !== 'absolute') small.push(el.tagName + ':' + (el.textContent||el.getAttribute('aria-label')||'').trim().slice(0,20) + ' ' + Math.round(b.width) + 'x' + Math.round(b.height))
      if (['P','H1','H2','H3','LI','A','BUTTON','SPAN'].includes(el.tagName) && el.scrollWidth > el.clientWidth + 2 && cs.overflowX === 'visible' && el.clientWidth > 0 && cs.display !== 'inline') offenders.push(el.tagName + ':' + el.textContent.trim().slice(0, 25))
    }
    return { overflow, offenders: [...new Set(offenders)].slice(0, 6), small: [...new Set(small)].slice(0, 6) }
  })
  console.log(width, JSON.stringify(r))
  await ctx.close()
}
await browser.close()
