import { m } from 'motion/react'
import type { ReactNode } from 'react'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  /** Vertical offset in pixels before the element is revealed. */
  y?: number
  as?: 'div' | 'li' | 'article'
}

/**
 * Fades and lifts content the first time it enters the viewport.
 * MotionConfig (reducedMotion="user") turns the movement into a plain fade.
 */
export function Reveal({ children, className, delay = 0, y = 28, as = 'div' }: RevealProps) {
  const Component = m[as]
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </Component>
  )
}
