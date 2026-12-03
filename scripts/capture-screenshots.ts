/**
 * Captures the README images from the production build: page sections,
 * interactive states and composed images (banner, mobile gallery, design system).
 *
 * Usage: npm run docs:screenshots   (builds, serves dist/ and writes to .github/assets)
 */
import type { Browser, Locator, Page } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { preview } from 'vite'
import { BRAND_FONT_FACES, ROOT, launchBrowser, logoMark, renderHtml, toDataUri } from './shared.ts'

const OUT_DIR = resolve(ROOT, '.github/assets')
const DESKTOP = { width: 1440, height: 900 }
const MOBILE = { width: 390, height: 844 }
/** Time for the hero entrance sequence (fiber drawing + strands + nodes). */
const INTRO_MS = 2800
const HIDE_FLOATING = 'a[href="#conteudo"], button[aria-label="Voltar ao topo"] { visibility: hidden !important; }'
/** Instant scrolling keeps captures deterministic (smooth scroll could still be running). */
const CAPTURE_STYLE = `html { scroll-behavior: auto !important; } ${HIDE_FLOATING}`
const HIDE_HEADER = `header { visibility: hidden !important; } ${HIDE_FLOATING}`
const VALID_CEP = '01310100'

const out = (name: string) => resolve(OUT_DIR, name)
const log = (name: string) => console.log(`✓ .github/assets/${name}`)

async function openPage(browser: Browser, baseUrl: string, viewport: typeof DESKTOP, deviceScaleFactor = 1) {
  const page = await browser.newPage({ viewport, deviceScaleFactor })
  await page.goto(baseUrl, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.addStyleTag({ content: CAPTURE_STYLE })
  return page
}

/**
 * Scrolls through the page at a human pace so every reveal-on-scroll element is
 * shown before capturing (much faster jumps can outrun IntersectionObserver).
 */
async function revealAll(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y <= height; y += 300) {
    await page.evaluate((top) => window.scrollTo(0, top), y)
    await page.waitForTimeout(150)
  }
  await page.waitForTimeout(1000)
}

/**
 * Full-page capture clipped to the element's absolute box. More predictable than
 * element screenshots, which can include stray viewport areas next to fixed layers.
 */
interface ShootOptions {
  /** Extra area around the element. */
  padding?: number
  /** Ends the capture at this element's bottom (plus `endPadding`) instead of the element's own bottom. */
  endAt?: Locator
  endPadding?: number
}

const absoluteBox = (locator: Locator) =>
  locator.evaluate((element) => {
    const rect = element.getBoundingClientRect()
    return { x: rect.left + window.scrollX, y: rect.top + window.scrollY, width: rect.width, height: rect.height }
  })

async function shootElement(locator: Locator, name: string, { padding = 0, endAt, endPadding = 0 }: ShootOptions = {}) {
  const page = locator.page()
  await locator.scrollIntoViewIfNeeded()
  await page.waitForTimeout(400)
  const box = await absoluteBox(locator)
  if (endAt) {
    const end = await absoluteBox(endAt)
    box.height = end.y + end.height + endPadding - box.y
  }
  const clip = { x: box.x - padding, y: box.y - padding, width: box.width + padding * 2, height: box.height + padding * 2 }
  await page.screenshot({ path: out(name), fullPage: true, clip, style: HIDE_HEADER, animations: 'disabled' })
  log(name)
}

async function submitCoverage(page: Page) {
  const section = page.locator('#cobertura')
  await page.getByLabel('CEP', { exact: true }).fill(VALID_CEP)
  await page.getByLabel('Número', { exact: true }).fill('120')
  await section.getByRole('button', { name: 'Consultar disponibilidade' }).click()
  await section.getByRole('heading', { name: /endereço atendido/i }).waitFor()
  await page.waitForTimeout(600)
}

