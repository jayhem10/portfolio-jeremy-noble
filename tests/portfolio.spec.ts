import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.describe('home page (fr)', () => {
  test('shows the accented name, role and metadata', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle('Jérémy Noble | Développeur full stack senior')
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Jérémy Noble')
    await expect(page.getByText('Développeur full stack senior', { exact: true })).toBeVisible()
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
    await expect(page.getByRole('link', { name: 'Jérémy Noble, accueil' })).toBeVisible()
  })

  test('navigation anchors reach their sections from the side menu', async ({ page }) => {
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Navigation principale' })
    for (const [label, id, heading] of [
      ['Projets', 'projets', 'Ce que je développe'],
      ['MCP', 'mcp', 'Serveur MCP'],
      ['Architecture', 'architecture', 'De l’idée à la prod.'],
      ['Parcours', 'parcours', 'Parcours'],
      ['Technologies', 'technologies', 'Technologies'],
      ['Contact', 'contact', 'On en parle\u202f?'],
    ] as const) {
      if (await nav.locator('summary').isVisible()) await nav.locator('summary').click()
      await nav.getByRole('link', { name: label, exact: true }).click()
      await expect(page).toHaveURL(new RegExp(`#${id}$`))
      const title = page.getByRole('heading', { level: 2, name: heading })
      await expect(title).toBeInViewport()
      const headerBottom = await page.locator('header').evaluate((el) => el.getBoundingClientRect().bottom)
      await expect.poll(async () => (await title.boundingBox())?.y ?? -1).toBeGreaterThanOrEqual(headerBottom - 1)
    }
  })

  test('the hero links to work and has a fallback for 3D', async ({ page }) => {
    await page.goto('/')
    const hero = page.locator('section[aria-labelledby="hero-title"]')
    await expect(hero.getByRole('link', { name: 'Voir mes projets' })).toHaveAttribute('href', '#projets')
    await expect(hero.locator('img')).toHaveJSProperty('complete', true)
    await expect(hero.locator('video, button, input')).toHaveCount(0)
  })

  test('personal projects link to MemCard and explain HomeHub devices', async ({ page }) => {
    await page.goto('/#memcard')
    await expect(page.locator('#perso article')).toHaveCount(2)
    await expect(page.getByRole('link', { name: /Visiter MemCard/ })).toHaveAttribute('href', 'https://www.memcard.fr/fr')
    await page.getByRole('button', { name: 'Voir la démo · MemCard' }).click()
    await expect(page.locator('#memcard')).toContainText('choisissez sa console')
    await page.getByRole('button', { name: 'Valeur', exact: true }).click()
    await expect(page.locator('#memcard')).toContainText('prix du marché')
    await page.getByRole('button', { name: 'Amis', exact: true }).click()
    await expect(page.locator('#memcard')).toContainText('un code')
    await page.getByRole('button', { name: /Fermer la démo/ }).click()
    await page.goto('/#homehub')
    await page.getByRole('button', { name: 'Capteurs' }).click()
    await expect(page.locator('#homehub')).toContainText('humidité')
    await page.getByRole('button', { name: 'Aspirateur' }).click()
    await expect(page.locator('#homehub')).toContainText('Prototype en cours')
  })

  test('the process index scrolls to the relevant step', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Phones read the steps in order without the index.')
    await page.goto('/#architecture')
    const index = page.getByRole('navigation', { name: 'Étapes de développement' })
    await expect(index.getByRole('link')).toHaveCount(6)
    for (const id of ['tests', 'production', 'tests', 'technical-choices']) {
      const link = index.locator(`a[href="#${id}"]`)
      await link.click()
      await expect(page.locator(`#${id} h3`)).toBeInViewport({ ratio: 1 })
      await expect(link).toHaveAttribute('aria-current', 'step')
    }
    await expect(index.getByRole('link', { name: '05 Tests et validation' })).toHaveAttribute('href', '#tests')
    await expect(page.locator('#projets')).toContainText('CSV')
    await expect(page.locator('#projets')).toContainText('XLSX')
  })

  test('mobile process and technology headings remain compact and readable', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'These layouts are specific to phones.')
    await page.setViewportSize({ width: 390, height: 844 })
    for (const path of ['/', '/en']) {
      await page.goto(path)
      const process = page.locator('#architecture')
      const title = await process.locator('h2').boundingBox()
      const firstStep = await process.locator('li span').first().boundingBox()
      expect(title).not.toBeNull()
      expect(firstStep).not.toBeNull()
      expect(firstStep!.y - (title!.y + title!.height)).toBeLessThan(125)
      const sizes = await page.evaluate(() => ({
        technology: parseFloat(getComputedStyle(document.querySelector('#tech-title')!).fontSize),
        projects: parseFloat(getComputedStyle(document.querySelector('main section h2')!).fontSize),
      }))
      expect(sizes.technology).toBeGreaterThanOrEqual(sizes.projects)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
    }
  })

  test('MCP topics are independent and keyboard accessible', async ({ page }) => {
    await page.goto('/#mcp')
    const group = page.getByRole('group', { name: 'Choisissez un thème à explorer' })
    await expect(group.getByRole('radio')).toHaveCount(5)
    await group.locator('label').filter({ hasText: 'Tests' }).click()
    await expect(group.getByText(/Comment vérifier/)).toBeVisible()
    await group.locator('label').filter({ hasText: 'Accès' }).click()
    await expect(group.getByText(/Qui peut/)).toBeVisible()
    await group.getByRole('radio', { name: 'Accès' }).press('ArrowRight')
    await expect(group.getByText(/Où vivent/)).toBeVisible()
  })

  test('contact links point to LinkedIn then GitHub', async ({ page, browserName }) => {
    await page.goto('/')
    const contact = page.locator('#contact')
    const links = contact.getByRole('link')
    await expect(links.nth(0)).toHaveAccessibleName(/Contacter Jérémy sur LinkedIn/)
    await expect(links.nth(0)).toHaveAttribute('href', 'https://www.linkedin.com/in/jeremynobledev/')
    await expect(links.nth(1)).toHaveAccessibleName(/Voir mon GitHub/)
    await expect(links.nth(1)).toHaveAttribute('href', 'https://github.com/jayhem10')
    // Safari only moves focus between links with Option + Tab.
    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab')
    await expect(page.getByRole('link', { name: 'Aller au contenu' })).toBeFocused()
  })

  test('reduced motion preserves the artwork and disables parallax', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.locator('canvas[data-ready]')).toHaveCount(0)
    await expect(page.locator('section[aria-labelledby="hero-title"] img')).toHaveCSS('opacity', '1')
    await expect(page.locator('#projets figure').first()).toHaveCSS('transform', 'none')
    await expect(page.locator('#projets video')).toHaveCount(0)
    await expect(page.locator('#architecture canvas')).toBeAttached()
    await expect(page.locator('html')).toHaveCSS('scroll-snap-type', 'none')
  })

  test('each project has a selectable visual and technologies', async ({ page }) => {
    await page.goto('/')
    const projects = page.locator('#projets article')
    await expect(projects).toHaveCount(6)
    for (const project of await projects.all()) {
      await project.locator('label').click()
      await expect(project.getByRole('radio')).toBeChecked()
      await expect(project.getByRole('img')).toBeVisible()
      await expect(project.getByRole('list', { name: 'Technologies' })).toBeVisible()
    }
  })

  test('has no detectable accessibility violations', async ({ page }) => {
    await page.goto('/')
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
    expect(results.violations).toEqual([])
  })
})

