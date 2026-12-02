import type { ReactNode } from 'react'
import { cn } from '../../utils/dom'

type BadgeTone = 'signal' | 'lime' | 'muted-light'

const TONES: Record<BadgeTone, string> = {
  signal: 'border border-white/15 bg-white/[0.06] text-white/90 backdrop-blur-sm',
  lime: 'bg-lime text-ink',
  'muted-light': 'border border-white/12 bg-white/5 text-white/75',
}

interface BadgeProps {
  tone?: BadgeTone
  /** Shows a glowing status dot, used for "live" signals. */
  dot?: boolean
  className?: string
  children: ReactNode
}

export function Badge({ tone = 'signal', dot = false, className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.6875rem] leading-none font-bold tracking-[0.14em]',
        TONES[tone],
        className,
      )}
    >
      {dot && (
        <span aria-hidden="true" className="relative flex size-2">
          <span className="motion-only absolute inset-0 animate-ping rounded-full bg-lime/70" />
          <span className="relative size-2 rounded-full bg-lime" />
        </span>
      )}
      {children}
    </span>
  )
}