async function captureDesktop(browser: Browser, baseUrl: string): Promise<Buffer> {
  const page = await openPage(browser, baseUrl, DESKTOP)
  await page.waitForTimeout(INTRO_MS)
  const fold = await page.screenshot() // only used inside the banner composition

  await revealAll(page)
  const sections: Array<[string, string]> = [
    ['#planos', 'section-plans.png'],
    ['#tecnologia', 'section-technology.png'],
    ['#depoimentos', 'section-testimonials.png'],
    ['#faq', 'section-faq.png'],
    ['section[aria-labelledby="cta-title"]', 'section-cta.png'],
  ]
  for (const [selector, name] of sections) await shootElement(page.locator(selector), name)

  // Benefits: the bento (heading to grid, keeping the section's own spacing) and the apps showcase.
  const benefits = page.locator('#beneficios')
  await shootElement(benefits, 'section-benefits.png', { endAt: benefits.locator('ul').first(), endPadding: 18 })
  await shootElement(page.locator('article[aria-labelledby="streaming-title"]'), 'section-streaming.png', { padding: 18 })

  // Plan summary dialog, cropped around the dialog with some backdrop.
  await page.locator('#planos').getByRole('button', { name: 'Escolher Pro', exact: true }).click()
  const dialog = page.getByRole('dialog')
  await dialog.waitFor()
  await page.waitForTimeout(700)
  const box = await dialog.boundingBox()
  if (!box) throw new Error('Diálogo do plano não encontrado.')
  await page.screenshot({
    path: out('state-plan-modal.png'),
    clip: { x: box.x - 90, y: box.y - 50, width: box.width + 180, height: box.height + 100 },
  })
  log('state-plan-modal.png')

  // The dialog hands the visitor over to the coverage form.
  await dialog.getByRole('button', { name: 'Verificar cobertura' }).click()
  await page.waitForTimeout(1200)
  const coverage = page.locator('#cobertura')
  const coverageCard = coverage.locator('.rounded-panel')

  await coverage.getByRole('button', { name: 'Consultar disponibilidade' }).click()
  await page.waitForTimeout(400)
  await shootElement(coverageCard, 'state-coverage-validation.png', { padding: 40 })

  await submitCoverage(page)
  await shootElement(coverage, 'section-coverage.png')

  await page.close()
  return fold
}

async function captureMobile(browser: Browser, baseUrl: string) {
  const page = await openPage(browser, baseUrl, MOBILE, 2)
  await page.waitForTimeout(INTRO_MS)
  const hero = await page.screenshot()

  await page.getByRole('button', { name: 'Abrir menu' }).click()
  await page.waitForTimeout(800)
  const menu = await page.screenshot()
  await page.keyboard.press('Escape')
  // Closing restores focus to the toggle; drop it so the ring does not show in later shots.
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  await page.waitForTimeout(400)

  await revealAll(page)
  await page.locator('#planos article').nth(1).evaluate((card) => card.scrollIntoView({ block: 'center' }))
  await page.waitForTimeout(900)
  const plans = await page.screenshot()

  // Apps showcase: title, orbit and plan selector in one screen (below the fixed header).
  await page.evaluate(() => {
    const title = document.getElementById('streaming-title')
    if (title) window.scrollTo(0, title.getBoundingClientRect().top + window.scrollY - 96)
  })
  await page.waitForTimeout(1400)
  const apps = await page.screenshot()

  await submitCoverage(page)
  await page.locator('#cobertura .rounded-panel').evaluate((card) => card.scrollIntoView({ block: 'center' }))
  await page.waitForTimeout(700)
  const coverage = await page.screenshot()

  await page.close()
  return { hero, menu, plans, apps, coverage }
}

const BASE_STYLE = `
  ${BRAND_FONT_FACES}
  * { margin: 0; box-sizing: border-box; }
  body { overflow: hidden; position: relative; font-family: 'Manrope'; color: #fff; }
  .grid { position: absolute; inset: 0; background-image: linear-gradient(to right, rgba(255,255,255,.045) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,.045) 1px, transparent 1px); background-size: 64px 64px; }
  .phone { padding: 9px; border-radius: 46px; background: #04060c; border: 1px solid rgba(255,255,255,.18);
    box-shadow: 0 50px 90px -30px rgba(0,0,0,.75), inset 0 0 0 2px rgba(255,255,255,.04); }
  .phone img { display: block; width: 100%; border-radius: 38px; }
`