test.describe('english version', () => {
  test('is translated and links back to French', async ({ page }) => {
    await page.goto('/en')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page).toHaveTitle('Jérémy Noble | Senior full stack developer')
    await expect(page.getByRole('heading', { level: 2, name: 'What I build' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'See my projects' })).toHaveAttribute('href', '#work')
    await expect(page.locator('#personal h2')).toHaveText('Side projects')
    await expect(page.locator('#architecture h3')).toHaveCount(6)
    await page.locator('summary').click()
    await expect(page.getByRole('link', { name: /Version française/ })).toHaveAttribute('href', '/')
    await expect(page.locator('link[rel="alternate"][hreflang="fr"]')).toHaveCount(1)
  })

  test('has no detectable accessibility violations', async ({ page }) => {
    await page.goto('/en')
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
    expect(results.violations).toEqual([])
  })
})

test.describe('robustness', () => {
  test('unknown paths answer 404', async ({ page }) => {
    for (const path of ['/page-inconnue', '/en/unknown']) {
      const response = await page.goto(path)
      expect(response?.status()).toBe(404)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cette page est introuvable.')
      await expect(page.getByRole('link', { name: /Revenir à l’accueil/ })).toHaveAttribute('href', '/')
    }
  })

  test('/fr redirects to the unprefixed French page', async ({ page }) => {
    await page.goto('/fr')
    await expect(page).toHaveURL(/\/$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  })

  test('no horizontal overflow at 320 px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 })
    await page.goto('/')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false })

    test('the name, projects, career and links are readable', async ({ page }) => {
      await page.goto('/')
      await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Jérémy Noble')
      for (const title of ['Marketplace B2B', 'Back-office et synchronisation', 'Assistants IA', 'Automatisation']) {
        await expect(page.getByRole('heading', { level: 3, name: title })).toHaveCount(1)
      }
      await expect(page.locator('#projets')).toContainText('accords commerciaux')
      await page.locator('#mcp label').filter({ hasText: 'Réponses' }).click()
      await expect(page.locator('#mcp').getByText(/Que reçoit/)).toBeVisible()
      await expect(page.locator('#perso article')).toHaveCount(2)
      await expect(page.locator('#architecture h3')).toHaveCount(6)
      await expect(page.locator('#contact').getByRole('link', { name: /LinkedIn/ })).toBeAttached()
    })
  })
})

