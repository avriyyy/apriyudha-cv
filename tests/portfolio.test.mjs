import assert from 'node:assert/strict'
import { test, after, before } from 'node:test'
import { chromium } from 'playwright'
import { existsSync } from 'node:fs'

const site = process.env.SITE ?? 'https://apriyudha.cv/'
const errors = []
let browser
before(async () => {
  browser = await chromium.launch()
})
after(async () => {
  await browser.close()
  assert.deepEqual(errors, [])
})

async function open(width, height, options = {}) {
  const page = await browser.newPage({ viewport: { width, height }, ...options })
  page.setDefaultTimeout(process.env.SITE ? 30000 : 7000)
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push([r.status(), r.url(), r.headers()['cf-ray']])
  })
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 200))
  })
  if (!process.env.SITE) {
    await page.route(site + '**', (route) => {
      const path = new URL(route.request().url()).pathname
      const file = 'dist/client' + (path === '/' ? '/index.html' : path)
      if (!existsSync(file)) throw new Error('Missing ' + file)
      return route.fulfill({ path: file })
    })
  }
  const response = await page.goto(site)
  assert.equal(response.status(), 200)
  await page.waitForSelector('.awaiting', { state: 'attached' })
  await page.evaluate(() => document.fonts.ready)
  return page
}

for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
  test('Tata letak ' + width, async () => {
    const page = await open(width, width < 600 ? 844 : 900)
    const metrics = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      actions: document.querySelector('.hero-actions').scrollWidth,
      room: document.querySelector('.hello').clientWidth,
      name: document.querySelector('.name').getBoundingClientRect().right,
      desk: document.querySelector('.scene').getBoundingClientRect().left,
      intro: document.querySelector('.hello').getBoundingClientRect().bottom,
      cat: document.querySelector('.scene').getBoundingClientRect().top,
      bio: document.querySelector('.hello p').innerText,
      skills: document.querySelector('.groups').innerText,
      body: document.body.innerText,
    }))
    assert.equal(metrics.width, width)
    assert.ok(metrics.actions <= metrics.room + 2, JSON.stringify({ ...metrics, body: '' }))
    assert.ok(width < 761 ? metrics.intro < metrics.cat : metrics.name < metrics.desk)
    assert.doesNotMatch(metrics.body, /\bNIM\b|SRT|Musevibe|proyek|projects|pengalaman|—/i)
    assert.match(metrics.body, /SMAN 1 Ciwaringin, Cirebon/)
    assert.match(metrics.body, /2021–2024/)
    assert.match(metrics.body, /IPK 3,73/)
    assert.doesNotMatch(metrics.body, /robotika/i)
    assert.match(metrics.bio, /infrastruktur cloud dan DevOps/)
    assert.doesNotMatch(metrics.skills, /AWS|DNS di Cloudflare|Antarmuka|Server dan API/i)
    assert.match(metrics.skills, /Linux · Docker · Git · Cloudflare/)
    assert.match(metrics.skills, /Dasar cloud compute & cyber security/)
    assert.match(metrics.skills, /Pengembangan web\s+React · Next\.js · SvelteKit\s+Laravel · Fiber · REST API/)
    assert.match(metrics.skills, /Arduino · ESP32 · MQTT/)
    await page.close()
  })
}