function bannerHtml(desktop: Buffer, mobile: Buffer): string {
  const chips = ['React 19', 'TypeScript', 'Tailwind CSS 4', 'Motion', 'Playwright']
  return `<!doctype html><html><head><style>
    ${BASE_STYLE}
    body { width: 1600px; height: 900px;
      background: radial-gradient(55% 75% at 76% 42%, #0131CD 0%, rgba(1,49,205,0) 70%),
                  radial-gradient(40% 55% at 0% 100%, rgba(1,49,205,.5) 0%, rgba(1,49,205,0) 70%), #061A57; }
    .grid { mask-image: radial-gradient(75% 70% at 60% 45%, #000 15%, transparent 80%); }
    .copy { position: absolute; left: 96px; top: 0; bottom: 0; width: 470px; display: flex; flex-direction: column; justify-content: center; }
    .brand { display: flex; align-items: center; gap: 14px; font-family: 'Sora'; }
    .brand b { font-size: 24px; letter-spacing: .08em; font-weight: 700; }
    .brand span { font-size: 13px; letter-spacing: .3em; color: rgba(255,255,255,.6); font-weight: 500; }
    h1 { font-family: 'Sora'; font-size: 50px; line-height: 1.04; letter-spacing: -.045em; font-weight: 700; margin-top: 40px; }
    h1 em { font-style: normal; color: #B9FC01; }
    p { margin-top: 22px; font-size: 19px; line-height: 1.55; color: rgba(255,255,255,.75); max-width: 420px; }
    .chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 34px; }
    .chip { padding: 8px 14px; border: 1px solid rgba(255,255,255,.18); border-radius: 999px; font-size: 14px; font-weight: 600;
      color: rgba(255,255,255,.9); background: rgba(255,255,255,.06); }
    .browser { position: absolute; left: 640px; top: 150px; width: 880px; border-radius: 16px; overflow: hidden; background: #0A1033;
      border: 1px solid rgba(255,255,255,.14); box-shadow: 0 60px 120px -40px rgba(0,0,0,.75); }
    .bar { height: 40px; display: flex; align-items: center; gap: 8px; padding: 0 16px; border-bottom: 1px solid rgba(255,255,255,.08); }
    .dot { width: 11px; height: 11px; border-radius: 50%; background: rgba(255,255,255,.2); }
    .url { margin-left: 16px; width: 360px; height: 24px; border-radius: 999px; background: rgba(255,255,255,.07); font-size: 12px;
      color: rgba(255,255,255,.55); display: flex; align-items: center; padding: 0 12px; }
    .browser img { display: block; width: 100%; }
    .phone { position: absolute; left: 572px; top: 330px; width: 236px; }
  </style></head><body>
    <div class="grid"></div>
    <div class="copy">
      <div class="brand">${logoMark(40)}<b>VELTRIX</b><span>FIBRA</span></div>
      <h1>Uma conexão.<br/><em>Infinitas possibilidades.</em></h1>
      <p>Landing page premium para um provedor de internet por fibra óptica, com motion design, acessibilidade e testes automatizados.</p>
      <div class="chips">${chips.map((chip) => `<span class="chip">${chip}</span>`).join('')}</div>
    </div>
    <div class="browser">
      <div class="bar"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="url">veltrix-fibra</span></div>
      <img src="${toDataUri(desktop)}" alt="" />
    </div>
    <div class="phone"><img src="${toDataUri(mobile)}" alt="" /></div>
  </body></html>`
}

function mobileGalleryHtml(shots: Awaited<ReturnType<typeof captureMobile>>): string {
  const items = [
    { image: shots.hero, title: 'Hero', caption: 'Primeira dobra no celular' },
    { image: shots.menu, title: 'Menu', caption: 'Navegação em tela cheia' },
    { image: shots.plans, title: 'Planos', caption: 'Cards empilhados' },
    { image: shots.apps, title: 'Apps', caption: 'Simulador por plano' },
    { image: shots.coverage, title: 'Cobertura', caption: 'Resultado simulado' },
  ]
  return `<!doctype html><html><head><style>
    ${BASE_STYLE}
    body { width: 1600px; height: 900px; display: flex; align-items: center; justify-content: center; gap: 40px;
      background: radial-gradient(70% 80% at 50% 0%, #0131CD 0%, rgba(1,49,205,0) 65%), #061A57; }
    .grid { mask-image: linear-gradient(to bottom, #000, transparent 85%); }
    .item { position: relative; display: flex; flex-direction: column; align-items: center; }
    .phone { width: 262px; }
    .title { margin-top: 26px; font-family: 'Sora'; font-size: 20px; font-weight: 600; }
    .caption { margin-top: 6px; font-size: 15px; color: rgba(255,255,255,.6); }
  </style></head><body>
    <div class="grid"></div>
    ${items
      .map(
        (item) => `<div class="item">
          <div class="phone"><img src="${toDataUri(item.image)}" alt="" /></div>
          <div class="title">${item.title}</div><div class="caption">${item.caption}</div>
        </div>`,
      )
      .join('')}
  </body></html>`
}

