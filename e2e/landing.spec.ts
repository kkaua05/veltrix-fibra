import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const VIEWPORT_WIDTHS = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]

function collectErrors(page: Page): string[] {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  return errors
}

/**
 * Scrolls through the page at a human pace so every reveal-on-scroll element
 * becomes visible. Much faster synthetic jumps can outrun IntersectionObserver.
 */
async function revealAll(page: Page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y <= height; y += 300) {
    await page.evaluate((top) => window.scrollTo(0, top), y)
    await page.waitForTimeout(120)
  }
  await page.waitForTimeout(1200)
}

/**
 * Rendered HTML elements still hidden by an entrance animation. Decorative SVG and
 * elements not in the layout (e.g. `hidden lg:block` on mobile) are ignored.
 */
function countHiddenRevealContent(page: Page): Promise<number> {
  return page.evaluate(
    () =>
      Array.from(document.querySelectorAll<HTMLElement>('main [style*="opacity"]')).filter(
        (element) =>
          !element.closest('svg') &&
          element.getClientRects().length > 0 &&
          getComputedStyle(element).opacity === '0',
      ).length,
  )
}

type LoadingWatchWindow = Window & { __sawLoading?: boolean }

/**
 * Records whether the disabled "Consultando…" button ever appears. Polling for it
 * directly would be racy: on a slow runner the 1.4 s simulation can finish first.
 */
async function watchLoadingState(page: Page): Promise<() => Promise<boolean>> {
  await page.evaluate(() => {
    const win = window as LoadingWatchWindow
    const section = document.getElementById('cobertura')
    if (!section) throw new Error('#cobertura não encontrada')
    win.__sawLoading = false
    new MutationObserver(() => {
      const button = section.querySelector<HTMLButtonElement>('button[type="submit"]')
      if (button?.disabled && button.textContent?.includes('Consultando disponibilidade')) win.__sawLoading = true
    }).observe(section, { subtree: true, childList: true, characterData: true, attributes: true })
  })
  return () => page.evaluate(() => Boolean((window as LoadingWatchWindow).__sawLoading))
}

test.describe('Carregamento e SEO', () => {
  test('carrega sem erros de console e com metadados', async ({ page }) => {
    const errors = collectErrors(page)
    await page.goto('/')
    await expect(page).toHaveTitle(/VELTRIX FIBRA/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /fibra óptica/)
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', '/og-image.png')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Seu mundo merece uma conexão sem limites.')
    await expect(page.locator('h1')).toHaveCount(1)
    await page.waitForLoadState('networkidle')
    expect(errors).toEqual([])
  })

  test('favicon, imagem OG e ícone respondem', async ({ request }) => {
    for (const path of ['/favicon.svg', '/og-image.png', '/apple-touch-icon.png']) {
      const response = await request.get(path)
      expect(response.status(), path).toBe(200)
    }
  })

  test('links internos apontam para âncoras existentes e o único externo abre com segurança', async ({ page }) => {
    await page.goto('/')
    const links = await page.locator('a[href]').evaluateAll((elements) =>
      elements.map((link) => ({
        href: link.getAttribute('href') ?? '',
        target: link.getAttribute('target'),
        rel: link.getAttribute('rel') ?? '',
      })),
    )
    const internal = links.filter((link) => link.href.startsWith('#'))
    const external = links.filter((link) => !link.href.startsWith('#'))
    expect(internal.length).toBeGreaterThan(10)
    for (const { href } of internal) {
      expect(href).toMatch(/^#[a-z-]+$/)
      await expect(page.locator(href), href).toHaveCount(1)
    }
    // The studio credit is the only way out of the page, and it never exposes window.opener.
    expect(external).toEqual([
      { href: 'https://www.instagram.com/zynk.solutions/', target: '_blank', rel: 'noopener noreferrer' },
    ])
  })

  test('todas as imagens carregam, inclusive as lazy', async ({ page }) => {
    await page.goto('/')
    const images = page.locator('img')
    const count = await images.count()
    expect(count).toBeGreaterThanOrEqual(8)
    for (let index = 0; index < count; index++) {
      const image = images.nth(index)
      // Lazy images only start loading near the viewport.
      await image.scrollIntoViewIfNeeded()
      await expect
        .poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0), {
          message: `imagem ${await image.getAttribute('alt')} deve carregar`,
        })
        .toBe(true)
    }
  })
})

