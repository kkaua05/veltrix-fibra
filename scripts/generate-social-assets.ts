/**
 * Renders the Open Graph image (1200×630) and the Apple touch icon (180×180)
 * from HTML, using the same brand fonts and colors as the site.
 *
 * Usage: npm run assets
 */
import { resolve } from 'node:path'
import { BRAND_FONT_FACES, ROOT, launchBrowser, logoMark, renderHtml } from './shared.ts'

const strands = [90, 200, 315, 430, 540]
  .map(
    (y) =>
      `<path d="M780 315 C 880 315, 920 ${y}, 1220 ${y}" stroke="rgba(255,255,255,.22)" stroke-width="1.5"/>`,
  )
  .join('')

const ogHtml = `<!doctype html><html><head><style>
  ${BRAND_FONT_FACES}
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; font-family: 'Manrope'; color: #fff;
    background: radial-gradient(60% 80% at 80% 45%, #0131CD 0%, rgba(1,49,205,0) 70%), #061A57; position: relative; }
  .grid { position: absolute; inset: 0; background-image: linear-gradient(to right, rgba(255,255,255,.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,.05) 1px, transparent 1px); background-size: 64px 64px;
    mask-image: radial-gradient(70% 70% at 70% 50%, #000 20%, transparent 80%); }
  svg.lines { position: absolute; inset: 0; }
  .content { position: absolute; left: 80px; top: 0; bottom: 0; display: flex; flex-direction: column; justify-content: center; width: 640px; }
  .brand { display: flex; align-items: center; gap: 14px; font-family: 'Sora'; }
  .brand b { font-size: 26px; letter-spacing: .08em; font-weight: 700; }
  .brand span { font-size: 15px; letter-spacing: .3em; color: rgba(255,255,255,.6); font-weight: 500; }
  h1 { font-family: 'Sora'; font-size: 74px; line-height: 1.02; letter-spacing: -0.045em; font-weight: 700; margin-top: 48px; }
  h1 em { font-style: normal; color: #B9FC01; }
  p { margin-top: 28px; font-size: 24px; color: rgba(255,255,255,.75); }
  .tag { position: absolute; left: 80px; bottom: 48px; font-size: 15px; color: rgba(255,255,255,.5); }
</style></head><body>
  <div class="grid"></div>
  <svg class="lines" viewBox="0 0 1200 630" fill="none">
    ${strands}
    <path d="M700 660 C 710 520, 720 380, 780 315" stroke="#B9FC01" stroke-width="10" stroke-opacity=".35" filter="blur(6px)"/>
    <path d="M700 660 C 710 520, 720 380, 780 315" stroke="#B9FC01" stroke-width="3"/>
    <circle cx="780" cy="315" r="9" fill="#061A57" stroke="#fff" stroke-opacity=".6"/>
    <circle cx="780" cy="315" r="4" fill="#B9FC01"/>
  </svg>
  <div class="content">
    <div class="brand">${logoMark(44)}<b>VELTRIX</b><span>FIBRA</span></div>
    <h1>Uma conexão.<br/><em>Infinitas possibilidades.</em></h1>
    <p>Internet 100% fibra óptica</p>
  </div>
  <div class="tag">Marca fictícia criada para portfólio</div>
</body></html>`

const iconHtml = `<!doctype html><html><head><style>
  * { margin: 0; } body { width: 180px; height: 180px; display: grid; place-items: center; background: #0131CD; }
</style></head><body>${logoMark(112)}</body></html>`

const browser = await launchBrowser()
await renderHtml(browser, ogHtml, { width: 1200, height: 630, path: resolve(ROOT, 'public/og-image.png') })
await renderHtml(browser, iconHtml, { width: 180, height: 180, path: resolve(ROOT, 'public/apple-touch-icon.png') })
await browser.close()