test('technology selection explains the skill and external links open separately', async ({ page }) => {
  await page.goto('/#technologies')
  const tech = page.locator('#technologies')
  await tech.getByRole('button', { name: 'Neon', exact: true }).click()
  await expect(tech.locator('[aria-live]')).toContainText('PostgreSQL')
  await expect(tech.locator('h2')).toBeInViewport({ ratio: 1 })
  await tech.getByRole('button', { name: 'Stripe', exact: true }).click()
  await expect(tech.locator('[aria-live]')).toContainText('paiement en ligne')
  await expect(page.locator('a[href^="https://"]:not([target="_blank"])')).toHaveCount(0)
  await expect(page.locator('a[href^="#"][target="_blank"]')).toHaveCount(0)
})


test('contact skips intermediate sections and preserves keyboard focus', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Me contacter', exact: true }).click()
  await expect(page).toHaveURL(/#contact$/)
  await expect(page.locator('#contact')).toBeFocused()
  await expect(page.locator('#contact-title')).toBeInViewport()
  await expect(page.locator('body > canvas')).toBeHidden()
})

test('project scenes format prices and distances for the page language', async ({ page }) => {
  for (const [path, section, price, distance] of [
    ['/', '#projets', '12,40\u00a0€', '1,2\u00a0km'],
    ['/en', '#work', '€12.40', '1.2 km'],
  ] as const) {
    await page.goto(path)
    const figures = page.locator(`${section} figure`)
    await expect(figures.first()).toContainText(price)
    await expect(figures.nth(4)).toContainText(distance)
  }
})

test('the current employer appears in both career timelines', async ({ page }) => {
  for (const path of ['/#parcours', '/en#career']) {
    await page.goto(path)
    await expect(page.getByRole('button', { name: /2024.*Qantis/ })).toBeVisible()
  }
})

test('AI work leads to the MCP explanation and security is visible in design', async ({ page }) => {
  await page.goto('/#projets')
  await page.locator('#projets label').filter({ hasText: 'Assistants IA' }).click()
  await expect(page.locator('#ai-assistant-summary')).toContainText('ne peut rien modifier')
  await page.getByRole('link', { name: 'Explorer le serveur MCP' }).click()
  await expect(page.locator('#mcp')).toBeFocused()
  await expect(page.locator('#mcp-title')).toBeInViewport()
  await expect(page.locator('#technical-choices')).toContainText('Architecture et sécurité')
  await expect(page.locator('#technical-choices')).toContainText('Quelle place pour l’IA')
})