test.describe('Acessibilidade', () => {
  test('sem violações graves ou críticas (axe, WCAG 2.1 AA)', async ({ page }) => {
    // Scrolls the whole page and audits every node: slower than the other tests.
    test.slow()
    await page.goto('/')
    await revealAll(page)
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    const serious = results.violations
      .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
      .map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(' ')).join(' | ')}`)
    expect(serious).toEqual([])
  })

  test('link "Pular para o conteúdo" é o primeiro item focável', async ({ page, isMobile }) => {
    test.skip(isMobile, 'teclado físico')
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: 'Pular para o conteúdo' })
    await expect(skip).toBeFocused()
    await expect(skip).toBeInViewport()
  })

  test('todo conteúdo com animação de entrada fica visível ao rolar a página', async ({ page }) => {
    test.slow()
    await page.goto('/')
    await revealAll(page)
    expect(await countHiddenRevealContent(page)).toBe(0)
  })

  test('saltar direto ao fim da página não deixa conteúdo escondido para trás', async ({ page }) => {
    await page.goto('/')
    await page.waitForLoadState('networkidle')
    // One instant jump (like the End key, a fast fling or reloading mid-page): the
    // sections skipped over never cross the viewport, yet must still be revealed.
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }))
    await expect.poll(() => countHiddenRevealContent(page), { timeout: 5000 }).toBe(0)
  })

  test('nenhum recorte decorativo vira container de rolagem', async ({ page }) => {
    test.slow()
    await page.goto('/')
    await revealAll(page)
    // overflow: hidden/auto/scroll + content beyond the box = something scrollIntoView or
    // focus can scroll, shifting the content. Decorative clipping must use overflow-clip-safe.
    const scrollTraps = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('body *')]
        .filter((element) => {
          if (element.classList.contains('sr-only') || element.closest('svg') || !element.getClientRects().length) return false
          const style = getComputedStyle(element)
          const scrolls = [style.overflowX, style.overflowY].some((value) => ['hidden', 'auto', 'scroll'].includes(value))
          return scrolls && (element.scrollHeight > element.clientHeight + 1 || element.scrollWidth > element.clientWidth + 1)
        })
        .map((element) => `${element.tagName.toLowerCase()}.${String(element.className).slice(0, 60)}`),
    )
    expect(scrollTraps).toEqual([])
  })

  test('respeita prefers-reduced-motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.locator('.motion-only').first()).toBeHidden()
  })
})

test.describe('Navegação', () => {
  test('menu leva às seções e marca a seção ativa', async ({ page, isMobile }) => {
    test.skip(isMobile, 'menu desktop')
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Navegação principal' })

    await nav.getByRole('link', { name: 'Planos' }).click()
    await expect(page).toHaveURL(/#planos$/)
    await expect(page.getByRole('heading', { name: 'Encontre a velocidade ideal para você.' })).toBeInViewport()
    await expect(nav.getByRole('link', { name: 'Planos' })).toHaveAttribute('aria-current', 'true')

    await nav.getByRole('link', { name: 'FAQ' }).click()
    await expect(page.getByRole('heading', { name: 'Tire suas dúvidas.' })).toBeInViewport()
    await expect(nav.getByRole('link', { name: 'FAQ' })).toHaveAttribute('aria-current', 'true')
    await expect(nav.getByRole('link', { name: 'Planos' })).not.toHaveAttribute('aria-current', 'true')
  })

  test('header ganha fundo sólido ao rolar', async ({ page }) => {
    await page.goto('/')
    const header = page.locator('header')
    await expect(header).toHaveAttribute('data-solid', 'false')
    await page.evaluate(() => window.scrollTo(0, 600))
    await expect(header).toHaveAttribute('data-solid', 'true')
  })

  test('CTAs do hero e do header levam a planos e cobertura', async ({ page, isMobile }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Ver cobertura' }).click()
    await expect(page.getByRole('heading', { name: 'Sua região já está conectada?' })).toBeInViewport()

    if (!isMobile) {
      await page.locator('header').getByRole('link', { name: 'Assine agora' }).click()
      await expect(page.getByRole('heading', { name: 'Encontre a velocidade ideal para você.' })).toBeInViewport()
    }
  })

  test('menu mobile abre, fecha com Esc e navega', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'somente mobile')
    await page.goto('/')
    const menu = page.locator('#mobile-menu')

    await page.getByRole('button', { name: 'Abrir menu' }).click()
    await expect(menu).toBeVisible()
    const close = page.getByRole('button', { name: 'Fechar menu' })
    await expect(close).toHaveAttribute('aria-expanded', 'true')
    await expect(close).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(menu.getByRole('link', { name: 'Início' })).toBeFocused()

    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()

    await page.getByRole('button', { name: 'Abrir menu' }).click()
    await menu.getByRole('link', { name: 'Cobertura', exact: true }).click()
    await expect(menu).toBeHidden()
    await expect(page.getByRole('heading', { name: 'Sua região já está conectada?' })).toBeInViewport()

    await page.getByRole('button', { name: 'Abrir menu' }).click()
    await menu.getByRole('link', { name: 'Assine agora' }).click()
    await expect(page.getByRole('heading', { name: 'Encontre a velocidade ideal para você.' })).toBeInViewport()
  })

  test('voltar ao topo aparece ao rolar e retorna ao início', async ({ page }) => {
    await page.goto('/')
    const button = page.getByRole('button', { name: 'Voltar ao topo' })
    await expect(button).toHaveCount(0)
    await page.evaluate(() => window.scrollTo(0, 2500))
    await expect(button).toBeVisible()
    await button.click()
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5)
    await expect(page.locator('#brand-link')).toBeFocused()
  })
})

test.describe('Planos', () => {
  test('escolher um plano abre o resumo, mantém a seleção e leva à cobertura', async ({ page }) => {
    await page.goto('/#planos')
    const plans = page.locator('#planos')
    await plans.getByRole('button', { name: 'Escolher Pro' }).click()

    const dialog = page.getByRole('dialog', { name: /Plano Pro/ })
    await expect(dialog).toBeVisible()
    await expect(dialog).toContainText('R$ 99,90')
    await expect(dialog).toContainText('Projeto demonstrativo')

    // Focus stays inside the dialog
    for (let i = 0; i < 6; i++) await page.keyboard.press('Tab')
    expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true)

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    const chosen = plans.getByRole('button', { name: /^Plano escolhido \(Pro\), ver resumo$/ })
    await expect(chosen).toBeFocused()

    await chosen.click()
    await page.getByRole('dialog').getByRole('button', { name: 'Verificar cobertura' }).click()
    await expect(page.getByRole('dialog')).toBeHidden()
    await expect(page.getByLabel('CEP', { exact: true })).toBeFocused()
    await expect(page.locator('#cobertura')).toContainText('Pro, 600 Mega')
  })

  test('trocar de plano atualiza a seleção', async ({ page }) => {
    await page.goto('/#planos')
    const plans = page.locator('#planos')
    await plans.getByRole('button', { name: 'Escolher Start', exact: true }).click()
    await page.getByRole('dialog').getByRole('button', { name: 'Ver outros planos' }).click()
    await plans.getByRole('button', { name: 'Escolher Ultra' }).click()
    await page.getByRole('dialog').getByRole('button', { name: 'Fechar' }).click()
    await expect(plans.getByRole('button', { name: /^Plano escolhido \(Ultra\), ver resumo$/ })).toBeVisible()
    await expect(plans.getByRole('button', { name: 'Escolher Start', exact: true })).toBeVisible()
  })
})

test.describe('Cobertura (simulação)', () => {
  test('valida campos obrigatórios e formato do CEP', async ({ page }) => {
    await page.goto('/#cobertura')
    const section = page.locator('#cobertura')
    const cep = page.getByLabel('CEP', { exact: true })
    const submit = section.getByRole('button', { name: 'Consultar disponibilidade' })

    await submit.click()
    await expect(section.getByText('Informe o CEP do endereço.')).toBeVisible()
    await expect(section.getByText(/Informe o número/)).toBeVisible()
    await expect(cep).toBeFocused()
    await expect(cep).toHaveAttribute('aria-invalid', 'true')

    await cep.fill('1234')
    await submit.click()
    await expect(section.getByText(/precisa ter 8 dígitos/)).toBeVisible()

    await cep.fill('01310100')
    await expect(cep).toHaveValue('01310-100')
    await expect(section.getByText(/precisa ter 8 dígitos/)).toBeHidden()
  })

  test('Enter num CEP válido leva ao campo Número sem acusar erro antecipado', async ({ page }) => {
    await page.goto('/#cobertura')
    const section = page.locator('#cobertura')
    const cep = page.getByLabel('CEP', { exact: true })
    const number = page.getByLabel('Número', { exact: true })
    await expect(cep).toHaveAttribute('enterkeyhint', 'next')
    await expect(number).toHaveAttribute('enterkeyhint', 'search')

    await cep.fill('01310100')
    await cep.press('Enter')
    await expect(number).toBeFocused()
    await expect(section.getByText(/Informe o número/)).toBeHidden()

    // With both fields filled, Enter submits as usual.
    await number.fill('120')
    await number.press('Enter')
    await expect(section.getByRole('heading', { name: /endereço atendido na simulação/i })).toBeVisible({ timeout: 5000 })
  })

  test('mostra carregamento e resultado positivo simulado, e permite nova consulta', async ({ page }) => {
    await page.goto('/#cobertura')
    const section = page.locator('#cobertura')
    await page.getByLabel('CEP', { exact: true }).fill('01310100')
    await page.getByLabel('Número', { exact: true }).fill('120')

    const sawLoading = await watchLoadingState(page)
    await section.getByRole('button', { name: 'Consultar disponibilidade' }).click()
    await expect.poll(sawLoading, { message: 'o estado "Consultando…" deve aparecer' }).toBe(true)

    const result = section.getByRole('heading', { name: /endereço atendido na simulação/i })
    await expect(result).toBeVisible({ timeout: 5000 })
    await expect(result).toBeFocused()
    await expect(section).toContainText('RESULTADO SIMULADO')
    await expect(section).toContainText('01310-100')

    await section.getByRole('button', { name: 'Fazer nova consulta' }).click()
    const cep = page.getByLabel('CEP', { exact: true })
    await expect(cep).toBeFocused()
    await expect(cep).toHaveValue('')
  })

  test('mostra resultado de indisponibilidade e aceita endereço sem número', async ({ page }) => {
    await page.goto('/#cobertura')
    const section = page.locator('#cobertura')
    await page.getByLabel('CEP', { exact: true }).fill('12345670')
    await page.getByLabel('Endereço sem número').check()
    await expect(page.getByLabel('Número', { exact: true })).toBeDisabled()
    await section.getByRole('button', { name: 'Consultar disponibilidade' }).click()

    await expect(section.getByRole('heading', { name: 'Endereço fora da área nesta simulação' })).toBeVisible({
      timeout: 5000,
    })
    await expect(section).toContainText('S/N')
    await expect(section).toContainText('nenhum endereço tem cobertura real')
  })
})

test.describe('FAQ', () => {
  test('mantém um item aberto por vez e navega pelo teclado', async ({ page }) => {
    await page.goto('/#faq')
    const first = page.getByRole('button', { name: 'Como funciona a instalação?' })
    const second = page.getByRole('button', { name: 'O que é internet de fibra óptica?' })
    const last = page.getByRole('button', { name: 'Como funciona o suporte?' })
    const panelOf = async (button: typeof first) => page.locator(`[id="${await button.getAttribute('aria-controls')}"]`)

    await expect(first).toHaveAttribute('aria-expanded', 'true')
    await second.click()
    await expect(second).toHaveAttribute('aria-expanded', 'true')
    await expect(first).toHaveAttribute('aria-expanded', 'false')
    await expect(await panelOf(second)).toBeVisible()
    await expect(await panelOf(first)).toBeHidden()

    // Closed answers must take no space at all (not just be invisible).
    const closedHeights = await page.locator('#faq [aria-expanded="false"]').evaluateAll((buttons) =>
      buttons.map((button) => document.getElementById(button.getAttribute('aria-controls') ?? '')!.getBoundingClientRect().height),
    )
    expect(closedHeights.length).toBe(5)
    expect(Math.max(...closedHeights)).toBeLessThanOrEqual(1)

    await second.focus()
    await page.keyboard.press('ArrowDown')
    await expect(page.getByRole('button', { name: 'Posso utilizar vários dispositivos?' })).toBeFocused()
    await page.keyboard.press('End')
    await expect(last).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(first).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(first).toHaveAttribute('aria-expanded', 'true')
    await expect(second).toHaveAttribute('aria-expanded', 'false')
  })
})

test.describe('Apps e simulador de streaming', () => {
  const EXPECTED = {
    Start: ['até 12', '2 min', '22 min'],
    Pro: ['até 24', '53 s', '11 min'],
    Ultra: ['até 36', '36 s', '7 min'],
  } as const

  test('mostra os apps e atualiza as estimativas ao trocar de plano', async ({ page }) => {
    await page.goto('/#beneficios')
    const showcase = page.locator('article[aria-labelledby="streaming-title"]')
    const apps = showcase.getByRole('list', { name: 'Apps de streaming e música' }).getByRole('img')
    await expect(apps).toHaveCount(8)
    await expect(showcase.getByRole('img', { name: 'Netflix' })).toBeVisible()

    const metrics = showcase.locator('dl')
    // Pro is simulated by default while no plan has been chosen.
    await expect(showcase.getByRole('radio', { name: 'Pro 600' })).toBeChecked()
    for (const value of EXPECTED.Pro) await expect(metrics).toContainText(value)

    for (const name of ['Start', 'Ultra'] as const) {
      await showcase.locator('label').filter({ hasText: name }).click()
      await expect(showcase.getByRole('radio', { name: new RegExp(`^${name}`) })).toBeChecked()
      for (const value of EXPECTED[name]) await expect(metrics).toContainText(value)
      await expect(showcase.locator('output')).toContainText(`Plano ${name}`)
    }
    await expect(showcase).toContainText('não tem parceria com esses serviços')
  })

  test('radios funcionam com as setas do teclado', async ({ page, isMobile }) => {
    test.skip(isMobile, 'teclado físico')
    await page.goto('/#beneficios')
    const showcase = page.locator('article[aria-labelledby="streaming-title"]')
    await showcase.getByRole('radio', { name: 'Pro 600' }).focus()
    await page.keyboard.press('ArrowRight')
    await expect(showcase.getByRole('radio', { name: 'Ultra 900' })).toBeChecked()
    await expect(showcase.locator('dl')).toContainText('até 36')
  })

  test('escolher no simulador abre o resumo e sincroniza com os cards', async ({ page }) => {
    await page.goto('/#beneficios')
    const showcase = page.locator('article[aria-labelledby="streaming-title"]')
    await showcase.locator('label').filter({ hasText: 'Ultra' }).click()
    await showcase.getByRole('button', { name: 'Escolher Ultra' }).click()

    const dialog = page.getByRole('dialog', { name: /Plano Ultra/ })
    await expect(dialog).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(showcase.getByRole('button', { name: /^Plano escolhido \(Ultra\)/ })).toBeVisible()
    await expect(page.locator('#planos').getByRole('button', { name: /^Plano escolhido \(Ultra\)/ })).toHaveCount(1)

    // Choosing elsewhere moves the simulator to that plan.
    await page.locator('#planos').getByRole('button', { name: 'Escolher Start', exact: true }).click()
    await page.getByRole('dialog').getByRole('button', { name: 'Fechar' }).click()
    await expect(showcase.getByRole('radio', { name: 'Start 300' })).toBeChecked()
    await expect(showcase.locator('dl')).toContainText('até 12')
  })
})

test.describe('Hero', () => {
  test('foto do roteador carrega com prioridade, é decorativa e cabe na tela', async ({ page }) => {
    await page.goto('/')
    const router = page.locator('#inicio img')
    await expect(router).toHaveCount(1)
    await expect(router).toHaveAttribute('alt', '')
    await expect(router).toHaveAttribute('fetchpriority', 'high')
    await expect(router).toHaveAttribute('srcset', /346w.*693w/)
    await expect
      .poll(() => router.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0))
      .toBe(true)

    // Never starts transparent (keeps LCP on the first paint) and stays inside the viewport.
    const box = await router.evaluate((element) => {
      const rect = element.getBoundingClientRect()
      return { left: rect.left, right: rect.right, opacity: getComputedStyle(element.parentElement!).opacity }
    })
    expect(box.opacity).toBe('1')
    expect(box.left).toBeGreaterThanOrEqual(0)
    expect(box.right).toBeLessThanOrEqual(page.viewportSize()!.width)
  })

  test('no celular a ilustração ocupa a coluna e fica centralizada', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'enquadramento exclusivo de telas pequenas')
    await page.goto('/')
    const measure = () => page.locator('#inicio img').evaluate((router) => {
      const visual = router.closest('[aria-hidden="true"]')!
      const column = visual.parentElement!
      const padding = parseFloat(getComputedStyle(column).paddingLeft)
      const columnBox = column.getBoundingClientRect()
      const icons = [...visual.querySelectorAll('span.rounded-full.border')].map((icon) => icon.getBoundingClientRect())
      const routerBox = router.getBoundingClientRect()
      return {
        vw: window.innerWidth,
        router: routerBox.width,
        leftGap: routerBox.left - (columnBox.left + padding),
        rightGap: columnBox.right - padding - Math.max(...icons.map((icon) => icon.right)),
        icons: icons.length,
      }
    })
    // The destination icons slide in from the left: measure once they have settled.
    await expect
      .poll(async () => {
        const { leftGap, rightGap } = await measure()
        return Math.abs(leftGap - rightGap)
      })
      .toBeLessThanOrEqual(2)
    const frame = await measure()
    expect(frame.icons).toBe(5)
    expect(frame.router).toBeGreaterThanOrEqual(frame.vw * 0.7)
    expect(frame.rightGap).toBeGreaterThanOrEqual(-1)
  })
})

test.describe('CTA final', () => {
  test('pessoas decorativas carregam e não bloqueiam os botões', async ({ page }) => {
    await page.goto('/')
    const cta = page.locator('section[aria-labelledby="cta-title"]')
    const people = cta.locator('img')
    await expect(people).toHaveCount(2)
    for (const person of await people.all()) {
      // Decorative photos: empty alt inside a scene hidden from assistive technology.
      await expect(person).toHaveAttribute('alt', '')
      await person.scrollIntoViewIfNeeded()
      await expect
        .poll(() => person.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0))
        .toBe(true)
    }
    await expect(cta.locator('[aria-hidden="true"]:has(img)')).toHaveCount(1)

    // Both people rest on the section's bottom edge, even after scrollIntoView. An
    // overflow-hidden section used to scroll internally and lift them by 12px.
    await people.first().evaluate((element) => element.scrollIntoView({ block: 'center' }))
    await expect
      .poll(() =>
        cta.evaluate((section) => {
          const floor = section.getBoundingClientRect().bottom
          return Math.max(...[...section.querySelectorAll('img')].map((img) => Math.abs(floor - img.getBoundingClientRect().bottom)))
        }),
      )
      .toBeLessThanOrEqual(1)
    expect(await cta.evaluate((section) => section.scrollTop)).toBe(0)

    // Clicks reach the buttons even where the cut-outs overlap the text column.
    await cta.getByRole('link', { name: 'Escolher meu plano' }).click()
    await expect(page.getByRole('heading', { name: 'Encontre a velocidade ideal para você.' })).toBeInViewport()
    await cta.scrollIntoViewIfNeeded()
    await cta.getByRole('link', { name: 'Consultar cobertura' }).click()
    await expect(page.getByRole('heading', { name: 'Sua região já está conectada?' })).toBeInViewport()
  })
})

test.describe('Rodapé', () => {
  test('redes sociais demonstrativas exibem um aviso honesto', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Instagram (perfil demonstrativo)' }).click()
    await expect(page.getByText(/a marca é fictícia/)).toBeVisible()
    await page.getByRole('button', { name: 'Fechar aviso' }).click()
    await expect(page.getByText(/a marca é fictícia/)).toBeHidden()
  })
})

test.describe('Crédito do estúdio', () => {
  test('selo da ZYNK leva ao Instagram com nome acessível completo', async ({ page }) => {
    await page.goto('/')
    const credit = page.getByRole('link', { name: /ZYNK/ })
    await credit.scrollIntoViewIfNeeded()
    await expect(credit).toBeVisible()
    await expect(page.getByText('Design e desenvolvimento')).toBeVisible()
    await expect(credit).toHaveAccessibleName(/ZYNK Soluções Digitais.*no Instagram \(abre em nova aba\)/)
    await expect(credit.locator('img')).toHaveAttribute('alt', '')
    await expect
      .poll(() => credit.locator('img').evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0))
      .toBe(true)

    // Opens the real profile in a new tab (the request is not awaited: no external traffic in tests).
    await page.context().route('https://www.instagram.com/**', (route) => route.fulfill({ status: 200, body: 'ok' }))
    const [popup] = await Promise.all([page.waitForEvent('popup'), credit.click()])
    await expect(popup).toHaveURL('https://www.instagram.com/zynk.solutions/')
    expect(await popup.evaluate(() => window.opener)).toBeNull()
  })
})

test.describe('Mobile e toque', () => {
  test.skip(({ isMobile }) => !isMobile, 'somente telas de toque')

  test('todo alvo de toque tem pelo menos 44×44 px', async ({ page }) => {
    await page.goto('/')
    const undersized = await page.evaluate(() => {
      // An absolutely positioned ::after enlarges the hit area of inline links.
      const hitArea = (element: Element) => {
        const rect = element.getBoundingClientRect()
        const after = getComputedStyle(element, '::after')
        if (after.content === 'none' || after.position !== 'absolute') return { width: rect.width, height: rect.height }
        return {
          width: Math.max(rect.width, rect.width - parseFloat(after.left) - parseFloat(after.right)),
          height: Math.max(rect.height, rect.height - parseFloat(after.top) - parseFloat(after.bottom)),
        }
      }
      return [...document.querySelectorAll('a[href], button, label:has(input)')]
        .filter(
          (element) =>
            element.getClientRects().length > 0 &&
            getComputedStyle(element).visibility !== 'hidden' &&
            !element.closest('[aria-hidden="true"], .sr-only'),
        )
        .map((element) => ({ name: (element.getAttribute('aria-label') ?? element.textContent ?? '').trim().slice(0, 40), ...hitArea(element) }))
        .filter((target) => target.width < 43.5 || target.height < 43.5)
        .map((target) => `${target.name} (${Math.round(target.width)}×${Math.round(target.height)})`)
    })
    expect(undersized).toEqual([])
  })

  test('botão "Voltar ao topo" não cobre nenhum controle no fim da página', async ({ page }) => {
    await page.goto('/')
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }))
    const fab = page.getByRole('button', { name: 'Voltar ao topo' })
    await expect(fab).toBeVisible()
    await expect(fab).toHaveCSS('opacity', '1')
    const covered = await fab.evaluate((button) => {
      const f = button.getBoundingClientRect()
      return [...document.querySelectorAll('a[href], button')]
        .filter((element) => element !== button && element.getClientRects().length > 0)
        .filter((element) => {
          const r = element.getBoundingClientRect()
          return r.left < f.right && r.right > f.left && r.top < f.bottom && r.bottom > f.top
        })
        .map((element) => (element.getAttribute('aria-label') ?? element.textContent ?? '').trim().slice(0, 40))
    })
    expect(covered).toEqual([])
  })
})

test.describe('Responsividade', () => {
  for (const width of VIEWPORT_WIDTHS) {
    test(`sem scroll horizontal e navegação adequada em ${width}px`, async ({ page, isMobile }) => {
      test.skip(isMobile, 'larguras testadas no projeto desktop')
      test.slow()
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/')
      await revealAll(page)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow).toBeLessThanOrEqual(0)

      const desktopNav = page.getByRole('navigation', { name: 'Navegação principal' })
      const menuButton = page.getByRole('button', { name: 'Abrir menu' })
      if (width >= 1024) {
        await expect(desktopNav).toBeVisible()
        await expect(menuButton).toBeHidden()
      } else {
        await expect(desktopNav).toBeHidden()
        await expect(menuButton).toBeVisible()
      }

      // The header content must fit inside the viewport.
      const headerRight = await page
        .locator('header')
        .locator('a, button')
        .evaluateAll((elements) =>
          Math.max(...elements.filter((el) => el.getClientRects().length).map((el) => el.getBoundingClientRect().right)),
        )
      expect(headerRight).toBeLessThanOrEqual(width)
    })
  }
})
