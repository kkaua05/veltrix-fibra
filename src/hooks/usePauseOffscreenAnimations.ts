import { useEffect } from 'react'

/** Page regions observed by default: every section of <main> and the footer. */
const REGIONS = '#conteudo > section, body footer'

/**
 * Infinite CSS loops (fiber pulses, rings, floating chips, LEDs) keep ticking
 * while their section is off screen, and the fiber pulses animate SVG strokes,
 * which repaint on the main thread. Each region is flagged with
 * `data-offscreen` while it is out of view, and the base stylesheet pauses the
 * animations inside it. The margin resumes them just before they scroll in.
 */
export function usePauseOffscreenAnimations(selector = REGIONS) {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const regions = [...document.querySelectorAll<HTMLElement>(selector)]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.toggleAttribute('data-offscreen', !entry.isIntersecting)
      },
      { rootMargin: '200px 0px' },
    )
    for (const region of regions) observer.observe(region)
    return () => {
      observer.disconnect()
      for (const region of regions) region.removeAttribute('data-offscreen')
    }
  }, [selector])
}
