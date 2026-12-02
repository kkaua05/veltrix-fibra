import { AnimatePresence, m } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useScrolled } from '../../hooks/useScrolled'
import { prefersReducedMotion } from '../../utils/dom'
import { BRAND_LINK_ID } from './Header'

/** Floating "back to top" control with a ring that shows reading progress. */
export function BackToTop() {
  const visible = useScrolled(720)
  const progressRef = useRef<SVGCircleElement>(null)

  // Writes reading progress straight to the ring: no React re-render while scrolling.
  useEffect(() => {
    const circle = progressRef.current
    if (!visible || !circle) return
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0
      circle.style.strokeDashoffset = String(1 - progress)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [visible])

  const goToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    // Move keyboard focus to the top as well, without fighting the smooth scroll.
    document.getElementById(BRAND_LINK_ID)?.focus({ preventScroll: true })
  }

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          onClick={goToTop}
          aria-label="Voltar ao topo"
          className="theme-dark group fixed right-4 bottom-4 z-40 grid size-12 place-items-center rounded-full border border-white/10 bg-ink/85 text-white shadow-[0_12px_32px_-8px_rgb(8_11_19/0.6)] backdrop-blur-md transition-colors hover:bg-brand sm:right-6 sm:bottom-6"
          initial={{ opacity: 0, scale: 0.8, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 12 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 -rotate-90">
            <circle cx="24" cy="24" r="22.5" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="1.5" />
            <circle
              ref={progressRef}
              cx="24"
              cy="24"
              r="22.5"
              fill="none"
              stroke="#B9FC01"
              strokeWidth="1.5"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="1"
            />
          </svg>
          <ArrowUp
            aria-hidden="true"
            className="size-5 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5"
          />
        </m.button>
      )}
    </AnimatePresence>
  )
}