function designSystemHtml(): string {
  const colors = [
    { name: 'Azul principal', hex: '#0131CD', role: 'Cor dominante' },
    { name: 'Azul secundário', hex: '#082B9E', role: 'Profundidade' },
    { name: 'Azul profundo', hex: '#061A57', role: 'Seções escuras' },
    { name: 'Verde-limão', hex: '#B9FC01', role: 'CTAs e luz' },
    { name: 'Branco', hex: '#FFFFFF', role: 'Legibilidade' },
    { name: 'Preto profundo', hex: '#080B13', role: 'Base escura' },
    { name: 'Cinza', hex: '#A5AEC2', role: 'Texto secundário' },
    { name: 'Superfície', hex: '#121827', role: 'Cards escuros' },
  ]
  return `<!doctype html><html><head><style>
    ${BASE_STYLE}
    body { width: 1600px; height: 560px; background: #080B13; padding: 64px 72px; }
    .label { font-size: 14px; font-weight: 600; color: rgba(255,255,255,.5); }
    .row { display: grid; grid-template-columns: repeat(8, 1fr); gap: 18px; margin-top: 20px; }
    .swatch { height: 140px; border-radius: 18px; border: 1px solid rgba(255,255,255,.14); }
    .name { font-family: 'Sora'; font-weight: 600; font-size: 16px; margin-top: 16px; }
    .hex { font-size: 14px; color: rgba(255,255,255,.65); margin-top: 4px; letter-spacing: .02em; }
    .role { font-size: 13px; color: rgba(255,255,255,.45); margin-top: 4px; }
    .type { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-top: 44px; }
    .specimen { display: flex; align-items: center; gap: 28px; padding: 26px 30px; border-radius: 22px; background: #121827;
      border: 1px solid rgba(255,255,255,.08); }
    .aa { font-size: 76px; line-height: 1; letter-spacing: -.04em; }
    .specimen b { display: block; font-size: 20px; }
    .specimen span { display: block; margin-top: 6px; font-size: 15px; color: rgba(255,255,255,.6); }
  </style></head><body>
    <div class="label">Paleta</div>
    <div class="row">${colors
      .map(
        (color) => `<div><div class="swatch" style="background:${color.hex}"></div>
        <div class="name">${color.name}</div><div class="hex">${color.hex}</div><div class="role">${color.role}</div></div>`,
      )
      .join('')}</div>
    <div class="type">
      <div class="specimen"><div class="aa" style="font-family:'Sora';font-weight:700">Aa</div>
        <div><b style="font-family:'Sora'">Sora</b><span>Títulos e números. Geométrica, larga, tracking negativo.</span></div></div>
      <div class="specimen"><div class="aa" style="font-family:'Manrope';font-weight:600">Aa</div>
        <div><b style="font-family:'Manrope'">Manrope</b><span>Texto e interface. Legível em qualquer tamanho.</span></div></div>
    </div>
  </body></html>`
}

mkdirSync(OUT_DIR, { recursive: true })
const server = await preview({ root: ROOT, logLevel: 'warn', preview: { port: 4180, open: false } })
const baseUrl = server.resolvedUrls?.local[0]
if (!baseUrl) throw new Error('Não foi possível iniciar o servidor de preview.')

const browser = await launchBrowser()
try {
  const desktopFold = await captureDesktop(browser, baseUrl)
  const mobile = await captureMobile(browser, baseUrl)
  await renderHtml(browser, bannerHtml(desktopFold, mobile.hero), { width: 1600, height: 900, path: out('banner.png') })
  await renderHtml(browser, mobileGalleryHtml(mobile), { width: 1600, height: 900, path: out('mobile.png') })
  await renderHtml(browser, designSystemHtml(), { width: 1600, height: 560, path: out('design-system.png') })
} finally {
  await browser.close()
  await server.close()
}