test('Interaksi desktop, tema, menu, sertifikat dan kontak', async () => {
  const page = await open(1366, 768, { permissions: ['clipboard-read', 'clipboard-write'] })
  const locator = (selector) => page.locator(selector)
  await locator('.scene').click()
  assert.equal(await locator('.scene').getAttribute('aria-pressed'), 'true')
  await locator('.scene').press('Enter')
  assert.equal(await locator('.scene').getAttribute('aria-pressed'), 'false')
  await locator('.theme').click()
  await page.reload()
  await page.waitForSelector('.theme[aria-label*="terang"]')
  assert.equal(await locator('html').getAttribute('data-tema'), 'gelap')
  await locator('.theme').click()
  await locator('.action').click()
  await page.waitForSelector('.walker.entered')
  const walkerStyle = await locator('.walker').evaluate((el) => ({
    background: getComputedStyle(el).backgroundColor,
    before: getComputedStyle(el, '::before').content,
    after: getComputedStyle(el, '::after').content,
  }))
  assert.deepEqual(walkerStyle, { background: 'rgba(0, 0, 0, 0)', before: 'none', after: 'none' })
  await page.waitForSelector('[href="#tentang"][aria-current]')
  const x1 = (await locator('.walker').boundingBox()).x
  await locator('nav a[href="#sertifikasi"]').click()
  await page.waitForSelector('[href="#sertifikasi"][aria-current]')
  await page.waitForTimeout(650)
  assert.ok((await locator('.walker').boundingBox()).x > x1)
  for (const [label, count] of [
    ['IBM', 1],
    ['AWS', 5],
    ['Semua', 6],
  ]) {
    await page.getByRole('button', { name: label, exact: true }).click()
    assert.equal(await locator('.certificates li').count(), count)
    const badges = await locator('.certificates a').evaluateAll((links) =>
      links.map((link) => ({ href: link.href, target: link.target })),
    )
    assert.equal(new Set(badges.map((badge) => badge.href)).size, count)
    for (const badge of badges) {
      assert.match(badge.href, /^https:\/\/www\.credly\.com\/badges\/[a-f0-9-]{36}$/)
      assert.equal(badge.target, '_blank')
    }
  }
  await locator('nav a[href="#kontak"]').click()
  await page.waitForSelector('[href="#kontak"][aria-current]')
  await locator('.mail button').click()
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'apriyudha307@gmail.com')
  assert.equal(await locator('.mail a').getAttribute('href'), 'mailto:apriyudha307@gmail.com')
  for (const container of ['.socials', '.addresses']) {
    const urls = await locator(container + ' a').evaluateAll((links) => links.map((link) => link.href))
    assert.deepEqual(urls, [
      'https://github.com/avriyyy',
      'https://www.linkedin.com/in/apriyudha/',
      'https://www.instagram.com/apriyudha_/',
    ])
  }
  await locator('footer [href="#beranda"]').click()
  await page.waitForFunction(() => window.scrollY === 0)
  await locator('.scroll-note').click()
  await page.waitForSelector('[href="#tentang"][aria-current]')
  await locator('.brand').click()
  await page.waitForFunction(() => window.scrollY === 0)
  await page.close()
})

test('Kucing di HP menyingkir saat menutupi teks dan kembali saat digulir', async () => {
  const page = await open(390, 844, { hasTouch: true })
  const walker = page.locator('.walker.entered')
  await page.locator('.groups dt').last().evaluate((heading) => {
    const top = heading.getBoundingClientRect().top - innerHeight + 20
    window.scrollBy({ top, behavior: 'instant' })
  })
  await walker.waitFor()
  await walker.waitFor({ state: 'detached' })
  await page.evaluate(() => window.scrollBy({ top: -100, behavior: 'instant' }))
  await page.locator('.walker.entered.back').waitFor()
  await page.close()
})

test('Menu HP, keyboard, tema sistem dan pengurangan gerak', async () => {
  const page = await open(390, 844, { reducedMotion: 'reduce', colorScheme: 'dark', hasTouch: true })
  const button = page.locator('.hamburger')
  assert.equal(await page.locator('html').getAttribute('data-tema'), 'gelap')
  await button.tap()
  await page.keyboard.press('Escape')
  assert.equal(await button.getAttribute('aria-expanded'), 'false')
  for (const id of ['tentang', 'keahlian', 'sertifikasi', 'kontak', 'beranda']) {
    await button.tap()
    await page.locator('nav a[href="#' + id + '"]').tap()
    await page.waitForSelector('[aria-current][href="#' + id + '"]', { state: 'attached' })
    assert.equal(await button.getAttribute('aria-expanded'), 'false')
  }
  assert.equal(await page.locator('.walker').isVisible(), false)
  await page.close()
})
