/**
 * Helpers shared by the asset scripts (social images and README screenshots).
 * Rendering uses Playwright with the locally installed Microsoft Edge by default;
 * set PW_CHANNEL=chrome or PW_CHANNEL=chromium to use another browser.
 */
import { chromium, type Browser } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { relative, resolve, sep } from 'node:path'

export const ROOT = resolve(import.meta.dirname, '..')

export function launchBrowser(): Promise<Browser> {
  return chromium.launch({ channel: process.env.PW_CHANNEL ?? 'msedge' })
}

export function toDataUri(buffer: Buffer, mime = 'image/png'): string {
  return `data:${mime};base64,${buffer.toString('base64')}`
}

function fontDataUri(pkg: string, file: string): string {
  const path = resolve(ROOT, 'node_modules/@fontsource-variable', pkg, 'files', file)
  return toDataUri(readFileSync(path), 'font/woff2')
}

/** Sora (display) and Manrope (text), embedded so renders never depend on the network. */
export const BRAND_FONT_FACES = `
  @font-face { font-family: 'Sora'; src: url(${fontDataUri('sora', 'sora-latin-wght-normal.woff2')}) format('woff2'); font-weight: 100 900; }
  @font-face { font-family: 'Manrope'; src: url(${fontDataUri('manrope', 'manrope-latin-wght-normal.woff2')}) format('woff2'); font-weight: 200 800; }
`

/** The VELTRIX mark: a "V" whose right stroke ends in a point of light. */
export function logoMark(size: number): string {
  return `
  <svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none">
    <path d="M5.5 8 15 25.5 24.5 9" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="26.6" cy="5.4" r="5" fill="#B9FC01" opacity=".22"/>
    <circle cx="26.6" cy="5.4" r="2.9" fill="#B9FC01"/>
  </svg>`
}

interface RenderOptions {
  width: number
  height: number
  path: string
  deviceScaleFactor?: number
}

/** Renders a standalone HTML document to a PNG file. */
export async function renderHtml(browser: Browser, html: string, options: RenderOptions): Promise<void> {
  const page = await browser.newPage({
    viewport: { width: options.width, height: options.height },
    deviceScaleFactor: options.deviceScaleFactor ?? 1,
  })
  await page.setContent(html, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: options.path, type: 'png' })
  await page.close()
  console.log(`✓ ${relative(ROOT, options.path).split(sep).join('/')}`)
}
